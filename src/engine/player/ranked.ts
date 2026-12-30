/**
 * Player Career: the three ranked queues, each with its own ladder, MMR and
 * record. MMR runs to the level he has in that queue, so it cannot be farmed:
 * a good night climbs, a bad one falls, and only a better player stays up. Pure.
 */

import { ORIGINS, PC_MATCH, PC_RANKED as R, PC_RANKS, PC_RANK_MIN, QUEUES, TRAIT_FX, type QueueId } from "@/config/playerCareer";
import type { PlayerSave, QueueLine, StatKey } from "./types";
import { weekNo } from "./calendar";
import { clampN, lerpTable, rngOf, round2 } from "./rand";

const TOP = PC_RANKS.length - 1;

export function rankIndexOf(q: QueueId, mmr: number): number {
  let i = 0;
  for (let k = 0; k <= TOP; k++) if (mmr >= PC_RANK_MIN[q][k]) i = k;
  return i;
}
/** Under the first ladder step the bar starts here. */
const floorOf = (q: QueueId) => PC_RANK_MIN[q][1] - 100;
const perPast = (q: QueueId) => (R.best[q] - PC_RANK_MIN[q][TOP]) / R.past;

/** His place on a queue's ladder in ranks, with the part of the way to the next one: what makes two queues comparable. */
export function posOf(q: QueueId, mmr: number): number {
  const i = rankIndexOf(q, mmr);
  if (i === TOP) return TOP + (mmr - PC_RANK_MIN[q][TOP]) / perPast(q);
  const from = i === 0 ? floorOf(q) : PC_RANK_MIN[q][i];
  return i + clampN((mmr - from) / (PC_RANK_MIN[q][i + 1] - from), 0, 1);
}
/** The MMR of a place on the ladder. */
export function mmrAt(q: QueueId, pos: number): number {
  if (pos >= TOP) return PC_RANK_MIN[q][TOP] + (pos - TOP) * perPast(q);
  const i = Math.max(0, Math.floor(pos));
  const from = i === 0 ? floorOf(q) : PC_RANK_MIN[q][i];
  return from + (pos - i) * (PC_RANK_MIN[q][i + 1] - from);
}

export interface RankView {
  index: number;
  id: string;
  art: string;
  div: number;
  /** 0..1 to the next rank; 1 at the top. */
  progress: number;
  next: number | null;
  /** His division in the rank, 1 to 4; 0 at the top, which has none. */
  sub: number;
  /** The MMR where the next division starts, or the next rank from the last one. */
  subNext: number | null;
}

export function rankView(q: QueueId, mmr: number): RankView {
  const index = rankIndexOf(q, mmr);
  const now = PC_RANKS[index];
  const next = PC_RANK_MIN[q][index + 1] ?? null;
  const progress = index === TOP ? 1 : posOf(q, mmr) - index;
  const sub = next === null ? 0 : Math.min(R.divisions, Math.floor(progress * R.divisions + 1e-9) + 1);
  return { index, id: now.id, art: now.art, div: now.div, progress, next, sub, subNext: next === null ? null : mmrAt(q, index + sub / R.divisions) };
}

/** Divisions between two places on a ladder: up is positive. */
export function divisionsUp(q: QueueId, from: number, to: number): number {
  const at = (v: RankView) => v.index * R.divisions + Math.max(1, v.sub);
  return at(rankView(q, to)) - at(rankView(q, from));
}

export const newQueue = (mmr: number): QueueLine => ({ mmr, peak: mmr, w: 0, l: 0, streak: 0, trail: [mmr] });

/** The queue where he stands highest today. */
export const bestQueue = (s: PlayerSave): QueueId => QUEUES.reduce((a, q) => (posOf(q, s.me.q[q].mmr) > posOf(a, s.me.q[a].mmr) ? q : a), "3v3" as QueueId);
export const topPos = (s: PlayerSave): number => Math.max(...QUEUES.map((q) => posOf(q, s.me.q[q].mmr)));
/** The highest he has stood in any queue. */
export const peakPos = (s: PlayerSave): number => Math.max(...QUEUES.map((q) => posOf(q, s.me.q[q].peak)));
export const peakRank = (s: PlayerSave): number => Math.min(TOP, Math.floor(peakPos(s) + 1e-6));

/** Ranks he reached and has not been shown yet (PC119). */
export const rankNews = (s: PlayerSave): { q: QueueId; from: number; to: number }[] =>
  QUEUES.map((q) => {
    const to = rankIndexOf(q, s.me.q[q].mmr);
    return { q, from: s.view.ranks?.[q] ?? to, to };
  }).filter((x) => x.to > x.from);
export function rankSeen(s: PlayerSave, q: QueueId): void {
  if (s.view.ranks) s.view.ranks[q] = Math.max(s.view.ranks[q], rankIndexOf(q, s.me.q[q].mmr));
}
/** A night he sits down for counts from the rank he has: one he lost and wins back is news again. By himself only a new one is. */
export function rankFrom(s: PlayerSave, q: QueueId, mmr: number): void {
  if (s.view.ranks) s.view.ranks[q] = Math.min(s.view.ranks[q], rankIndexOf(q, mmr));
}

/** The MMR a level holds in a queue. */
export const mmrOfLevel = (q: QueueId, level: number): number => mmrAt(q, lerpTable(R.target, level));

/** The share of a queue each attribute holds (they add to 1). */
export function queueShare(q: QueueId, k: StatKey): number {
  const w = R.weights[q];
  return w[k] / Object.values(w).reduce((a, b) => a + b, 0);
}

/** His level in a queue: the attributes by what that mode asks. */
export const queueLevel = (s: PlayerSave, q: QueueId): number => (Object.entries(s.me.attrs) as [StatKey, number][]).reduce((a, [k, v]) => a + v * queueShare(q, k), 0);

/** The MMR his level holds today in a queue. */
export function heldMmr(s: PlayerSave, q: QueueId): number {
  const tired = s.me.energy < 30 ? (30 - s.me.energy) * 2.4 : 0;
  return mmrOfLevel(q, queueLevel(s, q)) + s.me.form * R.form[q] - tired;
}

const BACK = R.target.map(([o, m]) => [m, o] as const);
/** The level of the people met at an MMR. */
export const levelAt = (q: QueueId, mmr: number): number => lerpTable(BACK, posOf(q, mmr));

/** How much stronger his side is, in the match engine's points, for the odds the ladder gives him here. */
export function ladderEdge(s: PlayerSave, q: QueueId): number {
  const p = clampN(1 / (1 + Math.pow(10, (s.me.q[q].mmr - heldMmr(s, q)) / R.scale[q])), 0.08, 0.92);
  return round2(Math.log(p / (1 - p)) / PC_MATCH.k);
}

/** Who the search found for a game: -1 is half a rank under him, 1 half a rank over; now and then it goes further. */
export function lobbyOf(s: PlayerSave, key: string, no: number): number {
  const rng = rngOf(s.seed, `lobby:${key}:${no}`);
  return rng.chance(R.lobby.far) ? (rng.chance(0.5) ? 1 : -1) * rng.range(1, R.lobby.reach) : rng.range(-1, 1);
}
/** The MMR of those opponents. */
export const lobbyMmr = (q: QueueId, mmr: number, lobby: number): number => Math.round(mmr + lobby * R.lobby.half[q]);

/** Points a game moves against them, won or lost. `alone`: a game he plays by himself. */
export function gamePoints(s: PlayerSave, won: boolean, lobby: number, alone = false): number {
  const { mid, by, min, max } = alone ? R.alone : R.points;
  const owl = won && !alone && s.me.traits.includes("nightOwl") ? 1 : 0;
  return (won ? 1 : -1) * Math.round(clampN(mid + (won ? by : -by) * lobby, min, max) + owl);
}

/** What a win pays on top while his rank is behind his level. */
export const climbOf = (s: PlayerSave, q: QueueId): number => Math.round(clampN((heldMmr(s, q) - s.me.q[q].mmr - R.climb.from) / R.climb.per, 0, R.climb.max));

/** Where a game would leave his MMR. */
export function afterGame(s: PlayerSave, q: QueueId, won: boolean, lobby: number, alone = false): number {
  return s.me.q[q].mmr + gamePoints(s, won, lobby, alone) + (won && !alone ? climbOf(s, q) : 0);
}

/** Book a game against that lobby. `alone`: he was not there to play it. Returns what it moved. */
export function bookRanked(s: PlayerSave, q: QueueId, won: boolean, lobby: number, alone = false): number {
  const x = s.me.q[q];
  const before = x.mmr;
  x.mmr = Math.max(400, afterGame(s, q, won, lobby, alone));
  x.peak = Math.max(x.peak, x.mmr);
  // The record is of the games he sat down for.
  if (alone) return x.mmr - before;
  x[won ? "w" : "l"] += 1;
  x.streak = won ? Math.max(1, x.streak + 1) : Math.min(-1, x.streak - 1);
  return x.mmr - before;
}

export function addTrail(q: QueueLine): void {
  q.trail.push(q.mmr);
  if (q.trail.length > R.trail) q.trail.shift();
}

/**
 * Playing with the team is playing 3v3: his rating there closes on what his
 * level holds. Never past the best he reached by queueing, so no rank, goal or
 * unlock comes from it. Returns what it moved.
 */
export function teamRating(s: PlayerSave): number {
  const x = s.me.q["3v3"];
  const by = Math.round((Math.min(heldMmr(s, "3v3"), mmrAt("3v3", peakPos(s))) - x.mmr) * R.team.share);
  if (!s.team || by < R.team.min) return 0;
  x.mmr += by;
  x.peak = Math.max(x.peak, x.mmr);
  addTrail(x);
  return by;
}

/** The queue of a ranked night nobody chose one for. */
export const nightQueue = (s: PlayerSave): QueueId => (s.team ? R.nights[weekNo(s.clock.s, s.clock.w) % R.nights.length] : "3v3");

/** What a queue teaches today: less when he plays far under his level. */
export function rankedXp(s: PlayerSave, q: QueueId): number {
  const gap = heldMmr(s, q) - s.me.q[q].mmr - R.stomp.from;
  const stomp = gap > 0 ? Math.max(R.stomp.min, 1 - gap / R.stomp.per) : 1;
  return stomp * (1 + (ORIGINS[s.me.origin].ranked ?? 0) + (s.me.traits.includes("nightOwl") ? TRAIT_FX.nightOwl / 2 : 0));
}

/** Where each rank began before the three ladders had their own numbers (saves up to 2.4.0-rc.14). */
const OLD_MIN = [700, 780, 850, 920, 990, 1070, 1150, 1230, 1320, 1410, 1500, 1600, 1700, 1820] as const;
/** An MMR of those saves on today's ladder: the same rank, as far into it. */
export function modernMmr(q: QueueId, old: number): number {
  let i = 0;
  while (i < TOP && old >= OLD_MIN[i + 1]) i++;
  const pos = i === TOP ? TOP + ((old - OLD_MIN[TOP]) / 580) * R.past : i + clampN((old - OLD_MIN[i]) / (OLD_MIN[i + 1] - OLD_MIN[i]), 0, 1);
  return Math.round(mmrAt(q, pos));
}
/** The rank index an MMR of those saves was. */
export const oldRank = (old: number): number => OLD_MIN.filter((m, i) => i === 0 || old >= m).length - 1;
