/**
 * Player Career: every tunable number of the mode (docs/PLAYER-CAREER.md).
 *
 * Kept out of `balance.ts` on purpose (PC13): a change there bumps
 * BALANCE_VERSION, which marks every duel link stale, and nothing here touches
 * the draft or the manager career.
 */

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
  /** RLCS events open at this age; an academy may sign a year earlier. */
  rlcsAge: 15,
  academyAge: 14,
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
  finals: 34,
  worlds: 35,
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
  money: 60,
  fans: 12,
  mmr: 760,
  nameMin: 2,
  nameMax: 14,
} as const;

export const PC_DIFFICULTY = {
  easy: { train: 1.14, rivals: -2, money: 1.2, offers: 1.5 },
  normal: { train: 1, rivals: 0, money: 1, offers: 0 },
  hard: { train: 0.9, rivals: 1.8, money: 0.85, offers: -1.5 },
} as const;

export const PC_GROWTH = {
  /** Points a training block gives at 50, before every multiplier. */
  base: 0.6,
  /** gain × ((99 - v) / 49) ^ curve. */
  curve: 1.26,
  floor: 0.016,
  /** From this age on, the multiplier of its row (the last row holds for the rest). */
  age: [
    [13, 1.08],
    [16, 1],
    [19, 0.94],
    [21, 0.8],
    [23, 0.62],
    [25, 0.45],
    [28, 0.3],
  ] as readonly (readonly [number, number])[],
  /** An archetype's two attributes learn faster. */
  affinity: 1.12,
  /** The share of a focused block that spills on the other five, split between them. */
  spill: 0.3,
  /** A balanced block ("all") spreads this much of a full block over the six. */
  balanced: 1.12,
  scrim: { experience: 0.34, consistency: 0.24, spread: 0.1 },
  vod: { experience: 0.42, defense: 0.12, clutch: 0.1 },
  ranked: { mechanics: 0.18, offense: 0.13, consistency: 0.13 },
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
  cost: { ranked: 13, train: 16, lab: 18, scrim: 13, vod: 6, stream: 9, rest: -34 } as Record<ActivityId, number>,
  weekly: 8,
  cup: 9,
  official: 14,
  /** The routine rests by itself under this. */
  autoRest: 28,
  /** Under this at the end of a week, a week out of action may come. */
  burnout: 8,
  burnoutChance: 0.5,
} as const;

export const PC_FORM = { max: 10, decay: 0.82, perRating: 2.6, expected: 6.7 } as const;

// ---------------------------------------------------------------------------
// The week
// ---------------------------------------------------------------------------

export type ActivityId = "ranked" | "train" | "lab" | "scrim" | "vod" | "stream" | "rest";
export const ACTIVITIES: readonly ActivityId[] = ["ranked", "train", "lab", "scrim", "vod", "stream", "rest"];

export type RoutineId = "grinder" | "balanced" | "athlete" | "lab" | "team" | "creator";
export const ROUTINES: Record<RoutineId, readonly [ActivityId, ActivityId, ActivityId]> = {
  balanced: ["train", "ranked", "rest"],
  grinder: ["ranked", "ranked", "rest"],
  athlete: ["train", "train", "rest"],
  lab: ["lab", "train", "rest"],
  team: ["scrim", "train", "rest"],
  creator: ["stream", "ranked", "rest"],
};

// ---------------------------------------------------------------------------
// Ranked
// ---------------------------------------------------------------------------

export const PC_RANKS = [
  { id: "gold-3", art: "gold", div: 3, min: 0 },
  { id: "platinum-1", art: "platinum", div: 1, min: 780 },
  { id: "platinum-2", art: "platinum", div: 2, min: 850 },
  { id: "platinum-3", art: "platinum", div: 3, min: 920 },
  { id: "diamond-1", art: "diamond", div: 1, min: 990 },
  { id: "diamond-2", art: "diamond", div: 2, min: 1070 },
  { id: "diamond-3", art: "diamond", div: 3, min: 1150 },
  { id: "champion-1", art: "champion", div: 1, min: 1230 },
  { id: "champion-2", art: "champion", div: 2, min: 1320 },
  { id: "champion-3", art: "champion", div: 3, min: 1410 },
  { id: "grand-champion-1", art: "grand-champion", div: 1, min: 1500 },
  { id: "grand-champion-2", art: "grand-champion", div: 2, min: 1600 },
  { id: "grand-champion-3", art: "grand-champion", div: 3, min: 1700 },
  { id: "ssl", art: "supersonic-legend", div: 0, min: 1820 },
] as const;

export const PC_RANKED = {
  games: 8,
  perGame: 10,
  /** Overall → the MMR it holds (linear between the points). */
  target: [
    [40, 780],
    [50, 1010],
    [60, 1290],
    [70, 1590],
    [78, 1840],
    [85, 2040],
    [90, 2180],
    [95, 2330],
    [99, 2460],
  ] as readonly (readonly [number, number])[],
  scale: 420,
  /** A leaderboard place from SSL up: #1 at `top`. */
  board: { from: 1900, top: 2400, places: 100 },
  /** Fans the first time a rank is reached, by its index. */
  rankFans: 9,
} as const;

// ---------------------------------------------------------------------------
// The match
// ---------------------------------------------------------------------------

export type StyleId = "pressure" | "counter" | "passing" | "physical" | "solo";
export const STYLES: readonly StyleId[] = ["pressure", "counter", "passing", "physical", "solo"];
export type StanceId = "defend" | "balanced" | "attack";
export const STANCES: readonly StanceId[] = ["defend", "balanced", "attack"];
export type PriorityId = "passing" | "solo" | "finish" | "demos" | "boost" | "cover";
export const PRIORITIES: readonly PriorityId[] = ["passing", "solo", "finish", "demos", "boost", "cover"];

export const PC_MATCH = {
  /** Game win probability = 1 / (1 + e^(-k × strength gap)); the tick engine is fitted to it. */
  k: 0.092,
  tickSeconds: 15,
  ticks: 20,
  overtimeMax: 40,
  /** Team strength from its three players, best first. */
  weights: [0.4, 0.33, 0.27],
  shot: 0.63,
  goal: 0.27,
  /** How a strength point moves who attacks and who scores. */
  tiltAttack: 0.007,
  tiltGoal: 0.0031,
  momentum: { pull: 0.72, goal: 0.35, swing: 0.24, attack: 0.1 },
  stance: {
    defend: { own: 0.78, opp: 0.78, focus: 0.55, share: 0.72 },
    balanced: { own: 1, opp: 1, focus: -0.35, share: 1 },
    attack: { own: 1.2, opp: 1.2, focus: -1.3, share: 1.35 },
  } as Record<StanceId, { own: number; opp: number; focus: number; share: number }>,
  /** Strength a stance is worth against each style. */
  stanceVs: {
    pressure: { defend: 1.2, balanced: 0, attack: -0.8 },
    counter: { defend: 0.2, balanced: 0.8, attack: -1.2 },
    passing: { defend: -1, balanced: 0, attack: 1.2 },
    physical: { defend: -0.4, balanced: 0.6, attack: 0.2 },
    solo: { defend: 1, balanced: 0.3, attack: -0.4 },
  } as Record<StyleId, Record<StanceId, number>>,
  priorityVs: {
    pressure: { passing: 1, solo: -1, finish: 0, demos: 0, boost: 1.6, cover: 0.6 },
    counter: { passing: 0.4, solo: -1, finish: 1.6, demos: 0, boost: 1, cover: -0.6 },
    passing: { passing: -0.6, solo: 0, finish: 0, demos: 1.6, boost: 0.4, cover: 1 },
    physical: { passing: 1.6, solo: 0.6, finish: 0.4, demos: -1, boost: -0.4, cover: 0 },
    solo: { passing: 0.4, solo: -0.6, finish: 0, demos: 1, boost: 0, cover: 1.6 },
  } as Record<StyleId, Record<PriorityId, number>>,
  /** The two attributes a priority leans on; a player better at them than his overall gains `fit` a point. */
  uses: {
    passing: ["experience", "consistency"],
    solo: ["mechanics", "offense"],
    finish: ["offense", "clutch"],
    demos: ["mechanics", "consistency"],
    boost: ["experience", "consistency"],
    cover: ["defense", "experience"],
  } as Record<PriorityId, readonly [StatKey, StatKey]>,
  fit: 0.16,
  fitMax: 1.4,
  /** The same priority again: strength lost per repeat, up to `repeatMax`. */
  repeat: 0.8,
  repeatMax: 2.4,
  /** Without the read, only this share of the style's table is shown right by the coach. */
  coachRight: 0.6,
  focus: { start: 0.55, base: 45, conceded: -4, scored: 5, low: 30, lowMalus: 2.4, breakGain: 9 },
  takeOver: { cost: 30 },
  chem: 1.3,
  tired: { from: 40, perPoint: 0.07 },
  form: 0.11,
  /** Loadout: strength per level of a mechanic, by whether it serves the priority in play. */
  mech: { match: 0.1, other: 0.04 },
  /** What a call table's point (stance, priority, fit) is worth in strength. */
  edge: 0.62,
  rating: { base: 4.75, goal: 1, assist: 0.7, save: 0.42, shot: 0.12, demo: 0.18, stop: 0.32, steal: 0.12, conceded: -0.24, win: 0.55, loss: -0.35 },
  /** Milliseconds a tick stays on screen at 1x. */
  tickMs: 850,
} as const;

// ---------------------------------------------------------------------------
// Mechanics (the lab)
// ---------------------------------------------------------------------------

export type MechId =
  | "wavedash"
  | "flick"
  | "shadow"
  | "speedflip"
  | "infield"
  | "airdribble"
  | "backboard"
  | "bump"
  | "starve"
  | "doubletap"
  | "musty"
  | "redirect"
  | "ceiling"
  | "flipreset"
  | "pinch"
  | "doublereset"
  | "psycho";

export interface MechDef {
  id: MechId;
  serves: PriorityId;
  need: Partial<Record<StatKey, number>>;
  /** Lab points a level costs. */
  cost: number;
  stat: StatKey;
}

export const MECHS: readonly MechDef[] = [
  { id: "wavedash", serves: "boost", need: { mechanics: 46 }, cost: 2, stat: "consistency" },
  { id: "flick", serves: "solo", need: { mechanics: 50 }, cost: 2, stat: "offense" },
  { id: "shadow", serves: "cover", need: { defense: 50 }, cost: 2, stat: "defense" },
  { id: "infield", serves: "passing", need: { experience: 52 }, cost: 2.4, stat: "experience" },
  { id: "speedflip", serves: "boost", need: { mechanics: 56 }, cost: 3, stat: "mechanics" },
  { id: "bump", serves: "demos", need: { consistency: 56 }, cost: 3, stat: "consistency" },
  { id: "airdribble", serves: "solo", need: { mechanics: 62 }, cost: 3.6, stat: "mechanics" },
  { id: "backboard", serves: "cover", need: { defense: 64 }, cost: 3.6, stat: "defense" },
  { id: "starve", serves: "boost", need: { experience: 66 }, cost: 3.6, stat: "experience" },
  { id: "doubletap", serves: "finish", need: { mechanics: 66, offense: 64 }, cost: 4.2, stat: "offense" },
  { id: "musty", serves: "finish", need: { mechanics: 70 }, cost: 4.4, stat: "offense" },
  { id: "redirect", serves: "passing", need: { offense: 72, experience: 66 }, cost: 4.4, stat: "offense" },
  { id: "ceiling", serves: "solo", need: { mechanics: 74 }, cost: 4.8, stat: "mechanics" },
  { id: "flipreset", serves: "solo", need: { mechanics: 79 }, cost: 5.4, stat: "mechanics" },
  { id: "pinch", serves: "finish", need: { mechanics: 82, offense: 78 }, cost: 5.6, stat: "offense" },
  { id: "doublereset", serves: "solo", need: { mechanics: 89 }, cost: 6.6, stat: "mechanics" },
  { id: "psycho", serves: "finish", need: { mechanics: 90, clutch: 84 }, cost: 6.6, stat: "clutch" },
];

export const PC_LAB = {
  /** Lab points a block gives, before every multiplier. */
  points: 1,
  levels: 5,
  /** Growth in the mechanic's attribute and in Mechanics, as a share of a training block. */
  growth: 0.42,
  slots: 3,
} as const;

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

export type CupId = "local" | "community" | "open" | "contender" | "finals" | "invite";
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
  local: { id: "local", teams: 8, level: 50, spread: 4, bo: 3, prize: 60, points: 6, xp: 0.8 },
  community: { id: "community", teams: 8, level: 57, spread: 4, bo: 3, prize: 180, points: 14, xp: 0.9 },
  open: { id: "open", teams: 16, level: 62, spread: 5.5, bo: 5, prize: 900, points: 40, xp: 1 },
  contender: { id: "contender", teams: 8, level: 70, spread: 4, bo: 5, prize: 1600, points: 44, xp: 1.05 },
  finals: { id: "finals", teams: 8, level: 69, spread: 4, bo: 5, prize: 5000, points: 120, xp: 1.3 },
  invite: { id: "invite", teams: 8, level: 83, spread: 4, bo: 5, prize: 12000, points: 0, xp: 1 },
};
export const PC_CUPS = {
  /** Amateur level against the main regions. */
  regionShift: { NA: 0, EU: 0.5, SAM: 0, MENA: -1.5, OCE: -3, APAC: -4.5, SSA: -6 } as Record<Region, number>,
  /** Prospect points that open the higher cups. */
  need: { local: 0, community: 12, open: 0, contender: 70, finals: 130, invite: 0 } as Record<CupId, number>,
  /** The prospect ranking: place = 1 + places × e^(-points / scale). */
  ranking: { places: 240, scale: 150 },
  keep: 0.7,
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
   * The favourite is studied: strength his opponents gain on each stage, in full
   * from `studyFull` on, plus a bit for every RLCS title of the last twelve months.
   */
  study: { qualifier: 0, regional: 4, major: 4.4, worlds: 4.4 } as Record<OfficialId, number>,
  studyFrom: 82,
  studyFull: 94,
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
  win: { local: 9, community: 26, open: 150, contender: 160, finals: 650, invite: 1600, qualifier: 260, regional: 2800, major: 11000, worlds: 40000 } as Record<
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

export const PC_TEAM = {
  /** The first trio proposals: at this MMR, or this week of the first season. */
  firstTrioMmr: 940,
  firstTrioWeek: 5,
  chemStart: { trio: 42, academy: 36, org: 34 },
  chemScrim: 4.5,
  chemEvent: 1.6,
  chemWeek: 0.35,
  trustStart: 50,
  /** Under this a starter is benched at the next window; over `promote` a reserve starts. */
  bench: 22,
  promote: 66,
  subStart: 0.3,
  /** Training bonus of an org by its strength: from `facility[0]` at 74 to `facility[1]` at 94. */
  facility: [0.05, 0.16],
  mateGrow: 0.05,
  /** A group of friends does not hold a world star: the ceiling of its players, and who gets signed away. */
  trioCeiling: 82,
  poachFrom: 73,
  poach: 0.45,
} as const;

export const PC_OFFERS = {
  /** Weekly wage from the player's value (linear between the points). */
  wage: [
    [60, 60],
    [66, 140],
    [72, 320],
    [78, 700],
    [83, 1500],
    [87, 2800],
    [91, 5200],
    [95, 9000],
    [99, 14000],
  ] as readonly (readonly [number, number])[],
  prizeShare: 0.3,
  starterMargin: 0.8,
  subMargin: -2.6,
  /** How far above his level an org may be and still call. */
  max: 3,
  weeks: 3,
  importFrom: 87,
  counter: { base: 0.42, perPoint: 0.09, raise: 1.22 },
  academy: { value: 60, chance: 0.75, wage: [90, 260] },
  trioEvery: 0.55,
} as const;

// ---------------------------------------------------------------------------
// Money, fans, home
// ---------------------------------------------------------------------------

export type GearId = "pc" | "monitor" | "controller" | "chair" | "home";
export const GEAR: Record<GearId, { price: readonly number[]; step: readonly number[] }> = {
  /** Training points. */
  pc: { price: [0, 350, 1400, 5000, 18000, 60000], step: [0, 0.03, 0.06, 0.09, 0.12, 0.15] },
  /** Ranked and match focus. */
  monitor: { price: [0, 220, 900, 3200, 11000, 36000], step: [0, 0.06, 0.11, 0.16, 0.2, 0.24] },
  /** Lab points. */
  controller: { price: [0, 90, 420, 1800, 7000, 24000], step: [0, 0.05, 0.1, 0.15, 0.2, 0.25] },
  /** Energy spent. */
  chair: { price: [0, 160, 700, 2600, 9000, 30000], step: [0, 0.03, 0.06, 0.09, 0.12, 0.15] },
  /** Energy recovered by a rest. */
  home: { price: [0, 600, 4500, 30000, 160000, 700000], step: [0, 0.06, 0.12, 0.18, 0.24, 0.3] },
};
export const GEAR_IDS = Object.keys(GEAR) as GearId[];

export type StaffId = "mechCoach" | "analyst" | "performance" | "agent" | "creator";
export const STAFF: Record<StaffId, { wage: number; fansNeed: number }> = {
  mechCoach: { wage: 180, fansNeed: 0 },
  analyst: { wage: 220, fansNeed: 0 },
  performance: { wage: 260, fansNeed: 0 },
  agent: { wage: 150, fansNeed: 500 },
  creator: { wage: 200, fansNeed: 2000 },
};
export const STAFF_IDS = Object.keys(STAFF) as StaffId[];

export type TripId = "camp" | "beach" | "family";
export const TRIPS: Record<TripId, { price: number; energy: number; form: number; wages: number }> = {
  /** Price grows with the wage (`wages` weeks of it). */
  family: { price: 80, energy: 25, form: 1, wages: 0.3 },
  beach: { price: 400, energy: 55, form: 1, wages: 0.8 },
  camp: { price: 900, energy: -10, form: 2, wages: 1.4 },
};

export const PC_LIFE = {
  streamBase: 14,
  /** Money of a stream block: base + fans ^ power × rate. */
  streamPower: 0.72,
  streamRate: 0.95,
  streamFans: 0.028,
  streamFansFlat: 14,
  /** Followers stop pouring in as he nears this many. */
  fansTop: 4_000_000,
  sponsorFrom: 5000,
  sponsorRate: 0.55,
  allowance: 12,
} as const;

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
  iceVeins: 12,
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
export const ORIGINS: Record<OriginId, { mmr?: number; stat?: Partial<Record<StatKey, number>>; fans?: number; ranked?: number; lab?: number; vod?: number; stream?: number }> = {
  grinder: { mmr: 90, ranked: 0.2 },
  prodigy: { stat: { mechanics: 3 }, lab: 0.12 },
  student: { stat: { experience: 3 }, vod: 0.2 },
  creator: { fans: 420, stream: 0.25 },
};

// ---------------------------------------------------------------------------
// Idle
// ---------------------------------------------------------------------------

export const PC_IDLE = {
  /** One block an hour, so a week every four. */
  stepMs: 60 * 60 * 1000,
  /** Three weeks an absence at most. */
  maxSteps: 12,
  /** An absence this long earns the overnight find, once a UTC day. */
  findAfterMs: 4 * 60 * 60 * 1000,
  find: { energy: 26, form: 1.6, chem: 6, lab: 1, train: 1, mmr: 22, fans: 0.03, fansFlat: 25, money: 0.5, moneyFlat: 30 },
} as const;

export const PC_STORY = {
  /** Chance a week brings something, once the gap since the last one has passed. */
  chance: 0.42,
  gap: 2,
  /** Weeks before the same one may come back. */
  again: 44,
} as const;

export const PC_SEASON = {
  traits: 3,
  maxTraits: 8,
  restEnergy: 40,
  /** What a season's points and a match rating are worth when the awards are voted. */
  awardPoint: 0.06,
  awardRating: 3.2,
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
