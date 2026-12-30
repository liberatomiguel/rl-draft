/**
 * Player Career: what he does by himself (PC39, PC60). The calendar never moves
 * for it: no day passes, no energy goes, no cup, offer or wage. Two ways, the
 * same worth by the hour:
 *
 * - the page is open: one training or game after another on screen, at the pace
 *   of the games he plays himself, each worth a little (`liveStep`);
 * - the page is closed: real time, many games, less as the night goes on, told in
 *   a report when he is back (`catchUp`).
 *
 * Pure: the caller brings the clock.
 */

import { PC_GROWTH, PC_IDLE as P, PC_RANKED, PC_SCORE, PC_TRAIN, QUEUES, type MechId, type ProgramId, type QueueId } from "@/config/playerCareer";
import type { AwayTraining, BlockLog, IdleMix, IdleReport, LiveRun, PlayerSave, SessionGame, SessionState, Snapshot } from "./types";
import { checkAsks } from "./asks";
import { weekNo } from "./calendar";
import { checkPath } from "./chapters";
import { talkOf } from "./early";
import { overallOf } from "./growth";
import { coachList, programKnown, programOpen, runProgram } from "./programs";
import { clampN, round2 } from "./rand";
import { addTrail, bookRanked, lobbyOf, peakRank, divisionsUp, rankIndexOf, rankView } from "./ranked";
import { learnRanked, meetSomebody, newSession, noteRank, playNext } from "./session";

const HOUR = 3_600_000;
type Act = "train" | "ranked";

const snap = (s: PlayerSave): Snapshot => ({
  ovr: round2(overallOf(s.me.attrs)),
  attrs: { ...s.me.attrs },
  q: Object.fromEntries(QUEUES.map((q) => [q, s.me.q[q].mmr])) as Snapshot["q"],
  fans: s.me.fans,
});

/** The routine of the week opens once he has done a couple of different things himself. */
export const routineOpen = (s: PlayerSave): boolean => s.known.act.length >= PC_TRAIN.knownForRoutine;

/** The time away opens once he has trained and played ranked by hand. */
export const idleOpen = (s: PlayerSave): boolean => s.known.act.includes("train") && s.known.act.includes("ranked");

/** What he is left at (PC117): ranked, training or both; the queues, in turn; and one training, or all he knows in turn (null). */
export interface IdlePlan {
  mix: IdleMix;
  qs: QueueId[];
  p: ProgramId | null;
}
export function planOf(s: PlayerSave): IdlePlan {
  const qs = QUEUES.filter((q) => s.idle.qs?.includes(q));
  return { mix: s.idle.mix, qs: qs.length ? qs : [...QUEUES], p: s.idle.p };
}
export function setIdlePlan(s: PlayerSave, x: IdlePlan): void {
  Object.assign(s.idle, { mix: x.mix, p: x.p, ...(x.qs.length ? { qs: [...x.qs] } : {}) });
}
/** Nobody left him at it: he does both, in the queues and with the training he picked. */
const autoPlan = (s: PlayerSave): IdlePlan => ({ ...planOf(s), mix: "both" });
const actsOf = (x: IdlePlan): Act[] => (x.mix === "both" ? ["train", "ranked"] : [x.mix]);
/** The queue of the `n`th game. */
const queueOf = (x: IdlePlan, n: number): QueueId => x.qs[n % x.qs.length];

/** The share of a night's worth he has in him: a full absence halves it, the weeks he plays bring it back. */
export function idleShare(s: PlayerSave): number {
  const left = s.idle.left;
  return left ? clampN(left.v + (weekNo(s.clock.s, s.clock.w) - left.w) * P.back, P.least, 1) : 1;
}

// ---- the night, by the clock --------------------------------------------------

interface Slot {
  a: Act;
  /** When it ends, and how long it takes. */
  end: number;
  ms: number;
  /** Its number since the clock began. */
  n: number;
}

/** Everything that ends after `from`, one at a time. */
function* slots(mix: readonly Act[], from: number): Generator<Slot> {
  const round: Act[] = mix.length === 2 ? ["train", ...Array<Act>(P.games).fill("ranked")] : [mix[0]];
  const len = (a: Act) => (a === "train" ? P.trainMs : P.gameMs);
  const whole = round.reduce((a, x) => a + len(x), 0);
  for (let k = Math.floor(from / whole); ; k++) {
    let end = k * whole;
    let games = 0;
    for (const a of round) {
      end += len(a);
      const n = a === "train" ? k : k * (round.length === 1 ? 1 : P.games) + games++;
      if (end > from) yield { a, end, ms: len(a), n };
    }
  }
}

/** Blocks of the week a training or a game is worth, by when it ended. */
const worth = (x: Slot, from: number, share: number): number => share * P.hour * (x.ms / HOUR) * Math.pow(P.fall, (x.end - from) / HOUR);

/** His programme, or the coach's three in turn. */
function programsOf(s: PlayerSave, plan: IdlePlan): ProgramId[] {
  const own = plan.p;
  return own && programOpen(s, own) && programKnown(s, own) ? [own] : coachList(s, true).slice(0, 3);
}
const programAt = (list: readonly ProgramId[], x: Slot): ProgramId => list[x.n % list.length] ?? "freeplay";

/** Run the trainings and the games that ended by `to`. `play`: false only teaches, to say what a night is worth. */
function live(s: PlayerSave, plan: IdlePlan, from: number, to: number, play: boolean) {
  const share = idleShare(s);
  const list = programsOf(s, plan);
  const time = new Map<ProgramId, { min: number; w: number }>();
  /** A night in each queue he plays: its games, its line of MMR, and the blocks it is worth. */
  const nights = new Map<QueueId, { x: SessionState; line: number[]; games: number; taught: number }>();
  for (const x of slots(actsOf(plan), from)) {
    if (x.end > to) break;
    const w = worth(x, from, share);
    if (x.a === "train") {
      const p = programAt(list, x);
      const t = time.get(p) ?? { min: 0, w: 0 };
      time.set(p, { min: t.min + x.ms / 60_000, w: t.w + w });
      continue;
    }
    const q = queueOf(plan, x.n);
    const night = nights.get(q) ?? { x: { ...newSession(s, "ranked", { q }), key: `away:${x.n}`, total: Infinity }, line: [s.me.q[q].mmr], games: 0, taught: 0 };
    nights.set(q, night);
    night.games += 1;
    night.taught += w;
    if (!play) continue;
    playNext(s, night.x, true);
    night.line.push(s.me.q[q].mmr);
  }
  // Taught once, at the end: the parts are too small to add one by one. A night is one run of each programme.
  const mechs = { ...s.me.mechs };
  const levels: Partial<Record<MechId, number>> = {};
  const train = [...time].map(([p, t]): AwayTraining => {
    const log: BlockLog = { a: "train", g: {}, energy: 0, mood: 0 };
    runProgram(s, p, log, undefined, t.w);
    if (log.mech && log.level) levels[log.mech] = log.level;
    return { p, min: t.min, g: log.g, ...(log.prog ? { prog: log.prog } : {}) };
  });
  const g: BlockLog["g"] = {};
  for (const [q, night] of nights) learnRanked(s, q, night.taught, g);
  const moved = (Object.keys(s.me.mechs) as MechId[])
    .map((id) => ({ id, from: mechs[id] ?? 0, to: s.me.mechs[id] ?? 0, ...(levels[id] ? { level: levels[id] } : {}) }))
    .filter((m) => m.to > m.from);
  // The one that moved him most leads the report.
  const far = (k: { line: number[] }) => Math.abs(k.line[k.line.length - 1] - k.line[0]);
  return { train, g, nights: [...nights.values()].sort((a, k) => far(k) - far(a)), mechs: moved };
}

function bestOf(x: SessionState): { no: number; game: SessionGame } {
  const won = (g: SessionGame) => (g.line.score[0] > g.line.score[1] ? 1 : 0);
  const no = x.games.reduce((b, g, i) => (won(g) - won(x.games[b]) || g.line.rating - x.games[b].line.rating) > 0 ? i : b, 0);
  return { no: no + 1, game: x.games[no] };
}

/** Live the time away. Returns true when there is something to show. */
export function catchUp(s: PlayerSave, now: number): boolean {
  const from = s.idle.anchor;
  const ms = now - from;
  if (ms < 0) {
    // The clock went back (a phone that corrected itself): start counting from here.
    s.idle.anchor = now;
    return false;
  }
  if (s.phase === "retired" || !s.idle.on || !idleOpen(s) || ms < P.minMs) return false;
  const lived = Math.min(ms, P.capMs);
  const before = snap(s);
  const first = s.nextNews;
  const peak = peakRank(s);
  const goals = s.path.done.length;
  const chapter = s.path.ch;
  // He is rested for it, and none of it tires him for the week. The practice worth double waits for him.
  const { energy } = s.me;
  const { boost } = s.idle;
  s.me.energy = Math.max(energy, PC_GROWTH.tiredFrom);
  s.idle.boost = 0;
  // The page closed on what he had left him at goes on with that; anything else is both (PC117).
  const run = s.idle.live;
  const did = live(s, run?.now && !run.auto ? planOf(s) : autoPlan(s), from, from + lived, true);
  s.me.energy = energy;
  s.idle.boost = boost;
  s.idle.anchor = now;
  delete s.idle.live;
  s.idle.left = { w: weekNo(s.clock.s, s.clock.w), v: Math.round(Math.max(P.least, idleShare(s) * Math.pow(P.again, lived / P.capMs)) * 1000) / 1000 };

  let met: string | null = null;
  let top = peak;
  for (const k of did.nights) {
    addTrail(s.me.q[k.x.q]);
    noteRank(s, k.x.q, top);
    top = Math.max(top, peakRank(s));
    met ??= meetSomebody(s, k.x, nightOf(k.x.q, k.line).won / k.games);
  }
  const main = did.nights[0];
  const night = main?.x ?? null;
  // A night of ranked left open keeps its own account.
  if (s.sessionFrom) {
    const mine = s.sessionFrom;
    for (const k of Object.keys(s.me.attrs) as (keyof typeof s.me.attrs)[]) mine.attrs[k] += s.me.attrs[k] - before.attrs[k];
    mine.ovr = round2(overallOf(mine.attrs));
    mine.peak = peakRank(s);
    if (s.session?.kind === "ranked") mine.mmr += s.me.q[s.session.q].mmr - before.q[s.session.q];
    if (mine.all) for (const q of QUEUES) mine.all[q] += s.me.q[q].mmr - before.q[q];
  }
  checkAsks(s);
  checkPath(s);
  s.idle.report = {
    ms,
    lived,
    before,
    after: snap(s),
    ranked: night
      ? {
          q: night.q,
          line: main.line,
          g: did.g,
          ...(did.nights.length > 1 ? { games: did.nights.reduce((a, k) => a + k.games, 0), won: did.nights.reduce((a, k) => a + nightOf(k.x.q, k.line).won, 0) } : {}),
        }
      : null,
    best: night ? { key: night.key, q: night.q, ...bestOf(night) } : null,
    train: did.train,
    mechs: did.mechs,
    goals: s.path.done.slice(goals),
    ...(s.path.ch > chapter ? { chapter: s.path.ch } : {}),
    ...(met ? { met } : {}),
    news: s.news.filter((n) => n.id >= first).map((n) => n.id),
  } satisfies IdleReport;
  return true;
}

// ---- for the screens ----------------------------------------------------------

export interface Night {
  games: number;
  won: number;
  lost: number;
  /** Games in a row won, and lost, at the most. */
  up: number;
  down: number;
  high: number;
  low: number;
  /** Rank changes: after game `no`, from one rank index to another. */
  marks: { no: number; from: number; to: number }[];
}

/** The story in a line of MMR: the first number is where he started. */
export function nightOf(q: QueueId, line: readonly number[]): Night {
  const x: Night = { games: Math.max(0, line.length - 1), won: 0, lost: 0, up: 0, down: 0, high: Math.max(...line), low: Math.min(...line), marks: [] };
  let run = 0;
  for (let i = 1; i < line.length; i++) {
    const won = line[i] > line[i - 1];
    x[won ? "won" : "lost"] += 1;
    run = won ? Math.max(1, run + 1) : Math.min(-1, run - 1);
    x.up = Math.max(x.up, run);
    x.down = Math.max(x.down, -run);
    const [from, to] = [rankIndexOf(q, line[i - 1]), rankIndexOf(q, line[i])];
    if (from !== to) x.marks.push({ no: i, from, to });
  }
  return x;
}

// ---- on screen, with the page open ---------------------------------------------

const newRun = (n: number, auto = false): LiveRun => ({ n, ...(auto ? { auto } : {}), now: null, games: 0, won: 0, trains: 0, mmr: {}, g: {}, last: [] });

/** Real time a game takes at normal speed: the clock, and overtime when there was one. */
export const scoreMs = (ot: boolean): number => PC_SCORE.gameMs + (ot ? PC_SCORE.overtimeMs : 0);
/** The same for one he plays by himself: he is in no hurry. */
export const aloneMs = (ot: boolean): number => scoreMs(ot) * P.live.pace;
const liveKey = (n: number) => `live:${n}`;

/** He can be at something by himself now. Whether he is, is the page's to say: he was left at it, or nobody touched anything for a while (PC69). */
export const liveOpen = (s: PlayerSave): boolean => s.phase === "week" && !s.session && !s.path.fresh && !talkOf(s) && s.me.out === 0 && idleOpen(s);

/** What he has in him, less for every hour of it. */
function tireLive(s: PlayerSave, ms: number): void {
  const v = Math.max(P.least, idleShare(s) * Math.pow(P.again, ms / P.capMs));
  s.idle.left = { w: weekNo(s.clock.s, s.clock.w), v: Math.round(v * 1e5) / 1e5 };
}

const add = (to: LiveRun["g"], g: BlockLog["g"]) => {
  for (const [k, v] of Object.entries(g) as [keyof LiveRun["g"], number][]) to[k] = (to[k] ?? 0) + v;
};

/**
 * One step of what he does by himself with the page open: what was on screen is
 * booked once its time is up, and the next thing begins. Returns true when
 * something changed.
 */
export function liveStep(s: PlayerSave, now: number): boolean {
  if (!liveOpen(s)) {
    if (!s.idle.live?.now) return false;
    s.idle.live.now = null;
    return true;
  }
  const run = (s.idle.live ??= newRun(0));
  const on = run.now;
  if (on && now >= on.at && now < on.at + on.ms) return false;
  if (on && now >= on.at + on.ms) {
    const w = (idleShare(s) * P.hour * on.ms) / HOUR;
    const { energy } = s.me;
    const { boost } = s.idle;
    s.me.energy = Math.max(energy, PC_GROWTH.tiredFrom);
    s.idle.boost = 0;
    if (on.a === "ranked") {
      const won = on.score[0] > on.score[1];
      const peak = peakRank(s);
      const mmr = bookRanked(s, on.q, won, lobbyOf(s, on.key ?? liveKey(run.n - 1), 1), true);
      const g: BlockLog["g"] = {};
      learnRanked(s, on.q, w, g);
      add(run.g, g);
      noteRank(s, on.q, peak);
      run.games += 1;
      if (won) run.won += 1;
      run.mmr[on.q] = (run.mmr[on.q] ?? 0) + mmr;
      run.last = [{ q: on.q, score: on.score, mmr }, ...run.last].slice(0, P.live.keep);
      // The line of the queue takes a point a session's worth of games.
      if (run.games % PC_RANKED.full === 0) addTrail(s.me.q[on.q]);
    } else {
      const log: BlockLog = { a: "train", g: {}, energy: 0, mood: 0 };
      runProgram(s, on.p, log, undefined, w, false);
      add(run.g, log.g);
      run.trains += 1;
    }
    s.me.energy = energy;
    s.idle.boost = boost;
    tireLive(s, on.ms);
    checkPath(s);
    s.idle.anchor = Math.max(s.idle.anchor, on.at + on.ms);
  }
  // A page in the background ticks now and then: the next thing starts where the last one ended.
  const at = on && now >= on.at + on.ms && now - on.at - on.ms < P.minMs ? on.at + on.ms : now;
  const plan = run.auto ? autoPlan(s) : planOf(s);
  const next = turnAt(plan, programsOf(s, plan), run.n);
  if (next.a === "train") run.now = { ...next, at, ms: P.live.trainMs };
  else {
    const { a, q } = next;
    const d: SessionState = { ...newSession(s, "ranked", { q }), key: liveKey(run.n), total: 1 };
    // Played out on a copy of the ladder: it is booked when the clock ends.
    const line = { ...s.me.q[q] };
    playNext(s, d, true);
    s.me.q[q] = line;
    const { line: x, sides } = d.games[0];
    run.now = {
      a,
      q,
      key: d.key,
      at,
      ms: aloneMs(x.ot) + PC_SCORE.restMs,
      score: x.score,
      ot: x.ot,
      ...(q === "1v1" ? { foe: sides[1].players[0]?.n } : {}),
      goals: x.ev.flatMap((e) => (e.k === "goal" ? [{ t: e.t, s: e.s, n: sides[e.s].players[e.p]?.n ?? "" }] : [])),
    };
  }
  run.n += 1;
  return true;
}

/** What he does at the `n`th turn: a few games, then a training. The queues and the trainings each keep their own turn. */
function turnAt(plan: IdlePlan, list: readonly ProgramId[], n: number): { a: "train"; p: ProgramId } | { a: "ranked"; q: QueueId } {
  const both = plan.mix === "both";
  const round = P.live.games + 1;
  const k = Math.floor(n / round);
  if (plan.mix === "train" || (both && n % round === round - 1)) return { a: "train", p: list[(both ? k : n) % list.length] ?? "freeplay" };
  return { a: "ranked", q: queueOf(plan, both ? k * P.live.games + (n % round) : n) };
}
/** The trainings a plan goes round, and the next things he does when left at it. */
export const planPrograms = (s: PlayerSave, plan: IdlePlan): ProgramId[] => programsOf(s, plan);
export function comingUp(s: PlayerSave, plan: IdlePlan, count: number): ReturnType<typeof turnAt>[] {
  const list = programsOf(s, plan);
  const n = s.idle.live?.n ?? 0;
  return Array.from({ length: count }, (_, i) => turnAt(plan, list, n + i));
}

/** He sat down himself: what was on screen is left there, and the count stays. */
export function restRun(s: PlayerSave): void {
  if (s.idle.live) s.idle.live.now = null;
}

/** Left at it: the count starts again from nothing. `auto`: nobody left him, the page was quiet. */
export function startRun(s: PlayerSave, auto = false): void {
  s.idle.live = newRun(s.idle.live?.n ?? 0, auto);
}

/** What the run has done so far, as two lines that move: the rank of a queue and the overall, each from where the run found it to where it is. */
export interface Climb {
  /** 0 to 1 of the way to the next step, where the run began (0 when it began under this one) and now. */
  from: number;
  to: number;
  /** Steps gone up since the run began. */
  ups: number;
}
export const climbOf = (s: PlayerSave, q: QueueId) => rankClimb(q, s.me.q[q].mmr - (s.idle.live?.mmr[q] ?? 0), s.me.q[q].mmr);
export function rankClimb(q: QueueId, was: number, mmr: number): Climb & { divs: number } {
  const [a, b] = [rankView(q, was), rankView(q, mmr)];
  return { from: a.index < b.index ? 0 : a.index > b.index ? 1 : a.progress, to: b.progress, ups: b.index - a.index, divs: divisionsUp(q, was, mmr) };
}
export function growthOf(s: PlayerSave): Climb & { ovr: number; gained: number } {
  const g = s.idle.live?.g ?? {};
  const was = Object.fromEntries(Object.entries(s.me.attrs).map(([k, v]) => [k, v - (g[k as keyof typeof g] ?? 0)])) as PlayerSave["me"]["attrs"];
  return ovrClimb(overallOf(was), overallOf(s.me.attrs));
}
export function ovrClimb(a: number, b: number): Climb & { ovr: number; gained: number } {
  const ups = Math.floor(b) - Math.floor(a);
  return { ovr: b, gained: Math.max(0, b - a), from: ups > 0 ? 0 : a - Math.floor(a), to: b - Math.floor(b), ups };
}
