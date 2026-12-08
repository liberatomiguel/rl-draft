/**
 * Road to Worlds — the long-career bot manager (rc.30, ROADMAP Etapa 2a OBS-02).
 *
 * TEST SUPPORT ONLY: imported by `careerArc.test.ts`, never by the app. It plays
 * whole careers headlessly through the REAL flow functions (the calls the store
 * makes) under simple, deterministic manager policies, and records one row of
 * metrics per season: money (balance, low point, debt, payroll, income and
 * spending by ledger kind), the competitive arc (rank, Majors, Worlds, titles)
 * and the squad (age, overall, potential). Policies decide only from what the
 * screens show (the scouted potential band, never the hidden truth). The
 * matrix runner and the report live in the test file.
 */

import { CAREER_GEAR, CAREER_PLAN, CAREER_TRANSFER, CAREER_UNLOCKS } from "@/config/balance"; // rc4 F4: CAREER_TRANSFER
import { coachHireRefusalFor } from "@/engine/career/ladder";
import { gateRepOf, signCapOf } from "@/engine/career/established";
import { insertById } from "@/data/career/inserts";
import {
  DAYS_PER_SEASON,
  dayOfWeekOf,
  isWindowStartWeek,
  isWindowWeek,
  seasonLabelFor,
  weekOfDay,
  seasonModelOf,
} from "@/engine/career/calendar";
import { ageOf, growthModelOf, playerViewById, readsUniformBand, scoutedBand } from "@/engine/career/development";
import { bootcampCostFor, bootcampTierFor, psychologistPerSplitFor, signingLevelOf, weeklyOf } from "@/engine/career/economy";
import { askPackageFor, listingFor } from "@/engine/career/market";
import type {
  CareerDifficulty,
  CareerEndReason,
  CareerPlayerView,
  CareerPrefs,
  CareerSave,
  EventTier,
  ScoutLevel,
  ScrimLevel,
  SundayBriefingChoice,
  TrainingPackage,
} from "@/engine/career/types";
import type { Placement, Region } from "@/engine/types";
import {
  acceptBidFlow,
  acceptFeeCounterFlow, // rc4 F4
  agreedFeeOfferFor, // rc4 F4
  feeAskOf, // rc4 F4
  feeOfferPlanFor, // rc4 F4
  feeOffersOf, // rc4 F4
  sendFeeOfferFlow, // rc4 F4
  withdrawFeeOfferFlow, // rc4 F4
  buyGearFlow,
  acknowledgeMoneyNoticeFlow,
  advanceDayFlow,
  chooseSponsorFlow,
  coachCandidatesFor,
  createCareerSave,
  declineBidFlow,
  finishEvent,
  hireCoachFlow,
  isEventPaused,
  moneyNoticeOf,
  releasePlayerFlow,
  coachLeavingAtRolloverOf,
  renewCoachFlow,
  renewPlayerFlow,
  renewalTalkFor,
  resolveInsertFlow,
  rolloverToNextSeason,
  runBootcampFlow,
  setPsychologistFlow,
  setStartersFlow,
  signPlayerFlow,
  simEventToEnd,
  squadIsShort,
  canSkipShortSquadEvent,
  skipShortSquadEventFlow,
  uncoveredAbsenceOf,
  startEvent,
  takeBankLoanFlow,
  userSeedRatingFor,
  weeklyStatementOf,
  type CreateCareerInput,
} from "./careerFlow";
import { clockHoldOf, reviewContractsFlow, rolloverHoldOf } from "./careerDecisions";
import { answerQuietDefaultsFlow } from "./decisionDefaults"; // rc.5 (R437)
import { boardAutoAnswer, mandateOf } from "./boardFlow";
import { lockerRoomAfter } from "./lockerRoomFlow"; // rc9 LOCKER
import type { BoardMandate, PackageId } from "@/engine/career/boardTypes";
import { billsOf, squadProgressOf, transferMoneyOf } from "@/engine/career/mandate";
import { seasonBudgetOf } from "@/engine/career/budget";
import { recordSundayBriefingFlow, sundayStopHolds } from "./careerSunday";
import {
  approveTrainingProposalFlow,
  coachPlansOf,
  recommendedPlanOf,
  setCoachPlansFlow,
  setTrainingPackageFlow,
  trainingDecisionOf,
  trainingOf,
  trainingSeasonEnd,
} from "./careerTraining";

// ---------------------------------------------------------------------------
// Policies
// ---------------------------------------------------------------------------

export type ArcPolicyId =
  | "autopilot"
  | "tuned"
  | "youth"
  | "spender"
  | "badSponsor"
  | "losingStart"
  | "coachChurn"
  | "delegator"
  | "trainer"
  | "builder"
  | "loyal"
  | "academy"
  | "contender"
  | "professional"
  | "veterans"
  | "strong";

/** rc.34: how the bot picks a sponsor offer (see ArcPolicy.sponsor). */
export type ArcSponsorPick = "best" | "worst" | "steady" | "balanced" | "bold";

export interface ArcPolicy {
  id: ArcPolicyId;
  /** The founding roster the wizard offers (prospects = the weakest start). */
  rosterKey: CreateCareerInput["rosterKey"];
  /**
   * Sponsor pick: the richest weekly pay, the poorest one (the "bad sponsor"
   * case), or — rc.34 (ECO-04, SPONSOR-CONTRACT §7's measuring note) — the
   * offer of one profile. An offer from before rc.34 (no profile) is read
   * by its base, as rc.33's harness did.
   */
  sponsor: ArcSponsorPick;
  /**
   * rc.34 (ECO-05): the weekly inserts that pay a fee (other income) —
   * "take" answers them "a" (the fee, at its agenda cost), "skip" answers
   * every insert "b" (rc.33's harness).
   */
  others: "take" | "skip";
  /**
   * Window moves: "keep" only fills an open starter seat; "upgrade" replaces
   * the weakest starter with a clearly better affordable player; "youth"
   * signs the best young prospects by the scouted band; "stars" chases the
   * best overall it can pay for (and borrows to do it).
   */
  market: "keep" | "upgrade" | "youth" | "stars" | "value";
  /**
   * Renew every expiring player, or only those still worth a starting seat.
   * M3 "core": the three best starters and every young player with upside are
   * kept at any wage the books can carry for a split (a good manager does not
   * lose a developed core to the renewal jump); the rest as "selective".
   */
  renew: "all" | "selective" | "core";
  /** No coach, the best affordable one, or a new one every season (coach change). */
  coach: "none" | "best" | "churn";
  /**
   * rc.34 (DEV-03, TRAINING-CONTRACT §7): "base" never sets a package;
   * "repeat" sets a Development package once ("I set it", repeated every
   * period); "delegate" lets the coach run it (no coach = the base).
   */
  training: "base" | "repeat" | "delegate";
  /**
   * rc.36 (front T2, R83): a hired coach plans each cycle (the default, as
   * rc.35's coach ran every plan); false = the manager keeps planning himself
   * (the trainer). Absent = on.
   */
  coachPlans?: boolean;
  /** rc.34: the repeated package's scrims — two a week (Tue, Thu) at `scrimLevel`, or none. */
  scrims: boolean;
  scrimLevel: ScrimLevel | "auto";
  /** Take a bank loan when the balance goes negative. */
  bank: boolean;
  /** Incoming bids: always declined, or accepted while the runway is under eight weeks. */
  bids: "decline" | "whenTight";
  /**
   * rc.36 (SUN-01, R88): the Sunday briefing it starts each Sunday with.
   * Every default policy keeps the plan (= no briefing: the measured arc is
   * the base career's); a measuring run may set one per policy.
   */
  briefing: SundayBriefingChoice;
  /** Opt-in human-style infrastructure purchases, preserving the policy's runway. */
  infrastructure?: boolean;
  /** Buy the psychologist and use legal split bootcamps when the budget carries them. */
  fullSupport?: boolean;
  /** A youth project that buys current strength after its first Major qualification. */
  contendWhenReady?: boolean;
  /** v2.1 M1: how much better (overall) an upgrade must be than the weakest starter (default: stars 1, others 3). */
  upgradeMargin?: number;
  /**
   * M3: spend on infrastructure, the psychologist and bootcamps only with this
   * many weeks of payroll in the bank after the purchase (default: the rules
   * of `infrastructure` / `affordable`). A good manager puts the squad first.
   */
  supportRunwayWeeks?: number;
  /**
   * M3: while the Emergency Backer is owed, nothing optional is bought (no upgrade, coach change,
   * gear, psychologist or bootcamp) and a core renewal must leave the weekly net at or above zero
   * or twelve weeks of runway.
   */
  prudent?: boolean;
  /**
   * v2.2 MANDATE: an established org's board sets a money and a squad goal; this manager works them
   * (renews the named player, keeps the core, signs the starter, starts the prospect, accepts a bid
   * for the costly reserve) and keeps each signing inside the money goal. A founded club has no mandate.
   */
  followsMandate?: boolean;
}

const base: Omit<ArcPolicy, "id"> = {
  rosterKey: "balanced",
  // rc.34 (ECO-04): the median manager signs the Balanced deal (the contract's s5 measures b3 on it).
  sponsor: "balanced",
  others: "skip",
  market: "keep",
  renew: "all",
  coach: "none",
  training: "delegate",
  scrims: false,
  scrimLevel: "even",
  bank: false,
  bids: "decline",
  briefing: "keep",
};

export const ARC_POLICIES: Record<ArcPolicyId, ArcPolicy> = {
  /** The median, hands-off manager: takes the best sponsor, renews everyone, never shops (delegates; no coach = the base). */
  autopilot: { id: "autopilot", ...base },
  /** The engaged manager chasing titles: upgrades, coach, a Development package with scrims, selective renewals, the side income (rc.34). */
  tuned: { id: "tuned", ...base, market: "upgrade", renew: "selective", coach: "best", training: "repeat", scrims: true, bids: "whenTight", others: "take", followsMandate: true },
  /** A youth core: the prospects start, young high-potential signings, everyone renewed; a Development package. */
  youth: { id: "youth", ...base, rosterKey: "prospects", market: "youth", coach: "best", training: "repeat", scrims: true, bids: "whenTight" },
  /** A costly squad: stars first, borrowing to pay for them. */
  spender: {
    id: "spender",
    ...base,
    rosterKey: "journeymen",
    market: "stars",
    renew: "selective",
    coach: "best",
    training: "repeat",
    scrims: true,
    bank: true,
    others: "take",
  },
  /** The autopilot stuck with the poorest sponsor deal (rc.34: the least sure weekly pay — a Bold deal). */
  badSponsor: { id: "badSponsor", ...base, sponsor: "worst" },
  /** The weakest founding roster, hands-off. */
  losingStart: { id: "losingStart", ...base, rosterKey: "prospects" },
  /** The tuned manager who changes coach every season. */
  coachChurn: {
    id: "coachChurn",
    ...base,
    market: "upgrade",
    renew: "selective",
    coach: "churn",
    training: "repeat",
    scrims: true,
    bids: "whenTight",
  },
  /** rc.34 (TRAINING-CONTRACT §7): the delegator — hires the best coach and lets him run every period. */
  delegator: { id: "delegator", ...base, coach: "best", training: "delegate" },
  /** rc.34 (§7): the trainer — the best coach and a manual Development package with even scrims, renewed every period (rc.36: his coach never plans it). */
  trainer: { id: "trainer", ...base, coach: "best", training: "repeat", coachPlans: false, scrims: true, scrimLevel: "even" },
  /**
   * rc.34 (Miguel, 31/10: "the older team went broke in the first split"):
   * the wizard's older founding roster (journeymen), hands-off — the
   * autopilot with the dearest founding payroll. Only the spender started
   * from it before, with stars and loans on top. Opt-in: not in
   * ARC_DEFAULT_POLICIES, so the default sweeps compare like with like.
   */
  veterans: { id: "veterans", ...base, rosterKey: "journeymen" },
  builder: { id: "builder", ...base, market: "upgrade", renew: "selective", coach: "best", training: "repeat", scrims: true, others: "take", bids: "whenTight", infrastructure: true },
  loyal: { id: "loyal", ...base, coach: "best", training: "repeat", scrims: true, others: "take", infrastructure: true },
  academy: { id: "academy", ...base, rosterKey: "prospects", market: "youth", coach: "best", training: "repeat", scrims: true, others: "take", bids: "whenTight", infrastructure: true },
  contender: { id: "contender", ...base, rosterKey: "prospects", market: "youth", coach: "best", training: "repeat", scrims: true, others: "take", bids: "whenTight", infrastructure: true, contendWhenReady: true },
  professional: { id: "professional", ...base, market: "upgrade", renew: "selective", coach: "best", training: "repeat", scrims: true, others: "take", bids: "whenTight", infrastructure: true, fullSupport: true },
  /**
   * v2.1 M1 (R139) → M3 (R143) recalibrated (docs/MUNDO-VIVO-M3.md): a good real player. The Prospects
   * founders, the best-paying sponsor, the coach, a Development package with scrims and the full
   * support; the window reads a young player's upside (half the gap to his scouted potential,
   * margin 3), the core is renewed through the renewal jump, support is bought only with ten weeks
   * of payroll in the bank, nothing optional while the Backer is owed, and a bid is taken only when
   * the books are tight. Calibrated on SAM's real S5 regional-final rate (67 %). M1's tables used
   * the earlier margin-1 version (89.8 at most, 2 bankruptcies in 10).
   */
  strong: {
    id: "strong",
    ...base,
    rosterKey: "prospects",
    sponsor: "best",
    market: "value",
    upgradeMargin: 3,
    renew: "core",
    coach: "best",
    training: "repeat",
    scrims: true,
    others: "take",
    bids: "whenTight",
    infrastructure: true,
    fullSupport: true,
    supportRunwayWeeks: 10,
    prudent: true,
  },
};

/**
 * The sweeps' default policies: the seven of rc.30–33, so a re-measure plays
 * the same careers as the baselines (147 = 7 regions × 3 presets × 7). The
 * rc.34 opt-in policies (delegator, trainer, veterans) join when ARC_POLICIES /
 * ECON_POLICIES name them.
 */
export const ARC_DEFAULT_POLICIES: readonly ArcPolicyId[] = [
  "autopilot",
  "tuned",
  "youth",
  "spender",
  "badSponsor",
  "losingStart",
  "coachChurn",
];

/** rc.34: the Development package a "repeat" policy sets once (normal workload, the policy's scrims). */
function arcPackageFor(policy: ArcPolicy): TrainingPackage {
  return {
    objective: "development",
    focus: "balanced",
    workload: "normal",
    scrimsPerWeek: policy.scrims ? 2 : 0,
    scrimLevel: policy.scrimLevel,
  };
}

/**
 * rc.36 (front T2, R83): "nothing runs until you pick" — on a day nothing
 * runs, each policy starts the cycle as its player would: "repeat" its own
 * Development package (by hand, every cycle), "delegate" the recommendation
 * (the bot's mode "auto" always tags one), "base" never. A coach who plans
 * (the policy's `coachPlans`, default on) starts his own at the period's
 * first day, so the bot only fills the days he does not.
 */
function startArcCycle(input: CareerSave, policy: ArcPolicy): CareerSave {
  if (policy.training === "base" || input.phase !== "running") return input;
  let save = input;
  const wanted = policy.coachPlans ?? true;
  if ((trainingOf(save).coachPlans ?? CAREER_PLAN.coachPlansByDefault) !== wanted) save = setCoachPlansFlow(save, wanted).save;
  if (trainingOf(save).plan?.package) return save;
  if (coachPlansOf(save)) return save;
  const pkg = policy.training === "repeat" ? arcPackageFor(policy) : recommendedPlanOf(save);
  if (!pkg) return save;
  const res = setTrainingPackageFlow(save, pkg);
  return res.error ? save : res.save;
}

// ---------------------------------------------------------------------------
// Records
// ---------------------------------------------------------------------------

export interface ArcSquadRow {
  id: string;
  kind: string;
  role: string;
  age: number;
  overall: number;
  potential: number;
  joinedSeason: number;
}

export interface ArcSeason {
  seasonIndex: number;
  label: string;
  balanceEnd: number;
  balanceMin: number;
  /** Mondays the books closed below zero. */
  mondaysNegative: number;
  /** Emergency Backer + bank loan still owed at the season's end. */
  debtEnd: number;
  backerActive: boolean;
  bankLoans: number;
  /** Squad wages + coach, per split, at the season's end. */
  payrollPerSplit: number;
  sponsorBasePerSplit: number;
  /** Weekly net of the standing commitments (sponsor + fanbase − wages, staff, upkeep, instalments). */
  weeklyNet: number;
  /** Ledger money in / out this season, by kind (out as positive numbers). */
  income: Record<string, number>;
  spend: Record<string, number>;
  regionRank: number;
  seasonPoints: number;
  majorsQualified: number;
  worlds: Placement | null;
  titles: number;
  rep: number;
  teamRating: number;
  signings: number;
  /** Signings at 88+ overall (the "stars"). */
  starSignings: number;
  /** Players sold to an incoming bid. */
  sales: number;
  squad: ArcSquadRow[];
  /**
   * rc.33 (BAL-04): the user's series this season, [won, lost], by event tier
   * (t3, t2, qualifier, regional, major, worlds). Absent in older dumps.
   */
  series?: Partial<Record<EventTier, [number, number]>>;
  /**
   * rc.33 (BAL-04): the same series by the rating gap at the series (the
   * user's team rating − the opponent's, the AI shift left out; buckets of
   * `ARC_GAP_BUCKETS`), [won, lost] — "even" is the presets' intent row.
   */
  seriesByGap?: Record<string, [number, number]>;
  /** rc.34: bootcamps booked this season (the opt-in 5-A measurement; absent in older dumps). */
  bootcamps?: number;
  /**
   * rc.34 (DEV-03, TRAINING-CONTRACT §7): the season's training — periods
   * filed, prompts the manager met (t1), the package objective per period
   * ("base" = none), package scrims won / lost, the scrims' share of each
   * player's period gain (t4, p90), players ruled out by the pre-event roll,
   * and each player's season gain split by source. Absent in older dumps.
   */
  training?: ArcTraining;
}

/** rc.34 (DEV-03): one season of training in the arc records. */
export interface ArcTraining {
  summaries: number;
  prompts: number;
  objectives: string[];
  scrimsWon: number;
  scrimsLost: number;
  scrimShareP90: number;
  unavailable: number;
  /** Per squad player at the season's end: age, overall gained (sessions, scrims, series), coach's share. */
  players: { age: number; gain: number; sessions: number; scrims: number; series: number; coachShare: number }[];
}

/** rc.33 (BAL-04): the rating-gap buckets of `ArcSeason.seriesByGap` (user − opponent). */
export const ARC_GAP_BUCKETS: { key: string; max: number }[] = [
  { key: "≤ −6", max: -6 },
  { key: "−6 to −2", max: -2 },
  { key: "even (±2)", max: 2 },
  { key: "2 to 6", max: 6 },
  { key: "≥ 6", max: Infinity },
];

function gapBucketOf(gap: number): string {
  return (ARC_GAP_BUCKETS.find((b) => gap <= b.max) ?? ARC_GAP_BUCKETS[ARC_GAP_BUCKETS.length - 1]).key;
}

export interface ArcCareer {
  region: Region;
  difficulty: CareerDifficulty;
  policy: ArcPolicyId;
  seed: number;
  seasons: ArcSeason[];
  /** Why the career stopped before its last season (insolvency, a softlock), else null. */
  ended: CareerEndReason | "softlock" | null;
  softlock: string | null;
  firstMajorSeason: number | null;
  firstWorldsSeason: number | null;
  worldsTitleSeason: number | null;
  /** rc.33 (RTW-02): the season the first real sponsor deal was signed (null = never; absent in older dumps). */
  firstSponsorSeason?: number | null;
  ms: number;
}

/** Running tallies for the season in progress. */
interface Tally {
  seenLedger: Set<string>;
  income: Record<string, number>;
  spend: Record<string, number>;
  balanceMin: number;
  mondaysNegative: number;
  bankLoans: number;
  signings: number;
  starSignings: number;
  sales: number;
  series: Partial<Record<EventTier, [number, number]>>;
  seriesByGap: Record<string, [number, number]>;
  /** rc.34: bootcamps booked (the opt-in 5-A measurement). */
  bootcamps: number;
  /** rc.34: the days a training proposal held the clock (t1). */
  promptDays: Set<number>;
  /** rc4 F4: the fee offers out, and the starter each one replaces when it completes (null = none). */
  feePlans: Map<string, string | null>;
}

function newTally(save: CareerSave, seen: Set<string>, feePlans: Map<string, string | null> = new Map()): Tally {
  return {
    seenLedger: seen,
    income: {},
    spend: {},
    balanceMin: save.finances.balance,
    mondaysNegative: 0,
    bankLoans: 0,
    signings: 0,
    starSignings: 0,
    sales: 0,
    series: {},
    seriesByGap: {},
    bootcamps: 0,
    promptDays: new Set(),
    feePlans, // rc4 F4
  };
}

/** rc.34 (DEV-03): the season's training read off its filed summaries (call after the rollover's filing, or at the end). */
function trainingOfSeason(save: CareerSave, seasonIndex: number, t: Tally): ArcTraining {
  const hist = trainingOf(save).history.filter((h) => h.seasonIndex === seasonIndex);
  const shares: number[] = [];
  const byPlayer = new Map<string, ArcTraining["players"][number]>();
  let won = 0;
  let lost = 0;
  let unavailable = 0;
  for (const h of hist) {
    for (const [w, l] of Object.values(h.scrims)) {
      won += w;
      lost += l;
    }
    for (const p of h.players) {
      const gain = p.after - p.before;
      if (p.sessions + p.scrims > 0.01) shares.push(p.scrims / (p.sessions + p.scrims + p.seriesGain));
      if (p.unavailable) unavailable += 1;
      const row = byPlayer.get(p.id) ?? { age: 0, gain: 0, sessions: 0, scrims: 0, series: 0, coachShare: 0 };
      row.gain += gain;
      row.sessions += p.sessions;
      row.scrims += p.scrims;
      row.series += p.seriesGain;
      row.coachShare += p.coachShare;
      byPlayer.set(p.id, row);
    }
  }
  for (const [id, row] of byPlayer) {
    const sq = save.squad.find((p) => p.id === id);
    row.age = sq ? ageOf(sq.birthYear, seasonIndex) : 0;
  }
  const sorted = [...shares].sort((a, b) => a - b);
  const r2 = (n: number) => Math.round(n * 100) / 100;
  return {
    summaries: hist.length,
    prompts: t.promptDays.size,
    objectives: [...hist].reverse().map((h) => h.package?.objective ?? "base"),
    scrimsWon: won,
    scrimsLost: lost,
    scrimShareP90: sorted.length ? r2(sorted[Math.min(sorted.length - 1, Math.round(0.9 * (sorted.length - 1)))]) : 0,
    unavailable,
    players: [...byPlayer.values()].map((r) => ({
      age: r.age,
      gain: r2(r.gain),
      sessions: r2(r.sessions),
      scrims: r2(r.scrims),
      series: r2(r.series),
      coachShare: r2(r.coachShare),
    })),
  };
}

/**
 * rc.33 (BAL-04): books the user's series of a finished event (called right
 * before finishEvent): won / lost by tier and by the rating gap at the series
 * (each side's rating with the AI shift left out — the presets' edge is what
 * the win rate at an even gap measures).
 */
function countSeries(save: CareerSave, t: Tally): void {
  const ev = save.activeEvent;
  if (!ev || ev.tournament.stage !== "finished") return;
  const tr = ev.tournament;
  const intrinsic = (id: string) => {
    const r = tr.teams[id]?.rating;
    return r ? r.total - r.difficultyShift : 0;
  };
  const byTier = (t.series[ev.def.tier] ??= [0, 0]);
  for (const s of [...tr.swiss.rounds.flatMap((r) => r.series), ...(tr.playoffs?.rounds.flatMap((r) => r.series) ?? [])]) {
    if (s.teamAId !== "user" && s.teamBId !== "user") continue;
    const opponent = s.teamAId === "user" ? s.teamBId : s.teamAId;
    const slot = s.winnerTeamId === "user" ? 0 : 1; // [won, lost]
    byTier[slot] += 1;
    const gap = Math.round((intrinsic("user") - intrinsic(opponent)) * 10) / 10;
    (t.seriesByGap[gapBucketOf(gap)] ??= [0, 0])[slot] += 1;
  }
}

/** Books every ledger line not seen yet (ids are unique; the tail is a ring buffer). */
function track(save: CareerSave, t: Tally): void {
  for (const line of save.finances.ledger) {
    if (t.seenLedger.has(line.id)) continue;
    t.seenLedger.add(line.id);
    const into = line.amount >= 0 ? t.income : t.spend;
    into[line.kind] = (into[line.kind] ?? 0) + Math.abs(line.amount);
  }
  t.balanceMin = Math.min(t.balanceMin, save.finances.balance);
}

// ---------------------------------------------------------------------------
// Money helpers
// ---------------------------------------------------------------------------

/** rc.32: the statement the Monday books (the season's money index, the founding partner) — what Finances shows. */
function statementOf(save: CareerSave) {
  return weeklyStatementOf(save);
}

/** v2.2 MANDATE: the board's goals this manager works (null: a founded club, an unread mandate, or a policy that ignores it). */
function mandateFor(save: CareerSave, policy: ArcPolicy): BoardMandate | null {
  if (!policy.followsMandate) return null;
  const m = mandateOf(save);
  return m && m.acknowledged && save.phase === "running" ? m : null;
}

/** v2.2 MANDATE: does a move of `cost` up front and `extraPerSplit` in wages keep the money goal? */
function mandateAllows(save: CareerSave, cost: number, extraPerSplit: number, policy: ArcPolicy): boolean {
  const m = mandateFor(save, policy);
  if (!m || m.money.met !== null) return true;
  const g = m.money;
  if (g.kind === "netSpend") return transferMoneyOf(save).net + cost <= g.amount;
  if (g.kind === "cashFloor") return save.finances.balance - cost >= g.amount;
  if (g.kind === "wagesUnder") return extraPerSplit <= 0 || billsOf(save).wages + weeklyOf(extraPerSplit) <= g.amount;
  return true;
}

/** v2.2 MANDATE: players the squad goal names to keep (the core, the player to renew, the prospect). */
function mandateKeeps(save: CareerSave, policy: ArcPolicy): Set<string> {
  const m = mandateFor(save, policy);
  if (!m || (m.squad.kind !== "keepCore" && m.squad.kind !== "renew" && m.squad.kind !== "youthEvents")) return new Set();
  return new Set(m.squad.playerIds ?? []);
}

/** Can the books carry `extraPerSplit` more in wages and `cost` up front? */
function affordable(save: CareerSave, cost: number, extraPerSplit: number, policy: ArcPolicy): boolean {
  if (!mandateAllows(save, cost, extraPerSplit, policy)) return false;
  const stmt = statementOf(save);
  const net = stmt.net - weeklyOf(extraPerSplit);
  const after = save.finances.balance - cost;
  // The spender only keeps the lights on for two months; it borrows the rest.
  if (policy.market === "stars") return after >= -2_000 && (net >= 0 || after / -net >= 8);
  // Everyone else keeps four weeks of wages and never plans to burn the rest within a split.
  return after >= 4 * stmt.payroll && (net >= 0 || after / -net >= 10);
}

// ---------------------------------------------------------------------------
// The market (window moves)
// ---------------------------------------------------------------------------

interface Candidate {
  view: CareerPlayerView;
  /** rc4 F4: under contract (bought on a fee offer), and his asking fee. */
  contracted: boolean;
  ask: number;
  cost: number;
  salaryPerSplit: number;
  /** The scouted band's midpoint — what the market screen shows. */
  potentialRead: number;
}

function candidatesFor(save: CareerSave): Candidate[] {
  const cap = signCapOf(save);
  // rc.32: the Market's own listing (a page of signable free agents always shown).
  const listing = listingFor({
    world: save.world,
    squadIds: save.squad.map((p) => p.id),
    seasonIndex: save.clock.seasonIndex,
    careerSeed: save.careerSeed,
    signableCap: cap,
  });
  const out: Candidate[] = [];
  const add = (view: CareerPlayerView, splitsRemaining: number | null) => {
    if (signingLevelOf(view) > cap) return;
    const pack = askPackageFor(view, {
      rep: save.reputation,
      seasonIndex: save.clock.seasonIndex,
      difficulty: save.difficulty,
      careerSeed: save.careerSeed,
      lengthSeasons: 2,
      contracted: splitsRemaining === null ? undefined : { splitsRemaining },
      growthModel: growthModelOf(save.world),
    });
    const level = Math.min(2, Math.max(0, Number(save.scouted[view.id] ?? 0))) as ScoutLevel;
    // rc.32: the band the market screen shows (the save's development model).
    // rc.37 (F1): and its band model (the uniform band from rc.37 on).
    const band = scoutedBand(view.potential, view.overall, level, save.careerSeed, view.id, growthModelOf(save.world), {
      uniform: readsUniformBand(save.bandModel),
    });
    out.push({
      view,
      contracted: splitsRemaining !== null, // rc4 F4
      ask: pack.fee, // rc4 F4
      cost: pack.fee + pack.signingBonus,
      salaryPerSplit: pack.salaryPerSplit,
      potentialRead: (band.min + band.max) / 2,
    });
  };
  for (const view of listing.freeAgents) add(view, null);
  for (const c of listing.contracted) add(c.view, c.splitsRemaining);
  return out;
}

function starters(save: CareerSave) {
  return save.squad.filter((p) => save.starterIds.includes(p.id));
}

/** rc4 F4 (R397): fee offers on (rc.3's instant buy when off). */
const feeOffersOn = (): boolean => CAREER_TRANSFER.feeOffer.enabled;

/**
 * rc4 F4 (R397, R406): the market takes an offer for him today. A player under
 * contract who is "Just signed" (the 2027 movers until the winter window), out
 * of tries or too dear for the books is passed over for the next one on the
 * list, as the Market's tag tells a manager to.
 */
function offerable(save: CareerSave, c: Candidate): boolean {
  return !c.contracted || !feeOffersOn() || "plan" in feeOfferPlanFor(save, c.view.id, feeAskOf(save, c.view.id) ?? c.ask);
}

function sign(save: CareerSave, c: Candidate, t: Tally, releaseId?: string): CareerSave | null {
  // rc4 F4 (R397): no instant buy. A player under contract is an offer at his asking fee (always
  // agreed, answered the next day); `completeFeeDeals` signs him then, `releaseId` leaving in the same move.
  if (c.contracted && feeOffersOn() && !agreedFeeOfferFor(save, c.view.id)) {
    const sent = sendFeeOfferFlow(save, c.view.id, feeAskOf(save, c.view.id) ?? c.ask);
    if (sent.error) return null;
    t.feePlans.set(c.view.id, releaseId ?? null);
    return sent.save;
  }
  // ECO-03 (R47): the slot follows the squad (an open seat, else the reserve); the price never changes.
  const res = signPlayerFlow(save, c.view.id, { lengthSeasons: 2, releaseId });
  if (res.error) return null;
  t.signings += 1;
  if (c.view.overall >= 88) t.starSignings += 1;
  return res.save;
}

/**
 * rc4 F4 (R397–R402): the org's answers, the day they come (an agreed or
 * countered offer holds the clock like a bid, R110). A counter is taken when
 * the books allow it; an agreed fee is signed on (the planned starter leaves
 * in the same move); a deal that cannot complete is walked away from. An
 * event in progress locks the roster and the deal holds nothing until it
 * ends, so it waits for the call after the event.
 */
function completeFeeDeals(input: CareerSave, policy: ArcPolicy, t: Tally): CareerSave {
  if (input.activeEvent || input.phase !== "running") return input;
  let save = input;
  for (const o of feeOffersOf(save)) {
    if (o.status === "waiting") continue;
    if (o.status === "countered") {
      const taken = affordable(save, o.fee, 0, policy) ? acceptFeeCounterFlow(save, o.id) : null;
      if (!taken || taken.error) {
        save = withdrawFeeOfferFlow(save, o.id);
        t.feePlans.delete(o.playerId);
        continue;
      }
      save = taken.save;
    }
    const plan = t.feePlans.get(o.playerId) ?? null;
    const releaseId = plan && save.squad.some((p) => p.id === plan) ? plan : undefined;
    const res = signPlayerFlow(save, o.playerId, { lengthSeasons: 2, releaseId });
    if (res.error) save = withdrawFeeOfferFlow(save, o.id);
    else {
      save = res.save;
      t.signings += 1;
      if ((save.squad.find((p) => p.id === o.playerId)?.overall ?? 0) >= 88) t.starSignings += 1;
    }
    t.feePlans.delete(o.playerId);
  }
  return save;
}

/**
 * Open starter seats (contracts that ran out, retirements, a sale): every
 * policy fills them. RTW-05 (rc.33): no event plays short and the clock holds
 * before one, so a squad under three always signs — the cheapest player when
 * nothing fits the policy's budget. A free agent into an empty seat is never
 * refused for the window, and the cheapest one the org may sign never for
 * money (`careerFlow.emptySeatPriceFor`); a dearer one refused for money is
 * tried no more, so the cost-ordered fallback always reaches him.
 */
function fillSeats(input: CareerSave, policy: ArcPolicy, t: Tally, all: Candidate[] = candidatesFor(input)): CareerSave {
  let save = input;
  // rc4 F4 (R397): an open seat is filled today, so by a free agent (a player under contract is an offer that takes days).
  const pool = feeOffersOn() ? all.filter((c) => !c.contracted) : all;
  const byOverall = [...pool].sort((a, b) => b.view.overall - a.view.overall || a.view.id.localeCompare(b.view.id));
  const byCost = [...pool].sort((a, b) => a.cost - b.cost || b.view.overall - a.view.overall);
  const youngest = pool.filter((c) => c.view.age <= 19).sort((a, b) => b.potentialRead - a.potentialRead);
  // A refused signing (no funds for a fee while the Backer is owed, a closed
  // window…) is never retried in the same visit.
  const tried = new Set<string>();
  const pick = (list: Candidate[]) =>
    list.find((c) => !tried.has(c.view.id) && affordable(save, c.cost, c.salaryPerSplit, policy));
  while (starters(save).length < 3) {
    const c =
      pick(policy.market === "youth" ? youngest : byOverall) ??
      pick(byCost) ??
      (squadIsShort(save) ? byCost.find((x) => !tried.has(x.view.id)) : undefined);
    if (!c) break;
    tried.add(c.view.id);
    save = sign(save, c, t) ?? save;
  }
  return save;
}

/** RTW-05 test hook: one visit of the bot's seat filler (a squad under three always signs, broke or not). */
export function fillSeatsForTests(save: CareerSave, policyId: ArcPolicyId): CareerSave {
  return fillSeats(save, ARC_POLICIES[policyId], newTally(save, new Set()));
}

/** One window visit: fill open seats, then (by policy) one upgrade. */
function marketMoves(input: CareerSave, policy: ArcPolicy, t: Tally): CareerSave {
  // A visible sporting milestone changes the manager's strategy, not the
  // simulation: no season locks, free cash or guaranteed titles.
  if (policy.contendWhenReady && (input.stats.majorsQualified > 0 || input.history.some(s => s.majorsQualified > 0))) {
    policy = { ...policy, market: "upgrade" };
  }
  const pool = candidatesFor(input);
  let save = fillSeats(input, policy, t, pool);
  if (policy.prudent && save.finances.loan) return save;
  if (feeOffersOn() && feeOffersOf(save).length > 0) return save; // rc4 F4: one deal in flight at a time
  // v2.2 MANDATE: the squad goal first (a signing at the bar, a younger lineup), then the policy's own upgrade.
  const worked = mandateMarket(save, policy, t, pool);
  if (worked !== save) return worked;
  save = worked;
  const byOverall = [...pool].sort((a, b) => b.view.overall - a.view.overall || a.view.id.localeCompare(b.view.id));
  if (policy.market === "keep") return save;

  // 2. One upgrade per visit: release the weakest starter for a clearly better player.
  // M3 "value": a young player's upside counts (half the gap to his scouted potential), as a good manager reads it.
  const seasonIndex = save.clock.seasonIndex;
  const upside = (overall: number, potential: number, age: number) => (age <= 21 ? Math.max(0, potential - overall) * 0.5 : 0);
  const ownValue = (p: (typeof save.squad)[number]) => p.overall + upside(p.overall, p.potential, ageOf(p.birthYear, seasonIndex));
  const lineup = starters(save).sort((a, b) =>
    policy.market === "value" ? ownValue(a) - ownValue(b) : a.overall - b.overall);
  const weakest = lineup[0];
  if (!weakest) return save;
  const margin = policy.upgradeMargin ?? (policy.market === "stars" ? 1 : 3);
  const age = (v: CareerPlayerView) => v.age;
  const candValue = (c: Candidate) => c.view.overall + upside(c.view.overall, c.potentialRead, c.view.age);
  const list =
    policy.market === "value"
      ? pool
          .filter((c) => candValue(c) >= ownValue(weakest) + margin && c.view.overall >= weakest.overall - 1)
          .sort((a, b) => candValue(b) - candValue(a) || a.view.id.localeCompare(b.view.id))
      : policy.market === "youth"
      ? pool
          .filter((c) => age(c.view) <= 19 && c.potentialRead >= weakest.potential + 3 && c.view.overall >= weakest.overall - 2)
          .sort((a, b) => b.potentialRead - a.potentialRead)
      : byOverall.filter((c) => c.view.overall >= weakest.overall + margin);
  const severance = weakest.salaryPerSplit * Math.max(1, (weakest.contractEndSeason - save.clock.seasonIndex) * 3) * 0.5;
  if (mandateKeeps(save, policy).has(weakest.id)) return save;
  const c = list.find((x) => affordable(save, x.cost + severance, x.salaryPerSplit - weakest.salaryPerSplit, policy) && offerable(save, x)); // rc4 F4: offerable
  if (!c) return save;
  // rc4 F4 (R397): a player under contract is an offer first; the weakest starter leaves when it completes.
  if (c.contracted && feeOffersOn()) return sign(save, c, t, weakest.id) ?? save;
  const released = releasePlayerFlow(save, weakest.id);
  if (released.error) return save;
  return sign(released.save, c, t) ?? released.save;
}

/**
 * v2.2 MANDATE: one window move for the squad goal. signStarter: the cheapest
 * player at the bar replaces the weakest starter; ageUnder: a younger player
 * within two points replaces the oldest starter. Returns the save unchanged
 * when nothing fits (the books, the money goal, the market).
 */
function mandateMarket(save: CareerSave, policy: ArcPolicy, t: Tally, pool: Candidate[]): CareerSave {
  const m = mandateFor(save, policy);
  if (!m || m.squad.met !== null || squadProgressOf(save, m.squad).onTrack) return save;
  const g = m.squad;
  const lineup = starters(save);
  const keep = mandateKeeps(save, policy);
  const severanceOf = (p: (typeof lineup)[number]) => p.salaryPerSplit * Math.max(1, (p.contractEndSeason - save.clock.seasonIndex) * 3) * 0.5;
  let out: (typeof lineup)[number] | undefined;
  let list: Candidate[] = [];
  if (g.kind === "signStarter") {
    out = [...lineup].sort((a, b) => a.overall - b.overall)[0];
    list = pool.filter((c) => Math.round(c.view.overall) >= g.value).sort((a, b) => a.cost - b.cost || b.view.overall - a.view.overall);
  } else if (g.kind === "ageUnder") {
    const s = save.clock.seasonIndex;
    out = [...lineup].sort((a, b) => ageOf(a.birthYear, s) - ageOf(b.birthYear, s) || a.overall - b.overall).pop();
    if (out) {
      const floor = out.overall - 2;
      list = pool.filter((c) => c.view.age <= g.value - 1 && c.view.overall >= floor).sort((a, b) => b.view.overall - a.view.overall);
    }
  }
  if (!out || keep.has(out.id) || !list.length) return save;
  const leaving = out;
  // The board's ask never sinks the books: the season's projected end (contracted income only, the sponsor through its
  // own last Monday) still holds four weeks of payroll after the fee and the new wage, and the weekly net stays >= 0.
  const budget = seasonBudgetOf(save);
  const safe = (x: Candidate) => {
    const stmt = statementOf(save);
    const cost = x.cost + severanceOf(leaving);
    const extra = weeklyOf(x.salaryPerSplit - leaving.salaryPerSplit);
    const end = (budget?.projectedEnd ?? save.finances.balance) - cost - Math.max(0, extra) * (budget?.mondaysLeft ?? 0);
    return end >= 4 * stmt.payroll && save.finances.balance - cost >= 8 * stmt.payroll && stmt.net - extra >= 0;
  };
  const c = list.find((x) => safe(x) && affordable(save, x.cost + severanceOf(leaving), x.salaryPerSplit - leaving.salaryPerSplit, policy) && offerable(save, x)); // rc4 F4: offerable
  if (!c) return save;
  if (c.contracted && feeOffersOn()) return sign(save, c, t, leaving.id) ?? save; // rc4 F4 (R397): the offer first
  const released = releasePlayerFlow(save, leaving.id);
  if (released.error) return save;
  return sign(released.save, c, t) ?? released.save;
}

/** v2.2 MANDATE: the prospect the squad goal names starts once he is within four points of the weakest starter. */
function mandateLineup(save: CareerSave, policy: ArcPolicy): CareerSave {
  const m = mandateFor(save, policy);
  if (!m || m.squad.kind !== "youthEvents" || save.activeEvent) return save;
  const id = m.squad.playerIds?.[0];
  const p = save.squad.find((x) => x.id === id);
  if (!p || save.starterIds.includes(p.id)) return save;
  const weakest = [...starters(save)].sort((a, b) => a.overall - b.overall)[0];
  if (!weakest || p.overall < weakest.overall - 4) return save;
  const ids = save.starterIds.map((x) => (x === weakest.id ? p.id : x)) as [string, string, string];
  const res = setStartersFlow(save, ids);
  return res.error ? save : res.save;
}

// ---------------------------------------------------------------------------
// Other decisions
// ---------------------------------------------------------------------------

/**
 * The final-season renewals (W24, after the W23 telegraph). "all" signs every
 * expiring player at the fresh ask — the naive manager. "selective" keeps a
 * player only while he is worth a seat and the books carry the new wage, and
 * signs at the floor of the talk's zone (rc.33 ECO-11; rc.32 opened at 92 % of
 * the ask and paid the ask on a rejection).
 */
function renewals(input: CareerSave, policy: ArcPolicy): CareerSave {
  let save = input;
  const seasonIndex = save.clock.seasonIndex;
  const lineupFloor = Math.min(...starters(save).map((p) => p.overall));
  const expiring = save.squad
    .filter((p) => p.contractEndSeason === seasonIndex)
    .sort((a, b) => b.overall - a.overall || a.id.localeCompare(b.id));
  const core = new Set(
    [...starters(save)].sort((a, b) => b.overall - a.overall).slice(0, 3).map((p) => p.id),
  );
  const named = mandateFor(save, policy)?.squad.kind === "renew" ? (mandateFor(save, policy)?.squad.playerIds?.[0] ?? null) : null;
  for (const p of expiring) {
    const young = ageOf(p.birthYear, seasonIndex) <= 21;
    // v2.2 MANDATE: the board asked for this renewal: it is signed at the floor of the talk, else at the ask.
    if (p.id === named) {
      const talk = renewalTalkFor(save, p, 2);
      const res = renewPlayerFlow(save, p.id, 2, { weekly: talk.zone.floorWeekly });
      const done = res.error ? renewPlayerFlow(save, p.id, 2) : res;
      if (!done.error) {
        save = done.save;
        continue;
      }
    }
    if (policy.renew === "core" && (core.has(p.id) || (young && p.potential >= lineupFloor + 3))) {
      // The core stays at any wage one split of the books can carry: four weeks of payroll left
      // after the raise, and a weekly loss the balance covers for at least six weeks.
      const talk = renewalTalkFor(save, p, 2);
      const stmt = statementOf(save);
      const net = stmt.net - weeklyOf(talk.ask.wagePerSplit - p.salaryPerSplit);
      const runway = policy.prudent ? 12 : 6;
      if (!(policy.prudent && save.finances.loan) && save.finances.balance >= 4 * stmt.payroll && (net >= 0 || save.finances.balance / -net >= runway)) {
        const res = renewPlayerFlow(save, p.id, 2, { weekly: talk.zone.floorWeekly });
        save = res.error ? renewPlayerFlow(save, p.id, 2).save : res.save;
        continue;
      }
    }
    if (policy.renew === "all") {
      const res = renewPlayerFlow(save, p.id, 2);
      if (!res.error) save = res.save;
      continue;
    }
    if (p.overall < lineupFloor - 1 && !young) continue;
    // The renewal ask, from the talk renewPlayerFlow answers with.
    const talk = renewalTalkFor(save, p, 2);
    const ask = talk.ask.wagePerSplit;
    if (!affordable(save, 0, ask - p.salaryPerSplit, policy)) continue;
    // rc.33 (ECO-11): the zone is shown, so a negotiating manager signs at his
    // floor (his share ask, the least wage he takes this window) — about what
    // rc.32's 92 % opening paid on average (a third of them took it).
    const res = renewPlayerFlow(save, p.id, 2, { weekly: talk.zone.floorWeekly });
    save = res.error ? renewPlayerFlow(save, p.id, 2).save : res.save;
  }
  return save;
}

function chooseSponsor(save: CareerSave, policy: ArcPolicy): CareerSave {
  const offers = save.sponsorOffers ?? [];
  if (offers.length === 0) return save;
  const weekly = (o: (typeof offers)[number]) => o.terms?.weekly ?? weeklyOf(o.basePerSplit);
  const sorted = [...offers].sort((a, b) => weekly(b) - weekly(a) || a.sponsorId.localeCompare(b.sponsorId));
  const byProfile =
    policy.sponsor === "best" || policy.sponsor === "worst"
      ? null
      : (offers.find((o) => o.terms?.profile === policy.sponsor) ?? null);
  // A profile pick on offers from before rc.34 (no profile) falls back to the best base, as rc.33's harness did.
  const pick = byProfile ?? (policy.sponsor === "worst" ? sorted[sorted.length - 1] : sorted[0]);
  const res = chooseSponsorFlow(save, pick.sponsorId);
  return res.error ? save : res.save;
}

/** rc.34 (ECO-05): answer the day's insert — its fee ("a") when the policy takes other income, else "b". */
function answerInsert(save: CareerSave, policy: ArcPolicy): CareerSave {
  const def = save.pendingInsert ? insertById.get(save.pendingInsert.id) : undefined;
  const pays = (def?.options.find((o) => o.key === "a")?.effects.money ?? 0) > 0;
  return resolveInsertFlow(save, policy.others === "take" && pays ? "a" : "b").save;
}

function coachMoves(save: CareerSave, policy: ArcPolicy): CareerSave {
  if (policy.coach === "none" || gateRepOf(save) < CAREER_UNLOCKS.coachRep) return save;
  if (policy.prudent && save.finances.loan) return save;
  const candidates = coachCandidatesFor(save)
    .filter((c) => c.id !== save.coach?.id && !coachHireRefusalFor(gateRepOf(save), c))
    .sort((a, b) => b.overall - a.overall || a.id.localeCompare(b.id));
  const budget = (c: { salaryPerSplit: number }) =>
    affordable(save, save.coach ? save.coach.salaryPerSplit : 0, c.salaryPerSplit - (save.coach?.salaryPerSplit ?? 0), policy);
  const pick =
    policy.coach === "churn"
      ? candidates.find(budget)
      : candidates.find((c) => (save.coach ? c.overall >= save.coach.overall + 3 : true) && budget(c));
  if (!pick) return save;
  const res = hireCoachFlow(save, pick);
  return res.error ? save : res.save;
}

/** M3: support spending (psychologist, bootcamp) keeps `supportRunwayWeeks` of payroll in the bank. */
function supportOk(save: CareerSave, policy: ArcPolicy, cost = 0): boolean {
  if (policy.prudent && save.finances.loan) return false;
  if (policy.supportRunwayWeeks === undefined) return true;
  return save.finances.balance - cost >= policy.supportRunwayWeeks * statementOf(save).payroll;
}

function borrow(save: CareerSave, t: Tally): CareerSave {
  if (save.finances.balance >= 0 || save.finances.bankLoan || save.finances.loan) return save;
  for (const amount of [50_000, 25_000, 12_000, 6_000, 3_000]) {
    const res = takeBankLoanFlow(save, amount);
    if (!res.error) {
      t.bankLoans += 1;
      return res.save;
    }
  }
  return save;
}

/** Opt-in behaviours that measure one lever without changing the default sweeps. */
interface ArcOpts {
  /** rc.34: book a bootcamp each split (CAREER_GEAR.bootcampSpan decides how long it lasts). */
  bootcamp?: boolean;
  onEvent?: (save: CareerSave) => void;
}

/** Today's decisions, in the order a player meets them. */
function decide(input: CareerSave, policy: ArcPolicy, t: Tally, opts: ArcOpts = {}): CareerSave {
  let save = input;
  // rc.34: a money notice (the emergency loan, its deadline) is read, as the modal makes a player do —
  // nothing in the books moves, and the clock never waits on an unread one.
  while (moneyNoticeOf(save)) save = acknowledgeMoneyNoticeFlow(save);
  // rc4 F4 (R398): the orgs' answers to the bot's fee offers (an answered offer holds the clock).
  save = completeFeeDeals(save, policy, t);
  // RTW-05 (rc.33): a squad under three signs first — no event starts short.
  if (!save.activeEvent && save.phase === "running" && squadIsShort(save)) save = fillSeats(save, policy, t);
  // rc.39 F6 (R103): a starter ruled out with no reserve — the cheapest free agent signs as one
  // (never refused for money), else a regional or its qualifier is sat out.
  if (!save.activeEvent && save.phase === "running" && uncoveredAbsenceOf(save)) {
    const cheapest = [...candidatesFor(save)].filter((c) => !c.contracted || !feeOffersOn()).sort( // rc4 F4: signs today
      (a, b) => a.cost - b.cost || a.salaryPerSplit - b.salaryPerSplit || b.view.overall - a.view.overall,
    );
    // Miguel (10/11): a reserve only signs in a window; outside one the event is sat out.
    for (const c of isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save)) ? cheapest.slice(0, 6) : []) {
      if (!uncoveredAbsenceOf(save)) break;
      save = sign(save, c, t) ?? save;
    }
    if (uncoveredAbsenceOf(save) && canSkipShortSquadEvent(save)) save = skipShortSquadEventFlow(save).save;
  }
  // The user's event: instant sim; a two-day event pauses on Saturday (tomorrow plays Sunday).
  if (save.activeEvent) {
    save = simEventToEnd(save);
    if (!isEventPaused(save) && save.activeEvent?.tournament.stage === "finished") {
      countSeries(save, t);
      opts.onEvent?.(save);
      save = lockerAfterWrite(save, finishEvent(save)); // rc9 LOCKER: the finish write the store sees
    }
  } else if (save.pendingEventDef && save.pendingEventDef.day === save.clock.day) {
    save = simEventToEnd(startEvent(save, false));
    if (!isEventPaused(save) && save.activeEvent?.tournament.stage === "finished") {
      countSeries(save, t);
      opts.onEvent?.(save);
      save = lockerAfterWrite(save, finishEvent(save)); // rc9 LOCKER: the finish write the store sees
    }
  }
  if (save.phase !== "running") return save;
  save = completeFeeDeals(save, policy, t); // rc4 F4: after the event (a paused one defers it to Sunday's end)
  // rc.36 (SUN-01): back in HQ on Saturday evening — Sunday is started with the policy's briefing
  // (the loop's next day is Sunday).
  if (sundayStopHolds(save)) save = recordSundayBriefingFlow(save, policy.briefing).save;
  if (save.pendingInsert && save.pendingInsert.day === save.clock.day) save = answerInsert(save, policy);
  // Every offered cup is entered (the store's enterUnofficial).
  if (save.unofficialOffer && !save.pendingEventDef && !save.activeEvent) {
    save = { ...structuredClone(save), pendingEventDef: save.unofficialOffer };
  }
  save = chooseSponsor(save, policy);
  save = mandateLineup(save, policy);
  const salesGoal = mandateFor(save, policy)?.money;
  const keeps = mandateKeeps(save, policy);
  for (const bid of save.pendingOffers.filter((o) => o.status === "pending" && o.direction === "out")) {
    const net = statementOf(save).net;
    const tight = net < 0 && save.finances.balance / -net < 8;
    // v2.2 MANDATE: a bid for a reserve while the sales goal is open is taken; a player the squad goal names stays,
    // unless the books are tight: survival first (keeping the core while the cash ran out took two 2027 careers to
    // insolvency in the probe, NA Hard mid and underdog, seed 30000).
    const forSale = salesGoal?.kind === "sales" && salesGoal.met === null && !save.starterIds.includes(bid.playerId) && transferMoneyOf(save).in < salesGoal.amount;
    const sellable = (!keeps.has(bid.playerId) || tight) && (forSale || (policy.bids === "whenTight" && tight));
    const sold = sellable && !save.activeEvent ? acceptBidFlow(save, bid.id) : null;
    if (sold && !sold.error) t.sales += 1;
    save = sold && !sold.error ? sold.save : declineBidFlow(save, bid.id);
  }
  const week = weekOfDay(save.clock.day);
  const dow = dayOfWeekOf(save.clock.day);
  const frozen = Boolean(policy.prudent && save.finances.loan);
  if (policy.infrastructure && !frozen && dow === 1 && !save.activeEvent) {
    for (const gear of CAREER_GEAR.items) {
      if (save.finances.gear[gear.id]) continue;
      if (gateRepOf(save) < gear.repGate) break;
      const bought = buyGearFlow(save, gear.id);
      if (bought.error) break;
      const statement = statementOf(bought.save);
      if (bought.save.finances.balance >= (policy.supportRunwayWeeks ?? 8) * statement.payroll &&
        (statement.net >= 0 || bought.save.finances.balance / -statement.net >= 12)) save = bought.save;
      else break;
    }
  }
  if (policy.fullSupport && !frozen && dow === 1 && !save.activeEvent) {
    const hired = !save.finances.gear.psychologist && gateRepOf(save) >= CAREER_GEAR.psychologistRep ? setPsychologistFlow(save, true) : null;
    if (hired && !hired.error) {
      const extra = save.finances.gear.psychologist ? 0 : psychologistPerSplitFor(save.clock.seasonIndex);
      if (affordable(save, 0, extra, policy) && supportOk(save, policy)) save = hired.save;
    }
    // A human can hire a first coach as soon as the unlock is earned.
    if (!save.coach) save = coachMoves(save, policy);
  }
  if (!save.activeEvent) {
    if (isWindowWeek(week, seasonModelOf(save)) && (dow === 1 || dow === 4)) save = marketMoves(save, policy, t);
    if (isWindowStartWeek(week, seasonModelOf(save)) && dow === 2 && week <= 2) save = coachMoves(save, policy);
    if (week === 24 && dow === 1) save = renewals(save, policy);
  }
  // rc.34 (DEV-03): training is a package per period, never a weekly click —
  // a waiting proposal is approved (the bot never adjusts). rc.36 (front T2):
  // nothing runs until a plan is picked — the policy starts each cycle.
  if (trainingDecisionOf(save)) {
    t.promptDays.add(save.clock.seasonIndex * 1000 + save.clock.day);
    save = approveTrainingProposalFlow(save).save;
  }
  save = startArcCycle(save, policy);
  // rc.34 (HQ decision 5-A's measurement, opt-in): a bootcamp on the first
  // Monday of each split it is affordable — `bootcamp` in playArcCareer's cfg.
  if ((opts.bootcamp || policy.fullSupport) && dow === 1 && !save.activeEvent && !save.finances.bootcampUsedThisSplit) {
    const tier = bootcampTierFor(gateRepOf(save));
    if (tier !== 0 && affordable(save, bootcampCostFor(tier, save.clock.seasonIndex), 0, policy) && supportOk(save, policy, bootcampCostFor(tier, save.clock.seasonIndex))) {
      const res = runBootcampFlow(save);
      if (!res.error) {
        save = res.save;
        t.bootcamps += 1;
      }
    }
  }
  if (policy.bank) save = borrow(save, t);
  return save;
}

// ---------------------------------------------------------------------------
// The career
// ---------------------------------------------------------------------------

/**
 * rc.32 (BAL-02): the bot keeps rc.31's "balanced" prefs on every difficulty
 * (the presets would otherwise change how much is delegated), so the economy
 * probe and the arc sweeps stay comparable across versions.
 */
const ARC_BOT_PREFS: CareerPrefs = {
  managementStyle: "balanced",
  autoTrain: true,
  autoEnterUnofficials: true,
  playbackDefault: "full",
  newsDigest: true,
};

function inputFor(region: Region, difficulty: CareerDifficulty, policy: ArcPolicy): CreateCareerInput {
  return {
    // rc.34 (DEV-03): the policy's training mode, never the preset's (comparable across difficulties).
    trainingMode: policy.training === "delegate" ? "auto" : "manual",
    identity: {
      orgName: "Arc Bot",
      abbrev: "ARC",
      managerName: "Bot",
      country: "BR",
      region,
      crestId: "shield",
      colors: { primary: "#f97316", secondary: "#fde68a" },
      buffType: "consistency",
    },
    difficulty,
    prefs: ARC_BOT_PREFS,
    rosterKey: policy.rosterKey,
  };
}

function squadRows(save: CareerSave): ArcSquadRow[] {
  return save.squad.map((p) => ({
    id: p.id,
    kind: p.kind,
    role: p.role,
    age: ageOf(p.birthYear, save.clock.seasonIndex),
    overall: Math.round(p.overall * 10) / 10,
    potential: p.potential,
    joinedSeason: p.joinedSeason,
  }));
}

/**
 * rc9 LOCKER: the store's per-write hook on one write (a no-op with FEATURES.lockerRoom off). The
 * finish write must be its own write: its prev holds the tournament the results are read from.
 */
function lockerAfterWrite(prev: CareerSave, next: CareerSave): CareerSave {
  lockerRoomAfter(prev, next);
  return next;
}

/** Plays `seasons` seasons (continuing past a title / the timeline like the store's "continue"). */
export function playArcCareer(cfg: {
  region: Region;
  difficulty: CareerDifficulty;
  policy: ArcPolicyId;
  seed: number;
  seasons: number;
  /** Wall-clock budget: past it the career stops as a softlock with where it stood. */
  budgetMs?: number;
  /** rc.34 (5-A's measurement, opt-in): book a bootcamp each split. */
  bootcamp?: boolean;
  rosterKey?: CreateCareerInput["rosterKey"];
  fullSupport?: boolean;
  /** Observer of a finished user event before its real settlement. */
  onEvent?: (save: CareerSave) => void;
  /** rc.34: override the policy's sponsor pick (the probe's ECON_SPONSOR). */
  sponsor?: ArcSponsorPick;
  /** rc.34: override the policy's other-income answer (the probe's ECON_OTHERS). */
  others?: ArcPolicy["others"];
  /** rc.36 (UX-02): read each season's start (day 1, its goal set) and end (the review) — the goals probe. */
  onSeason?: (moment: "start" | "end", save: CareerSave) => void;
  /** Test-only observation after each real-flow day, including the founding day. */
  onDay?: (save: CareerSave) => void;
  /** rc.54 (cutover rehearsal): continue a REAL save (already through the store's
   *  load-time migration) instead of founding a career. `seasons` then counts
   *  from the save's current season. */
  startFrom?: CareerSave;
  /** M3: test-only overrides of the policy's fields (the region-curve probe's RC_OVERRIDE). */
  policyOverride?: Partial<Omit<ArcPolicy, "id">>;
  /** v2.2 board front: the package the bot takes each season (default expected). */
  boardPackage?: PackageId;
  /** v2.2 board front: accept an unsolicited off-season approach when one comes. */
  boardApproach?: boolean;
  /** rc9 LOCKER (test-only): answer the locker room's talks each day (default: they lapse to the neutral answer). */
  lockerDay?: (save: CareerSave) => CareerSave;
}): ArcCareer {
  // rc9 LOCKER: the store runs `lockerRoomAfter` on every write; the bot ran none, so no battery ever
  // played the locker room. A no-op with FEATURES.lockerRoom off (flag-off careers stay bit-identical).
  const locker = (prev: CareerSave, next: CareerSave): CareerSave => {
    lockerRoomAfter(prev, next);
    return next;
  };
  const t0 = Date.now();
  const policy: ArcPolicy = {
    ...ARC_POLICIES[cfg.policy],
    ...(cfg.policyOverride ?? {}),
    ...(cfg.rosterKey ? { rosterKey: cfg.rosterKey } : {}),
    ...(cfg.fullSupport !== undefined ? { fullSupport: cfg.fullSupport, infrastructure: cfg.fullSupport } : {}),
    ...(cfg.sponsor ? { sponsor: cfg.sponsor } : {}),
    ...(cfg.others ? { others: cfg.others } : {}),
  };
  let save = cfg.startFrom ?? createCareerSave(inputFor(cfg.region, cfg.difficulty, policy), cfg.seed);
  const out: ArcCareer = {
    region: cfg.region,
    difficulty: cfg.difficulty,
    policy: cfg.policy,
    seed: cfg.seed,
    seasons: [],
    ended: null,
    softlock: null,
    firstMajorSeason: null,
    firstWorldsSeason: null,
    worldsTitleSeason: null,
    firstSponsorSeason: null,
    ms: 0,
  };
  const seen = new Set<string>(save.finances.ledger.map((l) => l.id));
  const feePlans = new Map<string, string | null>(); // rc4 F4

  for (let s = 0; s < cfg.seasons; s++) {
    const t = newTally(save, seen, feePlans); // rc4 F4: feePlans
    cfg.onSeason?.("start", save);
    let blocked = 0;
    let guard = 0;
    while (save.phase === "running" && guard++ < DAYS_PER_SEASON * 4) {
      if (Date.now() - t0 > (cfg.budgetMs ?? 120_000)) {
        out.softlock = `budget: season ${save.clock.seasonIndex} day ${save.clock.day} squad ${save.squad.length} starters ${starters(save).length} event ${save.pendingEventDef?.id ?? "-"}/${save.activeEvent?.def.id ?? "-"}`;
        break;
      }
      save = boardAutoAnswer(save, cfg.boardPackage); // v2.2 board front: a no-op with the flag off
      if (cfg.lockerDay) save = locker(save, cfg.lockerDay(save)); // rc9 LOCKER
      save = locker(save, decide(save, policy, t, { bootcamp: cfg.bootcamp, onEvent: cfg.onEvent })); // rc9 LOCKER: the store's hook
      save = locker(save, answerQuietDefaultsFlow(save)); // rc.5 (R437): talks, media offers and posts hold now; the bot gives the old lapse's answer
      track(save, t);
      cfg.onDay?.(save);
      if (save.sponsor && out.firstSponsorSeason === null) out.firstSponsorSeason = save.clock.seasonIndex;
      if (save.phase !== "running") break;
      const before = save.clock.day;
      const wasMonday = dayOfWeekOf(before + 1) === 1;
      save = locker(save, advanceDayFlow(save)); // rc9 LOCKER: the store's hook
      track(save, t);
      if (wasMonday && save.clock.day === before + 1 && save.finances.balance < 0) t.mondaysNegative += 1;
      if (save.clock.day === before && save.phase === "running") {
        blocked += 1;
        if (blocked > 3) {
          const hold = clockHoldOf(save);
          out.softlock = `season ${save.clock.seasonIndex} day ${before}: ${save.pendingEventDef?.id ?? "no event"} / ${save.activeEvent?.def.id ?? "-"}${hold ? ` (holds: ${hold.kind} ${hold.id})` : ""}`;
          break;
        }
      } else blocked = 0;
    }
    const last = save.history[save.history.length - 1];
    cfg.onSeason?.("end", save);
    const stmt = statementOf(save);
    out.seasons.push({
      seasonIndex: save.clock.seasonIndex,
      label: seasonLabelFor(save.clock.seasonIndex),
      balanceEnd: save.finances.balance,
      balanceMin: t.balanceMin,
      mondaysNegative: t.mondaysNegative,
      debtEnd: (save.finances.loan?.remaining ?? 0) + (save.finances.bankLoan?.remaining ?? 0),
      backerActive: Boolean(save.finances.loan),
      bankLoans: t.bankLoans,
      payrollPerSplit: save.squad.reduce((n, p) => n + p.salaryPerSplit, 0) + (save.coach?.salaryPerSplit ?? 0),
      sponsorBasePerSplit: save.sponsor?.basePerSplit ?? 0,
      weeklyNet: stmt.net,
      income: t.income,
      spend: t.spend,
      regionRank: last?.seasonIndex === save.clock.seasonIndex ? last.userRegionRank : 0,
      seasonPoints: last?.seasonIndex === save.clock.seasonIndex ? last.userSeasonPoints : 0,
      majorsQualified: last?.seasonIndex === save.clock.seasonIndex ? last.majorsQualified : 0,
      worlds: last?.seasonIndex === save.clock.seasonIndex ? last.userWorldsPlacement : null,
      titles: last?.seasonIndex === save.clock.seasonIndex ? last.titles : 0,
      rep: save.reputation,
      teamRating: save.squad.length ? Math.round(userSeedRatingFor(save) * 10) / 10 : 0,
      signings: t.signings,
      starSignings: t.starSignings,
      sales: t.sales,
      squad: squadRows(save),
      series: t.series,
      seriesByGap: t.seriesByGap,
      bootcamps: t.bootcamps,
      // rc.34: the last period is filed at the rollover — read it off a copy filed now.
      training: (() => {
        const filed = structuredClone(save);
        trainingSeasonEnd(filed);
        return trainingOfSeason(filed, save.clock.seasonIndex, t);
      })(),
    });
    const row = out.seasons[out.seasons.length - 1];
    if (row.majorsQualified > 0 && out.firstMajorSeason === null) out.firstMajorSeason = row.seasonIndex;
    if (row.worlds !== null && out.firstWorldsSeason === null) out.firstWorldsSeason = row.seasonIndex;
    if (row.worlds === "champion" && out.worldsTitleSeason === null) out.worldsTitleSeason = row.seasonIndex;

    if (out.softlock) {
      out.ended = "softlock";
      break;
    }
    if (save.phase === "ended") {
      out.ended = save.end.reason ?? "insolvency";
      break;
    }
    if (s === cfg.seasons - 1) break;
    if (save.phase === "seasonReview") {
      // rc.34 (UX-06b): the explicit contract review before the rollover — the
      // bot renewed whom it wanted at W24 and lets the rest go.
      // v2.0 (C1): a coach whose deal ends is renewed like a player (two seasons); refused (the bank), he leaves.
      if (coachLeavingAtRolloverOf(save)) save = renewCoachFlow(save, 2).save;
      save = reviewContractsFlow(save).save;
      save = boardAutoAnswer(save, cfg.boardPackage, cfg.boardApproach); // v2.2 board front: a dismissal's job choice (and an approach, opt-in)
      save = locker(save, answerQuietDefaultsFlow(save)); // rc.5 (R437): a talk in the review holds the rollover now
      const hold = rolloverHoldOf(save);
      if (hold) {
        out.softlock = `season ${save.clock.seasonIndex} review: ${hold.kind} ${hold.id} still holds the rollover`;
        out.ended = "softlock";
        break;
      }
      // The store's "continue": past a title or the dataset timeline, into the infinite era.
      if (save.end.ended) {
        save = structuredClone(save);
        save.end.infinite = true;
        save.end.creditsShown = true;
      }
      save = locker(save, rolloverToNextSeason(save)); // rc9 LOCKER: the store's hook
    }
  }
  out.ms = Date.now() - t0;
  return out;
}

/** The world's players in rosters and free agency this season (for the curve samplers). */
export function worldPlayerViews(save: CareerSave): CareerPlayerView[] {
  const ctx = { careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world: save.world };
  const ids = [...Object.values(save.world.orgs).flatMap((o) => o.playerIds), ...save.world.freeAgentIds];
  return ids.map((id) => playerViewById(id, ctx)).filter((v): v is CareerPlayerView => v !== null);
}
