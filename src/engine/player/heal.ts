/** Player Career: a save from an earlier build gets what it lacks. Additive: nothing it holds is touched. Pure. */

import type { PlayerSave } from "./types";

export const freshParts = (): Pick<PlayerSave, "drills" | "persona" | "tally" | "asks" | "scouts" | "press" | "duel"> => ({
  drills: {},
  persona: { star: 0, heart: 0, ice: 0 },
  tally: {},
  asks: null,
  scouts: { dream: null, tryAt: -99 },
  press: null,
  duel: { at: "", w: 0, l: 0 },
});

export function heal(s: PlayerSave): PlayerSave {
  const parts = freshParts();
  const missing = (Object.keys(parts) as (keyof typeof parts)[]).filter((k) => s[k] === undefined);
  return missing.length ? { ...s, ...Object.fromEntries(missing.map((k) => [k, parts[k]])) } : s;
}
