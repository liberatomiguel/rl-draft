import type { CareerSave } from "@/engine/career/types";
import { seasonModelOf, weekAt, weekOfDay, type RaceKind } from "@/components/career/careerUi";

/**
 * The race a week is about: the Major's through the preseason and every split
 * week (its Major included); Worlds' in the windows between splits and on the
 * road to Worlds (W31–32).
 */
export function defaultRaceKind(save: CareerSave): RaceKind {
  const kind = weekAt(weekOfDay(save.clock.day), seasonModelOf(save)).kind;
  return kind === "window" || kind === "worldsWindow" || kind === "worlds" ? "worlds" : "major";
}
