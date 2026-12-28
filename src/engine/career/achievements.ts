/**
 * Road to Worlds — career achievement evaluation (v2.0, R32). Pure: reads a
 * save plus the cross-save memory the career store keeps (unlock dates, the
 * difficulties Worlds was won on) and returns the ids that just unlocked.
 * Flows leave MARKERS on `save.flags` for one-shot facts (sponsor signed,
 * bank cleared, qualifier advanced, the Worlds-win roster context) so this
 * never parses news.
 */

import { CAREER_ACHIEVEMENTS, careerAchievementById, type CareerAchievementDef } from "@/data/career/achievements";
import type { CareerDifficulty, CareerSave } from "./types";
import { ONLINE_FEATS } from "@/config/onlineGarage";
import { teamMark } from "../onlineGarage";
import { establishedOf } from "./established";

export interface CareerAchievementMemory {
  /** id → unlocked-at (ms epoch). Permanent, across saves. */
  unlocked: Record<string, number>;
  /** Difficulties a Worlds title was won on (across saves). */
  worldsWonOn: Partial<Record<CareerDifficulty, true>>;
}

export const EMPTY_ACHIEVEMENT_MEMORY: CareerAchievementMemory = { unlocked: {}, worldsWonOn: {} };

/** Flag keys the flows set (kept here so engine + flows agree on the spelling). */
export const ACH_FLAGS = {
  sponsorSigned: "achSponsorSigned",
  bankCleared: "achBankCleared",
  qualifierAdvanced: "achQualifierAdvanced",
  /** Max fielded starter overall at the Worlds win (number, stored as flag value). */
  worldsMaxStarterOvr: "achWorldsMaxStarterOvr",
  /** rc.4: biggest overall gap (field average − user team) over the regional /
   *  Major / Worlds titles won (number; the underdog achievement reads it). */
  underdogGap: "achUnderdogGap",
  /** Worlds won with the founding roster only. */
  worldsHomegrown: "achWorldsHomegrown",
  /** rc.51 (cosmetics only): a Major berth was confirmed (the field announcement). */
  majorBerth: "cosMajorBerth",
  /** rc.51: Worlds won by the three starters of the season's first split, unchanged. */
  dayOne: "cosDayOne",
  /** rc.51: every main regional of the season AND Worlds won. */
  regionalDynasty: "cosRegionalDynasty",
} as const;

const ALL_DIFFICULTIES: CareerDifficulty[] = ["easy", "normal", "hard"];

/**
 * rc.6 (R171): the permanent career achievements belong to the founded road.
 * An established org (a takeover, an accepted job) earns none of them, its
 * cosmetic marks nor a Worlds-won-on difficulty. A manager who founds a club
 * after a dismissal earns them there, counted from the moment he founded it
 * (`save.achievementBase`): stats and seasons are deltas from that baseline,
 * and the one-shot markers were cleared at the move. Nothing is retroactive.
 */
export function achievementsOpenFor(save: CareerSave): boolean {
  return !establishedOf(save);
}

type CountedStat = "titlesRegional" | "titlesMajor" | "titlesWorlds" | "majorsQualified" | "worldsQualified";

function statSince(save: CareerSave, stat: CountedStat): number {
  return (save.stats[stat] ?? 0) - (save.achievementBase?.stats[stat] ?? 0);
}

function seasonsSince(save: CareerSave): number {
  return save.clock.seasonIndex - (save.achievementBase?.seasonIndex ?? 0);
}

function satisfied(def: CareerAchievementDef, save: CareerSave, memory: CareerAchievementMemory): boolean {
  const c = def.condition;
  const flags = save.flags as Record<string, unknown>;
  switch (c.kind) {
    case "flag":
      return Boolean(flags[c.flag]);
    case "stat":
      return statSince(save, c.stat) >= c.min;
    case "reputation":
      return save.reputation >= c.min;
    case "seasonIndex":
      return seasonsSince(save) >= c.min;
    case "titleUnderdog": {
      const v = flags[ACH_FLAGS.underdogGap];
      return typeof v === "number" && v >= c.margin;
    }
    case "worldsHomegrown":
      return Boolean(flags[ACH_FLAGS.worldsHomegrown]);
    case "allDifficulties":
      return ALL_DIFFICULTIES.every((d) => memory.worldsWonOn[d] === true);
  }
}

/**
 * rc.36 (UX-05, DESIGN-DECISIONS #155): ONE record of what is unlocked. The
 * profile's career marks (cloud-synced, union-merged, untouched by a Season
 * reset) count as unlocked here too: a mark another device — or an older
 * store — already holds joins this memory silently, dated `at` (no toast, no
 * XP), so it is never granted twice. Unknown ids are ignored.
 */
export function withProfileMarks(
  memory: CareerAchievementMemory,
  marks: readonly string[],
  at: number,
): CareerAchievementMemory {
  const missing = marks.filter((id) => careerAchievementById.has(id) && !memory.unlocked[id]);
  if (missing.length === 0) return memory;
  const unlocked = { ...memory.unlocked };
  for (const id of missing) unlocked[id] = at;
  return { ...memory, unlocked };
}

/** The memory's unlocked ids the profile's marks lack (catalog order) — mirrored back, silently. */
export function marksMissingFrom(memory: CareerAchievementMemory, marks: readonly string[]): string[] {
  const have = new Set(marks);
  return CAREER_ACHIEVEMENTS.filter((d) => memory.unlocked[d.id] && !have.has(d.id)).map((d) => d.id);
}

/** Ids newly satisfied by this save that the memory has not unlocked yet (catalog order). */
export function evaluateCareerAchievements(save: CareerSave, memory: CareerAchievementMemory): string[] {
  if (!achievementsOpenFor(save)) return [];
  const out: string[] = [];
  for (const def of CAREER_ACHIEVEMENTS) {
    if (memory.unlocked[def.id]) continue;
    if (satisfied(def, save, memory)) out.push(def.id);
  }
  return out;
}

/** The difficulties a Worlds title has been won on, folding this save's end state in. */
export function worldsWonOnAfter(
  save: CareerSave,
  memory: CareerAchievementMemory,
): CareerAchievementMemory["worldsWonOn"] {
  if (achievementsOpenFor(save) && statSince(save, "titlesWorlds") > 0) return { ...memory.worldsWonOn, [save.difficulty]: true };
  return memory.worldsWonOn;
}

/** Cosmetic-only facts: do not replay old achievements, their XP or toasts. */
export function careerCosmeticMarks(save: CareerSave): string[] {
  if (!achievementsOpenFor(save)) return [];
  const flags = save.flags as Record<string, unknown>;
  const marks: string[] = [];
  if (seasonsSince(save) >= 3) marks.push("car-four-seasons");
  // rc.51 (Passport Stamped): the berth counts the day the field is announced; a
  // save from before rc.51 that already played a Major has it too.
  if (flags[ACH_FLAGS.majorBerth] || statSince(save, "majorsQualified") >= 1) marks.push("car-major-berth");
  if (flags[ACH_FLAGS.dayOne]) marks.push("car-day-one");
  if (flags[ACH_FLAGS.regionalDynasty]) marks.push("car-regional-dynasty");
  return [...marks, ...worldsTeamMarks(save)];
}

/** Worlds won with a real team: its decal is the account's (engine/onlineGarage). The team is the one he ran that season. */
function worldsTeamMarks(save: CareerSave): string[] {
  const spells = save.manager?.spells ?? [];
  return (save.honors ?? []).flatMap((h) => {
    if (h.tier !== "worlds" || h.orgRef !== "user") return [];
    const spell = spells.find((x) => x.orgName === h.orgName && x.fromSeason <= h.seasonIndex && (x.toSeason ?? Infinity) >= h.seasonIndex);
    const org = spell ? spell.ref : h.seasonIndex === save.clock.seasonIndex || h.orgName === save.identity.orgName ? save.identity.realOrgRef : undefined;
    return org && ONLINE_FEATS.has(`decal:org:${org}`) ? [teamMark(org)] : [];
  });
}

/**
 * rc.6 (R171): the founded spell's achievement baseline, set when a manager
 * founds a club after a dismissal: the stats and the season it starts from,
 * the one-shot markers cleared. Mutates.
 */
export function startAchievementBaseline(save: CareerSave, seasonIndex: number): void {
  save.achievementBase = { stats: { ...save.stats }, seasonIndex };
  const flags = save.flags as Record<string, unknown>;
  for (const key of Object.values(ACH_FLAGS)) delete flags[key];
}

/** rc.51 (Day One): are the fielded players exactly the registered starters? */
export function sameStarters(fielded: readonly string[], registered: readonly string[]): boolean {
  return fielded.length === registered.length && fielded.every((id) => registered.includes(id));
}
