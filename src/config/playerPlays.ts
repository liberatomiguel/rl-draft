/**
 * Player Career: the key plays, the people around the player and what they ask
 * (docs/PLAYER-CAREER.md, PC19 to PC27). Tunables only; the words are in the copy.
 */

import type { PriorityId } from "./playerCareer";
import type { StatKey } from "@/engine/types";

// ---- personality --------------------------------------------------------------

/** Three ways to be a player: the show, the group, the cold head. */
export type PersonaId = "star" | "heart" | "ice";
export const PERSONAS: readonly PersonaId[] = ["star", "heart", "ice"];
export const PC_PERSONA = {
  /** Points of each level. Only what he chose himself counts. */
  levels: [30, 200, 800],
  play: 1,
  press: 6,
  live: 2,
  /** Per level: odds of the plays of that kind, and the side effect of each. */
  odds: 0.012,
  fans: 0.08,
  chem: 0.15,
  focus: 4,
} as const;

// ---- key plays ------------------------------------------------------------------

export type PlayWin = "goal" | "assist" | "keep" | "save" | "stop" | "break";
export type PlayLose = "miss" | "counter" | "concede";
export interface PlayOption {
  stat: StatKey;
  base: number;
  win: PlayWin;
  lose: PlayLose;
  tone: PersonaId;
  /** A mechanic taken to the match that serves this helps here. */
  serves: PriorityId;
}
const o = (stat: StatKey, base: number, win: PlayWin, lose: PlayLose, tone: PersonaId, serves: PriorityId): PlayOption => ({ stat, base, win, lose, tone, serves });

export type SituationId =
  | "breakaway" | "corner" | "rebound" | "wall" | "twoOnOne" | "kickoff" | "lastTouch"
  | "shotOn" | "outnumbered" | "backboard" | "lastMan" | "scramble" | "noBoost" | "lastStand";

export interface SituationDef {
  id: SituationId;
  side: "att" | "def";
  /** Only in the last minute or overtime. */
  late?: true;
  options: readonly [PlayOption, PlayOption, PlayOption];
}

export const SITUATIONS: readonly SituationDef[] = [
  { id: "breakaway", side: "att", options: [o("mechanics", 0.4, "goal", "miss", "star", "solo"), o("offense", 0.4, "goal", "miss", "ice", "finish"), o("experience", 0.56, "assist", "counter", "heart", "passing")] },
  { id: "corner", side: "att", options: [o("experience", 0.56, "assist", "counter", "heart", "passing"), o("mechanics", 0.39, "goal", "miss", "star", "solo"), o("consistency", 0.8, "keep", "miss", "ice", "boost")] },
  { id: "rebound", side: "att", options: [o("offense", 0.42, "goal", "miss", "ice", "finish"), o("mechanics", 0.47, "goal", "counter", "star", "finish"), o("experience", 0.55, "assist", "counter", "heart", "passing")] },
  { id: "wall", side: "att", options: [o("mechanics", 0.4, "goal", "miss", "star", "solo"), o("experience", 0.56, "assist", "counter", "heart", "passing"), o("offense", 0.5, "goal", "counter", "ice", "finish")] },
  { id: "twoOnOne", side: "att", options: [o("clutch", 0.42, "goal", "miss", "star", "finish"), o("experience", 0.58, "assist", "counter", "heart", "passing"), o("consistency", 0.47, "assist", "miss", "ice", "demos")] },
  { id: "kickoff", side: "att", options: [o("mechanics", 0.5, "goal", "counter", "star", "boost"), o("experience", 0.55, "assist", "counter", "heart", "passing"), o("consistency", 0.8, "keep", "miss", "ice", "boost")] },
  { id: "lastTouch", side: "att", late: true, options: [o("clutch", 0.42, "goal", "miss", "star", "finish"), o("experience", 0.56, "assist", "counter", "heart", "passing"), o("consistency", 0.82, "keep", "miss", "ice", "boost")] },
  { id: "shotOn", side: "def", options: [o("defense", 0.62, "save", "concede", "ice", "cover"), o("mechanics", 0.5, "break", "concede", "star", "cover"), o("experience", 0.62, "stop", "concede", "heart", "cover")] },
  { id: "outnumbered", side: "def", options: [o("experience", 0.62, "stop", "concede", "ice", "cover"), o("defense", 0.5, "break", "concede", "star", "cover"), o("consistency", 0.62, "stop", "concede", "heart", "demos")] },
  { id: "backboard", side: "def", options: [o("mechanics", 0.62, "save", "concede", "ice", "cover"), o("defense", 0.5, "break", "concede", "star", "cover"), o("experience", 0.62, "stop", "concede", "heart", "passing")] },
  { id: "lastMan", side: "def", options: [o("defense", 0.62, "stop", "concede", "ice", "cover"), o("clutch", 0.5, "break", "concede", "star", "cover"), o("consistency", 0.62, "stop", "concede", "heart", "boost")] },
  { id: "scramble", side: "def", options: [o("consistency", 0.62, "stop", "concede", "ice", "boost"), o("mechanics", 0.5, "break", "concede", "star", "solo"), o("defense", 0.62, "save", "concede", "heart", "cover")] },
  { id: "noBoost", side: "def", options: [o("consistency", 0.62, "stop", "concede", "ice", "boost"), o("offense", 0.5, "break", "concede", "star", "demos"), o("experience", 0.62, "stop", "concede", "heart", "cover")] },
  { id: "lastStand", side: "def", late: true, options: [o("clutch", 0.62, "save", "concede", "ice", "cover"), o("mechanics", 0.5, "break", "concede", "star", "cover"), o("defense", 0.62, "stop", "concede", "heart", "cover")] },
];

export type ExecId = "perfect" | "good" | "off";
export const PC_PLAY = {
  /** Ticks of a game where one may come: one in the first stretch, one in the second. */
  windows: [[2, 8], [11, 17]],
  /** Odds per point his attribute is over (or under) his own overall, and per point of strength between the teams. */
  own: 0.01,
  gap: 0.004,
  mech: 0.013,
  min: 0.08,
  max: 0.93,
  exec: { perfect: 0.1, good: 0.03, off: -0.06 } as Record<ExecId, number>,
  /** He asked for the ball: they were waiting for it. */
  called: -0.21,
  counter: 0.35,
  breakGoal: 0.3,
  /** How often the player, left alone, finds the best way. */
  instinct: 0.5,
  /** What each end is worth, for the instinct (goals). */
  worth: { goal: 1, assist: 1, keep: 0.16, save: 0, stop: 0, break: 0.3, miss: 0, counter: -0.35, concede: -1 } as Record<PlayWin | PlayLose, number>,
  keepFocus: 9,
  /** Seconds to choose before he goes on instinct. */
  seconds: 12,
  /** The needle: a full sweep in ms, and half the width of each zone (0..1 of the bar). */
  needleMs: 1050,
  zones: { perfect: 0.055, good: 0.16 },
} as const;

/** Plays in a row outside the matches, and how many it takes. */
export type SetMode = "ranked" | "scrim" | "tryout" | "duel";
export const PC_SETS: Record<SetMode, { plays: number }> = {
  ranked: { plays: 4 },
  scrim: { plays: 3 },
  tryout: { plays: 4 },
  duel: { plays: 5 },
};

// ---- training by hand -------------------------------------------------------------

export type DrillId = "aim" | "reflex" | "combo" | "ring" | "read";
export const DRILL_OF: Record<StatKey, DrillId> = { offense: "aim", defense: "reflex", mechanics: "combo", consistency: "ring", experience: "read", clutch: "aim" };
export const PC_DRILL = {
  /** Score that earns each grade: C, B, A, S. */
  grades: [0, 0.5, 0.75, 0.92],
  /** Training on that attribute for the rest of the season, by best grade. */
  bonus: [0, 0.04, 0.08, 0.12],
  /** Lab and replays: the block alone, from the worst score (the same as the routine) to the best. */
  lab: [1, 1.2],
  vod: [1, 1.2],
  /** Ranked: win chance and learning a full score is worth against an even one. */
  ranked: { win: 0.12, xp: 0.24 },
  scrim: { chem: 0.6, trust: 2 },
} as const;

export type HowId = "sleep" | "friends" | "family" | "grind" | "teach" | "chat";
export const HOWS: Record<"rest" | "stream", readonly HowId[]> = { rest: ["sleep", "friends", "family"], stream: ["grind", "teach", "chat"] };
export const PC_HOW = {
  /** Rest: share of the energy, and what comes with it. */
  friends: { energy: 0.68, chem: 5 },
  family: { energy: 0.75, form: 0.9 },
  /** A live: shares of the money and of the fans. */
  grind: { money: 1, fans: 1, mmr: 8 },
  teach: { money: 0.65, fans: 1.5 },
  chat: { money: 1.35, fans: 0.7 },
} as const;

// ---- what they ask ------------------------------------------------------------------

export type AskKind = "scrims" | "trains" | "wins" | "rating" | "mech" | "grade" | "top4" | "mmr" | "goals" | "saves" | "assists";
export const PC_ASKS = {
  count: 3,
  trust: 7,
  missed: -4,
  money: 40,
  wages: 0.5,
  fans: 12,
  fansPct: 0.02,
  /** All three. */
  allForm: 1.2,
  allEnergy: 12,
  /** One a series. */
  series: { trust: 1.5, form: 0.35 },
} as const;

// ---- scouts -----------------------------------------------------------------------------

export const PC_SCOUT = {
  shown: 3,
  rating: 7,
  ratingGames: 8,
  /** Followers an org of this strength likes to see. */
  fans: [[70, 150], [76, 700], [82, 4000], [88, 20000], [94, 90000]] as readonly (readonly [number, number])[],
  level: 60,
  perPoint: 9,
  ratingPts: 22,
  fansPts: 18,
  /** An academy asks more the bigger its org, a point of strength over this one. */
  academyFrom: 82,
  academyPer: 0.4,
  open: 60,
  sure: 85,
  cooldown: 6,
  energy: 12,
  dreamFans: 0.1,
} as const;

export const PC_DUEL = { from: 3, fans: 0.04, fansFlat: 30, form: 1.4, lose: -0.7, energy: 6 } as const;

export type PressId = "title" | "final" | "deep" | "out" | "qualified" | "missed" | "rivalWon" | "rivalLost" | "mvp";
export const PRESS_IDS: readonly PressId[] = ["title", "final", "deep", "out", "qualified", "missed", "rivalWon", "rivalLost", "mvp"];
export const PC_PRESS = {
  chance: 0.65,
  star: { fans: 25, fansPct: 0.05, trust: -2 },
  heart: { chem: 5, trust: 2 },
  ice: { form: 0.9, energy: 4 },
} as const;
