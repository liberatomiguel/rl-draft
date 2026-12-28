/**
 * The account's car (DESIGN-DECISIONS #437): what unlocks each item. Nothing is sold; every mode of the
 * game opens some (the draft, the challenges, both careers, the daily things: `modesOf`), and the rarer an
 * item (`lib/garage/rarity.ts`), the harder its feat. The items of a player career are its own (`playerGarage.ts`).
 */

import { ORG_DECALS_NOW, ORG_DECALS_PAST, type BoostId, type CarId, type FinishId, type GoalId, type PlainDecalId, type WheelId } from "@/lib/garage/config";
import type { Milestone } from "./playerGarage";

/** Lifetime counts of the profile. */
export type FeatCount = "titles" | "hard" | "legacy" | "runs" | "goals" | "streak" | "cleared" | "stars" | "perfect" | "quiz" | "login" | "missions";
/** A trophy of either career. */
export type EitherCareer = "regional" | "lan" | "major" | "worlds";
/** A moment of a player career that only the account's garage reads. */
export const ACCOUNT_MOMENTS = ["cup", "ch2", "ch3", "ch5", "home", "ovr70", "ovr80", "ovr90"] as const;
export type AccountMoment = (typeof ACCOUNT_MOMENTS)[number];
export type Feat =
  | null // everybody's from the first day
  | { k: FeatCount; n: number }
  | { k: "either"; what: EitherCareer }
  /** A manager's achievement, by its mark. */
  | { k: "manager"; mark: string }
  /** A moment of a player career. */
  | { k: "player"; what: Milestone | AccountMoment }
  /** A team's own decal: Worlds with it in either career, or a hard title with it in the draft. */
  | { k: "team"; org: string };

const n = (k: FeatCount, count: number): Feat => ({ k, n: count });
const either = (what: EitherCareer): Feat => ({ k: "either", what });
const manager = (mark: string): Feat => ({ k: "manager", mark: `car-${mark}` });
const player = (what: Milestone | AccountMoment): Feat => ({ k: "player", what });

const CARS: Record<CarId, Feat> = { octane: null, fennec: null, dominus: null };
const FINISHES: Record<FinishId, Feat> = { gloss: null, matte: null, metallic: n("cleared", 10), pearl: manager("worlds-regular") };
const DECALS: Record<PlainDecalId, Feat> = {
  clean: null, rocketdraft: null, stripes: null, hardline: null, ombre: null,
  esports_split: manager("first-sponsor"), halftone: n("quiz", 3),
  hazard: n("cleared", 3), camo: n("goals", 100), splinter: manager("first-qualifier"), tide: player("cup"), contour: n("titles", 3),
  yorebands: n("runs", 25), flames: n("hard", 1), glitch: player("ovr70"), scales: n("cleared", 18),
  tiger: n("legacy", 1), dune_racer: manager("rep-50"), shisa: n("perfect", 8), huntress: player("ovr80"), nebula: n("legacy", 10),
};
const WHEELS: Record<WheelId, Feat> = {
  stock: null, star: null, blade: null, mesh: n("titles", 2), gear: n("runs", 10), trident: player("ch2"), turbine: player("ch3"),
  aero: n("goals", 400), wire: n("hard", 3), web: n("stars", 40), vinyl: manager("bank-cleared"), petal: n("titles", 10), striker: n("goals", 1_500), hive: manager("three-seasons"),
  orbit: n("perfect", 15), shuriken: n("streak", 3), reactor: manager("three-worlds"), halo: player("gc"), alpha: player("legend"),
};
const BOOSTS: Record<BoostId, Feat> = {
  flame: null, sparks: null, vapor: n("login", 2), fizz: n("stars", 5), paint: n("cleared", 6), voxel: n("runs", 15), hexa: n("missions", 25), frost: player("ch5"),
  blossom: n("login", 7), cards: n("titles", 5), binary: n("quiz", 10), plasma: n("hard", 5), thunder: manager("worlds-underdog"), stardust: n("stars", 70), prism: manager("rep-100"),
  glitch: player("ovr90"), magma: n("titles", 40), aqua: n("legacy", 5), teal: manager("worlds-homegrown"),
  ion: player("champion"), encore: either("lan"), ultraviolet: player("ssl"), alpha: player("mvp"),
};
const GOALS: Record<GoalId, Feat> = {
  fireball: null, confetti: null, splash: n("goals", 50), shockwave: n("cleared", 8), fireworks: n("titles", 4), arcade: n("quiz", 6), bloom: player("home"),
  hexdome: n("hard", 2), meteor: n("goals", 800), bassdrop: manager("worlds-qualified"), storm: n("legacy", 2), twister: n("stars", 55), glacier: manager("five-regionals"), portal: n("perfect", 22),
  singularity: manager("all-difficulties"), draft: player("contract"), walkout: either("regional"), dragons: either("major"), champions: either("worlds"),
};

/** Where an item is earned. What the two careers give, both do. */
export const GARAGE_MODES = ["draft", "challenges", "manager", "player", "daily"] as const;
export type GarageMode = (typeof GARAGE_MODES)[number];
const DAILY: readonly string[] = ["quiz", "login", "missions"];
const TRIALS: readonly string[] = ["cleared", "stars", "perfect"];
export function modesOf(feat: Feat): readonly GarageMode[] {
  if (!feat) return [];
  if (feat.k === "manager" || feat.k === "player") return [feat.k];
  if (feat.k === "either") return ["manager", "player"];
  if (feat.k === "team") return ["draft", "manager", "player"];
  return [TRIALS.includes(feat.k) ? "challenges" : DAILY.includes(feat.k) ? "daily" : "draft"];
}

const of = (kind: string, list: Record<string, Feat>): [string, Feat][] => Object.entries(list).map(([id, feat]) => [`${kind}:${id}`, feat]);
const teams = (ids: readonly string[]): [string, Feat][] => ids.map((d) => [`decal:${d}`, { k: "team", org: d.slice(4) }]);

/** Every item of the account's garage with its feat. The decals drawn with a club's crest stay in the player career: an account has no club. */
export const ONLINE_FEATS: ReadonlyMap<string, Feat> = new Map([
  ...of("car", CARS), ...of("finish", FINISHES), ...of("decal", DECALS), ...teams(ORG_DECALS_NOW), ...teams(ORG_DECALS_PAST),
  ...of("wheels", WHEELS), ...of("boost", BOOSTS), ...of("goal", GOALS),
]);

/** The draft difficulties whose title gives the team's decal. */
export const TEAM_DRAFT_DIFFICULTIES: readonly string[] = ["hard", "legacy"];
