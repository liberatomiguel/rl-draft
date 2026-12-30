/** A player on the market, and what decides a signing: can he be signed, paid for, and does he beat a starter. */

import { CAREER_UNLOCKS } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { repNeededForOverall, signingLevelOf } from "@/engine/career/economy";
import { establishedOf, gateRepOf, signableFor, signCapOf } from "@/engine/career/established";
import { seasonBudgetOf, seasonMoneyOf } from "@/engine/career/budget";
import { startersOf } from "@/engine/career/mandate";
import type { CareerPlayerView, CareerSave, FeeOffer, PotentialBand, SquadPlayer } from "@/engine/career/types";
import { backerLineOf, justSignedElsewhere, rosterIsShort } from "@/store/careerFlow";
import { sagaSigningBlock } from "@/store/sagaFlow";

export interface MarketRow {
  view: CareerPlayerView;
  orgRef: string | null;
  splitsRemaining: number | null;
  /** Headline price: transfer fee when contracted, wage/split when free. */
  price: number;
  /** The transfer fee (0 for a free agent). */
  fee: number;
  /** The signing bonus he asks, paid with the fee. */
  bonus: number;
  salary: number;
  band: PotentialBand;
}

/** Why a player cannot be signed now (null = he can). `short` is the wording of a card. */
export function lockTextOf(save: CareerSave, C: CareerCopy, r: Pick<MarketRow, "view" | "orgRef">, short = false): string | null {
  if (!signableFor(save, r.view) || (r.orgRef !== null && gateRepOf(save) < CAREER_UNLOCKS.contractedRep)) {
    if (establishedOf(save)) return short ? C.market.signsUpTo(signCapOf(save)) : C.board.signCapLock(signCapOf(save));
    return C.market.lockedAtRep(Math.max(repNeededForOverall(signingLevelOf(r.view)), r.orgRef ? CAREER_UNLOCKS.contractedRep : 0));
  }
  // rc.35 (front C): an org signed him in this window: no offer until the next one.
  if (justSignedElsewhere(save, r.view.id)) return C.market.justSignedTag;
  const held = sagaSigningBlock(save, r.view);
  return held ? C.market.sagaLock[held] : null;
}

/** The money check of `signingPlanFor` at what he asks (an agreed fee, or their counter, replaces the asking one). */
export function beyondMeans(save: CareerSave, r: Pick<MarketRow, "orgRef" | "fee" | "bonus">, offer: FeeOffer | null): boolean {
  // RTW-05: a squad under three can always fill the seat with a free agent.
  if (r.orgRef === null && rosterIsShort(save)) return false;
  const fee = offer && offer.status !== "waiting" ? offer.fee : r.fee;
  return save.finances.balance - fee - r.bonus < backerLineOf(save).floor;
}

/** What the board leaves an established org to spend and to add to its wages (null: no limit but the cash). */
export function boardRoomOf(save: CareerSave): { spend: number | null; wages: number | null } {
  const money = establishedOf(save) ? seasonMoneyOf(save) : null;
  const budget = money ? seasonBudgetOf(save) : null;
  return {
    spend: money?.budget.paid ? money.freeToSpend : null,
    wages: budget && budget.wageCeiling !== null ? budget.wageCeiling - budget.wageBill : null,
  };
}

/** The starter a signing would replace: the lowest overall of a full three (null while a seat is open). */
export function weakestStarterOf(save: CareerSave): SquadPlayer | null {
  const starters = startersOf(save);
  return starters.length < 3 ? null : starters.reduce((a, b) => (b.overall < a.overall ? b : a));
}

/** Points of overall above that starter, as the screen shows both (0 = no better). */
export function gainOver(starter: SquadPlayer | null, r: Pick<MarketRow, "view">): number {
  return starter ? Math.max(0, Math.round(r.view.overall) - Math.round(starter.overall)) : 0;
}
