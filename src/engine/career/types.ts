/**
 * Road to Worlds — career-mode domain types (design doc: docs/ROAD-TO-WORLDS-DESIGN.md).
 *
 * The career layer NEVER mutates the base dataset: real players/orgs are
 * referenced by their dataset ids, dynamic state lives here, and everything
 * derivable (attribute offsets, potential, birth years, filler identities) is
 * DERIVED from (careerSeed, id) by pure functions rather than stored — the
 * save persists deltas and decisions, not the world.
 *
 * Engine rules apply: pure TS, no React, no storage, all randomness through
 * injected Rng streams (see ./seeds.ts).
 */

import type {
  Difficulty,
  EventLayout,
  GameStyleId,
  Placement,
  PlaysId,
  Region,
  StatKey,
  StyleKey,
  TournamentState,
  TournamentTeam,
} from "../types";
import type { SeasonBoxStats } from "./boxScore";
import type { SeriesState } from "../match";
import type { SeenState } from "../newItems";

// ---------------------------------------------------------------------------
// Identity & preferences
// ---------------------------------------------------------------------------

export interface CareerColors {
  /** Hex like "#f97316". Applied to the tintable crest + org accents. */
  primary: string;
  secondary: string;
  /** Optional third field colour; old saves default to white. */
  tertiary?: string;
}

/** R470: the club's game plan (engine/career/gamePlan.ts). */
export interface GamePlan {
  game: GameStyleId;
  plays: PlaysId;
  /** The coach may leave it to answer an opponent when he makes the calls (absent = yes). */
  adapt?: boolean;
}

export interface CareerIdentity {
  orgName: string;
  /** 2-4 uppercase chars, monogram + table label. */
  abbrev: string;
  managerName: string;
  /** ISO 3166-1 alpha-2 (drives the manager flag chip). */
  country: string;
  region: Region;
  crestId: string;
  colors: CareerColors;
  /**
   * How the AI orgs' generated crests are drawn (OrgMark). Set when the career
   * is created; absent = the first drawing, so a running career keeps its rivals.
   */
  crestBuild?: 2;
  /** The org's chosen identity buff (fed to the team assembler as orgOverride). */
  buffType: StatKey;
  /**
   * R470: how the club plays, set on the Squad screen; every series is played
   * with it unless the manager changes that series' plan. Optional and
   * additive: a save without one gets it on load (`gamePlan.seedGamePlan`).
   */
  gamePlan?: GamePlan;
  /**
   * v2.2 board front (FEATURES.realOrgStart): the dataset org the manager
   * runs (its real logo and name). Absent = a founded club. Optional, additive.
   */
  realOrgRef?: string;
}

export type ManagementStyle = "handsOn" | "balanced" | "delegate";

export interface CareerPrefs {
  managementStyle: ManagementStyle;
  autoTrain: boolean;
  autoEnterUnofficials: boolean;
  playbackDefault: "full" | "instant";
  newsDigest: boolean;
  /**
   * v2.1 Matchday slice 3: how the user's series are played. "quick" (absent
   * = quick, every existing career): the coach makes every call, no stops.
   * "custom": the pre-series plan and the between-game breaks.
   */
  matchdayMode?: MatchdayMode;
  /** Custom only: stop at every series, or only in playoffs and at LAN events (absent = CAREER_MATCHDAY.customStopDefault). */
  matchdayStopAt?: MatchdayStopAt;
  /**
   * v2.2.16 (FEATURES.matchViewer): how the user's series are watched. "off" (absent = off, every existing
   * career): no viewer. "highlights" / "full": the 2.5D viewer, with the short or the complete plan.
   */
  matchView?: MatchView;
  /** v2.2.4: the match viewer skips the goal replays (absent = shows them). */
  skipReplays?: boolean;
}

/** v2.2.16: the match viewer choice (CareerPrefs.matchView). */
export type MatchView = "off" | "highlights" | "full";

/** v2.1 Matchday slice 3: the career setting (MATCHDAY-SPEC §6). */
export type MatchdayMode = "quick" | "custom";
export type MatchdayStopAt = "every" | "playoffs";

/** Career difficulty excludes legacy (reserved for a later preset). */
export type CareerDifficulty = Exclude<Difficulty, "legacy">;

// ---------------------------------------------------------------------------
// Players (dynamic layer over the dataset)
// ---------------------------------------------------------------------------

export type ArchetypeId =
  | "mechanical"
  | "anchor"
  | "playmaker"
  | "icecold"
  | "veteranmind"
  | "allround";

export type DeclineRate = "slow" | "normal" | "fast";
export type TrainingFocus = StatKey | "balanced" | "auto";
/** v2.0 (R27) weekly team drill ids (catalog: CAREER_TRAINING.drills). */
export type DrillId = "mechanics-lab" | "rotations" | "set-plays" | "film-room" | "clutch-sets";
export interface WeeklyDrill {
  seasonIndex: number;
  week: number;
  id: DrillId;
}
export type TrainingIntensity = "light" | "normal" | "heavy";
export type ScoutLevel = 0 | 1 | 2 | 3;

// ---------------------------------------------------------------------------
// rc.34 (DEV-03, TRAINING-CONTRACT.md): training packages per period
// ---------------------------------------------------------------------------

/** T2: what a package is for. Also a coach's specialty (T4). */
export type TrainingObjective = "development" | "preparation" | "recovery";
/** T2: the squad's load (also a per-player tweak). */
export type TrainingWorkload = "light" | "normal" | "heavy";
/** T3: a scrim's level by the opponent's rating gap. */
export type ScrimLevel = "easy" | "even" | "hard";
/** T2: one squad focus — balanced, or one of the five drill themes (CAREER_TRAINING.drills). */
export type SquadFocus = "balanced" | DrillId;
/**
 * rc.35 (front T): who sets the package when no coach is hired, by preset —
 * Easy "auto" (the best plan is applied for you), Normal "recommend" (the
 * best plan is tagged, you pick), Hard "manual" (no tag). A hired coach
 * always picks and runs it (you can still adjust). rc.34's "coach" /
 * "approve" are migrated on load (`repairTrainingOnLoad`).
 */
export type TrainingMode = "auto" | "recommend" | "manual";

/** T2: an optional per-player tweak — the card lists only the players who differ. */
export interface PlayerTweak {
  /** His own attribute focus instead of the squad's (CAREER_PLAN.tweakFocus). */
  focus?: StatKey;
  /** His own workload instead of the squad's. */
  workload?: TrainingWorkload;
  /** Rest: he trains at the base (×1.00), plays no scrim and takes no wear. */
  rest?: boolean;
}

/** R471: what a weekday goes to (engine/career/trainingWeek.ts). */
export type TrainingSession = "develop" | "style" | "plays" | "scrim" | "study" | "rest";
/** R472: what the training is for, set once: the players' overall, both, or the club's game plan. */
export type TrainingAim = "growth" | "balanced" | "plan";

/** T2 / R471: the training routine: the week, its load, its scrims' level and each player's own work. */
export interface TrainingPackage {
  /** R471: Monday to Friday, repeated until changed. Absent only on a plan saved before it (read as `weekFromPackage`). */
  week?: TrainingSession[];
  /** What the week is mostly for (derived from it: `objectiveOfWeek`). */
  objective: TrainingObjective;
  /** Retired by R471 (each player has his own focus): "balanced" on every new plan. */
  focus: SquadFocus;
  workload: TrainingWorkload;
  /** Scrims a week (derived from the week's scrim sessions). */
  scrimsPerWeek: number;
  /** "auto" = the coach picks (even without a coach). */
  scrimLevel: ScrimLevel | "auto";
  tweaks?: Record<string, PlayerTweak>;
}

/** T6: a squad player's running totals inside a period (the summary reads them). */
export interface TrainingPeriodPlayer {
  name: string;
  overallStart: number;
  offsetsStart: Record<StatKey, number>;
  /** The day he joined the plan when he arrived mid-period (a signing). */
  joinedDay?: number;
  /** Overall from training sessions (decline not netted). */
  sessions: number;
  /** Overall from package scrims. */
  scrims: number;
  /** Official series played and the overall they paid. */
  series: number;
  seriesGain: number;
  /** The gain above the coachless package rate, summed per day (T7). */
  coachShare: number;
  /** Overall lost to DEV-01's decline. */
  declined: number;
  /** Wear points taken (T3). */
  wear: number;
  /** Ruled out of an event in this period (the pre-event roll). */
  unavailable?: boolean;
  /**
   * rc.36 (front T2): the plan's gain held back for the cycle's completion
   * (CAREER_PLAN.payout) — paid when the cycle ends, forfeited if it stops
   * early. Absent = nothing held (an rc.35 plan runs on pay-as-you-go).
   */
  held?: number;
  /**
   * rc.36: his overall from the running cycle so far (sessions + package
   * scrims while a plan ran, held part included) — the promise bar's "so far".
   */
  cycleGain?: number;
}

/** T6: the running period — one per season grid slot, never crossing a season. */
export interface TrainingPlan {
  seasonIndex: number;
  periodIndex: number;
  startDay: number;
  endDay: number;
  /** null = DEV-01's base (no package). */
  package: TrainingPackage | null;
  author: "coach" | "user" | "base" | "auto";
  /** The day the current package took over (a mid-period change runs to the boundary). */
  packageFromDay: number;
  /**
   * rc.36 (front T2): the day this period's cycle started (the first package
   * of the period; an adjustment keeps it). Absent while nothing runs, or on
   * an older plan (it reads packageFromDay).
   */
  cycleFrom?: number;
  lastSessionDay: number;
  lastScrimDay: number;
  /** Days per coach (and their share), in order of arrival; id "none" = coachless days. */
  coaches: { id: string; name: string; days: number; share: number }[];
  players: Record<string, TrainingPeriodPlayer>;
  /** Package scrims won / lost by level. */
  scrims: Partial<Record<ScrimLevel, [number, number]>>;
  /** Team chemistry (percent) at the period's start. */
  chemStart: number;
  /** R471: the trio's proficiency in the game plan at the period's start (0 to 1). */
  fitStart?: { game: number; plays: number };
  /** The squad's projected wear for the period (the pre-event roll reads it, T3/t6). */
  wearProjected: number;
  /** Per player: the most overall package scrims may pay in this period (T3's cap). */
  scrimCap: Record<string, number>;
  /** Exception lines the summary carries (copy keys under career.training.notes). */
  notes: { key: string; params?: Record<string, string | number> }[];
}

/** T5: a proposal waiting for the manager ("the coach proposes, I approve"). */
export interface TrainingProposal {
  seasonIndex: number;
  periodIndex: number;
  /** The day the clock holds on (the period's first day). */
  day: number;
  package: TrainingPackage;
  coachId: string;
  reasonKey: "default" | "event" | "wear";
}

/** T7: one player's line in a period summary. */
export interface TrainingSummaryPlayer {
  id: string;
  name: string;
  before: number;
  after: number;
  /** Attribute offset changes (non-zero only, 2 decimals). */
  attrs: Partial<Record<StatKey, number>>;
  sessions: number;
  scrims: number;
  series: number;
  seriesGain: number;
  coachShare: number;
  declined: number;
  wear: number;
  unavailable?: boolean;
  joined?: boolean;
  /** rc.36 (front T2): the held gain that landed when the cycle completed (in `after`). */
  completion?: number;
}

/** T7: a closed period, filed as history (Training → History, HQ's "last period"). */
export interface TrainingSummary {
  seasonIndex: number;
  periodIndex: number;
  startDay: number;
  endDay: number;
  package: TrainingPackage | null;
  author: "coach" | "user" | "base" | "auto";
  players: TrainingSummaryPlayer[];
  scrims: Partial<Record<ScrimLevel, [number, number]>>;
  chemStart: number;
  chemEnd: number;
  /** R471: the trio's proficiency in the game plan, before and after. */
  fitStart?: { game: number; plays: number };
  fitEnd?: { game: number; plays: number };
  coaches: { name: string; days: number; share: number }[];
  notes: { key: string; params?: Record<string, string | number> }[];
  /** The next period's package objective (null = the base), when known. */
  next?: TrainingObjective | null;
}

/** rc.34 (DEV-03): the career's training state (CareerSave.training). */
export interface TrainingState {
  weekly?: { seasonIndex: number; week: number; players: Record<string, { overall: number; name: string }>; chemistry: number; fit?: { game: number; plays: number } };
  /** R471: the sessions that ran this week, by weekday (index 0 = Monday; null = none ran). */
  weekLog?: { seasonIndex: number; week: number; ran: (TrainingSession | null)[] };
  /** R471: the week ("season:week") the planner has already planned. */
  plannedWeek?: string;
  /** R471: each player's own work (attribute, load, rest), kept whoever plans the week. */
  tweaks?: Record<string, PlayerTweak>;
  mode: TrainingMode;
  /** "Repeat until I change it": the last package runs again at the boundary. */
  repeat: boolean;
  /** The package the manager set ("I set it"/"adjust"): what "repeat" renews. */
  userPackage: TrainingPackage | null;
  plan: TrainingPlan | null;
  proposal: TrainingProposal | null;
  /** Ring of CAREER_PLAN.historySize summaries, newest first. */
  history: TrainingSummary[];
  /**
   * T8: an older save's per-player focus / intensity, offered as the tweaks
   * of the first package the manager builds (then cleared). Optional.
   */
  carryTweaks?: Record<string, PlayerTweak>;
  /**
   * rc.34 review: the mode training was in before it was delegated to the
   * coach — HQ's "Delegated" switch returns to it (Hard back to "I set it").
   * Optional; absent = "approve".
   */
  delegatedFrom?: "approve" | "manual";
  /**
   * rc.35 (front T): the last period report the manager has seen
   * ("season:period"; "" = none yet) — the results modal shows the newest
   * filed report once. Optional: the load repair stamps an older save with
   * its newest report so nothing old pops. rc.36: keyed by the period's first
   * day ("season:dDay", `reportKeyOf`); an rc.35 key is re-keyed on load.
   */
  reportSeen?: string;
  /**
   * rc.36 (front T2): a hired coach plans and starts each cycle (true), or
   * only tags his plan Recommended (false). Absent = CAREER_PLAN.coachPlansByDefault.
   */
  coachPlans?: boolean;
  /** R472: the lasting choice every week follows. Absent = "balanced". A week of the manager's own (`userPackage`) goes before it. */
  focus?: TrainingAim;
}

/**
 * A world player as the career sees them RIGHT NOW. For real players most
 * fields are derived from the dataset + careerSeed (pure functions in
 * development.ts); fictional fillers/rookies are derived from their generated
 * id. This is a VIEW shape — the save stores only world deltas (see WorldState)
 * and full records for the user's squad.
 */
export interface CareerPlayerView {
  /** Dataset personId, or "fic:{region}:{n}" filler / "rook:{season}:{region}:{n}" rookie id. */
  id: string;
  kind: "real" | "fictional";
  name: string;
  country?: string;
  region: Region;
  age: number;
  archetype: ArchetypeId;
  /** Current overall (float 60-99; display rounds). */
  overall: number;
  /** attr = clamp(round(overall + offset), 60, 99); |offset| ≤ CAREER_DEV.attrOffsetCap. */
  attrOffsets: Record<StatKey, number>;
  /** HIDDEN true ceiling — UI only ever receives the scouted band. */
  potential: number;
  /** Hidden development shape. */
  peakAge: number;
  declineRate: DeclineRate;
  /** True while an AI-owned real player still tracks his real per-season cards. */
  anchored: boolean;
}

/** The scouted, spoiler-safe potential display band. */
export interface PotentialBand {
  min: number;
  max: number;
  level: ScoutLevel;
}

/** A player under contract with the USER org (max 4: 3 starters + 1 sub). */
export interface SquadPlayer {
  id: string;
  kind: "real" | "fictional";
  name: string;
  country?: string;
  region: Region;
  birthYear: number;
  archetype: ArchetypeId;
  overall: number;
  attrOffsets: Record<StatKey, number>;
  potential: number;
  peakAge: number;
  declineRate: DeclineRate;
  role: "starter" | "sub";
  salaryPerSplit: number;
  /**
   * rc.33 (ECO-10): the share of a podium prize (percent) this contract lets
   * him keep, set by the talk (`contract.negotiationAnswerFor`). Optional and
   * additive: a deal signed before rc.33 has none and reads the rc.32 rule
   * (`contract.contractSharePctFor`), so no save is migrated.
   */
  prizeSharePct?: number;
  /** Last seasonIndex (inclusive) the contract covers. */
  contractEndSeason: number;
  trainingFocus: TrainingFocus;
  /** v0.2 training: session load (heavier = faster development, fatigue risk). */
  trainingIntensity: TrainingIntensity;
  scoutLevel: ScoutLevel;
  /** Splits spent on the squad — chemistry accrual credit (subs accrue 0.5/split). */
  splitsTogether: number;
  joinedSeason: number;
  /**
   * rc.37 (F1): the renewals he has signed since `joinedSeason` (absent = 0).
   * His first renewal at the club always keeps rc.36's protection
   * (renewal.renewalLadderFor). Optional, additive.
   */
  renewalCount?: number;
  /**
   * rc.35 (front C): the season day he signed (with `joinedSeason`). Optional
   * and additive: a founder or an older save has none. No bid lands for him
   * in the window he signed in — rc.37 (F1): nor in the next one, the resale
   * lock (`market.resaleLocked`).
   */
  signedDay?: number;
  /**
   * rc.36 (front T2): training days (Mon–Fri) with the squad while his phase
   * reads "?" (no report) — at CAREER_PLAN.phaseRevealDays the staff reads it
   * (`careerTraining.squadPhaseLevelOf`). Optional and additive.
   */
  phaseDays?: number;
  /** Set one season ahead when the retirement roll hits a user player. */
  finalSeasonAnnounced?: boolean;
  /**
   * rc.32: the user refused a Blockbuster bid for him while this deal ran —
   * its `contractEndSeason`. The renewal of THAT deal asks
   * CAREER_SALARY.blockbusterRefusalRenewalMult more (`market.renewalAskFor`);
   * a renewed deal ends later, so the surcharge applies once.
   */
  blockbusterRefusedUntil?: number;
  /** Training-cap accumulators (CAREER_TRAINING.maxSplitGain/maxSeasonGain). */
  gainedThisSplit: number;
  gainedThisSeason: number;
  /**
   * R470: what he has learnt of each style, 0 to 1 (`gamePlan.playerKnow`).
   * Optional and additive: absent = what he brought with him.
   */
  styleKnow?: Partial<Record<StyleKey, number>>;
}

// ---------------------------------------------------------------------------
// World (AI orgs + market) — stored as deltas over the dataset
// ---------------------------------------------------------------------------

export interface WorldOrgState {
  /** Dataset orgId or "fill:{region}:{n}". */
  ref: string;
  name: string;
  region: Region;
  /** 0-3, from historicalStrength/buffLevel — drives AI wallets + starters guard. */
  prestige: 0 | 1 | 2 | 3;
  playerIds: [string, string, string];
  /** Effective coach quality for team assembly (dataset coach or generated). */
  coachOverall?: number;
  /** Cosmetic star rating 0-5 in half-star steps (world-percentile based). */
  stars: number;
  /** Intrinsic team-rating snapshot from the last computeStars pass. */
  rating?: number;
  /** v2.1 M1 (R139, FEATURES.worldLife): scouted prospects on the bench (never fielded until promoted). */
  reserveIds?: string[];
  /** v2.1 M1: the coach's age (set on first sight in the infinite seasons, +1 a season). */
  coachAge?: number;
  /** v2.1 M1: the season index the current coach took over (absent = since before M1). */
  coachSince?: number;
  /** v2.1 M1: seasons in a row ended outside the region's top (org turnover). */
  lowSeasons?: number;
  /**
   * v2.2 ENDLESS: a rival project's kit this season, items of the user's own
   * toolbox (engine/career/endless KIT_ORDER; effects in projectKitEffect).
   * Decided again at every rollover; absent = no project.
   */
  projectKit?: { since: number; items: import("./endless").KitItem[] };
  /**
   * v2.2 ORGMODE-2027 (front ERA): a real org that had no lineup in the start
   * era and came back to complete its region, from its last lineup (this era
   * index). Set at creation only; optional, additive.
   */
  returningFrom?: number;
}

/** What the rules of this world do to its matches this season (engine/career/sagaWorld; absent = nothing). */
export interface WorldFx {
  /** Rating every side of a region gains. */
  rise?: Partial<Record<Region, number>>;
  /** The young grow faster. */
  youth?: true;
  /** The user is the world champion and everybody raises their game. */
  hunted?: true;
  /** Attributes the game asks for this season. */
  meta?: StatKey[];
  /** Form swings wider. */
  wild?: true;
  /** The champion of an earlier career, held at this margin over its region's best. */
  ghost?: { ref: string; margin: number };
}

export interface WorldState {
  /** Additive, optional: only a career with a saga has it. */
  fx?: WorldFx;
  /** Every active AI org this season, keyed by ref (~16 per region). */
  orgs: Record<string, WorldOrgState>;
  /** Sparse overall drift vs the derived baseline (AI training/aging). */
  overallDelta: Record<string, number>;
  /** Players currently signable (not on any AI org, not on the user squad). */
  freeAgentIds: string[];
  /** Player ids retired from the world. */
  retiredIds: string[];
  /** Bumped on any roster/overall change — invalidates team-assembly caches. */
  version: number;
  /**
   * rc.29 (CAR-01): the gamertag each rookie got at his intake (id → name),
   * chosen so nobody in his region already holds it. Optional and additive:
   * rookies generated before rc.29 have no entry and keep their derived name.
   * rc.30: also the stored name of a filler the one-time legacy repair
   * renamed or kept (`repairLegacyWorld`) — read before the bank's.
   */
  rookieNames?: Record<string, string>;
  /**
   * rc.29 (CAR-01): which filler/rookie name bank the world reads — 2 =
   * PLAYER_NAME_BANK with PLAYER_NAME_BANK_SWAPS (the real nicknames swapped
   * out); 3 = the approved shared regional catalog with seeded allocations.
   * Absent = the original bank (older careers retain their existing names).
   */
  nameBankVersion?: number;
  /**
   * rc.32 (DEV-01, R55): the development model this career runs on, set once
   * at creation from CAREER_DEV.growthModel — 2 = the growth contract
   * (individual peaks, potential as the expected peak, nested scouting
   * bands, weekly world growth); absent = rc.31's model (older careers keep
   * it for life, so nothing they scouted or built moves).
   */
  growthModel?: number;
  /**
   * rc.32 (integration review): the user's former FOUNDERS, kept as they
   * left the squad (a sale, a release, an expired deal). Their
   * "fic:{region}:starterN" ids come from no world generator, so without
   * this a sold founder vanished and his buyer fielded a stand-in (since
   * rc.31's AI bids; rc.32's restructurings and listings made it common).
   * Optional and additive: absent = none.
   */
  formerSquad?: Record<string, FormerSquadPlayer>;
  /**
   * v2.1 Mundo vivo M2.1 (R142): the region's count of active AI elite
   * (potential ≥ CAREER_WORLD_LIFE.eliteRenewal.potentialMin, not declining),
   * fixed at the first infinite rollover. Optional and additive: absent = not
   * counted yet (or FEATURES.worldLife off).
   */
  eliteBaseline?: Partial<Record<Region, number>>;
  /**
   * v2.1 M2.1 (R142): AI prodigies the elite renewal promoted — their new
   * potential and the peak age fixed when it happened (it never moves again,
   * so they still decline in their time). Read by `playerViewById`.
   */
  potentialLift?: Record<string, { potential: number; peakAge: number }>;
  /**
   * v2.2 Pro (R150): the player career's own player, id "pro:self" — a
   * snapshot the Pro flow writes from its save (`engine/career/pro/world.ts`)
   * so `playerViewById` resolves him like anyone else. Absent in a manager
   * career. Optional and additive.
   */
  proSelf?: FormerSquadPlayer;
  /**
   * v2.2 board front: the dataset org whose seat the user holds — it never
   * enters the world as an AI side while he runs it (worldSim.realOrgIntake).
   * Optional, additive: absent = a founded club.
   */
  userOrgRef?: string;
  /**
   * v2.2 board front: real clubs the user managed and left — the preseason
   * anchor pass no longer pulls their dataset roster back over the squad he
   * built. Optional, additive.
   */
  userBuiltRefs?: string[];
  /**
   * v2.2 ORGMODE-2027 (front ERA): the era this world was built at, when a
   * career started past Season X (absent = 0). Filler birth years read it, and
   * a world built at the last era (no later dataset season) projects its young
   * real players' potential and follows the long retirement window.
   */
  eraStart?: number;
}

/** A former founder as he left the user's squad (WorldState.formerSquad). */
export type FormerSquadPlayer = Pick<
  SquadPlayer,
  "name" | "country" | "region" | "birthYear" | "archetype" | "overall" | "attrOffsets" | "potential" | "peakAge" | "declineRate"
>;

// ---------------------------------------------------------------------------
// Calendar & competition
// ---------------------------------------------------------------------------

export type WeekKind =
  | "preseason" // W1-2 (window open)
  | "open" // free week: training / unofficial offers
  | "regional"
  | "major"
  | "window" // mid-season windows W11-12, W21-22
  | "worldsWindow" // W31 (1-week window before Worlds)
  | "worlds" // W32
  // Club era (R268–R276): the club calendar's own weeks.
  | "clubOpen" // a Kick-Off Open / League Open weekend
  | "london" // the Club Kick-Off in London
  | "league" // a Club League + Challenger League round
  | "clubPlayoffs" // the Challenger League playoffs
  | "finale"; // the Club Finale

export interface CalendarWeek {
  week: number; // 1..32
  kind: WeekKind;
  split?: 1 | 2 | 3;
  /** Regional ordinal within the split (1..3). */
  ordinal?: 1 | 2 | 3;
  windowOpen: boolean;
}

/**
 * v0.2 day clock: the playable unit is the DAY (1..weeksPerSeason×7,
 * Monday-start weeks). The 32-week grid remains the scheduling skeleton —
 * `week = weekOfDay(day)` everywhere the schedule/seed grammar needs it.
 */
export interface CareerClock {
  /** 0-based index into CAREER_SEASONS (0 = RLCS Season X). ≥6 = infinite era. */
  seasonIndex: number;
  /** 1..224 (weeksPerSeason × daysPerWeek). Day 1 is always a Monday. */
  day: number;
}

export type EventTier = "t3" | "t2" | "qualifier" | "regional" | "major" | "worlds";

export interface CareerEventDef {
  /** Community side events only; absent means the standard 3v3 circuit. */
  teamSize?: 1 | 2;
  participantIds?: string[];
  /** Also the seed stream id suffix, e.g. "0:1:reg2:EU" — stable forever. */
  id: string;
  tier: EventTier;
  /** Undefined = cross-region (major/worlds). */
  region?: Region;
  seasonIndex: number;
  week: number;
  /**
   * The day the event STARTS (its lobby opens) on the day clock. v2.0 (R40):
   * Saturday for the unofficial cups, the qualifier and the Major/Worlds
   * (Swiss stage); Sunday for the regional. A Major/Worlds continues on
   * `playoffsDayFor(def)` (Sunday, "Championship Sunday") — derived, never
   * stored.
   */
  day: number;
  split?: 1 | 2 | 3;
  ordinal?: 1 | 2 | 3;
  /** Display name (official events from copy; unofficials generated). */
  name: string;
  /**
   * Tournament shape: "swiss" = 16-team Swiss → 8-team double elimination;
   * "swissOnly" = v2.0 (R40) 16-team Swiss that ENDS with the Swiss (the
   * regional qualifier: the 8 that reach 3 wins qualify — no playoffs, no
   * champion); "single" = 8-team single elimination (unofficial cups).
   */
  format: CareerEventFormat;
  /**
   * v2.2 ENDLESS: "cup" = the Invitational's drawn field and bracket;
   * "legends" = the Legends invitational (all-time rosters). Absent = as before.
   */
  endless?: "cup" | "legends" | "world";
  /**
   * v2.2 event formats: a Major / Worlds shape (CAREER_EVENT_LAYOUTS, set
   * under FEATURES.eventFormats). Absent = the classic Swiss into the 8-team
   * double elimination (and every regional, qualifier and cup).
   */
  layout?: EventLayout;
  /**
   * Club era (R268): which Club Championship event this is. Its `tier` is the
   * classic tier it stands in for (Open Swiss group "qualifier", Open finals /
   * league round / Challenger playoffs "regional", London "major", Club
   * Finale "worlds"), so screens and money keep working; every rule that
   * differs branches on this. Absent on every classic event.
   */
  club?: ClubEventRef;
}

/**
 * Club era: the Club Championship's events (event ids: `{s}:club:...`, additive grammar).
 * rc.3 (SPEC-PYRAMID §2): "cup" (the Regional Cup, `{s}:club:cup:{r}:r{n}`), "series"
 * (a Regional Series stop, `{s}:club:series:{r}:{n}`), "seriesfin" (its Finals).
 */
export type ClubEventKind = "kopen" | "london" | "lopen" | "league" | "chal" | "chalpo" | "finale" | "cup" | "series" | "seriesfin";

export interface ClubEventRef {
  kind: ClubEventKind;
  region?: Region;
  /** Opens: the Swiss weekend (two groups of 16) or the finals weekend (GSL 2×8 → hybrid 8). */
  phase?: "swiss" | "finals";
  /** Opens' Swiss weekend: group 1 or 2. */
  group?: 1 | 2;
  /** League / Challenger League: the round (1-based). rc.3: the Regional Cup's round (the final included). */
  round?: number;
  /** rc.3: a Regional Series stop (1-based). */
  stop?: number;
}

/** Club era: one team's line on a League / Challenger League table. */
export interface ClubTableRow {
  ref: string;
  /** Initial seed (the last tiebreak, rulebook). */
  seed: number;
  played: number;
  wins: number;
  losses: number;
  gameWins: number;
  gameLosses: number;
  goalsFor: number;
  goalsAgainst: number;
}

/** Club era: one region's Open (Kick-Off or League), keyed by its finals event id. */
export interface ClubOpenState {
  /** The 32 after the abstract open phase, strongest first. */
  entrants: string[];
  /** The two Swiss groups of 16 (snake from `entrants`). */
  groups: string[][];
  /** Per group, the eight that reached three wins (in Swiss order); empty until the group is played. */
  advanced: string[][];
  /** Per group, the eight eliminated (in Swiss order). */
  exits: string[][];
  /** The final order of the 32 once the finals are played (finals placements, then the Swiss exits). */
  order: string[] | null;
  /**
   * The user's open phase, when the user entered: passed or not, and its series record.
   * rc.3: `seeded` — a Regional Series top 4 at the W12 cut skipped it (R280).
   */
  gate?: { passed: boolean; wins: number; losses: number; seeded?: true };
}

/** rc.3 (SPEC-PYRAMID §2.2): one region's Regional Cup. */
export interface ClubCupState {
  /** The field in entry order (partners, last season's league and Challenger, strength, the circuit seats). */
  entrants: string[];
  /** Each drawn round's ties, in pair order (index 0 = round 1). */
  rounds: string[][];
  /** Each played round's winners, in pair order. */
  winners: string[][];
  champion: string | null;
}

/** rc.3 (SPEC-PYRAMID §2.3): one region's Regional Series. */
export interface ClubSeriesState {
  /** The points table (non-partners only). */
  points: Record<string, number>;
  /** Each drawn stop's field, keyed by the stop number. */
  fields: Record<string, string[]>;
  /** Each played stop's champion, keyed by the stop number. */
  winners: Record<string, string>;
  /** The W12 cut: the top 4 seeded straight into the League Opens' Swiss (null before the cut). */
  opensSeeds: string[] | null;
  /** The Finals: the points top 8 (null before W29), and its champion (a Challenger seat next season). */
  finalsRefs: string[] | null;
  champion: string | null;
}

/** Club era: what one club season leaves for the next (R272 partners, London seeding, promotion). */
export interface ClubSeasonSummary {
  seasonIndex: number;
  partners: Partial<Record<Region, string[]>>;
  clubPoints: Record<string, number>;
  kickoffChampions: Partial<Record<Region, string>>;
  challengerChampions: Partial<Record<Region, string>>;
  finalePlacements: Record<string, Placement>;
  /** Final league rank (1-based) of every league team. */
  leagueRank: Record<string, number>;
  /** rc.3: final Challenger League rank (1-based) of every Challenger team (the Cup's order of entry). */
  challengerRank?: Record<string, number>;
  /** rc.3: each region's Regional Series Finals champion (a direct Challenger seat, R282 order). */
  seriesChampions?: Partial<Record<Region, string>>;
}

/** Club era (R268–R276): the season's Club Championship state (competition.club). */
export interface ClubSeasonState {
  seasonIndex: number;
  /** The invited clubs per region (refs; "user" for the user's org). */
  partners: Partial<Record<Region, string[]>>;
  /** Real 2027 refs that were replaced (missing org, takeover, R271), real → replacement. */
  replaced: Record<string, string>;
  /** Last season's Challenger champion holding a direct league seat, per region. */
  promoted: Partial<Record<Region, string>>;
  /** R451 (P2): last season's non-partner league sides that keep their seat (a top-half finish), per region. Optional, additive. */
  retained?: Partial<Record<Region, string[]>>;
  opens: Record<string, ClubOpenState>;
  kickoffChampions: Partial<Record<Region, string>>;
  /** London's 24 slots (bracket order: s[0..7] wait in round 2, then the round-1 pairs). */
  londonSlots: string[] | null;
  londonPlacements: Record<string, Placement> | null;
  londonWinnerRegion: Region | null;
  /** League and Challenger League seats per region (seed order). */
  league: Partial<Record<Region, string[]>>;
  challenger: Partial<Record<Region, string[]>>;
  /** Tables keyed "league:EU" / "chal:EU". */
  tables: Record<string, ClubTableRow[]>;
  challengerChampions: Partial<Record<Region, string>>;
  finaleRefs: string[] | null;
  finalePlacements: Record<string, Placement> | null;
  /** Table keys whose end-of-league prize / reputation the user has been paid. */
  settled: string[];
  leaderboardPaid: boolean;
  previous: ClubSeasonSummary | null;
  /**
   * rc.3 (SPEC-PYRAMID): the season plays the pyramid template — the Regional
   * Cup, the Regional Series, the 8-team league spread and the cash flow.
   * Absent: an rc.2 club season (kept until its next season turn, D7).
   */
  pyramid?: true;
  cup?: Partial<Record<Region, ClubCupState>>;
  series?: Partial<Record<Region, ClubSeriesState>>;
  /** rc.3: the user's Series choices — stops withdrawn from (a non-partner), invitations accepted (a partner). */
  seriesUser?: { withdrawn: number[]; accepted: number[] };
  /**
   * R480: a taken-over club's first Series stop, played as an 8-team knockout.
   * Set at creation only (a running save never changes); `out` holds the
   * sides of the stop's field that the short draw left out. Optional, additive.
   */
  opening?: { region: Region; stop: number; out: string[] };
  /** rc.3: last season's Series Finals champion holding a direct Challenger seat, per region. */
  seriesSeat?: Partial<Record<Region, string>>;
  /** rc.3: the partner share's installments paid (their weeks) and the money advanced. */
  shareWeeks?: number[];
  shareAdvanced?: number;
}

/** v2.0 (R40): the tournament shapes a career event can take. */
export type CareerEventFormat = "swiss" | "swissOnly" | "single";

/** One team's line in a compiled event result (compact — brackets are discarded). */
export interface CompactPlacementRow {
  /** Org ref ("user" for the player org). */
  ref: string;
  name: string;
  placement: Placement;
  points: number;
  prize: number;
}

export interface CompactEventResult {
  eventId: string;
  tier: EventTier;
  region?: Region;
  seasonIndex: number;
  week: number;
  split?: 1 | 2 | 3;
  name: string;
  rows: CompactPlacementRow[];
  /**
   * The playoffs champion. v2.0 (R40): a Swiss-only event (tier "qualifier")
   * has NO champion — this holds its TOP SWISS SEED (rows[0]) so the field
   * stays a plain string; never label it a champion (see `hasChampion`).
   */
  championRef: string;
  userPlacement?: Placement;
  /** Field quality multiplier used for match-XP (persisted for the recap). */
  fieldQuality: number;
}

export interface CompetitionState {
  /** Points per org-ref per region, current split (reset each split). */
  splitPoints: Record<Region, Record<string, number>>;
  /** Season Points per org-ref per region (the Worlds race). */
  seasonPoints: Record<Region, Record<string, number>>;
  /** Announced Major field (org refs) for the current split, once R3 concluded. */
  majorFieldRefs: string[] | null;
  /** Announced Worlds field (org refs), once Split 3's Major concluded. */
  worldsFieldRefs: string[] | null;
  /** Roster Stability: fielded new-face player ids this split. */
  newFacesThisSplit: string[];
  /** Squad player ids at split start (baseline for "new face"). */
  squadAtSplitStart: string[];
  /** Worst stability tier already applied this split (0 | 25 | 60 %). */
  stabilityTierApplied: 0 | 25 | 60;
  /**
   * v2.0 (R30): per region, the latest qualifier's 8 qualified refs (R40:
   * Saturday's Swiss-only qualifier — the teams that reached 3 wins, in seed
   * order) and the regional event id they qualified for (absent on pre-2.0
   * saves).
   */
  qualifiedRefs?: Partial<Record<Region, { eventId: string; refs: string[] } | null>>;
  /**
   * rc.30 (direct-8): the user's region seeding for a regional week, decided
   * ONCE on its Monday with the team rating HQ shows — the direct top 8 and
   * everyone else ("user" included). Saturday's qualifier, Sunday's regional,
   * the lobby, the agenda and the calendar all read it for that week, so a
   * signing or the Mon–Fri training can never move the user across the line
   * mid-week. Absent on older saves and before the first regional Monday.
   */
  weekSeeding?: WeekSeeding | null;
  /**
   * RTW-01 (R49): the local scene's strength anchor in the user's region for
   * this season — the user's team rating (`userSeedRatingFor`) frozen on the
   * season's first regional Monday, so a local side has ONE rating wherever
   * it plays (qualifier, regional, Major, Worlds, cups). Other regions anchor
   * on the median of their stored org ratings (the season's snapshot) and need
   * no field. Optional and season-scoped (the competition resets at the
   * rollover): absent before the first regional Monday and on saves from
   * before rc.31 until their next Monday.
   */
  localAnchor?: LocalSceneAnchor | null;
  /** Career-long reference for the local scene's own development; optional on old saves. */
  localOrigin?: (LocalSceneAnchor & { seasonIndex: number }) | null;
  /** v2.1 M1 (R139): per region, the local scene's ceiling this season (median − localAnchorBelowMedian). */
  localCap?: Partial<Record<Region, number>>;
  /** Club era (R268): the season's Club Championship (absent in classic seasons and on old saves). */
  club?: ClubSeasonState | null;
  /** Club era: the last club season's summary, carried over the rollover until the new season opens. */
  clubPrev?: ClubSeasonSummary | null;
}

/** RTW-01 (R49): the user's region and the team rating its local scene is rated around this season. */
export interface LocalSceneAnchor {
  region: Region;
  rating: number;
}

/** rc.30 (direct-8): one region's regional seeding, committed on the week's Monday. */
export interface WeekSeeding {
  seasonIndex: number;
  week: number;
  region: Region;
  direct: string[];
  rest: string[];
}

// ---------------------------------------------------------------------------
// Economy
// ---------------------------------------------------------------------------

export type LedgerKind =
  | "prize"
  | "sponsorBase"
  | "sponsorBonus"
  | "sponsorSigning"
  | "salary"
  | "coachSalary"
  | "severance"
  | "transferIn" // fee received
  | "transferOut" // fee paid
  | "signingBonus"
  | "releaseFee"
  | "standInFee"
  | "facility"
  | "upkeep"
  | "buff"
  | "loanGrant"
  | "loanGarnish"
  | "loanPayment" // v0.3: manual Backer pay-down
  | "foundingPartner" // rc.32 (M3, provisional): the founding partner's weekly base
  | "rescuePartner" // rc.33 (ECO-07): the rescue partner's weekly help
  | "playerShare" // rc.32 (M6, provisional): the players' share of a podium prize
  | "fanbase"
  | "payroll" // v2.0: the squad aggregated weekly wages (one line per Monday)
  | "bankLoan" // v2.0: bank loan principal received
  | "bankPayment" // v2.0: weekly instalment / early pay-down
  | "insert" // v2.0 (R33): a mid-week decision's money effect
  | "sponsorMilestone" // rc.34 (ECO-04): a Bold deal's milestone payment, the day its first goal is reached
  | "sponsorFine" // rc.34 (ECO-04): an instalment of a missed goal's fine (Balanced and Bold deals)
  | "boardGrant" // v2.2 board front: the board's seasonal budget (the package chosen)
  | "boardBonus" // v2.2 board front: an objective met
  | "ownerDividend" // R451 (E1): the owners' share of an established org's surplus at the review
  | "mediaDay"; // v2.3 MEDIA: a brand's media day

export interface LedgerEntry {
  id: string;
  seasonIndex: number;
  week: number;
  /** Day stamp (v0.2 day clock); older entries may lack it. */
  day?: number;
  kind: LedgerKind;
  /** Signed, quantized to CAREER_ECONOMY.roundQuantum. */
  amount: number;
  /** Free-form context (player/sponsor/event name) rendered after the kind label. */
  refName?: string;
}

/**
 * v0.2 gear & staff ladder — the org's owned installations. Items unlock by
 * reputation (CAREER_GEAR) and are bought strictly in ladder order; effects
 * map onto existing engine channels (training multiplier + org buff levels).
 */
export interface GearState {
  peripherals: boolean;
  monitors: boolean;
  pcs: boolean;
  perfCenter: boolean;
  /** Sports psychologist retainer (rolling, paid per split). */
  psychologist: boolean;
  /** rc.45 (R120): the support staff retained (CAREER_STAFF). Optional and additive: absent = none. */
  staff?: Partial<Record<StaffId, boolean>>;
}

/** rc.45 (R120): the support-staff retainers (CAREER_STAFF.roles). */
export type StaffId = "assistant" | "analyst" | "physio" | "brand";

/**
 * v2.0 bank loan (R21): the player-initiated line of credit. `remaining`
 * includes the flat interest; `weeklyPayment` is booked every Monday until
 * it clears (the last instalment is clamped to the remainder).
 */
export interface BankLoanState {
  principal: number;
  remaining: number;
  weeklyPayment: number;
  takenSeason: number;
  takenWeek: number;
}

/** A Monday on the career clock: the season index and its week (1–32). */
export interface CareerMonday {
  seasonIndex: number;
  week: number;
}

/**
 * rc.34 (Miguel, 31/10): the bank's emergency loan (rc.31–rc.33: the
 * Emergency Backer's debt — same field, `finances.loan`). Every field but
 * `remaining` is optional: an rc.33 save's open Backer loan gets its
 * deadline from the load repair (careerFlow.repairLoanOnLoad).
 */
export interface EmergencyLoanState {
  /** Still owed (the principal ×CAREER_LOAN.repayFactor, less what was repaid). */
  remaining: number;
  /** The Monday it must be repaid by (CAREER_LOAN.emergency.deadlineWeeks after the first loan; absent = none). */
  deadline?: CareerMonday;
  /** The Monday the first loan opened (the load repair: the update's). */
  openedAt?: CareerMonday;
  /** What the bank lent in all — the first loan and its top-ups, before interest. */
  lent?: number;
  /** Later breaches while it was owed, each added to the debt (CAREER_LOAN.emergency.maxTopUps). */
  topUps?: number;
  /** The deadline warnings already sent, by weeks before it (CAREER_LOAN.emergency.warnWeeks). */
  warned?: number[];
  /**
   * rc.34 review: whether the books projected to the deadline covered the
   * debt when the bank last looked (a deadline warning, or its daily watch
   * inside CAREER_LOAN.emergency.slipWatchWeeks) — a flip to false sends the
   * "deadlineSlipped" notice. Optional; absent = not looked yet.
   */
  covered?: boolean;
}

export interface FinanceState {
  balance: number;
  /** Ring-buffer tail (CAREER_SAVE.ledgerTailCap). */
  ledger: LedgerEntry[];
  /** rc.34: the bank's emergency loan (rc.33: the Emergency Backer's debt); null = nothing owed. */
  loan: EmergencyLoanState | null;
  /** The career has had an emergency loan (rc.33: a Backer rescue) — history. */
  loanUsed: boolean;
  /**
   * rc.32 (M4): Mondays the books closed below the floor so far (the first
   * rescue was the first). Absent on older saves: read as 1 when `loanUsed`,
   * else 0 (`economy.loanBreachesOf`). rc.33 (ECO-08): the count
   * CAREER_LOAN.breachesToEnd ended the career at; rc.34: history, and the
   * count that key still reads (null by default — the deadline ends it).
   */
  loanBreaches?: number;
  /**
   * rc.34: emergency loans opened so far (a top-up is not a new one); the
   * investor joins only the first. Absent on older saves: read as 1 when
   * `loanUsed`, else 0 (`economy.emergencyLoansOf`).
   */
  emergencyLoans?: number;
  /**
   * rc.33 (ECO-07): the rescue partner's help while it runs (absent / null =
   * none). rc.34: the investor that joins the first emergency loan — same
   * state, same "rescuePartner" ledger line.
   */
  rescuePartner?: RescuePartnerState | null;
  /**
   * rc.33 (UX-07): the Monday balances, oldest first, a ring of
   * CAREER_PAYROLL.balanceRingWeeks (economy.recordMondayBalance). Absent on
   * a save from before rc.33 until its load repair seeds it from the ledger.
   */
  balanceRing?: MondayBalance[];
  /** v2.0 bank loan (absent on pre-2.0 saves = none). */
  bankLoan?: BankLoanState | null;
  /**
   * v2.2 ORGMODE 2027 (MANDATE): the season's transfer money (fees and signing bonuses paid,
   * fees received), kept by `pushLedger` only while present: an established org's mandate seeds
   * it each season (the ledger tail is shorter than a season). Absent = not kept (a founded club).
   */
  transferTally?: { seasonIndex: number; out: number; in: number };
  gear: GearState;
  /** Bootcamp "Sharp" rating armed for the next official event (0 = none). */
  bootcampSharp: number;
  /**
   * rc.34 (UX-01f, HQ decision 5-A): the last day the armed edge lasts — the
   * Sunday before the next split boundary, or the season's last day
   * (CAREER_GEAR.bootcampSpan "split"). Absent / null: none armed, or an
   * edge armed under rc.33's one-event rule (the load repair dates it).
   */
  bootcampUntil?: { seasonIndex: number; day: number } | null;
  bootcampUsedThisSplit: boolean;
  /** Sponsor-perk free bootcamps consumed this season. */
  freeBootcampsUsedThisSeason: number;
  /**
   * v2.0 (C1): the camp running now is the sponsor's free one — it started
   * by itself (no purchase). Cleared when the edge ends or a paid camp runs.
   * Absent on older saves (= a bought camp).
   */
  bootcampFromSponsor?: boolean;
  /**
   * rc.34 (ECO-04): missed goals' fines still to book, each spread over its
   * Mondays (CAREER_SPONSOR.fines.spreadMondays). Absent / empty = none.
   */
  sponsorFines?: SponsorFineState[];
  /**
   * rc.34 (ECO-05): this season's earned income and other income, kept by
   * pushLedger — the other-income cap's basis. Absent until the first line
   * a save books after rc.34.
   */
  incomeTally?: IncomeTally;
  /**
   * rc.37 F2: the Monday the bank last put its voluntary loan on the table
   * (the "creditOffer" notice; CAREER_CREDIT_OFFER.cooldownWeeks counts from
   * it). Absent / null = never.
   */
  creditOfferAt?: CareerMonday | null;
  /**
   * rc.37 F2: the day the last emergency-sale offer arrived
   * (CAREER_EMERGENCY_SALE.cooldownDays counts from it). Absent / null = never.
   */
  emergencySaleAt?: { seasonIndex: number; day: number } | null;
}

/** rc.34 (ECO-04): one missed goal's fine, booked in equal Monday instalments. */
export interface SponsorFineState {
  /** The brand that fined (the ledger line's name). */
  sponsorId: string;
  /** What is still owed. */
  remaining: number;
  /** The Monday instalment (the last one is clamped to `remaining`). */
  perMonday: number;
  /**
   * rc.34 integration: no instalment before this day — a fine settled on a
   * split-boundary Monday (which now runs before that Monday's payroll)
   * starts the next Monday, as SPONSOR-CONTRACT S3 says. Absent = due now.
   */
  from?: { seasonIndex: number; day: number };
}

/**
 * rc.34 (ECO-05): the season's income so far, by pushLedger. `earned` = every
 * positive line but loans (the Backer's grant, a bank loan); `other` = other
 * income (a money insert's fee); `otherCount` = other-income items in
 * `period` (1 = W1–W10, 2 = W11–W20, 3 = W21–W32), the per-split cap's count.
 */
export interface IncomeTally {
  s: number;
  earned: number;
  other: number;
  period: number;
  otherCount: number;
}

/**
 * rc.33 (ECO-07): the rescue partner — "a partner's help" that came with the
 * Backer's loan on Easy's first breach. rc.34: the investor that joins the
 * career's first emergency loan where CAREER_LOAN.investor.payrollShare has
 * a share (Easy). The Monday funnel pays `weekly` while `mondaysLeft` > 0,
 * counting it down, then clears it.
 */
export interface RescuePartnerState {
  /** Weekly income, fixed when it joined: payrollShare × that Monday's wage bill. */
  weekly: number;
  /** Mondays still to pay (CAREER_LOAN.investor.weeks when it joined). */
  mondaysLeft: number;
}

/**
 * rc.34 (Miguel, 31/10: "communicate it better with a modal that says what
 * is happening"): the money events that change the stakes, each explained
 * once in a modal on whatever career screen is open.
 *  - loanOpened: a breach — the bank's emergency loan (and the investor, if any)
 *  - loanTopUp: a breach while it is owed — added to the debt, same deadline
 *  - deadlineWarning: CAREER_LOAN.emergency.warnWeeks before the deadline
 *  - deadlineCollected: the deadline — the balance covered it, the bank took it
 *  - careerEnded: the deadline unpaid (or a breach the bank would not cover)
 *  - loanTakenOver: an rc.33 save's Backer debt, moved to the bank on load
 */
export type MoneyNoticeKind =
  | "loanOpened"
  | "loanTopUp"
  | "deadlineWarning"
  | "deadlineCollected"
  | "careerEnded"
  | "loanTakenOver"
  // rc.34 review: inside the deadline's last weeks the projection stopped covering the debt.
  | "deadlineSlipped"
  // rc.37 F2: the bank's voluntary loan, offered on the Monday the runway reaches the warning level.
  | "creditOffer"
  // rc.37 F2: a one-off spend brought the floor within CAREER_SPEND_ALERT.withinMondays (with the bank's offer when it lends).
  | "spendRisk";

/** One pending money notice (careerFlow.moneyNoticeOf / acknowledgeMoneyNoticeFlow). */
export interface MoneyNotice {
  /** Unique per save: `${kind}:${seasonIndex}:${day}`. */
  id: string;
  kind: MoneyNoticeKind;
  /** When it was raised — the batched Advance stops on that day. */
  seasonIndex: number;
  day: number;
  /** Raw numbers and flags (money unformatted); the modal's copy reads them. */
  params: Record<string, string | number>;
}

/**
 * rc.33 (UX-07): one Monday's closing books in the Finances chart's ring.
 * Short keys: the ring holds up to CAREER_PAYROLL.balanceRingWeeks of them.
 */
export interface MondayBalance {
  /** Display-only live point, never written into the Monday ring. */
  d?: number;
  /** Season index of the Monday. */
  s: number;
  /** Week of the Monday (1–32). */
  w: number;
  /** The balance after that Monday's payroll (the Backer's rescue included). */
  b: number;
  /** The Backer's floor that Monday; absent on Mondays seeded from an older save's ledger. */
  f?: number;
}

export type SponsorObjectiveKind =
  | "enterEvents" // enter ≥2 events this split (officials count)
  | "regionalTop8"
  | "majorQualify"
  | "majorTop4";

export interface SponsorState {
  sponsorId: string;
  tier: 1 | 2 | 3 | 4;
  /**
   * The base per split. An rc.34 deal pays `terms.weekly` (this mirrors it
   * per split, weekly × weeks ÷ splits, for the readers that sort by it).
   */
  basePerSplit: number;
  /** The bonus per objective hit (rc.34: per goal hit). */
  bonus: number;
  /** A deal from before rc.34: its one objective. rc.34: the nearest kind of its first goal (analytics). */
  objectiveKind: SponsorObjectiveKind;
  /** Progress toward the objective within the current split (deals from before rc.34). */
  progress: number;
  hitThisSplit: boolean;
  /** Misses so far — the patience meter (deals from before rc.34, and rc.34's Steady deals: 7-A). */
  missedCount: number;
  /**
   * rc.34 (ECO-04): the deal's terms. Absent = a deal or an offer from before
   * rc.34: it runs to its end on its old rules (one season, one objective a
   * split, the patience meter, no fines).
   */
  terms?: SponsorTerms;
}

/** rc.34 (ECO-04): how a deal shares its money between sure pay and goals (SPONSOR-CONTRACT S1). */
export type SponsorProfile = "steady" | "balanced" | "bold";

/** rc.34 (ECO-04, decision 4-A): a goal's difficulty as a word, calibrated on the harness. */
export type SponsorGoalWord = "likely" | "even" | "stretch";

/** rc.34 (ECO-04): what a goal asks, inside one split (SPONSOR-CONTRACT S2). */
export type SponsorGoalKind = "enterEvents" | "regionalReach" | "regionalFinish" | "majorQualify" | "majorFinish";

/** rc.34 (ECO-04): one split's goal. */
export interface SponsorGoal {
  /** The split it counts: seasonIndex × 3 + split − 1 (sponsorDeals.slotOf). */
  slot: number;
  kind: SponsorGoalKind;
  /** enterEvents: the events to enter; regionalReach: the regionals to play (direct or through the qualifier); regionalFinish: the regionals to finish at `place` or better; else 1. */
  count: number;
  /** regionalFinish / majorFinish: the place to reach or beat (8, 6, 4 or 1). */
  place?: number;
  /** The engine's estimate when the goal was set (0–1), and the word it shows. */
  chance: number;
  word: SponsorGoalWord;
  /** Reached on this day (the bonus, and a Bold deal's milestone, paid then). */
  hitOn?: { seasonIndex: number; day: number };
  /** Settled as missed on its split's boundary Monday: the shortfall (0–1) the fine scales with. */
  missed?: number;
  /**
   * v2.0 (C1): a CONTRACT goal — it runs for the whole deal, not one split.
   * `span` is the number of splits the deal covers from `slot`; `from` is the
   * day it was signed (offered, until signed): every event that ends after
   * that day and by the deal's end counts. Absent = an rc.34 per-split goal
   * (deals signed before v2.0 keep their rules to their end).
   */
  span?: number;
  from?: { seasonIndex: number; day: number };
  /**
   * Club era (stage B, B1.3): the goal was set on the club calendar for this
   * region (a regional try is a league matchday, the Majors are London and
   * the Club Finale field). Absent: the classic reading.
   */
  clubRegion?: Region;
  /**
   * rc.3 (SPEC-PYRAMID §2.5): set on the pyramid — a regional try is also a
   * Regional Cup tie or a Regional Series stop (a win: a tie won, a stop's top 8).
   */
  clubPyramid?: true;
}

/** rc.34 (ECO-04): an rc.34 deal's terms, fixed when it is offered (a signed deal keeps its figures). */
export interface SponsorTerms {
  profile: SponsorProfile;
  /** Splits covered: 1, 3 or 6 (one split, one season, two seasons — decision 2-A). */
  lengthSplits: number;
  /** The first split covered (a slot, seasonIndex × 3 + split − 1). */
  firstSlot: number;
  /** The boundary Monday its last split settles on: its last weekly pay, then it ends. */
  endsOn: { seasonIndex: number; day: number };
  /** Paid every Monday after signing, through `endsOn`. */
  weekly: number;
  /** The fixed part: paid on signing, or (Bold) the day its first goal is reached. */
  fixedKind: "signing" | "milestone";
  fixed: number;
  /** The fixed part has been paid. */
  fixedPaid?: boolean;
  /** A missed goal's fine: fineShare × its bonus × the shortfall, at most fineCap (0 = no fines: Steady, Easy). */
  fineShare: number;
  fineCap: number;
  /** The word every split's goal is set at (the profile's). */
  word: SponsorGoalWord;
  /** Goals set so far: the first with the offer, each later one on its split's first Monday. */
  goals: SponsorGoal[];
  /** The engine's expected value of the deal (at its goals' word) and its most ("up to"), as offered. */
  ev: number;
  ceiling: number;
  /** The season whose money index priced it. */
  pricedSeason: number;
  /**
   * The share of the tier's value it pays at the team's level when offered
   * (sponsorDeals.levelValueShareOf: a Tier 3 or 4 brand pays a side below
   * its level less). Absent = in full.
   */
  levelShare?: number;
  /** The day it was offered (it pays from the Monday after signing). */
  offeredOn: { seasonIndex: number; day: number };
  /** Offers only: the decision's deadline — unsigned offers lapse after this day. */
  decideBy?: { seasonIndex: number; day: number };
  /**
   * Offers only (rc.34 review): a renewal one tier lower — the last Steady
   * deal ran out of patience (7-A), or an rc.33 renewal its meter lowered.
   * A decision still pending at the rollover is offered again with it.
   */
  demoted?: boolean;
  /** rc.35 (front S): a global sponsor (the ladder's last level) — more money, more free bootcamps. */
  global?: boolean;
  /** rc.35 (front S): the fines booked this season (the per-season cap, fines.seasonCapWeeks). */
  finedSeason?: { s: number; amount: number };
  /**
   * v2.0.34: the user's own results of earlier seasons that the deal's
   * contract goal still counts (`eventResults` is emptied at every rollover,
   * a contract goal runs from its signing day to the deal's end). Copied at
   * the rollover without their placement tables. Absent = nothing carried.
   */
  carriedResults?: CompactEventResult[];
  // rc9 org (R221): an established org's deal in force on the takeover day (signed before the manager
  // arrived), and the offer that renews it when it ends. Optional, additive.
  inherited?: boolean;
  renewal?: boolean;
}

export interface CoachState {
  id: string;
  name: string;
  overall: number;
  bonusType: StatKey;
  bonusLevel: string;
  salaryPerSplit: number;
  /** "real" = a retired real pro turned coach (v0.2 coach market). */
  source: "dataset" | "generated" | "real";
  /**
   * rc.34 (DEV-03 T4): seasons of coaching experience (0–10+). Optional and
   * additive: a coach hired before rc.34 reads `training.coachProfileOf`'s
   * default (an ex-pro 3, a generic derived from his id).
   */
  experience?: number;
  /** rc.34 (T4): the objective he is best at (+CAREER_PLAN.coach.specialtyBoost on its main effect). */
  specialty?: TrainingObjective;
  /** rc.34 (T4): the quality he can grow to (a personal ceiling, never above CAREER_COACH_MARKET.growth.ceilingMax). */
  ceiling?: number;
  /** rc.34 (T4): an ex-pro's career-best card (his quality's source, printed on the card). */
  bestCard?: number;
  /**
   * v2.0 (C1): the last season index his deal covers, as a player's
   * `contractEndSeason`: not renewed, he leaves at that season's rollover.
   * Absent on a coach hired before v2.0 and on a market candidate: set on
   * hiring, or at the next rollover.
   */
  contractEndSeason?: number;
  /** v2.1 M1 (R139): his age, set on first sight in the infinite seasons. */
  age?: number;
  /** v2.1 M1: announced — he coaches this season and retires at its rollover. */
  retiresAfterSeason?: number;
}

// ---------------------------------------------------------------------------
// Market
// ---------------------------------------------------------------------------

export interface OfferFactor {
  /** Copy key suffix (career.market.factor.*). */
  key: string;
  delta: number;
}

export interface TransferOffer {
  id: string;
  /** "in" = user signs a player · "out" = AI org bids for a user player. */
  direction: "in" | "out";
  playerId: string;
  playerName: string;
  fee: number;
  salaryPerSplit: number;
  lengthSeasons: 1 | 2 | 3;
  role: "starter" | "sub";
  /** AI org making an out-bid, or the org being bought from. */
  otherRef?: string;
  status: "pending" | "accepted" | "rejected" | "expired";
  /** Expires when the Advance passes this clock (end of the window). */
  resolveSeason: number;
  resolveDay: number;
  factors: OfferFactor[];
  /** True when this offer came from a degraded scripted beat (Blockbuster). */
  blockbuster?: boolean;
  /**
   * rc.37 F2: an emergency-sale offer (engine/career/emergencySale.ts) — tabled
   * while the balance is negative, inside a transfer window, below market value.
   */
  emergency?: boolean;
  /** rc.37 F2: the fee as a percent of his market value when it was tabled (the market-value tag; absent = not priced). */
  valuePct?: number;
  /**
   * @deprecated rc.32 (M8): the offer answered the user's "List for sale" —
   * withdrawn in rc.33 (ECO-12). Never written; the load repair
   * (careerFlow.repairMoneyOnLoad) strips it, so the offer stays a plain bid.
   */
  listing?: boolean;
  /**
   * R135 (ECO-06): the offer answers the user's transfer list
   * (`CareerSave.transferList`). An older client reads it as a plain bid.
   */
  listed?: true;
  /** R135: the fee the user asked; `fee` below it = a counter-offer. */
  ask?: number;
}

/**
 * R135 (ECO-06): a squad player on the transfer list (engine/career/transferList.ts).
 * Not the withdrawn rc.32 `SaleListing`: `saleListings` is deleted on every load.
 */
export interface ListedPlayer {
  playerId: string;
  /** The asking fee. */
  ask: number;
  seasonIndex: number;
  /** The day he was listed (or re-priced). */
  day: number;
  /** The day the market answers. */
  answerDay: number;
  /**
   * "waiting" until `answerDay` · "offered" while its offer sits in
   * `pendingOffers` · "noTakers" once nobody answered (re-price or withdraw).
   */
  status: "waiting" | "offered" | "noTakers";
  /** status "noTakers": no org would field him, or the ask was too high. */
  reason?: "noBuyer" | "price";
}

/**
 * R135 (ECO-06): a player-for-player trade the user proposed to an AI org.
 * "waiting" until `answerDay`; then the org refuses (the proposal is removed
 * and a mail says why), agrees ("agreed") or asks for cash ("countered",
 * `cashAsked`). An agreed or countered trade waits for the user's yes or no
 * and holds the clock like a bid. It lapses after `resolveDay`.
 */
export interface TradeProposal {
  id: string;
  /** The user's player who leaves. */
  giveId: string;
  giveName: string;
  /** The org's player who arrives. */
  takeId: string;
  takeName: string;
  orgRef: string;
  /** Cash the user adds. */
  cash: number;
  lengthSeasons: 1 | 2 | 3;
  seasonIndex: number;
  day: number;
  answerDay: number;
  /** The window's close. */
  resolveDay: number;
  status: "waiting" | "agreed" | "countered";
  /** status "countered": the total cash the org asks for (replaces `cash`). */
  cashAsked?: number;
}

/**
 * rc4 F4 (R397–R403): the user's offer of a fee for a player under contract at
 * an AI org (engine/career/transferList.ts). "waiting" until `answerDay`; then
 * the org agrees ("agreed": the fee is settled, his terms come next in the
 * negotiator), counters ("countered": `fee` is what it asks, `offered` what the
 * user said) or refuses (the offer leaves the list, the inbox says so). An
 * agreed or countered offer waits for the manager like a bid until
 * `resolveDay`, after the window's close when it was answered after it.
 */
export interface FeeOffer {
  id: string;
  playerId: string;
  playerName: string;
  orgRef: string;
  /** The fee on the table: the user's offer, or the org's counter. */
  fee: number;
  /** His asking fee the day the offer went in. */
  ask: number;
  /** status "countered": the fee the user offered. */
  offered?: number;
  seasonIndex: number;
  day: number;
  /** The window the offer was made in (its floor is drawn per window). */
  windowIdx: 0 | 1 | 2 | 3;
  answerDay: number;
  /** The last day the deal can complete. */
  resolveDay: number;
  status: "waiting" | "agreed" | "countered";
}

/** @deprecated rc.32 (M8): a squad player the user listed for sale — withdrawn in rc.33 (ECO-12). */
export interface SaleListing {
  playerId: string;
  seasonIndex: number;
  day: number;
  /** Eligible window days left before the offer arrives (counts down; 0 = offer made). */
  waitDays: number;
}

/**
 * @deprecated rc.32 (M8): a seat sold in a window could be refilled with a
 * free agent until `untilDay` — withdrawn in rc.33 (ECO-12).
 */
export interface LateSigningState {
  seasonIndex: number;
  windowIdx: number;
  untilDay: number;
  used: boolean;
  /**
   * rc.32 (integration review): the squad size the window's sale left. The
   * late signing refills THAT seat: once the squad is back above it (a
   * signing inside the window) there is no sold seat left to refill.
   */
  squadAfterSale?: number;
}

/**
 * rc.32 (M3, provisional): the founding partner — a tier-0 deal sized on the
 * founding wage bill (CAREER_SPONSOR.founding). Paid every Monday while it
 * has no `endedSeason`.
 */
export interface FoundingPartnerState {
  /** The wage bill per split it is sized on (squad + coach) … */
  wageBillPerSplit: number;
  /** … priced in this season's money (0 at creation; the load season for an older save). */
  sizedSeason: number;
  /** Set when it ends: the first real deal, never before throughSeasonIndex is over. */
  endedSeason?: number;
  /**
   * rc.34 (SPONSOR-CONTRACT S6, decision 5-A as adjusted to ECO-07/08): the
   * handover's step — 1 pays CAREER_SPONSOR.founding.taper[0] (⅔) of the
   * base, 2 pays taper[1] (⅓); each split boundary moves it one step, and
   * past the last it ends. Absent = paying in full.
   */
  taperStep?: number;
  /** rc.34 (S6): the absolute day (sponsorDeals.absDayOf) its current step began — a step lasts to a later boundary. */
  taperDay?: number;
}

// ---------------------------------------------------------------------------
// Scrims v2 + the transfer wire (v0.3)
// ---------------------------------------------------------------------------

/** A scrim booked ahead from the Training screen (runs on its day arrival). */
export interface ScheduledScrim {
  day: number;
  oppRef: string;
}

/** Compact scrim result (ring buffer CAREER_SAVE.scrimLogCap). */
export interface ScrimLogEntry {
  id: string;
  seasonIndex: number;
  day: number;
  oppRef: string;
  oppName: string;
  won: boolean;
  scoreA: number;
  scoreB: number;
  /** Per-game scores, user first (e.g. ["3-1", "2-4", "5-2", "1-0"]). */
  games: string[];
  /** rc.34 (DEV-03 T3): a package scrim's level (absent = a booked or run-now scrim). */
  level?: ScrimLevel;
}

/**
 * One line of the transfer wire (ring buffer CAREER_SAVE.transferLogCap):
 * every AI move, user signing/sale and scripted-beat transfer, feeding the
 * HQ window panel + the window-close report.
 */
export interface TransferLogEntry {
  id: string;
  seasonIndex: number;
  day: number;
  playerId: string;
  playerName: string;
  /** Org refs ("user" included); null = free agency on that side. */
  fromRef: string | null;
  toRef: string | null;
  fee: number;
  kind: "fee" | "fa" | "userIn" | "userOut" | "beat";
  region: Region;
}

// ---------------------------------------------------------------------------
// News
// ---------------------------------------------------------------------------

export type NewsType =
  | "result"
  | "transfer"
  | "beat"
  | "org" // user-org notices: contracts, sponsors, stability, unlocks
  | "training"
  | "milestone"
  | "window"
  | "rep"
  | "flavor";

export interface NewsItem {
  id: string;
  seasonIndex: number;
  week: number;
  /** Day stamp (v0.2 day clock); older items may lack it. */
  day?: number;
  type: NewsType;
  /** 3 = scripted beat · 2 = user-relevant · 1 = world · 0 = flavor. */
  priority: 0 | 1 | 2 | 3;
  /**
   * copy key under career.news.tpl (params interpolated by the UI). Body text
   * resolves from career.news.body[titleKey] when present — same params.
   */
  titleKey: string;
  params?: Record<string, string | number>;
  bodyKey?: string;
  /** Scripted beats resolve their EN/PT text from the beats data by this id. */
  beatId?: string;
  read: boolean;
  /**
   * v2.0 (C1): a bombshell — the UI opens it as a pop-up once (a headline
   * beat, Worlds cancelled, an unlock nobody buys). Set by
   * communications.deliverNews; absent on everything else and on older saves.
   */
  headline?: true;
}

/**
 * v0.2 Inbox: MAIL is the actionable, addressed-to-the-manager channel
 * (transfer bids, sponsor offers/settlements, contracts, finances, unlocks).
 * The news feed stays the world's wire; mail is what lands on YOUR desk.
 */
export type MailKind = "offer" | "sponsor" | "contract" | "finance" | "unlock" | "club";

export interface MailItem {
  id: string;
  seasonIndex: number;
  day: number;
  kind: MailKind;
  /** copy keys under career.mail.* (params interpolated by the UI). */
  titleKey: string;
  bodyKey?: string;
  params?: Record<string, string | number>;
  /** Sender display key under career.mail.from.* (e.g. "board", "agent"). */
  fromKey: string;
  read: boolean;
  /** Deep link into the app (route suffix under /career). */
  linkTo?: string;
  /** v2.0 (C1): a bombshell delivered to the inbox (an unlock nobody buys) — same contract as NewsItem.headline. */
  headline?: true;
}

// ---------------------------------------------------------------------------
// Events in progress + season archive + endgame
// ---------------------------------------------------------------------------

export interface ActiveEventState {
  def: CareerEventDef;
  /** Mid-stream RNG cursor (the runStore resume trick) — the ONLY persisted cursor. */
  rngState: number;
  tournament: TournamentState;
  /** Field-quality multiplier for match XP, computed at init. */
  fieldQuality: number;
  /** True when the user chose watch-mode (playback) rather than instant sim. */
  watched: boolean;
  /**
   * v2.0 (R40 review): the squad ids fielded when the event started — the
   * team is frozen for the whole event (Saturday and Sunday of a two-day
   * one), so finishEvent credits match XP / roster stability to the players
   * who actually played. Absent on older saves (finishEvent then reads the
   * current lineup, as before).
   */
  fieldedIds?: string[];
  /**
   * v2.1 Matchday slice 3: set (1) when the event started with
   * FEATURES.matchdayDecisions on — its user series run on their own seed and
   * the matchday model. Absent → the old engine to the end (an event in
   * progress when the update lands finishes as it began).
   */
  matchday?: 1;
  /** Slice 3: the user's series paused between games (custom mode). Absent / null = none. */
  userSeries?: UserSeriesSave | null;
}

/**
 * v2.1 Matchday slice 3: the user's series in progress, plain JSON. The
 * series RNG cursor is persisted like the event's own, so a reload resumes at
 * the same game with the same result.
 */
export interface UserSeriesSave {
  /** The round it belongs to ("sw:N" / "po:N"). */
  roundKey: string;
  /** `seriesSeed(...)` of this round and pair. */
  seed: number;
  /** The series RNG cursor. */
  rngState: number;
  userSide: "a" | "b";
  state: SeriesState;
  /** After the sub: the user's side as it plays now (the reserve in). */
  userTeam?: TournamentTeam;
  /** The sub, once used: who went out and who came in. */
  sub?: { outId: string; inId: string };
}

/** rc.36 (SUN-01, R88): the coach's briefing before a Sunday the user plays. */
export type SundayBriefingChoice = "keep" | "recover" | "prepare";

/**
 * rc.36 (SUN-01, R88): the user's weekend between Saturday and Sunday. Set
 * when Saturday's qualifier sends the user through to Sunday's regional (a
 * Major / Worlds paused after its Swiss needs none: the pause itself is the
 * marker); `briefing` is written when Sunday is started — the one answer to
 * the Saturday-evening stop. Matched by event id, so a stale one is inert.
 */
export interface WeekendState {
  /** The Sunday event: the regional the user qualified for, or the paused Major / Worlds. */
  eventId: string;
  /** null while the Saturday-evening stop waits; the briefing once Sunday is started. */
  briefing: SundayBriefingChoice | null;
  /**
   * SUN-03: a Sunday the user is out of (`eventId` = that regional) — how
   * they follow it, answered on the eliminated Saturday (absent = not yet).
   */
  follow?: "watch" | "results" | "skip";
}

/** rc.36 (SUN-03): one series of a followed event — the two sides and the score. */
export interface FollowSeries {
  a: string;
  b: string;
  /** Games won by a / by b (the winner has more). */
  sa: number;
  sb: number;
}

/**
 * rc.36 (SUN-03, R88): an event the user is OUT of, kept compact (~4 KB)
 * when it resolves without them — the user's own regional after a lost
 * qualifier, or a Major / Worlds they are not in — so HQ and /career/follow
 * can show who played, the rounds and the results (watch / results / skip).
 * Display only: the result is already banked (`eventResults`), so nothing
 * here can change one. One slot: the next such event replaces it.
 */
export interface FollowEventState {
  def: CareerEventDef;
  /** Why the user follows from outside: out at Saturday's qualifier, or not in the field. */
  reason: "eliminated" | "notQualified";
  /** The field in seed order (the regional's direct eight first). */
  teams: { id: string; name: string; rating: number }[];
  /** The regional's teams that came through Saturday's qualifier ("Q"). */
  qualifiedIds: string[];
  swiss: FollowSeries[][];
  playoffs: { name: string; series: FollowSeries[] }[];
  /** The playoff eight in seed order ([] for a Swiss-only event). */
  seeds: string[];
  /** v2.2 event formats: the drawn groups of a group stage (absent for a Swiss). */
  groups?: string[][];
  champion: string | null;
  /** How the user opened it (null = not opened yet). */
  view: "watch" | "results" | null;
  /** Hidden from HQ ("Skip"). */
  dismissed: boolean;
}

export interface StandingRowSnapshot {
  ref: string;
  name: string;
  points: number;
}

/** rc.37 (F1): the user's titles in one season, as the renewal title raise counts them. */
export interface SeasonTitleCount {
  seasonIndex: number;
  majorOrWorlds: number;
  regional: number;
  /**
   * The season day of each title (`major` = a Major or Worlds), so a player
   * who joined mid-season counts only the titles won after his signing day.
   * Absent on a row without days: the whole season counts for him.
   */
  days?: { day: number; major: boolean }[];
}

export interface SeasonRecord {
  seasonIndex: number;
  /** Dataset season id (or "career-<year>" in the infinite era). */
  seasonId: string;
  label: string;
  worldsChampionRef: string | null;
  worldsChampionName: string | null;
  userWorldsPlacement: Placement | null;
  userSeasonPoints: number;
  userRegionRank: number;
  /** Top rows + user row of the final regional season standings. */
  regionTable: StandingRowSnapshot[];
  earnings: number;
  balanceEnd: number;
  repEnd: number;
  grade: "S" | "A" | "B" | "C" | "D";
  majorsQualified: number;
  titles: number;
}

export type CareerEndReason =
  | "worlds_won"
  | "timeline_complete"
  | "insolvency"
  | "retired";

export type LegacyGrade = "legend" | "contender" | "challenger" | "journeyman";

export interface CareerEndState {
  ended: boolean;
  reason?: CareerEndReason;
  endedSeasonIndex?: number;
  legacyGrade?: LegacyGrade;
  /** Continuing past the ending (post-title defense or the infinite era). */
  infinite: boolean;
  /** Set once the first Worlds title fired the full credits (later wins go lighter). */
  creditsShown?: boolean;
  /**
   * rc.34: what ended an insolvency — "deadline" (the emergency loan unpaid
   * on its deadline) or "breach" (a breach the bank would not cover: the
   * top-up cap, or CAREER_LOAN.breachesToEnd). Absent before rc.34.
   */
  moneyCause?: "deadline" | "breach";
}

export interface SeasonGoals {
  /** copy keys under career.goals.* */
  targetKey: string;
  stretchKey: string;
  /** Rep at stake if the target is missed (0 = none). */
  repRisk: number;
  targetMet: boolean | null;
  /**
   * rc.35 (front S): the target and stretch from the sponsors' goal model
   * (sponsorDeals.seasonGoalModelFor) — reached in any split of the season.
   * Absent on older saves (they settle on the grade, as before).
   */
  model?: {
    target: { kind: SponsorGoal["kind"]; count: number; place?: number; word: SponsorGoalWord };
    stretch: { kind: SponsorGoal["kind"]; count: number; place?: number; word: SponsorGoalWord };
  };
  /**
   * rc.36 (UX-02, R87): the season-scope goal (engine/career/seasonGoals.ts),
   * fixed at the season's start — it wins over `model`. Absent on older
   * saves: their current season keeps the goal it started with.
   */
  plan?: SeasonGoalPlan;
  /** rc.36: the stretch settled at the season review too (null until then; absent on older saves). */
  stretchMet?: boolean | null;
}

/** rc.36 (UX-02): what a season goal asks — over the whole season (its Community Cups, nine regionals, three Majors, Worlds). */
export type SeasonGoalKind =
  | "cupFinal"
  | "cupWin"
  | "regionalReach"
  | "regionalFinish"
  | "majorQualify"
  | "majorFinish"
  | "worldsQualify"
  | "worldsFinish"
  // Club era rc.3 (SPEC-PYRAMID §2.5), the pyramid only: the Regional Cup (place: the round by teams
  // left, 1 = the title), the Regional Series (place 1: a stop won, 8: the Finals), the Challenger
  // League (place 4: its playoffs, 1: its title).
  | "clubCup"
  | "clubSeries"
  | "clubChal";

export interface SeasonGoalSpec {
  kind: SeasonGoalKind;
  /** How many: Community Cups, regionals of the season's nine, Majors of its three; 1 for Worlds. */
  count: number;
  /** A finish at this place or better: 8 / 4 / 1 at a regional, 4 / 1 at a Major or Worlds. */
  place?: number;
  /** The engine's estimate at the season's start (0–1). */
  chance: number;
  /**
   * Club era (stage B): set in a club season, read on the club calendar
   * (league, London, Club Finale); "matchday": a board mission counted in
   * league matchdays (played, or won).
   */
  club?: boolean | "matchday";
}

/** rc.36: the career's stage the board reads — its first season, a rising org, an established one. */
export type SeasonGoalStage = "founding" | "rising" | "established";

export interface SeasonGoalPlan {
  seasonIndex: number;
  target: SeasonGoalSpec;
  stretch: SeasonGoalSpec;
  /** What the board read at the season's start (the card's "why" chips). */
  basis: {
    stage: SeasonGoalStage;
    /** The squad's rank among its region's teams, of `teams`. */
    rank: number;
    teams: number;
    /** Resources: a tight budget eased the goal, a healthy one raised it. */
    money?: "tight" | "flush";
    /** Last season's target: met (asks a little more) or missed (eases). */
    last?: "met" | "missed";
  };
}

export interface CareerLifetimeStats {
  seriesWins: number;
  seriesLosses: number;
  gameWins: number;
  gameLosses: number;
  goalsFor: number;
  goalsAgainst: number;
  titlesT3: number;
  titlesT2: number;
  titlesRegional: number;
  titlesMajor: number;
  titlesWorlds: number;
  majorsQualified: number;
  worldsQualified: number;
  totalPrize: number;
  biggestSigningFee: number;
  biggestWinName: string | null;
}

// ---------------------------------------------------------------------------
// The save
// ---------------------------------------------------------------------------

export interface CareerSave {
  saveVersion: number;
  createdAtAppVersion: string;
  careerSeed: number;
  /**
   * OBS-01 (#145): a random anonymous id the STORE stamps at creation, sent as
   * the analytics `careerId`. Never read by the engine; older saves derive one.
   */
  careerId?: string;
  identity: CareerIdentity;
  difficulty: CareerDifficulty;
  prefs: CareerPrefs;
  /** One-shot UI flags (onboarding explainers, first-worlds framing, ...). */
  flags: Record<string, boolean>;
  clock: CareerClock;
  /** UI flow gate: running weeks · season-review ceremony · career over. */
  phase: "running" | "seasonReview" | "ended";

  squad: SquadPlayer[];
  starterIds: [string, string, string];
  /** v2.0 (R32): the roster the org was founded with ("homegrown" Worlds). */
  foundingSquadIds?: string[];
  /** rc.51 (the Day One title): the three starters registered when split 1 of
   *  `seasonIndex` started; `broken` once an official event fields anyone else
   *  (it never clears within the season, even if the original three return).
   *  Additive and optional: a save from before rc.51 gets it at its next split 1. */
  dayOne?: { seasonIndex: number; starterIds: string[]; broken: boolean };
  coach: CoachState | null;
  /** v2.1 M1 (R139): coaches who retired from this club — never on its shortlist again. */
  retiredCoachIds?: string[];

  finances: FinanceState;
  sponsor: SponsorState | null;
  /** Sponsor offers pending a decision (season start). */
  sponsorOffers: SponsorState[] | null;
  /**
   * rc.34 review: the first split (a slot) of the last sponsor decision
   * offered one tier lower (SponsorTerms.demoted). Any other decision for
   * that split — the rollover's, after a Worlds-window renewal was declined
   * — is one tier lower too; a signing, or a decision for another split,
   * clears it. Optional, additive.
   */
  sponsorDemotedSlot?: number;
  reputation: number;

  competition: CompetitionState;
  world: WorldState;

  activeEvent: ActiveEventState | null;
  /** This week's committed user event (lobby opens on its matchday). */
  pendingEventDef: CareerEventDef | null;
  /** This week's optional unofficial invite (open weeks only). */
  unofficialOffer: CareerEventDef | null;
  /** t3 Community Cup entries used this split (CAREER_UNOFFICIAL cap). */
  t3EntriesThisSplit: number;
  /** Scrims run this week (CAREER_SCRIM.maxPerWeek; resets each Monday). */
  scrimsThisWeek: number;
  /**
   * v2.0 (R27): this week's team drill (null/stale week = none chosen).
   * @deprecated rc.34 (DEV-03): the weekly drill retired into the package's
   * squad focus — never written; an older save's drill expires with its week.
   */
  drill?: WeeklyDrill | null;
  /**
   * rc.34 (DEV-03): training packages per period — the mode, the running
   * period, a waiting proposal and the history. Optional and additive: the
   * load repair (careerTraining.repairTrainingOnLoad) gives an older save
   * one on DEV-01's base.
   */
  training?: TrainingState;
  /** v2.0 (R33): the mid-week insert waiting for a decision (expires with its day). */
  pendingInsert?: { id: string; day: number } | null;
  /** v2.0 (R33): insert ids surfaced so far (recency window). */
  insertsSeen?: string[];
  /** v0.3: scrims booked ahead (auto-run on day arrival, future days only). */
  scheduledScrims: ScheduledScrim[];
  /** v0.3: recent scrim results (ring buffer). */
  scrimLog: ScrimLogEntry[];
  /** v0.3: the transfer wire (AI + user + beat moves, ring buffer). */
  transferLog: TransferLogEntry[];
  /**
   * v0.3 negotiation bookkeeping: rejected-counter counts keyed
   * "{playerId}:{seasonIndex}:{windowKey}" (pruned at each window close).
   * rc.33 (ECO-11): no longer written — the contract talk stores nothing
   * (`contract.negotiationAnswerFor`); kept so older saves load unchanged.
   */
  negotiationTries: Record<string, number>;
  /**
   * rc.33 (DEV-04): the scouting band this career reads — 2 = DEV-04's honest
   * band, stamped at creation. Absent = a career created before rc.33: on
   * growth model 2 a bought or earned report (level ≥ 1) also stays inside
   * the band rc.32 showed at that level, so a report it already holds only
   * narrows (`development.scoutedBand`'s `rc32Reports`). Optional, additive.
   */
  bandModel?: number;
  /**
   * rc.34 (UX-01a, HQ decision 1-B): the decisions the manager parked with
   * "Later" (ids from store/careerDecisions.pendingDecisionsOf — bids and
   * sponsor offers only). A parked decision stops holding the clock until its
   * deadline day. Optional, additive; stale ids are ignored.
   */
  parkedDecisions?: string[];
  /**
   * rc.34 (UX-06, DESIGN-DECISIONS #154's model): this save's "New" state —
   * the keys the manager has opened (engine/newItems). Absent = never seeded:
   * an existing save sees nothing new until something arrives
   * (engine/career/careerNew.ts).
   */
  newItems?: SeenState;
  /**
   * rc.34 (UX-06a): the toolbox unlocks already announced by HQ's centred
   * modal — once per novelty; the item stays "New" until it is opened.
   */
  newAnnounced?: string[];
  /** v0.3: bookkeeping for the per-window incoming-bid cap/cooldown. */
  bidsThisWindow: number;
  lastBidDay: number;
  pendingOffers: TransferOffer[];
  /**
   * rc.32 (M3): the founding partner; null = none; absent = not decided yet
   * (older save). rc.33 (ECO-07): never granted any more (null); a deal an
   * rc.32 career holds runs to its own end (CAREER_SPONSOR.founding.honourRunning).
   */
  foundingPartner?: FoundingPartnerState | null;
  /** @deprecated rc.32 (M8) — withdrawn in rc.33 (ECO-12): never written; the load repair (careerFlow.repairMoneyOnLoad) deletes it. */
  saleListings?: SaleListing[];
  /** @deprecated rc.32 (M8) — withdrawn in rc.33 (ECO-12): never written; the load repair (careerFlow.repairMoneyOnLoad) deletes it. */
  lateSigning?: LateSigningState | null;
  /** R135 (ECO-06): the transfer list. Additive; absent = empty. */
  transferList?: ListedPlayer[];
  /** R135 (ECO-06): trades proposed to AI orgs. Additive; absent = none. */
  tradeProposals?: TradeProposal[];
  /**
   * R135 (ECO-06): when the user sold or traded each player away, by player
   * id. He does not sign for the user again for CAREER_TRANSFER.buyBackLockSeasons;
   * older entries are dropped. Additive; absent = none.
   */
  soldOn?: Record<string, { seasonIndex: number; day: number }>;
  /** rc4 F4 (R397): the user's fee offers for players under contract. Additive; absent = none. */
  feeOffers?: FeeOffer[];
  /**
   * rc4 F4 (R406): the players who moved into the opening season of the club
   * era (the real 2026 → 2027 moves, or the founded world's day-one moves):
   * "Just signed" for the user and the AI until window `untilWindow` of
   * `seasonIndex` opens. Additive; absent = none (the wire's own rule only).
   */
  openingLocks?: { seasonIndex: number; untilWindow: number; ids: string[] };
  /** A starter is unavailable for this event (random event, sub steps in). */
  pendingUnavailability: { playerId: string; eventId: string; reason?: "fatigue" | "illness" | "media" } | null; // v2.3 MEDIA: "media"
  /**
   * rc.36 (SUN-01, R88): Saturday → HQ → Sunday — the Sunday ahead and its
   * briefing (engine/career/sunday.ts). Optional, additive: absent = none.
   */
  weekend?: WeekendState | null;
  /**
   * rc.36 (SUN-03, R88): the latest event the user is out of, compact, for
   * HQ's follow card and /career/follow. Optional, additive: absent = none.
   */
  followEvent?: FollowEventState | null;
  /**
   * rc.34: money notices not yet acknowledged, oldest first (each shown once
   * in a modal — careerFlow.moneyNoticeOf / acknowledgeMoneyNoticeFlow).
   * Absent = none (older saves).
   */
  moneyNotices?: MoneyNotice[];

  news: NewsItem[];
  /** v0.2 Inbox — actionable mail addressed to the manager (ring buffer). */
  mail: MailItem[];
  firedBeatIds: string[];
  /** Paid scout-report levels for NON-squad players (playerId → ScoutLevel). */
  scouted: Record<string, number>;
  /** This season's compiled events (archived into history at rollover). */
  eventResults: CompactEventResult[];
  /**
   * v2.1 Matchday slice 4 (FEATURES.matchdayBoxScore): the user roster's box-score totals
   * per season, the current and the last one only (CAREER_BOXSCORE.seasonsKept). Optional
   * and additive: absent on older saves, so persist version and saveVersion stay.
   */
  boxStats?: SeasonBoxStats[];
  /** Career-long title ledger; roster snapshots survive transfers and season rollover. */
  honors?: import("./honors").CareerHonor[];
  /** True only for a career created with the complete title recorder. */
  honorsComplete?: boolean;
  /** v2.3 FEED: the fan feed's series log, the manager's posts and followers (FEATURES.fanFeed). Optional, additive. */
  fanFeed?: import("./fanFeedTypes").FanFeedSave; // v2.3 FEED
  /** v2.3 MEDIA: media day offers, trips and the fatigue record (FEATURES.mediaDays). Optional, additive. */
  mediaDays?: import("./mediaDays").MediaDaysState; // v2.3 MEDIA
  /**
   * rc.37 (F1): the user's titles per season (regional, Major or Worlds),
   * counted when he wins them — the renewal title raise's window reads it
   * (`careerFlow.renewalTitlesOf`), so last season's titles survive the
   * rollover that clears `eventResults` (rc.33–rc.36 read only this season).
   * Pruned at the rollover to the raise's window. Optional, additive: absent
   * = a save from before rc.37, backfilled from this season's results at its
   * next title or rollover.
   */
  userTitlesBySeason?: SeasonTitleCount[];

  history: SeasonRecord[];
  seasonGoals: SeasonGoals | null;
  end: CareerEndState;
  stats: CareerLifetimeStats;

  /** Monotonic id counter for news/mail items (deterministic ids). */
  seq: number;

  /** Stamped by the STORE on each persist (engine never reads the clock). */
  lastPlayedAt: number;

  /**
   * v2.2 board front (FEATURES.board): the board (or the owners of a founded
   * club), its objectives and confidence. Optional, additive: absent = no
   * board yet (an older save starts one at its next rollover).
   */
  board?: import("./boardTypes").BoardState;

  /** Worlds, stories and eras (FEATURES.careerSagas, store/sagaFlow). Optional, additive: absent = an ordinary career. */
  saga?: import("@/engine/sagas/types").SagaState;
  /** The wages the league allows this season, per week (the `cap` rule, the tight belt). */
  wageCap?: number;
  /** v2.2 board front: the manager's own reputation, record and job offers. Optional, additive. */
  manager?: import("./boardTypes").ManagerState;
  /** The manager played before (a player career handed over, engine/player/chair). Optional, additive: absent in every other career. */
  past?: import("./heir").ManagerPast;
  /**
   * v2.2 ENDLESS (FEATURES.endlessVariety): the front's state, set at the
   * first season rollover with the flag on (a running season never changes).
   * Optional and additive: absent = the front never ran for this save.
   */
  endless?: EndlessState | null;
  /** v2.2: the hidden manager save a Pro career runs his world on: the board and the endless bids never touch it. */
  proHost?: boolean;
  /**
   * v2.2 ORGMODE-2027 (front ERA): the era (season index) the career started
   * at; absent = 0. `clock.seasonIndex` stays absolute; progress reads
   * `era.careerSeasonOf`. Optional and additive (persist contract unchanged).
   */
  startSeasonIndex?: number;
  /**
   * Club era (R269, R274; FEATURES.clubEra): the first season index that plays
   * the club calendar. Set at creation (6) or, on an older save, at the
   * rollover INTO a season ≥ 6 (a save already inside 2027 finishes it
   * classic). Absent = every season is classic. Optional and additive.
   */
  clubEraFrom?: number;
  /**
   * Club era rc.3 (SPEC-PYRAMID §1, D7): the first season that plays the
   * regional pyramid (Regional Cup, Regional Series, the cash flow). Set at
   * creation when the career starts in a club season, and at the rollover
   * into a club season when absent: a save already inside an rc.2 club
   * season keeps the rc.2 template until its next season turn. Optional and
   * additive.
   */
  clubPyramidFrom?: number;
  /**
   * rc.6 (R171): set when a manager founds a club after a dismissal: the
   * lifetime stats and the season the founded road's permanent achievements
   * count from. Optional and additive: absent = from the career's start.
   */
  achievementBase?: { stats: Partial<CareerLifetimeStats>; seasonIndex: number };
  /** v2.3 LOCKER (FEATURES.lockerRoom): morale, talks, promises, the word. Optional, additive: absent = everyone neutral. */
  lockerRoom?: import("./lockerRoom").LockerRoomState;
  /**
   * v2.3.0-rc.3 club era (SPEC-PYRAMID §3, R335): the week's preparation focus,
   * the bootcamp and the players faced (the dossier). Club seasons with
   * FEATURES.clubEra only; optional and additive: absent = the coach's picks.
   */
  clubPrep?: import("./clubPrep").ClubPrepSave;
}

/** v2.2 ENDLESS: what the front keeps between seasons. */
export interface EndlessState {
  /** The first season the front applies to (the rollover that set it). */
  fromSeason: number;
  /** This season's rival projects (rebuilt at each rollover; last season's sit the next one out). */
  projects: RivalProject[];
  /** The dominance gap the projects answered (leader minus the next three), for the review and the probes. */
  gap?: number;
  /** Lever (c): the windows ("season:window") a project already bid in (one a window). */
  bidWindows?: string[];
  /** The answer's strength this season (0 = none) and the reigning champion's run it read. */
  strength?: number;
  streak?: { ref: string | null; titles: number };
  /** The season's drawn identity: indexes into the copy's host list (three Majors, then the Worlds). */
  hosts?: { season: number; cities: number[] };
}

/** v2.2 ENDLESS: one AI org's project for a season. */
export interface RivalProject {
  season: number;
  orgRef: string;
  orgName: string;
  region: Region;
  signed: { playerId: string; playerName: string; fromRef: string | null; fromName: string | null; outId: string }[];
  /** The season the project started (a core kept together runs up to CAREER_ENDLESS.projects.maxSeasons). */
  since: number;
  /** Its kit this season, from the user's own toolbox. */
  items: import("./endless").KitItem[];
  ratingBefore: number;
  ratingAfter: number;
}

/** Slot metadata rendered by the saves picker without hydrating full saves. */
export interface CareerSlotMeta {
  slot: number;
  orgName: string;
  abbrev: string;
  crestId: string;
  colors: CareerColors;
  managerName: string;
  region: Region;
  difficulty: CareerDifficulty;
  seasonLabel: string;
  week: number;
  /** Day-clock position (v0.2). */
  day: number;
  balance: number;
  reputation: number;
  stars: number;
  champion: boolean;
  ended: boolean;
  lastPlayedAt: number;
}
