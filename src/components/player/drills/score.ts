import { PC_TRAIN } from "@/config/playerCareer";
import { clamp } from "./physics";

/** What the attempts are worth together, 0 to 1. */
export const share = (marks: readonly number[], of: number): number => clamp(marks.reduce((a, b) => a + b, 0) / of, 0, 1);

/** What playing it by hand adds to the block, 0 to `PC_TRAIN.hand` (the engine's `runProgram` does the same sum). */
export const handBonus = (perf: number): number => PC_TRAIN.hand * clamp((perf - PC_TRAIN.grades[1]) / (PC_TRAIN.grades[3] - PC_TRAIN.grades[1]), 0, 1);
