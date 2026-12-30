/**
 * Player Career: what a team is called (PC138). A group of players without an org has a loose name; an org that pays is
 * always a "Gaming" or an "Esports". Both come from the manager's banks, dressed here. Pure.
 */

import type { Region } from "@/engine/types";
import { orgNamePoolFor } from "@/engine/career/names";

const PRO = /\b(gaming|e-?sports)\b/i;
const DRESS = /\s*\b(gaming|e-?sports|club|racing|united|union|fc)\b/gi;
const bare = (n: string): string => n.replace(DRESS, "").replace(/\s+/g, " ").trim() || n;

/** An org's name says so. */
export const isClubName = (n: string): boolean => PRO.test(n);

/** The coaches of the clubs (PC144), all of the game's own. */
export const COACH_NAMES: readonly string[] = ["Corso", "Veldt", "Marchetti", "Halden", "Ostrow", "Tovar", "Quillon", "Sandoval", "Reiss", "Okoro", "Lindqvist", "Marlowe", "Ilves", "Castellan", "Nakano", "Brandt", "Soares", "Duarte", "Keller", "Moreau"];

const memo = new Map<string, readonly string[]>();
const kept = (key: string, make: () => readonly string[]): readonly string[] => {
  const had = memo.get(key);
  if (had) return had;
  const list = make();
  memo.set(key, list);
  return list;
};

/** Teams with no org behind them. */
export const looseNames = (region: Region, seed: number): readonly string[] => kept(`loose:${region}:${seed}`, () => [...new Set(orgNamePoolFor(region, seed, "local", 4).map(bare))]);

export function clubName(n: string, i = n.length): string {
  if (isClubName(n)) return n;
  const base = bare(n).replace(/^team\s+/i, "");
  return `${base} ${i % 2 ? "Gaming" : "Esports"}`;
}
/** The orgs of a region that no dataset has. */
export const clubNames = (region: Region, seed: number): readonly string[] => kept(`club:${region}:${seed}`, () => [...new Set(orgNamePoolFor(region, seed, "pro", 4).map((n, i) => clubName(n, i)))]);
