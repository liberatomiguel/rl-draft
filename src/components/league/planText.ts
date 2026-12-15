import type { useCopy } from "@/content/copy";
import type { LeaguePlan } from "@/engine/league/leagueRules";

type LeagueCopy = ReturnType<typeof useCopy>["LEAGUE_UI"];

/** What a league of this many teams plays, in one line (the format follows the teams). */
export function planText(L: LeagueCopy, plan: LeaguePlan): string {
  if (plan.teams < 2) return L.formatNeedTwo;
  if (!plan.groups.length) return L.formatFinalOnly(L.bo(plan.finalBestOf));
  if (plan.groups.length === 1) return L.formatOneGroup(L.bo(plan.groupBestOf), L.bo(plan.finalBestOf));
  return L.formatTwoGroups(L.bo(plan.groupBestOf), L.bo(plan.playoffBestOf), L.bo(plan.finalBestOf));
}
