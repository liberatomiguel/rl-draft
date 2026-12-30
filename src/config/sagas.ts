/**
 * Worlds, stories and eras (FEATURES.careerSagas): what makes the second career
 * different from the first, in both careers (docs/SAGAS.md). Every number of it
 * is here; the draws are in `engine/sagas`. Kept out of balance.ts (as
 * playerCareer.ts is): nothing of a career without a saga reads it.
 */

export const RULE_IDS = ["rising", "youth", "drought", "boom", "closed", "cap", "hunted", "meta", "wild", "short"] as const;
export type RuleId = (typeof RULE_IDS)[number];

export const STORY_IDS = ["sameThree", "clock", "academy", "tightBelt", "farAway", "shadow", "lateStart", "oneShirt", "trio", "flash"] as const;
export type StoryId = (typeof STORY_IDS)[number];

export const ERA_GOAL_IDS = ["defend2", "slam", "kids", "sameFlag", "newblood", "halfpay", "regionals", "newshirt", "boosts", "ladder", "mentor"] as const;
export type EraGoalId = (typeof ERA_GOAL_IDS)[number];

export type SagaMode = "manager" | "player";
export type Tier = 1 | 2 | 3;

/** Which rules a whole career can have, which ones an era adds and which ones last one season. */
export const RULES: Record<RuleId, { modes: readonly SagaMode[]; world?: true; era?: true; season?: true }> = {
  rising: { modes: ["manager", "player"], world: true, era: true },
  youth: { modes: ["manager", "player"], world: true, era: true },
  drought: { modes: ["manager", "player"], world: true, era: true },
  boom: { modes: ["manager", "player"], season: true },
  closed: { modes: ["manager"], world: true, era: true },
  cap: { modes: ["manager"], world: true, era: true },
  hunted: { modes: ["manager", "player"], world: true, era: true },
  meta: { modes: ["manager", "player"], world: true, era: true, season: true },
  wild: { modes: ["manager", "player"], world: true, era: true, season: true },
  short: { modes: ["player"], world: true },
};

/** Rules that would pull against each other in the same career. */
export const RULE_CLASH: readonly (readonly [RuleId, RuleId])[] = [["drought", "boom"], ["closed", "cap"]];

/** The rule a story already brings with it: its world is drawn without that one. */
export const STORY_RULE: Partial<Record<StoryId, RuleId>> = { tightBelt: "cap", flash: "short" };

/** `stars`: what it is worth. `need`: the stars that open it. */
export const STORIES: Record<StoryId, { modes: readonly SagaMode[]; stars: Tier; need: number }> = {
  clock: { modes: ["manager"], stars: 2, need: 0 },
  sameThree: { modes: ["manager"], stars: 2, need: 0 },
  farAway: { modes: ["manager", "player"], stars: 3, need: 1 },
  tightBelt: { modes: ["manager"], stars: 2, need: 2 },
  academy: { modes: ["manager"], stars: 3, need: 3 },
  shadow: { modes: ["manager", "player"], stars: 3, need: 4 },
  lateStart: { modes: ["player"], stars: 2, need: 0 },
  oneShirt: { modes: ["player"], stars: 2, need: 0 },
  trio: { modes: ["player"], stars: 3, need: 2 },
  flash: { modes: ["player"], stars: 3, need: 3 },
};

export const ERA_GOALS: Record<EraGoalId, { modes: readonly SagaMode[]; stars: Tier; of: Partial<Record<SagaMode, number>> }> = {
  regionals: { modes: ["manager", "player"], stars: 1, of: { manager: 4, player: 4 } },
  sameFlag: { modes: ["manager"], stars: 1, of: { manager: 1 } },
  ladder: { modes: ["player"], stars: 1, of: { player: 1 } },
  mentor: { modes: ["player"], stars: 1, of: { player: 1 } },
  slam: { modes: ["manager", "player"], stars: 2, of: { manager: 1, player: 1 } },
  kids: { modes: ["manager"], stars: 2, of: { manager: 1 } },
  newblood: { modes: ["manager"], stars: 2, of: { manager: 1 } },
  newshirt: { modes: ["player"], stars: 2, of: { player: 1 } },
  halfpay: { modes: ["manager"], stars: 3, of: { manager: 1 } },
  boosts: { modes: ["player"], stars: 3, of: { player: 2 } },
  defend2: { modes: ["manager", "player"], stars: 3, of: { manager: 2, player: 2 } },
};

/** The regions a story far from the big three starts in. */
export const FAR_REGIONS = ["OCE", "APAC", "MENA", "SSA"] as const;

export const SAGA = {
  /** Rules a new world draws. */
  rules: 2,
  /** `rising`: its best team is lifted to the world's best, by this much at least and at most (team rating). */
  rise: { min: 1.2, max: 4.5 },
  /** How much of that lift a club gets, by its prestige (0 to 3): the best clubs rise, the small ones little. */
  riseShare: [0.25, 0.4, 0.75, 1],
  /** `youth`: up to this age everybody grows this much faster. */
  youth: { until: 20, mult: 1.35 },
  /** Prize money. */
  drought: 0.6,
  boom: 1.6,
  /** `closed`: signings per transfer window. */
  closedSignings: 1,
  /** `cap`: weekly wages against what a top lineup would ask, between the region's best and the world's. */
  cap: 0.8,
  /** `hunted`: every opponent's rating while the user is the world champion. */
  hunted: 1.2,
  /** `meta`: rating per point the attribute sits over the overall, and its limit. */
  meta: { weight: 0.25, max: 2 },
  /** `wild`: how much wider a day's form swings, both sides. */
  wild: 1.6,
  /** `wild` in the player career: strength a side gains or loses in a week, at most. */
  wildDay: 3,
  /** `short`: how many years sooner the peak ends (Player Career). */
  short: 3,
  /** From the second season on, how often a season has an event of its own. */
  seasonEvent: 0.55,
  era: { seasons: 3, offers: 3 },
  /** The champion that comes back: its rating against its region's best, in an ordinary return and in its story. */
  ghost: { margin: 0.5, shadow: 1.8 },
  story: {
    /** Seasons to win Worlds in. */
    clockSeasons: 4,
    /** The oldest player the club may sign. */
    academyAge: 18,
    /** Founding money left, and the wages allowed against a top lineup. */
    beltMoney: 0.5,
    beltCap: 0.5,
    shadowWorlds: 2,
    /** Age he starts at, and the one he has to win Worlds before. */
    lateAge: 16,
    lateBefore: 22,
    /** Points every attribute starts with over a boy of 13. */
    lateLift: 7,
    /** The last year of his peak. */
    flashPeak: 19,
    /** How much stronger the friends who will play with him are. */
    trioCeiling: 8,
  },
  /** Player Career: the old player, against the level the rival has at that age. */
  playerGhost: { ordinary: 1.5, shadow: 4 },
  /** Ages the `kids` and `mentor` goals ask for. */
  kidAge: 19,
  mentorAge: 17,
  /** `halfpay`: the wages allowed against the era's first day. */
  halfpay: 0.5,
  /** Finished careers kept in the book. */
  book: 60,
} as const;
