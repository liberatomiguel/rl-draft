/**
 * Club era (stage B): the screens' reads of a club season. Names come from
 * copy by the event's club ref (B1.7), never from the engine's English
 * `def.name`.
 */

import type { CareerCopy } from "@/content/careerCopy";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { clubCupTeamsLeftOf, clubLeagueRoundsFor, clubLeagueWeekOf, clubRefOfEventId, clubRefOfEventName, dateOfDay, firstDayOfWeek, weekOfDay, type CareerDate } from "@/engine/career/calendar";
import type { CareerDifficulty, CareerEventDef, CareerSave, ClubEventRef, ClubSeasonState } from "@/engine/career/types";
import { clubEventPoints, clubEventPrize, clubFieldRefsFor, london2027SeedOf } from "@/engine/career/clubEra";
import { seriesUserIn } from "@/engine/career/clubPyramid";
import { LAYOUT_PLACEMENTS } from "@/engine/eventLayouts";
import type { EventBracketKind, Placement } from "@/engine/types";
import type { Region } from "@/engine/types";

/** A club event's name from copy (region, competition, Swiss group or round; rc.3: a Series stop, a Cup round by the teams left). */
export function clubEventNameOf(C: Pick<CareerCopy, "clubEra">, ref: ClubEventRef): string {
  const left = ref.kind === "cup" && ref.round ? clubCupTeamsLeftOf((ref.region ?? "EU") as Region, ref.round) : 0;
  return C.clubEra.eventName(ref.kind, ref.region ?? "", ref.phase ?? "", ref.group ?? 0, ref.round ?? 0, ref.stop ?? 0, left);
}

/**
 * The name an event shows: from copy when it is a club event (its `club`
 * ref, or a club event id), else its own name.
 */
export function eventNameOf(
  C: Pick<CareerCopy, "clubEra">,
  ev: { name: string; id?: string; eventId?: string; club?: ClubEventRef } | null | undefined,
): string {
  if (!ev) return "";
  const ref = ev.club ?? clubRefOfEventId(ev.id ?? ev.eventId ?? "") ?? clubRefOfEventName(ev.name);
  return ref ? clubEventNameOf(C, ref) : ev.name.replaceAll(" · ", " ");
}

/** A stored event name (feed posts, moments) in the reader's language: club events from copy, any other as stored. */
export function localEventName(C: Pick<CareerCopy, "clubEra">, name: string | undefined): string {
  if (!name) return name ?? "";
  const ref = clubRefOfEventName(name);
  return ref ? clubEventNameOf(C, ref) : name;
}

/** A feed post with its event slot in the reader's language. */
export function localFeedPost<T extends { slots: Partial<Record<string, string>> }>(C: Pick<CareerCopy, "clubEra">, post: T): T {
  const event = post.slots.event;
  if (!event) return post;
  const local = localEventName(C, event);
  return local === event ? post : { ...post, slots: { ...post.slots, event: local } };
}

// ---------------------------------------------------------------------------
// The season's five stages (the day-3 announcement's timeline)
// ---------------------------------------------------------------------------

export type ClubStageKey = "opens" | "london" | "lopen" | "league" | "finale";

export interface ClubStage {
  key: ClubStageKey;
  /** Season days (the club calendar's day grid). */
  fromDay: number;
  toDay: number;
  from: CareerDate;
  to: CareerDate;
}

/** A club week's matchday (Saturday), or the day after. */
function clubMatchdayOf(week: number, sunday = false): number {
  return firstDayOfWeek(week) + CAREER_CLUB.calendar.matchdayDow - 1 + (sunday ? 1 : 0);
}
function clubDayOf(seasonIndex: number, week: number, sunday = false): CareerDate {
  return dateOfDay(seasonIndex, clubMatchdayOf(week, sunday), "club");
}

/** Opens → London → League Opens → Club League → Club Finale, each with its first and last day. */
export function clubSeasonStagesOf(seasonIndex: number): ClubStage[] {
  const C = CAREER_CLUB.calendar;
  const lastRound = Math.max(...(Object.keys(CAREER_CLUB.leagueSize) as Region[]).map((r) => clubLeagueWeekOf(clubLeagueRoundsFor(r))));
  const spans: [ClubStageKey, number, number][] = [
    ["opens", clubMatchdayOf(Math.min(...Object.values(C.kickoffSwissWeek))), clubMatchdayOf(Math.max(...Object.values(C.kickoffFinalsWeek)), true)],
    ["london", clubMatchdayOf(C.londonWeek), clubMatchdayOf(C.londonWeek, true)],
    ["lopen", clubMatchdayOf(C.leagueOpenSwissWeek), clubMatchdayOf(C.leagueOpenFinalsWeek, true)],
    ["league", clubMatchdayOf(C.leagueFirstWeek), clubMatchdayOf(lastRound)],
    ["finale", clubMatchdayOf(C.finaleWeek), clubMatchdayOf(C.finaleWeek, true)],
  ];
  return spans.map(([key, fromDay, toDay]) => ({
    key,
    fromDay,
    toDay,
    from: dateOfDay(seasonIndex, fromDay, "club"),
    to: dateOfDay(seasonIndex, toDay, "club"),
  }));
}

/**
 * The stage a club season is in on a day: the one running, from the Monday of
 * its first week to its last day; null before the Opens and between two stages
 * (the clock line then shows the split, as before the Opens). rc4 integration:
 * it was the last one begun, so a Regional Cup tie in the weeks after London
 * read "London · Week 13".
 */
export function clubStageAt(seasonIndex: number, day: number): ClubStageKey | null {
  let at: ClubStageKey | null = null;
  for (const s of clubSeasonStagesOf(seasonIndex)) if (firstDayOfWeek(weekOfDay(s.fromDay)) <= day && day <= s.toDay) at = s.key;
  return at;
}

/** Where the user's org enters the first club season: as a partner, through a Kick-Off Open, or through a League Open. */
export function clubEntryOf(
  seasonIndex: number,
  region: Region,
  partner: boolean,
): { kind: "partner"; date: CareerDate } | { kind: "kopen" | "lopen"; ref: ClubEventRef; date: CareerDate } {
  const C = CAREER_CLUB.calendar;
  if (partner) return { kind: "partner", date: dateOfDay(seasonIndex, firstDayOfWeek(C.invitesWeek), "club") };
  if (CAREER_CLUB.kickoffRegions.includes(region)) {
    return { kind: "kopen", ref: { kind: "kopen", region }, date: clubDayOf(seasonIndex, C.kickoffSwissWeek[region] ?? 4) };
  }
  return { kind: "lopen", ref: { kind: "lopen", region }, date: clubDayOf(seasonIndex, C.leagueOpenSwissWeek) };
}

const placementsOf = (bracket: EventBracketKind | undefined): [Placement, number][] | null =>
  !bracket || bracket === "round" || bracket === "double8" ? null : LAYOUT_PLACEMENTS[bracket];

/** A Regional Series stop: 16 teams, the last 8 in a double elimination. */
const SERIES_STOP_PLACEMENTS: [Placement, number][] = [
  ["champion", 1], ["runner_up", 1], ["third", 1], ["fourth", 1], ["top6", 2], ["top8", 2], ["swiss_exit", 8],
];

/**
 * Club era: a club event's rewards as settlement pays them (clubEventPrize,
 * Club Points for London / the Finale), one row per placement of its bracket.
 * Null for a league round (the table pays at the end) or a non-club event.
 */
export function clubRewardRowsOf(
  def: Pick<CareerEventDef, "club" | "layout" | "seasonIndex">,
  difficulty: CareerDifficulty,
): { placement: Placement; count: number; prize: number; points: number | null }[] | null {
  const ref = def.club;
  // v2.3.13: a Regional Series stop plays the classic top-8 double, so it has no layout, and it does pay by
  // placement; the lobby said $0.
  // R480: a taken-over club's first stop has a layout, a knockout of eight. An eight-team bracket has no stage to go out in.
  const eight = (ref?.kind === "series" || ref?.kind === "seriesfin") && def.layout?.stage === "none";
  const placements = eight
    ? (placementsOf(def.layout?.bracket)?.filter(([p]) => p !== "swiss_exit") ?? null)
    : ref?.kind === "series"
      ? SERIES_STOP_PLACEMENTS
      : placementsOf(def.layout?.bracket);
  if (!ref || !placements) return null;
  const kind = ref.kind === "london" || ref.kind === "finale" ? ref.kind : null;
  return placements.map(([placement, count]) => ({
    placement,
    count,
    prize: clubEventPrize(ref, placement, def.seasonIndex, difficulty),
    points: kind ? clubEventPoints(kind, placement) : null,
  }));
}

/** Club era: what a club event pays in all (the lobby's prize pool); null when it is not a club event with a bracket. */
export function clubPrizePoolOf(def: Pick<CareerEventDef, "club" | "layout" | "seasonIndex">, difficulty: CareerDifficulty): number | null {
  const rows = clubRewardRowsOf(def, difficulty);
  return rows ? rows.reduce((s, r) => s + r.count * r.prize, 0) : null;
}

/** Club era (takeover pick): an org's 2027 status — a partner (and its London seed) or the Open it starts at, and when. */
export type ClubTakeoverStatus = { kind: "partner"; seed: number | null } | { kind: "kopen" | "lopen"; ref: ClubEventRef; date: CareerDate };
export function clubTakeoverStatusOf(seasonIndex: number, region: Region, ref: string): ClubTakeoverStatus | null {
  if (!FEATURES.clubEra || seasonIndex < CAREER_CLUB.fromSeasonIndex) return null;
  if ((CAREER_CLUB.partners2027[region] ?? []).includes(ref)) {
    const fresh = { seasonIndex, previous: null, replaced: {} } as unknown as ClubSeasonState;
    return { kind: "partner", seed: london2027SeedOf(fresh, ref) };
  }
  const entry = clubEntryOf(seasonIndex, region, false);
  return entry.kind === "partner" ? null : entry;
}

/** Club era: the user's opponent on a league / Challenger League matchday (the round robin's pair), or null. */
export function clubOpponentOf(save: CareerSave, def: CareerEventDef): string | null {
  if (!def.club?.round) return null;
  const refs = clubFieldRefsFor(def, save.competition.club);
  const i = refs?.indexOf("user") ?? -1;
  return i < 0 || !refs ? null : (refs[i ^ 1] ?? null);
}

/** Club era: the Club Points a club event pays its champion (London, the Club Finale), or null (no Season Points). */
export function clubPointsOf(def: Pick<CareerEventDef, "club">): number | null {
  const kind = def.club?.kind;
  return kind === "london" || kind === "finale" ? CAREER_CLUB.clubPoints[kind].champion : null;
}

/** A club event's placement in words: London's 13th–24th is never a "Swiss exit". */
export function clubPlacementLabel(
  C: Pick<CareerCopy, "clubEra" | "common">,
  kind: ClubEventRef["kind"] | undefined,
  placement: string,
): string {
  if (kind === "london" && placement === "swiss_exit") return C.clubEra.londonOut;
  return (C.common.placement as Record<string, string>)[placement] ?? placement;
}

/**
 * Club era (stage B): a partner club's London and home-league rounds are its
 * own before their fields are drawn (W9 / the first league week) — the
 * calendar and the next stop show them ahead. Display only: the week's commit
 * still reads the drawn field (careerFlow.clubUserIn).
 */
export function clubPartnerPlans(save: CareerSave, def: CareerEventDef): boolean {
  const club = save.competition.club;
  const ref = def.club;
  if (!ref || !club || club.seasonIndex !== def.seasonIndex) return false;
  const home = save.identity.region;
  if (!(club.partners[home] ?? []).includes("user")) return false;
  if (ref.kind === "london") return !club.londonSlots;
  return ref.kind === "league" && ref.region === home && !(club.league[home] ?? []).length;
}

/**
 * v2.3.0: a Regional Series stop the user is entered in (R442: entered by
 * default) is his before the stop's Monday draws its field, so the next stop
 * ("Skip to …") names the stop the skip lands on. Display only, like
 * `clubPartnerPlans`; a drawn field decides once it exists.
 */
export function clubSeriesPlans(save: CareerSave, def: CareerEventDef): boolean {
  const club = save.competition.club;
  const ref = def.club;
  const home = save.identity.region;
  if (!ref || ref.kind !== "series" || ref.region !== home || !club?.pyramid || club.seasonIndex !== def.seasonIndex) return false;
  const drawn = club.series?.[home]?.fields[String(ref.stop)];
  if (drawn) return drawn.includes("user");
  return seriesUserIn(club, home, ref.stop ?? 0, weekOfDay(def.day));
}
