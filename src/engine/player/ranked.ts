/**
 * Player Career: the three ranked queues, each with its own MMR and record. MMR
 * runs to the level he has in that queue, so it cannot be farmed. Pure.
 */

import { ORIGINS, PC_MATCH, PC_RANKED as R, PC_RANKS, QUEUES, TRAIT_FX, type QueueId } from "@/config/playerCareer";
import type { PlayerSave, QueueLine, StatKey } from "./types";
import { weekNo } from "./calendar";
import { clampN, lerpTable, round2 } from "./rand";

export function rankIndexOf(mmr: number): number {
  let i = 0;
  for (let k = 0; k < PC_RANKS.length; k++) if (mmr >= PC_RANKS[k].min) i = k;
  return i;
}

export interface RankView {
  index: number;
  id: string;
  art: string;
  div: number;
  /** 0..1 to the next rank; 1 at the top. */
  progress: number;
  next: number | null;
}

export function rankView(mmr: number): RankView {
  const index = rankIndexOf(mmr);
  const now = PC_RANKS[index];
  const next = PC_RANKS[index + 1] ?? null;
  const from = index === 0 ? 700 : now.min;
  return { index, id: now.id, art: now.art, div: now.div, progress: next ? clampN((mmr - from) / (next.min - from), 0, 1) : 1, next: next?.min ?? null };
}

/** Place on the region's leaderboard, from SSL up; null outside the top. */
export function boardPlace(mmr: number): number | null {
  const { from, top, places } = R.board;
  if (mmr < from) return null;
  return Math.max(1, Math.round(1 + (places - 1) * Math.pow(1 - clampN((mmr - from) / (top - from), 0, 1), 1.6)));
}

export const newQueue = (mmr: number): QueueLine => ({ mmr, peak: mmr, w: 0, l: 0, streak: 0, trail: [mmr] });
export const topMmr = (s: PlayerSave): number => Math.max(...QUEUES.map((q) => s.me.q[q].mmr));
export const topPeak = (s: PlayerSave): number => Math.max(...QUEUES.map((q) => s.me.q[q].peak));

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
  return lerpTable(R.target, queueLevel(s, q)) + s.me.form * 5 - tired;
}

const BACK = R.target.map(([o, m]) => [m, o] as const);
/** The level of the people met at an MMR. */
export const levelAt = (mmr: number): number => lerpTable(BACK, mmr);

/** How much stronger his side is, in the match engine's points, for the odds the ladder gives him here. */
export function ladderEdge(s: PlayerSave, q: QueueId): number {
  const p = clampN(1 / (1 + Math.pow(10, (s.me.q[q].mmr - heldMmr(s, q)) / R.scale)), 0.08, 0.92);
  return round2(Math.log(p / (1 - p)) / PC_MATCH.k);
}

/** Book a game: far from where he belongs it moves more. `step`: what it moves instead, win or lose, when he was not there to play it. Returns what it moved. */
export function bookRanked(s: PlayerSave, q: QueueId, won: boolean, step?: number): number {
  const x = s.me.q[q];
  const gap = heldMmr(s, q) - x.mmr;
  const speed = gap > 0 === won ? 1 + Math.min(R.speed.max - 1, Math.abs(gap) / R.speed.per) : 1;
  const owl = won && s.me.traits.includes("nightOwl") ? 1 + TRAIT_FX.nightOwl * 0.3 : 1;
  const before = x.mmr;
  x.mmr = Math.max(600, Math.round(before + (won ? 1 : -1) * (step ?? R.perGame * speed * owl)));
  x.peak = Math.max(x.peak, x.mmr);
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
  const by = Math.round((Math.min(heldMmr(s, "3v3"), topPeak(s)) - x.mmr) * R.team.share);
  if (!s.team || by < R.team.min) return 0;
  x.mmr += by;
  x.peak = Math.max(x.peak, x.mmr);
  addTrail(x);
  return by;
}

/** The queue of a ranked night nobody chose one for. */
export const coachQueue = (s: PlayerSave): QueueId => (s.team && weekNo(s.clock.s, s.clock.w) % R.duosEvery === 0 ? "2v2" : "3v3");

/** What a queue teaches today: less when he plays far under his level. */
export function rankedXp(s: PlayerSave, q: QueueId): number {
  const gap = heldMmr(s, q) - s.me.q[q].mmr - R.stomp.from;
  const stomp = gap > 0 ? Math.max(R.stomp.min, 1 - gap / R.stomp.per) : 1;
  return stomp * (1 + (ORIGINS[s.me.origin].ranked ?? 0) + (s.me.traits.includes("nightOwl") ? TRAIT_FX.nightOwl / 2 : 0));
}
