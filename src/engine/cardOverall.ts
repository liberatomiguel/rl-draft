import {
  NATIONAL_CARD_OVERALL,
  NATIONAL_STARTER_BONUS_TIERS,
  NATIONAL_STARTER_EDITION_BONUS,
} from "@/config/balance.national";
import { clamp } from "@/lib/util";
import type { CardKind, PlayerCard } from "./types";

export function finalOverall(card: PlayerCard): number {
  return clamp(card.overall + card.manualAdjustment, 60, 99);
}

export function nationalCardOverall(
  baseOverall: number,
  kind: Exclude<CardKind, "org">,
  baseCardId = "",
): number {
  const { target, maxBoost } = NATIONAL_CARD_OVERALL[kind];
  const boost = clamp(Math.round((target - baseOverall) / 2), 0, maxBoost);
  const overall = Math.min(99, baseOverall + boost);
  if (kind !== "player") return overall;

  const tier = NATIONAL_STARTER_BONUS_TIERS.find(({ maxOverall }) => overall <= maxOverall);
  const editionBoost = NATIONAL_STARTER_EDITION_BONUS[baseCardId] ?? 0;
  return Math.min(99, overall + (tier?.boost ?? 0) + editionBoost);
}
