/** Player Career: who he is becoming. Plays, answers and lives add up to three sides. Pure (a draft save is changed). */

import { PC_PERSONA as P, PERSONAS, type PersonaId } from "@/config/playerPlays";
import type { PlayerSave } from "./types";
import { news } from "./news";

export const personaLevelOf = (points: number): number => P.levels.filter((x) => points >= x).length;
export const personaLevel = (s: PlayerSave, id: PersonaId): number => personaLevelOf(s.persona[id]);

export function addPersona(s: PlayerSave, id: PersonaId, points: number): void {
  const was = personaLevel(s, id);
  s.persona[id] += points;
  const now = personaLevel(s, id);
  if (now > was) news(s, "persona", { persona: id, level: now });
}

/** The side that shows the most, once one does. */
export function personaTop(s: PlayerSave): PersonaId | null {
  const top = [...PERSONAS].sort((a, b) => s.persona[b] - s.persona[a])[0];
  return s.persona[top] >= P.levels[0] ? top : null;
}
