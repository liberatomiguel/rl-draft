/**
 * The career's screens, in the order of its rail. The rail (`CareerRail`), the
 * phone's bottom bar (`CareerTabBar`) and the page title (`CareerPageTitle`)
 * all read this one list. The rail groups them and shows every one at once.
 */

export type CareerPageKey =
  | "hub" | "squad" | "training" | "market" | "calendar" | "standings" | "finances" | "club" | "board" | "news" | "saves";

export interface CareerPageDef {
  key: CareerPageKey;
  href: string;
  /** The rail's group this screen sits in; HQ and the inbox stand alone on top. */
  group?: "team" | "season" | "club";
}

export const CAREER_PAGES: readonly CareerPageDef[] = [
  { key: "hub", href: "/career" },
  { key: "news", href: "/career/news" },
  { key: "squad", href: "/career/squad", group: "team" },
  { key: "training", href: "/career/training", group: "team" },
  { key: "market", href: "/career/market", group: "team" },
  { key: "calendar", href: "/career/calendar", group: "season" },
  { key: "standings", href: "/career/standings", group: "season" },
  { key: "finances", href: "/career/finances", group: "club" },
  { key: "club", href: "/career/club", group: "club" },
  { key: "board", href: "/career/board", group: "club" },
];

/** The save slots: a way out of this career, so it stands apart from its screens. */
export const CAREER_SAVES_HREF = "/career/saves";

/** What a phone keeps in its bottom bar; the rest sits under "More". */
export const PHONE_PAGES: readonly CareerPageKey[] = ["hub", "squad", "training", "market"];

/** The screen a route belongs to; the event, the season review and HQ itself are HQ's. */
export function careerPageOf(pathname: string): CareerPageKey {
  if (pathname.startsWith(CAREER_SAVES_HREF)) return "saves";
  return CAREER_PAGES.find((p) => p.key !== "hub" && pathname.startsWith(p.href))?.key ?? "hub";
}

/** The screens this save has (the board only where there is one). */
export function careerPagesFor(hasBoard: boolean): readonly CareerPageDef[] {
  return hasBoard ? CAREER_PAGES : CAREER_PAGES.filter((p) => p.key !== "board");
}
