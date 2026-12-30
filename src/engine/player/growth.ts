/** Player Career: attributes, learning and ageing. Pure. */

import { PC_AGING, PC_CREATE, PC_DIFFICULTY, PC_GROWTH as G, PC_MOOD, STATS, TRAIT_FX } from "@/config/playerCareer";
import type { ArchetypeId, Attrs, PlayerSave, StatKey } from "./types";
import { ageAt } from "./calendar";
import { clampN, round2, rngOf, stepTable } from "./rand";
import { youthRules } from "./saga";

export const overallOf = (a: Attrs): number => STATS.reduce((sum, k) => sum + a[k], 0) / STATS.length;

/** The two attributes an archetype starts ahead in and learns faster. */
export const ARCHETYPE_STATS: Record<ArchetypeId, readonly StatKey[]> = {
  mechanical: ["mechanics", "offense"],
  anchor: ["defense", "consistency"],
  playmaker: ["experience", "offense"],
  icecold: ["clutch", "offense"],
  veteranmind: ["experience", "consistency"],
  allround: [],
};

export function startAttrs(archetype: ArchetypeId): Attrs {
  const up = ARCHETYPE_STATS[archetype];
  const out = {} as Attrs;
  for (const k of STATS) out[k] = PC_CREATE.base + (up.length === 0 ? 0 : up.includes(k) ? PC_CREATE.archetypeUp : -PC_CREATE.archetypeDown);
  return out;
}

/** What one full block is worth on an attribute at `v`, for this player today. */
export function blockGain(s: PlayerSave, k: StatKey, mult = 1): number {
  const v = s.me.attrs[k];
  const age = ageAt(s.clock.s);
  const reach = Math.max(G.floor, Math.pow(Math.max(0, 99 - v) / 49, G.curve));
  const tired = s.me.energy >= G.tiredFrom ? 1 : G.tiredMin + (1 - G.tiredMin) * (s.me.energy / G.tiredFrom);
  const affinity = ARCHETYPE_STATS[s.me.archetype].includes(k) ? G.affinity : 1;
  const trait = s.me.traits.includes("fastLearner") ? 1 + TRAIT_FX.fastLearner : 1;
  const early = 1 + G.early.mult * clampN((G.early.to - v) / (G.early.to - G.early.from), 0, 1);
  const mood = 1 + ((s.me.mood - PC_MOOD.even) / 100) * PC_MOOD.work;
  return G.base * reach * early * mood * stepTable(G.age, age) * tired * affinity * trait * PC_DIFFICULTY[s.diff].train * youthRules(s) * mult;
}

/** Add a gain to the save and to the log it belongs to. */
export function learn(s: PlayerSave, k: StatKey, mult: number, into: Partial<Attrs>): void {
  const before = s.me.attrs[k];
  const next = clampN(before + blockGain(s, k, mult), 30, 99);
  s.me.attrs[k] = round3(next);
  into[k] = round3((into[k] ?? 0) + (next - before));
  s.me.peakOvr = Math.max(s.me.peakOvr, overallOf(s.me.attrs));
}

const round3 = (n: number) => Math.round(n * 1000) / 1000;

/** How much each attribute asks for work: the ones behind, leaning to the archetype's own two. */
export function needOf(s: PlayerSave, k: StatKey): number {
  const own = ARCHETYPE_STATS[s.me.archetype];
  return overallOf(s.me.attrs) + 6 - (s.me.attrs[k] - (own.includes(k) ? 5 : 0) + (k === "clutch" ? 1.5 : 0));
}

/** Season points the decline takes off each attribute at this age (0 before the peak ends). */
export function declineAt(s: PlayerSave, age: number): Attrs {
  const out = {} as Attrs;
  const years = age - s.me.peakAge;
  const base = years <= 0 ? 0 : Math.min(PC_AGING.max, PC_AGING.first + PC_AGING.perYear * (years - 1));
  const mult = s.me.traits.includes("durable") ? 1 - TRAIT_FX.durable : 1;
  for (const k of STATS) out[k] = round2(base * PC_AGING.weight[k] * mult);
  return out;
}

export function peakAgeOf(seed: number): number {
  return rngOf(seed, "peak").int(PC_AGING.peak[0], PC_AGING.peak[1]);
}
