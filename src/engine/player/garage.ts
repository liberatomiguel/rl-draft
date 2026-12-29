/** Player Career: his car. What he owns for it, what each milestone gives, buying and putting things on. For show only: no game reads it. Pure (a draft save is changed). */

import { FIRST_CAR, GARAGE_WAYS, ITEM_COLORS, MILESTONES, SIDE_PAINT, type Milestone, type Way } from "@/config/playerGarage";
import { ACCOUNT_MOMENTS, ONLINE_FEATS, type AccountMoment } from "@/config/onlineGarage";
import { ALL_DECAL_IDS, BOOST_IDS, CAR_IDS, decalOfTeam, FINISH_IDS, GOAL_IDS, PAINTS, SIDE_PAINTS, WHEEL_IDS, type CarConfig } from "@/lib/garage/config";
import { playerMark, teamMark } from "../onlineGarage";
import type { Garage, PlayerSave } from "./types";
import { overallOf } from "./growth";
import { pay } from "./life";
import { peakRank } from "./ranked";

const CHAMPION = 7;
const GC = 10;
const SSL = 13;
const won = (s: PlayerSave, kind: string) => s.titles.some((t) => t.kind === kind);

const REACHED: Record<Milestone, (s: PlayerSave) => boolean> = {
  champion: (s) => peakRank(s) >= CHAMPION,
  gc: (s) => peakRank(s) >= GC,
  ssl: (s) => peakRank(s) >= SSL,
  contract: (s) => s.team?.kind === "org" || s.cards.some((c) => c.k === "debut") || s.history.some((h) => h.org !== null),
  regional: (s) => won(s, "regional"),
  lan: (s) => s.bests.major !== undefined || s.bests.worlds !== undefined,
  major: (s) => won(s, "major"),
  worlds: (s) => won(s, "worlds"),
  mvp: (s) => s.history.some((h) => h.awards.includes("mvp")) || s.titles.some((t) => t.mvp && (t.kind === "major" || t.kind === "worlds")),
  legend: (s) => s.cards.some((c) => c.k === "legend"),
};
export const reached = (s: PlayerSave, m: Milestone): boolean => REACHED[m](s);

const MOMENT: Record<AccountMoment, (s: PlayerSave) => boolean> = {
  cup: (s) => s.titles.length > 0,
  ch2: (s) => s.path.ch >= 2,
  ch3: (s) => s.path.ch >= 3,
  ch5: (s) => s.path.ch >= 5,
  home: (s) => s.gear.home >= 3,
  ovr70: (s) => overallOf(s.me.attrs) >= 70,
  ovr80: (s) => overallOf(s.me.attrs) >= 80,
  ovr90: (s) => overallOf(s.me.attrs) >= 90,
};

/** What this career gives the account's own garage (engine/onlineGarage): its moments, and the decal of every team he won Worlds with. */
export function accountMarks(s: PlayerSave): string[] {
  const teams = s.titles.flatMap((t) => {
    if (t.kind !== "worlds") return [];
    const org = t.s === s.clock.s && s.team?.name === t.team ? s.team.org : s.history.find((h) => h.s === t.s && h.team === t.team)?.org;
    return org && ONLINE_FEATS.has(`decal:org:${org}`) ? [teamMark(org)] : [];
  });
  return [...[...MILESTONES.filter((m) => reached(s, m)), ...ACCOUNT_MOMENTS.filter((m) => MOMENT[m](s))].map(playerMark), ...teams];
}

export const wayOf = (id: string): Way | null => GARAGE_WAYS.get(id) ?? null;

export function owns(s: PlayerSave, id: string): boolean {
  const way = wayOf(id);
  return way === 0 || s.garage.owned.includes(id) || (typeof way === "string" && reached(s, way));
}

/** What a part of the car is made of, as items. */
export function itemOf(slot: keyof CarConfig, v: string | null): string | null {
  if (v === null) return null;
  return slot === "primary" || slot === "secondary" ? `paint:${v}` : `${slot}:${v}`;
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
export function fitCar(s: PlayerSave, patch: Partial<Omit<CarConfig, "primary" | "secondary">>): boolean {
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
/** The paint closest to a colour, of all of them or of a side's. */
export function paintNear(hex: string, of: readonly string[] = PAINTS): string {
  const [r, g, b] = rgb(hex);
  const off = (c: string) => {
    const [x, y, z] = rgb(c);
    return (x - r) ** 2 + (y - g) ** 2 + (z - b) ** 2;
  };
  return of.reduce((best, c) => (off(c) < off(best) ? c : best));
}

export { SIDE_PAINT };
const PLAIN_SECOND = "#0e1525";
/** A second colour that shows on a paint: the dark one where they are the same. */
const secondOn = (paint: string, second: string): string => (paint === second ? PLAIN_SECOND : second);

/** Closer to orange than to blue. */
const warm = (hex: string) => rgb(hex)[0] > rgb(hex)[2];

/** The first car: blue on one side, orange on the other, with the colour he picked in the details of both. */
export function newGarage(color: string): Garage {
  const secondary = /^#[0-9a-f]{6}$/i.test(color) ? paintNear(color) : FIRST_CAR.secondary;
  return { config: { ...FIRST_CAR, primary: SIDE_PAINT.blue, secondary: secondOn(SIDE_PAINT.blue, secondary) }, orange: SIDE_PAINT.orange, orangeSecond: secondOn(SIDE_PAINT.orange, secondary), owned: [], seen: [] };
}

/** The car as it is on a side of the pitch. */
export const carOn = (g: Garage, side: "blue" | "orange"): CarConfig => (side === "blue" ? g.config : { ...g.config, primary: g.orange ?? SIDE_PAINT.orange, secondary: g.orangeSecond ?? g.config.secondary });

/** Paints the body or the decal on a side of the pitch. The body only takes the side's own paints; the decal takes any. */
export function paintSide(s: PlayerSave, side: "blue" | "orange", part: "primary" | "secondary", paint: string): boolean {
  const of: readonly string[] = part === "primary" ? SIDE_PAINTS[side] : PAINTS;
  if (!of.includes(paint)) return false;
  if (side === "blue") s.garage.config[part] = paint;
  else s.garage[part === "primary" ? "orange" : "orangeSecond"] = paint;
  return true;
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
  // One paint for both sides, before rc.15: it stays on the side it belongs to.
  if (!s.garage.orange || !(PAINTS as readonly string[]).includes(s.garage.orange)) {
    s.garage.orange = SIDE_PAINT.orange;
    if (warm(c.primary)) [s.garage.orange, c.primary] = [c.primary, SIDE_PAINT.blue];
  }
  // Any paint on any side, before rc.18: the closest of the side's own (PC66).
  c.primary = paintNear(c.primary, SIDE_PAINTS.blue);
  s.garage.orange = paintNear(s.garage.orange, SIDE_PAINTS.orange);
  s.garage.orangeSecond = paint(s.garage.orangeSecond ?? secondOn(s.garage.orange, c.secondary), c.secondary);
  // Colours were free before rc.20: the ones he has on are his (PC73).
  for (const k of ITEM_COLORS) if (c[k] !== null && !owns(s, `${k}:${c[k]}`)) s.garage.owned.push(`${k}:${c[k]}`);
  // The Fennec and the Dominus were free from rc.21 to rc.23: the one he drives stays his (PC83).
  if (!owns(s, `car:${c.car}`)) s.garage.owned.push(`car:${c.car}`);
  clubGift(s);
}
