/**
 * Player Career: the ambition of a season (PC103). From nineteen on he picks one of three for the year, an easy,
 * a hard and a very hard one, and meeting it takes him past what training still gives. Pure (a draft save is changed).
 */

import { AMBITIONS, AMBITION_IDS, PC_AMBITION as A, STATS, type AmbitionId } from "@/config/playerCareer";
import type { Attrs, PlayerSave } from "./types";
import { topPlace } from "./board";
import { ageAt } from "./calendar";
import { overallOf } from "./growth";
import { addRep } from "./life";
import { news } from "./news";
import { clampN, rngOf, round2 } from "./rand";
import { meanRating } from "./stats";

const titles = (s: PlayerSave, k: string): number => s.titles.filter((t) => t.kind === k && t.s === s.clock.s).length;

export interface AmbitionAt {
  v: number;
  of: number;
  /** Only the end of the year says: a mean and a vote can still change. */
  late?: true;
}

/** How far this season's has come. `place`: where the vote put him, once it is known. */
export function ambitionAt(s: PlayerSave, place: number | null = null): AmbitionAt | null {
  const a = s.ambition;
  if (!a) return null;
  const { of } = AMBITIONS[a.id];
  switch (a.id) {
    case "worldTitle":
      return { v: titles(s, "worlds"), of };
    case "twoMajors":
    case "oneMajor":
      return { v: titles(s, "major"), of };
    case "threeRegionals":
      return { v: titles(s, "regional"), of };
    case "goldenBoost":
    case "worldBest":
      return { v: place !== null && place <= of ? of : 0, of, late: true };
    case "ladderTop":
      return { v: (topPlace(s)?.place ?? 999) <= of ? of : 0, of };
    case "goodYear":
      return { v: s.season.games ? meanRating(s.season) : 0, of, late: true };
    case "manyGoals":
      return { v: s.season.goals, of };
    case "oneMind":
      return { v: s.team ? Math.floor(s.team.chem) : 0, of };
    case "moreFans":
      return { v: Math.max(0, Math.floor((s.me.fans / Math.max(1, a.fans) - 1) * 100)), of };
    case "clubGoal":
      return { v: s.team?.goal?.done ? 1 : 0, of };
  }
}

const fits = (s: PlayerSave, id: AmbitionId): boolean => {
  switch (id) {
    case "clubGoal":
      return s.team?.kind === "org";
    case "moreFans":
      return s.me.fans >= 1000 && s.me.fans < A.fansTop;
    case "ladderTop":
      return (topPlace(s)?.place ?? 999) > AMBITIONS.ladderTop.of;
    default:
      return true;
  }
};

/** The three for the next season, the easiest first; none before he is a pro of nineteen. */
export function ambitionPicks(s: PlayerSave): AmbitionId[] {
  if (ageAt(s.clock.s + 1) < A.age || s.path.ch < A.chapter) return [];
  const rng = rngOf(s.seed, `ambitions:${s.clock.s}`);
  return ([1, 2, 3] as const).map((tier) => {
    const list = AMBITION_IDS.filter((id) => AMBITIONS[id].tier === tier && fits(s, id));
    // Never the one he has just had, while there is another.
    const fresh = list.filter((id) => id !== s.ambition?.id);
    return rng.pick(fresh.length ? fresh : list);
  });
}

/** Points on the attributes he is behind in, whatever his level. Returns what it did to his overall. */
export function polish(attrs: Attrs, points: number): number {
  const was = overallOf(attrs);
  for (let left = points; left > 1e-6; left -= A.step) {
    const low = [...STATS].sort((a, b) => attrs[a] - attrs[b])[0];
    attrs[low] = round2(clampN(attrs[low] + (attrs[low] >= A.hard ? A.step / 2 : A.step), 30, 99));
  }
  return round2(overallOf(attrs) - was);
}

/** What meeting one gives his overall while nothing is at its ceiling. */
export const ambitionGain = (id: AmbitionId): number => round2(A.points[AMBITIONS[id].tier] / STATS.length);

/** Met, it pays on the spot. `end`: the season is over, with his place in the vote. */
export function checkAmbition(s: PlayerSave, end?: { place: number | null }): number {
  const a = s.ambition;
  const at = ambitionAt(s, end?.place ?? null);
  if (!a || a.done || !at || a.s !== s.clock.s || at.v < at.of || (at.late && !end)) return 0;
  if (a.id === "goodYear" && s.season.games < A.games) return 0;
  a.done = true;
  const { tier } = AMBITIONS[a.id];
  const up = polish(s.me.attrs, A.points[tier]);
  s.me.peakOvr = Math.max(s.me.peakOvr, overallOf(s.me.attrs));
  addRep(s, A.rep[tier]);
  s.drive = (s.drive ?? 0) + A.legacy[tier];
  news(s, "ambition", { amb: a.id, up });
  return up;
}

export function setAmbition(s: PlayerSave, id: AmbitionId | null): void {
  s.ambition = id ? { id, s: s.clock.s, fans: s.me.fans } : null;
}
