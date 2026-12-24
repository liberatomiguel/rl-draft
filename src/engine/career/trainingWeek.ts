/**
 * The training week (R471): Monday to Friday, one session a day, repeated
 * until the manager (or the coach who plans it) changes it. It replaces the
 * 28-day packages of DEV-03: growing the players and learning the club's game
 * plan are the two things a week can buy, and every day goes to one of them.
 *
 *  - develop: every player grows faster and works on his own attribute;
 *  - style / plays: the squad learns that half of the game plan (gamePlan.ts);
 *  - scrim: a practice series, a little of everything;
 *  - study: club seasons only, the full report on the week's opponent;
 *  - rest: less growth, less wear, and a slower decline for the older ones.
 *
 * Pure rules, no save, no RNG. What a session does to one player is
 * `training.sessionEffectFor`; the days run in store/careerTraining.ts.
 */

import { CAREER_WEEK as W } from "@/config/balance";
import type { TrainingAim, TrainingObjective, TrainingPackage, TrainingSession } from "./types";

export const SESSIONS: readonly TrainingSession[] = ["develop", "style", "plays", "scrim", "study", "rest"];
export const WEEK_LENGTH = W.default.length;
export const DEFAULT_WEEK: readonly TrainingSession[] = W.default;

/** The sessions a season offers: the opponent study belongs to club seasons (there every week has one opponent to read). */
export function sessionsFor(clubSeason: boolean): readonly TrainingSession[] {
  return clubSeason ? SESSIONS : SESSIONS.filter((s) => s !== "study");
}

export function countOf(week: readonly TrainingSession[], kind: TrainingSession): number {
  return week.filter((s) => s === kind).length;
}

/** The session of a weekday (1 = Monday; null at the weekend). */
export function sessionOn(week: readonly TrainingSession[] | undefined, dayOfWeek: number): TrainingSession | null {
  return week?.[dayOfWeek - 1] ?? null;
}

/** The share a day's session lands: the first of its kind in the week in full, the next ones less. */
export function repeatShareOn(week: readonly TrainingSession[], dayOfWeek: number): number {
  const kind = week[dayOfWeek - 1];
  const before = week.slice(0, dayOfWeek - 1).filter((s) => s === kind).length;
  return W.repeatShare[Math.min(before, W.repeatShare.length - 1)] ?? 0;
}

/** The weekdays the week's scrims run on. */
export function scrimDaysOfWeek(week: readonly TrainingSession[] | undefined): readonly number[] {
  return (week ?? []).flatMap((s, i) => (s === "scrim" ? [i + 1] : []));
}

/** What a week is mostly for (the coach's specialty and the reports read it). */
export function objectiveOfWeek(week: readonly TrainingSession[]): TrainingObjective {
  if (countOf(week, "rest") >= 2) return "recovery";
  return countOf(week, "develop") >= 2 ? "development" : "preparation";
}

/** A week of five known sessions, or null. */
export function cleanWeek(week: unknown): TrainingSession[] | null {
  if (!Array.isArray(week) || week.length !== WEEK_LENGTH) return null;
  return week.every((s) => SESSIONS.includes(s as TrainingSession)) ? ([...week] as TrainingSession[]) : null;
}

/** A 28-day package from before R471 as a week: what it was for, with its scrims. */
export function weekFromPackage(pkg: Pick<TrainingPackage, "objective" | "scrimsPerWeek">): TrainingSession[] {
  const scrims = Math.min(2, Math.max(0, Math.round(pkg.scrimsPerWeek)));
  const base = [...(W.fromObjective[pkg.objective] ?? W.default)] as TrainingSession[];
  let have = countOf(base, "scrim");
  // The objective's own week, with the scrims the old plan asked for on its last days.
  for (let i = 0; i < base.length && have > scrims; i++) if (base[i] === "scrim") { base[i] = "develop"; have -= 1; }
  for (let i = base.length - 1; i >= 0 && have < scrims; i--) if (base[i] === "develop" && countOf(base, "develop") > 1) { base[i] = "scrim"; have += 1; }
  return base;
}

export const TRAINING_FOCUSES: readonly TrainingAim[] = ["growth", "balanced", "plan"];

/** The week a focus repeats with nobody to plan it. */
export function weekOfFocus(focus: TrainingAim): TrainingSession[] {
  return [...(W.focus[focus] ?? W.default)] as TrainingSession[];
}

export interface CoachWeekInput {
  /** What the manager wants from the training (absent = balanced). */
  focus?: TrainingAim;
  /** The trio's proficiency in the club's game style and plays (0 to 1). */
  gameFit: number;
  playsFit: number;
  /** The squad's wear is high: he gives a day off. */
  tired: boolean;
  /** A Major, Worlds, London or the Finale is close: sharper weeks, less growth. */
  bigEvent: boolean;
  /** Club seasons: what the week's opponent calls for (null = nothing). */
  prep: "study" | "rest" | null;
}

/**
 * The week a coach plans (and the one the screen suggests without him): the
 * standard week, with a day moved to the half of the plan the squad knows
 * least, back to growth once it knows both well, a rest day when it is worn,
 * and the week's opponent in a club season. The focus leans it: growth gives
 * the better known half's day to the players, the game plan takes the days of
 * growth until the squad is fluent.
 */
export function coachWeekFor(input: CoachWeekInput): TrainingSession[] {
  const week = [...W.default] as TrainingSession[];
  const styleWeaker = input.gameFit <= input.playsFit;
  const weaker: TrainingSession = styleWeaker ? "style" : "plays";
  const stronger: TrainingSession = styleWeaker ? "plays" : "style";
  const low = Math.min(input.gameFit, input.playsFit);
  const friday = week.length - 1;
  if (input.focus === "growth") {
    week[week.indexOf(stronger)] = "develop";
  } else if (input.focus === "plan") {
    week[friday] = weaker;
    if (low < W.coach.fluentAt) week[0] = stronger;
  } else if (low >= W.coach.fluentAt) week[week.indexOf(stronger)] = "develop";
  else if (low < W.coach.learnAt || input.bigEvent) week[friday] = weaker;
  if (input.tired || input.prep === "rest") week[friday] = "rest";
  if (input.prep === "study") week[0] = "study";
  return week;
}

/** True when both weeks hold the same sessions on the same days. */
export function sameWeek(a: readonly TrainingSession[] | undefined, b: readonly TrainingSession[] | undefined): boolean {
  return Boolean(a && b) && a!.length === b!.length && a!.every((s, i) => s === b![i]);
}
