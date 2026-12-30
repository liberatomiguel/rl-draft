/**
 * Road to Worlds — the training flows (DEV-03 rc.34, docs/TRAINING-CONTRACT.md;
 * R471: the training week).
 *
 * The rules live in `engine/career/training.ts` (what a session does) and
 * `trainingWeek.ts` (the week); this module runs them on a career save:
 *  - the plan is a week of five sessions that repeats until somebody changes
 *    it: the manager (`setTrainingPackageFlow`), or whoever plans it for him
 *    each Monday (`weekPlannerOf`: the coach, or the staff on Easy);
 *  - the days are calendar-true and idempotent (`plan.lastSessionDay` /
 *    `lastScrimDay`: a reload, Skip, the autoplay or +1 day all reach the same
 *    save, and no day runs twice). A day grows the players AND teaches the
 *    club's game plan (`gamePlan.learnDay`);
 *  - the 28-day period is only the report's window: it is filed once at its
 *    boundary and the plan runs on;
 *  - the views (the projection "from the function that runs it", the coach
 *    hire card's impact).
 *
 * Never imports careerFlow (careerFlow imports this): the news line and the
 * scrim series are built here with the same id scheme. Everything mutating
 * takes a DRAFT save (the caller cloned it); flows return `{ save, error }`.
 */

import { CAREER_CALENDAR, CAREER_DEV, CAREER_GAME_PLAN, CAREER_PLAN, CAREER_SAVE, CAREER_SCOUT, CAREER_SCRIM, CAREER_TRAINING, TOURNAMENT, CAREER_STAFF } from "@/config/balance";
import { DAYS_PER_SEASON, clubPyramidOf, dayOfWeekOf, officialEventDefsForWeek, seasonModelOf, unofficialOfferFor, weekAt, weekOfDay, type SeasonModel } from "@/engine/career/calendar";
import { clubFieldRefsFor } from "@/engine/career/clubEra";
import { endlessOffer } from "./endlessFlow";
import { majorFieldFor, worldsFieldFor } from "@/engine/career/careerResults";
import { ageOf, fieldQualityFor, growthCtxOf, growthModelOf, phaseTagFor, trainDay, trainWeek } from "@/engine/career/development";
import { presetTrainingModeOf } from "@/engine/career/difficulty";
import { gearTrainingBonus, staffOn } from "@/engine/career/economy";
import { gamePlanOf, learnDay, learnSeries, planFitOf, planFocusFor } from "@/engine/career/gamePlan";
import { deriveSeed, derivedFloat, streams } from "@/engine/career/seeds";
import {
  BASE_EFFECT,
  coachAfterSeason,
  coachProfileOf,
  coachProposalFor,
  objectiveEffectPct,
  packageEffectFor,
  periodOfDay,
  pickScrimOpponent,
  prioritizeScrimVariety,
  resolveScrimLevel,
  rescheduleScrimDays,
  sanitizePackage,
  scrimCapRatio,
  scrimDaysOf,
  scrimWeekShare,
  scrimXpWeeksFor,
  sessionEdgePct,
  sessionEffectFor,
  unavailabilityAddFor,
  weekOfPackage,
  type CoachTrainingProfile,
  type PackageEffect,
  type TrainingPeriod,
} from "@/engine/career/training";
import { DEFAULT_WEEK, sessionOn, weekOfFocus } from "@/engine/career/trainingWeek";
import { isLocalRef, localSceneRefs, localTeamName, localTeamOffset } from "@/engine/career/localScene";
import { LINEUP_SEATS, localTeamFor, orgTeamFor, userTeamFor } from "@/engine/career/worldSim";
import { simulateSeries } from "@/engine/match";
import { createRng } from "@/lib/rng";
import { deliverNews } from "@/engine/career/communications";
import type {
  CareerDifficulty,
  CareerSave,
  CoachState,
  PlayerTweak,
  ScoutLevel,
  ScrimLevel,
  ScrimLogEntry,
  SquadPlayer,
  TrainingMode,
  TrainingAim,
  TrainingObjective,
  TrainingPackage,
  TrainingPeriodPlayer,
  TrainingPlan,
  TrainingSession,
  TrainingState,
  TrainingSummary,
} from "@/engine/career/types";
import type { StatKey } from "@/engine/types";
import { clubPrepGrowth, coachPrepOf } from "./clubPrepFlow"; // club-prep

const round2 = (n: number): number => Math.round(n * 100) / 100;
const round4 = (n: number): number => Math.round(n * 10000) / 10000;

// ---------------------------------------------------------------------------
// Small helpers (careerFlow's own are private; same id scheme)
// ---------------------------------------------------------------------------

function nextSeq(save: CareerSave): number {
  save.seq = (save.seq ?? 0) + 1;
  return save.seq;
}

/** A training news line (priority 1 by default: the feed, never a toast — T7). */
function pushTrainingNews(
  save: CareerSave,
  titleKey: string,
  params?: Record<string, string | number>,
  priority: 0 | 1 | 2 = 1,
): void {
  deliverNews(save, {
    type: "training",
    priority,
    titleKey,
    ...(params ? { params } : {}),
  });
}

const squadShort = (save: CareerSave): boolean => save.squad.length < LINEUP_SEATS;

function approxUserRating(save: CareerSave): number {
  const starters = save.squad.filter((p) => save.starterIds.includes(p.id));
  return starters.reduce((s, p) => s + p.overall, 0) / LINEUP_SEATS;
}

/** The squad's team rating as it scrims (bootcamp edge left out) — the scrim levels' yardstick. */
function squadTeamRatingOf(save: CareerSave): number {
  try {
    return userTeamFor({
      identity: save.identity,
      squad: save.squad,
      starterIds: save.starterIds,
      coach: save.coach,
      gear: save.finances.gear,
      bootcampSharp: 0,
      seasonIndex: save.clock.seasonIndex,
      careerSeed: save.careerSeed,
      difficulty: save.difficulty,
      fx: save.world.fx,
      unavailablePlayerId: null,
    }).team.rating.total;
  } catch {
    return approxUserRating(save);
  }
}

/** The fielded trio's chemistry (percent) — the summary's squad line. */
export function teamChemistryOf(save: CareerSave): number {
  if (save.squad.length === 0) return 0;
  try {
    const { team } = userTeamFor({
      identity: save.identity,
      squad: save.squad,
      starterIds: save.starterIds,
      coach: save.coach,
      gear: save.finances.gear,
      bootcampSharp: 0,
      seasonIndex: save.clock.seasonIndex,
      careerSeed: save.careerSeed,
      difficulty: save.difficulty,
      fx: save.world.fx,
      unavailablePlayerId: null,
    });
    return Math.round(team.chemistry.percent);
  } catch {
    return 0;
  }
}

/** The starters, as far as the squad fills the seats. */
const startersOf = (save: CareerSave): SquadPlayer[] => save.squad.filter((p) => save.starterIds.includes(p.id));

/** The trio's proficiency in the club's game plan now (0 to 1 an axis). */
export function squadPlanFitOf(save: CareerSave): { game: number; plays: number } {
  return planFitOf(startersOf(save), save.identity);
}

// ---------------------------------------------------------------------------
// State: defaults, creation, the load repair
// ---------------------------------------------------------------------------

/** A new career's training state: the preset's delegation (decision 3-A). */
export function initialTrainingState(difficulty: CareerDifficulty, modeOverride?: TrainingMode): TrainingState {
  const mode = modeOverride ?? presetTrainingModeOf(difficulty);
  return {
    mode,
    repeat: CAREER_PLAN.repeatByMode[mode] ?? false,
    userPackage: null,
    plan: null,
    proposal: null,
    history: [],
    reportSeen: "",
  };
}

/** Read-only default for a save the repair has not touched yet (manual, the base). */
const EMPTY_STATE: TrainingState = Object.freeze({
  mode: "manual",
  repeat: true,
  userPackage: null,
  plan: null,
  proposal: null,
  history: [],
}) as TrainingState;

/** The career's training state (never null: an unrepaired save reads the base). */
export function trainingOf(save: Pick<CareerSave, "training">): TrainingState {
  return save.training ?? EMPTY_STATE;
}

/**
 * rc.34 (T8): the one-time load repair, run by migrateSaveToV5 on every load
 * next to the economy's (idempotent; persist version 3 and saveVersion 5
 * unchanged). A save from before rc.34 gets its training state and starts the
 * running period on DEV-01's base — no package, no overall jump, today's
 * session (already run by rc.33's tick) never runs twice. Its mode: the
 * preset's delegation when it delegated training (prefs.autoTrain), else
 * "I set it". Its per-player focus / intensity are kept as the tweaks the
 * first package it builds is offered (`carryTweaks`); the week's drill
 * expires with its week; a hired coach keeps his quality and reads his
 * experience from his source (`training.coachProfileOf`).
 */
export function repairTrainingOnLoad(save: CareerSave): void {
  save.scheduledScrims = rescheduleScrimDays(save.scheduledScrims ?? [], save.clock.day);
  if (save.training !== undefined) {
    normaliseTrainingState(save);
    return;
  }
  if (!save.clock || !Array.isArray(save.squad) || !save.finances || !save.world) return;
  const mode: TrainingMode = presetTrainingModeOf(save.difficulty);
  const carry: Record<string, PlayerTweak> = {};
  for (const p of save.squad) {
    const tweak: PlayerTweak = {};
    if (p.trainingFocus && p.trainingFocus !== "auto" && p.trainingFocus !== "balanced") tweak.focus = p.trainingFocus;
    if (p.trainingIntensity === "light" || p.trainingIntensity === "heavy") tweak.workload = p.trainingIntensity;
    if (Object.keys(tweak).length > 0) carry[p.id] = tweak;
  }
  save.training = {
    ...initialTrainingState(save.difficulty, mode),
    ...(Object.keys(carry).length > 0 ? { carryTweaks: carry } : {}),
  };
  normaliseTrainingState(save);
  if (save.phase === "ended") return;
  save.news ??= [];
  // The running period opens on the base: today's session already ran (rc.33's tick).
  openPlan(save, periodOfDay(save.clock.day), { repaired: true });
}

/**
 * A report's stable key — what `reportSeen` stores. rc.36 (front T2): keyed by
 * the period's first day ("season:dDay"), not its index: an rc.35 save files
 * 14-day periods and the 28-day grid reuses their indexes in the same season
 * (its period 1 would read as rc.35's, already seen). rc.35's "season:index"
 * is re-keyed on load (`normaliseTrainingState`).
 */
export function reportKeyOf(s: Pick<TrainingSummary, "seasonIndex" | "startDay">): string {
  return `${s.seasonIndex}:d${s.startDay}`;
}

/** rc.35's key ("season:index") — read only to re-key an older save. */
const LEGACY_REPORT_KEY = /^\d+:\d+$/;

/**
 * rc.35 (front T): the load repair's idempotent half for a save that already
 * has a training state. rc.34's delegation modes ("coach" / "approve") become
 * the preset's meaning (Easy auto, Normal recommend, Hard manual) — a hired
 * coach runs the plan whatever the mode; a proposal left waiting is dropped
 * (the plan it held keeps the base, or the coach's plan when he is there);
 * `reportSeen` is stamped with the newest filed report, so no old report
 * pops after the update. Running it twice changes nothing.
 */
function normaliseTrainingState(save: CareerSave): void {
  const t = save.training!;
  const modes: readonly string[] = ["auto", "recommend", "manual"];
  if (!modes.includes(t.mode as string)) {
    t.mode = presetTrainingModeOf(save.difficulty);
    t.repeat = CAREER_PLAN.repeatByMode[t.mode] ?? true;
  }
  if (t.delegatedFrom !== undefined) delete t.delegatedFrom;
  t.proposal = null;
  if (t.reportSeen === undefined) t.reportSeen = t.history[0] ? reportKeyOf(t.history[0]) : "";
  // rc.36 (front T2): rc.35's "season:index" key → "season:dDay" (the newest
  // summary it names; none = the newest filed, so nothing old pops).
  if (LEGACY_REPORT_KEY.test(t.reportSeen)) {
    const seen = t.history.find((h) => `${h.seasonIndex}:${h.periodIndex}` === t.reportSeen) ?? t.history[0];
    t.reportSeen = seen ? reportKeyOf(seen) : "";
  }
  normaliseWeek(save);
}

/**
 * R471, the same idempotent half: a plan saved as a 28-day package reads as
 * the week it stood for, a period with nothing running gets the standing week
 * (a week always runs now), and each player's own work moves out of the
 * package, so it survives whoever plans the next one.
 */
function normaliseWeek(save: CareerSave): void {
  const t = save.training!;
  if (t.tweaks === undefined) {
    const kept = t.plan?.package?.tweaks ?? t.userPackage?.tweaks ?? t.carryTweaks;
    t.tweaks = kept ? structuredClone(kept) : {};
  }
  delete t.carryTweaks;
  if (t.userPackage) t.userPackage = sanitizePackage(t.userPackage);
  const plan = t.plan;
  if (!plan || (plan.package && plan.package.week)) return;
  if (!plan.package) plan.author = t.userPackage ? "user" : "base";
  plan.package = withTweaks(t, plan.package ?? standingPackageOf(t));
  recomputePlan(save);
}

/** The week that runs when nobody has set one: five standard sessions (CAREER_WEEK.default). */
export const STANDARD_PACKAGE: TrainingPackage = Object.freeze(sanitizePackage({ week: [...DEFAULT_WEEK], workload: "normal", scrimLevel: "auto" })) as TrainingPackage;

/** The week a focus repeats with nobody to plan it. */
function focusPackage(focus: TrainingAim | undefined): TrainingPackage {
  return !focus || focus === "balanced" ? STANDARD_PACKAGE : sanitizePackage({ week: weekOfFocus(focus), workload: "normal", scrimLevel: "auto" });
}

/** The manager's own week, or the one his focus stands for. */
function standingPackageOf(t: Pick<TrainingState, "userPackage" | "focus">): TrainingPackage {
  return t.userPackage ?? focusPackage(t.focus);
}

/** A plan with every player's own work on it (`TrainingState.tweaks`). */
function withTweaks(t: Pick<TrainingState, "tweaks">, pkg: TrainingPackage): TrainingPackage {
  return sanitizePackage({ ...pkg, tweaks: t.tweaks });
}

/**
 * Who plans the week, every Monday: the coach in post or, on the preset that
 * runs training by itself (Easy, `TrainingMode` "auto"), the staff; the
 * manager when he has set a week of his own (`TrainingState.coachPlans` off)
 * or has nobody to leave it to.
 */
export function weekPlannerOf(save: Pick<CareerSave, "coach" | "training">): "coach" | "auto" | "manager" {
  const t = trainingOf(save);
  if (!(t.coachPlans ?? CAREER_PLAN.coachPlansByDefault)) return "manager";
  if (save.coach) return "coach";
  return t.mode === "auto" ? "auto" : "manager";
}

/** A hired coach plans the weeks. */
export function coachPlansOf(save: Pick<CareerSave, "coach" | "training">): boolean {
  return weekPlannerOf(save) === "coach";
}

/** The best week for the squad now, inside the focus: the coach plans by it, and without him it is the suggestion. */
export function recommendedPackageOf(save: CareerSave, focus: TrainingAim | undefined = trainingOf(save).focus): { package: TrainingPackage; reasonKey: "default" | "event" | "wear" } {
  const fit = squadPlanFitOf(save);
  return coachProposalFor({
    bigEvent: bigEventAhead(save),
    lastWear: wearNowOf(save),
    gameFit: fit.game,
    playsFit: fit.plays,
    prep: save.coach ? coachPrepOf(save) : null,
    ...(focus ? { focus } : {}),
  });
}

/** R472: the week this focus would run now: planned by whoever can, else the one that repeats. */
export function focusPackageOf(save: CareerSave, focus: TrainingAim): TrainingPackage {
  const t = trainingOf(save);
  const planned = weekPlannerOf({ coach: save.coach, training: { ...t, coachPlans: true } }) !== "manager";
  return withTweaks(t, planned ? recommendedPackageOf(save, focus).package : focusPackage(focus));
}

/** The week the screen suggests: a coach's, else the best one (Easy, Normal); Hard without a coach suggests none. */
export function recommendedPlanOf(save: CareerSave): TrainingPackage | null {
  if (!save.coach && trainingOf(save).mode === "manual") return null;
  return recommendedPackageOf(save).package;
}

/**
 * rc.35 (front T): the newest filed report the manager has not seen — the
 * results modal (once per finished cycle; survives a reload: the seen key is
 * in the save). Null when there is none, or the career ended. rc.36: only a
 * period a plan ran in is a report (a period on the base is filed quietly),
 * and only one newer than the last seen.
 */
export function trainingReportOf(save: CareerSave): TrainingSummary | null {
  const t = save.training;
  if (!t || save.phase === "ended") return null;
  for (const h of t.history) {
    if (t.reportSeen === reportKeyOf(h)) return null;
    if (h.package && h.players.length > 0) return h;
  }
  return null;
}

/** rc.35: the manager saw the results modal — never again for that report (nor older ones). */
export function acknowledgeTrainingReportFlow(input: CareerSave): TrainingFlowResult {
  const t = input.training;
  const last = t?.history[0];
  if (!t || !last || t.reportSeen === reportKeyOf(last)) return { save: input };
  const save = clone(input);
  save.training!.reportSeen = reportKeyOf(last);
  return { save };
}

// ---------------------------------------------------------------------------
// The period lifecycle
// ---------------------------------------------------------------------------

function snapshotPlayer(p: SquadPlayer, joinedDay?: number): TrainingPeriodPlayer {
  return {
    name: p.name,
    overallStart: round4(p.overall),
    offsetsStart: { ...p.attrOffsets },
    ...(joinedDay !== undefined ? { joinedDay } : {}),
    sessions: 0,
    scrims: 0,
    series: 0,
    seriesGain: 0,
    coachShare: 0,
    declined: 0,
    wear: 0,
  };
}

/** The plan's entry for a squad player — a signing joins the plan (and the summary says so, f4/f7). */
function entryOf(save: CareerSave, plan: TrainingPlan, p: SquadPlayer): TrainingPeriodPlayer {
  let e = plan.players[p.id];
  if (!e) {
    e = snapshotPlayer(p, save.clock.day);
    plan.players[p.id] = e;
    plan.notes.push({ key: "joined", params: { player: p.name } });
    recomputePlan(save);
  }
  return e;
}

/** A Major or Worlds (club seasons: London or the Finale) this week or the next one. */
function bigEventAhead(save: CareerSave): boolean {
  const model: SeasonModel = seasonModelOf(save);
  const week = weekOfDay(save.clock.day);
  for (let w = week; w <= Math.min(CAREER_CALENDAR.weeksPerSeason, week + 1); w++) {
    const kind = weekAt(w, model).kind;
    if (kind === "major" || kind === "worlds" || kind === "london" || kind === "finale") return true;
  }
  return false;
}

/** The squad's wear: this period's so far, or the last one's while this one is a week old. */
function wearNowOf(save: CareerSave): number {
  const mean = (ws: number[]) => (ws.length > 0 ? ws.reduce((s, w) => s + w, 0) / ws.length : 0);
  const t = trainingOf(save);
  const plan = t.plan;
  const now = plan ? mean(startersOf(save).map((p) => plan.players[p.id]?.wear ?? 0)) : 0;
  const fresh = !plan || save.clock.day - plan.startDay < CAREER_CALENDAR.daysPerWeek;
  return Math.max(now, fresh ? mean(t.history[0]?.players.map((p) => p.wear) ?? []) : 0);
}

/**
 * Opens the report's window for `period`. The training itself does not start
 * or stop here: the week that ran keeps running (R471), and a planner decides
 * the next one at Monday's session (`planWeekIfDue`).
 */
function openPlan(save: CareerSave, period: TrainingPeriod, opts: { repaired?: boolean } = {}): void {
  const t = save.training!;
  const day = save.clock.day;
  const planner = opts.repaired ? "manager" : weekPlannerOf(save);
  t.tweaks ??= {};
  t.proposal = null;
  const pkg = withTweaks(t, planner === "manager" ? standingPackageOf(t) : recommendedPackageOf(save).package);
  const players: Record<string, TrainingPeriodPlayer> = {};
  for (const p of save.squad) players[p.id] = snapshotPlayer(p);
  t.plan = {
    seasonIndex: save.clock.seasonIndex,
    periodIndex: period.index,
    startDay: opts.repaired ? period.startDay : Math.max(period.startDay, Math.min(period.endDay, day)),
    endDay: period.endDay,
    package: pkg,
    author: planner !== "manager" ? planner : t.userPackage ? "user" : "base",
    packageFromDay: day,
    // A repaired save already trained today under rc.33's tick (T8: never twice).
    lastSessionDay: opts.repaired ? day : day - 1,
    lastScrimDay: opts.repaired ? day : day - 1,
    coaches: [],
    players,
    scrims: {},
    chemStart: teamChemistryOf(save),
    fitStart: squadPlanFitOf(save),
    wearProjected: 0,
    scrimCap: {},
    notes: [],
  };
  recomputePlan(save);
}

/** The planner's Monday (or his first day): this week's sessions, from the squad's state and the week's match. Once a week. */
function planWeekIfDue(save: CareerSave): void {
  const t = save.training!;
  const plan = t.plan;
  const planner = weekPlannerOf(save);
  if (!plan || planner === "manager") return;
  const key = `${save.clock.seasonIndex}:${weekOfDay(save.clock.day)}`;
  if (t.plannedWeek === key) return;
  t.plannedWeek = key;
  const { package: pkg, reasonKey } = recommendedPackageOf(save);
  if (reasonKey !== "default") {
    const note = reasonKey === "event" ? "coachEvent" : "coachWear";
    if (planner === "coach" && !plan.notes.some((n) => n.key === note)) noteTraining(save, note);
  }
  plan.package = withTweaks(t, pkg);
  plan.author = planner;
  recomputePlan(save);
}

/** A season's worth of training-weeks: a probe large enough to read the caps' whole room (seasonRoomFor spreads by weeks). */
const CAP_PROBE_WEEKS = CAREER_CALENDAR.weeksPerSeason;

/**
 * rc.36 (front T2, CAREER_PLAN.payout): the held gain lands — `amount`
 * overall, inside the same caps a tick obeys today (his real peak, the
 * season's room; read with a cap-sized `trainWeek` probe, so DEV-01's rules
 * stay the only ones). No aging, no offsets. Returns what landed.
 */
function landHeldGain(save: CareerSave, p: SquadPlayer, amount: number): number {
  if (!(amount > 1e-6)) return 0;
  const room = trainWeek(p, {
    seasonIndex: save.clock.seasonIndex,
    coachOverall: null,
    gearBonus: 0,
    trainingWeekBonus: false,
    splitGained: p.gainedThisSplit,
    seasonGained: p.gainedThisSeason,
    weeks: CAP_PROBE_WEEKS,
    ...growthCtxOf(save),
  }).gained;
  const pay = round4(Math.max(0, Math.min(amount, room)));
  if (pay <= 0) return 0;
  p.overall = Math.min(99, round4(p.overall + pay));
  p.gainedThisSplit = round4(p.gainedThisSplit + pay);
  p.gainedThisSeason = round4(p.gainedThisSeason + pay);
  return pay;
}

/**
 * rc.36: what a cycle held back lands at its end (`completion`, for the
 * summary). R471 holds nothing: this pays a save that was mid-cycle. Called
 * once, by `closePlan`: the entry's pool is emptied as it pays.
 */
function payCycleCompletion(save: CareerSave, plan: TrainingPlan): Record<string, number> {
  const paid: Record<string, number> = {};
  for (const p of save.squad) {
    const e = plan.players[p.id];
    if (!e || !(e.held && e.held > 0)) continue;
    const landed = landHeldGain(save, p, e.held);
    e.held = 0;
    if (landed > 0) paid[p.id] = landed;
  }
  return paid;
}

/**
 * T7: file the running period (once — rc.36: keyed by season and its first
 * day, since rc.35's 14-day indexes recur in a 28-day season) and clear it.
 * rc.36: a cycle that ran to its end pays its held gain first, so `after`
 * includes it.
 */
function closePlan(save: CareerSave): void {
  const t = save.training;
  const plan = t?.plan;
  if (!t || !plan) return;
  t.plan = null;
  t.proposal = null;
  if (t.history.some((h) => h.seasonIndex === plan.seasonIndex && h.startDay === plan.startDay)) return;
  const completion = payCycleCompletion(save, plan);
  const players = save.squad
    .filter((p) => plan.players[p.id])
    .map((p) => {
      const e = plan.players[p.id];
      const attrs: Partial<Record<StatKey, number>> = {};
      for (const k of Object.keys(p.attrOffsets) as StatKey[]) {
        const d = round2((p.attrOffsets[k] ?? 0) - (e.offsetsStart[k] ?? 0));
        if (Math.abs(d) >= 0.01) attrs[k] = d;
      }
      return {
        id: p.id,
        name: p.name,
        before: round2(e.overallStart),
        after: round2(p.overall),
        attrs,
        sessions: round2(e.sessions),
        scrims: round2(e.scrims),
        series: e.series,
        seriesGain: round2(e.seriesGain),
        coachShare: round2(e.coachShare),
        declined: round2(e.declined),
        wear: round2(Math.max(0, e.wear)),
        ...(e.unavailable ? { unavailable: true } : {}),
        ...(e.joinedDay !== undefined ? { joined: true } : {}),
        ...(completion[p.id] ? { completion: round2(completion[p.id]) } : {}),
      };
    });
  const summary: TrainingSummary = {
    seasonIndex: plan.seasonIndex,
    periodIndex: plan.periodIndex,
    startDay: plan.startDay,
    endDay: plan.endDay,
    package: plan.package,
    author: plan.author,
    players,
    scrims: plan.scrims,
    chemStart: plan.chemStart,
    chemEnd: teamChemistryOf(save),
    ...(plan.fitStart ? { fitStart: plan.fitStart, fitEnd: squadPlanFitOf(save) } : {}),
    coaches: plan.coaches
      .filter((c) => c.id !== "none")
      .map((c) => ({ name: c.name, days: c.days, share: round2(c.share) })),
    notes: plan.notes.slice(0, 8),
  };
  t.history.unshift(summary);
  if (t.history.length > CAREER_PLAN.historySize) t.history.length = CAREER_PLAN.historySize;
  const gains = players.map((p) => ({ name: p.name, gain: round2(p.after - p.before) }));
  const avg = gains.length > 0 ? round2(gains.reduce((s, g) => s + g.gain, 0) / gains.length) : 0;
  const best = [...gains].sort((a, b) => b.gain - a.gain)[0];
  pushTrainingNews(save, "trainingPeriod", {
    objective: plan.package?.objective ?? "base",
    n: plan.periodIndex + 1,
    avg: avg.toFixed(1),
    player: best?.name ?? "",
    gain: best ? best.gain.toFixed(1) : "0",
  });
}

/**
 * The day hook (careerFlow.processDayArrival, first thing): on a new period
 * (or a new season) file the last one and open this one. Idempotent: the
 * same day twice changes nothing.
 */
export function trainingDayStart(save: CareerSave): void {
  if (!save.training) save.training = initialTrainingState(save.difficulty);
  if (save.phase === "ended") return;
  const t = save.training;
  const week = weekOfDay(save.clock.day);
  if (!t.weekly || t.weekly.seasonIndex !== save.clock.seasonIndex || t.weekly.week !== week) t.weekly = { seasonIndex: save.clock.seasonIndex, week, players: Object.fromEntries(save.squad.map(p => [p.id, { overall: p.overall, name: p.name }])), chemistry: teamChemistryOf(save), fit: squadPlanFitOf(save) };
  const day = save.clock.day;
  const plan = t.plan;
  // rc.36 (front T2): the plan's own window decides (an rc.35 14-day cycle runs
  // to its end inside the 28-day grid, then the grid's period opens from today).
  if (plan && plan.seasonIndex === save.clock.seasonIndex && day >= plan.startDay && day <= plan.endDay) return;
  if (plan) closePlan(save);
  openPlan(save, periodOfDay(day));
}

/**
 * The rollover hook (careerFlow.rolloverToNextSeason, before the squad ages):
 * period 8's summary is filed at the rollover (T6), and the coach in post
 * grows (T4): +experience, quality +0.5 — +1 when most of the season's
 * periods ran his specialty — up to his ceiling. rc.34 review: only when he
 * worked days of this season's sessions.
 */
export function trainingSeasonEnd(save: CareerSave): void {
  if (!save.training) return;
  const season = save.clock.seasonIndex;
  // Once per season: a second call finds the plan already filed (no second growth).
  const filing = save.training.plan !== null;
  closePlan(save);
  if (filing && save.coach) {
    const prof = coachProfileOf(save.coach)!;
    const ran = save.training.history.filter((h) => h.seasonIndex === season);
    // rc.34 review: only a coach who worked this season grows (his days on the season's
    // plans) — one hired in the season review or on its last day grew after zero days.
    const name = save.coach.name;
    const days = ran.reduce((n, h) => n + h.coaches.filter((c) => c.name === name).reduce((d, c) => d + c.days, 0), 0);
    if (days <= 0) return;
    const matched = ran.filter((h) => h.package?.objective === prof.specialty && h.coaches.some((c) => c.name === name)).length;
    save.coach = coachAfterSeason(save.coach, ran.length > 0 && matched * 2 > ran.length);
  }
}

// ---------------------------------------------------------------------------
// Running the plan: sessions and the package's scrims
// ---------------------------------------------------------------------------

/** Who runs the plan right now: the coach's own plan lands at his plan quality (experience). */
function unsupervisedOf(_t: TrainingState, plan: TrainingPlan): boolean {
  return plan.author === "coach";
}

/** The attribute a player works on while he has none set: what the club's plan asks most of him. */
export function autoFocusOf(save: CareerSave, p: SquadPlayer): StatKey {
  return planFocusFor(p, gamePlanOf(save.identity, startersOf(save)));
}

/** What the running week does for a player, as an average day. */
export function playerEffectOf(save: CareerSave, playerId: string): PackageEffect {
  const t = trainingOf(save);
  const plan = t.plan;
  const p = save.squad.find((x) => x.id === playerId);
  if (!plan?.package) return BASE_EFFECT;
  return packageEffectFor(plan.package, coachProfileOf(save.coach), playerId, { unsupervised: unsupervisedOf(t, plan), ...(p ? { autoFocus: autoFocusOf(save, p) } : {}) });
}


function coachEntry(plan: TrainingPlan, coach: CoachState | null): TrainingPlan["coaches"][number] {
  const id = coach?.id ?? "none";
  let e = plan.coaches.find((c) => c.id === id);
  if (!e) {
    e = { id, name: coach?.name ?? "", days: 0, share: 0 };
    plan.coaches.push(e);
  }
  return e;
}

/** Today's committed-week share and Training Week bonus — processDayArrival's own rule. */
function todaysWeekPlan(save: CareerSave): { share: number; bonus: boolean } {
  const prep = save.pendingEventDef !== null;
  const kind = weekAt(weekOfDay(save.clock.day), seasonModelOf(save)).kind;
  return { share: prep ? CAREER_TRAINING.matchPrepShare : 1, bonus: (kind === "open" || kind === "preseason") && !prep };
}

/**
 * Today's session (Mon to Fri), once: DEV-01's base × what the day's session
 * does for each player, his attribute, a slower decline on a rest day, and
 * what the day teaches of the game plan. The coach's share (the gain above
 * the coachless rate) and the wear go on the plan. An event week trains the
 * players at half (`todaysWeekPlan`); the tactics are taught in full.
 */
export function runTrainingSession(save: CareerSave): void {
  const dow = dayOfWeekOf(save.clock.day);
  if (dow > CAREER_TRAINING.trainingDaysPerWeek) return;
  trainingDayStart(save);
  const t = save.training!;
  const plan = t.plan;
  if (!plan || plan.lastSessionDay >= save.clock.day) return;
  planWeekIfDue(save);
  plan.lastSessionDay = save.clock.day;
  noteSessionRan(save, dow);
  const { share, bonus } = todaysWeekPlan(save);
  const coach = coachProfileOf(save.coach);
  const unsupervised = unsupervisedOf(t, plan);
  const ce = coachEntry(plan, save.coach);
  ce.days += 1;
  const gearBonus = gearTrainingBonus(save.finances.gear);
  const growth = clubPrepGrowth(save, growthCtxOf(save)); // club-prep
  const gamePlan = gamePlanOf(save.identity, startersOf(save));
  for (const p of save.squad) {
    const fx = sessionEffectFor(plan.package, coach, p.id, dow, { unsupervised, autoFocus: planFocusFor(p, gamePlan) });
    const e = entryOf(save, plan, p);
    const ctx = {
      seasonIndex: save.clock.seasonIndex,
      coachOverall: null,
      gearBonus,
      trainingWeekBonus: bonus,
      splitGained: p.gainedThisSplit,
      seasonGained: p.gainedThisSeason,
      ...growth,
      aging: true,
      packageMult: fx.sessionMult * fx.growthShare,
      offsetGrowth: fx.offsets,
      declineMult: fx.declineMult,
    };
    const res = trainDay(p, ctx, share);
    if (coach && fx.sessionMult > fx.coachlessMult + 1e-9) {
      const alt = trainDay(p, { ...ctx, packageMult: fx.coachlessMult * fx.growthShare }, share);
      const coachGain = Math.max(0, res.gained - alt.gained);
      e.coachShare = round4(e.coachShare + coachGain);
      ce.share = round4(ce.share + coachGain);
    }
    e.sessions = round4(e.sessions + res.gained);
    e.cycleGain = round4((e.cycleGain ?? 0) + res.gained);
    e.declined = round4(e.declined + res.declined);
    e.wear = round4(Math.max(0, e.wear + (fx.wearPerWeek * fx.wearMult * share) / CAREER_TRAINING.trainingDaysPerWeek + fx.wearFlat));
    const know = learnDay(p, gamePlan, fx.lesson, fx.lessonStrength);
    Object.assign(p, res.player);
    p.styleKnow = know;
    revealPhaseByTraining(save, p);
  }
}

/** The week's log: which session ran on which weekday (the board ticks it, the club week reads it). */
function noteSessionRan(save: CareerSave, dow: number): void {
  const t = save.training!;
  const week = weekOfDay(save.clock.day);
  if (!t.weekLog || t.weekLog.seasonIndex !== save.clock.seasonIndex || t.weekLog.week !== week) {
    t.weekLog = { seasonIndex: save.clock.seasonIndex, week, ran: Array.from({ length: CAREER_TRAINING.trainingDaysPerWeek }, () => null) };
  }
  t.weekLog.ran[dow - 1] = t.plan?.package ? sessionOn(weekOfPackage(t.plan.package), dow) : null;
}

/**
 * rc.36 (front T2, Miguel): the scouting level a squad player's phase reads
 * at — his report level, or the reveal level once he has trained
 * CAREER_PLAN.phaseRevealDays days with the squad (the staff has seen him).
 */
export function squadPhaseLevelOf(p: Pick<SquadPlayer, "scoutLevel" | "phaseDays">): ScoutLevel {
  const reveal = CAREER_SCOUT.phaseRevealLevel as ScoutLevel;
  return (p.phaseDays ?? 0) >= CAREER_PLAN.phaseRevealDays && p.scoutLevel < reveal ? reveal : p.scoutLevel;
}

/** One training day with the squad while his phase reads "?": at the threshold, a feed line names it. */
function revealPhaseByTraining(save: CareerSave, p: SquadPlayer): void {
  if (p.scoutLevel >= CAREER_SCOUT.phaseRevealLevel || (p.phaseDays ?? 0) >= CAREER_PLAN.phaseRevealDays) return;
  p.phaseDays = (p.phaseDays ?? 0) + 1;
  if (p.phaseDays < CAREER_PLAN.phaseRevealDays) return;
  const phase = phaseTagFor(p, {
    level: squadPhaseLevelOf(p),
    careerSeed: save.careerSeed,
    model: growthModelOf(save.world),
    seasonAge: ageOf(p.birthYear, save.clock.seasonIndex),
    day: save.clock.day,
  });
  pushTrainingNews(save, "phaseRead", { player: p.name, phase, n: p.phaseDays });
}

/** The scrim series core (shared with careerFlow's run-now / booked scrims): one Bo5 vs `oppRef`. */
export function simulateScrimSeries(
  save: CareerSave,
  oppRef: string,
  seedKey: string,
  /** A local side's anchor (R49): the sparring side is built at anchor + its offset. */
  localAnchor?: number,
): { won: boolean; score: [number, number]; games: string[] } {
  const { team } = userTeamFor({
    identity: save.identity,
    squad: save.squad,
    starterIds: save.starterIds,
    coach: save.coach,
    gear: save.finances.gear,
    bootcampSharp: 0,
    seasonIndex: save.clock.seasonIndex,
    careerSeed: save.careerSeed,
    difficulty: save.difficulty,
    fx: save.world.fx,
  });
  const oppTeam =
    isLocalRef(oppRef) && localAnchor !== undefined
      ? localTeamFor(oppRef, {
          careerSeed: save.careerSeed,
          nameBankVersion: save.world.nameBankVersion,
          seasonIndex: save.clock.seasonIndex,
          difficulty: save.difficulty,
          anchor: localAnchor,
          region: save.identity.region,
        })
      : orgTeamFor(oppRef, {
          world: save.world,
          seasonIndex: save.clock.seasonIndex,
          careerSeed: save.careerSeed,
          difficulty: save.difficulty,
        });
  const rng = createRng(deriveSeed(save.careerSeed, seedKey));
  const series = simulateSeries(team, oppTeam, { bestOf: TOURNAMENT.swiss.bestOf, stage: "swiss", difficulty: save.difficulty }, rng);
  const games = series.games.map((g) => {
    const userWon = g.winnerTeamId === "user";
    return userWon ? `${g.score[0]}-${g.score[1]}` : `${g.score[1]}-${g.score[0]}`;
  });
  return { won: series.winnerTeamId === "user", score: [series.score[0], series.score[1]], games };
}

/** The region's sparring candidates with their rating gap to the squad (today's ratings). */
function scrimCandidatesOf(
  save: CareerSave,
  exclude: Set<string>,
  userRating: number = squadTeamRatingOf(save),
): { ref: string; gap: number; rating: number }[] {
  // The gap reads both sides on one scale: an org's intrinsic team rating
  // TODAY (its roster as it stands, the AI shift left out — the stored
  // computeStars snapshot lags the weekly growth and the windows) against
  // the squad's own team rating (chemistry, coach and gear in —
  // userSeedRatingFor's yardstick). The plain overall average made every
  // "even" sparring partner a stronger side.
  const ctx = { world: save.world, seasonIndex: save.clock.seasonIndex, careerSeed: save.careerSeed, difficulty: save.difficulty };
  return Object.values(save.world.orgs)
    .filter((o) => o.region === save.identity.region && !exclude.has(o.ref))
    .map((o) => {
      let rating = o.rating ?? 70 + o.prestige * 6;
      try {
        const team = orgTeamFor(o.ref, ctx);
        rating = team.rating.total - team.rating.difficultyShift;
      } catch {
        // a roster that fails to resolve keeps its stored rating
      }
      return { ref: o.ref, rating, gap: Math.round((rating - userRating) * 10) / 10 };
    });
}

/**
 * The package scrim's opponent for a day (stable per career and day): an org
 * of the region inside the level's gap band, else a side of the local scene
 * (R49) built at the band's centre — so "easy", "even" and "hard" mean what
 * they say even when every org out-rates a new squad. `localAnchor` is set
 * for a local side (its team is built from it).
 */
function packageScrimOpponent(
  save: CareerSave,
  level: ScrimLevel,
  day: number,
): { ref: string; rating: number; localAnchor?: number } | null {
  const today = new Set(
    save.scrimLog.filter((e) => e.seasonIndex === save.clock.seasonIndex && e.day === day).map((e) => e.oppRef),
  );
  const userRating = squadTeamRatingOf(save);
  const cands = scrimCandidatesOf(save, today, userRating);
  const f = derivedFloat(save.careerSeed, streams.gen("pkgScrim", `${save.clock.seasonIndex}:${day}`));
  const [lo, hi] = CAREER_SCRIM.levels[level].gap;
  const played = new Set(save.scrimLog.filter(e => e.seasonIndex === save.clock.seasonIndex && e.day <= day && weekOfDay(e.day) === weekOfDay(day)).map(e => e.oppRef));
  const locals = localSceneRefs(save.identity.region, save.clock.seasonIndex).filter((r) => !today.has(r));
  const rating = Math.min(96, Math.max(55, userRating + (lo + hi) / 2));
  const pool = prioritizeScrimVariety(
    [...cands.filter(c => c.gap >= lo && c.gap <= hi), ...locals.map(ref => ({ ref, rating, gap: (lo + hi) / 2 }))],
    played,
    derivedFloat(save.careerSeed, streams.gen("pkgScrimVariety", `${save.clock.seasonIndex}:${day}`)),
  );
  const orgs = pool.filter(c => !isLocalRef(c.ref));
  const ref = orgs.length ? pickScrimOpponent(orgs, level, f) : pool[Math.min(pool.length - 1, Math.floor(f * pool.length))]?.ref;
  if (!ref) return null;
  return isLocalRef(ref)
    ? { ref, rating, localAnchor: rating - localTeamOffset(ref, save.careerSeed) }
    : { ref, rating: cands.find(c => c.ref === ref)?.rating ?? userRating };
}

/** A sparring partner's name (an org, or a side of the local scene). */
function opponentNameOf(save: CareerSave, ref: string): string {
  return save.world.orgs[ref]?.name ?? (isLocalRef(ref) ? localTeamName(ref, save.careerSeed, save.world.nameBankVersion) : ref);
}

/** The squad players a package scrim counts for: the starters, minus a rested one. */
function scrimPlayersOf(save: CareerSave, pkg: TrainingPackage): SquadPlayer[] {
  return save.squad.filter((p) => save.starterIds.includes(p.id) && !pkg.tweaks?.[p.id]?.rest);
}

/** Applies a package scrim's XP to one player inside his period cap; returns the gain. */
function applyScrimXp(save: CareerSave, p: SquadPlayer, weeks: number, room: number): number {
  if (weeks <= 0 || room <= 0) return 0;
  const ctx = {
    seasonIndex: save.clock.seasonIndex,
    coachOverall: null,
    gearBonus: gearTrainingBonus(save.finances.gear),
    trainingWeekBonus: false,
    splitGained: p.gainedThisSplit,
    seasonGained: p.gainedThisSeason,
    weeks,
    ...growthCtxOf(save),
  };
  let full = trainWeek(p, ctx);
  if (full.gained > room + 1e-9) full = trainWeek(p, { ...ctx, weeks: weeks * (room / full.gained) });
  Object.assign(p, full.player);
  return full.gained;
}

/** The easy scrim's "confidence" (decision 4-A): the consistency offset, inside the offset cap and attr ≤ 99. */
function addConfidence(p: SquadPlayer, amount: number): void {
  if (amount <= 0) return;
  const cap = CAREER_DEV.attrOffsetCap;
  const cur = p.attrOffsets.consistency ?? 0;
  const allowedMax = Math.min(cap, Math.max(cur, 99 - p.overall));
  p.attrOffsets = { ...p.attrOffsets, consistency: round2(Math.min(cur + amount, allowedMax)) };
}

/**
 * Today's scrim (T3), once: on the week's scrim days, never on a matchday or with a short squad. One Bo5 vs an org of the
 * level's gap — practice only: no points, prize, reputation or achievement.
 * XP × the opponent's field quality × the week's diminishing share, inside
 * the period's cap; chemistry; wear; the easy scrim's confidence. One news
 * line a week (on the last scrim day), never a toast per scrim.
 */
export function runPackageScrims(save: CareerSave): void {
  const t = save.training;
  const plan = t?.plan;
  const day = save.clock.day;
  if (!t || !plan?.package || day < plan.packageFromDay || plan.lastScrimDay >= day) return;
  if (save.phase !== "running" || save.activeEvent) return;
  const days = scrimDaysOf(plan.package);
  const dow = dayOfWeekOf(day);
  const k = days.indexOf(dow);
  if (k < 0) return;
  if (save.pendingEventDef && save.pendingEventDef.day === day) return; // never on a matchday
  plan.lastScrimDay = day;
  if (squadShort(save)) return;
  const pkg = plan.package;
  const level = resolveScrimLevel(pkg);
  const opp = packageScrimOpponent(save, level, day);
  if (!opp) return;
  const out = simulateScrimSeries(save, opp.ref, `pkgScrim:${save.clock.seasonIndex}:${day}`, opp.localAnchor);
  const coach = coachProfileOf(save.coach);
  const unsupervised = unsupervisedOf(t, plan);
  const row = CAREER_SCRIM.levels[level];
  const share = scrimWeekShare(k);
  const quality = fieldQualityFor([opp.rating]);
  const playing = new Set(scrimPlayersOf(save, pkg).map((p) => p.id));
  for (const p of save.squad) {
    if (!playing.has(p.id)) continue;
    const fx = sessionEffectFor(pkg, coach, p.id, dow, { unsupervised });
    const e = entryOf(save, plan, p);
    p.splitsTogether = round4(p.splitsTogether + row.chemistry * share * fx.scrimMult);
    const room = Math.max(0, (plan.scrimCap[p.id] ?? Infinity) - e.scrims);
    const xp = applyScrimXp(save, p, scrimXpWeeksFor(level, k, quality, fx.scrimMult), room);
    e.scrims = round4(e.scrims + xp);
    e.cycleGain = round4((e.cycleGain ?? 0) + xp);
    if (row.consistency > 0) addConfidence(p, row.consistency * share);
    e.wear = round4(e.wear + row.wear * fx.wearMult);
  }
  const tally = plan.scrims[level] ?? [0, 0];
  plan.scrims[level] = out.won ? [tally[0] + 1, tally[1]] : [tally[0], tally[1] + 1];
  save.scrimsThisWeek = (save.scrimsThisWeek ?? 0) + 1;
  const entry: ScrimLogEntry = {
    id: `s:${nextSeq(save)}`,
    seasonIndex: save.clock.seasonIndex,
    day,
    oppRef: opp.ref,
    oppName: opponentNameOf(save, opp.ref),
    won: out.won,
    scoreA: out.score[0],
    scoreB: out.score[1],
    games: out.games,
    level,
  };
  save.scrimLog.unshift(entry);
  if (save.scrimLog.length > CAREER_SAVE.scrimLogCap) save.scrimLog.length = CAREER_SAVE.scrimLogCap;
  if (k === days.length - 1) {
    const week = weekOfDay(day);
    const mine = save.scrimLog.filter(
      (s) => s.level && s.seasonIndex === save.clock.seasonIndex && weekOfDay(s.day) === week,
    );
    const won = mine.filter((s) => s.won).length;
    pushTrainingNews(save, "scrimWeek", { won, lost: mine.length - won, level }, 0);
  }
}

/** The staff's cut on the wear risk: the coach (CAREER_PLAN.wear.coachRiskMult) and, rc.45 (R120), the physio. */
export function wearRiskMultOf(save: Pick<CareerSave, "coach" | "finances">): number {
  return (save.coach ? CAREER_PLAN.wear.coachRiskMult : 1) * (staffOn(save.finances.gear, "physio") ? CAREER_STAFF.roles.physio.wearRiskMult : 1);
}

/** Decision 6-A: the pre-event unavailability chance the period's projected wear adds (careerFlow.rollUnavailability). */
export function wearUnavailabilityAddOf(save: CareerSave): number {
  const plan = save.training?.plan;
  if (!plan) return 0;
  return unavailabilityAddFor(plan.wearProjected, plan.endDay - plan.startDay + 1) * wearRiskMultOf(save);
}

/** The pre-event roll ruled a player out — the period's summary says so (T7). */
export function noteUnavailable(save: CareerSave, playerId: string): void {
  const e = save.training?.plan?.players[playerId];
  if (e) e.unavailable = true;
}

/** finishEvent: the series a squad player played, the overall they paid (T7's "series") and what they taught of the game plan (R471). */
export function noteSeriesXp(save: CareerSave, playerId: string, series: number, gain: number): void {
  const plan = save.training?.plan;
  const p = save.squad.find((x) => x.id === playerId);
  if (p && series > 0) p.styleKnow = learnSeries(p, gamePlanOf(save.identity, startersOf(save)), series);
  if (!plan || !p) return;
  const e = entryOf(save, plan, p);
  e.series += series;
  e.seriesGain = round4(e.seriesGain + Math.max(0, gain));
}

/** An exception line for the summary (a coach change, a signing — never a stop). */
export function noteTraining(save: CareerSave, key: string, params?: Record<string, string | number>): void {
  const plan = save.training?.plan;
  if (!plan) return;
  plan.notes.push({ key, ...(params ? { params } : {}) });
  if (plan.notes.length > 12) plan.notes.splice(0, plan.notes.length - 12);
}

/**
 * hire / fire hooks: the week runs on, and each day uses the coach present. A
 * coach who plans the weeks takes this one over from his first day; when he
 * leaves, the manager's own week (or the standard one) is back.
 */
export function onCoachChanged(save: CareerSave, kind: "hired" | "fired", name: string): void {
  const t = save.training;
  if (!t) return;
  noteTraining(save, kind === "hired" ? "coachHired" : "coachFired", { coach: name });
  if (!t.plan) return;
  const planner = weekPlannerOf(save);
  if (planner !== "manager") {
    delete t.plannedWeek;
    planWeekIfDue(save);
    return;
  }
  if (t.plan.author === "coach") {
    t.plan.package = withTweaks(t, standingPackageOf(t));
    t.plan.author = t.userPackage ? "user" : "base";
  }
  recomputePlan(save);
}

/** R470: the club's game plan changed: whoever plans the week plans the days left of it for the new styles. */
export function onGamePlanChanged(save: CareerSave): void {
  const t = save.training;
  if (!t?.plan || save.phase !== "running" || weekPlannerOf(save) === "manager") return;
  delete t.plannedWeek;
  planWeekIfDue(save);
}

/**
 * rc.36 (front T2, Miguel: "a newly signed player joins the running cycle"):
 * the signing flow's hook — he joins the plan the day he signs (his entry, a
 * summary line), so the cycle's promise counts him from today and his first
 * session runs the plan. Nothing to do without a plan (the next day opens one).
 */
export function onSquadJoined(save: CareerSave, playerId: string): void {
  const plan = save.training?.plan;
  const p = save.squad.find((x) => x.id === playerId);
  if (!plan || !p || save.phase === "ended" || plan.players[p.id]) return;
  entryOf(save, plan, p);
}

// ---------------------------------------------------------------------------
// The projection — "from the function that runs it" (T2 c)
// ---------------------------------------------------------------------------

export interface PlayerProjection {
  id: string;
  name: string;
  /** Overall from sessions + package scrims over the projected days. */
  gain: number;
  sessions: number;
  scrims: number;
  coachShare: number;
  offsets: Partial<Record<StatKey, number>>;
  wear: number;
  /** His overall at the end of the projection. */
  overallEnd: number;
  /** Overall a week at the first projected week's rate (sessions; the ETA reads it). */
  weeklyRate: number;
}

export interface PackageProjection {
  fromDay: number;
  endDay: number;
  /** Days left in the period, today included. */
  daysLeft: number;
  sessionDays: number;
  scrimDays: number;
  scrimLevel: ScrimLevel | null;
  players: PlayerProjection[];
  /** The starters' average gain. */
  startersAvg: number;
  /** The squad's period wear (starters' average; sessions so far + projected). */
  squadWear: number;
  /** The pre-event unavailability it adds, in percentage points (≤ wear.chanceMax). */
  unavailabilityPts: number;
  /** R471: the trio's proficiency in the game plan at the end of it (0 to 1). */
  fit: { game: number; plays: number };
}

interface WeekForecast {
  share: number;
  bonus: boolean;
  /** An unofficial cup the forecast commits to (counts toward the split's t3 entries). */
  t3: boolean;
}

/**
 * A future week's training rule, forecast from what the save knows: the
 * current week is exact (its Monday commit); a regional week is an event
 * week; a Major / Worlds week is one when the announced (else the live)
 * field holds the user; an open week is one when the autoplay enters the cup
 * the calendar offers (prefs.autoEnterUnofficials). Windows and the
 * preseason have no event.
 */
function forecastWeek(save: CareerSave, week: number, t3Entries: number): WeekForecast {
  const prep = CAREER_TRAINING.matchPrepShare;
  if (week === weekOfDay(save.clock.day)) {
    const w = todaysWeekPlan(save);
    return { share: w.share, bonus: w.bonus, t3: false };
  }
  const model = seasonModelOf(save);
  const cal = weekAt(week, model);
  // Club era: a club week is an event week when its field (once drawn) holds the user.
  if (model === "club" && cal.kind !== "open" && cal.kind !== "preseason") {
    const mine = officialEventDefsForWeek(save.clock.seasonIndex, week, model, clubPyramidOf(save)).some((d) =>
      clubFieldRefsFor(d, save.competition.club)?.includes("user"),
    );
    return { share: mine ? prep : 1, bonus: false, t3: false };
  }
  if (cal.kind === "regional") return { share: prep, bonus: false, t3: false };
  if (cal.kind === "major") {
    const field = save.competition.majorFieldRefs ?? majorFieldFor(save.competition, save.careerSeed);
    return field.includes("user") ? { share: prep, bonus: false, t3: false } : { share: 1, bonus: false, t3: false };
  }
  if (cal.kind === "worlds") {
    const field = save.competition.worldsFieldRefs ?? worldsFieldFor(save.competition, save.careerSeed);
    return field.includes("user") ? { share: prep, bonus: false, t3: false } : { share: 1, bonus: false, t3: false };
  }
  if (cal.kind === "open" && save.prefs.autoEnterUnofficials) {
    const offer = endlessOffer(save, unofficialOfferFor(save.clock.seasonIndex, week, {
      userTeamRating: approxUserRating(save),
      rep: save.reputation,
      t3EntriesThisSplit: t3Entries,
      careerSeed: save.careerSeed, region: save.identity.region,
    }, model), approxUserRating(save));
    if (offer) return { share: prep, bonus: false, t3: offer.tier === "t3" };
  }
  return { share: 1, bonus: cal.kind === "open" || cal.kind === "preseason", t3: false };
}

/** The first day the projection covers: today, unless today's session already ran. */
function projectionStart(save: CareerSave): number {
  const plan = save.training?.plan;
  const today = save.clock.day;
  const done = plan && plan.seasonIndex === save.clock.seasonIndex && plan.lastSessionDay >= today;
  return done ? today + 1 : today;
}

interface ProjectOpts {
  /** Another coach (the hire card); undefined = the coach in post. */
  coach?: CoachState | null;
  /** The coach runs his plan alone (mode "coach"); default: the running plan's rule. */
  unsupervised?: boolean;
  fromDay?: number;
  toDay?: number;
  /** Skip the scrims (the cap's sessions-only pass). */
  sessionsOnly?: boolean;
  /** Period-so-far totals per player (the cap and the period wear); default: the running plan's. */
  soFar?: Record<string, { sessions: number; scrims: number; wear: number; held?: number }>;
}

/**
 * Project `pkg` (null = the base) over the rest of the period (or
 * [fromDay, toDay]) through the same session and scrim functions the days
 * run, on a copy of the squad. Scrim XP reads the opponent today's ratings
 * pick; unknown event commitments are forecast (`forecastWeek`).
 */
export function projectTrainingPackage(
  save: CareerSave,
  pkgIn: TrainingPackage | null,
  opts: ProjectOpts = {},
): PackageProjection {
  const t = trainingOf(save);
  const plan = t.plan;
  const pkg = pkgIn ? sanitizePackage(pkgIn) : null;
  const period = periodOfDay(save.clock.day);
  const fromDay = Math.max(1, opts.fromDay ?? projectionStart(save));
  const endDay = Math.min(DAYS_PER_SEASON, opts.toDay ?? (plan?.endDay ?? period.endDay));
  const coachState = opts.coach !== undefined ? opts.coach : save.coach;
  const coach = coachProfileOf(coachState);
  const unsupervised = opts.unsupervised ?? (plan ? plan.author === "coach" : Boolean(coachState));
  const soFar =
    opts.soFar ??
    Object.fromEntries(
      Object.entries(plan?.players ?? {}).map(([id, e]) => [id, { sessions: e.sessions, scrims: e.scrims, wear: e.wear, held: e.held ?? 0 }]),
    );
  const squad: SquadPlayer[] = save.squad.map((p) => ({ ...p, attrOffsets: { ...p.attrOffsets } }));
  const before = new Map(save.squad.map((p) => [p.id, { overall: p.overall, offsets: { ...p.attrOffsets } }]));
  const acc = new Map(squad.map((p) => [p.id, { sessions: 0, scrims: 0, coachShare: 0, wear: 0, firstWeek: 0 }]));
  const gamePlan = gamePlanOf(save.identity, startersOf(save));
  const gearBonus = gearTrainingBonus(save.finances.gear);
  const level = pkg && pkg.scrimsPerWeek > 0 ? resolveScrimLevel(pkg) : null;
  const scrimDays = scrimDaysOf(pkg);
  const caps = opts.sessionsOnly || !pkg ? null : scrimCapsFor(save, pkg, { coach: coachState, unsupervised, fromDay, toDay: endDay, soFar });
  const scrimTarget = level && !opts.sessionsOnly && !squadShort(save) ? packageScrimOpponent(save, level, fromDay) : null;
  const quality = scrimTarget ? fieldQualityFor([scrimTarget.rating]) : 0;
  let sessionDays = 0;
  let scrimCount = 0;
  let t3Entries = save.t3EntriesThisSplit ?? 0;
  let forecast: WeekForecast | null = null;
  let forecastWeekNo = -1;
  for (let d = fromDay; d <= endDay; d++) {
    const week = weekOfDay(d);
    const dow = dayOfWeekOf(d);
    if (week !== forecastWeekNo) {
      if (dow === 1 && (week === 3 || week === 13 || week === 23)) t3Entries = 0;
      forecast = forecastWeek(save, week, t3Entries);
      if (forecast.t3) t3Entries += 1;
      forecastWeekNo = week;
    }
    if (dow > CAREER_TRAINING.trainingDaysPerWeek || !forecast) continue;
    sessionDays += 1;
    for (const p of squad) {
      const fx = sessionEffectFor(pkg, coach, p.id, dow, { unsupervised, autoFocus: planFocusFor(p, gamePlan) });
      const a = acc.get(p.id)!;
      const ctx = {
        seasonIndex: save.clock.seasonIndex,
        coachOverall: null,
        gearBonus,
        trainingWeekBonus: forecast.bonus,
        splitGained: p.gainedThisSplit,
        seasonGained: p.gainedThisSeason,
        model: growthCtxOf(save).model,
        day: d,
        careerSeed: save.careerSeed,
        aging: true,
        packageMult: fx.sessionMult * fx.growthShare,
        offsetGrowth: fx.offsets,
        declineMult: fx.declineMult,
      };
      const res = trainDay(p, ctx, forecast.share);
      if (sessionDays <= CAREER_TRAINING.trainingDaysPerWeek) a.firstWeek += res.gained / Math.max(1e-9, forecast.share);
      if (coach && fx.sessionMult > fx.coachlessMult + 1e-9) {
        const alt = trainDay(p, { ...ctx, packageMult: fx.coachlessMult * fx.growthShare }, forecast.share);
        a.coachShare += Math.max(0, res.gained - alt.gained);
      }
      a.sessions += res.gained;
      a.wear = Math.max(-(soFar[p.id]?.wear ?? 0), a.wear + (fx.wearPerWeek * fx.wearMult * forecast.share) / CAREER_TRAINING.trainingDaysPerWeek + fx.wearFlat);
      const know = learnDay(p, gamePlan, fx.lesson, fx.lessonStrength);
      Object.assign(p, res.player);
      p.styleKnow = know;
    }
    const k = scrimDays.indexOf(dow);
    if (k >= 0 && level && scrimTarget && pkg) {
      scrimCount += 1;
      const row = CAREER_SCRIM.levels[level];
      for (const p of squad) {
        if (!save.starterIds.includes(p.id) || pkg.tweaks?.[p.id]?.rest) continue;
        const fx = sessionEffectFor(pkg, coach, p.id, dow, { unsupervised });
        const a = acc.get(p.id)!;
        const room = Math.max(0, (caps?.[p.id] ?? Infinity) - (soFar[p.id]?.scrims ?? 0) - a.scrims);
        const weeks = scrimXpWeeksFor(level, k, quality, fx.scrimMult);
        if (weeks > 0 && room > 0) {
          const ctx = {
            seasonIndex: save.clock.seasonIndex,
            coachOverall: null,
            gearBonus,
            trainingWeekBonus: false,
            splitGained: p.gainedThisSplit,
            seasonGained: p.gainedThisSeason,
            weeks,
            model: growthCtxOf(save).model,
            day: d,
            careerSeed: save.careerSeed,
          };
          let full = trainWeek(p, ctx);
          if (full.gained > room + 1e-9) full = trainWeek(p, { ...ctx, weeks: weeks * (room / full.gained) });
          a.scrims += full.gained;
          Object.assign(p, full.player);
        }
        if (row.consistency > 0) addConfidence(p, row.consistency * scrimWeekShare(k));
        a.wear += row.wear * fx.wearMult;
      }
    }
  }
  const players: PlayerProjection[] = squad.map((p) => {
    const a = acc.get(p.id)!;
    const b = before.get(p.id)!;
    const offsets: Partial<Record<StatKey, number>> = {};
    for (const k of Object.keys(p.attrOffsets) as StatKey[]) {
      const d = round2((p.attrOffsets[k] ?? 0) - (b.offsets[k] ?? 0));
      if (Math.abs(d) >= 0.01) offsets[k] = d;
    }
    return {
      id: p.id,
      name: p.name,
      gain: round2(a.sessions + a.scrims),
      sessions: round2(a.sessions),
      scrims: round2(a.scrims),
      coachShare: round2(a.coachShare),
      offsets,
      wear: round2(Math.max(0, (soFar[p.id]?.wear ?? 0) + a.wear)),
      overallEnd: round2(p.overall + (soFar[p.id]?.held ?? 0)),
      weeklyRate: round2(sessionDays > 0 ? (a.firstWeek * CAREER_TRAINING.trainingDaysPerWeek) / Math.min(sessionDays, CAREER_TRAINING.trainingDaysPerWeek) : 0),
    };
  });
  const starters = players.filter((p) => save.starterIds.includes(p.id));
  const startersAvg = starters.length > 0 ? round2(starters.reduce((s, p) => s + p.gain, 0) / starters.length) : 0;
  const squadWear = starters.length > 0 ? round2(starters.reduce((s, p) => s + p.wear, 0) / starters.length) : 0;
  const periodDays = (plan?.endDay ?? period.endDay) - (plan?.startDay ?? period.startDay) + 1;
  return {
    fromDay,
    endDay,
    daysLeft: Math.max(0, endDay - save.clock.day + 1),
    sessionDays,
    scrimDays: scrimCount,
    scrimLevel: level,
    players,
    startersAvg,
    squadWear,
    unavailabilityPts: Math.round(unavailabilityAddFor(squadWear, periodDays) * wearRiskMultOf(save) * 1000) / 10,
    fit: planFitOf(squad.filter((p) => save.starterIds.includes(p.id)), save.identity),
  };
}

/**
 * T3's cap per player: package scrims may pay at most scrimCapShare of the
 * period's gain — capShare / (1 − capShare) × its sessions (so far + the
 * projected rest), net of what scrims already paid is the caller's room.
 */
function scrimCapsFor(
  save: CareerSave,
  pkg: TrainingPackage,
  opts: Omit<ProjectOpts, "sessionsOnly">,
): Record<string, number> {
  const sessions = projectTrainingPackage(save, pkg, { ...opts, sessionsOnly: true });
  const ratio = scrimCapRatio();
  const out: Record<string, number> = {};
  for (const p of sessions.players) out[p.id] = round4(ratio * ((opts.soFar?.[p.id]?.sessions ?? 0) + p.sessions));
  return out;
}

/** Recompute the running plan's projected wear (the roll reads it) and the scrim caps. */
function recomputePlan(save: CareerSave): void {
  const t = save.training;
  const plan = t?.plan;
  if (!t || !plan) return;
  if (!plan.package) {
    plan.wearProjected = 0;
    plan.scrimCap = {};
    return;
  }
  const soFar = Object.fromEntries(
    Object.entries(plan.players).map(([id, e]) => [id, { sessions: e.sessions, scrims: e.scrims, wear: e.wear, held: e.held ?? 0 }]),
  );
  const unsupervised = unsupervisedOf(t, plan);
  plan.scrimCap = scrimCapsFor(save, plan.package, { unsupervised, soFar });
  plan.wearProjected = projectTrainingPackage(save, plan.package, { unsupervised, soFar }).squadWear;
}

// ---------------------------------------------------------------------------
// Decisions and flows
// ---------------------------------------------------------------------------

export interface TrainingFlowResult {
  save: CareerSave;
  error?: string;
}

/** Runs today's session (and scrim) when it has not run yet: a career's first day, planned by hand. */
function runTodaysSessionIfDue(save: CareerSave): void {
  if (save.phase !== "running") return;
  runTrainingSession(save);
  runPackageScrims(save);
}

function clone(save: CareerSave): CareerSave {
  return structuredClone(save);
}

/** Whether a plan carries only sessions of its own (no tweak on a player who left). */
function keptTweaks(save: CareerSave, tweaks: Record<string, PlayerTweak> | undefined): Record<string, PlayerTweak> {
  const ids = new Set(save.squad.map((p) => p.id));
  return Object.fromEntries(Object.entries(tweaks ?? {}).filter(([id]) => ids.has(id)));
}

/**
 * The manager's own week: it runs from today's session on (tomorrow's when
 * today's already ran), every week, until he changes it. Setting one takes the
 * planning over from the coach; null goes back to the standard week. A plan
 * that brings `tweaks` sets the players' own work too.
 */
export function setTrainingPackageFlow(input: CareerSave, pkg: TrainingPackage | null): TrainingFlowResult {
  if (input.phase !== "running") return { save: input, error: "blocked" };
  const save = clone(input);
  trainingDayStart(save);
  const t = save.training!;
  const plan = t.plan!;
  t.tweaks = keptTweaks(save, pkg?.tweaks ?? t.tweaks);
  if (weekPlannerOf(save) !== "manager") t.coachPlans = false;
  const clean = pkg ? sanitizePackage(pkg) : null;
  if (clean) delete clean.tweaks;
  t.userPackage = clean;
  plan.package = withTweaks(t, standingPackageOf(t));
  plan.author = clean ? "user" : "base";
  plan.packageFromDay = plan.lastSessionDay >= save.clock.day ? save.clock.day + 1 : save.clock.day;
  recomputePlan(save);
  runTodaysSessionIfDue(save);
  return { save };
}

/** One player's own work (the attribute, his load, or a rest); null = back to the staff's pick. Whoever plans the week, it stays. */
export function setPlayerWorkFlow(input: CareerSave, playerId: string, tweak: PlayerTweak | null): TrainingFlowResult {
  if (input.phase !== "running") return { save: input, error: "blocked" };
  if (!input.squad.some((p) => p.id === playerId)) return { save: input, error: "invalid" };
  const save = clone(input);
  trainingDayStart(save);
  const t = save.training!;
  const next = keptTweaks(save, t.tweaks);
  if (tweak && Object.values(tweak).some(Boolean)) next[playerId] = tweak;
  else delete next[playerId];
  t.tweaks = next;
  if (t.plan?.package) t.plan.package = withTweaks(t, t.plan.package);
  recomputePlan(save);
  return { save };
}

/** The preset's part in the training (tools and the arc bots): who plans without a coach, and whether a week is suggested. */
export function setTrainingModeFlow(input: CareerSave, mode: TrainingMode): TrainingFlowResult {
  if (!["auto", "recommend", "manual"].includes(mode)) return { save: input, error: "invalid" };
  if (input.phase === "ended") return { save: input, error: "blocked" };
  const save = clone(input);
  trainingDayStart(save);
  const t = save.training!;
  if (t.mode === mode) return { save: input };
  delete t.delegatedFrom;
  t.mode = mode;
  return { save };
}

/**
 * Leaves the weeks to the coach (or, on Easy, to the staff), or takes them
 * back. Handed over, he plans what is left of this week now; taken back, the
 * week that runs becomes the manager's own.
 */
export function setCoachPlansFlow(input: CareerSave, on: boolean): TrainingFlowResult {
  if (input.phase === "ended") return { save: input, error: "blocked" };
  const save = clone(input);
  trainingDayStart(save);
  const t = save.training!;
  const plan = t.plan;
  const was = weekPlannerOf(save);
  t.coachPlans = on;
  if (on) {
    delete t.plannedWeek;
    planWeekIfDue(save);
    if (weekPlannerOf(save) !== "manager") runTodaysSessionIfDue(save);
  } else if (was !== "manager" && plan?.package) {
    const own = sanitizePackage(plan.package);
    delete own.tweaks;
    t.userPackage = own;
    plan.author = "user";
  }
  return { save };
}

/**
 * R472: what the training is for. One choice that lasts: whoever can plan the
 * weeks (the coach, or the staff on Easy) plans each one inside it, and with
 * nobody the focus's own week repeats. It replaces a week of the manager's own.
 */
export function setTrainingFocusFlow(input: CareerSave, focus: TrainingAim): TrainingFlowResult {
  if (input.phase !== "running") return { save: input, error: "blocked" };
  const save = clone(input);
  trainingDayStart(save);
  const t = save.training!;
  const plan = t.plan!;
  if (focus === "balanced") delete t.focus;
  else t.focus = focus;
  t.coachPlans = true;
  t.userPackage = null;
  delete t.plannedWeek;
  if (weekPlannerOf(save) !== "manager") planWeekIfDue(save);
  else {
    plan.package = withTweaks(t, standingPackageOf(t));
    plan.author = "base";
    recomputePlan(save);
  }
  plan.packageFromDay = plan.lastSessionDay >= save.clock.day ? save.clock.day + 1 : save.clock.day;
  runTodaysSessionIfDue(save);
  return { save };
}

// ---------------------------------------------------------------------------
// Views: HQ's block, the hire card, the ETA
// ---------------------------------------------------------------------------

/** One weekday of the running week. */
export interface TrainingDayView {
  dow: number;
  /** What the plan has on it (null: a match of the club's is on that day). */
  session: TrainingSession | null;
  /** Gone by, today, or still ahead. A session that has run is `ran`. */
  when: "past" | "today" | "ahead";
  ran: boolean;
}

/** The training week as the screens read it (Training, HQ, Squad). */
export interface TrainingWeekView {
  planner: "coach" | "auto" | "manager";
  author: TrainingPlan["author"];
  package: TrainingPackage;
  days: TrainingDayView[];
  /** The lasting choice the week follows (null: the manager runs a week of his own). */
  focus: TrainingAim | null;
  /** The trio's proficiency in the game plan now, and what this week moved it. */
  fit: { game: number; plays: number };
  fitDelta: { game: number; plays: number };
  /** The scrims of the running period. */
  scrims: { level: ScrimLevel | null; won: number; lost: number };
  /** The report's window: when the next one is filed. */
  period: { index: number; count: number; startDay: number; endDay: number; daysLeft: number };
  wear: "low" | "mid" | "high";
}

/** The wear band the screens print. */
export function wearBandOf(wear: number): "low" | "mid" | "high" {
  return wear >= CAREER_PLAN.proposal.recoveryWearAt ? "high" : wear >= CAREER_PLAN.proposal.recoveryWearAt / 2 ? "mid" : "low";
}

/** The plan that runs, or would from today's session (a career that has not trained yet). */
export function runningPackageOf(save: CareerSave): TrainingPackage {
  const t = trainingOf(save);
  const plan = t.plan && t.plan.seasonIndex === save.clock.seasonIndex ? t.plan : null;
  return plan?.package ?? withTweaks(t, weekPlannerOf(save) === "manager" ? standingPackageOf(t) : recommendedPackageOf(save).package);
}

export function trainingWeekOf(save: CareerSave): TrainingWeekView {
  const t = trainingOf(save);
  const pkg = runningPackageOf(save);
  const plan = t.plan && t.plan.seasonIndex === save.clock.seasonIndex ? t.plan : null;
  const period = periodOfDay(save.clock.day);
  const week = weekOfDay(save.clock.day);
  const today = dayOfWeekOf(save.clock.day);
  const log = t.weekLog && t.weekLog.seasonIndex === save.clock.seasonIndex && t.weekLog.week === week ? t.weekLog.ran : [];
  const match = save.activeEvent?.def ?? save.pendingEventDef;
  const matchDow = match && match.seasonIndex === save.clock.seasonIndex && weekOfDay(match.day) === week ? dayOfWeekOf(match.day) : null;
  const fit = squadPlanFitOf(save);
  const was = t.weekly && t.weekly.seasonIndex === save.clock.seasonIndex && t.weekly.week === week ? t.weekly.fit : undefined;
  const tally = Object.values(plan?.scrims ?? {}).reduce((s, [w, l]) => ({ won: s.won + w, lost: s.lost + l }), { won: 0, lost: 0 });
  return {
    planner: weekPlannerOf(save),
    author: plan?.author ?? "base",
    package: pkg,
    days: weekOfPackage(pkg).map((session, i) => {
      const dow = i + 1;
      const ran = log[i] ?? null;
      return { dow, session: ran ?? (matchDow === dow ? null : session), when: dow < today ? "past" : dow === today ? "today" : "ahead", ran: ran !== null };
    }),
    focus: t.userPackage && weekPlannerOf(save) === "manager" ? null : (t.focus ?? "balanced"),
    fit,
    fitDelta: { game: round4(fit.game - (was?.game ?? fit.game)), plays: round4(fit.plays - (was?.plays ?? fit.plays)) },
    scrims: { level: scrimDaysOf(pkg).length > 0 ? resolveScrimLevel(pkg) : null, ...tally },
    period: {
      index: period.index,
      count: period.count,
      startDay: plan?.startDay ?? period.startDay,
      endDay: plan?.endDay ?? period.endDay,
      daysLeft: Math.max(0, (plan?.endDay ?? period.endDay) - save.clock.day),
    },
    wear: wearBandOf(wearNowOf(save)),
  };
}

/** What some days of a week give, from the next session on: the board's outcome strip. */
export interface WeekOutlook {
  /** The starters' average overall. */
  growth: number;
  /** The trio's proficiency now, and after those days. */
  fit: { game: number; plays: number };
  after: { game: number; plays: number };
  /** The squad's wear at the end of it, as the screens print it. */
  wear: "low" | "mid" | "high";
}

export function weekOutlookOf(save: CareerSave, pkg: TrainingPackage | null = runningPackageOf(save), weeks = 1): WeekOutlook {
  // Whole weeks, also at the end of a season.
  const fromDay = Math.min(DAYS_PER_SEASON - weeks * 7 + 1, projectionStart(save));
  const p = projectTrainingPackage(save, pkg, { fromDay, toDay: fromDay + weeks * 7 - 1 });
  return { growth: p.startersAvg, fit: squadPlanFitOf(save), after: p.fit, wear: wearBandOf(p.squadWear) };
}

/**
 * How many weeks at this pace until the proficiency reaches its next level
 * (null: it does not, or it is there already). What a week teaches shrinks as
 * less is left to learn.
 */
export function weeksToLevel(fit: number, after: number): { level: number; weeks: number } | null {
  const next = CAREER_GAME_PLAN.levels.findIndex((at) => fit < at);
  if (next < 0 || after <= fit + 0.002) return null;
  const rate = (after - fit) / (1 - fit);
  const weeks = Math.ceil(Math.log((1 - CAREER_GAME_PLAN.levels[next]) / (1 - fit)) / Math.log(1 - rate));
  return weeks <= CAREER_GAME_PLAN.paceMaxWeeks ? { level: next + 1, weeks: Math.max(1, weeks) } : null;
}

export interface CoachImpact {
  quality: number;
  experience: number;
  specialty: TrainingObjective;
  /** Quality → focus efficiency (percent of a package's effect that lands). */
  efficiencyPct: number;
  /** Experience → the share his own plan lands when he runs it alone (percent). */
  planQualityPct: number;
  /** Experience → wear he takes off (percent). */
  wearCutPct: number;
  /** His effect on a Development package (percent of the base session rate). */
  developmentPct: number;
  /** How much faster the squad learns the game plan with him than without a coach (percent). */
  learningPct: number;
  /** Expected overall per starter over the next period with him … */
  perStarter: number;
  /** … minus the same with the coach in post (or none). */
  vsCurrent: number;
}

/** T4: `coachImpactFor` — the hire card's numbers (one function for the card and the tests). */
export function coachImpactFor(save: CareerSave, coach: CoachState): CoachImpact {
  const prof = coachProfileOf(coach)!;
  const pkg = runningPackageOf(save);
  const fromDay = save.clock.day;
  const toDay = Math.min(DAYS_PER_SEASON, fromDay + CAREER_PLAN.periodDays - 1);
  const unsupervised = true;
  const soFar = {};
  const withHim = projectTrainingPackage(save, pkg, { coach, fromDay, toDay, unsupervised, soFar });
  const withNow = projectTrainingPackage(save, pkg, { coach: save.coach, fromDay, toDay, unsupervised, soFar });
  return {
    quality: prof.quality,
    experience: prof.experience,
    specialty: prof.specialty,
    efficiencyPct: Math.round(prof.efficiency * 100),
    planQualityPct: Math.round(prof.planQuality * 100),
    wearCutPct: Math.round(prof.wearCut * 100),
    developmentPct: objectiveEffectPct("development", prof),
    learningPct: sessionEdgePct("style", prof),
    perStarter: withHim.startersAvg,
    vsCurrent: round2(withHim.startersAvg - withNow.startersAvg),
  };
}

/** The ETA / weekly projection context for a squad player: the running week as an average day. */
export function packageTickCtxOf(save: CareerSave, playerId: string): {
  packageMult: number;
  offsetGrowth: Partial<Record<StatKey, number>>;
  declineMult: number;
} {
  const fx = playerEffectOf(save, playerId);
  return { packageMult: fx.sessionMult, offsetGrowth: fx.offsets, declineMult: fx.declineMult };
}

/** A coach's training profile for the UI (null = no coach). */
export function coachTrainingProfileOf(coach: CoachState | null): CoachTrainingProfile | null {
  return coachProfileOf(coach);
}
