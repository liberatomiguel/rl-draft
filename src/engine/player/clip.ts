/** Player Career: the goal worth posting (PC150). Out of the games he has just played, the best one he scored. Pure (a draft save is changed). */

import { PC_CLIP as K } from "@/config/playerCareer";
import type { Clip, GameLine, PlayerSave } from "./types";

const REGULATION = 300;

/** His goals in a game, each with how much it is worth showing. */
function goalsOf(g: GameLine): { clip: Pick<Clip, "t" | "score" | "m">; worth: number }[] {
  const score: [number, number] = [0, 0];
  const out: ReturnType<typeof goalsOf> = [];
  for (const e of g.ev) {
    if (e.k !== "goal") continue;
    score[e.s] += 1;
    if (e.s !== 0 || e.p !== 0) continue;
    const late = e.t > REGULATION ? K.overtime : e.t > REGULATION - K.lastSeconds && score[0] - score[1] === 1 ? K.winner : 0;
    out.push({ clip: { t: Math.round(e.t), score: [...score], ...(e.m ? { m: e.m } : {}) }, worth: 1 + (e.m ? K.mech : 0) + late });
  }
  return out;
}

/** The games are over: the best of his goals takes the place of the one he had. With none, the old one stays. */
export function noteClip(s: PlayerSave, games: readonly { line: GameLine; at: Omit<Clip, "t" | "score" | "m"> }[]): void {
  let best = 0;
  let top: Clip | null = null;
  for (const { line, at } of games)
    for (const x of goalsOf(line))
      if (x.worth >= best) {
        best = x.worth;
        top = { ...x.clip, ...at };
      }
  if (!top) return;
  s.clip = top;
  s.clips = [top, ...(s.clips ?? [])].slice(0, K.keep);
}

/** The goals he can post, newest first. A save from before has the one it kept. */
export const clipsOf = (s: PlayerSave): Clip[] => s.clips ?? (s.clip ? [s.clip] : []);
