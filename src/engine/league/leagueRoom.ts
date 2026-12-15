/**
 * v2.3 friends league: the room. The organizer's browser holds the room's
 * state and is its only writer; the friends' browsers send it short messages
 * (I am here, here is my team, I am redrafting, I left, I watched my series)
 * and receive the whole state back after every change. Pure: the transport
 * (`lib/leagueLive.ts`) and the clock are the caller's.
 *
 *   draft  the room is open: whoever arrives takes a seat and drafts at once
 *          (no seat count to choose, the format follows the teams). Once every
 *          seat is ready the league starts on its own after a short countdown,
 *          which the organizer can hold to wait for more friends.
 *   live   the teams are revealed together and the show runs itself: each
 *          round everyone watches their own series, then the results, then the
 *          next round (`stepDueAt`, driven by the organizer's screen).
 *
 * Until the reveal the state goes out without the teams (`publicRoom`): a
 * friend's screen only learns that a seat is ready.
 */

import { LEAGUE } from "@/config/balance";
import { parseTeam } from "../duelLink";
import type { DuelMode } from "../duelRules";
import type { LeagueSeries, LeagueStep } from "./leagueSim";

export type RoomPhase = "draft" | "live";

export interface RoomSeat {
  id: string;
  name: string;
  bot?: boolean;
  /** The team as the link writes it (`encodeTeam`); stripped from the public state until the reveal. */
  team?: string;
  /** A team is in (kept in the public state when the team is stripped). */
  ready?: boolean;
}

export interface LeagueRoomState {
  /** 2: the room that fills as friends arrive and runs itself (1 had a lobby, a seat count and a clock). */
  v: 2;
  /** The invite code (`encodeInvite`): the room and its rules. */
  invite: string;
  /** The organizer's seat id. */
  host: string;
  phase: RoomPhase;
  seats: RoomSeat[];
  /** When the automatic start fires (epoch ms): set once every seat is ready, cleared when one is not. */
  startsAt: number | null;
  /** The organizer held the automatic start (more friends are coming). */
  hold: boolean;
  /** The step on screen once live (an index into `leagueSteps`), and when it began (epoch ms). */
  cursor: number;
  stepAt: number;
  /** Seats that have watched their series in the current round. */
  watched: string[];
  /** Grows with every change: a browser keeps the newest state it got. */
  rev: number;
}

export type RoomMsg =
  | { t: "hello"; from: string }
  | { t: "join"; from: string; name: string }
  | { t: "entry"; from: string; name: string; team: string }
  | { t: "unlock"; from: string }
  | { t: "leave"; from: string }
  | { t: "watched"; from: string; step: number }
  | { t: "state"; from: string; state: LeagueRoomState };

const SEAT_NAME_MAX = 16;
const cleanName = (name: unknown): string => (typeof name === "string" ? name.replace(/\s+/g, " ").trim().slice(0, SEAT_NAME_MAX) : "");

export function newRoom(invite: string, host: string, hostName: string): LeagueRoomState {
  return { v: 2, invite, host, phase: "draft", seats: [{ id: host, name: cleanName(hostName) }], startsAt: null, hold: false, cursor: 0, stepAt: 0, watched: [], rev: 1 };
}

/** A stored or received state this version reads (older rooms are dropped). */
export const isRoomState = (s: unknown): s is LeagueRoomState =>
  Boolean(s && typeof s === "object" && (s as LeagueRoomState).v === 2 && Array.isArray((s as LeagueRoomState).seats));

const bump = (s: LeagueRoomState, patch: Partial<LeagueRoomState>): LeagueRoomState => ({ ...s, ...patch, rev: s.rev + 1 });
const hasTeam = (seat: RoomSeat): boolean => Boolean(seat.team || seat.ready);

/** Seats still open. */
export const freeSeats = (s: LeagueRoomState): number => Math.max(0, LEAGUE.maxTeams - s.seats.length);

/** The state as it goes out: before the reveal, every team is stripped and only `ready` says it is in. */
export function publicRoom(s: LeagueRoomState): LeagueRoomState {
  if (s.phase === "live") return s;
  return { ...s, seats: s.seats.map(({ team, ...rest }) => (team ? { ...rest, ready: true } : rest)) };
}

/** Seat (or re-seat) a team. A seat that is new needs a free seat and a room not yet live. */
export function setSeatTeam(s: LeagueRoomState, id: string, name: string, team: string | null, bot = false): LeagueRoomState {
  const i = s.seats.findIndex((x) => x.id === id);
  if (i < 0) {
    if (s.phase === "live" || s.seats.length >= LEAGUE.maxTeams) return s;
    const seat: RoomSeat = { id, name: cleanName(name), ...(bot ? { bot: true } : {}), ...(team ? { team } : {}) };
    return bump(s, { seats: [...s.seats, seat] });
  }
  if (s.phase === "live") return s;
  const prev = s.seats[i];
  const seat: RoomSeat = { id, name: cleanName(name) || prev.name, ...(prev.bot ? { bot: true } : {}), ...(team ? { team } : {}) };
  if (JSON.stringify(seat) === JSON.stringify(prev)) return s;
  const seats = [...s.seats];
  seats[i] = seat;
  return bump(s, { seats });
}

export function removeSeat(s: LeagueRoomState, id: string): LeagueRoomState {
  if (s.phase === "live" || id === s.host || !s.seats.some((x) => x.id === id)) return s;
  return bump(s, { seats: s.seats.filter((x) => x.id !== id) });
}

/** Seats with a team, and seats still drafting. */
export function readiness(s: LeagueRoomState): { ready: number; waiting: number } {
  const ready = s.seats.filter(hasTeam).length;
  return { ready, waiting: s.seats.length - ready };
}

/** Every seat is ready, and there are two teams at least. */
export const allReady = (s: LeagueRoomState): boolean => {
  const { ready, waiting } = readiness(s);
  return s.phase === "draft" && waiting === 0 && ready >= LEAGUE.minTeams;
};

/** The reveal: seats without a team leave, the rest play in seat order. */
export function startLeague(s: LeagueRoomState, now: number): LeagueRoomState {
  if (s.phase !== "draft" || s.seats.filter((x) => x.team).length < LEAGUE.minTeams) return s;
  return bump(s, { phase: "live", seats: s.seats.filter((x) => x.team), startsAt: null, hold: false, cursor: 0, stepAt: now, watched: [] });
}

/**
 * The automatic start, run by the organizer's screen after every change and on
 * a timer: everyone ready starts the countdown, a seat that is not stops it,
 * and the countdown's end starts the league. A held room waits for the organizer.
 */
export function tickStart(s: LeagueRoomState, now: number): LeagueRoomState {
  if (s.phase !== "draft") return s;
  if (!allReady(s) || s.hold) return s.startsAt === null ? s : bump(s, { startsAt: null });
  if (s.startsAt === null) return bump(s, { startsAt: now + LEAGUE.startCountdownMs });
  return now >= s.startsAt ? startLeague(s, now) : s;
}

/** The organizer waits for more friends (or lets the room start on its own again). */
export function holdStart(s: LeagueRoomState, hold: boolean): LeagueRoomState {
  if (s.phase !== "draft" || s.hold === hold) return s;
  return bump(s, { hold, startsAt: null });
}

export function moveCursor(s: LeagueRoomState, to: number, steps: number, now: number): LeagueRoomState {
  const cursor = Math.min(Math.max(0, to), Math.max(0, steps - 1));
  if (s.phase !== "live" || cursor === s.cursor) return s;
  return bump(s, { cursor, stepAt: now, watched: [] });
}

/** A seat has watched its series in the round on screen. */
export function markWatched(s: LeagueRoomState, id: string, step: number): LeagueRoomState {
  if (s.phase !== "live" || step !== s.cursor || s.watched.includes(id) || !s.seats.some((x) => x.id === id)) return s;
  return bump(s, { watched: [...s.watched, id] });
}

/**
 * When the show moves on from its step (epoch ms; null = it stays, the
 * champion). A round waits for `waitOn` (the seats on screen with a series in
 * it) to have watched, but no longer than its longest series allows. `s` is
 * the room's step, or a friend's own when they carry on alone.
 */
export function stepDueAt(
  s: Pick<LeagueRoomState, "stepAt" | "watched">,
  step: LeagueStep | undefined,
  series: readonly LeagueSeries[],
  waitOn: readonly string[],
): number | null {
  const S = LEAGUE.show;
  if (!step || step.kind === "champion") return null;
  if (step.kind === "reveal") return s.stepAt + S.revealMs;
  if (step.kind === "table" || step.kind === "bracket") return s.stepAt + S.tableMs;
  if (waitOn.every((id) => s.watched.includes(id))) return s.stepAt;
  const longest = Math.max(1, ...series.map((m) => m.series.games.length));
  return s.stepAt + longest * S.gameCapMs;
}

/** The organizer's answer to a friend's message: the next state (the same object when nothing changed). */
export function hostReceive(s: LeagueRoomState, msg: RoomMsg, mode: DuelMode): LeagueRoomState {
  if (!msg || typeof msg !== "object" || typeof msg.from !== "string" || msg.from === s.host) return s;
  switch (msg.t) {
    case "join":
      return s.seats.some((x) => x.id === msg.from) ? s : setSeatTeam(s, msg.from, msg.name, null);
    case "entry":
      if (typeof msg.team !== "string" || !parseTeam(msg.team, mode)) return s;
      return setSeatTeam(s, msg.from, msg.name, msg.team);
    case "unlock": {
      const seat = s.seats.find((x) => x.id === msg.from);
      return seat ? setSeatTeam(s, seat.id, seat.name, null) : s;
    }
    case "leave":
      return removeSeat(s, msg.from);
    case "watched":
      return typeof msg.step === "number" ? markWatched(s, msg.from, msg.step) : s;
    default:
      return s;
  }
}

/** A friend keeps the newest state from the organizer it knows (never one from anyone else). */
export function guestReceive(current: LeagueRoomState | null, msg: RoomMsg, invite: string): LeagueRoomState | null {
  if (!msg || msg.t !== "state" || !isRoomState(msg.state) || msg.state.invite !== invite) return current;
  const next = msg.state;
  if (next.host !== msg.from) return current;
  if (current && current.host === next.host && next.rev <= current.rev) return current;
  if (current && current.host !== next.host) return current;
  return next;
}
