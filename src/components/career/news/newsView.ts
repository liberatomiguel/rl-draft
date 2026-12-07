/**
 * rc.36 (ROADMAP UX-03, R87): what a news item shows besides its words — the
 * crests (the user's org, the orgs it names, a beat's orgs), its region, and
 * the action it leads to (the screen where its consequence is handled).
 * Presentation only: it reads the item's params and the save, never changes
 * either.
 */

import { rocketStreetSigns } from "@/engine/career/rocketStreet";
import type { CareerSave, MailItem, NewsItem } from "@/engine/career/types";
import type { Region } from "@/engine/types";

/** News about the user's own org (its crest leads the row). */
const USER_KEYS = new Set([
  "resultUser",
  "clubMatchdayWon",
  "clubMatchdayLost",
  "qualifiedRegional",
  "missedRegional",
  "qualifiedMajor",
  "missedMajor",
  "qualifiedWorlds",
  "missedWorlds",
  "userSigned",
  "userSold",
  "userTraded",
  "userReleased",
  "stability",
  "regionalSkipped",
  "eventMissedNoReserve",
  "scrimWin",
  "scrimLoss",
  "scrimSkipped",
  "bootcampRun",
  "coachHired",
]);

const MINE_TYPES = new Set(["org", "training", "rep"]);

export type NewsAction = "market" | "standings" | "squad" | "finances" | "training" | "club" | "calendar";

const ACTION_HREF: Record<NewsAction, string> = {
  market: "/career/market",
  standings: "/career/standings",
  squad: "/career/squad",
  finances: "/career/finances",
  training: "/career/training",
  club: "/career/club",
  calendar: "/career/calendar",
};

const ACTION_BY_KEY: Record<string, NewsAction> = {
  transfer: "market",
  transferFee: "market",
  transferFa: "market",
  userSigned: "squad",
  userSold: "market",
  userTraded: "market",
  listingNoBuyer: "market",
  listingTooDear: "market",
  listingOffer: "market",
  listingCounter: "market",
  listingLapsed: "market",
  tradeLapsed: "market",
  tradeRefusedFit: "market",
  tradeRefusedValue: "market",
  tradeAgreed: "market",
  tradeCountered: "market",
  // rc4 F4: the opening window's real moves and the fee offers' answers.
  openingMove: "market",
  openingMoves: "market",
  feeOfferAgreed: "market",
  feeOfferCountered: "market",
  feeOfferRefused: "market",
  feeOfferLapsed: "market",
  feeOfferGone: "market",
  userReleased: "market",
  windowOpen: "market",
  windowReport: "market",
  incomingBid: "market",
  rookieClass: "market",
  // R133: the regional partner desk's stories.
  rsCupPreview: "calendar",
  rsCupRecap: "calendar",
  rsRegionalRecap: "standings",
  rsBerths: "standings",
  rsWindowWrap: "market",
  retired: "market",
  retiredToCoach: "market",
  resultUser: "standings",
  result: "standings",
  seasonChampion: "standings",
  qualifiedRegional: "calendar",
  missedRegional: "standings",
  qualifiedMajor: "calendar",
  missedMajor: "standings",
  qualifiedWorlds: "calendar",
  missedWorlds: "standings",
  stability: "standings",
  regionalSkipped: "squad",
  eventMissedNoReserve: "squad",
  contractReminder: "squad",
  contractExpiring: "squad",
  playerLeft: "squad",
  retiredLeaves: "squad",
  retirementAnnounce: "squad",
  decline: "squad",
  unavailable: "squad",
  cashWarning: "finances",
  cashNotice: "finances",
  bankLoan: "finances",
  bankCleared: "finances",
  debtCleared: "finances",
  loanCollected: "finances",
  loanDeadline: "finances",
  loanSlipped: "finances",
  loanTakenOver: "finances",
  insolvency: "finances",
  sponsorSigned: "finances",
  sponsorEnded: "finances",
  sponsorGoalHit: "finances",
  sponsorGoalMissed: "finances",
  sponsorGoalSet: "finances",
  sponsorLapsed: "finances",
  sponsorOffers: "finances",
  objectiveHit: "finances",
  objectiveMissed: "finances",
  foundingPartner: "finances",
  foundingPartnerEnds: "finances",
  foundingHandover: "finances",
  gearBought: "finances",
  scrimWin: "training",
  scrimLoss: "training",
  scrimSkipped: "training",
  bootcampRun: "training",
  coachHired: "training",
  unlock: "club",
  insertResolved: "club",
  repUp: "club",
  repDown: "club",
};

/** The crest refs an item shows (OrgMark refs — "user" for the player's org), at most two. */
export function newsCrestsOf(item: NewsItem, save: CareerSave, beatOrgRefs?: readonly string[]): string[] {
  if (beatOrgRefs && beatOrgRefs.length > 0) return beatOrgRefs.slice(0, 2);
  if (USER_KEYS.has(item.titleKey) || MINE_TYPES.has(item.type)) return ["user"];
  const byName = (name: unknown): string | null => {
    if (typeof name !== "string" || !name) return null;
    if (name === save.identity.orgName) return "user";
    return Object.values(save.world.orgs).find((o) => o.name === name)?.ref ?? null;
  };
  const p = item.params ?? {};
  const refs = [byName(p.to) ?? byName(p.org), byName(p.from)].filter((r): r is string => Boolean(r));
  return [...new Set(refs)].slice(0, 2);
}

/** The region an item is about, when it names one (an org's arrival, a rookie class). */
export function newsRegionOf(item: NewsItem): Region | null {
  const r = item.params?.region;
  return typeof r === "string" && ["NA", "EU", "SAM", "MENA", "OCE", "APAC", "SSA"].includes(r) ? (r as Region) : null;
}

/** The screen an item's consequence is handled on, if any. */
export function newsActionOf(item: NewsItem): { action: NewsAction; href: string } | null {
  const byType: Partial<Record<NewsItem["type"], NewsAction>> = { transfer: "market", rep: "club", training: "training" };
  const action = ACTION_BY_KEY[item.titleKey] ?? byType[item.type] ?? null;
  return action ? { action, href: ACTION_HREF[action] } : null;
}

/**
 * The feed's lead story: the most important headline of the last
 * `maxAgeDays` days (the newest on a tie), at `minPriority` or above.
 */
export function leadStoryOf(save: CareerSave, minPriority: number, maxAgeDays: number): NewsItem | null {
  let lead: NewsItem | null = null;
  for (const n of save.news) {
    if (n.seasonIndex !== save.clock.seasonIndex) break;
    const age = typeof n.day === "number" ? save.clock.day - n.day : Infinity;
    if (age > maxAgeDays) break;
    if (n.priority >= minPriority && (!lead || n.priority > lead.priority)) lead = n;
  }
  return lead;
}

/**
 * Curated regional coverage: never infer sponsorship from a club's SAM region.
 * R133: the rule lives in the engine (the desk's own stories, the curated beat,
 * the region's rookie class and departing organisations).
 */
export function rocketStreetNews(item: NewsItem): boolean {
  return rocketStreetSigns(item);
}

/** rc9 CLUB-NEWS: the mail that waits for an answer (an offer to accept or refuse, a deal to pick). The store keeps no "answered" flag, so this marks the kind, not the state. */
const REPLY_KEYS = new Set([
  "incomingBid",
  "listingOffer",
  "listingCounter",
  "tradeAgreed",
  "tradeCountered",
  "blockbusterBid",
  "emergencyBid",
  "sponsorOffers",
  "sponsorDecision",
  "creditOffer",
  "mediaOffer",
  "boardPackage",
]);

/**
 * rc4 F3 (R388): the STATE, not the kind. A mail stamped with a decision
 * (store/decisionInbox) waits while that decision is in the queue; an answered
 * or lapsed one no longer asks. rc.9's per-key tag (`REPLY_KEYS`, still the
 * list of mail that CAN carry a choice) stayed on every bid ever received.
 */
export function mailNeedsReply(item: MailItem, waitingIds: ReadonlySet<string>): boolean {
  const decision = item.params?.decision;
  return decision !== undefined && waitingIds.has(String(decision));
}

/** rc4 F3: a mail of a kind that can carry a choice (the decision inventory's mail column). */
export function mailCanCarryReply(item: MailItem): boolean {
  return REPLY_KEYS.has(item.titleKey) || (item.bodyKey !== undefined && REPLY_KEYS.has(item.bodyKey));
}
