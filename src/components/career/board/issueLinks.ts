import type { OrgIssueKind } from "@/engine/career/boardTypes";

/** The screen where a problem of the org is fixed. */
export const ISSUE_HREF: Record<OrgIssueKind, string> = {
  dealsEnding: "/career/squad",
  dealsSoon: "/career/squad",
  costlyBench: "/career/squad",
  prospectBenched: "/career/squad",
  wageBill: "/career/finances",
  wageRoom: "/career/finances",
  shortCash: "/career/finances",
  sponsorEnding: "/career/finances",
  noSponsor: "/career/finances",
  weakLink: "/career/market",
  agingCore: "/career/market",
  noReserve: "/career/market",
  lowChemistry: "/career/training",
  noCoach: "/career/training",
};
