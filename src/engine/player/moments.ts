/**
 * Player Career: which games are worth watching. A night of ranked has a few that decide something; those go on
 * the stage and the rest go by as results. It reads games already settled and changes nothing. Pure.
 */

import { PC_MOMENTS as M, PC_RANK_MIN, type QueueId } from "@/config/playerCareer";
import type { GameLine, PlayerSave, SessionKind } from "./types";
import { BOX } from "./match";
import { rankIndexOf } from "./ranked";

export type MomentId = "first" | "trial" | "promo" | "relegation" | "decider" | "elimination" | "final" | "last" | "ot" | "hat" | "comeback";

export interface MomentCtx {
  kind: SessionKind | "series";
  /** Games of the night. */
  total: number;
  q?: QueueId;
  /** His MMR before the first of them. */
  mmr?: number;
  /** His first night in this queue. */
  firstEver?: boolean;
  bo?: number;
  final?: boolean;
  elimination?: boolean;
}

type Settled = { line: GameLine; mmr?: number };
const won = (g: Settled) => g.line.score[0] > g.line.score[1];

/** Was the side that won behind by this many at some point? */
function cameBack(line: GameLine, by: number): boolean {
  const winner = line.score[0] > line.score[1] ? 0 : 1;
  let gap = 0;
  let worst = 0;
  for (const e of line.ev) {
    if (e.k !== "goal") continue;
    gap += e.s === winner ? 1 : -1;
    worst = Math.min(worst, gap);
  }
  return -worst >= by;
}

/** One good win from the next rank, or one defeat from losing this one. */
function rankAtStake(q: QueueId, before: number, moved: number): MomentId | null {
  const i = rankIndexOf(q, before);
  const next = PC_RANK_MIN[q][i + 1];
  const reach = Math.max(M.reach, Math.abs(moved));
  if (next !== undefined && next - before <= reach) return "promo";
  if (i > 0 && before - PC_RANK_MIN[q][i] < reach) return "relegation";
  return null;
}

/** Why a settled game deserves the stage, or null. */
export function worthWatching(games: readonly Settled[], i: number, x: MomentCtx): MomentId | null {
  const g = games[i];
  if (!g) return null;
  if (x.kind === "series") {
    const need = Math.ceil((x.bo ?? 1) / 2);
    const w = games.slice(0, i).reduce<[number, number]>((a, h) => (won(h) ? [a[0] + 1, a[1]] : [a[0], a[1] + 1]), [0, 0]);
    if (w[0] === need - 1 && w[1] === need - 1) return "decider";
    if (x.final) return "final";
    if (x.elimination && w[1] === need - 1) return "elimination";
  }
  if (x.firstEver && i === 0) return "first";
  if (x.kind === "ranked" && x.mmr !== undefined) {
    const q = x.q ?? "3v3";
    const before = x.mmr + games.slice(0, i).reduce((a, h) => a + (h.mmr ?? 0), 0);
    const stake = rankAtStake(q, before, g.mmr ?? 0);
    // On the edge of a rank every game would count: only the ones that tip it, and the last.
    const tips = rankIndexOf(q, before + (g.mmr ?? 0)) !== rankIndexOf(q, before);
    if (stake && tips) return stake;
  }
  const big = [M.duel, M.duo, M][g.line.box[0].length - 1];
  if (g.line.box[0][0][BOX.goals] >= big.goals) return "hat";
  if (cameBack(g.line, big.behind)) return "comeback";
  if (g.line.ot) return "ot";
  return i === x.total - 1 ? "last" : null;
}

/** The night or the series that is open. */
export function momentCtx(s: PlayerSave): MomentCtx | null {
  if (s.phase === "session" && s.session) {
    const x = s.session;
    const q = s.me.q[x.q];
    return {
      kind: x.kind,
      total: x.total,
      ...(x.kind === "ranked" && !x.also ? { q: x.q, mmr: s.sessionFrom?.mmr ?? q.mmr, firstEver: q.w + q.l <= x.games.length } : {}),
    };
  }
  if (s.phase === "event" && s.series) {
    const x = s.series;
    return { kind: "series", total: x.bo, bo: x.bo, final: x.round === "final", elimination: x.round !== "swiss" };
  }
  return null;
}
