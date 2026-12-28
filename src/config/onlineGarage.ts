/**
 * The account's car (DESIGN-DECISIONS #437): what unlocks each item. Nothing is sold; every mode of the
 * game opens some, and the rarer an item (`lib/garage/rarity.ts`), the harder its feat. The items of a
 * player career are its own (`playerGarage.ts`).
 */

import { ORG_DECALS_NOW, ORG_DECALS_PAST, type BoostId, type CarId, type FinishId, type GoalId, type PlainDecalId, type WheelId } from "@/lib/garage/config";
import type { Milestone } from "./playerGarage";

/** Lifetime counts of the profile. */
export type FeatCount = "titles" | "hard" | "legacy" | "runs" | "goals" | "streak" | "cleared" | "stars" | "perfect" | "quiz" | "login" | "missions";
/** A trophy of either career. */
export type EitherCareer = "regional" | "lan" | "major" | "worlds";
export type Feat =
  | null // his from the first day
  | { k: FeatCount; n: number }
  | { k: "either"; what: EitherCareer }
  /** A manager's achievement, by its mark. */
  | { k: "manager"; mark: string }
  /** A moment of a player career, the same that gives things in its own garage. */
  | { k: "player"; what: Milestone }
  /** A team's own decal. `draft`: a team of the past also comes from the draft. */
  | { k: "team"; org: string; draft: boolean };

const n = (k: FeatCount, count: number): Feat => ({ k, n: count });
const either = (what: EitherCareer): Feat => ({ k: "either", what });
const manager = (mark: string): Feat => ({ k: "manager", mark: `car-${mark}` });
const player = (what: Milestone): Feat => ({ k: "player", what });

const CARS: Record<CarId, Feat> = { octane: null, fennec: n("runs", 1), dominus: n("titles", 1) };
const FINISHES: Record<FinishId, Feat> = { gloss: null, matte: n("runs", 3), metallic: n("cleared", 10), pearl: n("titles", 15) };
const DECALS: Record<PlainDecalId, Feat> = {
  clean: null, rocketdraft: null, stripes: null,
  hardline: n("runs", 2), esports_split: manager("first-sponsor"), ombre: n("login", 3), halftone: n("quiz", 3),
  hazard: n("cleared", 3), camo: n("goals", 100), splinter: manager("first-qualifier"), tide: n("stars", 15), contour: n("titles", 3),
  yorebands: n("runs", 25), flames: n("hard", 1), glitch: n("quiz", 20), scales: n("cleared", 18),
  tiger: n("legacy", 1), dune_racer: manager("rep-50"), shisa: n("perfect", 8), huntress: manager("worlds-homegrown"), nebula: n("legacy", 10),
};
const WHEELS: Record<WheelId, Feat> = {
  stock: null, star: n("goals", 25), blade: n("cleared", 1), mesh: n("titles", 2), gear: n("runs", 10), trident: n("missions", 10), turbine: player("contract"),
  aero: n("goals", 400), wire: n("hard", 3), web: n("stars", 40), vinyl: n("login", 14), petal: n("titles", 10), striker: n("goals", 1_500), hive: manager("three-seasons"),
  orbit: n("perfect", 15), shuriken: n("streak", 3), reactor: manager("three-worlds"), halo: player("gc"), alpha: player("legend"),
};
const BOOSTS: Record<BoostId, Feat> = {
  flame: null, sparks: n("quiz", 1), vapor: n("login", 2), fizz: n("stars", 5), paint: n("cleared", 6), voxel: n("runs", 15), hexa: n("missions", 25), frost: n("stars", 30),
  blossom: n("login", 7), cards: n("titles", 5), binary: n("quiz", 10), plasma: n("hard", 5), thunder: manager("worlds-underdog"), stardust: n("stars", 70), prism: n("cleared", 30),
  glitch: n("quiz", 60), magma: n("titles", 40), aqua: n("legacy", 5), teal: n("perfect", 30),
  ion: player("champion"), encore: either("lan"), ultraviolet: player("ssl"), alpha: player("mvp"),
};
const GOALS: Record<GoalId, Feat> = {
  fireball: null, confetti: n("runs", 5), splash: n("goals", 50), shockwave: n("cleared", 8), fireworks: n("titles", 4), arcade: n("quiz", 6), bloom: n("missions", 40),
  hexdome: n("hard", 2), meteor: n("goals", 800), bassdrop: n("runs", 60), storm: n("legacy", 2), twister: n("stars", 55), glacier: manager("five-regionals"), portal: n("perfect", 22),
  singularity: manager("all-difficulties"), draft: player("contract"), walkout: either("regional"), dragons: either("major"), champions: either("worlds"),
};

const of = (kind: string, list: Record<string, Feat>): [string, Feat][] => Object.entries(list).map(([id, feat]) => [`${kind}:${id}`, feat]);
const teams = (ids: readonly string[], draft: boolean): [string, Feat][] => ids.map((d) => [`decal:${d}`, { k: "team", org: d.slice(4), draft }]);

/** Every item of the account's garage with its feat. The decals drawn with a club's crest stay in the player career: an account has no club. */
export const ONLINE_FEATS: ReadonlyMap<string, Feat> = new Map([
  ...of("car", CARS), ...of("finish", FINISHES), ...of("decal", DECALS), ...teams(ORG_DECALS_NOW, false), ...teams(ORG_DECALS_PAST, true),
  ...of("wheels", WHEELS), ...of("boost", BOOSTS), ...of("goal", GOALS),
]);

/** The draft difficulties whose title gives a team of the past. */
export const TEAM_DRAFT_DIFFICULTIES: readonly string[] = ["hard", "legacy"];
