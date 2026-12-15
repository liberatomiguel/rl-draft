/**
 * v2.3 friends league: the room. The organizer's browser holds the room's
 * state and is its only writer; the friends' browsers send it short messages
 * (I am here, here is my team, I am redrafting, I left) and receive the whole
 * state back after every change. Pure: the transport (`lib/leagueLive.ts`) and
 * the clock are the caller's.
 *
 *   lobby  friends join through the invite; the organizer can add bots
 *   draft  everyone drafts the same boards; a seat is ready once its team is in
 *   live   the teams are revealed together and the organizer moves the room
 *          through the league step by step (`leagueSteps`)
 *
 * Until the reveal the state goes out without the teams (`publicRoom`): a
 * friend's screen only learns that a seat is ready.
 */

import { LEAGUE } from "@/config/balance";
import { parseTeam } from "../duelLink";
import type { DuelMode } from "../duelRules";

export type RoomPhase = "lobby" | "draft" | "live";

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
  v: 1;
  /** The invite code (`encodeInvite`): the room and its rules. */
  invite: string;
  /** The organizer's seat id. */
  host: string;
  phase: RoomPhase;
  /** When the draft clock runs out (epoch ms), or null. */
  draftEndsAt: number | null;
  seats: RoomSeat[];
  /** The step on screen once live (an index into `leagueSteps`). */
  cursor: number;
  /** The match the organizer is showing everyone, if any. */
  watch: { match: string; game: number } | null;
  /** Grows with every change: a browser keeps the newest state it got. */
  rev: number;
}

export type RoomMsg =
  | { t: "hello"; from: string }
  | { t: "join"; from: string; name: string }
  | { t: "entry"; from: string; name: string; team: string }
  | { t: "unlock"; from: string }
  | { t: "leave"; from: string }
  | { t: "state"; from: string; state: LeagueRoomState };

const SEAT_NAME_MAX = 16;
const cleanName = (name: unknown): string => (typeof name === "string" ? name.replace(/\s+/g, " ").trim().slice(0, SEAT_NAME_MAX) : "");

export function newRoom(invite: string, host: string, hostName: string): LeagueRoomState {
  return { v: 1, invite, host, phase: "lobby", draftEndsAt: null, seats: [{ id: host, name: cleanName(hostName) }], cursor: 0, watch: null, rev: 1 };
}

const bump = (s: LeagueRoomState, patch: Partial<LeagueRoomState>): LeagueRoomState => ({ ...s, ...patch, rev: s.rev + 1 });
const hasTeam = (seat: RoomSeat): boolean => Boolean(seat.team || seat.ready);

/** Seats still open. */
export const freeSeats = (s: LeagueRoomState, maxTeams: number): number => Math.max(0, maxTeams - s.seats.length);

/** The state as it goes out: before the reveal, every team is stripped and only `ready` says it is in. */
export function publicRoom(s: LeagueRoomState): LeagueRoomState {
  if (s.phase === "live") return s;
  return { ...s, seats: s.seats.map(({ team, ...rest }) => (team ? { ...rest, ready: true } : rest)) };
}

/** Seat (or re-seat) a team. A seat that is new needs a free seat and a room not yet live. */
export function setSeatTeam(s: LeagueRoomState, maxTeams: number, id: string, name: string, team: string | null, bot = false): LeagueRoomState {
  const i = s.seats.findIndex((x) => x.id === id);
  if (i < 0) {
    if (s.phase === "live" || s.seats.length >= maxTeams) return s;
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

/** The organizer opens the draft; the clock (if any) starts now. */
export function startDraft(s: LeagueRoomState, now: number, minutes: number): LeagueRoomState {
  if (s.phase !== "lobby") return s;
  return bump(s, { phase: "draft", draftEndsAt: minutes > 0 ? now + minutes * 60_000 : null });
}

/** Seats with a team, and humans still drafting. */
export function readiness(s: LeagueRoomState): { ready: number; waiting: number } {
  const ready = s.seats.filter(hasTeam).length;
  return { ready, waiting: s.seats.length - ready };
}

/** Can the organizer start the league now? Everyone is in, or the clock ran out, with two teams at least. */
export function canStartLeague(s: LeagueRoomState, now: number): boolean {
  if (s.phase !== "draft") return false;
  const { ready, waiting } = readiness(s);
  const clockOut = s.draftEndsAt !== null && now >= s.draftEndsAt;
  return ready >= LEAGUE.minTeams && (waiting === 0 || clockOut);
}

/** The reveal: seats without a team leave, the rest play in seat order. */
export function startLeague(s: LeagueRoomState): LeagueRoomState {
  if (s.phase !== "draft") return s;
  return bump(s, { phase: "live", seats: s.seats.filter((x) => x.team), cursor: 0, watch: null, draftEndsAt: null });
}

export function moveCursor(s: LeagueRoomState, to: number, steps: number): LeagueRoomState {
  const cursor = Math.min(Math.max(0, to), Math.max(0, steps - 1));
  if (s.phase !== "live" || cursor === s.cursor) return s;
  return bump(s, { cursor, watch: null });
}

export function setWatch(s: LeagueRoomState, watch: LeagueRoomState["watch"]): LeagueRoomState {
  if (s.phase !== "live" || JSON.stringify(watch) === JSON.stringify(s.watch)) return s;
  return bump(s, { watch });
}

/** The organizer's answer to a friend's message: the next state (the same object when nothing changed). */
export function hostReceive(s: LeagueRoomState, msg: RoomMsg, maxTeams: number, mode: DuelMode): LeagueRoomState {
  if (!msg || typeof msg !== "object" || typeof msg.from !== "string" || msg.from === s.host) return s;
  switch (msg.t) {
    case "join":
      return s.seats.some((x) => x.id === msg.from) ? s : setSeatTeam(s, maxTeams, msg.from, msg.name, null);
    case "entry":
      if (typeof msg.team !== "string" || !parseTeam(msg.team, mode)) return s;
      return setSeatTeam(s, maxTeams, msg.from, msg.name, msg.team);
    case "unlock": {
      const seat = s.seats.find((x) => x.id === msg.from);
      return seat ? setSeatTeam(s, maxTeams, seat.id, seat.name, null) : s;
    }
    case "leave":
      return s.phase === "lobby" ? removeSeat(s, msg.from) : s;
    default:
      return s;
  }
}

/** A friend keeps the newest state from the organizer it knows (never one from anyone else). */
export function guestReceive(current: LeagueRoomState | null, msg: RoomMsg, invite: string): LeagueRoomState | null {
  if (!msg || msg.t !== "state" || !msg.state || msg.state.v !== 1 || msg.state.invite !== invite) return current;
  const next = msg.state;
  if (next.host !== msg.from) return current;
  if (current && current.host === next.host && next.rev <= current.rev) return current;
  if (current && current.host !== next.host) return current;
  return next;
}
