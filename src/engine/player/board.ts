/** Player Career: the world's top hundred of each queue. Pure. */

import { PC_RANKED as R, PC_RANKS, QUEUES, type QueueId } from "@/config/playerCareer";
import { playerNamePoolFor } from "@/engine/career/names";
import { deriveSeed } from "@/engine/career/seeds";
import type { PlayerSave, Region, WireRef } from "./types";
import { ME } from "./types";
import { weekNo } from "./calendar";
import { lerpTable, rngOf } from "./rand";
import { mmrAt, mmrOfLevel, rankIndexOf } from "./ranked";

const TOP = PC_RANKS.length - 1;

export interface BoardRow {
  place: number;
  n: string;
  r: Region;
  team: WireRef | null;
  mmr: number;
  me?: true;
}

const REGION_OF_UNKNOWN: readonly Region[] = ["EU", "NA", "EU", "SAM", "MENA", "NA", "EU", "OCE"];
/** Kept while the week, his MMR and his team are the ones it was read with: a save may live many weeks in one step. */
const BOARDS = new WeakMap<PlayerSave, Partial<Record<QueueId, { key: string; rows: BoardRow[] }>>>();

/** A pro on the ladder: what his level holds, and never under the hundred's own floor. */
const proMmr = (q: QueueId, level: number): number => Math.round(Math.max(mmrOfLevel(q, level), mmrAt(q, lerpTable(R.board.least, level))));

/**
 * The world's top hundred of a queue this week: every pro of the season on the
 * ladder his level holds, a few names nobody has signed yet, and him where his
 * own MMR puts him.
 */
export function worldBoard(s: PlayerSave, q: QueueId): BoardRow[] {
  const known = BOARDS.get(s) ?? {};
  const key = `${s.clock.s}:${s.clock.w}:${s.me.q[q].mmr}:${s.team?.name ?? ""}`;
  if (known[q]?.key === key) return known[q].rows;
  const B = R.board;
  const roll = (tag: string) => (deriveSeed(s.seed, tag) % 2001) / 1000 - 1;
  const week = weekNo(s.clock.s, s.clock.w);
  const level = (key: string, o: number) => o + roll(`lean:${q}:${key}`) * B.lean + roll(`wk:${q}:${key}:${week}`) * B.week;
  type Row = Omit<BoardRow, "place">;
  const pros: Row[] = Object.values(s.scene.orgs).flatMap((o) =>
    o.ids.flatMap((id): Row[] => {
      const p = id === ME ? undefined : s.scene.players[id];
      return p ? [{ n: p.n, r: p.r, team: { id: o.real ? o.ref : null, n: o.n }, mmr: proMmr(q, level(id, p.o)) }] : [];
    }),
  );
  pros.sort((a, b) => b.mmr - a.mmr || a.n.localeCompare(b.n));
  const signed = pros.slice(0, B.places);
  // The unsigned sit among them, never at the very top.
  const taken = new Set([s.me.name, ...signed.map((p) => p.n)]);
  const rng = rngOf(s.seed, `board:${q}:${s.clock.s}`);
  const free: Row[] = Array.from({ length: B.unknown }, (_, i) => {
    const r = REGION_OF_UNKNOWN[i % REGION_OF_UNKNOWN.length];
    const pool = playerNamePoolFor(r, s.seed, "local", 4).filter((n) => !taken.has(n));
    const n = rng.pick(pool);
    taken.add(n);
    const near = signed[Math.min(signed.length - 1, rng.int(12, B.places - 1))];
    return { n, r, team: null, mmr: (near?.mmr ?? Math.round(mmrAt(q, TOP + 1))) + rng.int(-6, 6) };
  });
  const org = s.team?.org ? s.scene.orgs[s.team.org] : undefined;
  const me: Row = { n: s.me.name, r: s.me.region, team: s.team ? { id: org?.real ? org.ref : null, n: s.team.name } : null, mmr: s.me.q[q].mmr, me: true };
  const list = [...signed, ...free, me].sort((a, b) => b.mmr - a.mmr || (a.me ? -1 : b.me ? 1 : a.n.localeCompare(b.n))).slice(0, B.places);
  const rows = list.map((x, i) => ({ place: i + 1, ...x }));
  BOARDS.set(s, { ...known, [q]: { key, rows } });
  return rows;
}

/** His place among the hundred best of the world in a queue; null outside it. */
export const boardPlace = (s: PlayerSave, q: QueueId): number | null => worldBoard(s, q).find((r) => r.me)?.place ?? null;
/** His best place in any queue. */
export function topPlace(s: PlayerSave): { q: QueueId; place: number } | null {
  const list = QUEUES.flatMap((q) => {
    // Far from the pros there is nothing to look up.
    const place = rankIndexOf(q, s.me.q[q].mmr) < TOP ? null : boardPlace(s, q);
    return place === null ? [] : [{ q, place }];
  });
  return list.sort((a, b) => a.place - b.place)[0] ?? null;
}
