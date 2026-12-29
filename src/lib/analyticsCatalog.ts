/**
 * The 2.0 analytics catalogue (docs/ANALYTICS-EVENTS-2.0.md) — the ONE list of
 * events the game may send, as data: every event's properties with their type,
 * whether the property is required, the event's game mode and its budget
 * priority. The TypeScript payload types (`GameEvents`) are derived from it, and
 * `catalogProblems` checks a payload against it at runtime (tests fail on an
 * event outside the catalogue, a missing required property, a wrong type or a
 * property the catalogue does not list).
 *
 * PostHog bills per EVENT, not per property: prefer few events with many
 * properties. Nothing per pick, per reroll, per day advanced.
 *
 * Property kinds: "string" | "number" | "boolean" are REQUIRED and non-null;
 * the same with a trailing "?" may be absent or null. Scalars only, no PII and
 * no free text (ids, enums, counts).
 */

export type PropKind = "string" | "number" | "boolean" | "string?" | "number?" | "boolean?";

/**
 * Budget priority (`analyticsBudget.ts`).
 *  - "essential" (v2.1.0-dev.4): never sampled or capped AND outside the
 *    circuit breaker — the career's spine (one per tournament, split, season,
 *    milestone, end), refused actions, soft-lock signs, accounts and health.
 *    They have their own, much higher daily ceiling against a loop. At the top
 *    budget levels the per-tournament event is sampled by CAREER (whole careers
 *    in or out, `CAREER_SAMPLED_EVENTS`), never by event.
 *  - "critical": never sampled or capped (funnels, sessions, rare decisions),
 *    but stopped by the breaker like everything that is not essential.
 *  - "standard": the volume, thinned first when the daily player count passes a
 *    budget level.
 */
export type EventPriority = "essential" | "critical" | "standard";

/** "shared" = both modes; the payload's own `gameMode` decides. "app" = neither (sessions, accounts, health). */
export type EventMode = "draft" | "career" | "app" | "shared";

export interface EventSpec {
  mode: EventMode;
  priority: EventPriority;
  props: Readonly<Record<string, PropKind>>;
}

function spec<const P extends Record<string, PropKind>>(mode: EventMode, priority: EventPriority, props: P) {
  return { mode, priority, props };
}

/** Career tabs counted between two career events (`tab_<key>` on `career_event_completed`). */
export const CAREER_TABS = [
  "hq",
  "club",
  "squad",
  "market",
  "training",
  "finances",
  "calendar",
  "standings",
  "news",
  "season",
] as const;

/** Steps of the entry funnel, each sent once per device, ever (`onboarding_step.step`). */
export const ONBOARDING_STEPS = [
  "draft_started",
  "draft_confirmed",
  "run_completed",
  "challenge_played",
  "quiz_played",
  "career_created",
  // v2.1.3: the stretch between creating a career and its first event (the drop-off of 30/11):
  // the first time the clock moves, and the first event lobby. Sent only before the first event.
  "career_first_advance",
  "career_first_lobby",
  // The first series played in that event: tells "never started it" from "left in the middle".
  "career_first_series",
  "career_first_event",
  // Player Career (/player): sent when the career gets there, never for a career that was already past it.
  "player_created",
  "player_first_game",
  "player_first_training",
  "player_first_ranked",
  "player_first_week",
  "player_first_event",
  "player_first_team",
] as const;
export type OnboardingStep = (typeof ONBOARDING_STEPS)[number];

const CAREER_ID = { careerId: "string", actionId: "string" } as const;

/**
 * The career events that the top budget levels sample by career (a level's
 * `careerRate`): the per-tournament line and the frequent decisions. The split,
 * season, milestone and end events are never sampled, so every career keeps
 * its season line however many players there are.
 */
export const CAREER_SAMPLED_EVENTS: readonly string[] = ["career_event_completed", "career_transfer", "career_staff"];

export const EVENT_CATALOG = {
  // -------------------------------------------------------------------------
  // Draft, challenges, quiz, collection (`gameMode: "draft"`)
  // -------------------------------------------------------------------------

  /** A run reached its results screen — ONE event carries the whole run. */
  run_completed: spec("draft", "standard", {
    runId: "string",
    mode: "string",
    difficulty: "string",
    /** Region lock, "worldwide", "daily", or a challenge's constraint region. */
    region: "string",
    placement: "string",
    won: "boolean",
    hiddenOverall: "boolean",
    teamOverall: "number",
    swissWins: "number",
    swissLosses: "number",
    playoffWins: "number",
    gameWins: "number",
    goalsFor: "number",
    goalsAgainst: "number",
    /** The stage that ended the run (null for the champion or when the reveal is off). */
    eliminatedStage: "string?",
    xpGained: "number",
    chemistryTier: "string",
    chemistryPercent: "number",
    /** Wall clock from run creation (a resumed run counts its pause too). */
    durationSec: "number?",
    /** The daily's template id, null outside dailies. */
    dailyTemplate: "string?",
    /**
     * v2.2.5 (anti-quit): the player left, reset or started another run after the
     * tournament began, so its remaining rounds were played out automatically.
     */
    settled: "boolean?",
    /** Restarts before this run in the same sitting (the old run_abandoned "restart"). */
    resets: "number",
    rerollsLeft: "number",
    /** The drafted cards in slot order, `slot:refId` joined by "|". */
    picks: "string",
    /** The special cards fielded, ids joined by "|" ("" = none). */
    specials: "string",
    specialsCount: "number",
    /** Fielded specials not owned before this run. */
    specialsNew: "number",
    achievementsNew: "number",
    /** Season Rating: the signed delta of this run and the rating after it. */
    ratingDelta: "number",
    ratingAfter: "number",
    rankId: "string",
    rankUp: "boolean",
    // rc9 LEGACY: the player's series (engine/runSeriesFacts.ts). "Shown" = the
    // overall the screens print; "strength" = what the rival actually played at.
    seriesWon: "number",
    seriesLost: "number",
    /** Average shown overall of every rival met. */
    oppOverallAvg: "number",
    /** Series lost to a rival shown at least 5 / 8 / 10 below the player. */
    lostToLowerBy5: "number",
    lostToLowerBy8: "number",
    lostToLowerBy10: "number",
    /** Largest shown gap among the lost series (null = none lost). */
    worstLossGap: "number?",
    /** The series that ended the run (all null for the champion). */
    endOppOverall: "number?",
    endOppStrength: "number?",
    endGap: "number?",
    endScore: "string?",
    endRound: "string?",
  }),
  /** A run was left for good before its results screen (a restart is a counter, not an event). */
  run_abandoned: spec("draft", "standard", {
    runId: "string",
    mode: "string",
    difficulty: "string",
    region: "string",
    hiddenOverall: "boolean",
    phase: "string",
    reason: "string",
    resets: "number",
    picksMade: "number",
    durationSec: "number?",
  }),
  /** A challenge attempt was evaluated (its Bo7, gauntlet or Draft Lab objective). */
  challenge_played: spec("draft", "standard", {
    challengeId: "string",
    difficulty: "string",
    kind: "string",
    cleared: "boolean",
    /** Stars earned by this attempt (0–3) and how many of them were new. */
    stars: "number",
    starsNew: "number",
    firstClear: "boolean",
    resets: "number",
    rerollsUsed: "number",
    teamOverall: "number",
    chemistryPercent: "number",
    picks: "string",
    specials: "string",
    xpGained: "number",
  }),
  /**
   * v2.1: a finished Daily's "best draft of the day" panel (engine/dailyOptimal).
   * `action` = shown (the analysis finished on the results screen, once per
   * Daily) | shared (the result line was shared or copied). `gap` = rating
   * points to the best draft; `percentile` is against SIMULATED reference
   * drafts (`percentileSource` = simulated until a real board exists);
   * `computeMs` = how long the analysis took on the device.
   */
  daily_insight: spec("draft", "standard", {
    action: "string",
    dailyNumber: "number",
    dailyTemplate: "string",
    percentile: "number",
    percentileSource: "string",
    gap: "number",
    matched: "boolean",
    teamOverall: "number",
    bestOverall: "number",
    computeMs: "number?",
  }),
  /**
   * rc9 duel-ui (`store/duelStore.ts`, DESIGN-DECISIONS #297): the
   * team-against-team duel, one event name for the whole loop. `action` =
   * created (the challenger finished the draft), answered (the friend finished
   * theirs), finished (a series was watched to its end; `viewer`, `winner`,
   * `games`), rematch (New match was pressed; `viewer` = who asked) or invalid
   * (a link that does not open; `reason`). The rules ride along: `mode`,
   * `region`, `rerolls`, `showOverall`. Never the seed, the names or the link.
   * Replaces the v2.1 `friend_duel`.
   */
  duel_played: spec("draft", "standard", {
    action: "string",
    mode: "string?",
    region: "string?",
    rerolls: "number?",
    showOverall: "boolean?",
    rerollsUsed: "number?",
    games: "number?",
    winner: "string?",
    viewer: "string?",
    reason: "string?",
    /** The link was made on another BALANCE_VERSION (the boards or the result may differ). */
    staleVersion: "boolean?",
  }),
  /**
   * v2.3 friends league (`store/leagueStore.ts`, docs/FRIENDS-LEAGUE.md): one
   * event for the loop. `action` = created (an organizer opened a room),
   * joined (a friend opened an invite), drafted (a seat's team is in), started
   * (the reveal), finished (the champion was shown) or invalid (a link that does
   * not open; `reason`). `role` = host | guest; `teams`, `bots` and the
   * format ride along. Never the seed, the room, the names or the link.
   */
  league_played: spec("draft", "standard", {
    action: "string",
    role: "string?",
    mode: "string?",
    region: "string?",
    rerolls: "number?",
    showOverall: "boolean?",
    teams: "number?",
    bots: "number?",
    live: "boolean?",
    format: "string?",
    reason: "string?",
  }),
  /**
   * Share kit (v2.2, `components/share/ShareSheet`): something left the game
   * through a share sheet. `surface` = run | daily | duel | career | invite;
   * `channel` = native | whatsapp | x | reddit | telegram | copyImage |
   * copyText | download; `format` = post | story (absent for a link-only
   * share). One event per action the player took, never per sheet opened. The
   * visit it brings back carries utm_medium=share and utm_campaign=<surface>.
   */
  content_shared: spec("shared", "critical", {
    surface: "string",
    channel: "string",
    format: "string?",
    gameMode: "string",
  }),
  /**
   * rc9 SHARE (`lib/share/sharePrompts.ts`): a share prompt. `kind` = invite
   * (once per device) or image (after a title, sparse); `action` = shown /
   * accepted / dismissed / optedOut. A handful per device, so critical.
   */
  share_prompt: spec("shared", "critical", {
    kind: "string",
    action: "string",
    gameMode: "string",
  }),
  /**
   * Share kit (v2.2, `lib/referral.ts`): a browser that arrived through a
   * share link with a player's code played for the first time and its claim
   * settled. `result` = counted | refused (own code, daily cap, already
   * counted, unknown code); `via` = draft | career (= `gameMode`). Never the
   * code or the device id.
   */
  referral_claimed: spec("shared", "critical", {
    result: "string",
    via: "string",
    gameMode: "string",
  }),
  /** The daily quiz ended (solved or out of guesses). Clues shown = attempts − 1. */
  quiz_played: spec("draft", "standard", {
    solved: "boolean",
    attempts: "number",
    maxAttempts: "number",
    score: "number",
    xp: "number",
    streak: "number",
  }),
  /** A special card entered the collection — once per card, ever. */
  special_discovered: spec("draft", "standard", {
    specialId: "string",
    rarity: "string",
    national: "boolean",
    /** The run mode it was found in (classic / quick / daily / challenge). */
    mode: "string",
  }),
  /** Albums: a national team was first seen, or its album was completed. */
  collection_milestone: spec("draft", "critical", {
    kind: "string",
    id: "string",
    albumsCompleted: "number?",
  }),

  // -------------------------------------------------------------------------
  // Progression (`gameMode: "draft"`: the profile is the Draft's)
  // -------------------------------------------------------------------------

  mission_completed: spec("draft", "standard", {
    id: "string",
    period: "string",
    tier: "string?",
    xp: "number",
    /** True for the "all missions of the period" bonus (id = `all:<period>`). */
    bonus: "boolean",
  }),
  achievement_unlocked: spec("draft", "standard", {
    id: "string",
  }),
  rank_up: spec("draft", "critical", {
    rankId: "string",
    rankIndex: "number",
    xp: "number",
  }),
  /** Something new became available: a cosmetic, a mode. `count` > 1 = a batch (id "batch"). */
  unlock_granted: spec("draft", "standard", {
    kind: "string",
    id: "string",
    count: "number",
  }),

  // -------------------------------------------------------------------------
  // Entry funnel (`gameMode: "app"`)
  // -------------------------------------------------------------------------

  /** A session began: the first activity of a page load, or after 30 idle minutes. Carries the player's snapshot. */
  session_started: spec("app", "critical", {
    /** Sessions and distinct active days on this device since the 2.0 analytics (1-based). */
    sessionNumber: "number",
    dayNumber: "number",
    daysSinceFirst: "number",
    daysSinceLast: "number?",
    /** The profile already had progress when this device was first counted (a pre-2.0 player). */
    existingPlayer: "boolean?",
    entryPath: "string",
    signedIn: "boolean?",
    loginStreak: "number?",
    xp: "number?",
    rankId: "string?",
    /** v2.2.1: the session runs from the home screen (the installed app). */
    installed: "boolean?",
    rating: "number?",
    runsCompleted: "number?",
    specialsOwned: "number?",
    achievements: "number?",
    challengesCleared: "number?",
    quizPlayed: "number?",
    careerMarks: "number?",
    /** Equipped cosmetics (ids; "" = none chosen). */
    equippedTitle: "string?",
    equippedBanner: "string?",
    equippedBadge: "string?",
    /** A run was waiting to be resumed (its phase). */
    openRunPhase: "string?",
    /** v2.1.0-dev.4: the last career screen this device saw before this session (tab key or sub-route). */
    lastCareerTab: "string?",
  }),
  /** A first, once per device ever (`ONBOARDING_STEPS`). */
  onboarding_step: spec("app", "critical", {
    step: "string",
    sessionNumber: "number",
    dayNumber: "number",
    secondsSinceFirstSeen: "number",
  }),

  // -------------------------------------------------------------------------
  // Road to Worlds (`gameMode: "career"`). `careerId` is the random id stored
  // in the save; `actionId` = careerId:seasonIndex:day:kind:ref.
  // -------------------------------------------------------------------------

  career_created: spec("career", "essential", {
    ...CAREER_ID,
    region: "string",
    difficulty: "string",
    rosterKey: "string",
    startOverall: "number",
    startBalance: "number",
    slot: "number?",
    /** 2.1: how the career started: "founded" (a new org), "takeover" (a real org), "pro". */
    start: "string?",
    /** 2.1: the real org taken over (dataset ref, never a name); null for a founded club. */
    orgRef: "string?",
    /** 2.1: the season the career starts in (the takeover's season picker; 0 = the first). */
    startSeason: "number?",
    /** 2.1: who the manager answers to ("board" / "owners") and the club's stature. */
    boardKind: "string?",
    stature: "string?",
    managementStyle: "string?",
  }),
  /**
   * 2.1: a device advanced a career on this UTC day. At most ONE per device per
   * day: the career's daily-active line (the per-tournament event can be
   * sampled at the top budget levels; this one never is).
   */
  career_played: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    week: "number",
    difficulty: "string",
    region: "string",
    start: "string",
  }),
  /**
   * ONE per tournament the user played. A regional weekend is one event: the
   * Saturday qualifier is reported with the Sunday regional (`qualifierPlacement`),
   * or alone (tier "qualifier") when the team did not qualify.
   */
  career_event_completed: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    week: "number",
    tier: "string",
    /** The event's region; "international" for Majors and Worlds. */
    eventRegion: "string",
    /** Club era (B1.8): the club event's funnel name (kopen_swiss, league_matchday, london, finale…); absent in a classic season. */
    clubEvent: "string?",
    placement: "string",
    qualified: "boolean?",
    qualifierPlacement: "string?",
    watched: "boolean",
    /** Regional weeks: seeded into the direct 8. */
    seedingDirect: "boolean?",
    /** The Sunday coach briefing (keep / recover / prepare), when one was given. */
    briefing: "string?",
    squadOverall: "number",
    balance: "number",
    // Visits to each career tab on this device since the previous career event.
    tab_hq: "number?",
    tab_club: "number?",
    tab_squad: "number?",
    tab_market: "number?",
    tab_training: "number?",
    tab_finances: "number?",
    tab_calendar: "number?",
    tab_standings: "number?",
    tab_news: "number?",
    tab_season: "number?",
    // Day advances since the previous career event: how many, the slowest, how many were slow.
    advanceCount: "number?",
    advanceMaxMs: "number?",
    advanceSlowCount: "number?",
    // v2.1.0-dev.4 (Etapa 1, M7): the user's series in this tournament (a regional
    // weekend includes Saturday's qualifier). An upset is a series won as the
    // underdog / lost as the favourite by ANALYTICS_UPSET_GAP+ average player
    // overall. Null when the tournament state was not seen (an older save).
    seriesWon: "number?",
    seriesLost: "number?",
    upsetWins: "number?",
    upsetLosses: "number?",
    /** Mean average-player-overall of the opponents the user met, one decimal. */
    oppOverallAvg: "number?",
    /** Reserved for Matchday fatia 3: series watched live, decisions taken. Null until then. */
    liveSeries: "number?",
    decisions: "number?",
  }),
  /** The Monday that closes a split (weeks 11 / 21 / 31). Money is for the split. */
  career_split_summary: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    split: "number",
    balance: "number",
    /** The wage bill per split at the boundary (squad + coach). */
    payrollPerSplit: "number",
    incomePrize: "number",
    incomeSponsor: "number",
    incomeFanbase: "number",
    incomeTransfers: "number",
    /** v2.3.17: the board's money (season grant, bonus); the owners' share goes out, in `spendOther`. */
    incomeBoard: "number",
    /** v2.3.17: every other inflow. Borrowed money (loans) is never income. */
    incomeOther: "number",
    spendWages: "number",
    spendTransfers: "number",
    spendOther: "number",
    debtBacker: "number",
    debtBank: "number",
    /** The user's place on the split's Major table (null = no row). */
    splitRank: "number?",
    /** False when the ledger ring buffer had already dropped lines of this split. */
    ledgerComplete: "boolean",
    squadOverall: "number",
    squadSize: "number",
    coachOverall: "number?",
    sponsorTier: "number?",
    trainingMode: "string?",
    staffCount: "number",
    rep: "number",
  }),
  /** The season review was written (Worlds resolved) — the season in one event. */
  career_season_completed: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    region: "string",
    difficulty: "string",
    regionRank: "number",
    seasonPoints: "number",
    majorsQualified: "number",
    worldsPlacement: "string?",
    grade: "string",
    earnings: "number",
    balance: "number",
    rep: "number",
    titlesSeason: "number",
    titlesTotal: "number",
    titlesWorlds: "number",
    squadOverall: "number",
    squadSize: "number",
    squadAvgAge: "number",
    payrollPerSplit: "number",
    coachOverall: "number?",
    sponsorTier: "number?",
    sponsorProfile: "string?",
    trainingMode: "string?",
    staffCount: "number",
    debtBacker: "number",
    debtBank: "number",
    /** v2.1.0-dev.4 (Mundo vivo): real dataset orgs in the final top 8 of the user's region (local sides, entrants and the user excluded). */
    realOrgsTop8: "number?",
    /** The season's Major format (`stage/bracket`, 2.1 event formats); null = the classic shape. */
    formatId: "string?",
    /** 2.1: how the career started (see `career_created.start`). */
    start: "string?",
    /** 2.1 board: the confidence at the review (0-100); whether the board dismissed the manager this season. */
    boardConfidence: "number?",
    dismissed: "boolean?",
    /** 2.1 locker room: promises kept / broken so far in the career. */
    promisesKept: "number?",
    promisesBroken: "number?",
    /** 2.1 media days: trips kept in the save. Fan feed: the manager's posts kept in the save. */
    mediaTrips: "number?",
    fanPosts: "number?",
  }),
  career_transfer: spec("career", "critical", {
    ...CAREER_ID,
    seasonIndex: "number",
    /** sign / sell / release / renew / trade (v2.1.0-dev.4: a player-for-player trade, both legs). */
    kind: "string",
    /** kind "trade": "out" = the user's player who left, "in" = the one who arrived. */
    tradeSide: "string?",
    overall: "number",
    age: "number",
    /** Midpoint of the band the screens show (never the hidden potential). */
    potentialBandMid: "number",
    /** Sign: the transfer fee · sell: the bid · release: the severance · renew: 0. */
    fee: "number",
    salaryPerSplit: "number",
    role: "string",
    /** The player had a contract-expiry warning this season. */
    warned: "boolean",
  }),
  /** coach_hired / coach_fired / coach_renewed / sponsor_signed / staff_on / staff_off. */
  career_staff: spec("career", "critical", {
    ...CAREER_ID,
    seasonIndex: "number",
    kind: "string",
    overall: "number?",
    salaryPerSplit: "number?",
    tier: "number?",
    basePerSplit: "number?",
    objectiveKind: "string?",
    profile: "string?",
    /** assistant / analyst / physio / brand / psychologist. */
    staffId: "string?",
  }),
  /** first_title / first_major / first_worlds / worlds_title / backer / bank_loan. */
  career_milestone: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    kind: "string",
    /** Debt outstanding after a rescue or a bank loan. */
    amount: "number?",
  }),
  /** The career closed: worlds_won / timeline_complete / insolvency / retired. */
  career_ended: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    reason: "string",
    legacyGrade: "string?",
    titles: "number",
    titlesWorlds: "number",
    balance: "number",
    rep: "number",
  }),
  /**
   * v2.1.0-dev.4 (soft lock): the career refused an action the player asked for
   * (`reason` = the store's error key: blocked / actionFailed / funds / …;
   * `screen` = the career screen it came from). Once per session and reason.
   */
  career_action_refused: spec("career", "essential", {
    ...CAREER_ID,
    reason: "string",
    screen: "string",
  }),

  // -------------------------------------------------------------------------
  // Player Career (/player; `store/playerAnalytics.ts`). Creation is
  // `career_created` with `start: "player"`. `careerId` is a hash of the save's
  // random seed: the same in every event of a career, and nothing else.
  // -------------------------------------------------------------------------

  /**
   * A device opened its player career on this UTC day: at most ONE per device per day. What he did by himself
   * since the last visit rides along (`awayHours` null: no report of the time away).
   */
  player_played: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    week: "number",
    chapter: "number",
    difficulty: "string",
    region: "string",
    phase: "string",
    overall: "number",
    /** The highest rank he has stood at in any queue (a `PC_RANKS` id, "ssl" at the top). */
    peakRank: "string",
    /** Whole days since the career was created. */
    careerDays: "number",
    idleOn: "boolean",
    idleMix: "string",
    awayHours: "number?",
    awayGames: "number?",
    awayTrainMin: "number?",
  }),
  /**
   * What he did in a visit, as totals: sent when the tab is hidden, at most once every 5 minutes, and only when he
   * did something. What a hidden tab did not send goes with the next one. Standard: thinned past the daily cap.
   */
  player_visit: spec("career", "standard", {
    ...CAREER_ID,
    seasonIndex: "number",
    week: "number",
    chapter: "number",
    difficulty: "string",
    region: "string",
    overall: "number",
    balance: "number",
    /** trio / indie / org, or "none". */
    teamKind: "string",
    /** Where he left: the save's phase and the area of the menu. */
    phase: "string",
    area: "string",
    /** Seconds between one action and the next, gaps counted up to 5 minutes. */
    activeSec: "number",
    actions: "number",
    weeks: "number",
    /** "On to the next event" presses and the weeks they passed; steps left to the routine. */
    skips: "number",
    skipWeeks: "number",
    routines: "number",
    /** Trainings played by hand and by the button; left before the end; runs that broke. */
    trainHand: "number",
    trainAuto: "number",
    drillQuits: "number",
    drillFails: "number",
    /** Each training game touched, `id:ended:meanScore:left:broke` joined by "|" (score 0 to 100). */
    drills: "string",
    rankedNights: "number",
    ranked1v1: "number",
    ranked2v2: "number",
    ranked3v3: "number",
    scrims: "number",
    /** Tournaments finished, and the games he played one by one or left to the simulation. */
    events: "number",
    gamesPlayed: "number",
    gamesSimmed: "number",
    /** Games on the match stage: seen to the end, or cut with "skip". */
    gamesWatched: "number",
    gamesSkipped: "number",
    /** By himself with the page open. */
    aloneGames: "number",
    aloneTrains: "number",
    offersIn: "number",
    dealsSigned: "number",
    /** People hired (they are paid by the week). */
    hired: "number",
    spentSetup: "number",
    spentHome: "number",
    spentCar: "number",
    spentTravel: "number",
    spentBusiness: "number",
  }),
  /** His team changed, or he answered an offer: joined / renewed / left / declined / counterWon / counterLost. */
  player_team: spec("career", "critical", {
    ...CAREER_ID,
    seasonIndex: "number",
    week: "number",
    chapter: "number",
    kind: "string",
    teamKind: "string",
    role: "string?",
    wage: "number?",
    /** Why the offer came (level / form / youth / results / need / renewal / lineup / tryout). */
    why: "string?",
    /** Offers on the table when he answered. */
    offers: "number?",
    overall: "number",
  }),
  /** chapter (`value` = its number) / title (`eventKind` regional, major or worlds) / manager / managerPassed. */
  player_milestone: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    week: "number",
    kind: "string",
    value: "number?",
    eventKind: "string?",
    difficulty: "string",
    region: "string",
    overall: "number",
    careerDays: "number",
  }),
  /** The season review was written: the season in one event. */
  player_season_completed: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    age: "number",
    region: "string",
    difficulty: "string",
    chapter: "number",
    overall: "number",
    overallDelta: "number",
    queue: "string",
    mmr: "number",
    seriesWon: "number",
    seriesLost: "number",
    games: "number",
    rating: "number",
    mvps: "number",
    awards: "number",
    titlesSeason: "number",
    titlesTotal: "number",
    titlesWorlds: "number",
    bestKind: "string?",
    bestPlace: "number?",
    teamKind: "string",
    role: "string?",
    wage: "number?",
    balance: "number",
    earned: "number",
    fans: "number",
    rep: "number",
    /** Levels of the setup (home and training centre apart), and what he owns. */
    setupLevels: "number",
    homeLevel: "number",
    centerLevel: "number",
    luxuries: "number",
    carItems: "number",
    staffCount: "number",
    businesses: "number",
    /** The ambition he picked for the season and whether he met it (none before nineteen); his place in the Golden Boost vote. */
    ambition: "string?",
    ambitionMet: "boolean?",
    goldenPlace: "number?",
    careerDays: "number",
  }),
  /** The career closed: retired, or deleted before that (`reason`). */
  player_ended: spec("career", "essential", {
    ...CAREER_ID,
    seasonIndex: "number",
    week: "number",
    reason: "string",
    age: "number",
    chapter: "number",
    overall: "number",
    seasons: "number",
    titles: "number",
    titlesWorlds: "number",
    legacyTier: "number",
    balance: "number",
    difficulty: "string",
    region: "string",
    careerDays: "number",
  }),

  // -------------------------------------------------------------------------
  // Player research (2.0.31; `gameMode` = where the card opened)
  // -------------------------------------------------------------------------

  /**
   * The research-form invitation (`lib/researchInvite.ts`): `action` shown /
   * opened (the link clicked) / dismissed. At most a few per device per
   * campaign, so critical (never sampled). `surface` = draft | career.
   */
  research_invite: spec("shared", "critical", {
    gameMode: "string",
    action: "string",
    surface: "string",
    campaign: "string",
    activeDays: "number",
    runsCompleted: "number",
    careerSeasons: "number",
  }),

  // -------------------------------------------------------------------------
  // Accounts and sync (`gameMode: "app"`)
  // -------------------------------------------------------------------------

  account_signed_in: spec("app", "essential", {
    hadLocalProgress: "boolean",
  }),
  /** A cloud sync aborted (stage: read / push). Once per session, stage and
   *  reason. v2.0.25: `reason` names the failure (lib/syncErrors) and `code` is
   *  the short database / PostgREST code when there is one. */
  account_sync_failed: spec("app", "essential", {
    actionId: "string",
    stage: "string",
    reason: "string",
    code: "string?",
  }),

  /** v2.0.26: a career cloud step failed (stage: list / read / push / delete /
   *  load). Once per session, stage and reason. */
  career_cloud_failed: spec("app", "essential", {
    actionId: "string",
    stage: "string",
    reason: "string",
    code: "string?",
  }),
  /** v2.3.17: a career copy reached the account after a failure this session (once per session). `afterSec` = since
   *  the first failure. Failed sessions without it are the ones that may matter. */
  career_cloud_recovered: spec("app", "essential", {
    actionId: "string",
    reason: "string",
    afterSec: "number",
  }),
  /** v2.0.26: the player answered the notice about two copies of a career
   *  (kind: diverged / different-career / cloud-deleted; choice: local / cloud). */
  career_cloud_conflict: spec("app", "essential", {
    kind: "string",
    choice: "string",
  }),

  // -------------------------------------------------------------------------
  // Health (`quality_*`)
  // -------------------------------------------------------------------------

  /** A persisted store failed to save or load ("write" = a non-quota write error). */
  quality_save_error: spec("shared", "essential", {
    gameMode: "string",
    actionId: "string",
    store: "string",
    kind: "string",
  }),
  /** A save was upgraded to a newer shape (persist version or career saveVersion). */
  quality_migration: spec("shared", "essential", {
    gameMode: "string",
    actionId: "string",
    store: "string",
    fromVersion: "number",
    toVersion: "number",
  }),
  /** A grant was refused because it had already been given. */
  quality_duplicate_reward: spec("shared", "essential", {
    gameMode: "string",
    actionId: "string",
    kind: "string",
    id: "string",
  }),
  /** A screen error (boundary / window / promise). At most 3 per session; message without quoted text. */
  quality_error: spec("app", "essential", {
    actionId: "string",
    source: "string",
    name: "string",
    route: "string",
    message: "string",
  }),
  /** A career day advance (or advance-to-next-stop) took too long. Once per session and kind. */
  quality_slow_advance: spec("career", "essential", {
    actionId: "string",
    kind: "string",
    ms: "number",
  }),
  /** v2.3.13: a visit's worst layout jump and slow tap on a phone or desktop (`lib/pageFeel.ts`). A quarter of the
   *  devices, once per page load. `*Part` = tag and CSS classes, never text. `slowTaps` = taps of 40 ms or more. */
  quality_page_feel: spec("app", "critical", {
    actionId: "string",
    cls: "number",
    clsRoute: "string?",
    clsPart: "string?",
    inp: "number?",
    inpRoute: "string?",
    inpPart: "string?",
    inpWait: "number?",
    inpRun: "number?",
    inpPaint: "number?",
    slowTaps: "number",
  }),
  /** The budget guard started dropping this device's events today (kind: cap / breaker). */
  /** v2.2.1: the Home's install card (`action`: shown / clicked / prompt_accepted / prompt_dismissed / steps / not_now / installed). */
  app_install: spec("app", "critical", {
    action: "string",
    platform: "string",
  }),
  quality_event_cap: spec("app", "essential", {
    kind: "string",
    level: "number",
  }),
} as const satisfies Record<string, EventSpec>;

// ---------------------------------------------------------------------------
// Types derived from the catalogue
// ---------------------------------------------------------------------------

type ValueOf<K> = K extends "string"
  ? string
  : K extends "number"
    ? number
    : K extends "boolean"
      ? boolean
      : K extends "string?"
        ? string | null
        : K extends "number?"
          ? number | null
          : K extends "boolean?"
            ? boolean | null
            : never;

type RequiredKeys<P> = { [K in keyof P]: P[K] extends `${string}?` ? never : K }[keyof P];
type OptionalKeys<P> = { [K in keyof P]: P[K] extends `${string}?` ? K : never }[keyof P];

type PropsOf<P> = { -readonly [K in RequiredKeys<P>]: ValueOf<P[K]> } & { -readonly [K in OptionalKeys<P>]?: ValueOf<P[K]> };

/** Every event's payload type, by name. */
export type GameEvents = { [N in keyof typeof EVENT_CATALOG]: PropsOf<(typeof EVENT_CATALOG)[N]["props"]> };
export type GameEventName = keyof GameEvents;

/** One event, ready to send (the stores build lists of these). */
export type TrackedEvent = { [K in GameEventName]: { name: K; props: GameEvents[K] } }[GameEventName];

export function isCatalogEvent(name: string): name is GameEventName {
  return Object.prototype.hasOwnProperty.call(EVENT_CATALOG, name);
}

/**
 * What is wrong with this payload, as readable lines (empty = it matches the
 * catalogue): an unknown event, a missing or null required property, a wrong
 * type, or a property the catalogue does not list.
 */
export function catalogProblems(name: string, props: Readonly<Record<string, unknown>>): string[] {
  if (!isCatalogEvent(name)) return [`"${name}" is not in the analytics catalogue`];
  const shape: Readonly<Record<string, PropKind>> = EVENT_CATALOG[name].props;
  const problems: string[] = [];
  for (const [key, kind] of Object.entries(shape)) {
    const optional = kind.endsWith("?");
    const type = optional ? kind.slice(0, -1) : kind;
    const value = props[key];
    if (value === undefined || value === null) {
      if (!optional) problems.push(`${name}.${key} is required (${type})`);
      continue;
    }
    if (typeof value !== type) problems.push(`${name}.${key} must be a ${type}, got ${typeof value}`);
    else if (type === "number" && !Number.isFinite(value)) problems.push(`${name}.${key} must be a finite number`);
  }
  for (const key of Object.keys(props)) {
    if (!(key in shape) && props[key] !== undefined) problems.push(`${name}.${key} is not in the catalogue`);
  }
  return problems;
}
