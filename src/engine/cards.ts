/**
 * Card resolution — turns raw data references into display-ready card views.
 * Keeps UI components dumb: they receive a ResolvedCard and render it.
 */

import { BUFF_LEVEL_VALUE, RARITY, SPECIALS } from "@/config/balance";
import {
  coachById,
  lineupById,
  orgById,
  playerById,
  playerCardById,
  seasonById,
  specialCardById,
  subById,
} from "@/data";
import { finalOverall } from "./cardOverall";
import type {
  BaseRarity,
  BuffLevel,
  CardKind,
  DraftOfferCard,
  Region,
  RosterPick,
  SpecialCard,
  SpecialRarity,
  StatKey,
  Stats,
} from "./types";

export { finalOverall } from "./cardOverall";

/**
 * The three "special-person" rarities — cards tied to a specific PERSON rather
 * than a competitive achievement: the Creator (liberatoRL), the Wings E-Sports
 * easter egg, and the `community` content-creator cards. They are hidden from
 * the Collection album AND from its total until OWNED, so the default collection
 * is the official catalogue only; each one adds to the total as it is unlocked.
 */
export const SPECIAL_PERSON_RARITIES: SpecialRarity[] = ["creator", "wings", "community"];
export const isSpecialPersonRarity = (r: SpecialRarity): boolean =>
  SPECIAL_PERSON_RARITIES.includes(r);

export interface ResolvedCard {
  kind: CardKind;
  refId: string;
  /** Person identity (players/coaches/subs) for exclusion + display logic. */
  personId?: string;
  name: string;
  country?: string;
  region?: Region;
  orgId?: string;
  orgName?: string;
  lineupId?: string;
  /** Season of the card's context — drives era-correct org logos (v0.5.1). */
  seasonId?: string;
  seasonShort?: string;
  seasonLabel?: string;
  /** Final overall (manual adjustment applied). Undefined for orgs. */
  overall?: number;
  baseRarity?: BaseRarity;
  special?: SpecialCard;
  /** Org buff or coach bonus. */
  buffType?: StatKey;
  buffLevel?: BuffLevel;
  /** Generic "Coaching Staff" placeholder card. */
  generic?: boolean;
}

export function baseRarityOf(overall: number): BaseRarity {
  if (overall >= RARITY.blueMin) return "blue";
  if (overall >= RARITY.goldMin) return "gold";
  if (overall >= RARITY.silverMin) return "silver";
  return "common";
}

/** Org cards earn rarity from their buff: ~ common · + silver · ++ gold · +++ blue. */
export function orgRarityOf(buffLevel: BuffLevel): BaseRarity {
  switch (buffLevel) {
    case "+++":
      return "blue";
    case "++":
      return "gold";
    case "+":
      return "silver";
    default:
      return "common";
  }
}

/** Missing internal stats fall back to the card overall (base doc rule). */
export function effectiveStats(overall: number, partial?: Partial<Stats>): Stats {
  return {
    offense: partial?.offense ?? overall,
    defense: partial?.defense ?? overall,
    mechanics: partial?.mechanics ?? overall,
    consistency: partial?.consistency ?? overall,
    experience: partial?.experience ?? overall,
    clutch: partial?.clutch ?? overall,
  };
}

export function resolvePlayerCard(cardId: string, specialId?: string): ResolvedCard {
  const card = playerCardById.get(cardId);
  if (!card) throw new Error(`Unknown player card "${cardId}"`);
  const special = specialId ? specialCardById.get(specialId) : undefined;
  // v1.3.1: the displayed org/season/logo follow the card you DRAFTED (`card`),
  // not the special's historical moment. So a yanxnz FURIA special drafted from a
  // Rebel offer shows the Rebel crest on your field. The special still carries its
  // moment for the ART/title and for CHEMISTRY (computed in teams.ts), and the
  // Collection still shows the moment because it resolves via the special's OWN
  // base card id (resolveSpecial → resolvePlayerCard(sp.baseCardId, …)).
  const player = playerById.get(card.playerId);
  const org = orgById.get(card.orgId);
  const season = seasonById.get(card.seasonId);
  const overall = special ? special.overall : finalOverall(card);
  return {
    kind: "player",
    refId: cardId,
    personId: card.playerId,
    name: player?.nickname ?? card.playerId,
    country: player?.country,
    region: player?.region,
    orgId: card.orgId,
    orgName: org?.name,
    lineupId: card.lineupId,
    seasonId: card.seasonId,
    seasonShort: season?.shortLabel,
    seasonLabel: season?.label,
    overall,
    baseRarity: baseRarityOf(overall),
    special,
  };
}

/** Vacant slot cards ("No Coach" / "No Sub") — pickable empty slots. */
function vacantCard(kind: "coach" | "sub", refId: string): ResolvedCard {
  return {
    kind,
    refId,
    name: kind === "coach" ? "No Coach" : "No Sub",
    overall: 50,
    baseRarity: "common",
    generic: true,
  };
}

export function resolveCoach(coachId: string, specialId?: string): ResolvedCard {
  if (coachId === "vacant-coach") return vacantCard("coach", coachId);
  const coach = coachById.get(coachId);
  if (!coach) throw new Error(`Unknown coach card "${coachId}"`);
  const special = specialId ? specialCardById.get(specialId) : undefined;
  // v1.3.1: display org/season follow the DRAFTED coach card (see resolvePlayerCard);
  // the special keeps its moment for art/title + chemistry, and the Collection
  // shows the moment via resolveSpecial(sp.baseCardId).
  const org = orgById.get(coach.orgId);
  const season = seasonById.get(coach.seasonId);
  const overall = special ? special.overall : coach.overall;
  return {
    kind: "coach",
    refId: coachId,
    personId: coach.personId,
    name: coach.name,
    country: coach.country,
    region: coach.region,
    orgId: coach.orgId,
    orgName: org?.name,
    lineupId: coach.lineupId,
    seasonId: coach.seasonId,
    seasonShort: season?.shortLabel,
    seasonLabel: season?.label,
    overall,
    baseRarity: baseRarityOf(overall),
    special,
    buffType: coach.bonusType,
    buffLevel: coach.bonusLevel,
    generic: coach.generic,
  };
}

export function resolveSub(subId: string, specialId?: string): ResolvedCard {
  if (subId === "vacant-sub") return vacantCard("sub", subId);
  const sub = subById.get(subId);
  if (!sub) throw new Error(`Unknown sub card "${subId}"`);
  // v1.4 fix: subs can roll a special too (a sub who was also a famous player —
  // e.g. Turbopolsa — carries one). Mirror resolvePlayerCard/resolveCoach so the
  // special shows in the DRAFT (offer + chosen bench slot), not only in results.
  // Display org/season still follow the DRAFTED sub card; the special keeps its
  // overall + art/holo.
  const special = specialId ? specialCardById.get(specialId) : undefined;
  const org = orgById.get(sub.orgId);
  const season = seasonById.get(sub.seasonId);
  const overall = special ? special.overall : sub.overall;
  return {
    kind: "sub",
    refId: subId,
    personId: sub.personId,
    name: sub.name,
    country: sub.country,
    region: sub.region,
    orgId: sub.orgId,
    orgName: org?.name,
    lineupId: sub.lineupId,
    seasonId: sub.seasonId,
    seasonShort: season?.shortLabel,
    seasonLabel: season?.label,
    overall,
    baseRarity: baseRarityOf(overall),
    special,
  };
}

export function resolveOrg(
  orgId: string,
  _legacyBuffOverride?: BuffLevel,
  seasonId?: string,
  specialId?: string,
): ResolvedCard {
  const org = orgById.get(orgId);
  if (!org) throw new Error(`Unknown org "${orgId}"`);
  // Old callers / saved offers may still pass an era buff; identity owns it now.
  const buffLevel = org.buffLevel;
  // v2.4 (#380): a Legacy Org card. Its buff value comes from the special
  // (legacyOrgBuffValue); the card keeps the org's identity otherwise.
  const special = specialId ? specialCardById.get(specialId) : undefined;
  return {
    kind: "org",
    refId: orgId,
    name: org.name,
    region: org.region,
    orgId: org.id,
    orgName: org.name,
    seasonId,
    baseRarity: orgRarityOf(buffLevel),
    special: special?.kind === "org" ? special : undefined,
    buffType: org.buffType,
    buffLevel,
  };
}

/** v2.4 (#380): the buff a drafted org gives, Legacy Org cards included. */
export function orgBuffValueOf(orgId: string | undefined, specialId?: string): number {
  if (!orgId) return 0;
  const special = specialId ? specialCardById.get(specialId) : undefined;
  if (special?.kind === "org" && special.playerId === orgId) return SPECIALS.legacyOrg.buffValue;
  return BUFF_LEVEL_VALUE[orgById.get(orgId)?.buffLevel ?? "~"];
}

/** Lineup provenance keeps the era art, never a different organization buff. */
export function orgBuffForLineup(orgId: string, _lineupId?: string): BuffLevel {
  void _lineupId; // Compatibility with old provenance-aware callers.
  return orgById.get(orgId)?.buffLevel ?? "~";
}

export function resolveOfferCard(card: DraftOfferCard, offerLineupId?: string): ResolvedCard {
  switch (card.kind) {
    case "player":
      return resolvePlayerCard(card.refId, card.specialId);
    case "coach":
      return resolveCoach(card.refId, card.specialId);
    case "sub":
      return resolveSub(card.refId, card.specialId);
    case "org":
      return resolveOrg(
        card.refId,
        orgBuffForLineup(card.refId, offerLineupId),
        offerLineupId ? lineupById.get(offerLineupId)?.seasonId : undefined,
        card.specialId,
      );
  }
}

export function resolvePick(pick: RosterPick): ResolvedCard {
  switch (pick.kind) {
    case "player":
      return resolvePlayerCard(pick.refId, pick.specialId);
    case "coach":
      return resolveCoach(pick.refId, pick.specialId);
    case "sub":
      return resolveSub(pick.refId, pick.specialId);
    case "org":
      return resolveOrg(
        pick.refId,
        orgBuffForLineup(pick.refId, pick.fromLineupId),
        lineupById.get(pick.fromLineupId)?.seasonId,
        pick.specialId,
      );
  }
}

/** Display resolution for a special card (player- or coach-based). */
export function resolveSpecial(sp: SpecialCard): ResolvedCard {
  if (sp.kind === "coach") return resolveCoach(sp.baseCardId, sp.id);
  if (sp.kind === "org") return resolveOrg(sp.baseCardId, undefined, undefined, sp.id);
  // A national team's sub card is its own base (v2.0 national cards).
  if (subById.has(sp.baseCardId)) return resolveSub(sp.baseCardId, sp.id);
  return resolvePlayerCard(sp.baseCardId, sp.id);
}

/** Lineup header info for the draft screen. */
export function lineupHeader(lineupId: string) {
  const lineup = lineupById.get(lineupId);
  if (!lineup) throw new Error(`Unknown lineup "${lineupId}"`);
  const org = orgById.get(lineup.orgId);
  const season = seasonById.get(lineup.seasonId);
  return {
    name: lineup.name,
    orgName: org?.name ?? lineup.name,
    seasonLabel: season?.label ?? lineup.seasonId,
    seasonShort: season?.shortLabel ?? "",
    year: season?.year ?? "",
    region: lineup.region,
  };
}
