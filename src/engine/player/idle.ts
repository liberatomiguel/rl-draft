/**
 * Player Career: the time away (PC39). While the page is closed he trains and
 * plays ranked in real time: many games, each worth little, less as the night
 * goes on. The calendar never moves: no day passes, no energy goes, no cup, offer
 * or wage. Pure: the caller brings the clock.
 *
 * Trainings and games end at fixed moments of the clock, whatever he does with
 * the page, so what Home shows him doing is what the report will count.
 */

import { PC_GROWTH, PC_IDLE as P, PC_RANKED, PC_TRAIN, QUEUES, type MechId, type ProgramId, type QueueId } from "@/config/playerCareer";
import type { AwayTraining, BlockLog, IdleReport, PlayerSave, SessionGame, SessionState, Snapshot } from "./types";
import { checkAsks } from "./asks";
import { weekNo } from "./calendar";
import { checkPath } from "./chapters";
import { overallOf } from "./growth";
import { coachList, programKnown, programOpen, runProgram } from "./programs";
import { clampN, round2 } from "./rand";
import { addTrail, rankIndexOf, topPeak } from "./ranked";
import { learnRanked, meetSomebody, newSession, noteGames, noteRank, playNext } from "./session";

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

/** What he does while he is away. */
export const idleMix = (s: PlayerSave): Act[] => (s.idle.mix === "both" ? ["train", "ranked"] : [s.idle.mix]);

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
function programsOf(s: PlayerSave): ProgramId[] {
  const own = s.idle.p;
  return own && programOpen(s, own) && programKnown(s, own) ? [own] : coachList(s, true).slice(0, 3);
}
const programAt = (list: readonly ProgramId[], x: Slot): ProgramId => list[x.n % list.length] ?? "freeplay";

/** What a game moves his MMR: whole points, the same up and down, so the rounding neither gives nor takes. */
const step = (): number => Math.max(1, Math.round(PC_RANKED.perGame * P.mmr));

/** Run the trainings and the games that ended by `to`. `play`: false only teaches, to say what a night is worth. */
function live(s: PlayerSave, from: number, to: number, play: boolean) {
  const share = idleShare(s);
  const list = programsOf(s);
  const { q } = s.idle;
  const time = new Map<ProgramId, { min: number; w: number }>();
  let night: SessionState | null = null;
  const line = [s.me.q[q].mmr];
  let games = 0;
  let taught = 0;
  for (const x of slots(idleMix(s), from)) {
    if (x.end > to) break;
    const w = worth(x, from, share);
    if (x.a === "train") {
      const p = programAt(list, x);
      const t = time.get(p) ?? { min: 0, w: 0 };
      time.set(p, { min: t.min + x.ms / 60_000, w: t.w + w });
      continue;
    }
    games += 1;
    taught += w;
    if (!play) continue;
    night ??= { ...newSession(s, "ranked", { q }), key: `away:${x.n}`, total: Infinity };
    playNext(s, night, step());
    line.push(s.me.q[q].mmr);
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
  if (games) learnRanked(s, q, taught, g);
  const moved = (Object.keys(s.me.mechs) as MechId[])
    .map((id) => ({ id, from: mechs[id] ?? 0, to: s.me.mechs[id] ?? 0, ...(levels[id] ? { level: levels[id] } : {}) }))
    .filter((m) => m.to > m.from);
  return { train, g, night, line, games, mechs: moved };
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
  const peak = topPeak(s);
  const goals = s.path.done.length;
  const chapter = s.path.ch;
  // He is rested for it, and none of it tires him for the week. The practice worth double waits for him.
  const { energy } = s.me;
  const { boost } = s.idle;
  s.me.energy = Math.max(energy, PC_GROWTH.tiredFrom);
  s.idle.boost = 0;
  const did = live(s, from, from + lived, true);
  s.me.energy = energy;
  s.idle.boost = boost;
  s.idle.anchor = now;
  s.idle.left = { w: weekNo(s.clock.s, s.clock.w), v: Math.round(Math.max(P.least, idleShare(s) * Math.pow(P.again, lived / P.capMs)) * 1000) / 1000 };

  const { night } = did;
  let met: string | null = null;
  if (night) {
    addTrail(s.me.q[night.q]);
    noteGames(s, night);
    noteRank(s, night.q, peak);
    met = meetSomebody(s, night, nightOf(did.line).won / did.games);
  }
  // A night of ranked left open keeps its own account.
  if (s.sessionFrom) {
    const mine = s.sessionFrom;
    for (const k of Object.keys(s.me.attrs) as (keyof typeof s.me.attrs)[]) mine.attrs[k] += s.me.attrs[k] - before.attrs[k];
    mine.ovr = round2(overallOf(mine.attrs));
    mine.peak = topPeak(s);
    if (s.session?.kind === "ranked") mine.mmr += s.me.q[s.session.q].mmr - before.q[s.session.q];
  }
  checkAsks(s);
  checkPath(s);
  s.idle.report = {
    ms,
    lived,
    before,
    after: snap(s),
    ranked: night ? { q: night.q, line: did.line, g: did.g } : null,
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
export function nightOf(line: readonly number[]): Night {
  const x: Night = { games: Math.max(0, line.length - 1), won: 0, lost: 0, up: 0, down: 0, high: Math.max(...line), low: Math.min(...line), marks: [] };
  let run = 0;
  for (let i = 1; i < line.length; i++) {
    const won = line[i] > line[i - 1];
    x[won ? "won" : "lost"] += 1;
    run = won ? Math.max(1, run + 1) : Math.min(-1, run - 1);
    x.up = Math.max(x.up, run);
    x.down = Math.max(x.down, -run);
    const [from, to] = [rankIndexOf(line[i - 1]), rankIndexOf(line[i])];
    if (from !== to) x.marks.push({ no: i, from, to });
  }
  return x;
}

export interface IdleNow {
  /** What he is at. */
  doing: { a: "train"; p: ProgramId } | { a: "ranked"; q: QueueId };
  /** Milliseconds to its result, and the whole of it, for a bar. */
  next: number;
  of: number;
  /** Trainings and games over since the career was last touched. */
  trains: number;
  games: number;
  /** He has done all he can do in one absence. */
  full: boolean;
  /** What a night is worth if he leaves now. */
  night: { hours: number; games: number; trains: number; ovr: number };
}

const NIGHTS = new WeakMap<PlayerSave, IdleNow["night"]>();
/** A night on a copy, once for each save: only what it teaches, the games are not played. */
function aNight(s: PlayerSave): IdleNow["night"] {
  const known = NIGHTS.get(s);
  if (known) return known;
  const { scene, ...own } = s;
  const d: PlayerSave = { ...structuredClone(own), scene };
  d.me.energy = Math.max(d.me.energy, PC_GROWTH.tiredFrom);
  d.idle.boost = 0;
  const did = live(d, 0, P.nightMs, false);
  const night = { hours: P.nightMs / HOUR, games: did.games, trains: did.train.reduce((a, t) => a + (t.min * 60_000) / P.trainMs, 0), ovr: round2(overallOf(d.me.attrs) - overallOf(s.me.attrs)) };
  NIGHTS.set(s, night);
  return night;
}

/** What he is doing at this moment; null while the time away is closed or off. Cheap enough for a clock on screen. */
export function idleNow(s: PlayerSave, now: number): IdleNow | null {
  if (s.phase === "retired" || !s.idle.on || !idleOpen(s)) return null;
  const from = Math.min(s.idle.anchor, now);
  const cap = from + P.capMs;
  let trains = 0;
  let games = 0;
  for (const x of slots(idleMix(s), from)) {
    if (x.end > Math.min(now, cap)) {
      const at = slots(idleMix(s), now).next().value as Slot;
      return {
        doing: at.a === "train" ? { a: "train", p: programAt(programsOf(s), at) } : { a: "ranked", q: s.idle.q },
        next: at.end - now,
        of: at.ms,
        trains,
        games,
        full: now >= cap,
        night: aNight(s),
      };
    }
    if (x.a === "train") trains += 1;
    else games += 1;
  }
  return null;
}
