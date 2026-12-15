/**
 * v2.2 board front — the board's objectives, the pre-season package,
 * confidence, the ultimatum and the season's verdict (FEATURES.board). Pure.
 *
 * Fairness contract:
 *  - every objective is a season goal (seasonGoals.ts) picked by its chance
 *    from the fitted curves, so its likelihood is stated and honest;
 *  - every confidence change has a reason in the log;
 *  - a dismissal needs a warning first, then an ultimatum (a concrete
 *    mission over the splits left, aimed at CAREER_BOARD.ultimatum.aim),
 *    and only a failed ultimatum dismisses, at the season's review;
 *  - no ultimatum in the board's grace seasons (a real org: its first
 *    season; a founded club's owners: two) nor while a title protects;
 *  - nothing already paid is taken back: punishments act on what is next.
 */

import { CAREER_BOARD, CAREER_CLUB, CAREER_SEASON_GOAL } from "@/config/balance";
import type { Placement } from "../types";
import { clubLeagueRoundsFor, clubLeagueWeekOf, seasonSchedule, worldsCancelledIn } from "./calendar";
import { SEASON_GOAL_CANDIDATES, clubEventChancesOf, clubGoalCandidatesFor, seasonGoalChance, type ClubGoalInput, type FieldDraw } from "./seasonGoals";
import { binomialTail, type TeamLevel } from "./sponsorDeals";
import { quantize } from "./economy";
import type {
  BoardLegacy,
  BoardPackage,
  BoardSeason,
  BoardSecondary,
  BoardState,
  BoardUltimatum,
  LegacyKind,
  PackageId,
  SeasonBrief,
  SecondaryKind,
  Stature,
  TierChange,
} from "./boardTypes";
import type { CareerDifficulty, CompactEventResult, SeasonGoalSpec } from "./types";
import { patienceOf, profileOf, type ProfileKey } from "./orgProfile";

const B = CAREER_BOARD;
export const PACKAGE_IDS: readonly PackageId[] = ["cautious", "expected", "ambitious"];

const round3 = (x: number) => Math.round(x * 1000) / 1000;
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

const SCHEDULE = seasonSchedule();
const REGIONAL_WEEKS = SCHEDULE.filter((w) => w.kind === "regional").map((w) => w.week);
const MAJOR_WEEKS = SCHEDULE.filter((w) => w.kind === "major").map((w) => w.week);

// ---------------------------------------------------------------------------
// The sporting objective and the packages
// ---------------------------------------------------------------------------

export interface ObjectiveInput {
  level: TeamLevel;
  cup?: FieldDraw | null;
  seasonIndex: number;
  /**
   * The board's calibration cell (CAREER_BOARD.calibration): the season-goal
   * curves were fitted on founded careers before the staging flags moved the
   * field, so the board states the chance measured for its stature,
   * difficulty and stage. Absent = the raw model chance.
   */
  cal?: CalibrationCell;
  /**
   * Club era (stage B, B1.4): a club season's menu and chances. The classic
   * calibration and goal rates were fitted on classic seasons (R297); since R451
   * (B4) a club season reads its own table, CAREER_BOARD.clubCalibration
   * (a missing cell: the raw model chance).
   */
  club?: ClubGoalInput | null;
}

export interface CalibrationCell {
  stature: ProfileKey;
  difficulty: CareerDifficulty;
  /** The board's first season (a takeover's first, a founded club's founding season). */
  first: boolean;
}

const logit = (p: number) => Math.log(p / (1 - p));

/**
 * The measured chance for a model chance: logit(p) = a + b·logit(model) (+ first
 * in a first season), fitted per stature × difficulty on BOARD_CAL (careerBoard.probe).
 */
export function calibratedChance(
  model: number,
  cell: CalibrationCell | undefined,
  table: Record<string, Record<string, { a: number; b: number; first: number }> | undefined> = B.calibration,
  shift = 0,
): number {
  if (!cell || !(model > 0)) return model;
  const row = table[cell.stature]?.[cell.difficulty];
  if (!row) return model;
  const x = logit(clamp(model, 0.01, 0.99));
  const z = row.a + row.b * x + (cell.first ? row.first : 0) + shift;
  return clamp(1 / (1 + Math.exp(-z)), 0.01, 0.99);
}

/** R451 (B4): a club goal's own correction on the club table's logit (CAREER_BOARD.clubGoalShift). */
function clubGoalShiftOf(spec: Pick<SeasonGoalSpec, "kind" | "count" | "place">): number {
  return B.clubGoalShift[`${spec.kind}:${spec.count}:${spec.place ?? ""}`] ?? 0;
}

/**
 * The chance a board states for a season goal: the measured record of that
 * goal for clubs of this stature and difficulty (CAREER_BOARD.goalRates),
 * shrunk toward the calibrated model (the prior). No record: the prior.
 */
export function measuredGoalChance(
  spec: Pick<SeasonGoalSpec, "kind" | "count" | "place">,
  prior: number,
  cell: CalibrationCell | undefined,
  rates: Record<string, Record<string, [number, number]> | undefined> = B.goalRates,
): number {
  if (!cell || !B.goalRatesOn) return prior; // rc4 F5 (R421): the record no longer outweighs the squad
  const rec = rates[`${cell.stature}/${cell.difficulty}`]?.[`${spec.kind}:${spec.count}:${spec.place ?? ""}`];
  if (!rec) return prior;
  return (rec[1] + B.goalRatesK * prior) / (rec[0] + B.goalRatesK);
}

/** Every season goal with its chance for this squad (Worlds goals out in a season without Worlds), the board's stated chance when a cell is given. */
export function ratedGoals(input: ObjectiveInput): SeasonGoalSpec[] {
  if (input.club) {
    return clubGoalCandidatesFor(input.club).map((c) => ({ ...c, chance: seasonGoalChance(c, input.level, input.cup, undefined, input.club) }))
      .filter((c) => Number.isFinite(c.chance) && c.chance > 0)
      .map((c) => ({ ...c, chance: round3(calibratedChance(c.chance, input.cal, B.clubCalibration, clubGoalShiftOf(c))), club: true }));
  }
  const noWorlds = worldsCancelledIn(input.seasonIndex);
  return SEASON_GOAL_CANDIDATES.filter((c) => !noWorlds || (c.kind !== "worldsQualify" && c.kind !== "worldsFinish"))
    .map((c) => ({ ...c, chance: seasonGoalChance(c, input.level, input.cup) }))
    .filter((c) => Number.isFinite(c.chance) && c.chance > 0)
    .map((c) => ({ ...c, chance: round3(measuredGoalChance(c, calibratedChance(c.chance, input.cal), input.cal)) }));
}

/** The goal nearest `aim` (the less ambitious on a tie), optionally under / over a chance. */
function nearest(pool: readonly SeasonGoalSpec[], aim: number, filter?: (c: SeasonGoalSpec) => boolean): SeasonGoalSpec | null {
  let best: SeasonGoalSpec | null = null;
  for (const c of pool) {
    if (filter && !filter(c)) continue;
    if (!best || Math.abs(c.chance - aim) < Math.abs(best.chance - aim) - 1e-9) best = c;
  }
  return best;
}

export type ChanceBand = "expected" | "reach" | "stretch" | "longShot";

/** The words a calibrated chance is shown in (CAREER_BOARD.bands). */
export function chanceBandOf(p: number, cuts: { expected: number; reach: number; stretch: number } = B.bands): ChanceBand {
  if (p >= cuts.expected) return "expected";
  if (p >= cuts.reach) return "reach";
  if (p >= cuts.stretch) return "stretch";
  return "longShot";
}

export function objectiveAimOf(pkg: PackageId, stature: ProfileKey, difficulty: CareerDifficulty): number {
  return clamp(
    B.baseAim + B.packages[pkg].aimShift + profileOf(stature).aimShift + (B.difficulty[difficulty]?.aimShift ?? 0),
    B.aimClamp.min,
    B.aimClamp.max,
  );
}

export interface PackageInput extends ObjectiveInput {
  stature: ProfileKey;
  difficulty: CareerDifficulty;
  /** The seasonal budget at ×1 (0 for a founded club's owners). */
  grantBase: number;
  budgetMult: number;
  weekWages: number;
  /**
   * rc.6 (ORGMODE E4): an established org's board asks about its tier's own
   * competitions (CAREER_BOARD.objectiveKinds), never a Community Cup nor more
   * than `objectiveMaxCount` regionals. Absent = the founded rules.
   */
  established?: boolean;
  /**
   * v2.2 MANDATE: an established org's demand level moves every aim by this (negative = harder),
   * inside CAREER_BOARD.aimClamp. Absent = 0 (a founded club never passes it).
   */
  demandShift?: number;
  /**
   * R451 (B3): last season's missed classification goal. The board does not ask it again when
   * another goal sits within `objectivePrefWindow` of the aim (the same impossible Regional Cup
   * title came back four seasons running).
   */
  avoid?: Pick<SeasonGoalSpec, "kind" | "count" | "place"> | null;
}

const sameGoal = (a: Pick<SeasonGoalSpec, "kind" | "count" | "place">, b: Pick<SeasonGoalSpec, "kind" | "count" | "place">) =>
  a.kind === b.kind && a.count === b.count && (a.place ?? 0) === (b.place ?? 0);

/** rc.6: the goals an established org's board may ask for (no cups, no more than objectiveMaxCount regionals). */
export function establishedPool(pool: readonly SeasonGoalSpec[]): SeasonGoalSpec[] {
  return pool.filter(
    (c) =>
      c.kind !== "cupFinal" &&
      c.kind !== "cupWin" &&
      !((c.kind === "regionalReach" || c.kind === "regionalFinish") && c.count > B.objectiveMaxCount),
  );
}

/** rc.6: the competitions a tier's board prefers for one plan ("kind" or "kind:place"). */
export function preferredKindsOf(stature: ProfileKey, pkg: PackageId): readonly string[] {
  return B.objectivePlanKinds[stature]?.[pkg] ?? B.objectiveKinds[stature] ?? [];
}

export function isPreferred(c: Pick<SeasonGoalSpec, "kind" | "place">, kinds: readonly string[]): boolean {
  return kinds.includes(c.kind) || (c.place !== undefined && kinds.includes(`${c.kind}:${c.place}`));
}

/** A preferred goal wins when its chance is within objectivePrefWindow of the aim; else the nearest of any kind. */
function pickFor(
  pool: readonly SeasonGoalSpec[],
  aim: number,
  kinds: readonly string[],
  filter?: (c: SeasonGoalSpec) => boolean,
): SeasonGoalSpec | null {
  const pref = nearest(pool, aim, (c) => (!filter || filter(c)) && isPreferred(c, kinds));
  if (pref && Math.abs(pref.chance - aim) <= B.objectivePrefWindow + 1e-9) return pref;
  return nearest(pool, aim, filter);
}

/** An aim moved by the demand level, kept inside the clamp (no shift: the aim as it was). */
function demandAim(aim: number, shift: number | undefined): number {
  return shift ? clamp(aim + shift, B.aimClamp.min, B.aimClamp.max) : aim;
}

/**
 * The three offers, cautious → ambitious: each objective nearest its aim,
 * and each strictly harder than the one before when the season has one.
 */
export function boardPackagesFor(input: PackageInput): BoardPackage[] {
  const established = input.established === true && input.stature !== "owners";
  const pool = established ? establishedPool(ratedGoals(input)) : ratedGoals(input);
  const patience = patienceOf(input.stature, input.difficulty);
  const avoid = established ? input.avoid ?? null : null;
  const pick = (pkg: PackageId, filter?: (c: SeasonGoalSpec) => boolean) => {
    if (!established) return nearest(pool, objectiveAimOf(pkg, input.stature, input.difficulty), filter);
    const aim = demandAim(objectiveAimOf(pkg, input.stature, input.difficulty), input.demandShift);
    const kinds = preferredKindsOf(input.stature, pkg);
    if (avoid) {
      const other = pickFor(pool, aim, kinds, (c) => (!filter || filter(c)) && !sameGoal(c, avoid));
      if (other && Math.abs(other.chance - aim) <= B.objectivePrefWindow + 1e-9) return other;
    }
    return pickFor(pool, aim, kinds, filter);
  };
  // Never an empty objective: a season with no rated goal (a squad that cannot play) asks to play a Sunday regional.
  // rc4 F5 (R422): in a club season that is a league seat (the club label), never a Sunday regional.
  let expected: SeasonGoalSpec = pick("expected") ?? { kind: "regionalReach" as const, count: 1, chance: 0.5, ...(input.club ? { club: true as const } : {}) };
  const easier = (than: SeasonGoalSpec) => (c: SeasonGoalSpec) => c.chance > than.chance + 0.02;
  const harder = (than: SeasonGoalSpec) => (c: SeasonGoalSpec) => c.chance < than.chance - 0.02;
  let cautious = pick("cautious", easier(expected));
  let ambitious = pick("ambitious", harder(expected));
  // rc4 integration: with the model's own chances (R421) the goal nearest the Expected aim can be the
  // season's easiest (a squad below its stature's aims) or its hardest (one far above). Then the three
  // plans named two goals. The Expected plan moves one goal the other way instead, so they stay three
  // different goals in order whenever the season has three; with fewer, a plan repeats as before.
  if (!cautious) {
    const next = pick("expected", harder(expected));
    if (next) [cautious, expected, ambitious] = [expected, next, pick("ambitious", harder(next))];
  } else if (!ambitious) {
    const next = pick("expected", easier(expected));
    if (next) [cautious, expected, ambitious] = [pick("cautious", easier(next)), next, expected];
  }
  const goal: Record<PackageId, SeasonGoalSpec> = { cautious: cautious ?? expected, expected, ambitious: ambitious ?? expected };
  return PACKAGE_IDS.map((id) => {
    const P = B.packages[id];
    return {
      id,
      objective: { ...goal[id] },
      grant: quantize(input.grantBase * input.budgetMult * P.grantMult + input.weekWages * P.upfrontWeeks),
      bonus: quantize(input.weekWages * P.bonusWeeks),
      hit: P.hit,
      miss: Math.round(P.miss * patience),
    };
  });
}

/** The stretch the season goal card shows beside the board's objective: harder by the goal model's gap. */
export function stretchFor(objective: SeasonGoalSpec, input: ObjectiveInput): SeasonGoalSpec | null {
  const pool = ratedGoals(input).filter((c) => c.chance <= objective.chance - CAREER_SEASON_GOAL.stretchGap + 1e-9);
  return nearest(pool, CAREER_SEASON_GOAL.stretchAim) ?? null;
}

// ---------------------------------------------------------------------------
// Secondary and legacy objectives
// ---------------------------------------------------------------------------

export function secondaryKindsFor(majorChance: number): SecondaryKind[] {
  const kinds: SecondaryKind[] = ["balance", "wages", "youth"];
  if (majorChance >= 0.3) kinds.push("homeCore");
  return kinds;
}

/** The season's secondary objective, drawn from the kinds the squad can be judged on (f: a seeded draw). */
export function secondaryFor(f: number, majorChance: number, wageRoom: number): BoardSecondary {
  const kinds = secondaryKindsFor(majorChance);
  const kind = kinds[Math.min(kinds.length - 1, Math.floor(f * kinds.length))];
  const value = kind === "wages" ? wageRoom : kind === "youth" ? B.secondary.youthAge : kind === "homeCore" ? B.secondary.homeStarters : 0;
  return { kind, value, met: null };
}

export interface SecondaryFacts {
  balance: number;
  weekWages: number;
  starterAges: number[];
  homeStarters: number;
  majorsQualified: number;
}

export function secondaryMet(s: BoardSecondary, facts: SecondaryFacts): boolean {
  switch (s.kind) {
    case "balance":
      return facts.balance >= 0;
    case "wages":
      return facts.weekWages <= s.value;
    case "youth":
      return facts.starterAges.some((a) => a < s.value);
    case "homeCore":
      return facts.majorsQualified >= 1 && facts.homeStarters >= s.value;
  }
}

/**
 * After a title the board adds a legacy objective (no penalty if missed):
 * defend the Worlds title, win two Majors, or win every Major of a season.
 */
export function legacyFor(last: { worlds: boolean; majors: number } | null, input: ObjectiveInput): BoardLegacy | null {
  if (!last || (!last.worlds && last.majors === 0)) return null;
  if (input.club) {
    // Club era: defend the Club Finale, or win London again (one Major a season).
    const spec: Omit<SeasonGoalSpec, "chance"> = last.worlds ? { kind: "worldsFinish", count: 1, place: 1 } : { kind: "majorFinish", count: 1, place: 1 };
    const chance = round3(calibratedChance(seasonGoalChance(spec, input.level, input.cup, undefined, input.club), input.cal, B.clubCalibration, clubGoalShiftOf(spec)));
    return { kind: last.worlds ? "defendWorlds" : "majorDouble", objective: { ...spec, chance, club: true }, met: null };
  }
  const noWorlds = worldsCancelledIn(input.seasonIndex);
  const kind: LegacyKind = last.worlds && !noWorlds ? "defendWorlds" : last.majors >= 2 ? "everyMajor" : "majorDouble";
  const spec: Omit<SeasonGoalSpec, "chance"> =
    kind === "defendWorlds"
      ? { kind: "worldsFinish", count: 1, place: 1 }
      : kind === "everyMajor"
        ? { kind: "majorFinish", count: 3, place: 1 }
        : { kind: "majorFinish", count: 2, place: 1 };
  const prior = calibratedChance(seasonGoalChance(spec, input.level, input.cup), input.cal);
  return { kind, objective: { ...spec, chance: round3(measuredGoalChance(spec, prior, input.cal)) }, met: null };
}

// ---------------------------------------------------------------------------
// Confidence
// ---------------------------------------------------------------------------

export function isProtected(board: BoardState, seasonIndex: number): boolean {
  return board.protectedUntil !== null && seasonIndex <= board.protectedUntil;
}

/** Apply one change with its reason (a loss × patience, then halved under a title's protection). Mutates. */
export function applyConfidence(
  board: BoardState,
  delta: number,
  reason: string,
  when: { seasonIndex: number; day: number },
  /** Losses × this (the stature's and difficulty's patience; 1 when the delta already carries it). */
  patience = 1,
): number {
  let d = Math.round(delta < 0 ? delta * patience : delta);
  if (d < 0 && isProtected(board, when.seasonIndex)) d = Math.round(d / 2);
  if (d === 0) return 0;
  const before = board.confidence;
  board.confidence = clamp(before + d, 0, 100);
  const applied = board.confidence - before;
  board.log.unshift({ seasonIndex: when.seasonIndex, day: when.day, delta: applied, reason, after: board.confidence });
  if (board.log.length > 40) board.log.length = 40;
  return applied;
}

/** May the board issue an ultimatum now? (the grace seasons, a title's protection, one at a time) */
export function ultimatumAllowed(board: BoardState, seasonIndex: number): boolean {
  const grace = board.kind === "owners" ? B.graceSeasons.owners : B.graceSeasons.board;
  return seasonIndex - board.startSeason >= grace && !isProtected(board, seasonIndex) && board.ultimatum?.status !== "open";
}

// ---------------------------------------------------------------------------
// Chances mid-season (checkpoints, missions)
// ---------------------------------------------------------------------------

/** The per-event chance behind a counted goal (its "all of them" chance, rooted). */
function perEventChance(spec: Pick<SeasonGoalSpec, "kind" | "place">, n: number, input: ObjectiveInput): number {
  if (input.club) {
    // Club era: only the Major goal counts two chances (London, a league top 6).
    const all = seasonGoalChance({ kind: spec.kind, count: n, place: spec.place }, input.level, input.cup, undefined, input.club);
    return all > 0 ? Math.pow(all, 1 / n) : 0;
  }
  const all = seasonGoalChance({ kind: spec.kind, count: n, place: spec.place }, input.level, input.cup);
  return all > 0 ? Math.pow(all, 1 / n) : 0;
}

function eventsOf(kind: SeasonGoalSpec["kind"], club?: boolean): number {
  // Club era: one league table; the Major goals are London and a league top 6.
  if (club) return kind === "majorQualify" ? 2 : 1;
  if (kind === "regionalReach" || kind === "regionalFinish") return REGIONAL_WEEKS.length;
  if (kind === "majorQualify" || kind === "majorFinish") return MAJOR_WEEKS.length;
  if (kind === "cupFinal" || kind === "cupWin") return CAREER_SEASON_GOAL.cupsPerSeason;
  return 1;
}

/** The objective's chance now, from its progress (done, chances left) — Worlds goals keep their start chance until decided. */
export function chanceNowOf(
  spec: SeasonGoalSpec,
  progress: { done: number; target: number; left: number; hit: boolean; out: boolean },
  input: ObjectiveInput,
): number {
  if (progress.hit) return 1;
  if (progress.out) return 0;
  const n = eventsOf(spec.kind, Boolean(spec.club));
  if (n <= 1) return spec.chance;
  const p = perEventChance(spec, n, input);
  const left = Math.min(progress.left, n);
  const now = binomialTail(left, progress.target - progress.done, p);
  return round3(spec.club ? now : calibratedChance(now, input.cal));
}

export function checkpointDelta(startChance: number, nowChance: number): number {
  return Math.round(clamp((nowChance - startChance) * B.checkpoint.scale, B.checkpoint.min, B.checkpoint.max));
}

/**
 * The ultimatum's mission over the season's events after `week`: a number of
 * Sunday regionals, top-8 regional finishes or Major berths, nearest
 * CAREER_BOARD.ultimatum.aim. Null when no event is left (never issued then).
 */
export function ultimatumMissionFor(week: number, input: ObjectiveInput): SeasonGoalSpec | null {
  if (input.club) return clubMissionFor(week, input, input.club);
  const regionals = REGIONAL_WEEKS.filter((w) => w >= week).length;
  const majors = MAJOR_WEEKS.filter((w) => w >= week).length;
  const pool: SeasonGoalSpec[] = [];
  const add = (kind: SeasonGoalSpec["kind"], left: number, place?: number) => {
    if (left <= 0) return;
    const p = perEventChance({ kind, place }, eventsOf(kind), input);
    for (let k = 1; k <= left; k++) {
      const spec: SeasonGoalSpec = { kind, count: k, chance: round3(calibratedChance(binomialTail(left, k, p), input.cal)) };
      if (place !== undefined) spec.place = place;
      if (spec.chance > 0) pool.push(spec);
    }
  };
  add("regionalReach", regionals);
  add("regionalFinish", regionals, 8);
  add("regionalFinish", regionals, 4);
  add("majorQualify", majors);
  return nearest(pool, B.ultimatum.aim);
}

/**
 * Club era (stage B, B1.4): the ultimatum's mission in a club season, over
 * the user's league matchdays left (played, or won: a matchday win is a
 * "top 8") and London while it is ahead. `missionProgressOf` reads it as it
 * is: a matchday is a regional-tier result, London the Major.
 */
function clubMissionFor(week: number, input: ObjectiveInput, club: ClubGoalInput): SeasonGoalSpec | null {
  const K = CAREER_CLUB.calendar;
  const rounds = clubLeagueRoundsFor(club.region);
  let matchdays = 0;
  for (let r = 1; r <= rounds; r++) if (clubLeagueWeekOf(r, club.region, Boolean(club.pyramid)) >= week) matchdays += 1;
  const londonLeft = week <= K.londonWeek ? 1 : 0;
  const { seat, matchdayWin, london: berth } = clubEventChancesOf(input.level, input.cup, club);
  const pool: SeasonGoalSpec[] = [];
  const add = (kind: SeasonGoalSpec["kind"], left: number, p: number, place?: number) => {
    for (let k = 1; k <= left; k++) {
      const spec: SeasonGoalSpec = { kind, count: k, chance: round3(binomialTail(left, k, p)), club: kind === "majorQualify" ? true : "matchday" };
      if (place !== undefined) spec.place = place;
      if (spec.chance > 0) pool.push(spec);
    }
  };
  add("regionalReach", matchdays, seat);
  add("regionalFinish", matchdays, seat * matchdayWin, 8);
  add("majorQualify", londonLeft, berth);
  return nearest(pool, B.ultimatum.aim);
}

const PLACE: Record<Placement, number> = {
  champion: 1, runner_up: 2, third: 3, fourth: 4, top4: 4, top6: 6, top8: 8, top12: 12, swiss_exit: 16,
};

/** How far the mission is: the user's results of the season from its week on. */
export function missionProgressOf(
  u: BoardUltimatum,
  results: readonly CompactEventResult[],
): { done: number; target: number } {
  const mine = results.filter((r) => r.seasonIndex === u.issuedSeason && r.week >= u.fromWeek && r.userPlacement !== undefined);
  const spec = u.objective;
  let done = 0;
  if (spec.kind === "regionalReach") done = mine.filter((r) => r.tier === "regional").length;
  else if (spec.kind === "regionalFinish") done = mine.filter((r) => r.tier === "regional" && PLACE[r.userPlacement!] <= (spec.place ?? 8)).length;
  else if (spec.kind === "majorQualify") done = mine.filter((r) => r.tier === "major").length;
  return { done: Math.min(done, spec.count), target: spec.count };
}

// ---------------------------------------------------------------------------
// Board creation
// ---------------------------------------------------------------------------

export function newBoardState(input: {
  kind: BoardState["kind"];
  stature: ProfileKey;
  startSeason: number;
  weekWages: number;
  grantBase: number;
  wageRoom: number;
  confidence?: number;
}): BoardState {
  return {
    kind: input.kind,
    stature: input.stature,
    startSeason: input.startSeason,
    confidence: input.confidence ?? B.confidence.start,
    log: [],
    budgetMult: 1,
    grantBase: input.grantBase,
    wageRoom: input.wageRoom,
    weekWages: input.weekWages,
    season: null,
    warnedSeason: null,
    ultimatum: null,
    protectedUntil: null,
    freeze: null,
    dismissedSeason: null,
  };
}

// ---------------------------------------------------------------------------
// rc.6 (ORGMODE E4): goal totals and the season brief
// ---------------------------------------------------------------------------

/** How many events of a goal's kind a season holds (the "of the 9 regionals" in its copy). */
export function goalTotalOf(kind: SeasonGoalSpec["kind"]): number {
  return eventsOf(kind);
}

/** The user's best finish of a season at an official event: Worlds first, then the Majors, then the regionals. */
export function bestFinishOf(results: readonly CompactEventResult[], seasonIndex: number): SeasonBrief["bestFinish"] {
  for (const tier of ["worlds", "major", "regional"] as const) {
    const places = results
      .filter((r) => r.seasonIndex === seasonIndex && r.tier === tier && r.userPlacement !== undefined)
      .map((r) => PLACE[r.userPlacement!]);
    if (places.length > 0) return { tier, place: Math.min(...places) };
  }
  return undefined;
}

export interface BriefInput {
  tier: Stature;
  /** The board's first season (a takeover, a new job). */
  firstSeason: boolean;
  /** Last season's board season (its objective and verdict), when it was this board's. */
  last: Pick<BoardSeason, "seasonIndex" | "offers" | "choice" | "met"> | null;
  /** A tier change at last season's review. */
  tierChange: TierChange | null;
  /** An ultimatum answered last season. */
  ultimatumSurvived: boolean;
  titles: { majors: number; worlds: boolean } | null;
  lastRegionalRank?: number;
  bestFinish?: SeasonBrief["bestFinish"];
}

/** Why the board asks what it asks: the first reason that holds, from the takeover down to last season's verdict. */
export function seasonBriefFor(input: BriefInput): SeasonBrief {
  const lastPkg = input.last?.choice ? input.last.offers.find((o) => o.id === input.last!.choice) : undefined;
  const facts: Omit<SeasonBrief, "reason"> = {
    tier: input.tier,
    ...(lastPkg ? { lastObjective: { ...lastPkg.objective } } : {}),
    ...(input.lastRegionalRank ? { lastRegionalRank: input.lastRegionalRank } : {}),
    ...(input.bestFinish ? { bestFinish: input.bestFinish } : {}),
  };
  if (input.firstSeason || !input.last) return { reason: "takeover", ...facts };
  if (input.tierChange) {
    const up = STANDING_ORDER.indexOf(input.tierChange.to) > STANDING_ORDER.indexOf(input.tierChange.from);
    return { reason: up ? "promoted" : "relegated", ...facts };
  }
  if (input.titles && (input.titles.majors > 0 || input.titles.worlds)) {
    return { reason: "title", ...facts, majors: input.titles.majors, worlds: input.titles.worlds };
  }
  if (input.ultimatumSurvived) return { reason: "ultimatumSurvived", ...facts };
  return { reason: input.last.met ? "met" : "missed", ...facts };
}

const STANDING_ORDER: readonly Stature[] = ["underdog", "mid", "contender", "elite"];
