export const NATIONAL_CARD_OVERALL = {
  player: { target: 94, maxBoost: 10 },
  coach: { target: 84, maxBoost: 8 },
  sub: { target: 79, maxBoost: 8 },
} as const;

/** Extra OVR uses the rounded FIFAe overall after the role-based boost. */
export const NATIONAL_STARTER_BONUS_TIERS = [
  { maxOverall: 84, boost: 2 },
  { maxOverall: 89, boost: 1 },
] as const;

/** Standout FIFAe performances are tied to their own edition. */
export const NATIONAL_STARTER_EDITION_BONUS: Readonly<Partial<Record<string, number>>> = {
  "atow-national-be-fifae-2024": 1,
  "atow-national-be-fifae-2025": 1,
  "nass-national-ma-fifae-2024": 1,
  "trk511-national-sa-fifae-2024": 1,
  "kiileerrz-national-sa-fifae-2024": 1,
  "zen-national-fr-fifae-2025": 1,
};
