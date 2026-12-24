/**
 * Road to Worlds — DEV-03 training packages (rc.34, docs/TRAINING-CONTRACT.md,
 * Gate 3a approved 30/10: decisions 1–7 A).
 *
 * Pure rules, no React, no RNG cursor (only `derivedFloat` for stable
 * per-entity defaults). The flow (`store/careerTraining.ts`) runs them day
 * by day; the Training screen, HQ's block and the coach hire card read the
 * same functions, so a number shown is the number that runs:
 *  - T1 the period grid (`periodOfDay`);
 *  - T2 / R471 what a day's session does to one player (`sessionEffectFor`)
 *    and what his week averages (`packageEffectFor`); the peak stays DEV-01's;
 *  - T3 scrim levels, weekdays, the weekly diminishing pay and wear;
 *  - T4 a coach's three attributes and their effects (`coachProfileOf`), his
 *    growth (`coachAfterSeason`);
 *  - T5 the coach's proposal (`coachProposalFor`).
 */

import { CAREER_COACH_MARKET, CAREER_GAME_PLAN, CAREER_PLAN, CAREER_SCRIM, CAREER_WEEK } from "@/config/balance";
import type { StatKey } from "../types";
import { DAYS_PER_SEASON, dayOfWeekOf, firstDayOfWeek } from "./calendar";
import { NO_LESSON, type StyleLesson } from "./gamePlan";
import { derivedFloat } from "./seeds";
import { cleanWeek, coachWeekFor, countOf, objectiveOfWeek, repeatShareOn, scrimDaysOfWeek, WEEK_LENGTH, weekFromPackage } from "./trainingWeek";
import type {
  CoachState,
  PlayerTweak,
  ScheduledScrim,
  ScrimLevel,
  TrainingAim,
  TrainingObjective,
  TrainingPackage,
  TrainingSession,
  TrainingWorkload,
} from "./types";

export const OBJECTIVES: readonly TrainingObjective[] = ["development", "preparation", "recovery"];
export const WORKLOADS: readonly TrainingWorkload[] = ["light", "normal", "heavy"];
export const SCRIM_LEVELS: readonly ScrimLevel[] = ["easy", "even", "hard"];

const clamp = (n: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, n));
const round2 = (n: number): number => Math.round(n * 100) / 100;

// ---------------------------------------------------------------------------
// T1 — the period
// ---------------------------------------------------------------------------

export interface TrainingPeriod {
  /** 0-based index inside the season. */
  index: number;
  startDay: number;
  endDay: number;
  /** Periods in a season (8 on the grid, 3 by split). */
  count: number;
}

function buildPeriods(mode: "grid" | "split"): TrainingPeriod[] {
  if (mode === "split") {
    const starts = CAREER_PLAN.splitStartWeeks.map((w) => firstDayOfWeek(w));
    return starts.map((startDay, i) => ({
      index: i,
      startDay,
      endDay: i + 1 < starts.length ? starts[i + 1] - 1 : DAYS_PER_SEASON,
      count: starts.length,
    }));
  }
  const len = Math.max(7, CAREER_PLAN.periodDays);
  const count = Math.ceil(DAYS_PER_SEASON / len);
  return Array.from({ length: count }, (_, i) => ({
    index: i,
    startDay: i * len + 1,
    endDay: Math.min(DAYS_PER_SEASON, (i + 1) * len),
    count,
  }));
}

const PERIODS: Record<"grid" | "split", TrainingPeriod[]> = { grid: buildPeriods("grid"), split: buildPeriods("split") };

/** Every period of a season under the configured mode (decision 1-A grid; 1-B by split). */
export function periodsOfSeason(mode: "grid" | "split" = CAREER_PLAN.periodMode): TrainingPeriod[] {
  return PERIODS[mode];
}

/** The period a season day belongs to. */
export function periodOfDay(day: number, mode: "grid" | "split" = CAREER_PLAN.periodMode): TrainingPeriod {
  const all = PERIODS[mode];
  const d = clamp(day, 1, DAYS_PER_SEASON);
  return all.find((p) => d >= p.startDay && d <= p.endDay) ?? all[all.length - 1];
}

// ---------------------------------------------------------------------------
// T4 — the coach's three attributes
// ---------------------------------------------------------------------------

export interface CoachTrainingProfile {
  id: string;
  name: string;
  quality: number;
  experience: number;
  specialty: TrainingObjective;
  /** Quality → focus efficiency: the share of a package's effect that lands. */
  efficiency: number;
  /** v2.0 (C1): the part of `efficiency` his background adds (an ex-pro, a career professional; 0 for a generic coach). */
  sourceEdge: number;
  /** Experience → plan quality: the share his own plan lands when he runs it alone. */
  planQuality: number;
  /** Experience → recovery: the share of wear he takes off. */
  wearCut: number;
  bonusType: StatKey;
  ceiling: number;
  source: CoachState["source"];
}

/** Focus efficiency for a coach quality (null = no coach: CAREER_PLAN.coach.coachless). */
export function coachEfficiencyFor(quality: number | null, source?: CoachState["source"]): number {
  const c = CAREER_PLAN.coach;
  if (quality === null) return c.coachless;
  // v2.0 (C1): a hired coach never lands less than `hiredFloor` (DEV-03), and his background adds to his quality.
  const lo = Math.max(c.efficiencyRange[0], c.hiredFloor);
  return round2(clamp(c.efficiencyAt60 + (quality - 60) * c.efficiencyPerPoint + coachSourceEdgeFor(source), lo, c.efficiencyRange[1]));
}

/** v2.0 (C1): the focus efficiency a coach's background adds (CAREER_PLAN.coach.sourceEfficiency). */
export function coachSourceEdgeFor(source: CoachState["source"] | undefined): number {
  return source ? (CAREER_PLAN.coach.sourceEfficiency[source] ?? 0) : 0;
}

/**
 * v2.0 (C1): the share of a package a coach lands — his efficiency, × his
 * plan quality when he runs the plan alone, never below `hiredFloor`; no
 * coach = `coachless`. The one reading every package effect uses.
 */
export function coachStrengthOf(coach: Pick<CoachTrainingProfile, "efficiency" | "planQuality"> | null, unsupervised = false): number {
  const c = CAREER_PLAN.coach;
  if (!coach) return c.coachless;
  return Math.max(c.hiredFloor, coach.efficiency * (unsupervised ? coach.planQuality : 1));
}

/** Plan quality for an experience (seasons): 0.85 at 0, +0.015 a season, at most 1. */
export function planQualityFor(experience: number): number {
  const c = CAREER_PLAN.coach;
  return round2(Math.min(1, c.planQualityBase + c.planQualityPerExperience * Math.max(0, experience)));
}

/** The share of wear an experienced coach takes off. */
export function coachWearCutFor(experience: number): number {
  const c = CAREER_PLAN.coach;
  return round2(Math.min(c.wearCutMax, c.wearCutPerExperience * Math.max(0, experience)));
}

/** A stable 0..1 per coach id (no career seed: a hired coach carries only his id). */
const coachFloat = (id: string, what: string): number => derivedFloat(0, `coach:${what}:${id}`);

/** T8: a coach hired before rc.34 — experience from his source (an ex-pro's playing years). */
export function defaultCoachExperience(coach: Pick<CoachState, "id" | "source">): number {
  if (coach.source === "real") return CAREER_COACH_MARKET.exPro.experience;
  const [lo, hi] = CAREER_COACH_MARKET.generated.standard.experience;
  return lo + Math.floor(coachFloat(coach.id, "exp") * (hi - lo + 1));
}

/** T8: a coach hired before rc.34 — a rolled specialty, stable per id. */
export function defaultCoachSpecialty(coach: Pick<CoachState, "id">): TrainingObjective {
  return OBJECTIVES[Math.floor(coachFloat(coach.id, "spec") * OBJECTIVES.length) % OBJECTIVES.length];
}

/** T4: the quality a coach can grow to (his quality + a stable 3–8, never above the max). */
export function defaultCoachCeiling(coach: Pick<CoachState, "id" | "overall">): number {
  const g = CAREER_COACH_MARKET.growth;
  const [lo, hi] = g.ceilingRoom;
  const room = lo + Math.floor(coachFloat(coach.id, "ceil") * (hi - lo + 1));
  return Math.min(g.ceilingMax, Math.max(coach.overall, Math.round(coach.overall + room)));
}

/** T4: a coach's training profile — every effect his card prints. Null = no coach. */
export function coachProfileOf(coach: CoachState | null | undefined): CoachTrainingProfile | null {
  if (!coach) return null;
  const experience = coach.experience ?? defaultCoachExperience(coach);
  return {
    id: coach.id,
    name: coach.name,
    quality: coach.overall,
    experience,
    specialty: coach.specialty ?? defaultCoachSpecialty(coach),
    efficiency: coachEfficiencyFor(coach.overall, coach.source),
    sourceEdge: coachSourceEdgeFor(coach.source),
    planQuality: planQualityFor(experience),
    wearCut: coachWearCutFor(experience),
    bonusType: coach.bonusType,
    ceiling: coach.ceiling ?? defaultCoachCeiling(coach),
    source: coach.source,
  };
}

/** The buff level a coach quality prints ("~" / "+" / "++", market.ts's rule). */
export function coachBonusLevelFor(quality: number): string {
  return quality >= 85 ? "++" : quality >= 75 ? "+" : "~";
}

/**
 * T4 growth (at the rollover, the coach in post): +experience; quality
 * +0.5, or +1 when most of the season's periods ran his specialty, up to his
 * personal ceiling. Nothing else moves (his wage stays the deal he signed).
 */
export function coachAfterSeason(coach: CoachState, matchedMost: boolean): CoachState {
  const g = CAREER_COACH_MARKET.growth;
  const prof = coachProfileOf(coach)!;
  const step = matchedMost ? g.qualityPerSeasonMatched : g.qualityPerSeason;
  const quality = Math.round(Math.min(prof.ceiling, Math.max(coach.overall, coach.overall + step)) * 10) / 10;
  return {
    ...coach,
    overall: quality,
    experience: prof.experience + g.experiencePerSeason,
    specialty: prof.specialty,
    ceiling: prof.ceiling,
    bonusLevel: coachBonusLevelFor(quality),
  };
}

// ---------------------------------------------------------------------------
// T2 / R471 — what a session does to one player
// ---------------------------------------------------------------------------

export interface PackageEffect {
  /** The session rate × DEV-01's base (≥ 1; 1 = the base). */
  sessionMult: number;
  /** The same session at the coachless strength — the coach's share is the difference. */
  coachlessMult: number;
  /** The share of a plain day's growth the day pays (a rest day less). */
  growthShare: number;
  /** Attribute offset growth per training-week. */
  offsets: Partial<Record<StatKey, number>>;
  /** DEV-01's decline × this (rest). */
  declineMult: number;
  /** Scrim XP and chemistry × this (a coach who prepares). */
  scrimMult: number;
  /** Wear points × this. */
  wearMult: number;
  /** Wear points a week (before wearMult): the load's. */
  wearPerWeek: number;
  /** Wear points this session adds by itself (rest: below 0). */
  wearFlat: number;
  /** What it teaches of the game plan, in full sessions per axis. */
  lesson: StyleLesson;
  /** The strength the lesson lands at (the coach's × the load). */
  lessonStrength: number;
  /** A player told to rest: the base, no scrim, no wear, nothing learnt. */
  rest: boolean;
}

export const BASE_EFFECT: PackageEffect = Object.freeze({
  sessionMult: 1,
  coachlessMult: 1,
  growthShare: 1,
  offsets: Object.freeze({}) as Partial<Record<StatKey, number>>,
  declineMult: 1,
  scrimMult: 1,
  wearMult: 1,
  wearPerWeek: 0,
  wearFlat: 0,
  lesson: NO_LESSON,
  lessonStrength: 0,
  rest: false,
}) as PackageEffect;

/** The specialty a session belongs to: a coach is stronger on his own (CAREER_PLAN.coach.specialtyBoost). */
export const SESSION_SPECIALTY: Record<TrainingSession, TrainingObjective> = {
  develop: "development",
  style: "preparation",
  plays: "preparation",
  scrim: "preparation",
  study: "preparation",
  rest: "recovery",
};

/**
 * rc.36 (front T2, CAREER_PLAN.payout): the session multiplier paid along the
 * way for a plan running at `mult` — alongShare of it, never under the base
 * (×1): the rest is held for the cycle's completion.
 */
export function paidSessionMultFor(mult: number): number {
  return Math.max(1, mult * CAREER_PLAN.payout.alongShare);
}

/** The tweak that applies to a player (none = he follows the squad). */
export function tweakOf(pkg: TrainingPackage | null, playerId: string): PlayerTweak | null {
  return pkg?.tweaks?.[playerId] ?? null;
}

export interface EffectOpts {
  /** The coach runs his own plan alone: it lands at his plan quality. */
  unsupervised?: boolean;
  /** The attribute this player works on when none is set for him (`gamePlan.planFocusFor`). */
  autoFocus?: StatKey;
}

/** The strength a coach lands a kind of session at: his efficiency, × his specialty when it is his. */
export function sessionStrengthOf(kind: TrainingSession, coach: CoachTrainingProfile | null, unsupervised = false): number {
  const spec = coach && coach.specialty === SESSION_SPECIALTY[kind] ? 1 + CAREER_PLAN.coach.specialtyBoost : 1;
  return coachStrengthOf(coach, unsupervised) * spec;
}

const round4 = (n: number): number => Math.round(n * 10000) / 10000;

/**
 * R471: what the session of weekday `dow` (1 = Monday … 5 = Friday) does for
 * one player under this coach. The k-th session of a kind in the week lands
 * `CAREER_WEEK.repeatShare[k]`.
 */
export function sessionEffectFor(
  pkg: TrainingPackage | null,
  coach: CoachTrainingProfile | null,
  playerId: string,
  dow: number,
  opts: EffectOpts = {},
): PackageEffect {
  const week = pkg ? weekOfPackage(pkg) : null;
  const kind = week?.[dow - 1];
  if (!pkg || !week || !kind) return BASE_EFFECT;
  const tweak = tweakOf(pkg, playerId);
  if (tweak?.rest) return { ...BASE_EFFECT, offsets: {}, rest: true, wearMult: 0 };
  const load = CAREER_PLAN.workloads[tweak?.workload ?? pkg.workload] ?? CAREER_PLAN.workloads.normal;
  const share = repeatShareOn(week, dow);
  const strength = sessionStrengthOf(kind, coach, opts.unsupervised);
  const W = CAREER_WEEK;
  const boost = kind === "develop" ? W.developBoost * share * load.boostScale : 0;
  const offsets: Partial<Record<StatKey, number>> = {};
  const focus = tweak?.focus ?? opts.autoFocus;
  if (kind === "develop" && focus) offsets[focus] = round4(W.developOffsetPerWeek * share);
  const scrim = CAREER_GAME_PLAN.learn.scrimShare;
  const lesson: StyleLesson =
    kind === "style" ? { game: share, plays: 0 } : kind === "plays" ? { game: 0, plays: share } : kind === "scrim" ? { game: share * scrim, plays: share * scrim } : NO_LESSON;
  return {
    sessionMult: round4(1 + boost * strength),
    coachlessMult: round4(1 + boost * CAREER_PLAN.coach.coachless),
    growthShare: kind === "rest" ? W.restGrowth : kind === "study" ? W.studyGrowth : 1,
    offsets,
    declineMult: kind === "rest" ? W.restDecline : 1,
    scrimMult: coach?.specialty === "preparation" ? 1 + CAREER_PLAN.coach.specialtyBoost : 1,
    wearMult: round4((1 - load.wearCut) * (1 - (coach?.wearCut ?? 0)) * (coach?.specialty === "recovery" ? 1 / (1 + CAREER_PLAN.coach.specialtyBoost) : 1)),
    wearPerWeek: load.wearPerWeek,
    wearFlat: kind === "rest" ? W.restWear : 0,
    lesson,
    lessonStrength: round4(strength * load.boostScale),
    rest: false,
  };
}

/**
 * What a whole week does for one player, as an average day: the hire card, the
 * reports and the growth estimates read it; the days themselves run
 * `sessionEffectFor`.
 */
export function packageEffectFor(
  pkg: TrainingPackage | null,
  coach: CoachTrainingProfile | null,
  playerId: string,
  opts: EffectOpts = {},
): PackageEffect {
  if (!pkg) return BASE_EFFECT;
  const days = Array.from({ length: WEEK_LENGTH }, (_, i) => sessionEffectFor(pkg, coach, playerId, i + 1, opts));
  if (days[0].rest) return days[0];
  const mean = (pick: (d: PackageEffect) => number) => round4(days.reduce((s, d) => s + pick(d), 0) / days.length);
  const offsets: Partial<Record<StatKey, number>> = {};
  for (const d of days) for (const [k, v] of Object.entries(d.offsets) as [StatKey, number][]) offsets[k] = round4((offsets[k] ?? 0) + v / days.length);
  return {
    ...days[0],
    sessionMult: mean((d) => d.sessionMult * d.growthShare),
    coachlessMult: mean((d) => d.coachlessMult * d.growthShare),
    growthShare: 1,
    offsets,
    declineMult: mean((d) => d.declineMult),
    wearFlat: mean((d) => d.wearFlat),
    lesson: { game: mean((d) => d.lesson.game), plays: mean((d) => d.lesson.plays) },
  };
}

/** How much faster a coach's session lands than one without a coach, in percent (the hire card). */
export function sessionEdgePct(kind: TrainingSession, coach: CoachTrainingProfile | null, unsupervised = false): number {
  return Math.round((sessionStrengthOf(kind, coach, unsupervised) / CAREER_PLAN.coach.coachless - 1) * 100);
}

/**
 * The objective's headline effect in percent for a coach (the hire card, HQ's
 * coach line): what a full session of his kind adds — growth on a develop
 * day, learning speed over no coach, wear he takes off.
 */
export function objectiveEffectPct(objective: TrainingObjective, coach: CoachTrainingProfile | null): number {
  if (objective === "development") return Math.round(CAREER_WEEK.developBoost * sessionStrengthOf("develop", coach) * 100);
  if (objective === "preparation") return sessionEdgePct("style", coach);
  return Math.round((coach?.wearCut ?? 0) * 100);
}

// ---------------------------------------------------------------------------
// T3 — scrims
// ---------------------------------------------------------------------------

/** "The coach picks": the level his proposal would run for this objective. */
export function resolveScrimLevel(pkg: Pick<TrainingPackage, "scrimLevel" | "objective">): ScrimLevel {
  if (pkg.scrimLevel !== "auto") return pkg.scrimLevel;
  return CAREER_PLAN.proposal[pkg.objective].scrimLevel as ScrimLevel;
}

/** A plan's week (a plan saved before R471 reads the week it stood for). */
export function weekOfPackage(pkg: Pick<TrainingPackage, "week" | "objective" | "scrimsPerWeek">): TrainingSession[] {
  return cleanWeek(pkg.week) ?? weekFromPackage(pkg);
}

/** The weekdays (1 = Mon … 5 = Fri) a plan's scrims run on. */
export function scrimDaysOf(pkg: Pick<TrainingPackage, "week" | "objective" | "scrimsPerWeek"> | null | undefined): readonly number[] {
  return pkg ? scrimDaysOfWeek(weekOfPackage(pkg)) : [];
}

/** Existing bookings move forward to a legal practice day; never replay a past session. */
export function rescheduleScrimDays(bookings: readonly ScheduledScrim[], today: number): ScheduledScrim[] {
  const out: ScheduledScrim[] = [];
  for (const booking of [...bookings].sort((a, b) => a.day - b.day)) {
    if (booking.day <= today) continue;
    let day = booking.day;
    while (day <= DAYS_PER_SEASON && (!CAREER_SCRIM.weekdays.includes(dayOfWeekOf(day)) || out.some(s => s.day === day && s.oppRef === booking.oppRef))) day++;
    if (day <= DAYS_PER_SEASON) out.push({ ...booking, day });
  }
  return out.sort((a, b) => a.day - b.day);
}

/** The k-th (0-based) package scrim of a week pays this share (100 / 60 / 30 %). */
export function scrimWeekShare(k: number): number {
  const w = CAREER_SCRIM.package.weekShare;
  return w[Math.min(Math.max(0, k), w.length - 1)] ?? 0;
}

/**
 * T3: one package scrim's XP in training-week equivalents — the level's
 * weeks × the week's diminishing share × the opponent's field quality × the
 * package's scrim multiplier (preparation). The flow, the projection and the
 * probe read this one function.
 */
export function scrimXpWeeksFor(level: ScrimLevel, k: number, quality: number, scrimMult: number): number {
  return CAREER_SCRIM.levels[level].xpWeeks * scrimWeekShare(k) * quality * scrimMult;
}

/** T3: the cap on a period's scrim XP, as a multiple of its session gain (25 % of the total → 1/3). */
export function scrimCapRatio(): number {
  return CAREER_PLAN.scrimCapShare / Math.max(1e-6, 1 - CAREER_PLAN.scrimCapShare);
}

/**
 * The scrim opponent for a level: orgs inside the level's gap band first
 * (nearest its centre), else the one nearest the band; a stable float
 * rotates among the three best so the sparring varies.
 */
export function prioritizeScrimVariety<T extends { ref: string }>(
  candidates: readonly T[],
  playedThisWeek: ReadonlySet<string>,
  rotationFloat: number,
): readonly T[] {
  const fresh = candidates.filter(c => !playedThisWeek.has(c.ref));
  return fresh.length > 0 && rotationFloat >= CAREER_SCRIM.weeklyRematchChance ? fresh : candidates;
}

export function pickScrimOpponent(
  cands: readonly { ref: string; gap: number }[],
  level: ScrimLevel,
  f: number,
): string | null {
  const [lo, hi] = CAREER_SCRIM.levels[level].gap;
  const mid = (lo + hi) / 2;
  const dist = (g: number) => (g < lo ? lo - g : g > hi ? g - hi : 0);
  const sorted = [...cands].sort(
    (a, b) => dist(a.gap) - dist(b.gap) || Math.abs(a.gap - mid) - Math.abs(b.gap - mid) || a.ref.localeCompare(b.ref),
  );
  const inBand = sorted.filter((c) => dist(c.gap) === 0);
  const pool = inBand.length > 0 ? inBand.slice(0, 3) : sorted.slice(0, 1);
  if (pool.length === 0) return null;
  return pool[Math.min(pool.length - 1, Math.floor(f * pool.length))].ref;
}

/** Decision 6-A: the pre-event unavailability chance a period's squad wear adds (≤ wear.chanceMax). */
export function unavailabilityAddFor(wear: number, periodDays: number): number {
  const w = CAREER_PLAN.wear;
  const perNominal = Math.max(0, wear) * (w.nominalDays / Math.max(1, periodDays));
  return Math.round(Math.min(w.chanceMax, w.chancePerPoint * perNominal) * 10000) / 10000;
}

// ---------------------------------------------------------------------------
// Packages
// ---------------------------------------------------------------------------

/** A plan with every field inside its range (tweaks without a known player id are kept — the flow prunes). */
export function sanitizePackage(pkg: Partial<TrainingPackage> | null | undefined): TrainingPackage {
  const objective = OBJECTIVES.includes(pkg?.objective as TrainingObjective) ? (pkg!.objective as TrainingObjective) : "development";
  const week = cleanWeek(pkg?.week) ?? weekFromPackage({ objective, scrimsPerWeek: Number(pkg?.scrimsPerWeek ?? 0) || 0 });
  const workload = WORKLOADS.includes(pkg?.workload as TrainingWorkload) ? (pkg!.workload as TrainingWorkload) : "normal";
  const scrimLevel =
    pkg?.scrimLevel === "auto" || SCRIM_LEVELS.includes(pkg?.scrimLevel as ScrimLevel)
      ? (pkg!.scrimLevel as ScrimLevel | "auto")
      : "auto";
  const tweaks: Record<string, PlayerTweak> = {};
  for (const [id, t] of Object.entries(pkg?.tweaks ?? {})) {
    if (!t) continue;
    const clean: PlayerTweak = {};
    if (t.rest) clean.rest = true;
    else {
      if (t.focus) clean.focus = t.focus;
      if (t.workload && WORKLOADS.includes(t.workload)) clean.workload = t.workload;
    }
    if (Object.keys(clean).length > 0) tweaks[id] = clean;
  }
  return {
    week,
    objective: objectiveOfWeek(week),
    focus: "balanced",
    workload,
    scrimsPerWeek: countOf(week, "scrim"),
    scrimLevel,
    ...(Object.keys(tweaks).length > 0 ? { tweaks } : {}),
  };
}

export type ProposalReason = "default" | "event" | "wear";

/**
 * T5 / R471: the week the coach plans, or the one the screen suggests without
 * him: `trainingWeek.coachWeekFor`, lighter and against easier opponents when
 * the squad is worn.
 */
export function coachProposalFor(input: {
  bigEvent: boolean;
  /** The last report's wear (starters' average). */
  lastWear: number;
  gameFit: number;
  playsFit: number;
  prep?: "study" | "rest" | null;
  focus?: TrainingAim;
}): { package: TrainingPackage; reasonKey: ProposalReason } {
  const P = CAREER_PLAN.proposal;
  const tired = input.lastWear >= P.recoveryWearAt;
  const reasonKey: ProposalReason = tired ? "wear" : input.bigEvent ? "event" : "default";
  const row = tired ? P.recovery : input.bigEvent ? P.preparation : P.development;
  const week = coachWeekFor({ gameFit: input.gameFit, playsFit: input.playsFit, tired, bigEvent: input.bigEvent, prep: input.prep ?? null, ...(input.focus ? { focus: input.focus } : {}) });
  return {
    package: sanitizePackage({ week, workload: row.workload as TrainingWorkload, scrimLevel: row.scrimLevel as ScrimLevel }),
    reasonKey,
  };
}
