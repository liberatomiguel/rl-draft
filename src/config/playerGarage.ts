/**
 * Player Career: how each item of the garage is had. The car is for show: nothing
 * here touches a game. Prices follow the career's money (docs/PLAYER-CAREER.md): a
 * wheel after a first cup, the first wages, a season among the best, the fortunes
 * of the last chapters; a good career can own all of it (PC73). The items are in `lib/garage/config.ts`.
 */

import {
  ORG_DECALS_NOW, ORG_DECALS_PAST, PAINTS,
  type BoostId, type CarConfig, type CarId, type ClubDecalId, type FinishId, type GoalId, type PlainDecalId, type WheelId,
} from "@/lib/garage/config";
import type { Rarity } from "@/lib/garage/rarity";

/** Moments of the career that leave something in the garage. */
export const MILESTONES = ["champion", "gc", "ssl", "contract", "regional", "lan", "major", "worlds", "mvp", "legend"] as const;
export type Milestone = (typeof MILESTONES)[number];
/** The price (0: his from the first day), or the moment that gives it. */
export type Way = number | Milestone;

/** An item for sale is as rare as it is dear, from the top down. */
export const RARITY_FROM: readonly [price: number, rarity: Rarity][] = [[60_000, "legendary"], [6_000, "epic"], [800, "rare"], [100, "uncommon"], [0, "common"]];
/** One that is earned is as rare as the moment. */
export const MILESTONE_RARITY: Record<Milestone, Rarity> = {
  contract: "rare", champion: "rare", regional: "epic", gc: "epic", lan: "legendary", ssl: "legendary", major: "legendary", worlds: "legendary", mvp: "legendary", legend: "legendary",
};
/** What one colour costs, for one of the things that take a colour. The car's own two are free (PC73). */
export const COLOR_PRICE = 10;
/** The things that take a colour of their own. */
export const ITEM_COLORS = ["wheelColor", "boostColor", "goalColor"] as const;

const CARS: Record<CarId, Way> = { octane: 0, fennec: 60, dominus: 60 };
const FINISHES: Record<FinishId, Way> = { gloss: 0, matte: 80, metallic: 900, pearl: 12_000 };

const DECALS: Record<PlainDecalId, Way> = {
  clean: 0, rocketdraft: 0, stripes: 0,
  hardline: 35, esports_split: 45, ombre: 60, halftone: 90, hazard: 140, camo: 180, splinter: 260,
  tide: 420, contour: 650, yorebands: 900, flames: 1_400, glitch: 2_200, scales: 3_800,
  tiger: 6_500, dune_racer: 9_500, shisa: 18_000, huntress: 30_000, nebula: 60_000,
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
  petal: 7_500, striker: 14_000, hive: 25_000, orbit: 45_000, shuriken: 70_000, reactor: 120_000,
  halo: "gc", alpha: "legend",
};
const BOOSTS: Record<BoostId, Way> = {
  flame: 0, sparks: 30, vapor: 60, fizz: 110, paint: 260, voxel: 480, hexa: 800, frost: 1_500, blossom: 2_600, cards: 3_200, binary: 4_500,
  plasma: 9_000, thunder: 18_000, encore: 30_000, stardust: 40_000, prism: 55_000, glitch: 65_000, magma: 90_000, aqua: 300_000,
  ion: "champion", teal: "lan", ultraviolet: "ssl", alpha: "mvp",
};
const GOALS: Record<GoalId, Way> = {
  fireball: 0, confetti: 50, splash: 120, shockwave: 280, fireworks: 600, arcade: 1_300, bloom: 2_400, hexdome: 4_800, meteor: 9_500,
  bassdrop: 15_000, storm: 26_000, twister: 38_000, glacier: 55_000, portal: 80_000, singularity: 150_000,
  draft: "contract", walkout: "regional", dragons: "major", champions: "worlds",
};

/** Every item with the way to have it. An id is its kind, ":" and the item. The car's own paints are never sold; an item's colour is (`wheelColor:#hex`). */
export const GARAGE_WAYS: ReadonlyMap<string, Way> = new Map<string, Way>([
  ...of("car", CARS), ...of("finish", FINISHES), ...of("wheels", WHEELS), ...of("boost", BOOSTS), ...of("goal", GOALS), ...of("decal", DECALS), ...of("decal", CLUB_DECALS),
  ...ORG_DECALS_NOW.map((d): [string, Way] => [`decal:${d}`, ORG_NOW]),
  ...ORG_DECALS_PAST.map((d): [string, Way] => [`decal:${d}`, ORG_PAST]),
  ...PAINTS.map((c): [string, Way] => [`paint:${c}`, 0]),
  ...ITEM_COLORS.flatMap((k) => PAINTS.map((c): [string, Way] => [`${k}:${c}`, COLOR_PRICE])),
]);
function of(kind: string, list: Record<string, Way>): [string, Way][] {
  return Object.entries(list).map(([id, way]) => [`${kind}:${id}`, way]);
}

/** The body on the blue side and on the orange one, before he picks others. */
export const SIDE_PAINT = { blue: "#2f6bff", orange: "#ff6a1a" } as const;

/** A made-up club this good dresses its cars; below it, everybody drives his own. A real club always does. */
export const TEAM_CARS_FROM = 78;

/** The car of the first day, on the blue side. */
export const FIRST_CAR: CarConfig = {
  car: "octane", primary: "#2f6bff", secondary: "#0e1525", finish: "gloss", decal: "rocketdraft",
  wheels: "stock", wheelColor: null, boost: "flame", boostColor: null, goal: "fireball", goalColor: null,
};
