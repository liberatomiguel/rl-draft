/** Player Career: the feed. Keys and values only; the words are in the copy files. */

import type { NewsKind, PlayerSave } from "./types";

const KEEP = 60;

export function news(s: PlayerSave, k: NewsKind, p: Record<string, string | number> = {}): void {
  s.news.unshift({ id: s.nextNews++, k, s: s.clock.s, w: s.clock.w, p });
  if (s.news.length > KEEP) s.news.length = KEEP;
}
