/**
 * Road to Worlds — sponsor deals (rc.34, ECO-04 and ECO-05's cap;
 * docs/SPONSOR-CONTRACT.md, Gate 3a approved 30/10: decisions 1–5 A, 6-B, 7-A).
 *
 * The sponsor half of the economy (economy.ts owns every other money
 * formula; this module prices the deals with its `quantize` and its money
 * index). Pure and deterministic: brand picks come from `derivedFloat`, the
 * team's level and the results are handed in by the flow.
 *
 *  - The deal (S1): three profiles pay weekly pay, a fixed part (on
 *    signing, or — Bold — the day its first goal is reached) and a bonus
 *    per goal; one split, one season or two seasons. The weekly pay is the
 *    profile's share of the tier's value a Monday (Steady ≥ Balanced ≥ Bold
 *    in every decision, rc.34 review); the fixed part and the bonuses are
 *    sized so the deal's expected value at its goals' chance equals the
 *    tier's value for the Mondays it pays (s1).
 *  - Goals (S2): one per split, built from the team's level (its seed
 *    rating ranked in its region) and the split's events, all still ahead
 *    when the goal is set; a word (Likely / Even / Stretch) from the
 *    engine's chance model (CAREER_SPONSOR.goalModel, calibrated on the
 *    harness). Never below `wordMin.stretch`.
 *  - Fines (S3): Balanced and Bold only, never on Easy; the profile's share
 *    × the goal's bonus × the shortfall, capped, in Monday instalments.
 *  - Other income (S7, ECO-05): the per-split count and the season share.
 */

import { sponsorLadderLevelFor } from "@/engine/career/ladder";
import {
  CAREER_CALENDAR,
  CAREER_ECONOMY,
  CAREER_PAYROLL,
  CAREER_SLOTS,
  CAREER_CLUB,
  CAREER_SALARY,
  CAREER_SPONSOR,
  FEATURES,
} from "@/config/balance";
import { SPONSOR_BRANDS } from "@/data/career/sponsors";
import type { Placement, Region } from "../types";
import { clubLeagueRoundsFor, clubLeagueWeekOf, firstDayOfWeek, seasonModelFor, splitBoundaryWeeks, splitOfWeek, weekOfDay } from "./calendar";
import { lateSponsorMultFor, moneyIndex, periodOfWeek, quantize, quantizeWeekly, repPremiumFor, starCurveFactor } from "./economy";
import { derivedFloat, streams } from "./seeds";
import type {
  CareerDifficulty,
  CompactEventResult,
  IncomeTally,
  SponsorFineState,
  SponsorGoal,
  SponsorGoalWord,
  SponsorObjectiveKind,
  SponsorProfile,
  SponsorState,
  SponsorTerms,
} from "./types";

export const SPONSOR_PROFILES: readonly SponsorProfile[] = ["steady", "balanced", "bold"];

/** A day on the career clock. */
export interface CareerDay {
  seasonIndex: number;
  day: number;
}

const DAYS_PER_SEASON = CAREER_CALENDAR.weeksPerSeason * CAREER_CALENDAR.daysPerWeek;

/** Absolute day number (season 0 day 1 = 1) — for ordering and counting Mondays. */
export function absDayOf(d: CareerDay): number {
  return d.seasonIndex * DAYS_PER_SEASON + d.day;
}

/** Is `a` strictly after `b`? */
export function isAfter(a: CareerDay, b: CareerDay): boolean {
  return absDayOf(a) > absDayOf(b);
}

// ---------------------------------------------------------------------------
// Splits ("slots") and their dates
// ---------------------------------------------------------------------------

interface SplitWeeks {
  start: number;
  firstEvent: number;
  lastRegional: number;
  major: number;
  settle: number;
}

/**
 * The split weeks, from CAREER_CALENDAR (rc.34 review: not a copy of it):
 * its first week, its first and last regional weeks, its Major week and the
 * boundary Monday it settles on (calendar.splitBoundaryWeeks — W11, W21 and
 * the Worlds window's W31).
 */
const SPLIT_WEEKS: Record<1 | 2 | 3, SplitWeeks> = (() => {
  const C = CAREER_CALENDAR;
  const settle = splitBoundaryWeeks();
  const out = {} as Record<1 | 2 | 3, SplitWeeks>;
  for (const split of [1, 2, 3] as const) {
    const start = C.preseasonWeeks + (split - 1) * (C.splitWeeks + C.windowWeeks) + 1;
    out[split] = {
      start,
      firstEvent: start + C.regionalOffsets[0] - 1,
      lastRegional: start + C.regionalOffsets[C.regionalOffsets.length - 1] - 1,
      major: start + C.majorOffset - 1,
      settle: settle[split - 1],
    };
  }
  return out;
})();

/** A split as one number: seasonIndex × 3 + split − 1. */
export function slotOf(seasonIndex: number, split: 1 | 2 | 3): number {
  return seasonIndex * 3 + split - 1;
}

export function slotSeason(slot: number): number {
  return Math.floor(slot / 3);
}

export function slotSplit(slot: number): 1 | 2 | 3 {
  return ((slot % 3) + 1) as 1 | 2 | 3;
}

export function splitWeeksOf(slot: number) {
  return SPLIT_WEEKS[slotSplit(slot)];
}

/** The boundary Monday a split settles on (W11 / W21 / W31 of its season). */
export function settleDayOf(slot: number): CareerDay {
  return { seasonIndex: slotSeason(slot), day: firstDayOfWeek(splitWeeksOf(slot).settle) };
}

/** The Monday a split starts (W3 / W13 / W23) — when a running deal's goal for it is set. */
export function splitStartDayOf(slot: number): CareerDay {
  return { seasonIndex: slotSeason(slot), day: firstDayOfWeek(splitWeeksOf(slot).start) };
}

/**
 * The first split a decision made today covers: the first whose first event
 * week is still ahead (all of its events can be entered).
 */
export function firstSlotFrom(at: CareerDay): number {
  const week = weekOfDay(at.day);
  for (const split of [1, 2, 3] as const) {
    if (SPLIT_WEEKS[split].firstEvent > week) return slotOf(at.seasonIndex, split);
  }
  return slotOf(at.seasonIndex + 1, 1);
}

/**
 * A decision's deadline: the Sunday before its first split's first event
 * week, never past the season's last day (a decision made at the Worlds
 * window lapses with the season; the rollover offers again, in the new
 * season's money).
 */
export function decideByFor(at: CareerDay, firstSlot: number): CareerDay {
  const season = slotSeason(firstSlot);
  const sunday = (splitWeeksOf(firstSlot).firstEvent - 1) * CAREER_CALENDAR.daysPerWeek;
  if (season > at.seasonIndex) return { seasonIndex: at.seasonIndex, day: DAYS_PER_SEASON };
  return { seasonIndex: season, day: sunday };
}

/** Mondays strictly after `from`, up to and including `to` (0 when `to` is not after `from`). */
export function mondaysBetween(from: CareerDay, to: CareerDay): number {
  const a = absDayOf(from);
  const b = absDayOf(to);
  if (b <= a) return 0;
  return Math.floor((b - 1) / 7) - Math.floor((a - 1) / 7);
}

/** The Mondays a deal still pays from today (its weekly pay on each). */
export function mondaysLeftOf(terms: Pick<SponsorTerms, "endsOn">, today: CareerDay): number {
  return mondaysBetween(today, terms.endsOn);
}

/** The day a goal's last counting event ends: the split's third regional, the Major's field or its final. */
export function goalDeadlineOf(
  goal: Pick<SponsorGoal, "slot" | "kind"> & Pick<Partial<SponsorGoal>, "span" | "clubRegion" | "clubPyramid">,
): CareerDay {
  // v2.0 (C1): a contract goal's last counting event is in the deal's last split.
  const slot = goal.slot + Math.max(1, goal.span ?? 1) - 1;
  if (goal.clubRegion) return clubGoalDeadlineOf(goal.kind, goal.slot, slot, goal.clubRegion, Boolean(goal.clubPyramid));
  const w = splitWeeksOf(slot);
  const seasonIndex = slotSeason(slot);
  const sunday = (week: number) => week * CAREER_CALENDAR.daysPerWeek;
  switch (goal.kind) {
    case "regionalFinish":
    case "regionalReach":
      return { seasonIndex, day: sunday(w.lastRegional) };
    case "majorQualify":
      return { seasonIndex, day: firstDayOfWeek(w.major) };
    default:
      return { seasonIndex, day: sunday(w.major) };
  }
}

// ---------------------------------------------------------------------------
// Club era (stage B, B1.3): a contract goal on the club calendar. The deal's
// splits are the club economy's thirds (W4-9, W13-21, W23-30; W22, the
// boundary week, counts with the third). A regional try is one league
// matchday (a win is a "top 8"), a Major berth is London (split 1) or the
// Club Finale field (announced W26, split 3), a Major finish is London.
// ---------------------------------------------------------------------------

/** Club era: what the sponsor model knows of the user's club seasons. */
export interface SponsorClubCtx {
  /** The save's `clubEraFrom`. */
  from: number;
  region: Region;
  /** A partner: a league seat and a London berth held. */
  partner: boolean;
  /** rc.3: the save's `clubPyramidFrom` (the first season on the pyramid template). */
  pyramidFrom?: number;
}

/** rc.3: does season `s` of a club-aware deal play the pyramid? */
function clubPyramidSeason(club: Pick<SponsorClubCtx, "from" | "pyramidFrom">, s: number): boolean {
  return club.pyramidFrom !== undefined && s >= club.pyramidFrom && seasonModelFor(club.from, s) === "club";
}

/** The deal slot a club week belongs to (W22 counts with the third split; weeks before W4 with the first). */
function clubSlotOfWeek(seasonIndex: number, week: number): number {
  const split = splitOfWeek(week, "club") ?? (week >= CAREER_CLUB.calendar.winterWindow[0] && week < CAREER_CLUB.calendar.leagueOpenSwissWeek ? 2 : week < CAREER_CLUB.calendar.leagueOpenSwissWeek ? 1 : 3);
  return slotOf(seasonIndex, split);
}

/**
 * Club era: the user's league matchday weeks in a season. rc.3 (§2.5): on the
 * pyramid a regional try is also the Regional Cup's first tie (everyone) and
 * a Regional Series stop a non-partner can enter (outside W15–25).
 */
function clubMatchdayWeeks(region: Region, pyramid = false, partner = false): number[] {
  const out: number[] = [];
  for (let r = 1; r <= clubLeagueRoundsFor(region); r++) out.push(clubLeagueWeekOf(r, region, pyramid));
  if (!pyramid) return out;
  const P = CAREER_CLUB.pyramid;
  out.push((P.cup.roundWeeks[P.cup.fieldSize[region] ?? 16] ?? P.cup.roundWeeks[16])[0]);
  if (!partner) for (const w of P.series.stopWeeks) if (w < P.series.leagueBusy[0] || w > P.series.leagueBusy[1]) out.push(w);
  return out.sort((a, b) => a - b);
}

/** Club era (B1.3): a contract goal's last chance, from the first to the last slot of the deal. */
function clubGoalDeadlineOf(kind: SponsorGoal["kind"], firstSlot: number, lastSlot: number, region: Region, pyramid = false): CareerDay {
  const K = CAREER_CLUB.calendar;
  const sunday = (week: number) => week * CAREER_CALENDAR.daysPerWeek;
  const fallback = settleDayOf(lastSlot);
  let best: CareerDay | null = null;
  const consider = (seasonIndex: number, week: number, day: number) => {
    const slot = clubSlotOfWeek(seasonIndex, week);
    if (slot < firstSlot || slot > lastSlot) return;
    const d = { seasonIndex, day };
    if (!best || absDayOf(d) > absDayOf(best)) best = d;
  };
  for (let s = slotSeason(firstSlot); s <= slotSeason(lastSlot); s++) {
    if (kind === "regionalFinish" || kind === "regionalReach" || kind === "enterEvents") {
      for (const w of clubMatchdayWeeks(region, pyramid)) consider(s, w, sunday(w));
    } else if (kind === "majorQualify") {
      consider(s, K.londonWeek, firstDayOfWeek(K.londonWeek));
      consider(s, K.finaleFieldWeek, firstDayOfWeek(K.finaleFieldWeek));
    } else {
      consider(s, K.londonWeek, sunday(K.londonWeek));
    }
  }
  return best ?? fallback;
}

/** Club era (B1.3): the tries of a contract goal over its slots, on the club calendar where a season is a club one. */
function clubTriesOf(from: CareerDay, lastSlot: number, club: SponsorClubCtx): ContractTries {
  const K = CAREER_CLUB.calendar;
  let regionals = 0;
  let majors = 0;
  let finishes = 0;
  let sureMajors = 0;
  for (let s = from.seasonIndex; s <= slotSeason(lastSlot); s++) {
    const inRange = (week: number) => clubSlotOfWeek(s, week) <= lastSlot && endsAfter(s, week, from);
    if (seasonModelFor(club.from, s) !== "club") {
      // A classic season inside a club-aware deal (an old save's 2027): its regionals and Majors.
      for (let split = 1 as 1 | 2 | 3; split <= 3; split = (split + 1) as 1 | 2 | 3) {
        const slot = slotOf(s, split);
        if (slot > lastSlot) break;
        const w = splitWeeksOf(slot);
        for (const off of CAREER_CALENDAR.regionalOffsets) if (endsAfter(s, w.start + off - 1, from)) regionals += 1;
        if (endsAfter(s, w.major, from)) {
          majors += 1;
          finishes += 1;
        }
        if (split === 3) break;
      }
      continue;
    }
    for (const w of clubMatchdayWeeks(club.region, clubPyramidSeason(club, s), club.partner)) if (inRange(w)) regionals += 1;
    if (inRange(K.londonWeek)) {
      majors += 1;
      finishes += 1;
      if (club.partner && s === from.seasonIndex) sureMajors += 1;
    }
    if (inRange(K.finaleFieldWeek)) majors += 1;
  }
  return { regionals, majors, finishes, club: true, sureMajors, seated: club.partner };
}

// ---------------------------------------------------------------------------
// The team's level and the chance model (S2)
// ---------------------------------------------------------------------------

export interface TeamLevel {
  /** 1-based rank among the region's teams (the user's rating plus the difficulty edge vs. the AI orgs). */
  rank: number;
  /** Teams ranked (the region's AI orgs + the user). */
  teams: number;
  /** The region's Major slots. */
  slots: number;
  /** 1-based rank in the expected Major field (each region's top orgs by rating, its slots' worth). */
  majorRank: number;
  /**
   * Rating margins (the user's rating plus the difficulty edge, minus the
   * reference AI rating): against the region's 12th org (the middle of the
   * Saturday qualifier), its 8th, 4th and best orgs, its `slots`-th (the
   * Major's cut), and the expected Major field's 4th and best.
   */
  vs12: number;
  vs8: number;
  /** Against the region's 6th org (a regional top 6). */
  vs6: number;
  vs4: number;
  vs1: number;
  vsCut: number;
  vsMajor4: number;
  /** Against the expected Major field's 8th (its middle: a side that holds its own at a Major). */
  vsMajor8: number;
  vsMajor1: number;
  /** rc4 F5 (R419): the squad's own seed rating (no difficulty edge), for the level premium. Absent on older callers: no premium. */
  rating?: number;
}

/** The `n`-th best rating (1-based), or the last one when there are fewer. */
function nthBest(ratings: readonly number[], n: number): number {
  if (ratings.length === 0) return 0;
  return ratings[Math.min(ratings.length, Math.max(1, n)) - 1];
}

const round1 = (x: number) => Math.round(x * 10) / 10;

/**
 * The team's level the goals are built from (S2): its seed rating (the R45
 * seeding's, plus CAREER_SPONSOR.levelEdge for the difficulty) ranked among
 * its region's AI orgs, and its margins over the teams that decide each
 * goal — the region's 8th, 4th and best orgs, the Major's cut, and the
 * expected Major field (each region's top orgs, its slots' worth).
 */
export function teamLevelFor(input: {
  region: Region;
  userRating: number;
  difficulty: CareerDifficulty;
  orgs: readonly { region: Region; rating: number }[];
}): TeamLevel {
  const rating = input.userRating + (CAREER_SPONSOR.levelEdge[input.difficulty] ?? 0);
  const home = input.orgs
    .filter((o) => o.region === input.region)
    .map((o) => o.rating)
    .sort((a, b) => b - a);
  const field: number[] = [];
  for (const region of Object.keys(CAREER_SLOTS.major) as Region[]) {
    const seats = CAREER_SLOTS.major[region] ?? 0;
    field.push(
      ...input.orgs
        .filter((o) => o.region === region)
        .map((o) => o.rating)
        .sort((a, b) => b - a)
        .slice(0, seats),
    );
  }
  field.sort((a, b) => b - a);
  const slots = CAREER_SLOTS.major[input.region] ?? 1;
  return {
    rank: 1 + home.filter((r) => r > rating).length,
    teams: home.length + 1,
    slots,
    majorRank: 1 + field.filter((r) => r > rating).length,
    vs12: round1(rating - nthBest(home, 12)),
    vs8: round1(rating - nthBest(home, 8)),
    vs6: round1(rating - nthBest(home, 6)),
    vs4: round1(rating - nthBest(home, 4)),
    vs1: round1(rating - nthBest(home, 1)),
    vsCut: round1(rating - nthBest(home, slots)),
    vsMajor4: round1(rating - nthBest(field, 4)),
    vsMajor8: round1(rating - nthBest(field, 8)),
    vsMajor1: round1(rating - nthBest(field, 1)),
    rating: round1(input.userRating),
  };
}

const M = CAREER_SPONSOR.goalModel;

/** The model's curve: a logistic in the rating margin, centred on `mid`, `scale` points wide. */
function curve(margin: number, c: { mid: number; scale: number }): number {
  return 1 / (1 + Math.exp(-(margin - c.mid) / Math.max(0.1, c.scale)));
}

/**
 * One regional week (its Saturday qualifier included): the chance to finish
 * at `place` or better (8, 4 or 1) — or, at 16, to play the Sunday regional
 * at all (direct, or through the qualifier).
 */
export function regionalChance(level: Pick<TeamLevel, "vs12" | "vs8" | "vs6" | "vs4" | "vs1">, place: number): number {
  if (place >= 16) return curve(level.vs12 ?? level.vs8 - 3, M.regionalReach);
  if (place >= 8) return curve(level.vs8, M.regionalTop8);
  if (place >= 6) return curve(level.vs6 ?? (level.vs8 + level.vs4) / 2, M.regionalTop6);
  if (place >= 4) return curve(level.vs4, M.regionalTop4);
  return curve(level.vs1, M.regionalWin);
}

/** P(at least k successes in n independent tries at p). */
export function binomialTail(n: number, k: number, p: number): number {
  if (k <= 0) return 1;
  if (k > n) return 0;
  let total = 0;
  for (let i = k; i <= n; i++) {
    let c = 1;
    for (let j = 0; j < i; j++) c = (c * (n - j)) / (j + 1);
    total += c * Math.pow(p, i) * Math.pow(1 - p, n - i);
  }
  return Math.min(1, Math.max(0, total));
}

/** The chance to qualify for a split's Major: the margin over the region's last Major seat. */
export function majorQualifyChance(level: Pick<TeamLevel, "vsCut">): number {
  return curve(level.vsCut, M.majorQualify);
}

/** The engine's estimate that a goal is reached (0–1): the model (CAREER_SPONSOR.goalModel) at the team's level. */
export function goalChance(goal: Pick<SponsorGoal, "kind" | "count" | "place">, level: TeamLevel): number {
  switch (goal.kind) {
    case "enterEvents":
      return goal.count <= M.enterEvents.count ? M.enterEvents.p : 0;
    case "regionalFinish":
      return binomialTail(3, goal.count, regionalChance(level, goal.place ?? 8));
    case "regionalReach":
      return binomialTail(3, goal.count, regionalChance(level, 16));
    case "majorQualify":
      return majorQualifyChance(level);
    case "majorFinish":
      return (
        majorQualifyChance(level) *
        ((goal.place ?? 4) >= 4 ? curve(level.vsMajor4, M.majorTop4) : curve(level.vsMajor1, M.majorWin))
      );
  }
}

/** The word an estimate shows (decision 4-A): never a percentage. */
export function wordOf(chance: number): SponsorGoalWord {
  if (chance >= CAREER_SPONSOR.wordMin.likely) return "likely";
  if (chance >= CAREER_SPONSOR.wordMin.even) return "even";
  return "stretch";
}

/** Every goal a split offers, easiest first in each family (the tie-break order). */
export const SPONSOR_GOAL_CANDIDATES: readonly Pick<SponsorGoal, "kind" | "count" | "place">[] = [
  { kind: "enterEvents", count: M.enterEvents.count },
  { kind: "regionalReach", count: 1 },
  { kind: "regionalReach", count: 2 },
  { kind: "regionalReach", count: 3 },
  { kind: "regionalFinish", count: 1, place: 8 },
  { kind: "regionalFinish", count: 2, place: 8 },
  { kind: "regionalFinish", count: 1, place: 6 },
  { kind: "regionalFinish", count: 1, place: 4 },
  { kind: "majorQualify", count: 1 },
  { kind: "regionalFinish", count: 3, place: 8 },
  { kind: "regionalFinish", count: 2, place: 6 },
  { kind: "regionalFinish", count: 2, place: 4 },
  { kind: "regionalFinish", count: 1, place: 1 },
  { kind: "majorFinish", count: 1, place: 4 },
  { kind: "regionalFinish", count: 3, place: 6 },
  { kind: "regionalFinish", count: 3, place: 4 },
  { kind: "regionalFinish", count: 2, place: 1 },
  { kind: "majorFinish", count: 1, place: 1 },
];

/**
 * The split's goal at a word: among the split's goals the engine rates at
 * least `wordMin.stretch` (never unreachable), the one closest to the
 * word's chance, preferring one that shows the word itself.
 */
export function pickGoal(word: SponsorGoalWord, level: TeamLevel, slot: number, maxChance = 1): SponsorGoal {
  const target = CAREER_SPONSOR.wordChance[word];
  const reachable = SPONSOR_GOAL_CANDIDATES.map((c) => ({ ...c, chance: goalChance(c, level) })).filter(
    (c) => c.chance >= CAREER_SPONSOR.wordMin.stretch,
  );
  // rc.35 (front S): never easier than a safer profile's goal of the same decision (Bold's is the hardest).
  const capped = reachable.filter((c) => c.chance <= maxChance + 1e-9);
  const rated = capped.length > 0 ? capped : reachable;
  const pool = rated.some((c) => wordOf(c.chance) === word) ? rated.filter((c) => wordOf(c.chance) === word) : rated;
  let best = pool[0];
  for (const c of pool) if (Math.abs(c.chance - target) < Math.abs(best.chance - target) - 1e-9) best = c;
  const chance = Math.round(best.chance * 1000) / 1000;
  const goal: SponsorGoal = { slot, kind: best.kind, count: best.count, chance, word: wordOf(chance) };
  if (best.place !== undefined) goal.place = best.place;
  return goal;
}

// ---------------------------------------------------------------------------
// v2.0 (C1): the contract goal — one goal for the whole deal, from signing
// ---------------------------------------------------------------------------

/** Is this a contract goal (v2.0) rather than an rc.34 per-split one? */
export function isContractGoal(goal: Pick<Partial<SponsorGoal>, "span">): boolean {
  return (goal.span ?? 0) >= 1;
}

/** The split a goal's wording names: 0 for a contract goal ("during the deal"), else its split (1–3). */
export function goalSplitLabelOf(goal: Pick<SponsorGoal, "slot"> & Pick<Partial<SponsorGoal>, "span">): 0 | 1 | 2 | 3 {
  return isContractGoal(goal) ? 0 : slotSplit(goal.slot);
}

/** The events still ahead of `from` through the split `lastSlot`: the tries a contract goal counts. */
export interface ContractTries {
  regionals: number;
  majors: number;
  /** Club era: the Majors that can be finished (London; the Finale field counts as a berth only). Absent: `majors`. */
  finishes?: number;
  /** Club era: the tries are club ones (a regional try is a league matchday). */
  club?: boolean;
  /** Club era: berths already held (a partner's London this season). */
  sureMajors?: number;
  /** Club era: the league seat is held (a partner's matchdays are certain). */
  seated?: boolean;
}

const sundayAbs = (seasonIndex: number, week: number) => seasonIndex * DAYS_PER_SEASON + week * CAREER_CALENDAR.daysPerWeek;

/** Does an event of this season and week end after `from` (the day a contract goal starts counting)? */
function endsAfter(seasonIndex: number, week: number, from: CareerDay): boolean {
  return sundayAbs(seasonIndex, week) > absDayOf(from);
}

export function contractTriesOf(from: CareerDay, lastSlot: number, club?: SponsorClubCtx | null): ContractTries {
  if (club && seasonModelFor(club.from, slotSeason(lastSlot)) === "club") return clubTriesOf(from, lastSlot, club);
  let regionals = 0;
  let majors = 0;
  for (let slot = slotOf(from.seasonIndex, 1); slot <= lastSlot; slot++) {
    const season = slotSeason(slot);
    const w = splitWeeksOf(slot);
    for (const off of CAREER_CALENDAR.regionalOffsets) if (endsAfter(season, w.start + off - 1, from)) regionals += 1;
    if (endsAfter(season, w.major, from)) majors += 1;
  }
  return { regionals, majors };
}

type GoalShape = Pick<SponsorGoal, "kind" | "count" | "place">;

/** Every goal a contract offers for its tries, easiest first in each family. */
export function contractGoalCandidates(tries: ContractTries): GoalShape[] {
  const out: GoalShape[] = [];
  if (tries.regionals > 0) {
    out.push({ kind: "enterEvents", count: Math.max(1, Math.round((M.enterEvents.count * tries.regionals) / 3)) });
  }
  for (let k = 1; k <= tries.regionals; k++) out.push({ kind: "regionalReach", count: k });
  for (const place of tries.club ? [8] : [8, 6, 4, 1]) {
    for (let k = 1; k <= tries.regionals; k++) out.push({ kind: "regionalFinish", count: k, place });
  }
  for (let k = 1; k <= tries.majors; k++) out.push({ kind: "majorQualify", count: k });
  if ((tries.finishes ?? tries.majors) > 0) {
    out.push({ kind: "majorFinish", count: 1, place: 4 });
    out.push({ kind: "majorFinish", count: 1, place: 1 });
  }
  return out;
}

/** The engine's estimate that a contract goal is reached over its tries (the split model, repeated). */
export function contractGoalChance(goal: GoalShape, level: TeamLevel, tries: ContractTries): number {
  const reachP = tries.seated ? 1 : regionalChance(level, 16);
  const sure = tries.sureMajors ?? 0;
  switch (goal.kind) {
    case "enterEvents":
      return M.enterEvents.p;
    case "regionalFinish":
      return binomialTail(tries.regionals, goal.count, (tries.club ? reachP : 1) * regionalChance(level, goal.place ?? 8));
    case "regionalReach":
      return binomialTail(tries.regionals, goal.count, reachP);
    case "majorQualify":
      return binomialTail(tries.majors - sure, goal.count - sure, majorQualifyChance(level));
    case "majorFinish": {
      const q = sure > 0 ? 1 : majorQualifyChance(level);
      const one = q * ((goal.place ?? 4) >= 4 ? curve(level.vsMajor4, M.majorTop4) : curve(level.vsMajor1, M.majorWin));
      return binomialTail(tries.finishes ?? tries.majors, goal.count, one);
    }
  }
}

/** P(at least k successes in n tries at p) for every k (index k, 0..n) — one pass instead of a sum per k. */
function binomialTails(n: number, p: number): number[] {
  const pmf: number[] = new Array(n + 1).fill(0);
  pmf[0] = 1;
  for (let i = 0; i < n; i++) {
    for (let k = i + 1; k >= 1; k--) pmf[k] = pmf[k] * (1 - p) + pmf[k - 1] * p;
    pmf[0] *= 1 - p;
  }
  const tails: number[] = new Array(n + 2).fill(0);
  for (let k = n; k >= 0; k--) tails[k] = Math.min(1, tails[k + 1] + pmf[k]);
  return tails;
}

/**
 * Every contract goal with its chance — the same goals and figures as
 * `contractGoalCandidates` × `contractGoalChance` (the sponsor suite checks
 * the two agree), computed with one pass per family: an offer rates ~60
 * goals, and a decision makes three offers.
 */
export function ratedContractGoals(level: TeamLevel, tries: ContractTries): (GoalShape & { chance: number })[] {
  const out: (GoalShape & { chance: number })[] = [];
  const R = tries.regionals;
  if (R > 0) {
    out.push({ kind: "enterEvents", count: Math.max(1, Math.round((M.enterEvents.count * R) / 3)), chance: M.enterEvents.p });
  }
  // Club era (B1.3): a matchday is played when the seat is held; a win is the regional top 8's curve.
  const reachP = tries.seated ? 1 : regionalChance(level, 16);
  const reach = binomialTails(R, reachP);
  for (let k = 1; k <= R; k++) out.push({ kind: "regionalReach", count: k, chance: reach[k] });
  for (const place of tries.club ? [8] : [8, 6, 4, 1]) {
    const tails = binomialTails(R, (tries.club ? reachP : 1) * regionalChance(level, place));
    for (let k = 1; k <= R; k++) out.push({ kind: "regionalFinish", count: k, place, chance: tails[k] });
  }
  const sure = tries.sureMajors ?? 0;
  const q = majorQualifyChance(level);
  const qualify = binomialTails(tries.majors - sure, q);
  for (let k = 1; k <= tries.majors; k++) out.push({ kind: "majorQualify", count: k, chance: k <= sure ? 1 : qualify[k - sure] });
  const finishes = tries.finishes ?? tries.majors;
  if (finishes > 0) {
    const qf = sure > 0 ? 1 : q;
    out.push({ kind: "majorFinish", count: 1, place: 4, chance: binomialTails(finishes, qf * curve(level.vsMajor4, M.majorTop4))[1] });
    out.push({ kind: "majorFinish", count: 1, place: 1, chance: binomialTails(finishes, qf * curve(level.vsMajor1, M.majorWin))[1] });
  }
  return out;
}

/**
 * The deal's goal at a word (v2.0, C1): it runs from `from` (the signing day)
 * to the end of the deal's last split, over every event still ahead — never
 * a goal tied to one split. Same rule as `pickGoal`: among the goals rated at
 * least `wordMin.stretch`, the closest to the word's chance.
 */
export function pickContractGoal(
  word: SponsorGoalWord,
  level: TeamLevel,
  firstSlot: number,
  span: number,
  from: CareerDay,
  maxChance = 1,
  club?: SponsorClubCtx | null,
): SponsorGoal {
  const tries = contractTriesOf(from, firstSlot + span - 1, club);
  const target = CAREER_SPONSOR.wordChance[word];
  const all = ratedContractGoals(level, tries);
  const reachable = all.filter((c) => c.chance >= CAREER_SPONSOR.wordMin.stretch);
  const capped = reachable.filter((c) => c.chance <= maxChance + 1e-9);
  const rated = capped.length > 0 ? capped : reachable.length > 0 ? reachable : all;
  const pool = rated.some((c) => wordOf(c.chance) === word) ? rated.filter((c) => wordOf(c.chance) === word) : rated;
  let best: GoalShape & { chance: number } = pool[0] ?? { kind: "enterEvents", count: 1, chance: M.enterEvents.p };
  for (const c of pool) if (Math.abs(c.chance - target) < Math.abs(best.chance - target) - 1e-9) best = c;
  const chance = Math.round(best.chance * 1000) / 1000;
  const goal: SponsorGoal = {
    slot: firstSlot,
    kind: best.kind,
    count: best.count,
    chance,
    word: wordOf(chance),
    span,
    from: { ...from },
  };
  if (best.place !== undefined) goal.place = best.place;
  if (tries.club && club) goal.clubRegion = club.region;
  // rc.3: a goal set on the pyramid reads its tries (Cup ties, Series stops) and is worded so.
  if (tries.club && club && clubPyramidSeason(club, from.seasonIndex)) goal.clubPyramid = true;
  return goal;
}

/** The nearest pre-rc.34 objective kind of a goal (the analytics' `objectiveKind`, the deal's legacy field). */
export function legacyKindOf(goal: Pick<SponsorGoal, "kind">): SponsorObjectiveKind {
  switch (goal.kind) {
    case "enterEvents":
    case "regionalReach":
      return "enterEvents";
    case "regionalFinish":
      return "regionalTop8";
    case "majorQualify":
      return "majorQualify";
    case "majorFinish":
      return "majorTop4";
  }
}

// ---------------------------------------------------------------------------
// Goal progress, read off the season's results
// ---------------------------------------------------------------------------

const PLACE: Record<Placement, number> = {
  champion: 1,
  runner_up: 2,
  third: 3,
  fourth: 4,
  top4: 4,
  top6: 6,
  top8: 8,
  top12: 12,
  swiss_exit: 16,
};

export interface GoalProgress {
  done: number;
  target: number;
  hit: boolean;
}

/**
 * How far a goal is, from the user's results (`CompactEventResult` rows
 * with a `userPlacement`) of its split, and — for a Major goal — whether
 * the user is in the split's announced Major field right now.
 */
export function goalProgressOf(
  goal: Pick<SponsorGoal, "slot" | "kind" | "count" | "place"> & Pick<Partial<SponsorGoal>, "span" | "from">,
  ctx: { results: readonly CompactEventResult[]; inMajorField?: boolean; fieldSlot?: number },
): GoalProgress {
  if (isContractGoal(goal)) return contractProgressOf(goal, ctx);
  const season = slotSeason(goal.slot);
  const split = slotSplit(goal.slot);
  const w = splitWeeksOf(goal.slot);
  const mine = ctx.results.filter(
    (r) =>
      r.userPlacement !== undefined &&
      r.seasonIndex === season &&
      (r.split === split || (r.split === undefined && r.week >= w.start && r.week <= w.major)),
  );
  const target = Math.max(1, goal.count);
  let done = 0;
  switch (goal.kind) {
    case "enterEvents":
      done = mine.length;
      break;
    case "regionalFinish":
      done = mine.filter((r) => r.tier === "regional" && PLACE[r.userPlacement!] <= (goal.place ?? 8)).length;
      break;
    case "regionalReach":
      done = mine.filter((r) => r.tier === "regional").length;
      break;
    case "majorQualify":
      done = ctx.inMajorField || mine.some((r) => r.tier === "major") ? 1 : 0;
      break;
    case "majorFinish":
      done = mine.some((r) => r.tier === "major" && PLACE[r.userPlacement!] <= (goal.place ?? 4)) ? 1 : 0;
      break;
  }
  return { done: Math.min(done, target), target, hit: done >= target };
}

/**
 * v2.0 (C1): a contract goal's progress — the user's results from the day it
 * was signed (`from`) to the end of the deal's last split, whatever the split.
 * `fieldSlot`: the split whose announced Major field the user is in right now
 * (it counts as a qualification until that Major is played).
 */
function contractProgressOf(
  goal: Pick<SponsorGoal, "slot" | "kind" | "count" | "place"> & Pick<Partial<SponsorGoal>, "span" | "from">,
  ctx: { results: readonly CompactEventResult[]; fieldSlot?: number },
): GoalProgress {
  const lastSlot = goal.slot + Math.max(1, goal.span ?? 1) - 1;
  const from = goal.from ?? splitStartDayOf(goal.slot);
  const slotOfResult = (r: CompactEventResult): number => {
    if (r.split !== undefined) return slotOf(r.seasonIndex, r.split);
    for (const split of [1, 2, 3] as const) if (r.week <= SPLIT_WEEKS[split].major) return slotOf(r.seasonIndex, split);
    return slotOf(r.seasonIndex, 3) + 1; // the Worlds window: past every split
  };
  const mine = ctx.results.filter(
    (r) => r.userPlacement !== undefined && endsAfter(r.seasonIndex, r.week, from) && slotOfResult(r) <= lastSlot,
  );
  const target = Math.max(1, goal.count);
  let done = 0;
  switch (goal.kind) {
    case "enterEvents":
      done = mine.length;
      break;
    case "regionalFinish":
      done = mine.filter((r) => r.tier === "regional" && PLACE[r.userPlacement!] <= (goal.place ?? 8)).length;
      break;
    case "regionalReach":
      done = mine.filter((r) => r.tier === "regional").length;
      break;
    case "majorQualify": {
      const played = mine.filter((r) => r.tier === "major");
      const fieldSlot = ctx.fieldSlot;
      const pending =
        fieldSlot !== undefined &&
        fieldSlot <= lastSlot &&
        endsAfter(slotSeason(fieldSlot), splitWeeksOf(fieldSlot).major, from) &&
        !played.some((r) => slotOfResult(r) === fieldSlot);
      done = played.length + (pending ? 1 : 0);
      break;
    }
    case "majorFinish":
      done = mine.filter((r) => r.tier === "major" && PLACE[r.userPlacement!] <= (goal.place ?? 4)).length;
      break;
  }
  return { done: Math.min(done, target), target, hit: done >= target };
}

/** A missed goal's shortfall (0–1): the part of it not reached (a top 8 in one of two regionals is ½). */
export function shortfallOf(progress: GoalProgress): number {
  return progress.hit ? 0 : Math.max(0, Math.min(1, (progress.target - progress.done) / progress.target));
}

// ---------------------------------------------------------------------------
// The deal's money (S1) and its fines (S3)
// ---------------------------------------------------------------------------

/**
 * The tier's value per Monday: base × (splits + the signing payment's
 * splits) + bonus × splits × valueBonusShare, a season's worth spread over
 * its 32 Mondays — × the difficulty's sponsorMult and the sponsor stream's
 * money index (M1) at the offer's season.
 */
export function tierValuePerWeek(tier: 1 | 2 | 3 | 4, seasonIndex: number, difficulty: CareerDifficulty): number {
  const row = CAREER_SPONSOR.tiers[tier - 1];
  const splits = CAREER_PAYROLL.splitsPerSeason;
  const season =
    row.base * (splits + CAREER_SPONSOR.signingBonusSplits) + row.bonus * splits * CAREER_SPONSOR.valueBonusShare;
  // rc.37 F2 (CAREER_LATE_REVENUE): a new tier 3–4 quote from the 4th season carries the late-revenue factor.
  const mult =
    CAREER_ECONOMY.sponsorMult[difficulty] * moneyIndex(seasonIndex, "sponsor") * lateSponsorMultFor(tier, seasonIndex);
  return (season * mult) / CAREER_PAYROLL.weeksPerSeason;
}

/**
 * The share of the tier's value a sponsor pays at the team's level (rc.34,
 * "deals scaled to the team's level"): Tier 1 always pays in full; a Tier 2
 * brand pays a regional top-8 side in full (the margin over the region's
 * 8th org), a Tier 3 brand a side that holds its own at a Major (over the
 * expected Major field's 8th), a Tier 4 brand a world contender (over the
 * field's 4th) — below that, `perPoint` less a rating point, never under
 * the tier's floor (CAREER_SPONSOR.levelValue).
 */
export function levelValueShareOf(tier: 1 | 2 | 3 | 4, level: Pick<TeamLevel, "vs8" | "vsMajor8" | "vsMajor4">): number {
  const L = CAREER_SPONSOR.levelValue;
  const floor = (L.floor as Record<number, number>)[tier];
  if (floor === undefined || floor >= 1) return 1;
  const margin = tier >= 4 ? level.vsMajor4 : tier === 3 ? level.vsMajor8 : level.vs8;
  if (!Number.isFinite(margin) || margin >= 0) return 1;
  return Math.max(floor, Math.round((1 + L.perPoint * margin) * 100) / 100);
}

/**
 * rc4 F5 (R419): what a Tier 3 or 4 brand pays a squad above the tier's
 * reference rating (CAREER_SPONSOR.levelPremium): the ratio of a player's
 * wage ask at the squad's rating to his ask at the reference (the same
 * growth per point, star bend and reputation premium), capped. 1 at or
 * below the reference, for Tiers 1–2 and for a level without a rating.
 */
export function levelPremiumOf(tier: 1 | 2 | 3 | 4, level: Pick<TeamLevel, "rating">): number {
  const P = CAREER_SPONSOR.levelPremium;
  const ref = P.ref[tier];
  const r = level.rating;
  // rc4 F5 (R420): a club-era rule; the flag-off build (Road to Worlds today) keeps its sponsor money.
  if (!P.on || !FEATURES.clubEra || ref === undefined || r === undefined || !Number.isFinite(r) || r <= ref) return 1;
  const curve = (x: number) => Math.pow(CAREER_SALARY.growthPerPoint, x - ref) * starCurveFactor(x) * repPremiumFor(x, P.repAt);
  return Math.min(P.cap, Math.round((curve(r) / curve(ref)) * 100) / 100);
}

/** Fines apply to this profile on this difficulty (decision 1-A: never Steady, never Easy). */
export function finesApply(profile: SponsorProfile, difficulty: CareerDifficulty): boolean {
  return difficulty !== "easy" && CAREER_SPONSOR.profiles[profile].fineShare > 0;
}

/** A missed goal's fine: fineShare × the goal's bonus × the shortfall, at most the cap. */
export function fineFor(terms: Pick<SponsorTerms, "fineShare" | "fineCap">, bonus: number, shortfall: number): number {
  if (terms.fineShare <= 0 || terms.fineCap <= 0 || shortfall <= 0) return 0;
  return quantize(Math.min(terms.fineCap, terms.fineShare * bonus * shortfall));
}

/** The most a missed goal can cost (a full miss) — the figure the offer prints. */
export function fineMaxOf(terms: Pick<SponsorTerms, "fineShare" | "fineCap">, bonus: number): number {
  return fineFor(terms, bonus, 1);
}

/**
 * A fine spread over CAREER_SPONSOR.fines.spreadMondays Monday instalments
 * (each a whole quantum, rounded up, so it never takes more Mondays; the
 * last one is what is left). The Monday funnel books them
 * (economy.weeklyPayroll, sponsorFineDueOf).
 */
export function fineScheduleFor(sponsorId: string, fine: number): SponsorFineState | null {
  if (fine <= 0) return null;
  const q = CAREER_ECONOMY.roundQuantum;
  const spread = Math.max(1, CAREER_SPONSOR.fines.spreadMondays);
  const perMonday = Math.max(q, Math.ceil(fine / spread / q) * q);
  return { sponsorId, remaining: fine, perMonday };
}

interface ProfileRow {
  ceilingOfValue: number;
  weeklyOfCeiling: number;
  fineCapWeeks: number;
  fixedShare: number;
  fixedKind: "signing" | "milestone";
  bonusShare: number;
  fineShare: number;
  word: SponsorGoalWord;
  lengthSplits: number;
}

function profileRow(profile: SponsorProfile): ProfileRow {
  return CAREER_SPONSOR.profiles[profile] as ProfileRow;
}

/**
 * A deal's expected value at its goals' chance, from its figures: weekly ×
 * Mondays + the fixed part (a milestone at the chance any goal is reached)
 * + the bonuses at the chance − the fines a miss costs.
 */
export function expectedValueOf(input: {
  weekly: number;
  mondays: number;
  fixed: number;
  fixedKind: "signing" | "milestone";
  bonus: number;
  goals: number;
  chance: number;
  fineMax: number;
}): number {
  const { weekly, mondays, fixed, fixedKind, bonus, goals, chance, fineMax } = input;
  const anyHit = 1 - Math.pow(1 - chance, goals);
  const fixedEv = fixedKind === "milestone" ? fixed * anyHit : fixed;
  return weekly * mondays + fixedEv + goals * (chance * bonus - (1 - chance) * fineMax);
}

export interface DealQuote {
  weekly: number;
  fixed: number;
  bonus: number;
  fineShare: number;
  fineCap: number;
  mondays: number;
  ev: number;
  ceiling: number;
}

/**
 * Price a profile at a tier for the Mondays it pays. rc.35 (front S,
 * Miguel's rc.34 playtest): priced by risk, not at equal expected value.
 * The most a deal pays is the profile's `ceilingOfValue` × the tier's value
 * for its Mondays (Bold > Balanced > Steady); `weeklyOfCeiling` of it is
 * the weekly pay (also Bold ≥ Balanced ≥ Steady), the rest the fixed part
 * and the bonuses (`fixedShare` : `bonusShare`). A miss's fine is capped at
 * `fineCapWeeks` weeks of weekly pay. The EV is read at the goal's chance —
 * it differs by profile now; the risk (goal, fine) is the price.
 */
export function quoteDeal(input: {
  profile: SponsorProfile;
  tier: 1 | 2 | 3 | 4;
  seasonIndex: number;
  difficulty: CareerDifficulty;
  mondays: number;
  goals: number;
  /** The goals' chance the deal is priced at: its first goal's estimate (default: the profile word's chance). */
  chance?: number;
  /** The share of the tier's value paid at the team's level (levelValueShareOf; default 1). */
  valueShare?: number;
  /** v2.0 (C1): a contract goal covers this many splits — its one fine is capped at that many splits' worth (default 1). */
  goalSpan?: number;
}): DealQuote {
  const row = profileRow(input.profile);
  const p = Math.min(0.99, Math.max(0.01, input.chance ?? CAREER_SPONSOR.wordChance[row.word]));
  const mondays = Math.max(1, input.mondays);
  const n = Math.max(1, input.goals);
  const perMonday = tierValuePerWeek(input.tier, input.seasonIndex, input.difficulty) * (input.valueShare ?? 1);
  const value = perMonday * mondays;
  const fines = finesApply(input.profile, input.difficulty);
  // rc.35 (front S): the most it pays is the profile's share of the value (Bold > Balanced > Steady); the weekly pay is a share of that.
  const ceilingTotal = row.ceilingOfValue * value;
  const weekly = Math.max(CAREER_PAYROLL.weeklyQuantum, quantizeWeekly(row.ceilingOfValue * row.weeklyOfCeiling * perMonday));
  const fineShare = fines ? row.fineShare : 0;
  const fineCap = fines ? quantize(row.fineCapWeeks * weekly * Math.max(1, input.goalSpan ?? 1)) : 0;
  // The rest of the ceiling: the fixed part (fx of it) and the bonuses (bx of it, over n goals).
  const c = Math.max(0, ceilingTotal - weekly * mondays);
  const fx = row.fixedShare / (row.fixedShare + row.bonusShare);
  const bx = 1 - fx;
  const fixed = quantize(fx * c);
  const bonus = quantize((bx * c) / n);
  const fineMax = fineMaxOf({ fineShare, fineCap }, bonus);
  return {
    weekly,
    fixed,
    bonus,
    fineShare,
    fineCap,
    mondays,
    ev: Math.round(expectedValueOf({ weekly, mondays, fixed, fixedKind: row.fixedKind, bonus, goals: n, chance: p, fineMax })),
    ceiling: weekly * mondays + fixed + bonus * n,
  };
}

// ---------------------------------------------------------------------------
// rc.35 (front S): the sponsor side of the progression ladder
// ---------------------------------------------------------------------------

export interface SponsorAccess {
  /** Offers a decision brings: 2 = Steady and Balanced, 3 = Bold too. */
  offers: 2 | 3;
  boldAllowed: boolean;
  /** The best tier a brand may be at this level. */
  tierCap: 1 | 2 | 3 | 4;
  /** Global sponsors: the highest values and better perks. */
  global: boolean;
  /** The money multiplier on the tier's value at this level. */
  valueMult: number;
}

/**
 * What sponsors a ladder level reaches (CAREER_SPONSOR.access): the row of
 * the highest `minLevel` at or below `level`. Front P's unlock ladder calls
 * this; until it lands the flow passes the reputation tier
 * (`sponsorLadderLevelOf`).
 */
export function sponsorAccessFor(level: number): SponsorAccess {
  const rows = CAREER_SPONSOR.access.levels;
  let row: (typeof rows)[number] = rows[0];
  for (const r of rows) if (level >= r.minLevel) row = r;
  return {
    offers: row.offers as 2 | 3,
    boldAllowed: row.boldAllowed,
    tierCap: row.tierCap as 1 | 2 | 3 | 4,
    global: row.global,
    valueMult: row.valueMult,
  };
}

/** The org's sponsor ladder level (career/ladder.ts: 1 local, 2 challenger, 3 global, 4 headline). */
export function sponsorLadderLevelOf(rep: number): number {
  return sponsorLadderLevelFor(rep);
}

/** A deal's free bootcamps a season: its tier's perk, at least the global sponsors' (CAREER_SPONSOR.access). */
export function sponsorFreeBootcampsOf(state: Pick<SponsorState, "tier" | "terms"> | null | undefined): number {
  if (!state) return 0;
  const tierPerk = CAREER_SPONSOR.tiers[state.tier - 1]?.freeBootcampsPerSeason ?? 0;
  return state.terms?.global ? Math.max(tierPerk, CAREER_SPONSOR.access.globalBootcamps) : tierPerk;
}

/**
 * rc.35 (front S): a missed goal's fine after the season cap — at most
 * `fines.seasonCapWeeks` weeks of the deal's weekly pay across a season's
 * misses. Returns the fine to book and the season tally to store.
 */
export function cappedSeasonFine(
  terms: Pick<SponsorTerms, "weekly" | "finedSeason">,
  seasonIndex: number,
  fine: number,
): { fine: number; finedSeason: { s: number; amount: number } } {
  const prior = terms.finedSeason && terms.finedSeason.s === seasonIndex ? terms.finedSeason.amount : 0;
  const cap = quantize(CAREER_SPONSOR.fines.seasonCapWeeks * terms.weekly);
  const allowed = Math.max(0, Math.min(fine, cap - prior));
  return { fine: allowed, finedSeason: { s: seasonIndex, amount: prior + allowed } };
}

/**
 * rc.36 (front S2, CAREER_SPONSOR.deadlineRule "signSafest"): the offer a
 * decision nobody answered signs — the smallest fine a miss can cost, then
 * the most weekly pay, then the brand id (stable). A Steady offer when one
 * is on the desk; an offer from before rc.34 (no terms) reads its base.
 */
export function safestSponsorOfferOf<T extends Pick<SponsorState, "sponsorId" | "basePerSplit" | "bonus" | "terms">>(
  offers: readonly T[],
): T | null {
  let best: T | null = null;
  let bestFine = Infinity;
  let bestWeekly = -Infinity;
  for (const o of offers) {
    const fine = o.terms ? fineMaxOf(o.terms, o.bonus) : 0;
    const weekly = o.terms?.weekly ?? o.basePerSplit;
    const better =
      fine < bestFine ||
      (fine === bestFine && (weekly > bestWeekly || (weekly === bestWeekly && best !== null && o.sponsorId < best.sponsorId)));
    if (better) {
      best = o;
      bestFine = fine;
      bestWeekly = weekly;
    }
  }
  return best;
}

/** The best tier the reputation allows (one lower after a Steady deal ran out of patience). */
export function offerTierFor(rep: number, demote: boolean): 1 | 2 | 3 | 4 {
  let best = 1;
  for (const row of CAREER_SPONSOR.tiers) if (rep >= row.repGate) best = row.tier;
  return Math.max(1, best - (demote ? 1 : 0)) as 1 | 2 | 3 | 4;
}

/** The tier's brands (INVENTED, data/career/sponsors.ts), in a stable order. */
function brandsOfTier(tier: 1 | 2 | 3 | 4): string[] {
  return SPONSOR_BRANDS.filter((b) => b.tier === tier).map((b) => b.id);
}

/**
 * The three offers of one decision (decision 3-A): one per profile, all at
 * `tier`, each from a different brand of that tier, priced on today's money
 * index, with the first split's goal at the profile's word. Sorted Steady,
 * Balanced, Bold (the comparison's order — never a "recommended" one).
 * `demoted` (rc.34 review): a renewal one tier lower — recorded on every
 * offer (`terms.demoted`), so the rollover can carry it.
 */
export function sponsorDecisionFor(input: {
  tier: 1 | 2 | 3 | 4;
  today: CareerDay;
  careerSeed: number;
  difficulty: CareerDifficulty;
  level: TeamLevel;
  demoted?: boolean;
  /** rc.35 (front S): the ladder's sponsor access (sponsorAccessFor) — default: every profile, no cap. */
  access?: SponsorAccess;
  /** Club era (B1.3): the goals read the club calendar in a club season. */
  club?: SponsorClubCtx | null;
  /** rc4 F5 (R419): false = no level premium (default: CAREER_SPONSOR.levelPremium decides). */
  levelPremium?: boolean;
}): SponsorState[] {
  const { today, careerSeed, difficulty, level } = input;
  const access = input.access;
  const tier = (access ? Math.min(input.tier, access.tierCap) : input.tier) as 1 | 2 | 3 | 4;
  const firstSlot = firstSlotFrom(today);
  const decideBy = decideByFor(today, firstSlot);
  const pool = brandsOfTier(tier);
  const start = Math.floor(derivedFloat(careerSeed, streams.gen("sponsorDeal", `${firstSlot}:${tier}`)) * pool.length);
  const levelShare = levelValueShareOf(tier, level);
  // rc4 F5 (R419): a squad above the tier's reference rating is worth more to the brand.
  const valueShare = levelShare * (input.levelPremium === false ? 1 : levelPremiumOf(tier, level)) * (access?.valueMult ?? 1);
  const profiles = access && !access.boldAllowed ? SPONSOR_PROFILES.filter((p) => p !== "bold") : SPONSOR_PROFILES;
  // rc.35 (front S): each goal is at most as likely as the safer profile's — Bold's is the hardest of the decision.
  let maxChance = 1;
  return profiles.slice(0, access?.offers ?? 3).map((profile, i) => {
    const row = profileRow(profile);
    const endsOn = settleDayOf(firstSlot + row.lengthSplits - 1);
    // v2.0 (C1): one goal for the whole deal, counted from signing — not one per split.
    const goal = pickContractGoal(row.word, level, firstSlot, row.lengthSplits, today, maxChance, input.club);
    maxChance = goal.chance;
    const quote = quoteDeal({
      profile,
      tier,
      seasonIndex: today.seasonIndex,
      difficulty,
      mondays: mondaysBetween(today, endsOn),
      goals: 1,
      goalSpan: row.lengthSplits,
      chance: goal.chance,
      valueShare,
    });
    const terms: SponsorTerms = {
      profile,
      lengthSplits: row.lengthSplits,
      firstSlot,
      endsOn,
      weekly: quote.weekly,
      fixedKind: row.fixedKind,
      fixed: quote.fixed,
      fineShare: quote.fineShare,
      fineCap: quote.fineCap,
      word: row.word,
      goals: [goal],
      ev: quote.ev,
      ceiling: quote.ceiling,
      pricedSeason: today.seasonIndex,
      offeredOn: { ...today },
      decideBy,
    };
    if (levelShare < 1) terms.levelShare = levelShare;
    if (input.demoted) terms.demoted = true;
    if (access?.global) terms.global = true;
    return {
      sponsorId: pool.length > 0 ? pool[(start + i) % pool.length] : `sponsor-${tier}-${profile}`,
      tier,
      basePerSplit: Math.round((quote.weekly * CAREER_PAYROLL.weeksPerSeason) / CAREER_PAYROLL.splitsPerSeason),
      bonus: quote.bonus,
      objectiveKind: legacyKindOf(goal),
      progress: 0,
      hitThisSplit: false,
      missedCount: 0,
      terms,
    };
  });
}

// ---------------------------------------------------------------------------
// rc.35 (front S): the season goal from the same level model
// ---------------------------------------------------------------------------

/**
 * The board's season goal, from the goal model the sponsors use (rc.35,
 * Miguel's rc.34 playtest: "the season goal was harder than the Bold
 * sponsor's"). The rule: the target is the goal a Balanced deal would set
 * for one split (`pickGoal("even")`), met if reached in ANY split of the
 * season — so it is never harder than a Balanced goal; the stretch is the
 * Bold one (`pickGoal("stretch")`, never easier than the target).
 */
export function seasonGoalModelFor(level: TeamLevel, seasonIndex: number): { target: SponsorGoal; stretch: SponsorGoal } {
  const slot = slotOf(seasonIndex, 1);
  const target = pickGoal("even", level, slot);
  const stretch = pickGoal("stretch", level, slot, target.chance);
  return { target, stretch };
}

/** Is a season goal met: reached in any of the season's three splits (goalProgressOf on each). */
export function seasonGoalMetOf(
  goal: Pick<SponsorGoal, "kind" | "count" | "place">,
  seasonIndex: number,
  results: readonly CompactEventResult[],
): boolean {
  return ([1, 2, 3] as const).some(
    (split) => goalProgressOf({ ...goal, slot: slotOf(seasonIndex, split) }, { results }).hit,
  );
}

/** What a deal pays for sure from today: its weekly pay on the Mondays left, plus a signing payment not yet paid. */
export function sureMoneyOf(terms: SponsorTerms, today: CareerDay): number {
  const fixed = terms.fixedKind === "signing" && !terms.fixedPaid ? terms.fixed : 0;
  return terms.weekly * mondaysLeftOf(terms, today) + fixed;
}

/** The most a deal can still pay from today: the sure money, the milestone and every goal's bonus not yet settled. */
export function upToMoneyOf(state: Pick<SponsorState, "bonus" | "terms">, today: CareerDay): number {
  const terms = state.terms!;
  const settled = terms.goals.filter((g) => g.hitOn || g.missed !== undefined).length;
  const milestone = terms.fixedKind === "milestone" && !terms.fixedPaid ? terms.fixed : 0;
  return sureMoneyOf(terms, today) + milestone + state.bonus * Math.max(0, goalsOfDeal(terms) - settled);
}

/** The goals a deal sets over its life: one (a v2.0 contract goal) or one per split (rc.34). */
export function goalsOfDeal(terms: Pick<SponsorTerms, "goals" | "lengthSplits">): number {
  return terms.goals.some(isContractGoal) ? 1 : terms.lengthSplits;
}

/** The slots a deal covers (its splits), first to last. */
export function slotsOfDeal(terms: Pick<SponsorTerms, "firstSlot" | "lengthSplits">): number[] {
  return Array.from({ length: terms.lengthSplits }, (_, i) => terms.firstSlot + i);
}

/** The deal's goal for a split, once set. */
export function goalForSlot(terms: Pick<SponsorTerms, "goals">, slot: number): SponsorGoal | null {
  return (
    terms.goals.find((g) => (isContractGoal(g) ? slot >= g.slot && slot < g.slot + g.span! : g.slot === slot)) ?? null
  );
}

// ---------------------------------------------------------------------------
// ECO-05 (S7, decision 6-B): other income, capped
// ---------------------------------------------------------------------------

export interface OtherIncomeRoom {
  /** Other-income items still allowed this split. */
  count: number;
  /** Other income still allowed this season ($). */
  amount: number;
  /** The season's cap ($) and what it is a share of (the earned income, at least the guaranteed). */
  cap: number;
  basis: number;
  /** Other income booked this season. */
  taken: number;
}

/**
 * What other income the org may still take: CAREER_SPONSOR.otherIncome's
 * per-split count and its share of the season's earned income — at least
 * the season's guaranteed income (`guaranteedWeekly` × the season's
 * Mondays), so the cap is known before the prizes land.
 */
export function otherIncomeRoomOf(input: {
  tally: IncomeTally | undefined;
  seasonIndex: number;
  week: number;
  guaranteedWeekly: number;
}): OtherIncomeRoom {
  const O = CAREER_SPONSOR.otherIncome;
  const t = input.tally && input.tally.s === input.seasonIndex ? input.tally : null;
  const period = periodOfWeek(input.week);
  const used = t && t.period === period ? t.otherCount : 0;
  const basis = Math.max(t?.earned ?? 0, input.guaranteedWeekly * CAREER_PAYROLL.weeksPerSeason);
  const cap = quantize(O.seasonShare * basis);
  const taken = t?.other ?? 0;
  return {
    count: Math.max(0, O.perSplitCap - used),
    amount: Math.max(0, cap - taken),
    cap,
    basis,
    taken,
  };
}

// ---------------------------------------------------------------------------
// rc9 org (R221): an established org arrives with a deal in force
// ---------------------------------------------------------------------------

/**
 * The deal an established org already runs when the manager arrives: one of
 * the offers its tier's desk would make today (`sponsorDecisionFor`, the same
 * brands, money and goal), the profile the save's difficulty keeps (CAREER_ORG.inheritedSponsor, R226),
 * signed before the takeover. The terms are the offer's, marked `inherited`,
 * its contract goal counted from the takeover day and no decision deadline.
 * Null when the desk has no offer of that profile (the first offer then).
 */
export function inheritedDealOf(offers: readonly SponsorState[], profile: SponsorProfile, today: CareerDay): SponsorState | null {
  const offer = offers.find((o) => o.terms?.profile === profile) ?? offers[0];
  if (!offer || !offer.terms) return null;
  const terms: SponsorTerms = structuredClone(offer.terms);
  delete terms.decideBy;
  delete terms.demoted;
  terms.inherited = true;
  for (const g of terms.goals) if (isContractGoal(g)) g.from = { ...today };
  return { ...offer, terms, progress: 0, hitThisSplit: false, missedCount: 0 };
}

/**
 * The end of an inherited deal opens its renewal: the brand that ran it comes
 * back on the desk with the offer of the same profile (it swaps names with the
 * offer that had it, so every brand stays once). Same tier only: a brand of
 * another tier does not re-sign at a level it does not sell. Mutates.
 */
export function renewInheritedBrand(offers: SponsorState[] | null | undefined, ended: Pick<SponsorState, "sponsorId" | "tier" | "terms">): void {
  if (!offers || !ended.terms?.inherited) return;
  const slot = offers.find((o) => o.tier === ended.tier && o.terms?.profile === ended.terms!.profile);
  if (!slot || slot.sponsorId === ended.sponsorId) return;
  const holder = offers.find((o) => o.sponsorId === ended.sponsorId);
  if (holder) holder.sponsorId = slot.sponsorId;
  slot.sponsorId = ended.sponsorId;
  if (slot.terms) slot.terms.renewal = true;
}
