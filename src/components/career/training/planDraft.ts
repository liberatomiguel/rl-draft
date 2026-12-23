/** The plan's four choices while the player is still changing them. */

import { scrimChoiceOf, simplePackageOf, type ScrimChoice } from "@/engine/career/training";
import type { SquadFocus, TrainingObjective, TrainingPackage, TrainingWorkload } from "@/engine/career/types";

export interface Picks {
  objective: TrainingObjective | null;
  focus: SquadFocus | null;
  workload: TrainingWorkload | null;
  scrims: ScrimChoice | null;
}

export function picksOf(pkg: TrainingPackage | null): Picks {
  return pkg
    ? { objective: pkg.objective, focus: pkg.focus, workload: pkg.workload, scrims: scrimChoiceOf(pkg) }
    : { objective: null, focus: null, workload: null, scrims: null };
}

export const samePicks = (a: Picks, b: Picks): boolean =>
  a.objective === b.objective && a.focus === b.focus && a.workload === b.workload && a.scrims === b.scrims;

/** The plan the picks make, once all four are in. */
export function packageOfPicks({ objective, focus, workload, scrims }: Picks): TrainingPackage | null {
  return objective && focus && workload && scrims ? simplePackageOf({ objective, focus, workload, scrims }) : null;
}
