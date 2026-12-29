/**
 * v2.2 Pro (PRO-SPEC §8, R150): scene nicknames earned by milestones the save
 * can verify. About a dozen, none that could read as an insult, at most one
 * active. The ids are the contract: the copy (proCard.nicknames) names them in
 * EN and PT, the card carries the id and the page translates it.
 */

import { CAREER_PRO_NICKNAMES as N, CAREER_PRO_NICKNAME_LEAN as NICK } from "@/config/balance";
import { clamp } from "@/lib/util";
import type { Stats } from "../../types";
import { proOverall } from "./attrs";

export type NicknameId = (typeof N)[number]["id"];
export type NicknameFact = (typeof N)[number]["fact"];

/** The career totals the spine keeps (every one a count it can prove from results and box scores). */
export type NicknameFacts = Partial<Record<NicknameFact, number>>;

export const NICKNAME_IDS: readonly NicknameId[] = N.map((n) => n.id);

/** How far past its mark a nickname is, leaning to what he is best at (the attribute it speaks of against his overall). */
function claimOf(n: (typeof N)[number], facts: NicknameFacts, attrs?: Stats): number {
  const ratio = (facts[n.fact] ?? 0) / n.min;
  if (!attrs || !("attr" in n)) return ratio;
  return ratio * (1 + clamp((attrs[n.attr] - proOverall(attrs)) * NICK.attrLean, -NICK.attrLeanMax, NICK.attrLeanMax));
}

/** Every nickname the facts earn: the rarer tier first, then the strongest claim. */
export function earnedNicknames(facts: NicknameFacts, attrs?: Stats): NicknameId[] {
  return N.filter((n) => (facts[n.fact] ?? 0) >= n.min)
    .map((n) => ({ n, claim: claimOf(n, facts, attrs) }))
    .sort((a, b) => a.n.tier - b.n.tier || b.claim - a.claim || NICKNAME_IDS.indexOf(a.n.id) - NICKNAME_IDS.indexOf(b.n.id))
    .map((x) => x.n.id);
}

const tierOf = (id: NicknameId): number => N.find((n) => n.id === id)!.tier;

/**
 * The one active nickname. A nickname already worn stays while it is still
 * earned unless one of a rarer tier has been earned since; with none earned,
 * null (a nickname is never taken once the facts hold).
 */
export function activeNickname(facts: NicknameFacts, current?: string | null, attrs?: Stats): NicknameId | null {
  const earned = earnedNicknames(facts, attrs);
  if (earned.length === 0) return null;
  const worn = earned.find((id) => id === current);
  return worn && tierOf(earned[0]) >= tierOf(worn) ? worn : earned[0];
}

/** What a nickname still asks for (the card's and the profile's hint). */
export function nicknameProgress(id: NicknameId, facts: NicknameFacts): { have: number; need: number } {
  const n = N.find((x) => x.id === id)!;
  return { have: facts[n.fact] ?? 0, need: n.min };
}
