/**
 * v2.3 friends league: the room. The organizer's browser holds the room's
 * state and is its only writer; the friends' browsers send it short messages
 * (I am here, my draft is at pick n, here is my team, I left, a series
 * control) and receive the whole state back after every change. Pure: the
 * transport (`lib/leagueLive.ts`) and the clock (the room's, synced to the
 * rooms Worker) are the caller's.
 *
 *   draft  the room is open: whoever arrives takes a seat and drafts at once
 *          (no seat count to choose, the format follows the teams). Once every
 *          seat is ready the league starts on its own after a short countdown,
 *          which the organizer can hold to wait for more friends.
 *   live   the teams are revealed together and the show runs itself: each
 *          round's series are broadcasts on the room's clock (every screen on
 *          a series shows the same moment, `leaguePlayhead.ts`); the series'
 *          friends set its speed and vote to skip replays (`SeriesLive`); then
 *          the results, then the next round (`stepDueAt`, driven by the
 *          organizer's screen).
 *
 * Until the reveal the state goes out without the teams (`publicRoom`): a
 * friend's screen only learns that a seat is ready.
 */

import { LEAGUE } from "@/config/balance";
import { parseTeam } from "../duelLink";
import type { DuelMode } from "../duelRules";
import { liveSettings, type PlayEvent } from "./leaguePlayhead";
import type { LeagueStep } from "./leagueSim";

export type RoomPhase = "draft" | "live";

export interface RoomSeat {
  id: string;
  name: string;
  bot?: boolean;
  /** The team as the link writes it (`encodeTeam`); stripped from the public state until the reveal. */
  team?: string;
  /** A team is in (kept in the public state when the team is stripped). */
  ready?: boolean;
  /** Picks made so far while drafting (the room strip's progress). */
  picks?: number;
}

/**
 * A series broadcast in the round on screen (Miguel, 17/12): what its friends did (a speed, a replay skipped,
 * every replay skipped) as events at room times every screen applies, the votes still open, and when each
 * game's play ended, as a screen on it worked out (the next game starts `nextGameMs` later).
 */
export interface SeriesLive {
  ev: PlayEvent[];
  /** Open votes: a speed (`speed:<v>`), one replay (`<game>:<replay>`) or every replay (`all`), with the seats that asked. */
  votes: Record<string, string[]>;
  ends: (number | null)[];
}

export interface LeagueRoomState {
  /** 3: the round's series are broadcasts on the room's clock (2 waited for each screen; 1 had a lobby). */
  v: 3;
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
  /** The step on screen once live (an index into `leagueSteps`), and when it began (room ms). */
  cursor: number;
  stepAt: number;
  /** The round on screen's broadcasts, by series id (empty outside a round). */
  live: Record<string, SeriesLive>;
  /** Grows with every change: a browser keeps the newest state it got. */
  rev: number;
}

export type RoomMsg =
  | { t: "hello"; from: string }
  | { t: "join"; from: string; name: string }
  | { t: "entry"; from: string; name: string; team: string }
  | { t: "unlock"; from: string }
  | { t: "leave"; from: string }
  | { t: "progress"; from: string; picks: number }
  | ({ t: "ctl"; from: string } & SeriesCtl)
  | { t: "state"; from: string; state: LeagueRoomState };

/** A series control: a speed, a vote to skip one replay or every replay, or when a game's play ends. */
export type CtlBody =
  | { k: "speed"; v: number }
  | { k: "skip"; g: number; rep: number }
  | { k: "all" }
  | { k: "end"; g: number; at: number; n: number };

/** A control for a series of the round on screen (`step` = the room's cursor). */
export type SeriesCtl = CtlBody & { step: number; series: string };

/** What the organizer's screen knows when it applies a control: the room's time, a series' friends, who is on. */
export interface CtlContext {
  now: number;
  /** The human seats of a series of the round on screen (null: not one of its series). */
  players(series: string): readonly string[] | null;
  online: readonly string[];
}

const SEAT_NAME_MAX = 16;
const cleanName = (name: unknown): string => (typeof name === "string" ? name.replace(/\s+/g, " ").trim().slice(0, SEAT_NAME_MAX) : "");

export function newRoom(invite: string, host: string, hostName: string): LeagueRoomState {
  return { v: 3, invite, host, phase: "draft", seats: [{ id: host, name: cleanName(hostName) }], startsAt: null, hold: false, cursor: 0, stepAt: 0, live: {}, rev: 1 };
}

/** A stored or received state this version reads (older rooms are dropped). */
export const isRoomState = (s: unknown): s is LeagueRoomState =>
  Boolean(s && typeof s === "object" && (s as LeagueRoomState).v === 3 && Array.isArray((s as LeagueRoomState).seats));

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
  return bump(s, { phase: "live", seats: s.seats.filter((x) => x.team), startsAt: null, hold: false, cursor: 0, stepAt: now, live: {} });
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
  return bump(s, { cursor, stepAt: now, live: {} });
}

/** A drafting seat's progress (picks made). */
export function setProgress(s: LeagueRoomState, id: string, picks: number): LeagueRoomState {
  const i = s.seats.findIndex((x) => x.id === id);
  if (s.phase !== "draft" || i < 0 || !Number.isInteger(picks) || picks < 0 || picks > 12 || s.seats[i].picks === picks) return s;
  const seats = [...s.seats];
  seats[i] = { ...seats[i], picks };
  return bump(s, { seats });
}

const EMPTY_LIVE: SeriesLive = { ev: [], votes: {}, ends: [] };

/** The vote key of a speed (`speed:2`). */
export const SPEED_VOTE = "speed:";

/** A series' broadcast in the round on screen (an empty one before anything happened). */
export const seriesLive = (s: Pick<LeagueRoomState, "live">, series: string): SeriesLive => s.live?.[series] ?? EMPTY_LIVE;

/** Votes a replay skip needs: the series' friends with the room open (at least one, the asker). */
export function votesNeeded(players: readonly string[], online: readonly string[]): number {
  return Math.max(1, players.filter((id) => online.includes(id)).length);
}

/**
 * A series control, by seat `from`. Only the series' own friends set its speed or vote; any screen on it may
 * say when a game's play ends (they all work out the same moment), counted only when it knew every event so
 * far (`n`), so a late report cannot undo a speed change.
 */
export function applyCtl(s: LeagueRoomState, from: string, c: SeriesCtl, ctx: CtlContext): LeagueRoomState {
  if (s.phase !== "live" || c.step !== s.cursor || typeof c.series !== "string") return s;
  const players = ctx.players(c.series);
  if (!players) return s;
  const cur = seriesLive(s, c.series);
  const put = (next: SeriesLive) => bump(s, { live: { ...s.live, [c.series]: next } });
  if (c.k === "end") {
    if (!Number.isInteger(c.g) || c.g < 0 || c.g > 8 || typeof c.at !== "number" || !Number.isFinite(c.at) || c.at < s.stepAt) return s;
    if (c.n !== cur.ev.length || cur.ends[c.g] === c.at) return s;
    const ends = [...cur.ends];
    while (ends.length <= c.g) ends.push(null);
    ends[c.g] = c.at;
    return put({ ...cur, ends });
  }
  if (!players.includes(from)) return s;
  if (c.k === "speed") {
    // A speed is a vote too (Miguel, 17/12: one friend alone changed it for both). One speed vote per
    // friend: a new pick replaces the last; picking the speed on air withdraws it.
    if (!(LEAGUE.show.speeds as readonly number[]).includes(c.v)) return s;
    const votes: Record<string, string[]> = {};
    for (const [k, ids] of Object.entries(cur.votes)) {
      const left = k.startsWith(SPEED_VOTE) ? ids.filter((id) => id !== from) : ids;
      if (left.length) votes[k] = left;
    }
    const key = `${SPEED_VOTE}${c.v}`;
    if (liveSettings(cur.ev, ctx.now, LEAGUE.show.defaultSpeed).speed === c.v) {
      return JSON.stringify(votes) === JSON.stringify(cur.votes) ? s : put({ ...cur, votes });
    }
    const voters = [...(votes[key] ?? []), from];
    if (voters.length < votesNeeded(players, ctx.online)) return put({ ...cur, votes: { ...votes, [key]: voters } });
    for (const k of Object.keys(votes)) if (k.startsWith(SPEED_VOTE)) delete votes[k];
    return put({ ...cur, ev: [...cur.ev, { at: ctx.now, k: "speed", v: c.v }], votes });
  }
  if (c.k === "all" && cur.ev.some((e) => e.k === "all")) return s;
  if (c.k === "skip" && (!Number.isInteger(c.g) || !Number.isInteger(c.rep) || c.g < 0 || c.rep < 0)) return s;
  const key = c.k === "all" ? "all" : `${c.g}:${c.rep}`;
  const asked = cur.votes[key] ?? [];
  if (asked.includes(from)) return s;
  const voters = [...asked, from];
  if (voters.length < votesNeeded(players, ctx.online)) return put({ ...cur, votes: { ...cur.votes, [key]: voters } });
  const votes = { ...cur.votes };
  delete votes[key];
  const event: PlayEvent = c.k === "all" ? { at: ctx.now, k: "all" } : { at: ctx.now, k: "skip", g: c.g, rep: c.rep };
  return put({ ...cur, ev: [...cur.ev, event], votes });
}

/**
 * When game `g` of a series starts (room ms): `nextGameMs` after the game before it ended. A game nobody has
 * timed (no screen on it could read its track) counts `gameCapMs`, so a series never waits forever.
 */
export function gameStartAt(live: SeriesLive, g: number, stepAt: number): number {
  const S = LEAGUE.show;
  let start = stepAt + S.introMs;
  for (let i = 0; i < g; i++) start = (live.ends[i] ?? start + S.gameCapMs) + S.nextGameMs;
  return start;
}

/** When game `g`'s play ends (room ms): as a screen timed it, else its cap. */
export function gameEndAt(live: SeriesLive, g: number, stepAt: number): number {
  return live.ends[g] ?? gameStartAt(live, g, stepAt) + LEAGUE.show.gameCapMs;
}

/** When a series' broadcast is over (room ms): its last game's play ended. */
export function seriesOverAt(live: SeriesLive, games: number, stepAt: number): number {
  return games > 0 ? gameEndAt(live, games - 1, stepAt) : stepAt + LEAGUE.show.introMs;
}

/**
 * When the show moves on from its step (room ms; null = it stays, the champion). A round ends
 * `doneGraceMs` after the last of its `watched` series (those with a friend on screen); with none, at once.
 * `s` is the room's step, or a friend's own when they carry on alone.
 */
export function stepDueAt(
  s: Pick<LeagueRoomState, "stepAt" | "live">,
  step: LeagueStep | undefined,
  watched: readonly { id: string; games: number }[],
): number | null {
  const S = LEAGUE.show;
  if (!step || step.kind === "champion") return null;
  if (step.kind === "reveal") return s.stepAt + S.revealMs;
  if (step.kind === "table" || step.kind === "bracket") return s.stepAt + S.tableMs;
  if (!watched.length) return s.stepAt + S.introMs;
  return Math.max(...watched.map((m) => seriesOverAt(seriesLive(s, m.id), m.games, s.stepAt))) + S.doneGraceMs;
}

/** The organizer's answer to a friend's message: the next state (the same object when nothing changed). */
export function hostReceive(s: LeagueRoomState, msg: RoomMsg, mode: DuelMode, ctx?: CtlContext): LeagueRoomState {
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
    case "progress":
      return setProgress(s, msg.from, msg.picks);
    case "ctl":
      return ctx ? applyCtl(s, msg.from, msg, ctx) : s;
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
