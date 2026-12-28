/**
 * v2.3 friends league: the room. The organizer's browser holds the room's
 * state and is its only writer; the friends' browsers send it short messages
 * (I am here, I am ready, my draft is at pick n, here is my team, I left, a
 * series control) and receive the whole state back after every change. Pure:
 * the transport (`lib/leagueLive.ts`) and the clock (the room's, synced to
 * the rooms Worker) are the caller's.
 *
 *   lobby  the room is open (Miguel, 18/12): whoever arrives takes a seat and
 *          says they are ready; the organizer adds bots and starts once every
 *          friend is ready (two teams at least).
 *   draft  everyone drafts at the same time, against one clock
 *          (`LEAGUE.draftMs`). The league is revealed once every team is in;
 *          when the clock runs out, a seat still without a team gets one.
 *   live   the teams and the groups are revealed and the show runs itself: each
 *          round's series are broadcasts on the room's clock (every screen on
 *          a series shows the same moment, `leaguePlayhead.ts`); the series'
 *          friends vote its speed, highlights and replays (`SeriesLive`); then
 *          the results, then the next round (`stepDueAt`, driven by the
 *          organizer's screen).
 *
 * Until the reveal the state goes out without the teams (`publicRoom`): a
 * friend's screen only learns that a seat is ready.
 */

import { parseCar } from "@/lib/garage/code";
import { LEAGUE } from "@/config/balance";
import { parseTeam } from "../duelLink";
import type { DuelMode } from "../duelRules";
import { liveSettings, type PlayEvent } from "./leaguePlayhead";
import type { LeagueStep } from "./leagueSim";

export type RoomPhase = "lobby" | "draft" | "live";

export interface RoomSeat {
  id: string;
  name: string;
  bot?: boolean;
  /** The team as the link writes it (`encodeTeam`); stripped from the public state until the reveal. */
  team?: string;
  /** A team is in (kept in the public state when the team is stripped). */
  ready?: boolean;
  /** Ready in the lobby (a friend's own switch; bots and the organizer need none). */
  set?: boolean;
  /** Picks made so far while drafting (the room strip's progress). */
  picks?: number;
  /** The seat's car (`carCode`), worn by its three cars on every screen (#440). */
  car?: string;
}

/**
 * A series broadcast in the round on screen (Miguel, 17/12): what its friends did (a speed, highlights on or
 * off, a replay skipped, replays off or back on) as events at room times every screen applies, the votes still
 * open, when each game's play ended as a screen on it worked out (the next game starts `nextGameMs` later), and
 * each game's load gate (18/12: a game starts once its friends' screens have it loaded).
 */
export interface SeriesLive {
  ev: PlayEvent[];
  /** Open votes: a speed (`speed:<v>`), highlights (`hl:1`, `hl:0`), one replay (`<game>:<replay>`) or every replay (`all:1`, `all:0`), with the seats that asked. */
  votes: Record<string, string[]>;
  ends: (number | null)[];
  /** The seats whose screen has each game loaded. */
  ld?: string[][];
  /** When each game starts, once its gate opened (room ms). */
  go?: (number | null)[];
  /**
   * v2.3.5: a skip that passed (room ms). For a series, game `g` may start from this moment (its gap was
   * skipped). Under `STEP_VOTE`, index 0 is the moment the room voted to skip the step on screen.
   */
  sk?: (number | null)[];
}

export interface LeagueRoomState {
  /** 4: a lobby, then one draft for everyone against a clock (3 drafted on arrival). */
  v: 4;
  /** The invite code (`encodeInvite`): the room and its rules. */
  invite: string;
  /** The organizer's seat id. */
  host: string;
  phase: RoomPhase;
  seats: RoomSeat[];
  /** When the draft's clock runs out (room ms), once the draft started. */
  draftEndsAt: number | null;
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
  /** The ready switch, with the car (the rooms relay it as it is, so the car needs no message of its own). */
  | { t: "set"; from: string; ok: boolean; car?: string }
  | { t: "entry"; from: string; name: string; team: string }
  | { t: "leave"; from: string }
  | { t: "progress"; from: string; picks: number }
  | ({ t: "ctl"; from: string } & SeriesCtl)
  | { t: "state"; from: string; state: LeagueRoomState };

/** A series control: a speed, highlights, a replay vote, replays off or on, a game's end, a game loaded. */
export type CtlBody =
  | { k: "speed"; v: number }
  | { k: "hl"; v: boolean }
  | { k: "skip"; g: number; rep: number }
  | { k: "all"; v: boolean }
  | { k: "end"; g: number; at: number; n: number }
  | { k: "loaded"; g: number }
  /** v2.3.5: a vote to start game `g` now (the gap after the game before). */
  | { k: "go"; g: number }
  /** v2.3.5: a vote to skip the step on screen (the teams, the results), sent with `series: STEP_VOTE`. */
  | { k: "next" };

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
  return { v: 4, invite, host, phase: "lobby", seats: [{ id: host, name: cleanName(hostName) }], draftEndsAt: null, cursor: 0, stepAt: 0, live: {}, rev: 1 };
}

/** A stored or received state this version reads (older rooms are dropped). */
export const isRoomState = (s: unknown): s is LeagueRoomState =>
  Boolean(s && typeof s === "object" && (s as LeagueRoomState).v === 4 && Array.isArray((s as LeagueRoomState).seats));

const bump = (s: LeagueRoomState, patch: Partial<LeagueRoomState>): LeagueRoomState => ({ ...s, ...patch, rev: s.rev + 1 });
const hasTeam = (seat: RoomSeat): boolean => Boolean(seat.team || seat.ready);

/** Seats still open. */
export const freeSeats = (s: LeagueRoomState): number => Math.max(0, LEAGUE.maxTeams - s.seats.length);

/**
 * The state as it goes out: before the reveal, every team is stripped and only `ready` says it is in. With
 * `teamsIn` (v2.3.7, rooms where every seat drafts its own boards) a team that is in goes out during the draft,
 * so a friend whose team is in can look at the others' (Miguel, 19/12). Rooms on shared boards keep stripping
 * them: there another team's picks would show the boards still to come.
 */
export function publicRoom(s: LeagueRoomState, teamsIn = false): LeagueRoomState {
  if (s.phase === "live" || (teamsIn && s.phase === "draft")) return s;
  return { ...s, seats: s.seats.map(({ team, ...rest }) => (team ? { ...rest, ready: true } : rest)) };
}

/** Seat (or re-seat) a team. A new seat needs the lobby and a free seat; a team needs a room not yet live. */
export function setSeatTeam(s: LeagueRoomState, id: string, name: string, team: string | null, bot = false): LeagueRoomState {
  const i = s.seats.findIndex((x) => x.id === id);
  if (i < 0) {
    if (s.phase !== "lobby" || s.seats.length >= LEAGUE.maxTeams) return s;
    const seat: RoomSeat = { id, name: cleanName(name), ...(bot ? { bot: true } : {}), ...(team ? { team } : {}) };
    return bump(s, { seats: [...s.seats, seat] });
  }
  if (s.phase === "live") return s;
  const prev = s.seats[i];
  const seat: RoomSeat = {
    id,
    name: cleanName(name) || prev.name,
    ...(prev.bot ? { bot: true } : {}),
    ...(prev.set ? { set: true } : {}),
    ...(prev.picks ? { picks: prev.picks } : {}),
    ...(prev.car ? { car: prev.car } : {}),
    ...(team ? { team } : {}),
  };
  if (JSON.stringify(seat) === JSON.stringify(prev)) return s;
  const seats = [...s.seats];
  seats[i] = seat;
  return bump(s, { seats });
}

/** A friend's ready switch in the lobby. */
export function setReady(s: LeagueRoomState, id: string, ok: boolean): LeagueRoomState {
  const i = s.seats.findIndex((x) => x.id === id);
  if (s.phase !== "lobby" || i < 0 || id === s.host || s.seats[i].bot || Boolean(s.seats[i].set) === ok) return s;
  const seats = [...s.seats];
  const { set: _was, ...rest } = seats[i];
  void _was;
  seats[i] = ok ? { ...rest, set: true } : rest;
  return bump(s, { seats });
}

/** A seat's car, until the league begins. */
export function setCar(s: LeagueRoomState, id: string, car: unknown): LeagueRoomState {
  const i = s.seats.findIndex((x) => x.id === id);
  if (s.phase === "live" || i < 0 || s.seats[i].bot || s.seats[i].car === car || !parseCar(car)) return s;
  const seats = [...s.seats];
  seats[i] = { ...seats[i], car: car as string };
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

/** The friends the organizer still waits for in the lobby (not ready yet). */
export const notReady = (s: LeagueRoomState): RoomSeat[] => s.seats.filter((x) => x.id !== s.host && !x.bot && !x.set);

/** The organizer can start: the lobby, two teams at least, every friend ready. */
export const canStart = (s: LeagueRoomState): boolean => s.phase === "lobby" && s.seats.length >= LEAGUE.minTeams && notReady(s).length === 0;

/** The draft starts for everyone at once, on one clock. */
export function startDraft(s: LeagueRoomState, now: number): LeagueRoomState {
  if (!canStart(s)) return s;
  return bump(s, { phase: "draft", draftEndsAt: now + LEAGUE.draftMs });
}

/** The reveal: seats without a team leave, the rest play in seat order. */
export function revealLeague(s: LeagueRoomState, now: number): LeagueRoomState {
  if (s.phase !== "draft" || s.seats.filter((x) => x.team).length < LEAGUE.minTeams) return s;
  return bump(s, { phase: "live", seats: s.seats.filter((x) => x.team), draftEndsAt: null, cursor: 0, stepAt: now, live: {} });
}

/**
 * The draft's end, run by the organizer's screen after every change and on a timer: every team in reveals the
 * league at once. `draftGraceMs` after the clock ran out (a friend's own screen finishes their draft at zero),
 * a seat still without a team gets one from `fill` (a friend who left), and the league is revealed.
 */
export function tickDraft(s: LeagueRoomState, now: number, fill: (seat: RoomSeat, index: number) => string | null): LeagueRoomState {
  if (s.phase !== "draft") return s;
  if (s.seats.every((x) => x.team)) return revealLeague(s, now);
  if (s.draftEndsAt === null || now < s.draftEndsAt + LEAGUE.draftGraceMs) return s;
  const seats = s.seats.map((x, i) => (x.team ? x : { ...x, ...(fill(x, i) ? { team: fill(x, i)! } : {}) }));
  return revealLeague({ ...s, seats }, now);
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

/** v2.3.11 (#402): bounds on what a friend can add to the room state, which goes to
 *  everyone on each change. Far above a real series: a hand-made client could
 *  otherwise grow it without end. Not tunables, so not in balance.ts. */
const LAST_GAME = 8;
const LAST_REPLAY = 60;
const MAX_PLAY_EVENTS = 300;
const EMPTY_LIVE: SeriesLive = { ev: [], votes: {}, ends: [] };

/** v2.3.5: the room's own entry in `live` for the vote to skip the step on screen (reset with the step). */
export const STEP_VOTE = "_step";

/** v2.3.5: votes the step skip needs: a majority of the friends with the room open (at least one). */
export function stepVotesNeeded(s: { seats: readonly { id: string; bot?: boolean }[] }, online: readonly string[]): number {
  const here = s.seats.filter((x) => !x.bot && online.includes(x.id)).length;
  return Math.max(1, Math.floor(here / 2) + 1);
}

/** v2.3.5: the room voted to skip the step on screen (when, room ms), or null. */
export const stepSkippedAt = (s: Pick<LeagueRoomState, "live">): number | null => seriesLive(s, STEP_VOTE).sk?.[0] ?? null;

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
  if (c.k === "next") {
    // The step skip: any friend of the room votes; a majority of those with it open moves it on.
    if (c.series !== STEP_VOTE || !s.seats.some((x) => x.id === from && !x.bot)) return s;
    const st = seriesLive(s, STEP_VOTE);
    if (st.sk?.[0] != null) return s;
    const asked = st.votes.next ?? [];
    if (asked.includes(from)) return s;
    const voters = [...asked, from];
    const putStep = (next: SeriesLive) => bump(s, { live: { ...s.live, [STEP_VOTE]: next } });
    if (voters.length < stepVotesNeeded(s, ctx.online)) return putStep({ ...st, votes: { next: voters } });
    return putStep({ ...st, votes: {}, sk: [ctx.now] });
  }
  const players = ctx.players(c.series);
  if (!players) return s;
  const cur = seriesLive(s, c.series);
  const put = (next: SeriesLive) => bump(s, { live: { ...s.live, [c.series]: next } });
  if (c.k === "end") {
    if (!Number.isInteger(c.g) || c.g < 0 || c.g > LAST_GAME || typeof c.at !== "number" || !Number.isFinite(c.at) || c.at < s.stepAt) return s;
    if (c.n !== cur.ev.length || cur.ends[c.g] === c.at) return s;
    const ends = [...cur.ends];
    while (ends.length <= c.g) ends.push(null);
    ends[c.g] = c.at;
    return put({ ...cur, ends });
  }
  if (c.k === "loaded") {
    // The load gate (Miguel, 18/12: the game was already running while a screen still loaded it). A game
    // starts once every friend of the series with the room open has it loaded (any screen, when none of
    // them is on), `goMs` after the last one; `loadCapMs` after it could have started, it starts anyway.
    if (!Number.isInteger(c.g) || c.g < 0 || c.g > LAST_GAME || cur.go?.[c.g] != null) return s;
    const ld = (cur.ld ?? []).map((x) => [...x]);
    while (ld.length <= c.g) ld.push([]);
    if (!ld[c.g].includes(from)) ld[c.g].push(from);
    const on = players.filter((id) => ctx.online.includes(id));
    const open = on.length ? on.every((id) => ld[c.g].includes(id)) : ld[c.g].length > 0;
    const go = [...(cur.go ?? [])];
    while (go.length <= c.g) go.push(null);
    // After a "Start now" (v2.3.5) the game follows its load by a beat, not the usual lead.
    const lead = cur.sk?.[c.g] != null ? LEAGUE.show.skipGoMs : LEAGUE.show.goMs;
    // Never past the cap: a screen that loads late joins the game where it is, it does not move its start.
    const base = gameBaseAt(cur, c.g, s.stepAt);
    if (open) go[c.g] = Math.min(Math.max(ctx.now + lead, base), base + LEAGUE.show.loadCapMs);
    if (!open && JSON.stringify(ld) === JSON.stringify(cur.ld ?? [])) return s;
    return put({ ...cur, ld, go });
  }
  if (!players.includes(from)) return s;
  if (c.k === "go") {
    // The gap skip (v2.3.5): the series' friends vote, like a replay skip. Only in the gap: after the game
    // before ended, before this one starts. Game 0's gap is the teams facing each other (v2.3.7).
    if (!Number.isInteger(c.g) || c.g < 0 || c.g > LAST_GAME) return s;
    const end = c.g === 0 ? s.stepAt : cur.ends[c.g - 1];
    if (end == null || ctx.now < end || cur.sk?.[c.g] != null || gameStartAt(cur, c.g, s.stepAt) <= ctx.now + LEAGUE.show.skipGoMs) return s;
    const key = `go:${c.g}`;
    const asked = cur.votes[key] ?? [];
    if (asked.includes(from)) return s;
    const voters = [...asked, from];
    if (voters.length < votesNeeded(players, ctx.online)) return put({ ...cur, votes: { ...cur.votes, [key]: voters } });
    const votes = { ...cur.votes };
    delete votes[key];
    const sk = [...(cur.sk ?? [])];
    while (sk.length <= c.g) sk.push(null);
    sk[c.g] = ctx.now;
    // Loaded everywhere already: it starts a beat later. Else its gate counts from now.
    const go = cur.go ? [...cur.go] : undefined;
    if (go && go[c.g] != null) go[c.g] = Math.min(go[c.g]!, ctx.now + LEAGUE.show.skipGoMs);
    return put({ ...cur, votes, sk, ...(go ? { go } : {}) });
  }
  if (cur.ev.length >= MAX_PLAY_EVENTS) return s;
  const settings = liveSettings(cur.ev, ctx.now, LEAGUE.show.defaultSpeed, LEAGUE.show.defaultHighlights);
  // A speed, highlights or replays switch is a vote of the series' friends (Miguel, 17/12 and 18/12). One vote
  // per friend and switch: a new pick replaces the last; picking what is on air withdraws it.
  if (c.k === "speed" || c.k === "hl" || c.k === "all") {
    if (c.k === "speed" && !(LEAGUE.show.speeds as readonly number[]).includes(c.v)) return s;
    if (c.k !== "speed" && typeof c.v !== "boolean") return s;
    const prefix = c.k === "speed" ? SPEED_VOTE : `${c.k}:`;
    const value = c.k === "speed" ? String(c.v) : c.v ? "1" : "0";
    const votes: Record<string, string[]> = {};
    for (const [k, ids] of Object.entries(cur.votes)) {
      const left = k.startsWith(prefix) ? ids.filter((id) => id !== from) : ids;
      if (left.length) votes[k] = left;
    }
    const onAir = c.k === "speed" ? settings.speed === c.v : c.k === "hl" ? settings.hl === c.v : settings.skipAll === c.v;
    if (onAir) return JSON.stringify(votes) === JSON.stringify(cur.votes) ? s : put({ ...cur, votes });
    const key = `${prefix}${value}`;
    const voters = [...(votes[key] ?? []), from];
    if (voters.length < votesNeeded(players, ctx.online)) return put({ ...cur, votes: { ...votes, [key]: voters } });
    for (const k of Object.keys(votes)) if (k.startsWith(prefix)) delete votes[k];
    const event: PlayEvent = c.k === "speed" ? { at: ctx.now, k: "speed", v: c.v } : c.k === "hl" ? { at: ctx.now, k: "hl", v: c.v } : { at: ctx.now, k: "all", v: c.v };
    return put({ ...cur, ev: [...cur.ev, event], votes });
  }
  if (!Number.isInteger(c.g) || !Number.isInteger(c.rep) || c.g < 0 || c.g > LAST_GAME || c.rep < 0 || c.rep > LAST_REPLAY) return s;
  const key = `${c.g}:${c.rep}`;
  const asked = cur.votes[key] ?? [];
  if (asked.includes(from)) return s;
  const voters = [...asked, from];
  if (voters.length < votesNeeded(players, ctx.online)) return put({ ...cur, votes: { ...cur.votes, [key]: voters } });
  const votes = { ...cur.votes };
  delete votes[key];
  return put({ ...cur, ev: [...cur.ev, { at: ctx.now, k: "skip", g: c.g, rep: c.rep }], votes });
}

/** When game `g` could start (room ms): `introMs` into the round, or `nextGameMs` after the game before ended. */
export function gameBaseAt(live: SeriesLive, g: number, stepAt: number): number {
  const S = LEAGUE.show;
  if (g <= 0) {
    // v2.3.7: the teams facing each other can be skipped too (`go` for game 0).
    const skip0 = live.sk?.[0];
    return skip0 != null ? Math.min(stepAt + S.introMs, skip0) : stepAt + S.introMs;
  }
  const prev = gameStartAt(live, g - 1, stepAt);
  const base = (live.ends[g - 1] ?? prev + S.gameCapMs) + S.nextGameMs;
  // A skipped gap (v2.3.5): it may start from the vote.
  const skip = live.sk?.[g];
  return skip != null ? Math.min(base, skip) : base;
}

/**
 * When game `g` of a series starts (room ms): once its load gate opened, else `loadCapMs` after it could have
 * started. A game nobody has timed (no screen on it could read its track) counts `gameCapMs`, so a series
 * never waits forever.
 */
export function gameStartAt(live: SeriesLive, g: number, stepAt: number): number {
  return live.go?.[g] ?? gameBaseAt(live, g, stepAt) + LEAGUE.show.loadCapMs;
}

/** The game's gate is open: its start is known. */
export const gameGoes = (live: SeriesLive, g: number): boolean => live.go?.[g] != null;

/**
 * v2.3.4: the game whose load gate a screen that is NOT showing the series may answer for now ("do not wait
 * for me"), or null. It is the first game still closed, once the game before it has a known end that has
 * passed. Answering earlier would fix the gate on a start counted from the game cap (`gameBaseAt` with no end).
 */
export function gateToAnswer(live: SeriesLive, games: number, now: number): number | null {
  for (let g = 0; g < games; g++) {
    if (gameGoes(live, g)) continue;
    if (g === 0) return 0;
    const end = live.ends[g - 1];
    return end != null && now >= end ? g : null;
  }
  return null;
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
  // The teams and the results stay their time, or until the room voted to skip them (v2.3.5).
  const skipped = stepSkippedAt(s);
  if (step.kind === "reveal") return Math.min(s.stepAt + S.revealMs, skipped ?? Infinity);
  if (step.kind === "table" || step.kind === "bracket") return Math.min(s.stepAt + S.tableMs, skipped ?? Infinity);
  if (!watched.length) return s.stepAt + S.introMs;
  return Math.max(...watched.map((m) => seriesOverAt(seriesLive(s, m.id), m.games, s.stepAt))) + S.doneGraceMs;
}

/** The organizer's answer to a friend's message: the next state (the same object when nothing changed). */
export function hostReceive(s: LeagueRoomState, msg: RoomMsg, mode: DuelMode, ctx?: CtlContext): LeagueRoomState {
  if (!msg || typeof msg !== "object" || typeof msg.from !== "string" || msg.from === s.host) return s;
  switch (msg.t) {
    case "join":
      return s.seats.some((x) => x.id === msg.from) ? s : setSeatTeam(s, msg.from, msg.name, null);
    case "set":
      return setCar(setReady(s, msg.from, msg.ok === true), msg.from, msg.car);
    case "entry":
      // A team is the draft's (or, with no live room, a link the organizer pasted in the lobby).
      if (typeof msg.team !== "string" || !parseTeam(msg.team, mode)) return s;
      return setSeatTeam(s, msg.from, msg.name, msg.team);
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
