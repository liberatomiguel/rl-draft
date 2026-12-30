/** What the rules of a world (`world.fx`) do to a side, a day's form and a player's growth. Pure; no `fx`, no effect. */

import { SAGA } from "@/config/sagas";
import { metaEdge } from "@/engine/sagas";
import type { Region, StatKey } from "@/engine/types";
import type { WorldFx } from "./types";

type Rated = readonly { overall: number; stats: Record<StatKey, number> }[];

/** The attribute the game asks for, over the lineup: the one rule that is the user's to answer too. */
export function metaOf(fx: WorldFx | undefined, players: Rated): number {
  if (!fx?.meta?.length || !players.length) return 0;
  return fx.meta.reduce((sum, k) => sum + players.reduce((n, p) => n + metaEdge(p.stats[k], p.overall), 0) / players.length, 0);
}

/** What the rules add to an AI side: its region's rise, the hunt for the champion, and that attribute. */
export function sideEdge(fx: WorldFx | undefined, org: { region: Region; prestige: 0 | 1 | 2 | 3 }, players: Rated): number {
  return fx ? (fx.rise?.[org.region] ?? 0) * SAGA.riseShare[org.prestige] + (fx.hunted ? SAGA.hunted : 0) + metaOf(fx, players) : 0;
}

export const wildRange = (range: readonly [number, number], fx: WorldFx | undefined): readonly [number, number] => (fx?.wild ? [range[0] * SAGA.wild, range[1] * SAGA.wild] : range);

/** How much faster he grows at this age. */
export const youthMult = (world: { fx?: WorldFx }, age: number): number => (world.fx?.youth && age <= SAGA.youth.until ? SAGA.youth.mult : 1);
