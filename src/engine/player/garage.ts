/** Player Career: his car. What he owns for it, what each milestone gives, buying and putting things on. For show only: no game reads it. Pure (a draft save is changed). */

import { FIRST_CAR, GARAGE_WAYS, MILESTONES, type Milestone, type Way } from "@/config/playerGarage";
import { ALL_DECAL_IDS, BOOST_IDS, CAR_IDS, decalOfTeam, FINISH_IDS, GOAL_IDS, PAINTS, WHEEL_IDS, type CarConfig } from "@/lib/garage/config";
import type { Garage, PlayerSave } from "./types";
import { pay } from "./life";
import { rankIndexOf, topPeak } from "./ranked";

const CHAMPION = 7;
const GC = 10;
const SSL = 13;
const won = (s: PlayerSave, kind: string) => s.titles.some((t) => t.kind === kind);

const REACHED: Record<Milestone, (s: PlayerSave) => boolean> = {
  champion: (s) => rankIndexOf(topPeak(s)) >= CHAMPION,
  gc: (s) => rankIndexOf(topPeak(s)) >= GC,
  ssl: (s) => rankIndexOf(topPeak(s)) >= SSL,
  contract: (s) => s.team?.kind === "org" || s.cards.some((c) => c.k === "debut") || s.history.some((h) => h.org !== null),
  regional: (s) => won(s, "regional"),
  lan: (s) => s.bests.major !== undefined || s.bests.worlds !== undefined,
  major: (s) => won(s, "major"),
  worlds: (s) => won(s, "worlds"),
  mvp: (s) => s.history.some((h) => h.awards.includes("mvp")) || s.titles.some((t) => t.mvp && (t.kind === "major" || t.kind === "worlds")),
  legend: (s) => s.cards.some((c) => c.k === "legend"),
};
export const reached = (s: PlayerSave, m: Milestone): boolean => REACHED[m](s);

export const wayOf = (id: string): Way | null => GARAGE_WAYS.get(id) ?? null;

export function owns(s: PlayerSave, id: string): boolean {
  const way = wayOf(id);
  return way === 0 || s.garage.owned.includes(id) || (typeof way === "string" && reached(s, way));
}

/** What a part of the car is made of, as items. */
export function itemOf(slot: keyof CarConfig, v: string | null): string | null {
  if (v === null) return null;
  return slot === "primary" || slot === "secondary" || slot.endsWith("Color") ? `paint:${v}` : `${slot}:${v}`;
}

/** The items of a change he does not have. */
export const missing = (s: PlayerSave, patch: Partial<CarConfig>): string[] => [
  ...new Set((Object.entries(patch) as [keyof CarConfig, string | null][]).map(([k, v]) => itemOf(k, v)).filter((id): id is string => id !== null && !owns(s, id))),
];

/** What a change costs him, or null when something in it is not for sale. */
export function costOf(s: PlayerSave, patch: Partial<CarConfig>): number | null {
  let sum = 0;
  for (const id of missing(s, patch)) {
    const way = wayOf(id);
    if (typeof way !== "number") return null;
    sum += way;
  }
  return sum;
}

/** Puts things on the car, buying what he does not have. It takes no time. */
export function fitCar(s: PlayerSave, patch: Partial<CarConfig>): boolean {
  const cost = costOf(s, patch);
  if (cost === null || cost > s.me.money) return false;
  for (const id of missing(s, patch)) {
    s.garage.owned.push(id);
    pay(s, "car", -(wayOf(id) as number));
  }
  s.garage.config = { ...s.garage.config, ...patch };
  return true;
}

/** Milestones whose present he has not seen yet. */
export const freshInGarage = (s: PlayerSave): Milestone[] => MILESTONES.filter((m) => !s.garage.seen.includes(m) && reached(s, m));
export const seeGarage = (s: PlayerSave): void => void s.garage.seen.push(...freshInGarage(s));

/** A club paints his car: its decal stays his when he moves on. */
export function clubGift(s: PlayerSave): void {
  for (const org of [s.team?.org, ...s.history.map((h) => h.org)]) {
    const id = org ? `decal:${decalOfTeam(org)}` : null;
    if (id && !s.garage.owned.includes(id)) s.garage.owned.push(id);
  }
}

// ---- the save ------------------------------------------------------------------

const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
/** The paint closest to a colour. */
export function paintNear(hex: string): string {
  const [r, g, b] = rgb(hex);
  const off = (c: string) => {
    const [x, y, z] = rgb(c);
    return (x - r) ** 2 + (y - g) ** 2 + (z - b) ** 2;
  };
  return PAINTS.reduce((best, c) => (off(c) < off(best) ? c : best));
}

/** The first car: the colour he picked, and that can of paint. */
export function newGarage(color: string): Garage {
  const primary = /^#[0-9a-f]{6}$/i.test(color) ? paintNear(color) : FIRST_CAR.primary;
  return { config: { ...FIRST_CAR, primary }, owned: wayOf(`paint:${primary}`) === 0 ? [] : [`paint:${primary}`], seen: [] };
}

/** A garage from any save: a new one when there is none; items no build knows any more fall back to the first car's. */
export function healGarage(s: PlayerSave): void {
  if (!s.garage) {
    s.garage = newGarage(s.me.color);
    seeGarage(s);
  }
  const c = s.garage.config;
  const pick = <T extends string>(ids: readonly T[], v: T, d: T): T => (ids.includes(v) ? v : d);
  const paint = <T extends string | null>(v: T, d: T): T => (v === null || (PAINTS as readonly string[]).includes(v) ? v : d);
  Object.assign(c, {
    car: pick(CAR_IDS, c.car, FIRST_CAR.car),
    primary: paint(c.primary, FIRST_CAR.primary),
    secondary: paint(c.secondary, FIRST_CAR.secondary),
    finish: pick(FINISH_IDS, c.finish, FIRST_CAR.finish),
    decal: pick(ALL_DECAL_IDS, c.decal, FIRST_CAR.decal),
    wheels: pick(WHEEL_IDS, c.wheels, FIRST_CAR.wheels),
    wheelColor: paint(c.wheelColor, null),
    boost: pick(BOOST_IDS, c.boost, FIRST_CAR.boost),
    boostColor: paint(c.boostColor, null),
    goal: pick(GOAL_IDS, c.goal, FIRST_CAR.goal),
    goalColor: paint(c.goalColor, null),
  });
  clubGift(s);
}
