/**
 * Club era (stage B): the screens' reads of a club season. Names come from
 * copy by the event's club ref (B1.7), never from the engine's English
 * `def.name`.
 */

import type { CareerCopy } from "@/content/careerCopy";
import { CAREER_CLUB } from "@/config/balance";
import { clubLeagueRoundsFor, clubLeagueWeekOf, clubRefOfEventId, dateOfDay, firstDayOfWeek, type CareerDate } from "@/engine/career/calendar";
import type { ClubEventRef } from "@/engine/career/types";
import type { Region } from "@/engine/types";

/** A club event's name from copy (region, competition, Swiss group or round). */
export function clubEventNameOf(C: Pick<CareerCopy, "clubEra">, ref: ClubEventRef): string {
  return C.clubEra.eventName(ref.kind, ref.region ?? "", ref.phase ?? "", ref.group ?? 0, ref.round ?? 0);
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
  const ref = ev.club ?? clubRefOfEventId(ev.id ?? ev.eventId ?? "");
  return ref ? clubEventNameOf(C, ref) : ev.name;
}

// ---------------------------------------------------------------------------
// The season's five stages (the day-3 announcement's timeline)
// ---------------------------------------------------------------------------

export type ClubStageKey = "opens" | "london" | "lopen" | "league" | "finale";

export interface ClubStage {
  key: ClubStageKey;
  from: CareerDate;
  to: CareerDate;
}

/** A club week's matchday (Saturday) or the day after, on the club calendar. */
function clubDayOf(seasonIndex: number, week: number, sunday = false): CareerDate {
  return dateOfDay(seasonIndex, firstDayOfWeek(week) + CAREER_CLUB.calendar.matchdayDow - 1 + (sunday ? 1 : 0), "club");
}

/** Opens → London → League Opens → Club League → Club Finale, each with its first and last day. */
export function clubSeasonStagesOf(seasonIndex: number): ClubStage[] {
  const C = CAREER_CLUB.calendar;
  const kickoff = Object.values(C.kickoffSwissWeek);
  const finals = Object.values(C.kickoffFinalsWeek);
  const lastRound = Math.max(...(Object.keys(CAREER_CLUB.leagueSize) as Region[]).map((r) => clubLeagueWeekOf(clubLeagueRoundsFor(r))));
  return [
    { key: "opens", from: clubDayOf(seasonIndex, Math.min(...kickoff)), to: clubDayOf(seasonIndex, Math.max(...finals), true) },
    { key: "london", from: clubDayOf(seasonIndex, C.londonWeek), to: clubDayOf(seasonIndex, C.londonWeek, true) },
    { key: "lopen", from: clubDayOf(seasonIndex, C.leagueOpenSwissWeek), to: clubDayOf(seasonIndex, C.leagueOpenFinalsWeek, true) },
    { key: "league", from: clubDayOf(seasonIndex, C.leagueFirstWeek), to: clubDayOf(seasonIndex, lastRound) },
    { key: "finale", from: clubDayOf(seasonIndex, C.finaleWeek), to: clubDayOf(seasonIndex, C.finaleWeek, true) },
  ];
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
