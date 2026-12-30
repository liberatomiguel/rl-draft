/** Player Career: a chat of the save in words (PC126). */

import type { PlayerCopy } from "@/content/playerCopy";
import { LESSONS, type Write } from "@/engine/player/chat";
import type { ChatLine, EventKind, GuidePage, PlayerSave } from "@/engine/player/types";
import { PAGES } from "../pages";
import { eventName, rankText, type Area } from "../shared";

export interface Bubble {
  t: string;
  by: "me" | "them";
}
type Topic = keyof PlayerCopy["CHAT"]["k"];

const paramsOf = (C: PlayerCopy, s: PlayerSave, x: ChatLine) => ({
  me: s.me.name,
  ...x.p,
  ...(x.p?.event ? { eventName: eventName(C, x.p.event as EventKind) } : {}),
  ...(x.p?.rank !== undefined ? { rankName: rankText(C, Number(x.p.rank)) } : {}),
});

/** What was said over one subject, in order. */
export function bubblesOf(C: PlayerCopy, s: PlayerSave, x: ChatLine): Bubble[] {
  const K = C.CHAT;
  if (x.mine) {
    const what = x.k as Write;
    const v = Number(x.p?.v ?? 0);
    return [{ by: "me", t: K.say[what][v] }, { by: "them", t: K.back[what][v] }];
  }
  const w = K.k[x.k as Topic];
  if (!w) return [];
  const said = w.m(paramsOf(C, s, x)).map((m): Bubble => ({ by: "them", t: m }));
  if (x.pick === undefined || !w.c?.[x.pick]) return said;
  return [...said, { by: "me", t: w.c[x.pick] }, ...w.r![x.pick].split("\n").map((t): Bubble => ({ by: "them", t }))];
}
export const answersOf = (C: PlayerCopy, x: ChatLine): readonly string[] => C.CHAT.k[x.k as Topic]?.c ?? [];

/** Where the page a lesson opens is, and its name. */
const ABOUT: Record<string, GuidePage | "team" | "mail"> = { gNews: "news", gSocial: "social", gRanked: "ranked", gTrain: "training", gCup: "calendar", gGarage: "garage", gTeam: "team", gMail: "mail" };
export function placeOf(C: PlayerCopy, k: string): { page: GuidePage; name: string; area: Area; view: string } | null {
  const page = (LESSONS.find((l) => l.id === k)?.opens?.[0] ?? ABOUT[k]) as GuidePage | undefined;
  if (!page) return null;
  // His posts are a half of his profile.
  if (page === "social") return { page, name: C.SOCIAL.title, area: "player", view: "social" };
  const def = PAGES.find((p) => p.key === page);
  return def ? { page, name: C.NAV.page[def.key], area: def.area, view: def.views[0] } : null;
}
export const isLesson = (k: string): boolean => LESSONS.some((l) => l.id === k);
