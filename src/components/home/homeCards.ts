/**
 * The cards and clubs on the Home. Written by hand because the page stays off
 * the dataset (#60); the test checks them against it.
 */

import type { SpecialRarity } from "@/engine/types";

export interface HomeCard {
  /** The special card it copies. */
  id: string;
  name: string;
  overall: number;
  rarity: SpecialRarity;
}

/** A roster of three: left, centre, right. */
export const HOME_CARDS: readonly HomeCard[] = [
  { id: "sp-jstn-this-is-rocket-league", name: "justin.", overall: 96, rarity: "mythic" },
  { id: "sp-zen-mr-physics", name: "zen", overall: 98, rarity: "mythic" },
  { id: "sp-vatira-major-champion", name: "Vatira", overall: 99, rarity: "legendary" },
];

/** Clubs of the career, by crest. */
export const HOME_CLUBS: readonly string[] = [
  "team-vitality",
  "karmine-corp",
  "nrg-esports",
  "team-falcons",
  "furia",
  "gentle-mates-alpine",
];
