/**
 * The hand-over from the player career (engine/player/chair.ts): a retired
 * player takes a manager's career in the world he played in. Types only; the
 * store's `createCareerSave` reads them, and a career created any other way
 * has none of it.
 */

import type { CareerHonor } from "./honors";
import type { ClubSeasonSummary, WorldState } from "./types";

/** Who the manager was as a player. A record: no rule reads it. */
export interface ManagerPast {
  /** His seasons (absolute index), first and last. */
  from: number;
  to: number;
  peak: number;
  worlds: number;
  majors: number;
  regionals: number;
  /** His clubs, the first one first. */
  clubs: string[];
  /** The club he runs is the one he retired at, one he played for, or his own. */
  way: "stayed" | "back" | "own";
}

export interface CareerHeir {
  /** The first season he manages. */
  seasonIndex: number;
  /** His world on its first day. */
  world: WorldState;
  /** A club of his own, and who plays for it. */
  founded?: { name: string; playerIds: string[] };
  reputation: number;
  confidence: number;
  past: ManagerPast;
  /** The world champions of his years, and the Majors he won. */
  honors: CareerHonor[];
  /** Who held the seats of the Club Championship last season. */
  clubPrev: ClubSeasonSummary;
}
