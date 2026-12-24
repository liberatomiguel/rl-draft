/** What a region can deal: how many rosters its draft has, and its strongest one for the sample cards. Reads the dataset. */

import { REGION_LOCK } from "@/config/balance";
import { lineupById, lineupPoolForRegion, playerCardById } from "@/data";
import { finalOverall } from "@/engine/cardOverall";
import type { Lineup, Region } from "@/engine/types";

/** National teams and easter eggs are separate draws, so they are neither counted nor shown. */
const isRoster = (l: Lineup | undefined): l is Lineup => Boolean(l && !l.national && !l.rareSpawn);

const rostersOf = (region: Region): Lineup[] => lineupPoolForRegion(region).map((id) => lineupById.get(id)).filter(isRoster);

/** Every region, the ones that are open first. */
export const REGION_OPTIONS: { id: Region; available: boolean; rosters: number }[] = (["SAM", "NA", "EU", "OCE", "MENA", "APAC", "SSA"] as Region[])
  .map((id) => ({ id, available: REGION_LOCK.regions.includes(id), rosters: rostersOf(id).length }))
  .sort((a, b) => Number(b.available) - Number(a.available));

/** The strongest lineup with a full bench that a region can deal (EU's stands for the world). */
export function strongestLineup(region: Region | null): Lineup | null {
  let best: Lineup | null = null;
  let top = -1;
  for (const l of rostersOf(region ?? "EU")) {
    if (!l.coachId || !l.subId) continue;
    const sum = l.playerCardIds.reduce((n, c) => n + finalOverall(playerCardById.get(c)!), 0);
    if (sum > top) {
      top = sum;
      best = l;
    }
  }
  return best;
}
