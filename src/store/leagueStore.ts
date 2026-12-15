/**
 * v2.3 friends league: the league's bits that are not the draft or the
 * matches. Light on purpose (no dataset, no run store), like `duelStore.ts`.
 *
 *  - `leagueSeatId`: this browser's seat id in every room (random, kept).
 *  - `leagueSeatKey`: the secret that proves the seat id is this browser's to
 *    the live rooms (`lib/leagueLive.ts`): the first browser to use an id in a
 *    room keeps it there. Random, kept, never shown.
 *  - The league record: the rooms this browser opened or joined, so a reload
 *    finds the organizer's room (the organizer's browser holds it: it is the
 *    room's only writer) and a friend's own team. A plain localStorage key,
 *    outside the zustand persist contract; at most `RECORD_MAX` rooms; the game
 *    works without it (private window: the room lives as long as the tab).
 *  - `trackLeague`: the one analytics event of the loop, `league_played`.
 */

import type { LeagueSetup } from "@/engine/league/leagueRules";
import type { LeagueRoomState } from "@/engine/league/leagueRoom";
import { trackEvent } from "@/lib/analytics";

export const LEAGUE_RECORD_KEY = "rocket-draft:leagues:v1";
const SEAT_KEY = "rocket-draft:league-seat:v1";
const SEAT_SECRET_KEY = "rocket-draft:league-key:v1";
const RECORD_MAX = 12;

export interface LeagueRecord {
  room: string;
  role: "host" | "guest";
  invite: string;
  /** The organizer: the room itself. A friend: the last state the organizer sent. */
  state?: LeagueRoomState;
  /** This browser's own team for the room (`encodeTeam`), once drafted. */
  team?: string;
  /** The name this browser plays under in the room. */
  name: string;
  /** A friend took a seat (asked the organizer for one). */
  joined?: boolean;
  t: number;
}

let memorySeat: string | null = null;

/** This browser's seat id (the same in every room). */
export function leagueSeatId(): string {
  try {
    const kept = window.localStorage.getItem(SEAT_KEY);
    if (kept && /^p[0-9a-z]{6,12}$/.test(kept)) return kept;
    const id = `p${Math.floor(Math.random() * 36 ** 8).toString(36).padStart(8, "0")}`;
    window.localStorage.setItem(SEAT_KEY, id);
    return id;
  } catch {
    memorySeat ??= `p${Math.floor(Math.random() * 36 ** 8).toString(36).padStart(8, "0")}`;
    return memorySeat;
  }
}

let memorySecret: string | null = null;

const randomSecret = (): string => {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(36).padStart(2, "0")).join("");
};

/** This browser's seat key for the live rooms (the same in every room). */
export function leagueSeatKey(): string {
  try {
    const kept = window.localStorage.getItem(SEAT_SECRET_KEY);
    if (kept && /^[0-9a-z]{32}$/.test(kept)) return kept;
    const key = randomSecret();
    window.localStorage.setItem(SEAT_SECRET_KEY, key);
    return key;
  } catch {
    memorySecret ??= randomSecret();
    return memorySecret;
  }
}

const memoryRecords = new Map<string, LeagueRecord>();

function readAll(): LeagueRecord[] {
  try {
    const raw = window.localStorage.getItem(LEAGUE_RECORD_KEY);
    const list = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(list)) return [...memoryRecords.values()];
    return list.filter(
      (e): e is LeagueRecord => !!e && typeof e === "object" && typeof (e as LeagueRecord).room === "string" && typeof (e as LeagueRecord).invite === "string",
    );
  } catch {
    return [...memoryRecords.values()];
  }
}

/** The record of a room in this browser, or null. */
export function readLeagueRecord(room: string): LeagueRecord | null {
  return readAll().find((r) => r.room === room) ?? memoryRecords.get(room) ?? null;
}

/** The rooms this browser took part in, newest first. */
export function listLeagueRecords(): LeagueRecord[] {
  return readAll().sort((a, b) => b.t - a.t);
}

/** Write a room's record (merged over the one kept). Never throws. */
export function saveLeagueRecord(rec: Partial<LeagueRecord> & Pick<LeagueRecord, "room">): LeagueRecord | null {
  const prev = readLeagueRecord(rec.room);
  const next = { ...(prev ?? { role: "guest", invite: "", name: "" }), ...rec, t: Date.now() } as LeagueRecord;
  if (!next.invite) return null;
  memoryRecords.set(next.room, next);
  try {
    const rest = readAll().filter((r) => r.room !== next.room);
    window.localStorage.setItem(LEAGUE_RECORD_KEY, JSON.stringify([next, ...rest].slice(0, RECORD_MAX)));
  } catch {
    // Storage off or full: the room lives in memory for this tab.
  }
  return next;
}

/** Forget a room (the organizer closed it, or a friend left). */
export function dropLeagueRecord(room: string): void {
  memoryRecords.delete(room);
  try {
    window.localStorage.setItem(LEAGUE_RECORD_KEY, JSON.stringify(readAll().filter((r) => r.room !== room)));
  } catch {
    // nothing to do
  }
}

export type LeagueAction = "created" | "joined" | "drafted" | "started" | "finished" | "invalid";

/** One `league_played` event. Never the seed, the room, the names or the link. */
export function trackLeague(
  action: LeagueAction,
  setup: LeagueSetup | null,
  extra: { role?: "host" | "guest"; teams?: number; bots?: number; live?: boolean; reason?: string } = {},
): void {
  const f = setup?.format;
  trackEvent("league_played", {
    action,
    role: extra.role ?? null,
    mode: setup?.rules.mode ?? null,
    region: setup ? (setup.rules.region ?? "worldwide") : null,
    rerolls: setup?.rules.rerolls ?? null,
    showOverall: setup?.rules.showOverall ?? null,
    teams: extra.teams ?? null,
    bots: extra.bots ?? null,
    live: extra.live ?? null,
    format: f ? `${f.groups}g-bo${f.groupBestOf}-p${f.playoffTeams}-bo${f.playoffBestOf}-f${f.finalBestOf}` : null,
    reason: extra.reason ?? null,
  });
}
