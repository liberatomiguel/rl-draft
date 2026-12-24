/**
 * Core domain types for Rocket Draft.
 *
 * This file is the single source of truth for every entity in the game.
 * It is split in three sections:
 *   1. Data entities  — mirror the JSON files in /src/data
 *   2. Run state      — everything that describes one game (draft → tournament → results)
 *   3. Derived values — ratings, chemistry, results
 *
 * The engine (src/engine) only depends on these types + balance config.
 * No React / UI types are allowed here.
 */

import type { DuelRules, DuelSideKey } from "./duelRules"; // rc9 duel-ui

// ---------------------------------------------------------------------------
// 1. Data entities
// ---------------------------------------------------------------------------

export type Region = "NA" | "EU" | "SAM" | "MENA" | "OCE" | "APAC" | "SSA";

export type Difficulty = "easy" | "normal" | "hard" | "legacy";

/**
 * Game modes. classic = full 6-slot draft + Swiss + double elim.
 * quick = players only + straight single-elim bracket.
 * daily = classic structure with a date-seeded modifier set.
 */
export type RunMode = "classic" | "quick" | "daily" | "challenge";

/**
 * Visual rarity of a base card, derived from overall (see balance.RARITY).
 * "common" = no rarity (low overalls, neutral orgs, placeholder cards).
 */
export type BaseRarity = "common" | "silver" | "gold" | "blue";

export type SpecialRarity =
  | "rare"
  // v2.3 (#325): above rare, below epic. A player's breakout season (Archive)
  // or a 2027 rookie. Strong yellow frame.
  | "breakout"
  | "epic"
  // v2.3 (#325): above epic, below mythic. One role a player owned, +3 to one
  // attribute. Near-white platinum frame.
  | "specialist"
  | "mythic"
  | "legendary"
  // The secret Creator card — liberatoRL ONLY (rose/violet, easter-egg).
  | "creator"
  // Wings E-Sports easter-egg cards (orange) — repi/ninja23509, surface only when
  // the Wings line is drawn, like the Creator. Distinct rarity from "creator".
  | "wings"
  // Content-creator cards (v1.4): emerald/teal, for creators who help spread the
  // game. Appear in NORMAL draws (not easter-egg), at the rare tier.
  | "community"
  // National-team cards (v2.0, gold): every card of a FIFAe national lineup.
  // Never rolled — a national lineup is a rare draw of its own and ALL its cards
  // show as their national special (Lineup.national, DRAFT.nationalTeamChance).
  | "national"
  // v2.4 (#379): the Hall of Fame tiers above legendary. White-gold for the
  // inducted, sapphire and gold for the contenders.
  | "hall_of_fame"
  | "hof_contender"
  // v2.4 (#380): an ORG card's special. Only organizations with a +3 identity
  // have one, and it lifts their buff to +5 (SPECIALS.legacyOrg).
  | "legacy";

export type SpecialCardType =
  | "moment"
  | "major_mvp"
  | "tournament_mvp"
  | "worlds_mvp"
  | "season_mvp"
  | "mythic"
  | "legend"
  | "coach"
  | "national"
  // v2.3 (#325): the editorial families of the December 2026 drop.
  | "specialist"
  | "breakout"
  | "season_edition"
  // v2.4 (#380): the Legacy Org card.
  | "legacy_org";

/** Org / coach buff notation used across the game. `~` means neutral. */
export type BuffLevel = "~" | "+" | "++" | "+++";

export type StatKey =
  | "offense"
  | "defense"
  | "mechanics"
  | "consistency"
  | "experience"
  | "clutch";

export type Stats = Record<StatKey, number>;

export type HistoricalStrength = "elite" | "strong" | "solid" | "underdog";

/** A real person. Identity only — strength lives on cards. */
export interface Player {
  id: string;
  nickname: string;
  realName?: string;
  /**
   * ISO 3166-1 alpha-2 country code, e.g. "BR", "FR", "US".
   * Optional — the imported dataset doesn't carry nationality for everyone;
   * same-country chemistry only applies when both sides have one.
   */
  country?: string;
  /**
   * Birth date "YYYY-MM-DD" (v2.0 base export, PandaScore) — optional. The
   * career uses its year for the player's real age (deriveBirthYear).
   */
  birthday?: string;
  region: Region;
}

export interface Season {
  id: string;
  /** Display label, e.g. "RLCS Season 6". */
  label: string;
  /** Short label for tight card layouts, e.g. "S6 ’18". */
  shortLabel: string;
  year: string;
  /** Chronological position (1 = RLCS S1) — drives era-logo resolution. */
  order: number;
}

/**
 * A version of a player in a specific lineup/season.
 * The same person can have many cards with different overalls.
 */
export interface PlayerCard {
  id: string;
  playerId: string;
  orgId: string;
  lineupId: string;
  seasonId: string;
  /** Calculated base overall (before manual adjustment). */
  overall: number;
  /** Curator adjustment, normally -3..+3 (exceptional -5..+5). Stored separately. */
  manualAdjustment: number;
  /** Optional internal stats. Missing keys fall back to overall in the engine. */
  stats?: Partial<Stats>;
  imageUrl?: string;
}

export interface Org {
  id: string;
  name: string;
  region: Region;
  buffType: StatKey;
  buffLevel: BuffLevel;
  logoUrl?: string;
  /**
   * Era logos (v0.5.1): seasons with order <= untilOrder use the asset
   * public/orgs/<orgId>@<key>.png — orgs rebrand (NRG classic vs modern)
   * and the card should wear the logo of ITS season. Default logo otherwise.
   */
  logoEras?: { key: string; untilOrder: number }[];
}

export interface CoachCard {
  id: string;
  /** Person identity for "cannot draft twice" rule. Generic staff use the card id. */
  personId: string;
  name: string;
  country?: string;
  region?: Region;
  orgId: string;
  lineupId: string;
  seasonId: string;
  overall: number;
  bonusType: StatKey;
  bonusLevel: BuffLevel;
  /** True for anonymous "Coaching Staff" placeholder cards. */
  generic?: boolean;
}

export interface SubCard {
  id: string;
  personId: string;
  name: string;
  country?: string;
  region: Region;
  orgId: string;
  lineupId: string;
  seasonId: string;
  overall: number;
  stats?: Partial<Stats>;
}

/** A historical roster used both as draft offer and as tournament opponent. */
export interface Lineup {
  id: string;
  /** Display name, e.g. "Gale Force Esports". Usually the org name. */
  name: string;
  seasonId: string;
  orgId: string;
  region: Region;
  playerCardIds: [string, string, string];
  coachId?: string;
  subId?: string;
  /** v2.3.1: a sub offered only on free classic/quick drafts, in place of the
   *  vacant sub; seeded drafts, AI teams and challenges never see it. */
  freeSubId?: string;
  /**
   * Org buff strength AS OF this season (orgs grow/shrink era to era).
   * Falls back to the org entity's default level when absent.
   */
  orgBuffLevel?: BuffLevel;
  /**
   * Region-only lineup (v1.2.0; any region since v2.0 — the name is historical):
   * a roster below the international bar. Excluded from the general
   * draft/opponent/daily pools; appears only in its region's Region-only mode.
   * In a region WITHOUT that mode (REGION_LOCK.regions: APAC, SSA) it stays
   * dormant until the region opens (rc.25; see isRegionOnly / isObtainable).
   */
  samOnly?: boolean;
  /**
   * Easter-egg lineup (v1.2.0): excluded from the normal draw AND the opponent
   * pool; instead force-injected into one draft offer at DRAFT.easterEggChance
   * (region-locked mode only). Used by the Wings creator team — when it appears,
   * the creator's card is guaranteed to show as the Creator special.
   */
  rareSpawn?: boolean;
  /**
   * National team (v2.0, a FIFAe season): never in the normal draw, the opponent
   * field, dailies or challenges. Classic/quick drafts inject one at
   * DRAFT.nationalTeamChance per offer, and then every card shows as its national
   * special. rc.33: seeing the lineup reveals its album page; each card is
   * collected by drafting it and finishing the run (engine/collection).
   */
  national?: boolean;
  historicalStrength: HistoricalStrength;
}

export type SpecialEffectType =
  // v3 effect model: direct attribute boosts (simple, no conditions).
  | "attribute_boost" // + value to the card's listed attributes
  | "team_attribute_boost" // + value to the TEAM's listed attributes (coach)
  // Legacy situational types — still supported by the engine.
  | "clutch_boost"
  | "swiss_consistency"
  | "playoff_experience"
  | "upset_boost"
  | "defense_stability"
  | "high_roll";

export interface SpecialEffect {
  type: SpecialEffectType;
  /** Boosted attributes for the attribute_boost family. */
  attributes?: StatKey[];
  value: number;
  /**
   * Flat bonus to the TEAM's final overall (rating.total), independent of the
   * attribute boost above. Used by the Creator card (v1.3.3) to "lift the whole
   * team" on the scoreboard, not just its situational stats. Stacks across cards.
   */
  overallBonus?: number;
  /** Human readable, shown in collection/team review. */
  description: string;
}

export interface SpecialCard {
  id: string;
  /** "player" (default), "coach", or "org" (a Legacy Org card, v2.4: playerId
   *  and baseCardId are then the org id). */
  kind?: "player" | "coach" | "org";
  /** Person identity: player id, or person id for coach/sub bases. */
  playerId: string;
  /** Historical base: a player, coach, or substitute card. */
  baseCardId: string;
  title: string;
  cardType: SpecialCardType;
  rarity: SpecialRarity;
  overall: number;
  stats?: Partial<Stats>;
  effect: SpecialEffect;
  /** Short historical context shown in the collection. */
  flavor: string;
  imageUrl?: string;
  /** Event-exclusive window (v2.0): offered only between these UTC dates
   *  (inclusive). `huntRuns` = runs finished inside the window before the
   *  Special Hunt boost kicks in (SPECIALS.event.defaultHuntRuns when unset). */
  event?: { from: string; to: string; huntRuns?: number };
  /** v2.3.1: offered only on free classic/quick drafts (never a seeded daily,
   *  challenge or scripted draft), so adding the card keeps those seeds. */
  freeOnly?: boolean;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  xp: number;
  /** Rarity family in the achievements grid (v1.2.0): common · rare · epic · legend. */
  category: "common" | "rare" | "epic" | "legend";
  /** Thematic grouping bucket on the achievements screen (v1.4). */
  group:
    | "milestone"
    | "mode"
    | "performance"
    | "chemistry"
    | "roster"
    | "collection"
    | "progression";
  /** Hidden until earned (v1.2.0) — shown as a locked mystery in the grid. */
  secret?: boolean;
}

// ---------------------------------------------------------------------------
// 2. Run state (one game from setup to results)
// ---------------------------------------------------------------------------

export type RunPhase = "draft" | "review" | "tournament" | "results" | "challenge";

export type RosterSlotId =
  | "player1"
  | "player2"
  | "player3"
  | "coach"
  | "sub"
  | "org";

export type CardKind = "player" | "coach" | "sub" | "org";

/** One card inside a draft offer, with availability resolved. */
export interface DraftOfferCard {
  kind: CardKind;
  /** PlayerCard.id | CoachCard.id | SubCard.id | Org.id */
  refId: string;
  /** Set when this player card appears as its special version. */
  specialId?: string;
  /** "vacant" = the lineup has no coach/sub — shown but never pickable (v0.5).
   *  "ineligible" = excluded by a challenge constraint (e.g. over the OVR cap or
   *  wrong nationality) — shown dimmed, never pickable (v1.4). */
  availability: "available" | "slot_full" | "already_drafted" | "vacant" | "ineligible";
}

export interface DraftOffer {
  lineupId: string;
  cards: DraftOfferCard[];
  /** False when nothing in the offer can be picked → a free reroll is granted. */
  hasPickableCard: boolean;
}

export interface RosterPick {
  slot: RosterSlotId;
  kind: CardKind;
  refId: string;
  specialId?: string;
  fromLineupId: string;
}

export type Roster = Partial<Record<RosterSlotId, RosterPick>>;

/** One step of a scripted daily draft (one per pick, in order). */
export interface DraftScriptStep {
  /** The exact lineup to offer for this pick. */
  lineupId: string;
  /** Force a player in that lineup to appear as a specific special card. */
  special?: { playerId: string; specialId: string };
}

export interface DraftState {
  mode: RunMode;
  round: number;
  rerollsLeft: number;
  /** Lineups already shown this run (drawn without replacement). */
  shownLineupIds: string[];
  /** Person ids that can no longer be drafted (players, coaches, subs). */
  takenPersonIds: string[];
  /** Restricted lineup pool (daily challenges). Undefined = full pool. */
  poolLineupIds?: string[];
  /** Challenge constraint (v1.4) — per-card eligibility (OVR cap / nationality). */
  constraint?: ChallengeConstraint;
  /** Multiplier on the special-appearance chance (daily modifier; v1.3 also
   *  carries the rank-scaled chance for classic/quick runs). */
  specialChanceMult?: number;
  /**
   * Rank-gated special rarities that may appear (v1.3). Undefined = no gate (all
   * rarities — used by the daily). An empty array means specials are locked
   * (Unranked). Set from the player's rank in runStore for classic/quick runs.
   */
  specialRarities?: string[];
  /**
   * Daily "scripted" draft (v1.2.1): an exact ordered lineup per pick (index =
   * picks made so far), each optionally forcing a player to appear as a specific
   * special. Lets an authored daily curate the whole draft. A scripted offer that
   * can't fill the remaining slots falls back to a normal draw (see draft.ts).
   * Keyed off picks made (reroll-proof). Undefined = normal random draft.
   */
  scriptedLineups?: DraftScriptStep[];
  /**
   * Event-exclusive specials for this run (v2.0): `active` = inside their window
   * today (offerable, rarity gate bypassed); `boosted` = the Special Hunt ramp
   * applies (the player finished enough runs in the window). Fixed at draft
   * creation so a run stays deterministic across midnight. Undefined = none.
   */
  eventSpecials?: { active: string[]; boosted: string[] };
  /**
   * National-team draws (v2.0): set ONLY for classic/quick runs, so dailies and
   * challenges never see one and keep their seeded RNG sequence. `complete` =
   * national lineups whose every card the player owns — the others are favoured
   * (DRAFT.nationalUndiscoveredWeight) so the album can be completed. rc.33
   * renamed it: "discovered" now means a team's album page is revealed. A run
   * saved before rc.33 carries the same list as `discovered`, still read.
   */
  nationalTeams?: { complete?: string[]; discovered?: string[] };
  offer: DraftOffer | null;
  roster: Roster;
  complete: boolean;
}

// --- Tournament ---

export interface TeamRatingBreakdown {
  /** Career-only frozen bootcamp edge; absent on saves predating rc.37. */
  temporaryMod?: number;
  avgPlayerOverall: number;
  coachMod: number;
  subMod: number;
  orgMod: number;
  chemMod: number;
  specialMod: number;
  /** Flat opponent shift from difficulty (0 for the user team). */
  difficultyShift: number;
  total: number;
}

export interface ChemistryBreakdownItem {
  label: string;
  points: number;
}

export interface ChemistryResult {
  raw: number;
  max: number;
  percent: number;
  tier: "Poor" | "Okay" | "Good" | "Great" | "Perfect";
  items: ChemistryBreakdownItem[];
}

/** A resolved tournament participant (the user team or an AI lineup). */
export interface TournamentTeam {
  id: string;
  name: string;
  isUser: boolean;
  region: Region;
  /** Source lineup for AI teams. */
  lineupId?: string;
  rating: TeamRatingBreakdown;
  chemistry: ChemistryResult;
  /** Average internal stats used for situational modifiers. */
  stats: Stats;
  /** Special cards active on this team (user picks or AI upgrades). */
  specialIds: string[];
  /** Player nicknames — used for star-of-the-game narration. */
  playerNames: string[];
  orgId: string;
  /**
   * Road to Worlds (rc.32, BAL-02): this side's per-game form roll, from the
   * career's own CAREER_DIFFICULTY. Absent on every Draft team (match.ts then
   * reads DIFFICULTY, unchanged — locked by regression.golden.test.ts).
   */
  rollRange?: readonly [number, number];
  /**
   * R451 (C1): a club-era career side. An AI side facing it raises its game by `share` × the rating
   * gap over `gap`, at most `max` (match.ts gameSide). Absent on every Draft team and AI side.
   */
  favouritePressure?: { gap: number; share: number; max: number };
  /**
   * v2.0.34: a Road to Worlds side — its games read the career scoreline
   * (SIMULATION.goals.career). Absent on every Draft team (the Draft's
   * scorelines and challenge goal stars stay as they are).
   */
  careerScoreline?: true;
  // rc9 LEGACY
  /**
   * Region-only Draft runs (DRAFT_UPSET_GUARD, DESIGN-DECISIONS #220): the part
   * of this AI side's rating the screens do not show beyond the difficulty's
   * own shift (region boost + field depth). Stamped only with the guard on;
   * absent → match.ts runs the old path byte for byte.
   */
  regionLift?: number;
  /**
   * v2.1 Matchday slice 2: the side's play style (engine/career/styles.ts).
   * Only career sides get it, and only with FEATURES.matchdayStyles on;
   * absent → match.ts runs the old path byte for byte.
   */
  style?: TeamStyle;
  /** v2.1 Matchday slice 2: each starter's traits, in `playerNames` order (engine/career/traits.ts). */
  traits?: TraitId[][];
  /** v2.1: this side plays a LAN event (Major / Worlds): the `lan` trait counts. */
  lanEvent?: true;
  /**
   * v2.2.16 (FEATURES.matchViewer): each starter as the match viewer reads him, in `playerNames` order:
   * overall, offense, defense, mechanics and the career archetype. Career sides only, behind the flag;
   * presentation only (nothing in the engine reads it). Absent: the viewer reads the team's averages.
   */
  starters?: StarterLine[];
  /**
   * v2.1 Matchday slice 3: the side plays the matchday series model (plan,
   * momentum meter instead of the fixed bounce). Career sides only, with
   * FEATURES.matchdayDecisions on; absent → the old path byte for byte.
   */
  matchday?: true;
  /** Slice 3: the starter who makes the special plays (index in `playerNames`): the one worth marking. */
  playmakerIndex?: number;
  /** Slice 3: the side's coach quality 0..1 (its builder's coach); absent → CAREER_MATCHDAY.aiCoachQualityDefault. */
  coachQuality?: number;
  /** Slice 3: the Sunday briefing's edge for this round, inside the ±combinedCap (instead of the rating). */
  briefingEdge?: number;
  /**
   * v2.3.0-rc.3 club era (SPEC-PYRAMID §3, engine/career/clubPrep.ts): this
   * side's preparation for the user's official series in a club season (both
   * sides of that series carry it). Absent → every path byte for byte.
   */
  prep?: SeriesPrep;
}

/** v2.3.0-rc.3 club era: one side's preparation for one series (CAREER_CLUB_PREP). */
export interface SeriesPrep {
  /** Big-game weight 1–3 (the same on both sides): big-game traits scale with it. */
  weight: 1 | 2 | 3;
  /**
   * What this side plans against (the dossier), per axis: one id = known, two
   * = the "probable" pair. The coach's pre-series plan reads it; absent → the
   * opponent's natural styles, as always.
   */
  reads?: StyleReads;
  /** Study: per-game bonus while the opponent plays its natural styles and this side's played ones beat them. */
  study?: number;
  /** The momentum meter this side starts the series with (rest). */
  meter?: number;
  /** A flat per-game edge in the briefing slot (the bootcamp's LAN share), within ±edgeCap. */
  edge?: number;
}

/** v2.2.16: one starter as the match viewer reads him (TournamentTeam.starters). */
export interface StarterLine {
  ovr: number;
  off: number;
  def: number;
  mech: number;
  arch?: string;
}

/** v2.1 Matchday slice 3: the kickoff plan (variance for both sides). */
export type KickoffPlan = "safe" | "standard" | "aggressive";

/** v2.1 Matchday slice 3: one side's series plan (MATCHDAY-SPEC §6). */
export interface SeriesPlan {
  /** R470: the game style played; absent → the natural one (the user's: the club's game plan). */
  game?: GameStyleId;
  /** R470: the plays the side looks for; absent → the natural ones. */
  plays?: PlaysId;
  kickoff: KickoffPlan;
  /** The opponent's player marked (index in the opponent's `playerNames`); absent → nobody. */
  mark?: number;
}

/** R470: how a side plays the game (CAREER_GAME_PLAN.gameCycle: each beats the next, the last beats the first). */
export type GameStyleId = "balanced" | "pressure" | "counter";
/** R470: the plays a side looks for (CAREER_GAME_PLAN.playsCycle, the same rule). */
export type PlaysId = "demos" | "passing" | "solo";
/** One key of either axis (the ids never overlap). */
export type StyleKey = GameStyleId | PlaysId;

/** R470: one choice on both axes. */
export interface StylePick {
  game: GameStyleId;
  plays: PlaysId;
}

/** R470: what a dossier shows of a side, per axis. */
export interface StyleReads {
  game?: GameStyleId[];
  plays?: PlaysId[];
}

export interface StyleAxis<T extends string> {
  /** An AI side: the one its starters lean to. The user's side: the one the club's game plan sets. */
  natural: T;
  /** 0–1 per style: how well the side plays it (its proficiency). */
  fit: Record<T, number>;
  /** The one played this series (the plan). Absent → `natural`. */
  played?: T;
}

/** R470: a side's identity on the two axes (it replaces the five-style cycle of v2.1). */
export interface TeamStyle {
  game: StyleAxis<GameStyleId>;
  plays: StyleAxis<PlaysId>;
}

/** v2.1 Matchday: per-player traits (MATCHDAY-SPEC §5). */
export type TraitId =
  | "decisive"
  | "streaky"
  | "consistent"
  | "slowStarter"
  | "lan"
  | "leader"
  | "hotHeaded"
  | "iceCold";

export interface GameResult {
  index: number;
  winnerTeamId: string;
  /** Goals, winner first. Flavor only — series logic uses winners. */
  score: [number, number];
  overtime: boolean;
  deciding: boolean;
  /** Message keys resolved to text by the UI layer. */
  notes: string[];
  /** Star of the game (a player nickname from the winning side). */
  starName?: string;
  /** Goals per player for each side (v1.4) — `a`/`b` map to teamA/teamB players,
   *  in roster order. Drives goal-based achievements (hat-trick, etc.). Derived
   *  deterministically from the game WITHOUT consuming the series RNG, so it
   *  never shifts existing seeds. */
  scorers?: { a: number[]; b: number[] };
}

export interface SeriesResult {
  teamAId: string;
  teamBId: string;
  games: GameResult[];
  /** Series score: [teamA wins, teamB wins]. */
  score: [number, number];
  winnerTeamId: string;
  /** Rating difference (teamA - teamB) at sim time. */
  ratingDiff: number;
  upset: boolean;
  /** The winner trailed by `SIMULATION.comebackDeficit` games at some point (v2.0). */
  comeback?: boolean;
}

export interface SwissRound {
  round: number;
  series: SeriesResult[];
  /** Id of the user series in this round, if the user was still alive. */
  userSeriesIndex: number | null;
}

export interface SwissTeamRecord {
  teamId: string;
  wins: number;
  losses: number;
  gameDiff: number;
  status: "active" | "advanced" | "eliminated";
}

export interface SwissState {
  rounds: SwissRound[];
  records: SwissTeamRecord[];
  /** Pre-computed pairings for the next round (UI shows the matchup early). */
  nextPairings: [string, string][] | null;
  finished: boolean;
  /**
   * v2.2 event formats: a GROUP stage instead of the Swiss ("groups4" = four
   * round-robin groups of four; "gsl8" = two double-elimination groups of
   * eight, 2 wins in / 2 losses out). Absent = the Swiss (every Draft state).
   */
  kind?: GroupStageKind;
  /** v2.2 event formats: the drawn groups (team ids, pot order). Set with `kind`. */
  groups?: string[][];
}

/** v2.2 event formats: the group stages a Major / Worlds can open with. */
export type GroupStageKind = "groups4" | "gsl8";

/** v2.2 event formats: the Saturday stage ("none" = the bracket starts at once). */
export type EventStageKind = "swiss" | GroupStageKind | "none";

/**
 * v2.2 event formats: the bracket. "double8" = the classic 8-team double
 * elimination (PlayoffState format "double"); the others are career-only.
 */
export type EventBracketKind =
  | "double8"
  | "single8"
  | "hybrid8"
  | "hybrid12"
  | "single12"
  | "double16"
  // Club era (R268): London's 24-team double elimination (seeds 1-8 enter in
  // round 2), one league matchday (every pair of the round, Bo5) and the
  // Challenger playoffs' 4-team single elimination. Field order = slot order.
  | "double24"
  | "round"
  | "single4";

/** v2.2 event formats: one event's shape, Saturday stage + bracket. */
export interface EventLayout {
  stage: EventStageKind;
  bracket: EventBracketKind;
}

/**
 * Playoff rounds in play order. The double-elimination set (classic mode)
 * plus the straight single-elimination set (quick mode).
 */
export type PlayoffRoundName =
  | "ub_quarterfinal"
  | "lb_round1"
  | "ub_semifinal"
  | "lb_round2"
  | "ub_final"
  | "lb_semifinal"
  | "lb_final"
  | "third_place"
  | "grand_final"
  | "quarterfinal"
  | "semifinal"
  | "final"
  // v2.2 event formats (career brackets only)
  | "upper_round"
  | "lower_round1"
  | "lower_round2"
  | "ko_round1"
  | "ub_round1"
  | "lb_round3"
  | "lb_round4"
  // Club era (double24, round)
  | "ub_round2"
  | "lb_round5"
  | "matchday";

export interface PlayoffRound {
  name: PlayoffRoundName;
  series: SeriesResult[];
}

export interface PlayoffState {
  /** v2.2 event formats add the career-only brackets (their seeds are in SLOT order). */
  format: "double" | "single" | Exclude<EventBracketKind, "double8">;
  /** Seeded team ids, best record first. */
  seeds: string[];
  rounds: PlayoffRound[];
  championTeamId: string | null;
  finished: boolean;
}

export type TournamentStage = "swiss" | "playoffs" | "finished";

export interface TournamentState {
  teams: Record<string, TournamentTeam>;
  swiss: SwissState;
  playoffs: PlayoffState | null;
  stage: TournamentStage;
  userEliminated: boolean;
  /**
   * Career v2.0 (R40): a Swiss-ONLY event (the regional qualifier) — the
   * tournament is "finished" the moment the Swiss stage ends, `playoffs`
   * stays null. Absent on every Draft-mode state (their shape is unchanged).
   */
  swissOnly?: true;
  /**
   * v2.2 event formats: the shape this event was STARTED with (a Major /
   * Worlds under FEATURES.eventFormats). Absent = the classic Swiss → double
   * elimination; a save keeps the shape its event began with.
   */
  layout?: EventLayout;
}

// --- Results ---

export type Placement =
  | "champion"
  | "runner_up"
  | "third"
  | "fourth"
  | "top4"
  | "top6"
  | "top8"
  /** v2.2 event formats: 9th-12th in a 12/16-team bracket (never in the Draft). */
  | "top12"
  | "swiss_exit";

export interface XpLine {
  /** English label — the fallback for a result saved before rc.30 (no `key`). */
  label: string;
  amount: number;
  /** rc.30: what the line counts, for the label in the player's language (RESULTS_UI.xpLines). */
  key?: XpLineKey;
  /** rc.30: the count a line names (Swiss wins, playoff series wins). */
  n?: number;
  /** rc.30: the placement a "placement" line rewards. */
  placement?: Placement;
  /** rc.30: the objective an "objective" line rewards. */
  objective?: DailyObjective;
}

export type XpLineKey =
  | "completeRun"
  | "swissWins"
  | "qualified"
  | "playoffWins"
  | "placement"
  | "objective"
  | "achievements"
  | "specials";

export interface XpSummary {
  lines: XpLine[];
  /** The whole run-line multiplier: difficulty × game mode (e.g. 1.5 for Hard,
   *  0.75 for a Hard Quick Draft). Applied to run lines, not achievement lines. */
  difficultyMultiplier: number;
  /** rc.29: the two factors inside `difficultyMultiplier`, for the results
   *  breakdown. Optional so results saved before rc.29 stay valid. */
  factors?: { difficulty: number; mode: number };
  hiddenOverallBonus: number;
  total: number;
}

/** rc.29: which stage a series was played in, as data — the screens name it in
 *  the active language (`stage` strings are English). */
export type StageRef = { kind: "swiss"; round: number } | { kind: "playoffs"; round: string };

export interface SeriesHighlight {
  opponentName: string;
  score: [number, number];
  /** English stage label ("Swiss Round 2", "Grand Final"); the fallback name. */
  stage: string;
  /** rc.29: the stage as data (absent on results saved before rc.29). */
  stageRef?: StageRef;
}

export interface RunResults {
  placement: Placement;
  swissRecord: { wins: number; losses: number };
  playoffWins: number;
  championName: string | null;
  bestPlayerCardId: string | null;
  biggestWin: SeriesHighlight | null;
  closestSeries: SeriesHighlight | null;
  worstLoss: SeriesHighlight | null;
  /** Total goals conceded across the whole run (0 → "Untouchable"). */
  goalsConceded: number;
  unlockedSpecialIds: string[];
  newAchievementIds: string[];
  /** rc.51: permanent cosmetic facts this run earned (`engine/runMarks`). */
  runMarks?: string[];
  /** This run's user totals for the lifetime counters (v1.4). */
  userGoals: number;
  userGameWins: number;
  xp: XpSummary;
  /**
   * The historical lineup that eliminated the user (lost runs only, v0.7.0).
   * Gated by FEATURES.showEliminatorTeam — null when the user is champion or
   * the feature is off. Optional so older persisted runs stay valid.
   */
  eliminatedBy?: EliminatorTeam | null;
}

/** The lineup that knocked the user out, for the results-screen reveal. */
export interface EliminatorTeam {
  lineupId: string;
  name: string;
  /** Stage label, e.g. "Grand Final" / "Swiss Round 5". */
  stage: string;
  /** rc.29: the stage as data (absent on results saved before rc.29). */
  stageRef?: StageRef;
  /** Final series score, user's wins first. */
  score: [number, number];
  /** The eliminator's team overall (intrinsic — difficulty shift stripped). */
  overall: number;
  /** True when the difficulty inflated this opponent (Legacy / region-lock). */
  buffed: boolean;
  /** Specials the eliminator actually fielded (AI player upgrades). */
  specialIds: string[];
}

/** Daily-challenge metadata attached to a run. */
export interface DailyInfo {
  /** ISO date (UTC), e.g. "2026-06-12" — also drives the shared seed. */
  date: string;
  /** Sequential challenge number since launch (#1, #2, …). */
  n: number;
  /** English label and description — the fallback for a run saved before rc.30 (no `templateId`). */
  label: string;
  description: string;
  /** Optional bonus objective evaluated at results time. */
  objective?: DailyObjective;
  /** rc.30: the template the day rolled — screens read its copy (DAILY_TEXT) in the player's language. */
  templateId?: DailyTemplateId;
  /** Versioned daily field calibration, saved with the published day rules. */
  opponentShift?: number;
  /** rc.30: the Regional Lockdown's region. */
  region?: Region;
}

/** rc.30: the Daily's templates (src/lib/dailyPlan.ts), keys of DAILY_TEXT.templates. */
export type DailyTemplateId =
  | "pureBracket"
  | "regionalLockdown"
  | "oldSchool"
  | "modern"
  | "blackout"
  | "noSafetyNet"
  | "gauntlet"
  | "specialsSurge"
  | "legacyDay"
  | "underdog"
  | "championsOnly"
  | "loadedDraft";

export interface DailyObjective {
  type:
    | "chemistry_good"
    | "chemistry_great"
    | "concede_under"
    | "win_title"
    | "reach_playoffs"
    | "team_overall_under";
  /** Threshold for concede_under (max goals) / team_overall_under (max OVR). */
  value?: number;
  label: string;
  bonusXp: number;
}

// rc9 duel-ui: a duel's draft, as the run keeps it (plain JSON).
export interface RunDuelMatch {
  rules: DuelRules;
  /** Who drafts: the challenger (first) or the friend answering. */
  role: DuelSideKey;
  /** The name this side shows (may be empty). */
  name: string;
  /** The opponent only: the challenge code being answered. */
  challenge?: string;
  /** The duel engine's board index of the current slot (`DuelDraft.boardIndex`). */
  boardIndex: number;
  /** Set when the draft is done and the run is on its way to /duel. */
  done?: string;
  /**
   * v2.3 friends league: this draft is a seat's team in a league room. The
   * finished team goes to the room's record and the player back to the room
   * (`back`, its /league path) instead of /duel.
   */
  league?: { room: string; back: string };
}

/** The whole state of one run. Persisted so a refresh resumes the game. */
export interface RunState {
  runId: string;
  mode: RunMode;
  /** Region-locked run (v1.2.0): e.g. "SAM". Undefined = worldwide (default). */
  regionLock?: Region;
  seed: number;
  /** Mutable RNG cursor — persisted so reloads stay deterministic. */
  rngState: number;
  difficulty: Difficulty;
  /** Effective visibility (already accounts for Hard/Legacy lock). */
  showOverall: boolean;
  phase: RunPhase;
  startedAt: string;
  /** Profile XP the instant this run was created — the rank-up baseline (v1.4.4).
   *  Lets the results screen fire the rank-up ceremony for the run's WHOLE XP gain,
   *  including mid-run achievement XP that was already applied live (which otherwise
   *  poisons an `xpNow − results.xp.total` estimate). Optional: runs persisted before
   *  v1.4.4 fall back to the estimate. */
  xpAtStart?: number;
  daily?: DailyInfo;
  /** Set on `mode: "challenge"` runs (v1.4) — the puzzle being attempted. */
  challengeId?: string;
  /**
   * rc9 duel-ui: the v2.1 friend duel's field (a link setup and runs to beat).
   * That duel is gone (DESIGN-DECISIONS #294); a stored run that still carries
   * it is dropped when /play opens. Never written any more.
   * @deprecated
   */
  duel?: unknown;
  /**
   * rc9 duel-ui (DESIGN-DECISIONS #294-#295): the team-against-team duel this
   * draft belongs to. Set only on a duel's draft; the run never reaches a
   * tournament (the match plays on /duel). An exhibition: it grants nothing.
   */
  duelMatch?: RunDuelMatch;
  draft: DraftState;
  /**
   * COL-02a (rc.33): the special cards of the current offer the player did not
   * own when it was drawn — decided before anything is collected and kept with
   * the offer (`round` = the offer's `draft.round`), so the NEW tag never
   * re-checks the inventory after a grant. Missing on runs saved before rc.33.
   */
  offerNew?: { round: number; ids: string[] };
  tournament: TournamentState | null;
  /** The challenge match (single Bo7 vs a fixed boss) — challenge mode only. */
  challenge: ChallengeRunState | null;
  results: RunResults | null;
}

// ---------------------------------------------------------------------------
// Challenges (v1.4) — rank-unlocked authored puzzles: a constrained draft then
// a single Bo7 against a fixed historical lineup. Data shape lives in
// src/data/schemas.ts (Challenge); these are the runtime/engine types.
// ---------------------------------------------------------------------------

/** A hand-authored challenge (data shape; validated by challengeSchema). */
export interface Challenge {
  id: string;
  title: string;
  brief: string;
  rankRequired: string;
  prereq?: string;
  /** Rank + prerequisite still apply; any one of these milestones opens it. */
  unlock?: { anyOf: ChallengeUnlockCondition[] };
  opponentLineupId: string;
  fixedPlayerCardId?: string;
  tier: "common" | "rare" | "epic" | "legend";
  seed: number;
  /** `opponentShift` (v1.4) is a per-challenge boss balance knob: a flat rating
   *  delta added to the boss ON TOP of the difficulty shift (negative = handicap).
   *  It's how a famous superteam stays the headline opponent yet is BEATABLE by a
   *  good draft from a constrained pool — tuned so realistic play wins ~50%
   *  (legend ~30%). Defaults to 0. */
  sim: { difficulty: Difficulty; bestOf: number; opponentShift?: number };
  constraint?: ChallengeConstraint;
  reward: { xp: number; badge?: string; specialId?: string };
  /**
   * v2.0. `kind` defaults to "boss" (one series vs `opponentLineupId`). A
   * "gauntlet" plays `gauntlet.lineupIds` in order (each a Bo`gauntlet.bestOf`,
   * with the same `opponentShift`) and THEN the boss (Bo`sim.bestOf`); one lost
   * series ends the run. `stars` are the two extra objectives (star 1 is always
   * the main clear); each pays star XP the first time it is earned.
   */
  kind?: "boss" | "gauntlet" | "draft";
  /** Draft Lab: clear by meeting this roster objective, without a match. */
  objective?: ChallengeStar;
  /** Authored offers; rerolls remain disabled when a script is present. */
  draftScript?: DraftScriptStep[];
  gauntlet?: { lineupIds: string[]; bestOf: number };
  stars?: [ChallengeStar, ChallengeStar];
}

export type ChallengeUnlockCondition =
  | { kind: "clears"; count: number }
  | { kind: "stars"; count: number }
  | { kind: "perfects"; count: number }
  | { kind: "quiz"; count: number }
  | { kind: "career"; mark: "car-first-regional" | "car-first-major" | "car-first-worlds" | "car-major-qualified" };

/** An extra objective on a challenge (stars 2 and 3), evaluated on a CLEAR. */
export type ChallengeStar =
  | { kind: "noSpecials" }
  | { kind: "sweep"; maxLosses: number }
  | { kind: "maxOverall"; max: number }
  | { kind: "chemistry"; tier: "Good" | "Great" | "Perfect" }
  | { kind: "underdog" }
  | { kind: "maxRerolls"; max: number }
  | { kind: "goals"; min: number }
  | { kind: "concede"; max: number }
  | { kind: "noLosses" }
  /** rc.20: every drafted player from ONE region / ONE RLCS season. */
  | { kind: "sameRegion" }
  | { kind: "sameSeason" }
  | { kind: "minOverall"; min: number }
  | { kind: "differentCountries"; min: number }
  | { kind: "sameOrg" };

/** The optional "twist" on a challenge draft. All fields are optional. */
export interface ChallengeConstraint {
  /** Each drafted player must be <= this overall (the Underdog twist). */
  maxPlayerOverall?: number;
  /** Draft pool restricted to one region's lineups (Region Pride). */
  region?: Region;
  /** ...or to a single season/era (Era Lock). */
  seasonId?: string;
  /** Latest edition available when this fixed-seed puzzle was calibrated. */
  maxSeasonId?: string;
  /** ...or every drafted player must be this nationality (One Nation). */
  country?: string;
  /** Base cards only — no specials roll in the draft (Purist). */
  noSpecials?: boolean;
}

/** Live state of a challenge match (the single Bo7 vs the fixed boss). */
export interface ChallengeRunState {
  /** Draft Lab and early gauntlet losses have no boss series. */
  evaluated?: boolean;
  user: TournamentTeam;
  opponent: TournamentTeam;
  /** Null until the player presses play; then the simulated series (the BOSS
   *  series for a gauntlet — its stages live in `stages`). */
  series: SeriesResult | null;
  /** True once `series.winnerTeamId === user.id` — the puzzle is solved. */
  cleared: boolean;
  /** The player's XP the instant before the clear reward was applied — lets the
   *  cleared screen fire the rank-up celebration if the reward crossed a rank (v1.4). */
  xpBefore?: number;
  /** Gauntlet (v2.0): the opponents before the boss and the series played so far
   *  (in order). `failedAt` = index of the lost stage, if the run ended early. */
  stages?: { opponents: TournamentTeam[]; results: SeriesResult[]; failedAt: number | null };
  /** Stars earned by THIS attempt (bit 0 = clear, 1 = star 2, 2 = star 3) and the
   *  ones that were new for the profile, once the attempt is over (v2.0). */
  starsEarned?: number;
  starsNew?: number;
  /** Rerolls used in the draft (for the "maxRerolls" star). */
  rerollsUsed?: number;
}

// ---------------------------------------------------------------------------
// 3. Profile / persistence
// ---------------------------------------------------------------------------

export interface RunHistoryEntry {
  runId: string;
  date: string;
  difficulty: Difficulty;
  /** Game mode (v1.4) — for leaderboard attribution + run-history detail. */
  mode: RunMode;
  /** Region lock, or null for worldwide (v1.4) — splits the overall records. */
  region: Region | null;
  hiddenOverall: boolean;
  placement: Placement;
  teamOverall: number;
  swissRecord: { wins: number; losses: number };
  rosterNames: string[];
  xpGained: number;
  /** Optional rich recap (v1.4) so the profile can replay "how that run went":
   *  the drafted roster on a field + key outcome facts. Older entries lack it and
   *  degrade to the flat row summary. Kept compact (refs, not resolved cards). */
  recap?: RunRecap;
}

export interface RunRecap {
  roster: Roster;
  chemistryTier: string;
  chemistryPercent: number;
  championName: string | null;
  goalsConceded: number;
}
