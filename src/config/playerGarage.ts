/**
 * Player Career: how each item of the garage is had. The car is for show: nothing
 * here touches a game. Prices follow the career's money (docs/PLAYER-CAREER.md): a
 * wheel after a first cup, the first wages, a season among the best, the fortunes
 * of the last chapters. The items are in `lib/garage/config.ts`.
 */

import {
  ORG_DECALS_NOW, ORG_DECALS_PAST, PAINTS,
  type BoostId, type CarConfig, type CarId, type ClubDecalId, type FinishId, type GoalId, type PlainDecalId, type WheelId,
} from "@/lib/garage/config";

/** Moments of the career that leave something in the garage. */
export const MILESTONES = ["champion", "gc", "ssl", "contract", "regional", "lan", "major", "worlds", "mvp", "legend"] as const;
export type Milestone = (typeof MILESTONES)[number];
/** The price (0: his from the first day), or the moment that gives it. */
export type Way = number | Milestone;

const CARS: Record<CarId, Way> = { octane: 0, fennec: 60, dominus: 60 };
const FINISHES: Record<FinishId, Way> = { gloss: 0, matte: 80, metallic: 900, pearl: 12_000 };

const DECALS: Record<PlainDecalId, Way> = {
  clean: 0, rocketdraft: 0, stripes: 0,
  hardline: 35, esports_split: 45, ombre: 60, halftone: 90, hazard: 140, camo: 180, splinter: 260,
  tide: 420, contour: 650, yorebands: 900, flames: 1_400, glitch: 2_200, scales: 3_800,
  tiger: 6_500, dune_racer: 9_500, shisa: 18_000, huntress: 32_000, nebula: 75_000,
};
/** His team's crest and colours. A club gives one with the contract. */
const CLUB_DECALS: Record<ClubDecalId, Way> = {
  "club:sash": 90, "club:hoops": 90, "club:halves": 120, "club:pennant": 160, "club:emblem": 220, "club:monogram": 220,
  "club:letters": 300, "club:shards": 450, "club:checker": 600, "club:tracer": 900, "club:rays": 1_500, "club:crown": 4_000,
};
const ORG_NOW = 350;
const ORG_PAST = 900;

const WHEELS: Record<WheelId, Way> = {
  stock: 0, star: 40, blade: 70, mesh: 110, gear: 190, trident: 320, turbine: 550, aero: 950, wire: 1_600, web: 2_600, vinyl: 4_200,
  petal: 7_500, striker: 14_000, hive: 28_000, orbit: 65_000, shuriken: 140_000, reactor: 420_000,
  halo: "gc", alpha: "legend",
};
const BOOSTS: Record<BoostId, Way> = {
  flame: 0, sparks: 30, vapor: 60, fizz: 110, paint: 260, voxel: 480, hexa: 800, frost: 1_500, blossom: 2_600, cards: 3_200, binary: 4_500,
  plasma: 9_000, thunder: 18_000, stardust: 40_000, prism: 90_000, glitch: 200_000, magma: 350_000, aqua: 1_200_000, teal: 3_000_000,
  ion: "champion", encore: "lan", ultraviolet: "ssl", alpha: "mvp",
};
const GOALS: Record<GoalId, Way> = {
  fireball: 0, confetti: 50, splash: 120, shockwave: 280, fireworks: 600, arcade: 1_300, bloom: 2_400, hexdome: 4_800, meteor: 9_500,
  bassdrop: 15_000, storm: 26_000, twister: 48_000, glacier: 95_000, portal: 240_000, singularity: 900_000,
  draft: "contract", walkout: "regional", dragons: "major", champions: "worlds",
};

/** A can of paint: good for the body, the decal, the rims and the effects. */
const PAINT = 12;
const FREE_PAINTS: readonly string[] = ["#ffffff", "#0e1525", "#2f6bff", "#ff6a1a", "#ef3030", "#17b26a"];

/** Every item with the way to have it. An id is its kind, ":" and the item. */
export const GARAGE_WAYS: ReadonlyMap<string, Way> = new Map<string, Way>([
  ...of("car", CARS), ...of("finish", FINISHES), ...of("wheels", WHEELS), ...of("boost", BOOSTS), ...of("goal", GOALS), ...of("decal", DECALS), ...of("decal", CLUB_DECALS),
  ...ORG_DECALS_NOW.map((d): [string, Way] => [`decal:${d}`, ORG_NOW]),
  ...ORG_DECALS_PAST.map((d): [string, Way] => [`decal:${d}`, ORG_PAST]),
  ...PAINTS.map((c): [string, Way] => [`paint:${c}`, FREE_PAINTS.includes(c) ? 0 : PAINT]),
]);
function of(kind: string, list: Record<string, Way>): [string, Way][] {
  return Object.entries(list).map(([id, way]) => [`${kind}:${id}`, way]);
}

/** The car of the first day; its paint is the colour he picked. */
export const FIRST_CAR: CarConfig = {
  car: "octane", primary: "#ff6a1a", secondary: "#0e1525", finish: "gloss", decal: "rocketdraft",
  wheels: "stock", wheelColor: null, boost: "flame", boostColor: null, goal: "fireball", goalColor: null,
};
