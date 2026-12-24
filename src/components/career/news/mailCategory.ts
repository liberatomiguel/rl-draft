/**
 * rc4 F3 (R392, DESIGN-DECISIONS #341): the inbox's categories. Miguel
 * (07/12): "no email vários emails estão vindo com o mesmo ícone e cor, um
 * atrás do outro, quase não tem variedade."
 *
 * rc.9's inbox drew a mail by its `MailKind`, six kinds, and most mail was
 * "club" (the locker room's moods and talks, the league's notices, the coach,
 * the media days, the club era's whole season), so a week's inbox was a column
 * of the same cyan shield. A mail's CATEGORY is read from what it is (its
 * title key, then its sender, then its kind): derived at render, so every
 * saved inbox reads with the new marks and the save keeps its shape.
 *
 * One map, `MAIL_CATEGORY_STYLE`, gives each category its own icon and tone;
 * `mailCategory.test.ts` checks that no two share both. A decision's mail takes
 * its subject's category (a talk is the locker room's, a bid a transfer's) and
 * carries the orange "Reply needed" tag while it waits.
 */

import type { MailItem, MailKind } from "@/engine/career/types";

export type MailCategory =
  | "transfer"
  | "contract"
  | "sponsor"
  | "finance"
  | "unlock"
  | "board"
  | "player"
  | "media"
  | "staff"
  | "event"
  | "league"
  | "club";

export const MAIL_CATEGORIES: readonly MailCategory[] = [
  "player",
  "event",
  "league",
  "transfer",
  "contract",
  "sponsor",
  "media",
  "finance",
  "board",
  "staff",
  "unlock",
  "club",
];

export type MailIconId = "arrows" | "document" | "tag" | "wallet" | "unlock" | "columns" | "person" | "megaphone" | "clipboard" | "trophy" | "flag" | "shield";

/** The one map: each category's line icon and its tone (a text colour class), full colours that stand on the board without a tile behind them. */
export const MAIL_CATEGORY_STYLE: Record<MailCategory, { icon: MailIconId; tone: string }> = {
  player: { icon: "person", tone: "text-[#1fc8ff]" },
  event: { icon: "trophy", tone: "text-[#ff7a1a]" },
  league: { icon: "flag", tone: "text-[#ff4d5e]" },
  transfer: { icon: "arrows", tone: "text-[#4b7dff]" },
  contract: { icon: "document", tone: "text-[#12d6b4]" },
  sponsor: { icon: "tag", tone: "text-[#ffc400]" },
  media: { icon: "megaphone", tone: "text-[#ff4fb0]" },
  finance: { icon: "wallet", tone: "text-[#25d366]" },
  board: { icon: "columns", tone: "text-[#a05cff]" },
  staff: { icon: "clipboard", tone: "text-[#a6e61d]" },
  unlock: { icon: "unlock", tone: "text-ink" },
  club: { icon: "shield", tone: "text-sub" },
};

/** Title keys whose category is not their kind's (most are "club" mail). */
const BY_KEY: Record<string, MailCategory> = {
  // The competitions: results, qualification, the club era's events.
  qualifiedRegional: "event",
  missedRegional: "event",
  qualifiedMajor: "event",
  missedMajor: "event",
  qualifiedWorlds: "event",
  missedWorlds: "event",
  resultUser: "event",
  resultUserQualified: "event",
  resultUserEliminated: "event",
  regionalSkipped: "event",
  eventMissedNoReserve: "event",
  seasonChampion: "event",
  clubInvited: "event",
  clubNotInvited: "event",
  clubGatePassed: "event",
  clubGateFailed: "event",
  clubFinaleQualified: "event",
  clubFinaleMissed: "event",
  clubSeriesInvite: "event",
  clubCupDraw: "event",
  clubCupUpset: "event",
  clubCupWon: "event",
  clubSeriesStopWon: "event",
  clubSeriesFinals: "event",
  clubSeriesSeeded: "event",
  clubSeriesFinalsField: "event",
  // The league's own business: seats, tables, the club points, the season's announcements.
  clubLeagueSeat: "league",
  clubChallengerSeat: "league",
  clubNoSeat: "league",
  clubTableFinal: "league",
  clubPromoted: "league",
  clubLeaderboard: "league",
  clubRecap2026: "league",
  clubAnnounce: "league",
  windowOpen: "league",
  windowClose: "league",
  windowClosing: "league",
  // The squad: who is out, who is missing.
  unavailable: "player",
  noReserve: "player",
  standIn: "player",
  stability: "player",
  playerLeft: "player",
  // The coach and the staff.
  coachRetireAnnounce: "staff",
  coachRetired: "staff",
  coachHired: "staff",
  retiredToCoach: "staff",
  retiredLeaves: "player",
  retirementAnnounce: "player",
  // The org's standing.
  repUp: "unlock",
  starUp: "unlock",
  repDown: "club",
  sponsorInherited: "sponsor",
  windowReport: "transfer",
};

/** Key prefixes, read after the exact keys. */
const BY_PREFIX: [string, MailCategory][] = [
  ["locker", "player"],
  ["media", "media"],
  ["feed", "media"],
  ["fan", "media"],
  ["board", "board"],
  ["owner", "board"],
  ["orgTier", "board"],
  ["coach", "staff"],
  ["training", "staff"],
  ["sponsor", "sponsor"],
  ["founding", "sponsor"],
  ["objective", "sponsor"],
  ["loan", "finance"],
  ["bank", "finance"],
  ["cash", "finance"],
  ["debt", "finance"],
  ["credit", "finance"],
  ["emergencyLoan", "finance"],
  ["emergencyTopUp", "finance"],
  ["backer", "finance"],
  ["restructured", "finance"],
  ["insolvency", "finance"],
  ["trade", "transfer"],
  ["listing", "transfer"],
  ["transfer", "transfer"],
  ["window", "transfer"],
  ["contract", "contract"],
  ["club", "league"],
];

/** The decision mail's own key (`decision_<kind>`, store/decisionInbox) and its subject's category. */
const DECISION_KIND_CATEGORY: Record<string, MailCategory> = {
  insert: "club",
  invite: "event",
  training: "staff",
  post: "media",
  squadShort: "player",
  contractReview: "contract",
  talk: "player",
  media: "media",
  bid: "transfer",
  sponsor: "sponsor",
  board: "board",
};

/** rc4 F3 (R389): each weekly insert under the subject it is about. */
export const INSERT_CATEGORY: Record<string, MailCategory> = {
  "ins-5050-showmatch": "event",
  "ins-duds-showmatch": "event",
  "ins-showmatch": "event",
  "ins-charity-cup": "event",
  "ins-pc-dies": "finance",
  "ins-fan-meetup": "media",
  "ins-media-day": "media",
  "ins-sponsor-content": "sponsor",
  "ins-sponsor-jersey": "sponsor",
  "ins-rest-request": "player",
  "ins-lan-bootcamp": "staff",
  "ins-coach-clinic": "staff",
};

const BY_SENDER: Record<string, MailCategory> = {
  bank: "finance",
  accountant: "finance",
  backer: "finance",
  board: "board",
  owner: "board",
  league: "league",
  sponsor: "sponsor",
};

const BY_KIND: Record<MailKind, MailCategory> = {
  offer: "transfer",
  sponsor: "sponsor",
  contract: "contract",
  finance: "finance",
  unlock: "unlock",
  club: "club",
};

/** The category of a decision of this kind (an insert by its id). */
export function decisionCategoryOf(kind: string, insertId?: string): MailCategory {
  if (kind === "insert" && insertId) return INSERT_CATEGORY[insertId] ?? "club";
  return DECISION_KIND_CATEGORY[kind] ?? "club";
}

/** What a mail is about: its key, then its sender, then its kind. */
export function mailCategoryOf(item: Pick<MailItem, "titleKey" | "kind" | "fromKey" | "params">): MailCategory {
  const key = item.titleKey;
  if (key.startsWith("decision_")) return decisionCategoryOf(key.slice("decision_".length), String(item.params?.insert ?? ""));
  if (key === "unlock") return "unlock";
  const exact = BY_KEY[key];
  if (exact) return exact;
  for (const [prefix, cat] of BY_PREFIX) if (key.startsWith(prefix)) return cat;
  if (item.kind !== "club") return BY_KIND[item.kind];
  return BY_SENDER[item.fromKey] ?? BY_KIND[item.kind];
}
