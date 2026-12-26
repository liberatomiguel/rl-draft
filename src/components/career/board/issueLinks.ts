import type { OrgIssueKind } from "@/engine/career/boardTypes";

/** The screen where a problem of the org is fixed. */
export const ISSUE_HREF: Record<OrgIssueKind, string> = {
  dealsEnding: "/career/squad?part=contracts",
  dealsSoon: "/career/squad?part=contracts",
  costlyBench: "/career/squad",
  prospectBenched: "/career/squad",
  wageBill: "/career/finances",
  wageRoom: "/career/finances",
  shortCash: "/career/finances",
  sponsorEnding: "/career/finances?part=sponsors",
  noSponsor: "/career/finances?part=sponsors",
  weakLink: "/career/market",
  agingCore: "/career/market",
  noReserve: "/career/market",
  lowChemistry: "/career/training",
  noCoach: "/career/training",
};
