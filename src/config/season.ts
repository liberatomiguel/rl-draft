/**
 * Season calendar (v2.0). The site is a static export with no server clock, so
 * the CURRENT season is a build-time constant: switching seasons is a deploy.
 * The client's UTC date drives everything date-based (dailies, missions, event
 * windows, the season countdown).
 *
 * `id` is the compatibility surface: profile saves tag their season-scoped
 * fields with it (`profile.season.id`), the cloud rows carry it (`season_id`),
 * and `src/engine/season.ts` resets + archives any save whose id differs.
 * Never reuse an id.
 *
 * Pre-season = everything before Season 1 (`PRESEASON_ID`). A save with no
 * `season` field at all is a pre-season save.
 */

export const PRESEASON_ID = 0;

export const SEASON = {
  id: 1,
  name: "Season 1",
  /** ISO dates (UTC). Season 1 opened on 12/11/2026 (the v2.0 deploy). Its
   *  length is NOT decided (Miguel, 12/11): `endsAt` / `weeks` are a nine-week
   *  placeholder that no screen shows (`seasonDaysLeft` / `seasonWeek` have no
   *  caller). Set them before putting a countdown or a weekly schedule on
   *  screen. The switch to Season 2 is a deploy that bumps `id`. */
  startsAt: "2026-11-12",
  endsAt: "2027-01-13",
  weeks: 9,
} as const;
