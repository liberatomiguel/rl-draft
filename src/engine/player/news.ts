/** Player Career: the feed. Keys and values only; the words are in the copy files. */

import { PC_WIRE } from "@/config/playerCareer";
import { mailOfNews } from "./mail";
import type { NewsKind, PlayerSave, WireKind, WireRef } from "./types";

const KEEP = 60;

export function news(s: PlayerSave, k: NewsKind, p: Record<string, string | number> = {}): void {
  s.news.unshift({ id: s.nextNews++, k, s: s.clock.s, w: s.clock.w, p });
  if (s.news.length > KEEP) s.news.length = KEEP;
  mailOfNews(s, k, p);
}

/** A note for the newsroom: what the save would forget. */
export function wireNote(s: PlayerSave, k: WireKind, p: Record<string, string | number>, refs: WireRef[]): void {
  s.wire = [{ no: s.nextNews++, k, s: s.clock.s, w: s.clock.w, p, refs }, ...(s.wire ?? [])].slice(0, PC_WIRE.keep);
}
