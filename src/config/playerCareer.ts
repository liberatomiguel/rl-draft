/**
 * Player Career: every tunable number of the mode (docs/PLAYER-CAREER.md).
 *
 * Kept out of `balance.ts` on purpose (PC13): a change there bumps
 * BALANCE_VERSION, which marks every duel link stale, and nothing here touches
 * the draft or the manager career.
 */

import type { ArchetypeId, WireKind } from "@/engine/player/types";
import type { Region, StatKey } from "@/engine/types";

export const STATS: readonly StatKey[] = ["offense", "defense", "mechanics", "consistency", "experience", "clutch"];
export const REGIONS_PC: readonly Region[] = ["NA", "EU", "SAM", "MENA", "OCE", "APAC", "SSA"];

/** The real seasons the world replays; after the last one it evolves by itself. */
export const PC_SEASONS = [
  { id: "rlcs-x", label: "RLCS X", year: 2020 },
  { id: "rlcs-2021-22", label: "RLCS 2021-22", year: 2021 },
  { id: "rlcs-2022-23", label: "RLCS 2022-23", year: 2022 },
  { id: "rlcs-2024", label: "RLCS 2024", year: 2023 },
  { id: "rlcs-2025", label: "RLCS 2025", year: 2024 },
  { id: "rlcs-2026", label: "RLCS 2026", year: 2025 },
  { id: "rlcs-2027", label: "RLCS 2027", year: 2026 },
] as const;

export const PC_TIME = {
  startAge: 13,
  /** RLCS events open at this age. */
  rlcsAge: 15,
  weeks: 36,
  /** Three blocks and the weekend. */
  steps: 4,
} as const;

export const PC_CALENDAR = {
  splitStart: [3, 13, 23],
  /** Offsets inside a split (1 = its first week). */
  qualifier: [1, 5],
  regional: [2, 6],
  open: [4, 8],
  invite: 7,
  major: 9,
  window: 10,
  /** The amateur split ends the week after the Major: its best eight. */
  rising: 10,
  /** One more open after the last split, and the amateurs' finals on the year's last weekend. */
  lastOpen: 34,
  finals: 36,
  worlds: 35,
  /** Seasons without a Worlds (RLCS X, over the pandemic) and the week the league says so, as in the manager's career. */
  cancelled: { seasons: [0], week: 24 },
  /** Weeks with the market open, besides each split's `window`. */
  preseason: [1, 2],
} as const;

// ---------------------------------------------------------------------------
// The player
// ---------------------------------------------------------------------------

export const PC_CREATE = {
  base: 50,
  archetypeUp: 4,
  archetypeDown: 2,
  energy: 90,
  mood: 70,
  /** He starts with nothing: money comes from prizes, a wage, and what life brings. */
  money: 0,
  /** Nobody knows him: fans come with cups, official games and the top of the ladder. */
  fans: 0,
  nameMin: 2,
  nameMax: 14,
} as const;

export const PC_DIFFICULTY = {
  /** `rivals`: the amateur cups. `pros`: strength added to every opponent in the RLCS. */
  easy: { train: 1.14, rivals: -2, pros: 1.4, money: 1.2, offers: 1.5 },
  normal: { train: 1, rivals: 0, pros: 3.6, money: 1, offers: 0 },
  hard: { train: 0.88, rivals: 1.8, pros: 6.4, money: 0.85, offers: -1.5 },
} as const;

export const PC_GROWTH = {
  /** Points a training block gives at 50, before every multiplier. */
  base: 0.57,
  /** gain × ((99 - v) / 49) ^ curve. */
  curve: 1.26,
  floor: 0.016,
  /** Below `early.to` everything is learned faster: `early.mult` at 50, nothing at the end. */
  early: { from: 50, to: 64, mult: 0.84 },
  /** From this age on, the multiplier of its row (the last row holds for the rest). */
  age: [
    [13, 1],
    [16, 1],
    [19, 0.96],
    [21, 0.86],
    [23, 0.72],
    [25, 0.55],
    [28, 0.36],
  ] as readonly (readonly [number, number])[],
  /** An archetype's two attributes learn faster. */
  affinity: 1.12,
  /** The share of a programme's block that spills on the attributes it does not work, split between them. */
  spill: 0.28,
  /** The team's session and the scrims. */
  team: { experience: 0.24, consistency: 0.2, spread: 0.07 },
  scrim: { experience: 0.34, consistency: 0.24, spread: 0.1 },
  /** What a ranked session of six games is worth against a training block, split by the queue's weights. */
  ranked: 0.62,
  /** What structure adds in all never passes this (diminishing: cap × (1 - e^(-x / cap))). */
  structureCap: 0.42,
  /** One played series, by attribute, before the opponent's level. */
  match: { experience: 0.17, clutch: 0.13, consistency: 0.1, own: 0.1 },
  /** Series a season that teach at full rate; past it, rate × full / n. */
  matchFull: 34,
  /** Below this energy a block gives less, down to `tiredMin`. */
  tiredFrom: 35,
  tiredMin: 0.5,
} as const;

export const PC_AGING = {
  /** Peak ends between these ages (seeded). */
  peak: [24, 27],
  /** Points a season off each attribute, first year after the peak, and what each further year adds. */
  first: 1.5,
  perYear: 0.6,
  max: 4.2,
  weight: { offense: 1.05, defense: 0.8, mechanics: 1.6, consistency: 0.9, experience: 0.15, clutch: 0.5 } as Record<StatKey, number>,
  retireFrom: 24,
  forcedAt: 36,
} as const;

export const PC_ENERGY = {
  max: 100,
  cost: { ranked: 13, train: 15, team: 12, scrim: 14, content: 9, rest: -34, camp: 24 } as Record<ActivityId, number>,
  weekly: 11,
  cup: 9,
  /** The community's 1v1 cup, an evening from his room. */
  duel: 6,
  duo: 6,
  official: 14,
  tryout: 12,
  trial: 8,
  /** The routine rests by itself under this. */
  autoRest: 28,
  /** Under this at the end of a week, a week out of action may come. */
  burnout: 8,
  burnoutChance: 0.5,
} as const;

/** How he feels: rest, comfort, variety and results. It moves how well he works, a little. */
export const PC_MOOD = {
  /** Where it settles by itself, before the comfort of his home. */
  base: 50,
  pull: 0.16,
  comfortMax: 26,
  /** Work is worth 1 at `even` and moves `work` for every hundred points. */
  even: 58,
  work: 0.2,
  rest: 5,
  /** The same activity again. */
  repeat: -2.5,
  content: 2,
  tired: -5,
  tiredFrom: 25,
  title: 8,
  through: 3,
  out: -3,
} as const;

/**
 * Recent performance. An event asks of him what a player of his level does against those opponents (`even` by size of
 * the match, `perGap` for each point his side is ahead): playing as expected leaves it where it was. Every week it goes
 * back a little towards the middle, and what he does himself moves it too.
 */
export const PC_FORM = {
  max: 10,
  decay: 0.85,
  perRating: 3.6,
  /** The mean rating of an even game, one, two and three a side (measured, PC129). */
  even: { 1: 6.6, 2: 6.44, 3: 6.34 } as Record<number, number>,
  perGap: 0.053,
  /** The rating that keeps the coach's trust where it is. */
  trust: 6.7,
  gapMax: 8,
  /** Going further than the bracket expected, a place in it. */
  over: 0.35,
  /** What a week leaves of it. */
  week: 0.93,
  /** A ranked night, the scrims, a training played well (grade B or over), a rest when he is tired. */
  night: { good: 0.6, bad: -0.4 },
  scrim: 0.4,
  drill: 0.25,
  rest: 0.4,
} as const;

// ---------------------------------------------------------------------------
// The week
// ---------------------------------------------------------------------------

export type ActivityId = "ranked" | "train" | "team" | "scrim" | "content" | "rest" | "camp";
export const ACTIVITIES: readonly ActivityId[] = ["ranked", "train", "team", "scrim", "content", "camp", "rest"];

export type RoutineId = "balanced" | "grinder" | "mechanics" | "team" | "recovery" | "creator";
export type RoutineStep = { a: ActivityId; q?: QueueId; p?: ProgramId; /** Scrims against stronger teams. */ up?: true };
/** A week ready to use. "coach": the programme his weakest attribute asks for. */
export const ROUTINES: Record<RoutineId, { chapter: number; blocks: readonly [RoutineStep, RoutineStep, RoutineStep] }> = {
  balanced: { chapter: 1, blocks: [{ a: "train" }, { a: "ranked", q: "3v3" }, { a: "rest" }] },
  grinder: { chapter: 1, blocks: [{ a: "ranked", q: "2v2" }, { a: "ranked", q: "3v3" }, { a: "rest" }] },
  mechanics: { chapter: 1, blocks: [{ a: "train", p: "aerial" }, { a: "ranked", q: "1v1" }, { a: "rest" }] },
  recovery: { chapter: 1, blocks: [{ a: "rest" }, { a: "train" }, { a: "rest" }] },
  team: { chapter: 2, blocks: [{ a: "team" }, { a: "scrim" }, { a: "train" }] },
  creator: { chapter: 4, blocks: [{ a: "content" }, { a: "ranked", q: "3v3" }, { a: "rest" }] },
};
export const ROUTINE_IDS = Object.keys(ROUTINES) as RoutineId[];

export type WeekBlocks = readonly [RoutineStep, RoutineStep, RoutineStep];
/**
 * The weeks nobody planned, one after another (PC125): alone, with a team, and the week of an RLCS event or of a big
 * cup. No two trainings in a row inside a week or from one to the next, and with a team there are scrims in every one.
 */
export const RHYTHM: { solo: readonly WeekBlocks[]; team: readonly WeekBlocks[]; /** A split is made of these: he trains in all of them, or his mechanics stand still and his coach asks in vain (PC156). */ big: readonly WeekBlocks[] } = {
  solo: [
    [{ a: "train" }, { a: "ranked", q: "3v3" }, { a: "train" }],
    [{ a: "ranked", q: "2v2" }, { a: "train" }, { a: "ranked", q: "3v3" }],
  ],
  team: [
    [{ a: "scrim" }, { a: "train" }, { a: "ranked" }],
    [{ a: "team" }, { a: "scrim", up: true }, { a: "train" }],
    [{ a: "ranked" }, { a: "scrim" }, { a: "team" }],
    [{ a: "train" }, { a: "scrim" }, { a: "ranked" }],
  ],
  big: [
    [{ a: "team" }, { a: "train" }, { a: "scrim" }],
    [{ a: "scrim" }, { a: "train" }, { a: "ranked" }],
  ],
};

// ---------------------------------------------------------------------------
// Training programmes
// ---------------------------------------------------------------------------

export type ProgramId = "freeplay" | "shooting" | "defending" | "aerial" | "consistency" | "rotation" | "teamplay" | "pressure" | "replay" | "signature";
export type DrillId = "combo" | "aim" | "reflex" | "rings" | "beat" | "cover" | "pass" | "nerve" | "spot" | "dash";
/** Mechanics are practised in the programmes that work their kind. */
export type MechKind = "ground" | "aerial" | "defence" | "team" | "pressure";
export type ProgramNeed = { chapter?: number; after?: ProgramId; gear?: readonly [GearId, number]; org?: number; staff?: StaffId };
export interface ProgramDef {
  id: ProgramId;
  /** Share of the block by attribute (they add to 1). */
  stats: Partial<Record<StatKey, number>>;
  drill: DrillId;
  mechs: readonly MechKind[];
  /** Points a block gives to the mechanic being practised. */
  points: number;
  need: ProgramNeed;
}
export const PROGRAMS: readonly ProgramDef[] = [
  { id: "freeplay", stats: { mechanics: 0.6, consistency: 0.4 }, drill: "combo", mechs: ["ground", "pressure"], points: 0.8, need: {} },
  { id: "shooting", stats: { offense: 1 }, drill: "aim", mechs: ["ground"], points: 0.4, need: {} },
  { id: "defending", stats: { defense: 1 }, drill: "reflex", mechs: ["defence"], points: 0.8, need: {} },
  { id: "aerial", stats: { mechanics: 1 }, drill: "rings", mechs: ["aerial"], points: 0.8, need: { after: "freeplay" } },
  { id: "consistency", stats: { consistency: 1 }, drill: "beat", mechs: ["pressure", "ground"], points: 0.4, need: { after: "shooting" } },
  // With a team: his mates and opponents are on the pitch.
  { id: "rotation", stats: { experience: 0.6, defense: 0.4 }, drill: "cover", mechs: ["defence", "team"], points: 0.4, need: { chapter: 2 } },
  { id: "teamplay", stats: { experience: 0.5, consistency: 0.5 }, drill: "pass", mechs: ["team"], points: 0.8, need: { chapter: 2 } },
  { id: "pressure", stats: { clutch: 1 }, drill: "nerve", mechs: ["pressure"], points: 0.4, need: { chapter: 2 } },
  // The last two come with what he owns, his club or his staff.
  { id: "replay", stats: { experience: 0.75, consistency: 0.25 }, drill: "spot", mechs: [], points: 0, need: { gear: ["pc", 2], org: 1, staff: "analyst" } },
  { id: "signature", stats: { mechanics: 0.6, offense: 0.4 }, drill: "dash", mechs: ["ground", "aerial", "defence", "team", "pressure"], points: 1.7, need: { gear: ["controller", 2], org: 2, staff: "mechCoach" } },
];
export const PROGRAM_IDS: readonly ProgramId[] = PROGRAMS.map((p) => p.id);

export const PC_TRAIN = {
  /** Score that earns each grade: C, B, A, S. */
  grades: [0, 0.5, 0.75, 0.92],
  /** Played by hand, the block is worth up to this much more (nothing at a C). */
  hand: 0.25,
  /** Runs that open each level of a programme, and what a level adds to it. */
  levels: [1, 3, 7, 14, 24],
  perLevel: 0.02,
  /** Replays cost less energy than the rest. */
  light: 0.5,
  /** Rest by itself after this many different activities known: the routine opens. */
  knownForRoutine: 2,
} as const;

// ---------------------------------------------------------------------------
// Ranked
// ---------------------------------------------------------------------------

export type ContentKind = "live" | "video" | "guide";
export type PostId = "win" | "learn" | "call" | "rival" | "clip" | "team" | "thanks" | "setup" | "rant" | "day";

export type QueueId = "1v1" | "2v2" | "3v3";
export const QUEUES: readonly QueueId[] = ["1v1", "2v2", "3v3"];
export const QUEUE_SIZE: Record<QueueId, 1 | 2 | 3> = { "1v1": 1, "2v2": 2, "3v3": 3 };

/** The ranks, in order: the index is the rank everywhere in the engine. */
export const PC_RANKS = [
  { id: "gold-3", art: "gold", div: 3 },
  { id: "platinum-1", art: "platinum", div: 1 },
  { id: "platinum-2", art: "platinum", div: 2 },
  { id: "platinum-3", art: "platinum", div: 3 },
  { id: "diamond-1", art: "diamond", div: 1 },
  { id: "diamond-2", art: "diamond", div: 2 },
  { id: "diamond-3", art: "diamond", div: 3 },
  { id: "champion-1", art: "champion", div: 1 },
  { id: "champion-2", art: "champion", div: 2 },
  { id: "champion-3", art: "champion", div: 3 },
  { id: "grand-champion-1", art: "grand-champion", div: 1 },
  { id: "grand-champion-2", art: "grand-champion", div: 2 },
  { id: "grand-champion-3", art: "grand-champion", div: 3 },
  { id: "ssl", art: "supersonic-legend", div: 0 },
] as const;

/** The emblem of a rank, one for each division (`public/ranks/menu/<art>-<div>.png`); the last rank has only one. */
export const rankEmblem = (r: { art: string; div: number }): string => (r.div ? `${r.art}-${r.div}` : r.art);

/** The MMR each rank starts at, queue by queue (Miguel's table from Diamond I up; the ones under it go on at the same step). */
export const PC_RANK_MIN: Record<QueueId, readonly number[]> = {
  "1v1": [0, 635, 695, 755, 815, 875, 934, 994, 1048, 1107, 1166, 1226, 1288, 1341],
  "2v2": [0, 595, 675, 755, 835, 914, 994, 1075, 1195, 1314, 1435, 1575, 1715, 1860],
  "3v3": [0, 595, 675, 755, 835, 915, 995, 1075, 1195, 1315, 1435, 1575, 1712, 1862],
};

/**
 * Real people outside the RLCS (PC131): the pros of his region on the ladder, near the level they have, and the ones no
 * team has this season, years before they are who they are. `ranked`: the chance of each seat of a game being one of them
 * (`top`: at a pro's level). `cup`: the seats of an amateur lineup that has any; `teams`: the share of a field that does.
 */
export const PC_REAL = { ranked: 0.22, top: 0.55, near: 3.5, topFrom: 78, room: 1, cup: 2, teams: 0.6, small: 0.35 } as const;

export const PC_RANKED = {
  /** Divisions in every rank but the last, each the same share of it. */
  divisions: 4,
  /** Games in a session. */
  full: 6,
  /**
   * Points a game moves, in every queue (PC98, as in Rocket League), by the opponents of that
   * game: 9 to 12 in most, more or less when they are far from his rank. A win over a stronger
   * side pays the most and a defeat to it costs the least.
   */
  points: { mid: 10.5, by: 1.5, min: 6, max: 15 },
  /** The same for a game he plays by himself, with nobody at the controls: it moves him slowly, about as much up as down. */
  alone: { mid: 4, by: 1, min: 3, max: 5 },
  /** Under what his level holds, a win pays more: a point for every `per` of MMR past `from`, up to `max` (PC130). */
  climb: { from: 15, per: 14, max: 6 },
  /** Who the search finds: within half a rank of him, and now and then (`far`) up to `reach` times that. */
  lobby: { half: { "1v1": 30, "2v2": 55, "3v3": 55 } as Record<QueueId, number>, far: 0.18, reach: 2.6 },
  /** MMR a point of form is worth, up or down: about the same part of a rank in every queue. */
  form: { "1v1": 2, "2v2": 5, "3v3": 5 } as Record<QueueId, number>,
  /** On the first day: Diamond, in every queue. */
  start: { "1v1": 836, "2v2": 918, "3v3": 932 } as Record<QueueId, number>,
  /** The lobby of his first night, points under his own: nobody should start a career with six defeats. */
  firstNight: 5,
  /** How much each attribute counts in a queue, both to win and to learn. */
  weights: {
    "1v1": { offense: 3, defense: 3, mechanics: 3, consistency: 2, experience: 2, clutch: 3 },
    "2v2": { offense: 3, defense: 2, mechanics: 2, consistency: 2, experience: 3, clutch: 2 },
    "3v3": { offense: 2, defense: 3, mechanics: 2, consistency: 3, experience: 3, clutch: 2 },
  } as Record<QueueId, Record<StatKey, number>>,
  /**
   * Level in the queue → the place on the ladder it holds, in ranks (4 is
   * Diamond I, 7 Champion I, 10 Grand Champion I, 13 SSL; past it, `past` ranks
   * to the best in the world). Each queue reads its own MMR from it. SSL is for an
   * overall of 84 or more (Miguel, 26/12): it is held at 86, so a good run gets there from 84.
   * Diamond and Champion go by with the first teams, and Grand Champion is the long one (PC157):
   * the level of an RLCS event, 69 up, is Grand Champion II or more.
   */
  target: [
    [40, 2.7],
    [46, 4.8],
    [50, 6.7],
    [51.5, 7.1],
    [54.5, 8],
    [57, 9],
    [59.5, 10],
    [69, 11],
    [79.5, 12],
    [86, 13],
    [90, 14.6],
    [95, 17],
    [99, 18.6],
  ] as readonly (readonly [number, number])[],
  /** Ranks' worth of ladder between the start of SSL and `best`, the MMR of the world's number one. */
  past: 5,
  best: { "1v1": 1720, "2v2": 2420, "3v3": 2360 } as Record<QueueId, number>,
  /** MMR of difference that makes ten to one. */
  scale: { "1v1": 210, "2v2": 330, "3v3": 330 } as Record<QueueId, number>,
  /** The world's hundred best of the season: how far a pro's ladder may sit from his level (his own lean in a queue, and the week), and how many of the hundred nobody has signed. */
  board: {
    places: 100,
    lean: 3,
    week: 0.8,
    unknown: 16,
    /** The least a pro's level holds on the board, in ranks: they live on the ladder, so the hundred are all past SSL. */
    least: [
      [60, 13.3],
      [89, 14.2],
    ] as readonly (readonly [number, number])[],
  },
  /** Fans the first time a rank is reached, by its index: nobody follows anyone below Grand Champion. */
  rankFans: { 10: 8, 11: 15, 12: 40, 13: 200 } as Record<number, number>,
  /** Reputation of the same moment, by its index. */
  rankRep: 0.18,
  /** Playing far under his level teaches less, down to this. */
  stomp: { from: 120, per: 500, min: 0.45 },
  /** Somebody from a good session who may call later. */
  contact: { chance: 0.45, wins: 0.5, keep: 6 },
  /** Champion I: the rank that brings the first partner, and never before it (PC84). */
  partner: { rank: 7, again: 4 },
  /** Playing with the team pulls his 3v3 up to what his level holds: this share of the way for each block or series, from `min` points up. */
  team: { share: 0.05, min: 3 },
  /** With a team, the queue of a ranked night nobody chose, by week: the three ladders in turn. */
  nights: ["2v2", "3v3", "3v3", "1v1"] as readonly QueueId[],
  trail: 40,
} as const;

// ---------------------------------------------------------------------------
// The match
// ---------------------------------------------------------------------------

export type StyleId = "pressure" | "counter" | "passing" | "physical" | "solo";
export const STYLES: readonly StyleId[] = ["pressure", "counter", "passing", "physical", "solo"];
export type StanceId = "defend" | "balanced" | "attack";
/** The manager career's game styles, in its order: Pressure, Balanced, Counter. Each beats the one after it. */
export const STANCES: readonly StanceId[] = ["attack", "balanced", "defend"];
export type PriorityId = "natural" | "passing" | "solo" | "finish" | "demos" | "boost" | "cover";
export const PRIORITIES: readonly PriorityId[] = ["natural", "passing", "solo", "finish", "demos", "boost", "cover"];
/** The manager career's plays, the ones he picks from (PC61): Demolitions, Passing, Solo plays. Each beats the one after it. */
export type PlayId = "demos" | "passing" | "solo";
export const PLAY_IDS: readonly PlayId[] = ["demos", "passing", "solo"];
/** A priority of before as one of the plays. */
export const PLAY_OF: Record<PriorityId, PlayId | null> = { natural: null, passing: "passing", cover: "passing", solo: "solo", finish: "solo", demos: "demos", boost: "demos" };
/** How a team plays, on both axes. */
export const STYLE_AXES: Record<StyleId, { stance: StanceId; play: PlayId }> = {
  pressure: { stance: "attack", play: "solo" },
  counter: { stance: "defend", play: "passing" },
  passing: { stance: "balanced", play: "passing" },
  physical: { stance: "balanced", play: "demos" },
  solo: { stance: "defend", play: "solo" },
};
/** What he brings to a match: the style of play and the plays. */
export interface Gameplan {
  stance: StanceId;
  prio: PriorityId;
}
export const NATURAL: Gameplan = { stance: "balanced", prio: "natural" };

export type WatchId = "quick" | "extended" | "full";
export const WATCHES: readonly WatchId[] = ["quick", "extended", "full"];

/** Which games go on the stage: the big ones, all of them, or none. */
export type PaceId = "key" | "all" | "none";
export const PC_MOMENTS = {
  /** MMR from a rank's line that puts it at stake. */
  reach: 14,
  /** Goals of his that make a game worth seeing, and goals behind that make a comeback. */
  goals: 3,
  behind: 2,
  /** The same in a 1v1, where three goals are an ordinary game. */
  duel: { goals: 8, behind: 3 },
  duo: { goals: 4, behind: 3 },
} as const;

export const PC_MATCH = {
  /** Game win probability = 1 / (1 + e^(-k × strength gap)); the tick engine is fitted to it. */
  k: 0.092,
  tickSeconds: 15,
  /** How well a club plays its own style on the 3D stage, 0..1. */
  styleFit: 0.6,
  ticks: 20,
  overtimeMax: 40,
  /** Shots and goals in an overtime, times. */
  overtime: { shot: 1.12, goal: 1 },
  /**
   * A 1v1 is a game of its own (PC121): three times the goals of a 3v3. Real ranked games end with 9.3 goals in Diamond, 10.2 in
   * Champion and 12.2 in Grand Champion, both sides together (unravel.gg/stats, 36,000 replays), and the pros' with 12.5 (50 replays
   * of the viewer's). These take the place of the numbers of the same name; the win curve `k` holds.
   */
  duel: {
    tickSeconds: 10,
    ticks: 30,
    /** The next goal wins and nobody risks: most overtimes end within 3 to 7 minutes, one in thousands gets near the twenty that close it. */
    overtimeMax: 120,
    overtime: { shot: 0.8, goal: 0.28 },
    /** A goal comes at least this many seconds after the last one: the 3D stage needs the time to play both. */
    goalGap: 10,
    /** Shots a tick at level 50, and what each point of the two players' mean level adds, up to `top`. */
    shot: 0.6,
    /** The same in the first ten seconds, times: a goal straight from the kickoff happens, now and then. */
    first: 0.3,
    level: { from: 50, per: 0.0045, top: 90 },
    goal: 0.54,
    /** Of the shots that stay out, the ones his rival saved. */
    save: 0.68,
    tiltAttack: 0.0055,
    tiltGoal: 0.0025,
    /** Every goal goes back to a kickoff for two: nobody carries the pressure over it. */
    momentum: { pull: 0.72, goal: 0, swing: 0.24, attack: 0.1 },
  },
  /** A 2v2 too: 5.9 goals in ranked, 5.6 between pros (50 replays), about the same at every level. */
  duo: {
    tickSeconds: 12,
    ticks: 25,
    overtimeMax: 100,
    overtime: { shot: 1, goal: 0.45 },
    goalGap: 8,
    shot: 0.64,
    first: 0.5,
    goal: 0.365,
    save: 0.56,
    tiltAttack: 0.0062,
    tiltGoal: 0.0028,
    momentum: { pull: 0.72, goal: 0.2, swing: 0.24, attack: 0.1 },
  },
  /** Team strength from its three players, best first. */
  weights: { 1: [1], 2: [0.56, 0.44], 3: [0.4, 0.33, 0.27] } as Record<number, readonly number[]>,
  shot: 0.63,
  goal: 0.27,
  save: 0.52,
  /** How a strength point moves who attacks and who scores. */
  tiltAttack: 0.007,
  tiltGoal: 0.0031,
  momentum: { pull: 0.72, goal: 0.35, swing: 0.24, attack: 0.1 },
  stance: {
    defend: { own: 0.78, opp: 0.78, share: 0.72 },
    balanced: { own: 1, opp: 1, share: 1 },
    attack: { own: 1.2, opp: 1.2, share: 1.35 },
  } as Record<StanceId, { own: number; opp: number; share: number }>,
  /** Strength a style and a play are worth against the one they beat, and against the one that beats them. */
  stanceVs: { beats: 1.2, loses: -0.9 },
  playVs: { beats: 1.5, loses: -1 },
  /** The two attributes a priority leans on; a player better at them than his overall gains `fit` a point. */
  uses: {
    natural: ["experience", "consistency"],
    passing: ["experience", "consistency"],
    solo: ["mechanics", "offense"],
    finish: ["offense", "clutch"],
    demos: ["defense", "clutch"],
    boost: ["experience", "consistency"],
    cover: ["defense", "experience"],
  } as Record<PriorityId, readonly [StatKey, StatKey]>,
  /** The play of each style of player. */
  archPlay: { mechanical: "solo", icecold: "demos", anchor: "demos", playmaker: "passing", veteranmind: "passing", allround: null } as Record<ArchetypeId, PlayId | null>,
  /** Strength his own style adds when his plays are compared, and how far ahead of the next one a play has to be to be called his. It is a label: no game reads it. */
  suits: { own: 0.12, clear: 0.1 },
  fit: 0.16,
  fitMax: 1.4,
  /** Natural: a share of whatever suits him best, and no bet on the opponent. */
  natural: 0.45,
  /** Without the read, how often the coach guesses the style right. */
  coachRight: 0.6,
  /** Doing what the coach asked in a series, or not (club only). */
  coachTrust: { yes: 1.2, no: -0.6 },
  chem: 1.3,
  tired: { from: 40, perPoint: 0.07 },
  form: 0.11,
  /** Team work: strength at a full board of attack, defence and rotation (none at half). */
  prep: 1.4,
  /** Strength per level: the best mechanic that serves the priority, all the others, and the signature move. */
  mech: { match: 0.28, other: 0.03, sign: 0.35 },
  /** What a call table's point (stance, priority, fit) is worth in strength. */
  edge: 0.62,
  rating: { base: 5, goal: 1, assist: 0.7, save: 0.42, shot: 0.12, demo: 0.18, stop: 0.32, steal: 0.12, conceded: -0.24, win: 0.55, loss: -0.35 },
  /** Milliseconds a tick stays on the 2D pitch, by the way of watching. */
  tickMs: { quick: 520, extended: 1500, full: 3400 } as Record<WatchId, number>,
  /** The 3D stage by the way of watching. */
  stage: {
    quick: { mode: "highlights", speed: 2, skipReplays: true },
    extended: { mode: "highlights", speed: 1, skipReplays: false },
    full: { mode: "full", speed: 1, skipReplays: false },
  } as Record<WatchId, { mode: "highlights" | "full"; speed: number; skipReplays: boolean }>,
  /** Between two games of a session or a series, with nothing to press. */
  nextMs: 2200,
} as const;

// ---------------------------------------------------------------------------
// Mechanics
// ---------------------------------------------------------------------------

/** Every one of them is played on the 3D stage: `mechs` of the viewer's script player (docs/viewer-patches/README.md). */
export type MechId =
  | "wavedash"
  | "aerial"
  | "dribble"
  | "backboard"
  | "speedflip"
  | "infield"
  | "flick"
  | "shadow"
  | "bump"
  | "airdribble"
  | "redirect"
  | "doubletap"
  | "musty"
  | "sidewall"
  | "psycho"
  | "flipreset"
  | "doublereset";

export interface MechDef {
  id: MechId;
  kind: MechKind;
  serves: PriorityId;
  need: Partial<Record<StatKey, number>>;
  /** The mechanic it grows from, at level PC_MECH.after. */
  after?: MechId;
  /** Practice points a level costs. */
  cost: number;
  stat: StatKey;
}

/** In the order he meets them: the first ones are what a player alone in free play can learn. */
export const MECHS: readonly MechDef[] = [
  { id: "wavedash", kind: "pressure", serves: "boost", need: { mechanics: 46 }, cost: 2, stat: "consistency" },
  { id: "aerial", kind: "aerial", serves: "finish", need: { mechanics: 48 }, cost: 2, stat: "mechanics" },
  { id: "dribble", kind: "ground", serves: "solo", need: { mechanics: 50 }, cost: 2, stat: "consistency" },
  { id: "backboard", kind: "defence", serves: "cover", need: { defense: 50 }, cost: 2, stat: "defense" },
  { id: "speedflip", kind: "pressure", serves: "boost", need: { mechanics: 54 }, cost: 2.6, stat: "mechanics" },
  { id: "infield", kind: "team", serves: "passing", need: { experience: 54 }, cost: 2.4, stat: "experience" },
  { id: "flick", kind: "ground", serves: "solo", need: { mechanics: 58 }, after: "dribble", cost: 3, stat: "offense" },
  { id: "shadow", kind: "defence", serves: "cover", need: { defense: 58 }, cost: 3, stat: "defense" },
  { id: "bump", kind: "pressure", serves: "demos", need: { consistency: 58 }, cost: 3, stat: "consistency" },
  { id: "airdribble", kind: "aerial", serves: "solo", need: { mechanics: 64 }, after: "aerial", cost: 3.6, stat: "mechanics" },
  { id: "redirect", kind: "team", serves: "passing", need: { offense: 68, experience: 62 }, after: "infield", cost: 4, stat: "offense" },
  { id: "doubletap", kind: "aerial", serves: "finish", need: { mechanics: 68, offense: 66 }, after: "aerial", cost: 4.2, stat: "offense" },
  { id: "musty", kind: "ground", serves: "finish", need: { mechanics: 72 }, after: "flick", cost: 4.4, stat: "offense" },
  { id: "sidewall", kind: "aerial", serves: "finish", need: { mechanics: 75 }, after: "doubletap", cost: 4.8, stat: "mechanics" },
  { id: "flipreset", kind: "aerial", serves: "solo", need: { mechanics: 79 }, after: "airdribble", cost: 5.4, stat: "mechanics" },
  { id: "psycho", kind: "aerial", serves: "finish", need: { mechanics: 84 }, after: "sidewall", cost: 6, stat: "mechanics" },
  { id: "doublereset", kind: "aerial", serves: "solo", need: { mechanics: 88 }, after: "flipreset", cost: 6.6, stat: "mechanics" },
];

/** Mechanics of older saves that the 3D stage cannot show: the one that takes their points. */
export const MECH_MOVED: Partial<Record<string, MechId | null>> = {
  starve: "speedflip",
  ceiling: "sidewall",
  pinch: "musty",
};

export const PC_MECH = {
  /** Learning, Consistent, Specialist, Master (before them it is only unlocked). */
  levels: 4,
  /** The level that opens the mechanics growing from one. */
  after: 1,
  /** The first steps of the tree, new to a career from before 2.4.0-rc.15: a level when his attribute is there, one more every `per` points over it. */
  old: { ids: ["aerial", "dribble"], per: 8 } as { ids: readonly MechId[]; per: number },
  /** Share of a programme's growth that goes to the mechanic's own attribute besides. */
  growth: 0.12,
  /** Points an RLCS or amateur series gives to the mechanic he practises. */
  series: 0.1,
  /** From this level one of them can be his signature move. */
  signature: 3,
} as const;

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

export type CupId = "duel" | "duo" | "local" | "community" | "open" | "contender" | "rising" | "finals" | "invite";
export interface CupDef {
  id: CupId;
  teams: 8 | 16;
  /** Mean strength of the field and its spread. */
  level: number;
  spread: number;
  bo: 3 | 5 | 7;
  prize: number;
  points: number;
  xp: number;
}
export const CUPS: Record<CupId, CupDef> = {
  duel: { id: "duel", teams: 8, level: 48.5, spread: 3, bo: 3, prize: 40, points: 0, xp: 0.45 },
  duo: { id: "duo", teams: 8, level: 51, spread: 3, bo: 3, prize: 60, points: 0, xp: 0.45 },
  local: { id: "local", teams: 8, level: 52, spread: 4, bo: 3, prize: 150, points: 8, xp: 0.8 },
  community: { id: "community", teams: 8, level: 59, spread: 4, bo: 3, prize: 420, points: 18, xp: 0.9 },
  open: { id: "open", teams: 16, level: 63, spread: 5.5, bo: 5, prize: 900, points: 40, xp: 1 },
  contender: { id: "contender", teams: 8, level: 69, spread: 4, bo: 5, prize: 1500, points: 48, xp: 1.05 },
  rising: { id: "rising", teams: 8, level: 66, spread: 4, bo: 5, prize: 1200, points: 45, xp: 1.1 },
  finals: { id: "finals", teams: 8, level: 69, spread: 4, bo: 5, prize: 4500, points: 120, xp: 1.3 },
  invite: { id: "invite", teams: 8, level: 83, spread: 4, bo: 5, prize: 12000, points: 0, xp: 1 },
};
export const PC_CUPS = {
  /** Amateur level against the main regions. */
  regionShift: { NA: 0, EU: 0.5, SAM: 0, MENA: -1.5, OCE: -3, APAC: -4.5, SSA: -6 } as Record<Region, number>,
  /** Amateur points that open the higher cups. */
  need: { duel: 0, duo: 0, local: 0, community: 16, open: 0, contender: 100, rising: 40, finals: 160, invite: 0 } as Record<CupId, number>,
  /** The amateur ranking: place = 1 + places × e^(-points / scale). */
  ranking: { places: 240, scale: 210 },
  keep: 0.7,
  /** How far under a cup his team may be and still be sent to it: the weekly ones, and the big ones. */
  reach: { weekly: 2, open: 4.5, rising: 6 },
} as const;

export type OfficialId = "qualifier" | "regional" | "major" | "worlds";
export const PC_OFFICIAL = {
  points: {
    regional: { 1: 20, 2: 16, 4: 12, 8: 8, 11: 4, 14: 3, 16: 2 },
    major: { 1: 32, 2: 26, 4: 20, 8: 14, 11: 7, 14: 5, 16: 4 },
  } as Record<"regional" | "major", Record<number, number>>,
  /** The team's prize by place. */
  prize: {
    qualifier: {},
    regional: { 1: 30000, 2: 20000, 4: 11000, 8: 6000, 11: 3000, 14: 2000, 16: 1500 },
    major: { 1: 100000, 2: 60000, 4: 32000, 8: 16000, 11: 9000, 14: 6000, 16: 5000 },
    worlds: { 1: 400000, 2: 200000, 4: 100000, 8: 50000, 11: 25000, 14: 18000, 16: 15000 },
  } as Record<OfficialId, Record<number, number>>,
  slots: { EU: 4, NA: 4, SAM: 2, MENA: 2, OCE: 2, APAC: 1, SSA: 1 } as Record<Region, number>,
  direct: 8,
  /** What a season point is worth in strength when the direct seats are given. */
  seedPoint: 0.25,
  /**
   * The favourite is studied: strength his opponents gain on each stage, plus a bit for
   * every RLCS title of the last twelve months. In full for a team of `studyFull` that is
   * `studyLead[1]` over its opponent; nothing under `studyFrom`, or `studyLead[0]` behind.
   * Keep the lead's span over the most a series can add, or a weaker opponent ends up stronger.
   */
  study: { qualifier: 0, regional: 10, major: 11, worlds: 10.8 } as Record<OfficialId, number>,
  studyFrom: 78,
  studyFull: 88,
  studyLead: [-4, 10] as readonly [number, number],
  studyTitle: 0.35,
  studyTitles: 2.8,
  /** Best of, in the Swiss and in the playoffs. */
  bo: { qualifier: [3, 3], regional: [5, 7], major: [5, 7], worlds: [5, 7] } as Record<OfficialId, [number, number]>,
  xp: { qualifier: 1.05, regional: 1.25, major: 1.7, worlds: 2 } as Record<OfficialId, number>,
  /** Mean strength of the unsigned teams in an Open Qualifier. */
  amateur: { level: 69, spread: 3.5 },
} as const;

// ---------------------------------------------------------------------------
// The world
// ---------------------------------------------------------------------------

/** People who start following after an event the user wins, and the share of it by place. */
export const PC_FANS = {
  win: { duel: 5, duo: 6, local: 9, community: 26, open: 150, contender: 160, rising: 240, finals: 650, invite: 1600, qualifier: 260, regional: 2800, major: 11000, worlds: 40000 } as Record<
    CupId | OfficialId,
    number
  >,
  place: { 1: 1, 2: 0.62, 4: 0.4, 8: 0.2, 11: 0.12, 14: 0.08, 16: 0.06 } as Record<number, number>,
  /** Prospect points and cup money by place. */
  points: { 1: 1, 2: 0.6, 4: 0.34, 8: 0.1, 16: 0.05 } as Record<number, number>,
  prize: { 1: 1, 2: 0.5, 4: 0.22, 8: 0, 16: 0 } as Record<number, number>,
  mvp: 0.35,
  /** Share of the followers an RLCS event adds just by being seen. */
  seen: 0.006,
} as const;

/** Reputation, 0 to 100: what a result adds, by place as the fans, before what he already has slows it. */
export const PC_REP = {
  win: { duel: 0.2, duo: 0.2, local: 0.5, community: 1.1, open: 3.5, contender: 3, rising: 4, finals: 6, invite: 6, qualifier: 3, regional: 9, major: 18, worlds: 30 } as Record<CupId | OfficialId, number>,
  mvp: 0.3,
  /** Every year some of it is forgotten. */
  keep: 0.86,
  award: 5,
  nominee: 1.5,
} as const;

export const PC_SCENE = {
  perRegion: 16,
  /** Overall of the generated orgs' players, best org to worst, by region. */
  fill: {
    NA: [79, 72],
    EU: [80, 73],
    SAM: [77, 70],
    MENA: [78, 67],
    OCE: [77, 65],
    APAC: [75, 62],
    SSA: [73, 58],
  } as Record<Region, readonly [number, number]>,
  /** The level each region's best eight keep once the real rosters end (yearly pull towards it). */
  anchor: { NA: 88, EU: 90, SAM: 85, MENA: 87, OCE: 82, APAC: 80, SSA: 77 } as Record<Region, number>,
  anchorPull: 0.35,
  grow: [
    [15, 3],
    [17, 2.2],
    [19, 1.3],
    [21, 0.6],
    [23, 0],
    [25, -0.7],
    [27, -1.6],
    [29, -2.6],
  ] as readonly (readonly [number, number])[],
  retire: [
    [25, 0.05],
    [27, 0.16],
    [29, 0.35],
    [31, 0.65],
  ] as readonly (readonly [number, number])[],
  transfers: 0.3,
  /** The rival's overall by season. */
  rival: [53, 63, 71, 78, 83, 87, 90, 91.5, 92.5, 93, 93, 92, 91, 89.5, 88],
  rivalSpread: 1.8,
} as const;

// ---------------------------------------------------------------------------
// Teams and contracts
// ---------------------------------------------------------------------------

export type TeamFocus = "attack" | "defence" | "rotation";
export const TEAM_FOCUS: readonly TeamFocus[] = ["attack", "defence", "rotation"];

export const PC_TEAM = {
  chemStart: { trio: 38, indie: 34, org: 34 },
  chemScrim: 4,
  chemTeam: 3,
  chemEvent: 1.6,
  /** Chemistry gets harder to add the more there is, and cools a little every week without work. */
  chemTop: 110,
  chemPer: 60,
  chemRest: 40,
  chemCool: 0.04,
  /** With this chemistry a lineup stays together from one season to the next; each change costs some. */
  together: 75,
  changeChem: 12,
  /** The three things a team works on: where they start, what a session on one gives, the scrims' share, and what a week takes. */
  prep: { start: 30, focus: 15, other: 3, scrim: 5, decay: 0.91 },
  /** Following the scrims' correction plan. */
  planBonus: 0.35,
  trustStart: 50,
  /** Under this a starter is benched at the next window; over `promote` a reserve starts. */
  bench: 30,
  promote: 66,
  subStart: 0.3,
  mateGrow: 0.05,
  /** A group of friends does not hold a world star: the ceiling of its players, and who gets signed away. */
  trioCeiling: 78,
  poachFrom: 72,
  poach: 0.4,
  scrims: 3,
  /** A bootcamp: weeks of wage, a floor, weeks between two, and what it is worth against a team session. */
  /** A session with one mate: what he grows, the chemistry, and the share of the team's own session on the three parts. */
  duo: { grow: 0.45, chem: 5, prep: 0.35 },
  /** Another player in the place of a mate, in a team without a club: weeks between two, and the chemistry it costs. */
  /** `spare`: the week proposes it only when he has this many times its price. */
  camp: { spare: 6, wages: 1.5, floor: 1500, gap: 8, prep: 16, chem: 9, growth: 1.7 },
  /** Opponents of a scrim against his own team, by the level asked for. */
  scrimGap: { even: 0, up: 3.5 },
} as const;

/** What a club brings, by how strong it is. */
export const PC_ORG = {
  tiers: [0, 77, 83, 88.5],
  /** Structure bonus to everything he trains, and the setup it lends (a level of each item). */
  facility: [0.05, 0.08, 0.12, 0.16],
  gear: [1, 2, 3, 4],
  /** Reputation from which a club of each tier calls. */
  rep: [12, 22, 36, 52],
  /** Weekly wages paid when the season's goal is met, and the trust it moves. */
  goalWages: 8,
  goalTrust: [12, -14],
  /** Share of the weekly wage paid for every series won in an RLCS event. */
  winBonus: 0.12,
} as const;
export type ObjectiveId = "regional" | "regional8" | "regional4" | "major" | "major8" | "major4";
/** The season's goal by tier, for a region with this many seats at a Major (a small region asks for less travel). */
export const OBJECTIVES: Record<ObjectiveId, { kind: OfficialId; place: number }> = {
  regional: { kind: "regional", place: 16 },
  regional8: { kind: "regional", place: 8 },
  regional4: { kind: "regional", place: 4 },
  major: { kind: "major", place: 16 },
  major8: { kind: "major", place: 8 },
  major4: { kind: "major", place: 4 },
};
export const OBJECTIVE_OF: readonly ObjectiveId[] = ["regional", "regional8", "major", "major4"];

export const PC_OFFERS = {
  /** Weekly wage from the player's value (linear between the points). */
  wage: [
    [60, 120],
    [66, 220],
    [72, 380],
    [78, 760],
    [83, 1500],
    [87, 2800],
    [91, 5200],
    [95, 9000],
    [99, 14000],
  ] as readonly (readonly [number, number])[],
  prizeShare: 0.3,
  starterMargin: 0.8,
  subMargin: -2.6,
  /** How far above his level a club may be and still call. */
  max: 3,
  weeks: 4,
  importFrom: 87,
  /** What clubs take off a player's value for his age, a year past `from`. */
  age: { from: 28, perYear: 0.7, max: 4.5 },
  /**
   * A renewal comes from this week of the contract's last season on, and asks for a level over the weakest of
   * his teammates: `warm` with the coach on his side, `cold` under `trust`, `missed` more after a goal missed.
   */
  renew: { week: 20, trust: 45, warm: -2.2, cold: 1, missed: 1.5, wage: 0.7 },
  /** Two goals missed in a row, under this trust and this close to the weakest: the club ends the contract and pays these weeks of wage. */
  release: { goals: 2, trust: 45, margin: 2.5, wages: 6 },
  /** At fourteen a club may sign him for the year he turns fifteen: the value that takes. */
  promise: { value: 68 },
  /** Between windows a club may call a player of fifteen without one: his value, and the odds a week. */
  call: { value: 72, chance: 0.12 },
  counter: { base: 0.42, perPoint: 0.09, raise: 1.22 },
  /** The established lineup: his level, the cups behind him, and the odds a week. */
  indie: { value: 61, cups: 9, points: 60, weeks: 14, chance: 0.4, up: [1.5, 4], margin: [3, 16] },
  /** A club signs the whole lineup when its strength is this near the club's own. */
  whole: 2.5,
  /**
   * With a contract that goes on (PC152): a club whose three would be this much stronger with him calls `chance` of the
   * windows. With none left to climb to, one about as good as his (`near` under it) may still try with money: `raise` times
   * what he earns, at least.
   */
  move: { margin: 0.4, chance: 0.7, near: 1.2, starChance: 0.4, raise: 1.3 },
  /** The chance of a second one at the same time (PC143). */
  second: 0.4,
  agent: 0.35,
} as const;

// ---------------------------------------------------------------------------
// Money, fans, home
// ---------------------------------------------------------------------------

export type GearId = "controller" | "monitor" | "pc" | "net" | "screen2" | "chair" | "studio" | "center" | "home";
export interface GearDef {
  price: readonly number[];
  /** What a level gives (each item its own thing, see the copy). */
  step: readonly number[];
  /** Chapter that puts each level on sale. */
  chapter: readonly number[];
  /** A club lends this one. */
  club?: true;
}
export const GEAR: Record<GearId, GearDef> = {
  /** Practice points of the mechanics. */
  controller: { price: [0, 60, 320, 1500, 7000, 26000], step: [0, 0.06, 0.12, 0.18, 0.23, 0.27], chapter: [1, 2, 2, 4, 5, 6], club: true },
  /** Consistency and defence training. */
  monitor: { price: [0, 110, 480, 2400, 11000, 38000], step: [0, 0.05, 0.09, 0.13, 0.16, 0.18], chapter: [1, 2, 3, 4, 5, 6], club: true },
  /** Everything he trains. */
  pc: { price: [0, 240, 1100, 4800, 18000, 60000], step: [0, 0.03, 0.06, 0.09, 0.12, 0.14], chapter: [1, 2, 3, 4, 5, 6], club: true },
  /** What ranked and scrims teach. */
  net: { price: [0, 90, 700, 3500], step: [0, 0.05, 0.09, 0.12], chapter: [1, 2, 3, 5], club: true },
  /** Replays, and the opponent's style known before game 1. */
  screen2: { price: [0, 260, 2600], step: [0, 0.12, 0.25], chapter: [1, 3, 5], club: true },
  /** Energy spent. */
  chair: { price: [0, 130, 650, 3200, 12000], step: [0, 0.04, 0.08, 0.12, 0.15], chapter: [1, 2, 3, 4, 6] },
  /** Content: the first level opens it, the others pay more. */
  studio: { price: [0, 900, 8000, 45000], step: [0, 0, 0.3, 0.6], chapter: [1, 3, 5, 6] },
  /** His own training centre. */
  center: { price: [0, 220000, 700000, 1800000], step: [0, 0.06, 0.1, 0.13], chapter: [1, 6, 7, 7] },
  /** Energy a rest gives back, and comfort. */
  /** Not for sale (PC135): each chapter moves him. */
  home: { price: [0, 0, 0, 0, 0, 0], step: [0, 0.06, 0.12, 0.18, 0.24, 0.3], chapter: [1, 2, 3, 4, 5, 6] },
};
export const GEAR_IDS = Object.keys(GEAR) as GearId[];
/** The setup's tier shown for the room: Basic, Competitive, Professional, Performance. */
export const SETUP_TIERS = [0, 6, 14, 23] as const;

/** Things for his life: comfort, never overall. The dearest also add a little to what a chair or a home gives (`adds`). */
export type LuxId = "poster" | "lights" | "sofa" | "dog" | "arcade" | "gym" | "car" | "trophies" | "sports" | "spa" | "jet" | "yacht";
export const LUX: Record<LuxId, { price: number; comfort: number; chapter: number; age?: number; home?: number; adds?: Partial<Record<GearId, number>> }> = {
  poster: { price: 25, comfort: 1.5, chapter: 3 },
  lights: { price: 90, comfort: 2, chapter: 3 },
  sofa: { price: 420, comfort: 2.5, chapter: 3 },
  dog: { price: 900, comfort: 4, chapter: 4 },
  arcade: { price: 3800, comfort: 2.5, chapter: 4 },
  gym: { price: 14000, comfort: 3, chapter: 5 },
  car: { price: 32000, comfort: 2, chapter: 5, age: 16 },
  trophies: { price: 60000, comfort: 2.5, chapter: 6 },
  sports: { price: 260000, comfort: 3, chapter: 6, age: 18 },
  spa: { price: 650000, comfort: 3, chapter: 7, home: 4, adds: { home: 0.04 } },
  jet: { price: 4_000_000, comfort: 3, chapter: 7, age: 18, home: 4, adds: { chair: 0.04 } },
  /** Also makes the week off cheap (`YACHT_TRIP`). */
  yacht: { price: 9_000_000, comfort: 4, chapter: 7, age: 18, home: 5 },
};
/** A week off on his own boat: the share of the price he still pays, and the mood it adds. */
export const YACHT_TRIP = { price: 0.25, mood: 8 } as const;
export const LUX_IDS = Object.keys(LUX) as LuxId[];
/** Comfort of each home, by its level. */
export const HOME_COMFORT = [0, 3, 6, 9, 11, 13] as const;

export type StaffId = "agent" | "mechCoach" | "analyst" | "creator" | "performance";
export const STAFF: Record<StaffId, { wage: number; chapter: number }> = {
  agent: { wage: 90, chapter: 4 },
  mechCoach: { wage: 220, chapter: 5 },
  analyst: { wage: 240, chapter: 5 },
  creator: { wage: 200, chapter: 5 },
  performance: { wage: 420, chapter: 6 },
};
export const STAFF_IDS = Object.keys(STAFF) as StaffId[];
export const STAFF_FX = { mechCoach: 0.2, analyst: 0.18, performance: 0.15, creator: 0.2, agent: 0.1 } as const;

export type TripId = "family" | "beach";
export const TRIPS: Record<TripId, { price: number; energy: number; mood: number; wages: number }> = {
  /** Price grows with the wage (`wages` weeks of it). */
  family: { price: 70, energy: 25, mood: 12, wages: 0.3 },
  beach: { price: 420, energy: 55, mood: 22, wages: 0.8 },
};

export const PC_LIFE = {
  /** Money of a content block: base + fans ^ power × rate. */
  contentBase: 14,
  contentPower: 0.72,
  contentRate: 0.55,
  contentFans: 0.028,
  contentFansFlat: 14,
  /** Followers stop pouring in as he nears this many. */
  fansTop: 4_000_000,
} as const;

/** Sponsors: a deal with a goal, on the career's own calendar. Invented brands. */
export type BrandId = "voltway" | "driftcola" | "keystroke" | "halcyon" | "loopwear" | "orbitel" | "peakfuel" | "northseat";
export const BRANDS: Record<BrandId, { name: string; from: number }> = {
  northseat: { name: "Northseat", from: 0 },
  loopwear: { name: "Loopwear", from: 0 },
  keystroke: { name: "Keystroke", from: 0 },
  driftcola: { name: "Drift Cola", from: 25 },
  halcyon: { name: "Halcyon Audio", from: 25 },
  peakfuel: { name: "Peakfuel", from: 45 },
  orbitel: { name: "Orbitel", from: 60 },
  voltway: { name: "Voltway", from: 60 },
};
export type DealGoal = "series" | "content" | "top8" | "goals";
export const PC_DEALS = {
  /** Deals at the same time, by chapter. */
  slots: { 4: 1, 5: 1, 6: 2, 7: 3 } as Record<number, number>,
  chance: 0.3,
  /** The chance of a second brand beside the first. */
  second: 0.3,
  /** Long enough that the brands write two or three times a season, not every month. */
  weeks: [18, 30],
  /** Weekly pay: fans ^ power × rate, and what the reputation adds. */
  power: 0.6,
  rate: 0.9,
  base: 25,
  rep: 0.018,
  /** Weeks of pay for meeting the goal, by how hard it is. */
  bonus: { series: 8, content: 6, top8: 14, goals: 8 } as Record<DealGoal, number>,
  stand: 6,
} as const;

/** Fictional ventures of the endgame: a price, what a split pays back and how much it swings. */
export type BizId = "channel" | "brand" | "arena" | "academy" | "circuit";
export const BIZ: Record<BizId, { price: readonly [number, number, number]; pays: number; swing: number; rep: number }> = {
  channel: { price: [40000, 120000, 320000], pays: 0.09, swing: 0.15, rep: 45 },
  brand: { price: [90000, 260000, 700000], pays: 0.1, swing: 0.45, rep: 55 },
  arena: { price: [250000, 600000, 1500000], pays: 0.075, swing: 0.2, rep: 60 },
  academy: { price: [300000, 800000, 2000000], pays: 0.06, swing: 0.1, rep: 65 },
  /** His own tournament: the dearest and the slowest to pay back. */
  circuit: { price: [2_000_000, 4_500_000, 9_000_000], pays: 0.055, swing: 0.3, rep: 75 },
};
export const BIZ_IDS = Object.keys(BIZ) as BizId[];

// ---------------------------------------------------------------------------
// Traits and origins
// ---------------------------------------------------------------------------

export type TraitId =
  | "fastLearner"
  | "ironSchedule"
  | "nightOwl"
  | "lanHeart"
  | "iceVeins"
  | "crowdFavourite"
  | "shotCaller"
  | "goodSleeper"
  | "labRat"
  | "student"
  | "bigGame"
  | "comeback"
  | "negotiator"
  | "durable"
  | "showman"
  | "quickStart"
  | "closer"
  | "adaptable";
export const TRAITS: readonly TraitId[] = [
  "fastLearner",
  "ironSchedule",
  "nightOwl",
  "lanHeart",
  "iceVeins",
  "crowdFavourite",
  "shotCaller",
  "goodSleeper",
  "labRat",
  "student",
  "bigGame",
  "comeback",
  "negotiator",
  "durable",
  "showman",
  "quickStart",
  "closer",
  "adaptable",
];
export const TRAIT_FX = {
  fastLearner: 0.08,
  ironSchedule: 0.1,
  nightOwl: 0.3,
  lanHeart: 1.4,
  iceVeins: 1.2,
  crowdFavourite: 0.25,
  shotCaller: 0.9,
  goodSleeper: 0.2,
  labRat: 0.2,
  student: 0.25,
  bigGame: 1.2,
  comeback: 1.4,
  negotiator: 0.15,
  durable: 0.3,
  showman: 0.4,
  quickStart: 1.2,
  closer: 1.6,
  adaptable: 0.5,
} as const satisfies Record<TraitId, number>;

export type OriginId = "grinder" | "prodigy" | "student" | "creator";
export const ORIGINS: Record<OriginId, { mmr?: number; stat?: Partial<Record<StatKey, number>>; fans?: number; ranked?: number; mech?: number; replay?: number; content?: number }> = {
  grinder: { mmr: 35, ranked: 0.15 },
  prodigy: { stat: { mechanics: 3 }, mech: 0.15 },
  student: { stat: { experience: 3 }, replay: 0.2 },
  creator: { fans: 40, content: 0.25 },
};

// ---------------------------------------------------------------------------
// Idle
// ---------------------------------------------------------------------------

const MINUTE = 60_000;
/** The time away (PC39): he trains and plays ranked in real time, many games, each worth little. */
export const PC_IDLE = {
  gameMs: 12 * MINUTE,
  trainMs: 30 * MINUTE,
  /** Ranked games between two trainings when he does both. */
  games: 5,
  /** Under this there is nothing to tell; past the cap he sleeps. */
  minMs: 30 * MINUTE,
  capMs: 12 * 60 * MINUTE,
  /** What Home promises: a night. */
  nightMs: 8 * 60 * MINUTE,
  /** What the first hour teaches, in blocks of the week, and what is left of it an hour later. */
  hour: 0.85,
  fall: 0.85,
  /** A full absence halves what the next one teaches; a week of the career gives `back` of it. Never under `least`. */
  again: 0.5,
  back: 0.06,
  least: 0.04,
  /**
   * With the page open he goes on by himself, on screen: a game moves what one
   * of those does (`PC_RANKED.alone`), and takes `pace` times what one of his own sessions takes on
   * screen (`PC_SCORE`). What it teaches goes by the hour, as with the page closed.
   */
  live: { /** A page nobody touches for this long: he goes on by himself. */ quietMs: 60_000, trainMs: 75_000, games: 3, pace: 4, keep: 8 },
} as const;

/** Ranked, scrims and trials on screen: the scoreboard and the clock, no pitch. Real time of a game at each speed, and the breath before the next. */
export const PC_SCORE = {
  gameMs: 12_000,
  overtimeMs: 2_500,
  restMs: 2_000,
  speeds: [1, 2, 4],
} as const;

/** His inbox (PC90): how many letters it keeps. */
export const PC_MAIL = { keep: 40 } as const;

/**
 * The chats (PC126, PC152). `keep` lines and `threads` people. On a Monday, `gap` weeks at least after the last word from
 * anybody, a `chance` that somebody writes; `moment` when something of `big` weight has just happened. The same subject
 * not before `again` weeks. The guide: `space` blocks between two lessons (`soon` in the first chapter), over after the
 * chapter `guideTill`; `late`: the week he speaks of training to somebody who has done none; `lead`: how many before he
 * writes about anything else.
 */
export const PC_CHAT = { keep: 30, threads: 7, chance: 0.2, moment: 0.5, big: 6, gap: 4, again: 60, soon: 4, space: 12, guideTill: 4, lead: 3, late: 3 } as const;

/** What makes one of his goals the one to post (PC150): a mechanic, an overtime, a winner near the end. */
export const PC_CLIP = { keep: 4, mech: 2, overtime: 3, winner: 2, lastSeconds: 45 } as const;

/**
 * His posts (PC137), one a week at most, `shown` to pick from. `fans` + `pct` of the followers, times the `tier` it lands
 * on (quiet, usual, viral); `later`: settled on the pitch with `end`. `patience`: weeks a word about the rival waits for him.
 */
const POST = { fans: 4, pct: 0.004, rep: 0, mood: 0, chem: 0, trust: 0, later: false };
export const PC_SOCIAL = {
  shown: 3,
  keep: 12,
  thanks: 200,
  viral: 0.12,
  quiet: 0.24,
  perForm: 0.02,
  tier: [0.35, 1, 4],
  likes: 0.07,
  patience: 20,
  /** What it reaches by what goes with the words. */
  with: { none: 0.9, photo: 1, clip: 1.12 },
  /** Answers under other people's posts (PC154): the kind one and the funny one, one a week that counts. `liked`: how many likes are remembered. */
  reply: { rep: 0.2, fans: 2, pct: 0.002, mood: 1, liked: 60, keep: 20 },
  posts: {
    win: { ...POST, fans: 10, pct: 0.012, rep: 0.3, mood: 2 },
    learn: { ...POST, rep: 0.4, mood: 5 },
    call: { ...POST, fans: 8, pct: 0.012, later: true },
    rival: { ...POST, fans: 9, pct: 0.014, rep: -0.3, later: true },
    clip: { ...POST, fans: 9, pct: 0.008 },
    team: { ...POST, chem: 3 },
    thanks: { ...POST, pct: 0.006, rep: 0.4, mood: 2 },
    setup: { ...POST, fans: 6, pct: 0.006 },
    rant: { ...POST, fans: 10, pct: 0.018, rep: -1.2, mood: 3, trust: -4 },
    day: { ...POST, fans: 3, pct: 0.003, mood: 2 },
  } as Record<PostId, typeof POST>,
  end: { won: { fans: 14, pct: 0.02, rep: 1, mood: 4, trust: 1 }, lost: { fans: -4, pct: -0.012, rep: -1, mood: -5, trust: -2 } },
  /** The reputation each name in the scene starts at. */
  rep: [0, 5, 15, 30, 50, 70, 88],
} as const;

/**
 * What he records with a studio (PC139): what each kind pays and brings of a session's money and followers, and the
 * reputation. `every`: weeks between two days of it in a week nobody planned, by the studio's level.
 */
export const PC_CONTENT = {
  kinds: { live: { money: 1.35, fans: 0.65, rep: 0 }, video: { money: 0.8, fans: 1.45, rep: 0 }, guide: { money: 0.8, fans: 0.7, rep: 0.5 } } as Record<ContentKind, { money: number; fans: number; rep: number }>,
  every: [0, 2, 2, 2],
  /** Topics on the page, and what one people talk about and one he has just done are worth. */
  shown: 3,
  hot: 1.3,
  again: 0.7,
  /** How it goes: quiet, as usual or everywhere. The mean of the three is 1, whatever the subject risks. */
  odds: [0.27, 0.87],
  swing: { safe: [0.8, 1, 1.4], usual: [0.6, 1, 1.85], bold: [0.35, 1, 2.4] },
  luck: 0.08,
  /** What each subject is good for. */
  topics: {
    cup: { money: 1, fans: 1.1, swing: "usual" },
    stage: { money: 1.2, fans: 0.95, swing: "usual" },
    move: { money: 0.9, fans: 1.05, swing: "safe" },
    friend: { money: 1, fans: 1.05, swing: "usual" },
    team: { money: 0.95, fans: 1.1, swing: "safe" },
    rival: { money: 0.9, fans: 1.2, swing: "bold" },
    fans: { money: 1.15, fans: 0.9, swing: "safe" },
    car: { money: 1, fans: 1, swing: "bold" },
    setup: { money: 1.2, fans: 0.8, swing: "usual" },
  } as Record<ContentTopic, { money: number; fans: number; swing: "safe" | "usual" | "bold" }>,
  /** Blocks of the week until it is out and pays (PC145): some four days. */
  wait: 2,
  views: { base: 40, fans: 0.45 },
  keep: 12,
} as const;
export type ContentTopic = "cup" | "stage" | "move" | "friend" | "team" | "rival" | "fans" | "car" | "setup";

/** What other people post (PC142): how many weeks back, how many a week about the news and about nothing. */
export const PC_FEED = { pal: 0.45, trends: 5, weeks: 3, news: 3, fun: 2, likes: { news: [30, 4000], fun: [2, 900] } } as const;

/** The tournaments kept with their bracket (PC132): Majors and Worlds, and the rest. */
export const PC_SHOW = { big: 6, rest: 4 } as const;

/** The games inside the week's events (PC134): how far each opponent is from his own level; the others play at theirs. */
export const PC_STORY_GAME = { fan: -6, kid: -4, cousin: -9, bot: 5, same: 0.5, older: 2, crew: -3, club: 0, proMost: 6 } as const;

/** The friend who called him to play (PC84). */
export const PC_FRIEND = {
  /** His overall by season. */
  overall: [58, 64.5, 70, 75, 79, 82, 84.5, 86, 87, 87.5, 87.5, 87, 86, 85, 83.5],
  spread: 1.2,
  /** The week of the career he joins a team of his own. */
  joins: 7,
  /** His team plays the cups up to this far over his level, and is there this often: always until they have met. */
  reach: 4,
  chance: 0.4,
  /** The opening game: how many are drawn to find a close win he has a hand in, and how many more for any win. */
  draws: 60,
  drawsMax: 600,
} as const;

/** The trials with teams before he is Champion: the weeks of the career they call, and the rating that keeps the seat for him. */
export const PC_TRIAL = {
  weeks: [3, 6, 11],
  gap: 3,
  games: 2,
  need: 6.4,
  /** Weeks they think about it before they write. */
  answer: 1,
  enough: 2,
  /** The two he would play with, against him. */
  mates: [2, 0.6],
} as const;

/**
 * The community's cups of one and of two: a little harder each time he wins one, and never under his own level by more
 * than `under`. Without a team they are his weekends, in turn. With one they are on a weeknight, `side.every` weeks
 * apart, whatever the weekend holds (`side.pro`: with a club). The 2v2 is always beside his friend.
 */
export const PC_DUEL = {
  first: 1,
  every: 2,
  perTitle: 2,
  most: 8,
  under: 1.5,
  /** Prize times this for every point of level over the first one, up to `prizeMax` times. */
  prizeLevel: 0.12,
  prizeMax: 8,
  side: { every: 2, pro: 4, /** The block of the week it takes the place of (1: Wednesday and Thursday). */ step: 1 },
} as const;

export const PC_STORY = {
  /** The first chapter has less going on, so more happens. */
  first: { chance: 0.55, gap: 2 },
  /** From this chapter on practice alone would be the same week again and again (PC153). */
  late: { from: 5, chance: 0.5, gap: 2 },
  /** Chance a week brings something, once the gap since the last one has passed. */
  chance: 0.34,
  gap: 3,
  /** Weeks before the same one may come back. */
  again: 60,
  /** The clubs of his region a story may be about: the best ones. */
  cast: 5,
} as const;

export const PC_SEASON = {
  traits: 3,
  maxTraits: 8,
  restEnergy: 40,
  /** What a season's points and a match rating are worth when the awards are voted. */
  awardPoint: 0.06,
  awardRating: 3.2,
  /** A title, by the size of the event (PC113). */
  awardTitle: { regional: 0.7, major: 1.2, worlds: 3.5 },
  /** The MVP of a Regional (for the awards of the region), and of a Major or Worlds. */
  awardMvp: [0.5, 1],
  nominees: 4,
  /** The season's rating of those nobody watched, fitted to his own seasons in the match engine: at `ovr` with `points`, by each point more of either, and how far a year may swing. His teammates played his games: theirs starts from his, and swings by `mates`. */
  rating: { at: 6.34, ovr: 88, points: 40, byOvr: 0.02, byPoint: 0.0031, swing: 0.25, mates: 0.15 },
} as const;

/** The MVP of an event: the ratings of those nobody watched, fitted to the match engine, and what a place adds to a vote. */
export const PC_MVP = {
  won: 7.42,
  lost: 5.27,
  /** By point of level over the opponents. */
  gap: 0.01,
  /** How much a single game swings. */
  spread: 0.9,
  place: { 1: 0.45, 2: 0.15 } as Record<number, number>,
  /** Places that count, and names on the list. */
  from: 8,
  rows: 5,
} as const;

/** The newsroom. */
export const PC_WIRE = {
  /** Notes kept in the save, stories on the page, and how old one may be, in weeks. */
  keep: 16,
  show: 24,
  weeks: 12,
  /** Strength between two teams for a surprise. */
  upset: 4.5,
  /** Moves and new lineups told when a season opens. */
  moves: 4,
  lineups: 3,
  /** What his region counts for over the world, in overall. */
  home: 4,
  /** A story about him weighs `min` of its weight when nobody knows him, all of it at the top. */
  fame: { min: 0.4, star: 45 },
  /** The stories that stop the day on screen: for how many weeks one is still news, and the cups whose title is one. */
  breaking: { weeks: 1, cups: ["finals"] as readonly string[] },
  /**
   * The market and the talk of the scene (`press.ts`). `stars`: the players and `places` the clubs whose moves shake
   * it; `solo`: the players who are the story by themselves; `top`: the clubs whose exit does. The rest are weeks: the two bombs, what comes after them, RLCS X's
   * favourite (`first`), the name everybody is after (`gift`: the overall it will arrive with) and the rumour.
   */
  market: { stars: 10, solo: 3, places: 10, top: 4, weeks: [1, 2] as readonly number[], later: [3, 4] as readonly number[], first: 2, prodigy: 14, gift: 88, rumour: 32 },
  /** A Major is news at home for every region but the one that wins most of them. */
  usual: "EU",
  /** What a bomb weighs over the same story about somebody else. */
  big: 2.2,
  /** What a week takes from a story when the front page is picked. */
  fade: 14,
  weight: {
    result: 34, upset: 27, mvp: 20, through: 20, eve: 32, soon: 24, cupEve: 16, window: 14, opening: 34, race: 18, world: 16, rising: 13, ladder: 10,
    move: 16, lineup: 22, relocate: 24, exit: 24, prodigy: 30, rumour: 28, worldsOff: 90, rivalMove: 24, rivalWin: 30, duel: 28, award: 26, mateMove: 26, poached: 28, shortlist: 60, meShortlist: 90,
    meResult: 44, meUpset: 40, meMvp: 46, meSigned: 44, meLeft: 26, meSeat: 28, meLadder: 26, meEligible: 36, meAward: 54, meRecord: 18, meTryout: 24, meName: 30, meBoard: 24,
  } satisfies Record<WireKind, number>,
  /** The bigger the stage, the bigger the story. */
  stage: { duel: 0.2, duo: 0.2, local: 0.5, community: 0.6, contender: 0.8, open: 0.9, rising: 0.95, invite: 1, finals: 1.05, qualifier: 0.85, regional: 1.1, major: 1.4, worlds: 1.8 } as Record<CupId | OfficialId, number>,
} as const;

/** The ambition of a season, one of three he picks at the end of the year before. Its prize goes to the attributes he is behind in, past what training still gives him. */
export type AmbitionId = "worldTitle" | "twoMajors" | "goldenBoost" | "oneMajor" | "threeRegionals" | "worldBest" | "ladderTop" | "goodYear" | "manyGoals" | "oneMind" | "moreFans" | "clubGoal";
export const AMBITIONS: Record<AmbitionId, { tier: 1 | 2 | 3; of: number }> = {
  worldTitle: { tier: 3, of: 1 },
  twoMajors: { tier: 3, of: 2 },
  goldenBoost: { tier: 3, of: 1 },
  oneMajor: { tier: 2, of: 1 },
  threeRegionals: { tier: 2, of: 3 },
  /** Among the first `of` of the world's list. */
  worldBest: { tier: 2, of: 5 },
  ladderTop: { tier: 2, of: 10 },
  goodYear: { tier: 1, of: 6.6 },
  manyGoals: { tier: 1, of: 150 },
  oneMind: { tier: 1, of: 80 },
  /** Per cent more followers. */
  moreFans: { tier: 1, of: 20 },
  clubGoal: { tier: 1, of: 1 },
};
export const AMBITION_IDS = Object.keys(AMBITIONS) as AmbitionId[];
export const PC_AMBITION = {
  age: 19,
  chapter: 5,
  /** By tier: attribute points in all, reputation and legacy. */
  points: [0, 1.5, 3, 6] as readonly number[],
  rep: [0, 1, 2, 4] as readonly number[],
  legacy: [0, 4, 10, 20] as readonly number[],
  /** Each point goes in steps of this to the lowest attribute. */
  step: 0.25,
  /** From here on a point is worth half: the last ones are the hardest. */
  hard: 97,
  /** Games the average of a good year needs. */
  games: 40,
  /** Above this nobody counts new followers. */
  fansTop: 2_000_000,
} as const;

/**
 * The world's list of the season's best. The `nominees` are announced in week `week`, after the last Major and before Worlds, and only they can
 * win; the night calls the first `stage` of them. `games`: what he has to play in a season to be in the vote.
 */
export const PC_GOLDEN = { places: 20, nominees: 10, week: 33, stage: 3, keep: 24, games: 12 } as const;

/**
 * The best attacker and the best defender: goals or saves a game (`worth` a point of the vote each), and the season itself at `season` of its
 * weight. Those nobody watched get theirs from `at` at 90 overall, `byOvr` a point more, `lean` for how they play and `swing`, as the match engine gives him.
 */
export const PC_SIDES = {
  worth: 20,
  season: 0.35,
  attacker: { at: 0.68, byOvr: 0.013, swing: 0.1, lean: { mechanical: 0.05, icecold: 0.05, playmaker: 0.02, allround: 0, veteranmind: -0.02, anchor: -0.06 } as Record<ArchetypeId, number> },
  defender: { at: 0.77, byOvr: 0.012, swing: 0.1, lean: { anchor: 0.08, veteranmind: 0.04, allround: 0.01, playmaker: 0, icecold: -0.02, mechanical: -0.03 } as Record<ArchetypeId, number> },
} as const;

export const PC_LEGACY = {
  worlds: 120,
  major: 45,
  regional: 14,
  finals: 6,
  cup: 1,
  mvp: 10,
  season: 1,
  /** Legacy tiers, from the first. */
  tiers: [0, 20, 60, 160, 400, 900, 1800],
} as const;

// ---------------------------------------------------------------------------
// The coach and the scouts
// ---------------------------------------------------------------------------

export type AskKind = "team" | "trains" | "wins" | "rating" | "mech" | "top8" | "goals" | "saves" | "assists";
export const PC_ASKS = {
  trust: 7,
  missed: -4,
  money: 40,
  wages: 0.5,
  rep: 0.6,
  /** All three. */
  allMood: 8,
  allEnergy: 12,
} as const;

export const PC_SCOUT = {
  shown: 4,
  rating: 7,
  ratingGames: 8,
  level: 50,
  perPoint: 8,
  ratingPts: 20,
  repPts: 30,
  open: 60,
  cooldown: 6,
  games: 3,
  /** Mean rating of the day that earns the contract. */
  need: 6.7,
  dreamFans: 0.1,
} as const;

/** What closing a goal of the chapter gives. */
/** What a goal gives, and what closes a chapter: `move` is what the next place costs, by the chapter it closes (PC140). */
export const PC_PATH = {
  energy: 12,
  mood: 4,
  asks: 4,
  noticed: 25,
  move: { 1: 60, 2: 300, 3: 1500, 4: 8000, 5: 40000 } as Record<number, number>,
  /** Chapter 7: the overall of the best there have been. */
  overall: 95,
  /** Chapter 8, the last he plays: what a whole career adds up to. */
  last: { worlds: 4, majors: 8, boosts: 3, regionals: 25 },
  /** What a retired career is in: after the last chapter, with no goals. */
  retired: 9,
} as const;
