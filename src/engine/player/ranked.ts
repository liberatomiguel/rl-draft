/** Player Career: the ranked ladder. MMR runs to the level the player really has, so it cannot be farmed. Pure. */

import { PC_DRILL } from "@/config/playerPlays";
import { ORIGINS, PC_RANKED as R, PC_RANKS, TRAIT_FX } from "@/config/playerCareer";
import type { PlayerSave } from "./types";
import { overallOf } from "./growth";
import { clampN, lerpTable, rngOf } from "./rand";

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

/** The MMR a player's level holds today. */
export function heldMmr(s: PlayerSave): number {
  const e = s.me.energy < 30 ? (30 - s.me.energy) * 2.4 : 0;
  return lerpTable(R.target, overallOf(s.me.attrs)) + s.me.form * 5 - e;
}

export interface Session {
  games: number;
  wins: number;
  mmr: number;
  rank: [number, number];
}

/** One session, on its own stream (`tag`), so replaying a week gives the same night. */
export function playSession(s: PlayerSave, tag: string, perf = 0.5): Session {
  const rng = rngOf(s.seed, `ranked:${tag}`);
  const held = heldMmr(s);
  const before = rankIndexOf(s.me.mmr);
  let wins = 0;
  let mmr = s.me.mmr;
  // Far under his level the ladder moves faster (the placement effect).
  const speed = clampN(1 + (held - mmr) / 500, 1, 2);
  for (let i = 0; i < R.games; i++) {
    const p = clampN(1 / (1 + Math.pow(10, (mmr - held) / R.scale)) + (perf - 0.5) * PC_DRILL.ranked.win, 0.02, 0.98);
    const won = rng.chance(p);
    if (won) wins += 1;
    mmr += won ? R.perGame * speed : -R.perGame;
  }
  const gain = Math.round(mmr - s.me.mmr);
  const bonus = gain > 0 && s.me.traits.includes("nightOwl") ? Math.round(gain * TRAIT_FX.nightOwl) : 0;
  s.me.mmr = Math.max(600, s.me.mmr + gain + bonus);
  s.me.peakMmr = Math.max(s.me.peakMmr, s.me.mmr);
  return { games: R.games, wins, mmr: gain + bonus, rank: [before, rankIndexOf(s.me.mmr)] };
}

export const rankedXpMult = (s: PlayerSave): number =>
  1 + (ORIGINS[s.me.origin].ranked ?? 0) + (s.me.traits.includes("nightOwl") ? TRAIT_FX.nightOwl / 2 : 0);
