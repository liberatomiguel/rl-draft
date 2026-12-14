/**
 * Road to Worlds — the reward frontier (v2.2.5, DESIGN-DECISIONS #370). Pure.
 *
 * A career pays the profile (Season XP, the Worlds counters behind the boards)
 * as it moves forward. Before this, the payment compared one write with the
 * previous one of the SAME save, so a save taken back in time (a save file
 * exported before the Worlds final and imported again, the same file in a
 * second slot, an older cloud copy kept on purpose) paid the same series,
 * titles and Worlds again on every replay.
 *
 * The frontier is the furthest point of each career (by `careerSeed`) that has
 * been paid: (season, day, seq). Along real play it only grows: the clock moves
 * forward and `seq` (the save's news/mail counter) never goes back. A write
 * whose PREVIOUS state is behind the frontier is a replay of ground already
 * paid, so it pays nothing; once the replay passes the frontier it pays again
 * from there. The profile keeps the frontier (synced with the account), so a
 * replay on another device is caught too.
 */

import type { CareerSave } from "./types";

/** [seasonIndex, day, seq]: compared in that order. */
export type CareerFrontier = readonly [number, number, number];

/** The profile's frontiers, keyed by `careerSeed`. */
export type CareerFrontiers = Record<string, CareerFrontier>;

export function frontierKey(save: Pick<CareerSave, "careerSeed">): string {
  return String(save.careerSeed);
}

export function frontierOf(save: Pick<CareerSave, "clock" | "seq">): CareerFrontier {
  return [save.clock.seasonIndex, save.clock.day, save.seq ?? 0];
}

export function compareFrontier(a: CareerFrontier, b: CareerFrontier): number {
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}

/** Is a write that starts from `prev` a replay of ground this career already paid? */
export function isCareerReplay(prev: Pick<CareerSave, "careerSeed" | "clock" | "seq">, frontiers: CareerFrontiers | undefined): boolean {
  const paid = frontiers?.[frontierKey(prev)];
  return paid !== undefined && isFrontier(paid) && compareFrontier(frontierOf(prev), paid) < 0;
}

/** The frontiers with `save`'s point folded in (the furthest wins). Same object when nothing moved. */
export function advanceFrontier(frontiers: CareerFrontiers | undefined, save: Pick<CareerSave, "careerSeed" | "clock" | "seq">): CareerFrontiers {
  const base = frontiers ?? {};
  const key = frontierKey(save);
  const point = frontierOf(save);
  const paid = base[key];
  if (paid && isFrontier(paid) && compareFrontier(point, paid) <= 0) return base;
  return { ...base, [key]: point };
}

/** Two devices' frontiers: per career, the furthest. Malformed entries are dropped. */
export function mergeFrontiers(a: CareerFrontiers | undefined, b: CareerFrontiers | undefined): CareerFrontiers {
  const out: Record<string, CareerFrontier> = {};
  for (const side of [a ?? {}, b ?? {}]) {
    for (const [key, point] of Object.entries(side)) {
      if (!isFrontier(point)) continue;
      const cur = out[key];
      if (!cur || compareFrontier(point, cur) > 0) out[key] = [point[0], point[1], point[2]];
    }
  }
  return out;
}

function isFrontier(v: unknown): v is CareerFrontier {
  return Array.isArray(v) && v.length === 3 && v.every((n) => typeof n === "number" && Number.isFinite(n));
}
