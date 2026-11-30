/**
 * The ways into Road to Worlds from the search pages.
 *
 * v2.1.2 (DESIGN-DECISIONS #313): the career landing's two buttons are the
 * wizard's two doors, so a search visitor lands on the road they picked
 * instead of the door screen: `?start=found` opens the founding wizard,
 * `?start=takeover` opens the takeover pick, and `&org=<orgId>` opens the pick
 * on that organization (the landing's org cards, the team pages). They link
 * to `/career/new` itself, a bare route, so a returning player with a free
 * slot starts a new career too instead of being sent to the one in progress.
 *
 * v2.0.33 (R136): `/career?start=quick` still runs the wizard's Quick start (a
 * random club, straight to the last step) for the links already out there.
 *
 * No imports on purpose: the content pages (shared path) read the hrefs.
 */
export const CAREER_QUICK_START_HREF = "/career?start=quick";

/** The founding wizard, past the door. */
export const CAREER_FOUND_HREF = "/career/new?start=found";

/** The takeover pick, past the door; with an org id, open on that organization. */
export function careerTakeoverHref(orgId?: string): string {
  return orgId ? `/career/new?start=takeover&org=${encodeURIComponent(orgId)}` : "/career/new?start=takeover";
}

/** Does this query string (`location.search`) ask for the Quick start? */
export function wantsQuickStart(search: string): boolean {
  return new URLSearchParams(search).get("start") === "quick";
}

/** The door this query string opens (`?start=found` / `?start=takeover`), or null for the door screen. */
export function careerDoorOf(search: string): "found" | "takeover" | null {
  const start = new URLSearchParams(search).get("start");
  return start === "found" || start === "takeover" ? start : null;
}

/** The organization a takeover link names (`&org=<orgId>`), or null. */
export function linkedOrgOf(search: string): string | null {
  const org = new URLSearchParams(search).get("org");
  return org && /^[a-z0-9-]{1,64}$/.test(org) ? org : null;
}

/** Where a player with no career goes: the wizard, keeping the Quick start. */
export function newCareerHref(search: string): string {
  return wantsQuickStart(search) ? "/career/new?start=quick" : "/career/new";
}
