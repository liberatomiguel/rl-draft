/**
 * Road to Worlds — the season clock (design doc §7).
 *
 * One season = CAREER_CALENDAR.weeksPerSeason (32) weeks:
 *   W1-2   preseason (transfer window open, sponsor offers)
 *   W3-10  Split 1 — open, R1, open, R2, open, R3, open, Major
 *   W11-12 window
 *   W13-20 Split 2 (same shape)
 *   W21-22 window
 *   W23-30 Split 3 (same shape)
 *   W31    Worlds window (1-week last roster call)
 *   W32    Worlds
 *
 * v2.0 (R40) the weekend is matchday: on a regional week the qualifier plays
 * SATURDAY (Swiss only) and the regional SUNDAY; a Major / Worlds opens
 * SATURDAY (lobby + Swiss stage) and plays its playoffs SUNDAY ("Championship
 * Sunday"); open weeks keep the Saturday unofficial cups. Day-of-week
 * constants live in CAREER_CALENDAR / CAREER_QUALIFIER.
 *
 * Everything here is pure and derived from balance config; the ONLY random
 * surface is the t2-offer roll, which is cursor-free (`derivedFloat`).
 *
 * `eventIdFor` produces the STABLE event-id grammar that seed streams are
 * derived from — it is a compatibility surface and must never change:
 *   "{seasonIndex}:{split}:reg{ordinal}:{region}" | "{seasonIndex}:{split}:major" |
 *   "{seasonIndex}:worlds"
 */

import {
  CAREER_CALENDAR,
  CAREER_CANCELLED_WORLDS,
  CAREER_CLUB,
  CAREER_EVENT_LAYOUTS,
  CAREER_QUALIFIER,
  CAREER_ROCKET_STREET,
  CAREER_SEASONS,
  CAREER_SLOTS,
  CAREER_UNOFFICIAL,
  CAREER_WORLD,
  FEATURES,
} from "@/config/balance";
import { PARTNER_EVENT_NAMES, ROCKET_STREET_EVENT_NAME, T2_EVENT_NAMES, T3_EVENT_NAMES } from "@/data/career/names";
import type { EventLayout, Region } from "../types";
import { derivedFloat, streams } from "./seeds";
import type { CalendarWeek, CareerEventDef, ClubEventRef } from "./types";

/** Canonical region order = the slot table's key order (single source). */
const REGION_ORDER = Object.keys(CAREER_SLOTS.major) as Region[];

// ---------------------------------------------------------------------------
// Club era (R269, R274): the season's MODEL — classic (<= 2026) or club
// (2027+). Every helper below takes an optional `model` (default "classic"),
// so classic-only callers stay exactly as they were; a caller that can meet a
// club season passes `seasonModelOf(save)`.
// ---------------------------------------------------------------------------

export type SeasonModel = "classic" | "club";

/** The calendar model of season `seasonIndex` for a save whose club era starts at `clubEraFrom`. */
export function seasonModelFor(clubEraFrom: number | undefined, seasonIndex: number): SeasonModel {
  return FEATURES.clubEra && clubEraFrom !== undefined && seasonIndex >= clubEraFrom ? "club" : "classic";
}

/**
 * Club era rc.3 (SPEC-PYRAMID §1, D7): does a club season play the regional
 * pyramid (Regional Cup, Regional Series, the 8-team league spread, the cash
 * flow)? A save already inside an rc.2 club season has no `clubPyramidFrom`
 * and keeps the rc.2 template until its next season turn.
 */
export function clubPyramidFor(clubEraFrom: number | undefined, clubPyramidFrom: number | undefined, seasonIndex: number): boolean {
  return seasonModelFor(clubEraFrom, seasonIndex) === "club" && clubPyramidFrom !== undefined && seasonIndex >= clubPyramidFrom;
}

/** rc.3: the pyramid read of a save's season (default: the season on its clock). */
export function clubPyramidOf(
  save: { clubEraFrom?: number; clubPyramidFrom?: number; clock: { seasonIndex: number } },
  seasonIndex: number = save.clock.seasonIndex,
): boolean {
  return clubPyramidFor(save.clubEraFrom, save.clubPyramidFrom, seasonIndex);
}

/** The calendar model of a save's season (default: the season on its clock). */
export function seasonModelOf(
  save: { clubEraFrom?: number; clock: { seasonIndex: number } },
  seasonIndex: number = save.clock.seasonIndex,
): SeasonModel {
  return seasonModelFor(save.clubEraFrom, seasonIndex);
}

/**
 * The model a season most likely plays when no save is at hand (display-only
 * callers such as a date stamp): club from CAREER_CLUB.fromSeasonIndex with
 * the flag on. Wrong only for an old save finishing 2027 classic (R274).
 */
export function defaultModelFor(seasonIndex: number): SeasonModel {
  return seasonModelFor(CAREER_CLUB.fromSeasonIndex, seasonIndex);
}

// ---------------------------------------------------------------------------
// Day clock (v0.2) — the playable unit. Weeks stay the scheduling skeleton;
// every helper here is pure arithmetic over CAREER_CALENDAR.
// ---------------------------------------------------------------------------

export const DAYS_PER_SEASON = CAREER_CALENDAR.weeksPerSeason * CAREER_CALENDAR.daysPerWeek;

/** 1..32 — the schedule week a day belongs to. */
export function weekOfDay(day: number): number {
  return Math.floor((day - 1) / CAREER_CALENDAR.daysPerWeek) + 1;
}

/** 1=Mon .. 7=Sun. */
export function dayOfWeekOf(day: number): number {
  return ((day - 1) % CAREER_CALENDAR.daysPerWeek) + 1;
}

/** The Monday of a schedule week, as a day number. */
export function firstDayOfWeek(week: number): number {
  return (week - 1) * CAREER_CALENDAR.daysPerWeek + 1;
}

/**
 * rc.34: the weeks whose Monday closes a split — W11, W21 and the Worlds
 * window's W31 (the Monday funnel settles the sponsor objective and resets
 * the one-bootcamp-a-split allowance there).
 */
export function splitBoundaryWeeks(model: SeasonModel = "classic"): number[] {
  if (model === "club") return [...CLUB_SPLIT_BOUNDARIES];
  const C = CAREER_CALENDAR;
  const first = C.preseasonWeeks + C.splitWeeks + 1;
  return [first, first + C.splitWeeks + C.windowWeeks, C.worldsWindowWeek];
}

/**
 * rc.34 (UX-01f, HQ decision 5-A): the last day before the next split
 * boundary after `day` — the Sunday before its Monday — or the season's last
 * day after the last one. A bootcamp bought on `day` lasts until then, and
 * the HQ projection runs to it.
 */
export function splitEndDayFor(day: number, model: SeasonModel = "classic"): number {
  const week = weekOfDay(day);
  const next = splitBoundaryWeeks(model).find((w) => w > week);
  return next ? firstDayOfWeek(next) - 1 : DAYS_PER_SEASON;
}

/** A weekday (1=Mon .. 7=Sun) of a schedule week, as a day number. */
function dayInWeek(week: number, dow: number): number {
  return (week - 1) * CAREER_CALENDAR.daysPerWeek + dow;
}

/**
 * The Saturday of a schedule week (CAREER_CALENDAR.eventDayOfWeek) — the
 * default matchday: unofficial cups, the qualifier, the Major/Worlds Swiss.
 * NOT every event's day any more (R40): the regional plays Sunday — read
 * `def.day` / `eventEndDayFor(def)` instead of assuming this.
 */
export function eventDayFor(week: number): number {
  return dayInWeek(week, CAREER_CALENDAR.eventDayOfWeek);
}

/** Mon-Fri are training days. */
export function isTrainingDay(day: number): boolean {
  return dayOfWeekOf(day) <= 5;
}

// --- Real calendar dates (pure civil-date arithmetic, no Date object) -------

/** days-from-civil (Howard Hinnant) — days since 1970-01-01 for y-m-d. */
function daysFromCivil(y: number, m: number, d: number): number {
  const yy = m <= 2 ? y - 1 : y;
  const era = Math.floor((yy >= 0 ? yy : yy - 399) / 400);
  const yoe = yy - era * 400;
  const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}

/** civil-from-days — inverse of daysFromCivil. */
function civilFromDays(z: number): { y: number; m: number; d: number } {
  z += 719468;
  const era = Math.floor((z >= 0 ? z : z - 146096) / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const y = yoe + era * 400;
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const m = mp + (mp < 10 ? 3 : -9);
  return { y: y + (m <= 2 ? 1 : 0), m, d };
}

function parseIso(date: string): number {
  const [y, m, d] = date.split("-").map((n) => Number.parseInt(n, 10));
  return daysFromCivil(y, m, d);
}

/** Epoch-days of a season's day 1 (infinite era: +52 weeks per extra season). */
function seasonStartEpoch(seasonIndex: number, model: SeasonModel = "classic"): number {
  // Club era (R269): 2027 starts Monday 12/10/2026, every later club season +364 days.
  if (model === "club") {
    return parseIso(CAREER_CLUB.firstStartDate) + 364 * (seasonIndex - CAREER_CLUB.fromSeasonIndex);
  }
  const last = CAREER_SEASONS.length - 1;
  if (seasonIndex <= last) return parseIso(CAREER_SEASONS[seasonIndex].startDate);
  // 364 days = 52 weeks — keeps day 1 on a Monday forever.
  return parseIso(CAREER_SEASONS[last].startDate) + 364 * (seasonIndex - last);
}

export interface CareerDate {
  y: number;
  /** 1..12 */
  m: number;
  /** 1..31 */
  d: number;
  /** 1=Mon .. 7=Sun (from the day grid, not recomputed). */
  dow: number;
}

/**
 * The real calendar date of a season day. Club era (R288, stage B): pass the
 * save (or its model) so an old save finishing 2027 on the classic calendar
 * shows classic dates; without one the season's default model dates it.
 */
export function dateOfDay(
  seasonIndex: number,
  day: number,
  model: SeasonModel | { clubEraFrom?: number } = defaultModelFor(seasonIndex),
): CareerDate {
  const m0 = typeof model === "string" ? model : seasonModelFor(model.clubEraFrom, seasonIndex);
  const { y, m, d } = civilFromDays(seasonStartEpoch(seasonIndex, m0) + (day - 1));
  return { y, m, d, dow: dayOfWeekOf(day) };
}

/** The schedule week a transfer window closes on (0..3 → preseason/mid/mid/worlds). */
export function windowCloseWeekFor(windowIdx: 0 | 1 | 2 | 3, model: SeasonModel = "classic"): number {
  if (model === "club") return CLUB_WINDOWS[windowIdx][1];
  const C = CAREER_CALENDAR;
  if (windowIdx === 0) return C.preseasonWeeks;
  if (windowIdx === 3) return C.worldsWindowWeek;
  return C.preseasonWeeks + windowIdx * (C.splitWeeks + C.windowWeeks);
}

/** The last day of a transfer window (its closing week's Sunday). */
export function windowCloseDayFor(windowIdx: 0 | 1 | 2 | 3, model: SeasonModel = "classic"): number {
  return windowCloseWeekFor(windowIdx, model) * CAREER_CALENDAR.daysPerWeek;
}

// ---------------------------------------------------------------------------
// Schedule
// ---------------------------------------------------------------------------

function buildSchedule(): CalendarWeek[] {
  const C = CAREER_CALENDAR;
  const weeks: CalendarWeek[] = [];

  for (let w = 1; w <= C.preseasonWeeks; w++) {
    weeks.push({ week: w, kind: "preseason", windowOpen: true });
  }

  let week = C.preseasonWeeks;
  for (let s = 1; s <= 3; s++) {
    const split = s as 1 | 2 | 3;
    for (let offset = 1; offset <= C.splitWeeks; offset++) {
      week += 1;
      const ordIdx = (C.regionalOffsets as readonly number[]).indexOf(offset);
      if (ordIdx >= 0) {
        weeks.push({
          week,
          kind: "regional",
          split,
          ordinal: (ordIdx + 1) as 1 | 2 | 3,
          windowOpen: false,
        });
      } else if (offset === C.majorOffset) {
        weeks.push({ week, kind: "major", split, windowOpen: false });
      } else {
        weeks.push({ week, kind: "open", split, windowOpen: false });
      }
    }
    // Mid-season windows only after splits 1 and 2 (the Worlds window is W31).
    if (split < 3) {
      for (let i = 0; i < C.windowWeeks; i++) {
        week += 1;
        weeks.push({ week, kind: "window", windowOpen: true });
      }
    }
  }

  weeks.push({ week: C.worldsWindowWeek, kind: "worldsWindow", windowOpen: true });
  weeks.push({ week: C.worldsWeek, kind: "worlds", windowOpen: false });
  return weeks;
}

/** The template is static per config — built once, handed out as copies. */
const SCHEDULE: readonly CalendarWeek[] = buildSchedule();

// ---------------------------------------------------------------------------
// Club era (R269, SPEC-ENGINE §1): the club week template. Same 32 weeks and
// the same four transfer windows (0 off-season, 1 winter, 2 mid-league, 3
// before the Finale); the "splits" are only the economy's thirds (sponsor
// objectives, bootcamps): W4-9, W13-21, W23-30.
// ---------------------------------------------------------------------------

const CLUB = CAREER_CLUB.calendar;
/** Each window's first and last week (index = window 0..3). */
const CLUB_WINDOWS: readonly (readonly [number, number])[] = [
  [1, CLUB.preseasonWeeks],
  CLUB.winterWindow,
  CLUB.midWindow,
  [CLUB.finalWindowWeek, CLUB.finalWindowWeek],
];
/** The Mondays that open each economy split, and the Mondays that close them. */
const CLUB_SPLIT_STARTS = [CLUB.preseasonWeeks + 1, CLUB.leagueOpenSwissWeek, CLUB.midWindow[1] + 2] as const;
const CLUB_SPLIT_BOUNDARIES = [CLUB.winterWindow[0], CLUB.midWindow[1] + 1, CLUB.finalWindowWeek] as const;
/** The league's last week (12 teams: 11 rounds; 8 teams end four weeks earlier). */
const CLUB_LAST_LEAGUE_WEEK = CLUB.leagueFirstWeek + 10;

function buildClubSchedule(): CalendarWeek[] {
  const weeks: CalendarWeek[] = [];
  const kickoff = new Set([...Object.values(CLUB.kickoffSwissWeek), ...Object.values(CLUB.kickoffFinalsWeek)]);
  for (let week = 1; week <= CAREER_CALENDAR.weeksPerSeason; week++) {
    const windowOpen = CLUB_WINDOWS.some(([a, b]) => week >= a && week <= b);
    const splitIdx = CLUB_SPLIT_STARTS.findIndex((start, i) => week >= start && week < CLUB_SPLIT_BOUNDARIES[i]);
    const split = splitIdx >= 0 ? ((splitIdx + 1) as 1 | 2 | 3) : undefined;
    let kind: CalendarWeek["kind"];
    if (week <= CLUB.preseasonWeeks) kind = "preseason";
    else if (week === CLUB.finaleWeek) kind = "finale";
    else if (week === CLUB.londonWeek) kind = "london";
    else if (kickoff.has(week) || week === CLUB.leagueOpenSwissWeek || week === CLUB.leagueOpenFinalsWeek) kind = "clubOpen";
    else if (week >= CLUB.leagueFirstWeek && week <= CLUB_LAST_LEAGUE_WEEK) kind = "league";
    else if (week === CLUB.challengerPlayoffsWeek) kind = "clubPlayoffs";
    else if (windowOpen) kind = "window";
    else kind = "open";
    weeks.push({ week, kind, ...(split ? { split } : {}), windowOpen });
  }
  return weeks;
}

const CLUB_SCHEDULE: readonly CalendarWeek[] = buildClubSchedule();

function scheduleOf(model: SeasonModel): readonly CalendarWeek[] {
  return model === "club" ? CLUB_SCHEDULE : SCHEDULE;
}

/** Club era: the Mondays that open the economy's three splits (classic: W3 / W13 / W23). */
export function splitStartWeeks(model: SeasonModel = "classic"): number[] {
  if (model === "club") return [...CLUB_SPLIT_STARTS];
  const C = CAREER_CALENDAR;
  return [1, 2, 3].map((s) => C.preseasonWeeks + 1 + (s - 1) * (C.splitWeeks + C.windowWeeks));
}

/** The full 32-week season template (fresh copies — safe to annotate/mutate). */
export function seasonSchedule(model: SeasonModel = "classic"): CalendarWeek[] {
  return scheduleOf(model).map((w) => ({ ...w }));
}

export function weekAt(week: number, model: SeasonModel = "classic"): CalendarWeek {
  const wk = scheduleOf(model)[week - 1];
  if (!wk) {
    throw new Error(`weekAt: week ${week} outside 1..${CAREER_CALENDAR.weeksPerSeason}`);
  }
  return { ...wk };
}

export function splitOfWeek(week: number, model: SeasonModel = "classic"): 1 | 2 | 3 | null {
  return scheduleOf(model)[week - 1]?.split ?? null;
}

/** True on any transfer-window week (preseason, mid windows, Worlds window). */
export function isWindowWeek(week: number, model: SeasonModel = "classic"): boolean {
  return scheduleOf(model)[week - 1]?.windowOpen ?? false;
}

/**
 * Which of the season's 4 transfer windows a week belongs to:
 * 0 = preseason (W1-2) · 1 = W11-12 · 2 = W21-22 · 3 = Worlds window (W31).
 * Null outside windows. Club era: W1-3 · W10-12 · W20-21 · W31.
 */
export function windowIndexOf(week: number, model: SeasonModel = "classic"): 0 | 1 | 2 | 3 | null {
  if (model === "club") {
    const idx = CLUB_WINDOWS.findIndex(([a, b]) => week >= a && week <= b);
    return idx >= 0 ? (idx as 0 | 1 | 2 | 3) : null;
  }
  const wk = SCHEDULE[week - 1];
  if (!wk?.windowOpen) return null;
  if (wk.kind === "preseason") return 0;
  if (wk.kind === "worldsWindow") return 3;
  // Mid windows sit after each (splitWeeks + windowWeeks) block.
  const C = CAREER_CALENDAR;
  const block = Math.floor((week - C.preseasonWeeks - 1) / (C.splitWeeks + C.windowWeeks));
  return (block + 1) as 1 | 2;
}

// ---------------------------------------------------------------------------
// Event ids & official events
// ---------------------------------------------------------------------------

/**
 * STABLE event-id grammar — feeds seed streams; never change it.
 * regional → "{seasonIndex}:{split}:reg{ordinal}:{region}"
 * major    → "{seasonIndex}:{split}:major"
 * worlds   → "{seasonIndex}:worlds"
 */
export function eventIdFor(
  seasonIndex: number,
  kind: "regional" | "qualifier" | "major" | "worlds",
  split?: 1 | 2 | 3,
  ordinal?: 1 | 2 | 3,
  region?: Region,
): string {
  if (kind === "worlds") return `${seasonIndex}:worlds`;
  if (split === undefined) throw new Error(`eventIdFor(${kind}) needs a split`);
  if (kind === "major") return `${seasonIndex}:${split}:major`;
  if (ordinal === undefined || region === undefined) {
    throw new Error(`eventIdFor(${kind}) needs an ordinal and a region`);
  }
  return kind === "qualifier"
    ? `${seasonIndex}:${split}:qual${ordinal}:${region}`
    : `${seasonIndex}:${split}:reg${ordinal}:${region}`;
}

/** v2.0 (R30 → R40): the qualifier's matchday on a regional week (Saturday). */
export function qualifierDayFor(week: number): number {
  return dayInWeek(week, CAREER_QUALIFIER.dayOfWeek);
}

/** v2.0 (R40): the regional's matchday on a regional week (Sunday). */
export function regionalDayFor(week: number): number {
  return dayInWeek(week, CAREER_CALENDAR.regionalDayOfWeek);
}

/**
 * v2.0 (R40): a Major or Worlds spans the weekend — Saturday opens it (lobby
 * + Swiss stage, `def.day`), Sunday plays the playoffs. Every other event is
 * a one-day event.
 */
export function isTwoDayEvent(def: Pick<CareerEventDef, "tier">): boolean {
  return def.tier === "major" || def.tier === "worlds";
}

/**
 * v2.0 (R40): the day an event's playoffs are played — Sunday of the week for
 * a two-day event ("Championship Sunday"), the event's own day otherwise.
 * Derived from the week (never persisted), so legacy defs need no new field.
 */
export function playoffsDayFor(def: Pick<CareerEventDef, "tier" | "week" | "day">): number {
  return isTwoDayEvent(def) ? dayInWeek(def.week, CAREER_CALENDAR.playoffsDayOfWeek) : def.day;
}

/**
 * v2.0 (R40): the last day an event occupies — where its result lands (and
 * where an event the user is not playing resolves headlessly).
 */
export function eventEndDayFor(def: Pick<CareerEventDef, "tier" | "week" | "day">): number {
  return playoffsDayFor(def);
}

/**
 * v2.0 (R30, re-timed by R40): the Saturday qualifiers of a regional week —
 * one per region, same split/ordinal grammar as the regional they feed, a
 * Swiss-ONLY format (the 8 that reach 3 wins qualify; no playoffs, no
 * champion). [] on other weeks. Kept SEPARATE from officialEventDefsForWeek
 * (that list is the points events: regionals, Majors, Worlds).
 */
export function qualifierDefsForWeek(seasonIndex: number, week: number, model: SeasonModel = "classic"): CareerEventDef[] {
  // Club era: no regional qualifiers (an Open's Swiss groups are official events of their own).
  if (model === "club") return [];
  const wk = weekAt(week);
  if (wk.kind !== "regional") return [];
  const split = wk.split as 1 | 2 | 3;
  const ordinal = wk.ordinal as 1 | 2 | 3;
  const day = qualifierDayFor(week);
  return REGION_ORDER.map((region) => ({
    id: eventIdFor(seasonIndex, "qualifier", split, ordinal, region),
    tier: "qualifier" as const,
    region,
    seasonIndex,
    week,
    day,
    split,
    ordinal,
    name: `${region} Qualifier ${ordinal}`,
    format: "swissOnly" as const,
  }));
}

/** The regional a qualifier feeds (same week/region), or null. */
export function regionalForQualifier(def: CareerEventDef): CareerEventDef | null {
  if (def.tier !== "qualifier" || !def.region || def.club) return null;
  return (
    officialEventDefsForWeek(def.seasonIndex, def.week).find(
      (d) => d.tier === "regional" && d.region === def.region,
    ) ?? null
  );
}

/**
 * v2.2 event formats: the shape of a season's Majors / Worlds — its dataset
 * row, then the rows in rotation from the first infinite season. Null with
 * FEATURES.eventFormats off (the classic shape).
 */
export function eventLayoutFor(seasonIndex: number, tier: "major" | "worlds"): EventLayout | null {
  if (!FEATURES.eventFormats) return null;
  const rows = CAREER_EVENT_LAYOUTS.seasons;
  const row =
    seasonIndex < INFINITE_FROM
      ? rows[Math.max(0, seasonIndex)]
      : rows[(seasonIndex - INFINITE_FROM) % rows.length];
  return row ? row[tier] : null;
}

/** v2.0 (C1): this season's World Championship is not played (CAREER_CANCELLED_WORLDS — Season X, the pandemic). */
export function worldsCancelledIn(seasonIndex: number): boolean {
  return CAREER_CANCELLED_WORLDS.seasonIndexes.includes(seasonIndex);
}

/** `{ layout }` when there is one; nothing otherwise (defs stay byte-identical with the flag off). */
function layoutField(layout: EventLayout | null): { layout?: EventLayout } {
  return layout ? { layout } : {};
}

/**
 * The official events scheduled on a given week: one regional PER REGION on a
 * regional week (all 7 resolve in the same world tick), one cross-region Major
 * on a major week, the Worlds event on W32, [] otherwise.
 * v2.0 (R40): `day` is the day each event OPENS — the regionals' Sunday, the
 * Major/Worlds Saturday (their playoffs follow on `playoffsDayFor(def)`).
 */
export function officialEventDefsForWeek(
  seasonIndex: number,
  week: number,
  model: SeasonModel = "classic",
  /** rc.3: a club season's template (false: rc.2's — no Cup, no Series, the 8-team leagues W15–21). */
  pyramid: boolean = true,
): CareerEventDef[] {
  if (model === "club") return clubEventDefsForWeek(seasonIndex, week, pyramid);
  const wk = weekAt(week);
  const day = eventDayFor(week);

  if (wk.kind === "regional") {
    const split = wk.split as 1 | 2 | 3;
    const ordinal = wk.ordinal as 1 | 2 | 3;
    const regionalDay = regionalDayFor(week);
    return REGION_ORDER.map((region) => ({
      id: eventIdFor(seasonIndex, "regional", split, ordinal, region),
      tier: "regional" as const,
      region,
      seasonIndex,
      week,
      day: regionalDay,
      split,
      ordinal,
      name: `${region} Regional ${ordinal}`,
      format: "swiss" as const,
    }));
  }

  if (wk.kind === "major") {
    const split = wk.split as 1 | 2 | 3;
    return [
      {
        id: eventIdFor(seasonIndex, "major", split),
        tier: "major",
        seasonIndex,
        week,
        day,
        split,
        name: `Split ${split} Major`,
        format: "swiss",
        ...layoutField(eventLayoutFor(seasonIndex, "major")),
      },
    ];
  }

  if (wk.kind === "worlds") {
    // v2.0 (C1): Season X's Worlds was cancelled — the week has no event.
    if (worldsCancelledIn(seasonIndex)) return [];
    return [
      {
        id: eventIdFor(seasonIndex, "worlds"),
        tier: "worlds",
        seasonIndex,
        week,
        day,
        name: "World Championship",
        format: "swiss",
        ...layoutField(eventLayoutFor(seasonIndex, "worlds")),
      },
    ];
  }

  return [];
}

// ---------------------------------------------------------------------------
// Club era (R268, SPEC-ENGINE §2): the Club Championship's events per week.
// Static per season (the Calendar can list them); who plays each is the
// season's club state (engine/career/clubEra). Ids are additive grammar:
//   {s}:club:kopen:{r}:sw{g} · {s}:club:kopen:{r} · {s}:club:london ·
//   {s}:club:lopen:{r}:sw{g} · {s}:club:lopen:{r} · {s}:club:league:{r}:r{n} ·
//   {s}:club:chal:{r}:r{n} · {s}:club:chalpo:{r} · {s}:club:finale
// rc.3 (SPEC-PYRAMID §2, the pyramid template only):
//   {s}:club:cup:{r}:r{n} · {s}:club:series:{r}:{n} · {s}:club:seriesfin:{r}
// ---------------------------------------------------------------------------

const PYR = CAREER_CLUB.pyramid;

/** League / Challenger rounds a region plays (a single round robin). */
export function clubLeagueRoundsFor(region: Region): number {
  return (CAREER_CLUB.leagueSize[region] ?? 8) - 1;
}

/**
 * The week a region's league round `round` (1-based) is played. rc.3 (§2.1):
 * on the pyramid template an 8-team region spreads its seven rounds over
 * W15–25 (`pyramid.league8Weeks`); without a region, or on rc.2's template,
 * one round a week from W15.
 */
export function clubLeagueWeekOf(round: number, region?: Region, pyramid: boolean = true): number {
  if (pyramid && region && (CAREER_CLUB.leagueSize[region] ?? 8) < 12) {
    const w = PYR.league8Weeks[round - 1];
    if (w !== undefined) return w;
  }
  return CLUB.leagueFirstWeek + round - 1;
}

/** rc.3: a region's Regional Cup field (32 in EU / NA, 16 elsewhere). */
export function clubCupSizeOf(region: Region): number {
  return PYR.cup.fieldSize[region] ?? 16;
}

/** rc.3: a region's Regional Cup rounds (the final included): 5 for 32, 4 for 16. */
export function clubCupRoundsOf(region: Region): number {
  return Math.round(Math.log2(clubCupSizeOf(region)));
}

/** rc.3: the teams left in a Cup round (32, 16, 8, 4, 2: the final). */
export function clubCupTeamsLeftOf(region: Region, round: number): number {
  return clubCupSizeOf(region) / 2 ** (round - 1);
}

/** rc.3: the round (1-based) of a region's Cup with `left` teams left, or null. */
export function clubCupRoundWithLeft(region: Region, left: number): number | null {
  for (let r = 1; r <= clubCupRoundsOf(region); r++) if (clubCupTeamsLeftOf(region, r) === left) return r;
  return null;
}

/** rc.3: the week of a region's Cup round (Wednesday ties; the final on Saturday of W28). */
export function clubCupWeekOf(region: Region, round: number): number {
  const weeks = PYR.cup.roundWeeks[clubCupSizeOf(region)] ?? PYR.cup.roundWeeks[16];
  return weeks[Math.min(weeks.length, Math.max(1, round)) - 1];
}

/** rc.3: the Regional Series' stop count (ten Sunday stops). */
export function clubSeriesStopCount(): number {
  return PYR.series.stopWeeks.length;
}

/** rc.3: the Series stop (1-based) played in a week, or null. */
export function clubSeriesStopOfWeek(week: number): number | null {
  const i = PYR.series.stopWeeks.indexOf(week);
  return i >= 0 ? i + 1 : null;
}

/** The stable id of a club event (seed streams derive from it). */
export function clubEventIdFor(seasonIndex: number, ref: ClubEventRef): string {
  const r = ref.region;
  switch (ref.kind) {
    case "kopen":
    case "lopen":
      return ref.phase === "swiss" ? `${seasonIndex}:club:${ref.kind}:${r}:sw${ref.group ?? 1}` : `${seasonIndex}:club:${ref.kind}:${r}`;
    case "league":
    case "chal":
      return `${seasonIndex}:club:${ref.kind}:${r}:r${ref.round ?? 1}`;
    case "chalpo":
      return `${seasonIndex}:club:chalpo:${r}`;
    case "london":
      return `${seasonIndex}:club:london`;
    case "cup":
      return `${seasonIndex}:club:cup:${r}:r${ref.round ?? 1}`;
    case "series":
      return `${seasonIndex}:club:series:${r}:${ref.stop ?? 1}`;
    case "seriesfin":
      return `${seasonIndex}:club:seriesfin:${r}`;
    default:
      return `${seasonIndex}:club:finale`;
  }
}

const CLUB_EVENT_NAMES: Record<ClubEventRef["kind"], string> = {
  kopen: "Kick-Off Open",
  london: "Club Kick-Off London",
  lopen: "Club League Open",
  league: "Club League",
  chal: "Challenger League",
  chalpo: "Challenger Playoffs",
  finale: "Club Finale",
  cup: "Regional Cup",
  series: "Regional Series",
  seriesfin: "Regional Series Finals",
};

/** rc.3: a Cup round's English name by the teams left (the feed stores it; `clubRefOfEventName` reads it back). */
const CUP_ROUND_NAMES: Record<number, string> = { 32: "Round of 32", 16: "Round of 16", 8: "Quarterfinal", 4: "Semifinal", 2: "Final" };

/**
 * Club era (stage B, B1.7): the club ref an event id names, or null for any
 * other id (the inverse of `clubEventIdFor`; a competition key such as
 * "league:EU" — a table, not one round — reads too). The screens name club
 * events from copy by this ref.
 */
export function clubRefOfEventId(id: string): ClubEventRef | null {
  const comp = /^(kopen|lopen|league|chal|chalpo|london|finale|cup|series|seriesfin)(?::([A-Z]+))?$/.exec(id);
  if (comp) return { kind: comp[1] as ClubEventRef["kind"], ...(comp[2] ? { region: comp[2] as Region } : {}) };
  const m = /^\d+:club:(kopen|lopen|league|chal|chalpo|london|finale|cup|series|seriesfin)(?::([A-Z]+))?(?::(sw[12]|r\d+|\d+))?$/.exec(id);
  if (!m) return null;
  const ref: ClubEventRef = { kind: m[1] as ClubEventRef["kind"] };
  if (m[2]) ref.region = m[2] as Region;
  const tail = m[3];
  if (ref.kind === "kopen" || ref.kind === "lopen") {
    ref.phase = tail?.startsWith("sw") ? "swiss" : "finals";
    if (ref.phase === "swiss") ref.group = Number(tail!.slice(2)) as 1 | 2;
  }
  if (tail?.startsWith("r")) ref.round = Number(tail.slice(1));
  if (ref.kind === "series" && tail && /^\d+$/.test(tail)) ref.stop = Number(tail);
  return ref;
}

/** English display name (the screens may name it from copy by `def.club`). */
export function clubEventNameFor(ref: ClubEventRef): string {
  const base = CLUB_EVENT_NAMES[ref.kind];
  const region = ref.region ? `${ref.region} ` : "";
  if ((ref.kind === "kopen" || ref.kind === "lopen") && ref.phase === "swiss") return `${region}${base} · Swiss ${ref.group ?? 1}`;
  if (ref.kind === "league" || ref.kind === "chal") return `${region}${base} · Round ${ref.round ?? 1}`;
  if (ref.kind === "cup") {
    const left = clubCupTeamsLeftOf((ref.region ?? "EU") as Region, ref.round ?? 1);
    return `${region}${base} · ${CUP_ROUND_NAMES[left] ?? `Round ${ref.round ?? 1}`}`;
  }
  if (ref.kind === "series") return `${region}${base} · Stop ${ref.stop ?? 1}`;
  return `${region}${base}`;
}

/**
 * Club era: the club ref an event's English name spells (the inverse of
 * `clubEventNameFor`), or null for any other name. Feed posts and stored
 * moments keep only the name; the screens re-name them from copy by this.
 */
export function clubRefOfEventName(name: string): ClubEventRef | null {
  const m =
    /^(?:([A-Z]+) )?(Kick-Off Open|Club Kick-Off London|Club League Open|Club League|Challenger League|Challenger Playoffs|Club Finale|Regional Cup|Regional Series Finals|Regional Series)(?: · Swiss (\d+)| · Round (\d+)| · Stop (\d+)| · (Round of 32|Round of 16|Quarterfinal|Semifinal|Final))?$/.exec(
      name,
    );
  if (!m) return null;
  const kind = (Object.keys(CLUB_EVENT_NAMES) as ClubEventRef["kind"][]).find((k) => CLUB_EVENT_NAMES[k] === m[2])!;
  const ref: ClubEventRef = { kind } as ClubEventRef;
  if (m[1]) (ref as { region?: string }).region = m[1];
  if (m[3]) Object.assign(ref, { phase: "swiss", group: Number(m[3]) });
  if (m[4]) Object.assign(ref, { round: Number(m[4]) });
  if (m[5]) Object.assign(ref, { stop: Number(m[5]) });
  if (m[6] && kind === "cup") {
    const left = Number(Object.entries(CUP_ROUND_NAMES).find(([, n]) => n === m[6])?.[0] ?? 0);
    const round = clubCupRoundWithLeft((ref.region ?? "EU") as Region, left);
    if (round) Object.assign(ref, { round });
  }
  return ref;
}

/** The weekday a club event opens on: Saturday, a Cup tie Wednesday (its final Saturday), a Series stop Sunday. */
function clubEventDowOf(ref: ClubEventRef): number {
  if (ref.kind === "cup") return (ref.round ?? 1) >= clubCupRoundsOf((ref.region ?? "EU") as Region) ? PYR.cup.finalDow : PYR.cup.dow;
  if (ref.kind === "series" || ref.kind === "seriesfin") return PYR.series.dow;
  return CLUB.matchdayDow;
}

/** The def of one club event (week and day from the club template; rc.3: `pyramid` false = rc.2's). */
export function clubEventDef(seasonIndex: number, ref: ClubEventRef, pyramid: boolean = true): CareerEventDef {
  const week = clubEventWeekOf(ref, pyramid);
  const base = {
    id: clubEventIdFor(seasonIndex, ref),
    ...(ref.region ? { region: ref.region } : {}),
    seasonIndex,
    week,
    day: dayInWeek(week, clubEventDowOf(ref)),
    ...(splitOfWeek(week, "club") ? { split: splitOfWeek(week, "club")! } : {}),
    name: clubEventNameFor(ref),
    club: { ...ref },
  };
  switch (ref.kind) {
    // rc.3: a Cup round is every tie of the round (the league matchday's bracket; the final Bo7, playoffs.playoffBestOf).
    case "cup":
      return { ...base, tier: "regional", format: "swiss", layout: { stage: "none", bracket: "round" } };
    // rc.3: a Series stop is the classic regional (16-team Swiss into the 8-team double elimination), one Sunday.
    case "series":
      return { ...base, tier: "regional", format: "swiss" };
    // rc.3: the Series Finals: the points top 8 in the 8-team hybrid bracket, one Sunday (R319).
    case "seriesfin":
      return { ...base, tier: "regional", format: "swiss", layout: { stage: "none", bracket: "hybrid8" } };
    case "kopen":
    case "lopen":
      return ref.phase === "swiss"
        ? { ...base, tier: "qualifier", format: "swissOnly" }
        : { ...base, tier: "regional", format: "swiss", layout: { stage: "gsl8", bracket: "hybrid8" } };
    case "london":
      return { ...base, tier: "major", format: "swiss", layout: { stage: "none", bracket: "double24" } };
    case "league":
    case "chal":
      return { ...base, tier: "regional", format: "swiss", layout: { stage: "none", bracket: "round" } };
    case "chalpo":
      return { ...base, tier: "regional", format: "swiss", layout: { stage: "none", bracket: "single4" } };
    default:
      return { ...base, tier: "worlds", format: "swiss", layout: { stage: "swiss", bracket: "hybrid8" } };
  }
}

/** The club template week of an event (rc.3: `pyramid` false = rc.2's template). */
export function clubEventWeekOf(ref: ClubEventRef, pyramid: boolean = true): number {
  const r = ref.region ?? "EU";
  switch (ref.kind) {
    case "kopen":
      return ref.phase === "swiss" ? CLUB.kickoffSwissWeek[r] : CLUB.kickoffFinalsWeek[r];
    case "lopen":
      return ref.phase === "swiss" ? CLUB.leagueOpenSwissWeek : CLUB.leagueOpenFinalsWeek;
    case "league":
    case "chal":
      return clubLeagueWeekOf(ref.round ?? 1, r as Region, pyramid);
    case "cup":
      return clubCupWeekOf(r as Region, ref.round ?? 1);
    case "series":
      return PYR.series.stopWeeks[(ref.stop ?? 1) - 1] ?? PYR.series.stopWeeks[0];
    case "seriesfin":
      return PYR.series.finalsWeek;
    case "chalpo":
      return CLUB.challengerPlayoffsWeek;
    case "london":
      return CLUB.londonWeek;
    default:
      return CLUB.finaleWeek;
  }
}

function clubEventDefsForWeek(seasonIndex: number, week: number, pyramid: boolean): CareerEventDef[] {
  const refs: ClubEventRef[] = [];
  const opens = (kind: "kopen" | "lopen", regions: readonly Region[]) => {
    for (const region of regions) {
      for (const group of [1, 2] as const) {
        const ref: ClubEventRef = { kind, region, phase: "swiss", group };
        if (clubEventWeekOf(ref) === week) refs.push(ref);
      }
      const finals: ClubEventRef = { kind, region, phase: "finals" };
      if (clubEventWeekOf(finals) === week) refs.push(finals);
    }
  };
  opens("kopen", REGION_ORDER.filter((r) => CAREER_CLUB.kickoffRegions.includes(r)));
  if (week === CLUB.londonWeek) refs.push({ kind: "london" });
  opens("lopen", REGION_ORDER);
  for (const region of REGION_ORDER) {
    for (let round = 1; round <= clubLeagueRoundsFor(region); round++) {
      if (clubLeagueWeekOf(round, region, pyramid) === week) refs.push({ kind: "league", region, round }, { kind: "chal", region, round });
    }
  }
  if (week === CLUB.challengerPlayoffsWeek) for (const region of REGION_ORDER) refs.push({ kind: "chalpo", region });
  if (week === CLUB.finaleWeek) refs.push({ kind: "finale" });
  // rc.3 (SPEC-PYRAMID §2.2–§2.3): the Regional Cup's rounds and the Regional Series, every region.
  if (pyramid) {
    for (const region of REGION_ORDER) {
      for (let round = 1; round <= clubCupRoundsOf(region); round++) {
        if (clubCupWeekOf(region, round) === week) refs.push({ kind: "cup", region, round });
      }
    }
    const stop = clubSeriesStopOfWeek(week);
    if (stop) for (const region of REGION_ORDER) refs.push({ kind: "series", region, stop });
    if (week === PYR.series.finalsWeek) for (const region of REGION_ORDER) refs.push({ kind: "seriesfin", region });
  }
  return refs.map((ref) => clubEventDef(seasonIndex, ref, pyramid));
}

// ---------------------------------------------------------------------------
// Unofficial offers (t3 Community Cup · t2 Invitational)
// ---------------------------------------------------------------------------

/** Club weeks that can host an unofficial cup for a side with no official event that week. */
const CLUB_CUP_KINDS: readonly CalendarWeek["kind"][] = ["clubOpen", "london", "league", "clubPlayoffs"];

/** Cosmetic name rotation — deterministic, cycles the fictional banks. */
function nameRotationOf(seasonIndex: number, week: number): number {
  return seasonIndex * CAREER_CALENDAR.weeksPerSeason + week;
}

/**
 * R133: the open weeks of a season on which the regional partner's
 * championship is the offer, for a career based in its region. One edition
 * per anchor (CAREER_ROCKET_STREET.cupAnchorWeeks); an anchor the name
 * rotation gives to another partner's cup, at either tier, moves to the next
 * free open week of its split. Reads the season and the calendar only (never
 * the save, the seed or the reputation), so the Calendar can forecast it.
 */
export function rocketStreetCupWeeksFor(seasonIndex: number, model: SeasonModel = "classic"): number[] {
  const SCHED = scheduleOf(model);
  const taken = (week: number) => {
    const rot = nameRotationOf(seasonIndex, week);
    return (
      PARTNER_EVENT_NAMES.includes(T2_EVENT_NAMES[rot % T2_EVENT_NAMES.length]) ||
      PARTNER_EVENT_NAMES.includes(T3_EVENT_NAMES[rot % T3_EVENT_NAMES.length])
    );
  };
  const weeks: number[] = [];
  for (const anchor of CAREER_ROCKET_STREET.cupAnchorWeeks) {
    // Club era: an anchor that is not an open week moves to the nearest open week after it.
    const at = model === "club" ? (SCHED.slice(anchor - 1).find((w) => w.kind === "open") ?? null) : SCHED[anchor - 1];
    if (at?.kind !== "open") continue;
    const open = SCHED.filter((w) => w.kind === "open" && w.split === at.split).map((w) => w.week);
    const from = open.indexOf(at.week);
    for (let i = 0; i < open.length; i++) {
      const week = open[(from + i) % open.length];
      if (taken(week) || weeks.includes(week)) continue;
      weeks.push(week);
      break;
    }
  }
  return weeks;
}

/**
 * The unofficial-tournament offer for an open week, if any. Deterministic per
 * (careerSeed, seasonIndex, week) — no RNG cursor. Every open week has a t2
 * Invitational above the reputation gate or a t3 Community Cup below it.
 * Unofficials are local to the user org. R133: in the regional partner's
 * region its championship takes the season's partner weeks at either tier
 * (`rocketStreetCupWeeksFor`) and carries the region explicitly; omitted
 * context preserves the worldwide rotation.
 */
export function unofficialOfferFor(
  seasonIndex: number,
  week: number,
  ctx: { userTeamRating: number; rep: number; t3EntriesThisSplit: number; careerSeed: number; region?: Region },
  model: SeasonModel = "classic",
): CareerEventDef | null {
  const wk = weekAt(week, model);
  // Club era (R270): a club week with no official event for the user also offers the cups (the flow
  // asks only when the user has none that week); the off-season and the window weeks stay free.
  if (wk.kind !== "open" && !(model === "club" && CLUB_CUP_KINDS.includes(wk.kind))) return null;

  const base = {
    id: `${seasonIndex}:${week}:unofficial`,
    seasonIndex,
    week,
    day: eventDayFor(week),
    split: wk.split,
    format: "single" as const,
  };
  const rot = nameRotationOf(seasonIndex, week);
  // R133: the partner's edition keeps the week's tier, day and id; it is never a 1v1 / 2v2 side event.
  const partnerCup =
    ctx.region === CAREER_ROCKET_STREET.region && rocketStreetCupWeeksFor(seasonIndex, model).includes(week)
      ? { name: ROCKET_STREET_EVENT_NAME, region: CAREER_ROCKET_STREET.region }
      : null;

  if (
    ctx.rep >= CAREER_UNOFFICIAL.t2RepGate
  ) {
    // Keep the rotation length: extending it to an even size aliases open-week parity.
    return { ...base, tier: "t2", name: T2_EVENT_NAMES[rot % T2_EVENT_NAMES.length], ...partnerCup };
  }

  if (
    ctx.rep < CAREER_UNOFFICIAL.t2RepGate
  ) {
    if (partnerCup) return { ...base, tier: "t3", ...partnerCup };
    const small = derivedFloat(ctx.careerSeed, streams.gen("communityFormat", `${seasonIndex}:${week}`)) < CAREER_UNOFFICIAL.smallTeamChance;
    const sizes = CAREER_UNOFFICIAL.smallTeamSizes;
    const size = sizes[Math.floor(derivedFloat(ctx.careerSeed, streams.gen("communitySize", `${seasonIndex}:${week}`)) * sizes.length)];
    const name = T3_EVENT_NAMES[rot % T3_EVENT_NAMES.length];
    return { ...base, tier: "t3", name: small ? `${name} · ${size}v${size}` : name, ...(small ? { teamSize: size } : {}) };
  }

  return null;
}

// ---------------------------------------------------------------------------
// Batched advance
// ---------------------------------------------------------------------------

/** True when `week` is the FIRST week of a transfer window. */
export function isWindowStartWeek(week: number, model: SeasonModel = "classic"): boolean {
  const SCHED = scheduleOf(model);
  const wk = SCHED[week - 1];
  if (!wk?.windowOpen) return false;
  return week === 1 || !SCHED[week - 2].windowOpen;
}

// ---------------------------------------------------------------------------
// Season identity
// ---------------------------------------------------------------------------

/** First seasonIndex of the infinite era (one past the dataset timeline). */
const INFINITE_FROM = CAREER_SEASONS.length;
/** Calendar year of the last dataset season (2026) — the infinite-era anchor. */
const LAST_DATASET_YEAR = Number.parseInt(CAREER_SEASONS[CAREER_SEASONS.length - 1].year, 10);

function infiniteYear(seasonIndex: number): number {
  return LAST_DATASET_YEAR + (seasonIndex - (INFINITE_FROM - 1));
}

/** Display label — dataset labels for 0..5, "RLCS 2027"… in the infinite era. */
export function seasonLabelFor(seasonIndex: number): string {
  if (seasonIndex < INFINITE_FROM) return CAREER_SEASONS[seasonIndex].label;
  return `RLCS ${infiniteYear(seasonIndex)}`;
}

/** Dataset season id for 0..5; "career-<year>" once the timeline runs out. */
export function seasonIdFor(seasonIndex: number): string {
  if (seasonIndex < INFINITE_FROM) return CAREER_SEASONS[seasonIndex].seasonId;
  return `career-${infiniteYear(seasonIndex)}`;
}

/**
 * rc.39 (R109): the dataset season whose real lineups a career season brings
 * in — its own on the timeline, the late wave (CAREER_WORLD.lateIntake) at
 * its one infinite-era season, none otherwise.
 */
export function intakeSeasonIdFor(seasonIndex: number): string | null {
  if (seasonIndex >= 0 && seasonIndex < INFINITE_FROM) return CAREER_SEASONS[seasonIndex].seasonId;
  const late = CAREER_WORLD.lateIntake;
  return late.enabled && seasonIndex === late.atSeasonIndex && seasonIndex >= INFINITE_FROM ? late.seasonId : null;
}

/** Dataset chronology order (10..15); the infinite era clamps at the last one. */
export function orderFor(seasonIndex: number): number {
  if (seasonIndex < INFINITE_FROM) return CAREER_SEASONS[seasonIndex].order;
  return CAREER_SEASONS[CAREER_SEASONS.length - 1].order;
}

// v2.3 SKIP (R200): the Monday a multi-week transfer window enters its last week.
// A single-week window (Worlds) never qualifies: its open Monday is the stop.
export function isWindowLastWeekStart(day: number, model: SeasonModel = "classic"): boolean {
  if (dayOfWeekOf(day) !== 1) return false;
  const week = weekOfDay(day);
  const idx = windowIndexOf(week, model);
  return idx !== null && week === windowCloseWeekFor(idx, model) && !isWindowStartWeek(week, model);
}
