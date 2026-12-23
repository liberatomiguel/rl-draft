/**
 * The three cards on the Home. Light on purpose: the page stays off the
 * dataset (#60), so what a card needs beyond its special (name, flag, crest,
 * season) is written here and checked against the dataset by the test.
 */

import specialCardsJson from "@/data/specialCards.json";
import type { SpecialCard } from "@/engine/types";

export interface HomeCard {
  id: string;
  name: string;
  country: string;
  org: string;
  /** Logo file: the org id, or its era variant. */
  logo: string;
  season: string;
  special: SpecialCard;
}

const pick = (card: Omit<HomeCard, "special">): HomeCard => ({
  ...card,
  special: (specialCardsJson as unknown as SpecialCard[]).find((s) => s.id === card.id)!,
});

/** Left, centre, right. */
export const HOME_CARDS: readonly HomeCard[] = [
  pick({ id: "sp-jstn-this-is-rocket-league", name: "justin.", country: "US", org: "NRG", logo: "nrg-esports@2017", season: "S5 '18" }),
  pick({ id: "sp-zen-mr-physics", name: "zen", country: "FR", org: "Team Vitality", logo: "team-vitality@2023", season: "'22-23" }),
  pick({ id: "sp-vatira-major-champion", name: "Vatira", country: "FR", org: "Karmine Corp", logo: "karmine-corp", season: "'22-23" }),
];

/** The photos on the Home's smaller tiles (special-card ids). */
export const HOME_TILE_PHOTOS = {
  quiz: "sp-vatira-major-champion",
  duelLeft: "sp-jstn-this-is-rocket-league",
  duelRight: "sp-zen-mr-physics",
} as const;

/** Clubs of the career, by crest. */
export const HOME_CLUBS: readonly string[] = [
  "team-vitality",
  "karmine-corp",
  "nrg-esports",
  "team-falcons",
  "furia",
  "gentle-mates-alpine",
  "spacestation-gaming",
  "shopify-rebellion",
];
