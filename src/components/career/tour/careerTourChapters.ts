/**
 * Road to Worlds — which screens have a guided-tour chapter (pure, no React).
 *
 * rc.54 (Miguel, "the tutorial is overdone"): only the HQ (the mode's
 * introduction), Squad, Training and Finances keep one. Calendar, Market,
 * Standings, Inbox and Club have NO tour: no chapter opens there and the help
 * button is not shown.
 */

export type CareerTourChapter = "intro" | "hub" | "squad" | "training" | "finances";

/**
 * Every chapter, in tab order. v2.1.3 (R263): "intro" is the HQ's day-one
 * chapter (two steps, to the first event); the HQ chapter itself opens the
 * first time HQ is reached after an event. Not a route's chapter: CareerTour
 * picks it on the HQ (`hqAutoChapter`).
 */
export const CAREER_TOUR_CHAPTERS: readonly CareerTourChapter[] = ["intro", "hub", "squad", "training", "finances"];

/**
 * The chapter that opens by itself on the HQ: day one's short intro for a
 * player who has seen neither; the HQ chapter once the save has played an
 * event; nothing while the first event is still ahead. A player who saw the HQ
 * chapter before 2.1.3 gets neither.
 */
export function hqAutoChapter(seen: { intro: boolean; hub: boolean }, playedAnEvent: boolean): CareerTourChapter | null {
  if (seen.hub) return null;
  if (!seen.intro) return "intro";
  return playedAnEvent ? "hub" : null;
}

const CHAPTER_OF_ROUTE = new Map<string, CareerTourChapter>([
  ["/career", "hub"],
  ["/career/squad", "squad"],
  ["/career/training", "training"],
  ["/career/finances", "finances"],
]);

/** The route as the map keys it (no trailing slash). */
export const careerTourRoute = (pathname: string | null | undefined): string =>
  (pathname ?? "").replace(/\/$/, "") || "/";

/** The chapter of a career screen, or null when the screen has no tour. */
export function careerTourChapter(pathname: string | null | undefined): CareerTourChapter | null {
  return CHAPTER_OF_ROUTE.get(careerTourRoute(pathname)) ?? null;
}
