import type { CareerSave } from "@/engine/career/types";

/**
 * R462: a career starts with its first season's plan settled. This is the same
 * career as a save made before that: the plan or the mandate shown and not yet
 * answered, its budget unpaid.
 */
export function withPlanPending(settled: CareerSave): CareerSave {
  const save = structuredClone(settled);
  const season = save.board?.season;
  const pkg = season?.offers.find((o) => o.id === season.choice);
  if (!season || !pkg) return save;
  season.choice = null;
  if (season.mandate) season.mandate.acknowledged = false;
  save.finances.balance -= pkg.grant;
  save.finances.ledger = save.finances.ledger.filter((l) => l.kind !== "boardGrant");
  save.sponsorOffers = null;
  return save;
}
