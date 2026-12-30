/**
 * Player Career: its pages, in the order of the rail. The rail, the phone's bar and the title of a page all read this
 * list. A page may hold two views of the same thing (`views`); the address stays `#area/view`, as every link writes it.
 */

import { QUEUES } from "@/config/playerCareer";
import { MENTOR_FROM } from "@/engine/player/programs";
import { pageShown } from "@/engine/player/chat";
import type { PlayerSave } from "@/engine/player/types";
import type { Area } from "./shared";

export type PageKey = "home" | "chat" | "social" | "mail" | "news" | "profile" | "training" | "career" | "ranked" | "calendar" | "rlcs" | "team" | "clubs" | "house" | "people" | "money" | "garage";
export type PageGroup = "player" | "compete" | "life";

export interface PageDef {
  key: PageKey;
  area: Area;
  /** The views it answers to; the first is its address. What follows a dash is a filter of the view (`rlcs-EU`). */
  views: readonly string[];
  group?: PageGroup;
  /** The chapter that brings it: nothing opens before there is something in it. */
  from: number;
  /** On the rail with a lock from the first day, with the chapter that opens it (PC75). */
  shown?: true;
}

export const PAGES: readonly PageDef[] = [
  { key: "home", area: "home", views: [""], from: 1 },
  { key: "chat", area: "home", views: ["chat"], from: 1 },
  { key: "mail", area: "home", views: ["mail"], from: 1 },
  { key: "news", area: "compete", views: ["news"], from: 1 },
  { key: "profile", area: "player", views: ["", "overview", "skills", "inspiration"], group: "player", from: 1 },
  { key: "training", area: "player", views: ["training", "mechanics"], group: "player", from: 1 },
  { key: "social", area: "player", views: ["social"], group: "player", from: 1 },
  { key: "career", area: "player", views: ["career", "legacy"], group: "player", from: 2 },
  { key: "ranked", area: "compete", views: ["ranked", "", ...QUEUES], group: "compete", from: 1 },
  { key: "calendar", area: "compete", views: ["calendar"], group: "compete", from: 1 },
  { key: "rlcs", area: "compete", views: ["rlcs"], group: "compete", from: 2 },
  { key: "team", area: "team", views: ["", "team"], group: "compete", from: 2 },
  { key: "clubs", area: "team", views: ["offers", "interest"], group: "compete", from: 3 },
  { key: "house", area: "life", views: ["setup", "", "home"], group: "life", from: 2, shown: true },
  { key: "people", area: "life", views: ["people"], group: "life", from: 4 },
  { key: "money", area: "life", views: ["business"], group: "life", from: 3, shown: true },
  { key: "garage", area: "life", views: ["garage"], group: "player", from: 1 },
];

export const GROUPS: readonly PageGroup[] = ["player", "compete", "life"];

export const pagesOf = (s: PlayerSave): readonly PageDef[] => PAGES.filter((p) => s.path.ch >= p.from);

/** The ones on the rail: his friend shows them one at a time (PC126). A link to any other still opens it. */
export const railPages = (s: PlayerSave): readonly PageDef[] => pagesOf(s).filter((p) => pageShown(s, p.key));

/** What waits behind a lock on the rail: the house, then the money. */
export const lockedPages = (s: PlayerSave): readonly PageDef[] => PAGES.filter((p) => p.shown && s.path.ch < p.from);

/** The house opens in two steps: the desk, then everything that is not for playing (PC75). */
export const COMFORT_FROM = 3;

/** The page an address belongs to, and the view inside it; an address the career does not have yet is the home. */
export function pageAt(s: PlayerSave, area: Area, view: string): { page: PageDef; view: string } {
  const page = pagesOf(s).find((p) => p.area === area && p.views.includes(view.split("-")[0])) ?? PAGES[0];
  if (view === "inspiration" && s.path.ch < MENTOR_FROM) return { page, view: "" };
  if (view === "home" && s.path.ch < COMFORT_FROM) return { page, view: "setup" };
  return { page, view: page.key === "home" ? "" : view };
}

/** What a phone keeps in its bar; the rest sits under "More". */
export const phonePages = (s: PlayerSave): readonly PageKey[] => (s.path.ch >= 2 ? ["home", "training", "ranked", "team"] : ["home", "profile", "training", "ranked"]);
