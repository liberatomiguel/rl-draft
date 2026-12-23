"use client";

import type { CareerCopy } from "@/content/careerCopy";
import type { CoachState } from "@/engine/career/types";
import { coachTrainingProfileOf } from "@/store/careerTraining";

/** How a coach develops: his quality against his ceiling, then the two rules every contract follows. */
export function CoachDevelopment({ coach, C }: { coach: CoachState; C: CareerCopy }) {
  const profile = coachTrainingProfileOf(coach)!;
  return (
    <span className="grid gap-1.5">
      <span className="font-semibold">{C.launch.coachGrowth(Math.round(profile.quality), profile.ceiling)}</span>
      <span>{C.launch.coachEvolution}</span>
      <span>{C.launch.coachRetainer}</span>
    </span>
  );
}
