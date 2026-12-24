/**
 * Player Career: the games to come, played on a copy of the save on the plan he
 * has now. The 3D stage loads the next one ahead with it; nothing is booked. Pure.
 */

import type { GameLine, MatchSide, PlayerSave } from "./types";
import { seriesGame, sessionGame } from "./flow";
import { seriesOver } from "./match";

export interface Watched {
  sides: readonly [MatchSide, MatchSide];
  line: GameLine;
  mmr?: number;
}

export function gamesOf(s: PlayerSave): Watched[] {
  if (s.phase === "session" && s.session) return s.session.games;
  if (s.phase === "event" && s.series) return s.series.games.map((line) => ({ sides: s.series!.sides, line }));
  return [];
}

/** The games so far and up to `ahead` more, as they would go. */
export function previewGames(s: PlayerSave, ahead: number): Watched[] {
  const t = structuredClone(s);
  for (let i = 0; i < ahead; i++) {
    if (t.phase === "session" && t.session && t.session.games.length < t.session.total) sessionGame(t);
    else if (t.phase === "event" && t.series && !seriesOver(t.series)) seriesGame(t);
    else break;
  }
  return gamesOf(t);
}
