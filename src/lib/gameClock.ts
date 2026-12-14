/**
 * The game clock (DESIGN-DECISIONS #374). The day the Daily, the quiz,
 * missions and the login streak run on must not be the device's: a player who
 * moved the system date replayed other days' Dailies and quizzes, earned the
 * same missions again and grew a login streak in minutes.
 *
 * - The trusted time is our own host's `Date` header: a HEAD request for a
 *   static file on this origin (no server code; static assets never reach the
 *   Worker cap, and the page may read a same-origin header). Once read, the
 *   clock runs on `performance.now()`, which a change of the system date does
 *   not move. It is read again when the tab comes back or the connection
 *   returns (a sleeping laptop may pause `performance.now()`).
 * - Without a reading (offline, a blocked request, before the first answer, and
 *   in tests) the device time applies, but never a day earlier than the latest
 *   day the profile already holds (the floor: its login day, its daily mission
 *   set, its latest Daily and quiz days). So the day can still not go back.
 *
 * Shared path: no dataset, no store import. The profile store hands in the
 * floor through `registerDayFloor`.
 */

/** A static file on our own origin; only its `Date` header is read. */
export const CLOCK_PATH = "/clock.txt";

/**
 * The longest the Daily button and the day's login count wait for the clock
 * check before they fall back to the device day (never before the floor). A
 * normal check takes well under half a second. A network timing, not a game
 * value, so it lives here like `SIGN_OUT_FLUSH_MS` in accountStore (a change in
 * balance.ts bumps BALANCE_VERSION, which marks every duel link stale).
 */
export const CLOCK_SETTLE_TIMEOUT_MS = 2_500;

const DAY_MS = 86_400_000;
/** A `Date` header before this is not a real reading (a broken proxy). */
const MIN_PLAUSIBLE_MS = Date.parse("2026-06-01T00:00:00Z");
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

interface Reading {
  /** The host's time at `perfMs`. */
  serverMs: number;
  perfMs: number;
}

let reading: Reading | null = null;
let floorSource: (() => string | null) | null = null;
let pending: Promise<void> | null = null;
let settled = false;
const listeners = new Set<() => void>();

const perfNow = (): number =>
  typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();

const notify = (): void => {
  for (const l of listeners) l();
};

/** The profile store tells the clock where its latest day lives. */
export function registerDayFloor(source: (() => string | null) | null): void {
  floorSource = source;
}

/** The latest day a profile already holds (UTC `YYYY-MM-DD`), or null. */
export function dayFloorOf(p: {
  login?: { lastDay: string | null } | null;
  missions?: { daily: { key: string } | null } | null;
  dailyResults?: Record<string, unknown> | null;
  quiz?: { results: Record<string, unknown> } | null;
}): string | null {
  let floor: string | null = null;
  const consider = (day: string | null | undefined): void => {
    if (day && DAY_RE.test(day) && (floor === null || day > floor)) floor = day;
  };
  consider(p.login?.lastDay);
  consider(p.missions?.daily?.key);
  for (const day of Object.keys(p.dailyResults ?? {})) consider(day);
  for (const day of Object.keys(p.quiz?.results ?? {})) consider(day);
  return floor;
}

/** True once the host's time has been read on this page. */
export function hasTrustedClock(): boolean {
  return reading !== null;
}

/** "Now" for the game: the host's time when known, else the device's, never before the floor's day. */
export function gameNow(): Date {
  if (reading) return new Date(reading.serverMs + (perfNow() - reading.perfMs));
  const device = new Date();
  const floor = floorSource?.() ?? null;
  if (floor && DAY_RE.test(floor) && device.toISOString().slice(0, 10) < floor) {
    // The floor's day, at the device's time of day.
    return new Date(Date.parse(`${floor}T00:00:00Z`) + (((device.getTime() % DAY_MS) + DAY_MS) % DAY_MS));
  }
  return device;
}

/** The game's UTC day, `YYYY-MM-DD`. */
export function gameDay(): string {
  return gameNow().toISOString().slice(0, 10);
}

/** Take a reading from a response's `Date` header, sent at `sentPerf` and received at `receivedPerf`. */
export function readDateHeader(header: string | null, sentPerf: number, receivedPerf: number): boolean {
  const ms = header ? Date.parse(header) : NaN;
  if (!Number.isFinite(ms) || ms < MIN_PLAUSIBLE_MS) return false;
  // The header is cut to the second: the middle of that second, at the middle of the trip.
  reading = { serverMs: ms + 500, perfMs: (sentPerf + receivedPerf) / 2 };
  return true;
}

/** Ask the host for the time. Concurrent calls share one request; failures leave the last reading. */
export function syncGameClock(): Promise<void> {
  if (pending) return pending;
  if (typeof window === "undefined" || typeof fetch !== "function") {
    settled = true;
    return Promise.resolve();
  }
  pending = (async () => {
    try {
      const sent = perfNow();
      const res = await fetch(`${CLOCK_PATH}?t=${Date.now()}`, { method: "HEAD", cache: "no-store" });
      readDateHeader(res.headers.get("date"), sent, perfNow());
    } catch {
      // Offline or blocked: the device day, never before the floor.
    } finally {
      pending = null;
      settled = true;
      notify();
    }
  })();
  return pending;
}

/**
 * Resolves once the clock check in flight (or the first one) is done, or after
 * `timeoutMs`. Starts the first check if nothing started it yet.
 */
export function whenClockSettled(timeoutMs: number = CLOCK_SETTLE_TIMEOUT_MS): Promise<void> {
  const inFlight = pending ?? (settled ? null : syncGameClock());
  if (!inFlight) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, timeoutMs);
    void inFlight.then(() => {
      clearTimeout(timer);
      resolve();
    });
  });
}

/** Called after every clock check (a new reading, or a failed one). */
export function subscribeGameClock(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Tests only: forget the reading (the registered floor stays). */
export function resetGameClockForTests(): void {
  reading = null;
  pending = null;
  settled = false;
}
