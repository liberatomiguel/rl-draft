/** Player Career: a chat of the save in words (PC126). */

import type { PlayerCopy } from "@/content/playerCopy";
import { LESSONS, type Write } from "@/engine/player/chat";
import type { ChatLine, ChatThread, EventKind, PlayerSave } from "@/engine/player/types";
import type { PageKey } from "../pages";
import { eventName, rankText } from "../shared";

export interface Bubble {
  t: string;
  by: "me" | "them" | "fact";
}
type Topic = keyof PlayerCopy["CHAT"]["k"];

const paramsOf = (C: PlayerCopy, s: PlayerSave, x: ChatLine) => ({
  me: s.me.name,
  ...x.p,
  ...(x.p?.event ? { eventName: eventName(C, x.p.event as EventKind) } : {}),
  ...(x.p?.rank !== undefined ? { rankName: rankText(C, Number(x.p.rank)) } : {}),
});

/** What was said over one subject, in order. */
export function bubblesOf(C: PlayerCopy, s: PlayerSave, t: ChatThread, x: ChatLine): Bubble[] {
  const K = C.CHAT;
  if (x.mine) {
    const what = x.k as Write;
    const v = Number(x.p?.v ?? 0);
    return [{ by: "me", t: K.say[what][v] }, t.real ? { by: "fact", t: K.fact[what](t.n) } : { by: "them", t: K.back[what][v] }];
  }
  const w = K.k[x.k as Topic];
  if (!w) return [];
  const said = w.m(paramsOf(C, s, x)).map((m): Bubble => ({ by: "them", t: m }));
  if (x.pick === undefined || !w.c?.[x.pick]) return said;
  return [...said, { by: "me", t: w.c[x.pick] }, { by: "them", t: w.r![x.pick] }];
}
export const answersOf = (C: PlayerCopy, x: ChatLine): readonly string[] => C.CHAT.k[x.k as Topic]?.c ?? [];

/** The page a lesson is about, for its button. */
const ABOUT: Record<string, PageKey> = { gTeam: "team", gSwap: "team" };
export const pageOfLesson = (k: string): PageKey | null => LESSONS.find((l) => l.id === k)?.opens?.[0] ?? ABOUT[k] ?? null;
export const isLesson = (k: string): boolean => LESSONS.some((l) => l.id === k);
