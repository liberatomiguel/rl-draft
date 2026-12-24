/** Player Career: his own records. Pure (a draft save is changed). */

import type { PlayerSave, RecordId } from "./types";
import { news } from "./news";

/** Lower is better only for a leaderboard place. */
export function note(s: PlayerSave, id: RecordId, v: number, ref?: string): void {
  const now = s.records[id];
  if (v <= 0 || (now && (id === "rank" ? v >= now.v : v <= now.v))) return;
  s.records[id] = { v, s: s.clock.s, w: s.clock.w, ...(ref ? { ref } : {}) };
  // The first marks of a career are no news.
  if (now && s.clock.s > 0 && id !== "streak" && id !== "rank") news(s, "record", { id, v });
}
