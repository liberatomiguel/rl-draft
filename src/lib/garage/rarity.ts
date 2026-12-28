/** How rare each item of the garage is: read from what it costs, or from what earns it, so a new price never leaves a stale label. */

import { GARAGE_WAYS, MILESTONE_RARITY, RARITY_FROM } from "@/config/playerGarage";

export const RARITIES = ["common", "uncommon", "rare", "epic", "legendary"] as const;
export type Rarity = (typeof RARITIES)[number];

/** `id`: its kind, ":" and the item. */
export function rarityOf(id: string): Rarity {
  const way = GARAGE_WAYS.get(id) ?? 0;
  if (typeof way === "string") return MILESTONE_RARITY[way];
  return RARITY_FROM.find(([from]) => way >= from)![1];
}
export const rarityRank = (id: string): number => RARITIES.indexOf(rarityOf(id));
