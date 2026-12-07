/**
 * v2.3 FEED (FEATURES.fanFeed): the fan feed's tunables. Re-exported from
 * balance.ts. This file must not import balance.ts (it is re-exported there).
 * Followers are a number with no effect on money, morale or anything else in
 * this wave (R198), but the media days' offer chance (balance.mediaDays.ts).
 */

export const CAREER_FEED = {
  /** No variant of a kind is reused inside the last N posts of that kind (F3). */
  window: 5,
  /** Posts `fanFeedFor` returns by default, newest first. */
  limit: 30,
  /** The user's series the feed remembers (a ring), and the manager's posts it keeps. */
  seriesKept: 40,
  postsKept: 12,
  /** A streak of series results becomes a streak post at exactly these lengths. */
  streakMilestones: [3, 5, 8, 12],
  /** Claims the copy may make only when the save's own data supports them. */
  claims: {
    /** "Dynasty": Major and Worlds titles in the ledger, this one included. */
    dynastyTitles: 3,
  },
  /** Followers: relative moves, never below 0. Cosmetic in this wave. */
  followers: {
    start: 400,
    perReputation: 6,
    /** Per series result. */
    win: 0.03,
    loss: -0.02,
    upsetWin: 0.02,
    upsetLoss: -0.01,
    /** A title won (the event's playoffs champion). */
    title: 0.1,
    /** rc9 STORIES: the manager's post moves them by `effects` below (tone x result). */
    /** A provocative post answered by a loss to that opponent / by a win. */
    receipt: -0.08,
    backedUp: 0.06,
    /** Every move is at least this many followers. */
    minStep: 1,
  },
  /**
   * rc.4 F5 (R411–R414, engine/career/followers.ts): the followers seek a
   * TARGET read from what the org is, and the moves above (`followers`, and
   * the posts' `effects`) happen around it instead of compounding. rc.3
   * compounded them with no reference ("my team has 6.5 trillion fans"), and
   * a takeover started at the same few hundred as a garage club.
   *
   * target = base x size x standing x reputation x hype x region, between
   * `floor` and `ceiling`:
   * - size: a real org's dataset identity level (data-sources/org-buffs.json,
   *   "~" to "+++"); a founded club has 1 and grows one from its titles
   *   (`legacy`: points per title, 1 - e^(-points / scale) of the way to `max`,
   *   the biggest real org's size). The larger of the two counts;
   * - standing: `top` ^ (the squad's rating rank in its region, 0 the weakest, 1 the best);
   * - reputation: `at100` ^ (reputation / 100);
   * - hype: 1 + titles this season (last season at `lastSeason`), at most `max`;
   * - region: the market's size.
   * `relax`: the share of the (log) gap to the target the followers close each
   * week, up and down. `band`: a result or a post moves them by its percentage
   * near the target, less the further past it they are, never past target x
   * `above` (or below target / `below`). `on: false` = rc.3's compounding moves (an arm).
   */
  bounded: {
    on: true,
    base: 400,
    floor: 100,
    ceiling: 1_500_000,
    size: { "~": 15, "+": 40, "++": 100, "+++": 400 },
    legacy: { max: 400, regional: 1, major: 3, worlds: 8, scale: 15 },
    standing: { top: 4 },
    reputation: { at100: 3 },
    hype: { regional: 0.1, big: 0.25, lastSeason: 0.5, max: 1.6 },
    region: { EU: 1, NA: 1, SAM: 0.9, MENA: 0.7, APAC: 0.55, OCE: 0.45, SSA: 0.35 },
    relax: { up: 0.15, down: 0.08 },
    band: { above: 1.3, below: 1.5 },
    /** Likes: reach = (followers / reachUnit) ^ `reachExp`, from 1 up to `reachMax` (rc.3: linear, capped at 12 from 4,800 followers). */
    reachExp: 0.5,
    reachMax: 60,
  },
  /** A provocative post can be settled by a series against its opponent this many seasons later. */
  receiptWindowSeasons: 1,
  /** Base likes by kind ([min, max]) before the reach scale. */
  likes: {
    seriesWon: [6, 30],
    seriesLost: [4, 22],
    upsetWin: [20, 90],
    upsetLoss: [12, 60],
    winStreak: [25, 110],
    loseStreak: [10, 50],
    signing: [14, 70],
    sale: [10, 55],
    titleWon: [120, 480],
    finalLost: [60, 220],
    managerPost: [15, 80],
    managerReply: [8, 40],
    receipt: [60, 260],
  },
  /** Reach: likes scale with followers / `reachUnit`, from 1 up to `reachMax`. */
  reachUnit: 400,
  reachMax: 12,

  // rc9 STORIES (R253): when the manager is offered a post. Only after a
  // moment worth a statement, never after every series.
  offer: {
    /** A title won at these tiers. */
    titleTiers: ["regional", "major", "worlds"],
    /** A final lost at these tiers. */
    finalTiers: ["regional", "major", "worlds"],
    /** Out of these events before the final (a Major or Worlds exit). */
    exitTiers: ["major", "worlds"],
    /** A qualifier lost by a club seeded this high or higher in its field (the favourite missing the regional). */
    qualifierFavouriteRank: 4,
    /** An upset (either way) at these tiers, with at least this rating gap between the sides. */
    upsetTiers: ["qualifier", "regional", "major", "worlds"],
    upsetMinGap: 3,
    /** A run of series wins reaching exactly one of these lengths. */
    streakMilestones: [6, 10, 15],
    /** Days between two offers (a title skips the gap), and offers per season at most. */
    minGapDays: 21,
    perSeason: 6,
    /** Unanswered, the offer lapses quietly this many days after it surfaced. */
    expireDays: 4,
    /** Offer days kept for the gap and the cap. */
    logKept: 12,
  },

  // rc9 STORIES (R256): what a post does, by tone and by the result it answers.
  // `followers` is a relative move; `morale` moves every squad player's morale
  // (FEATURES.lockerRoom); `board` moves the board's confidence (a save with a
  // board). Small on purpose: a title is +6 morale and +6 to +15 confidence.
  effects: {
    humble: {
      won: { followers: 0.01, morale: 1, board: 0 },
      lost: { followers: 0.01, morale: 2, board: 1 },
    },
    confident: {
      won: { followers: 0.02, morale: 2, board: 0 },
      lost: { followers: 0.02, morale: 1, board: 0 },
    },
    provocative: {
      won: { followers: 0.04, morale: 1, board: -1 },
      lost: { followers: 0.03, morale: -2, board: -2 },
    },
  },
} as const;
