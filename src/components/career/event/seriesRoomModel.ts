/**
 * rc4 F2 (R377–R379): the series room's moments as plain functions, so the
 * room's flow is tested without a DOM (seriesRoomModel.test.ts).
 *
 * The save holds the series (its games, its plan, its cursor): the one source
 * of truth for what has been PLAYED. The room keeps one number of its own,
 * `watched`: the games whose final whistle the viewer has seen. Everything the
 * room shows is derived from the two, and the number only grows, so a moment
 * never comes back once it has passed.
 *
 *   plan ──Play──▶ live (game k) ──whistle──▶ break ──next game──▶ live …
 *     │                 │                                            │
 *     └──Skip──────────▶└──Skip series──────────────▶ end ◀──last whistle
 *                                                     │
 *                                               Continue ──▶ the next series' plan,
 *                                                            the day's result or the event's end
 *
 * After a skip the end goes on by itself once MATCH_LIVE.skipEndHoldMs has
 * passed (SeriesRoom), so a skip stays one click; after the last whistle it
 * waits for Continue.
 *
 * The viewing cursor is kept per series in sessionStorage (never in the save):
 * a reload, or a trip to HQ and back, reopens the room on the game that was on
 * screen (from its kickoff), or on its end. A new tab counts every game played
 * as seen (the next game, or the end).
 */

export type RoomMoment = "plan" | "live" | "break" | "end";

/** What the room shows for a series with `played` games, `over` or not, `watched` whistles seen. */
export function roomMomentOf(played: number, over: boolean, watched: number): RoomMoment {
  if (played === 0) return "plan";
  if (watched < played) return "live";
  return over ? "end" : "break";
}

/** Where the room opens: the stored cursor, else every game played counts as seen; never past the games played. */
export function initialWatched(stored: number | null | undefined, played: number): number {
  if (stored === null || stored === undefined || !Number.isFinite(stored)) return played;
  return Math.max(0, Math.min(Math.floor(stored), played));
}

/** The cursor to keep: the game on screen counts once its whistle has gone (the coach's read lingering on it). */
export function whistlesSeen(watched: number, linger: boolean, played: number): number {
  return Math.max(0, Math.min(watched + (linger ? 1 : 0), played));
}

const PREFIX = "rd:career:series:";

/** The session key of one series' viewing cursor (a round key repeats from event to event, so the event is in it). */
export function seriesCursorKey(careerSeed: number, eventId: string, roundKey: string): string {
  return `${careerSeed}:${eventId}:${roundKey}`;
}

export function readSeriesCursor(key: string): number | null {
  try {
    if (typeof sessionStorage === "undefined") return null;
    const raw = sessionStorage.getItem(PREFIX + key);
    if (raw === null) return null;
    const n = Number(raw);
    return Number.isInteger(n) && n >= 0 ? n : null;
  } catch {
    // Storage blocked (sandboxed frame, privacy mode): the room opens as a new tab would.
    return null;
  }
}

export function writeSeriesCursor(key: string, watched: number): void {
  try {
    if (typeof sessionStorage === "undefined") return;
    sessionStorage.setItem(PREFIX + key, String(watched));
  } catch {
    // Best effort, see readSeriesCursor.
  }
}
