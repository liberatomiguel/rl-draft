/**
 * rc4 F1 (RC4-SPEC §F1.3–4, R365–R367): the HQ event card, per event and per
 * day, read from the save. A single-series day (a league or Challenger round,
 * a Regional Cup tie) is a matchup: the two sides face to face, with what reads
 * the tie (the table place and record, or the rating). A day of several series
 * (London, the Finale, an Open, a Series stop, a cup bracket, a classic event)
 * is the user's path: the record so far, where they stand, the next opponent.
 * The stage is named in plain words and every weekday comes from the calendar.
 * Pure: the copy comes in (tests read it with CAREER_EN).
 */

import type { CareerCopy } from "@/content/careerCopy";
import { clubCupTeamsLeftOf, clubEventDef, dateOfDay as calendarDateOf, isTwoDayEvent, playoffsDayFor } from "@/engine/career/calendar";
import type { Stakes } from "@/engine/career/clubPrep";
import type { CareerEventDef, CareerSave } from "@/engine/career/types";
import { nextPlayoffPairings, roundOrderFor } from "@/engine/playoffs";
import { upcomingSwissPairings } from "@/engine/swiss";
import { atPlayoffsStart } from "@/engine/tournament";
import type { Region, TournamentState } from "@/engine/types";
import { clubPrepWeekOf } from "@/store/clubPrepFlow";
import { dateOfDay, eventTeamPreview } from "@/components/career/careerUi";
import { clubOpponentOf, eventNameOf } from "@/components/career/clubEraUi";
import { cupRoundNameOf } from "@/components/career/clubPyramidView";
import { formatDateShort } from "@/components/career/dateText";
import { clubSeasonOf, clubTableViewOf } from "@/components/career/clubRaceView";
import { eventBrandIdOf } from "@/components/career/event/EventBrand";

export type EventDayShape = "single" | "path";

export interface EventDaySide {
  ref: string;
  /** What reads the tie: "#3 · 5-2" in a table, the team rating elsewhere. */
  line: string | null;
}

export interface EventDayView {
  shape: EventDayShape;
  /** A partner's art (DUDS, 50/50, Rocket Street), by the event's name. */
  brand: ReturnType<typeof eventBrandIdOf>;
  /** The stage in plain words ("League round 7", "Cup · Quarterfinal", "Swiss · Round 3", "UB Round 2"); null: the caller's. */
  stage: string | null;
  /** The calendar's weekday of the day the card is about (1 = Monday … 7 = Sunday). */
  dow: number;
  /** What the day's series decide (the club week's stakes), when the prep reads them. */
  stakes: string | null;
  user: EventDaySide;
  /** The opponent (single), or the next one once paired (path). */
  opponent: EventDaySide | null;
  /** Path: the user's series record in the event so far (null before the first series). */
  record: { wins: number; losses: number } | null;
  /** The user is out of the event (the day goes on without them). */
  out: boolean;
  /** The card's main button when the day names it (null: the caller's label). */
  cta: string | null;
}

/**
 * R366: a Kick-Off / League Open's Swiss group feeds its own finals a week
 * later (never "Sunday's Regional", the classic qualifier's weekend): their
 * name and their date as the calendar has it. Null for any other event.
 */
export function openFinalsOf(C: CareerCopy, def: Pick<CareerEventDef, "club" | "seasonIndex" | "format">): { name: string; date: string } | null {
  const k = def.club?.kind;
  if ((k !== "kopen" && k !== "lopen") || def.club?.phase === "finals" || def.format !== "swissOnly") return null;
  const finals = clubEventDef(def.seasonIndex, { kind: k, ...(def.club?.region ? { region: def.club.region } : {}), phase: "finals" });
  return { name: eventNameOf(C, finals), date: formatDateShort(C.dates, calendarDateOf(def.seasonIndex, finals.day, "club")) };
}

/** A league / Challenger round or a Regional Cup tie: one series on the day. */
export function isSingleSeriesDay(def: Pick<CareerEventDef, "club" | "layout">): boolean {
  const k = def.club?.kind;
  return k === "league" || k === "chal" || k === "cup" || def.layout?.bracket === "round";
}

const has = (s: { teamAId: string; teamBId: string }) => s.teamAId === "user" || s.teamBId === "user";

/** The user's series record in an event so far (null before the first one). */
export function userEventRecordOf(t: TournamentState): { wins: number; losses: number } | null {
  let wins = 0;
  let losses = 0;
  const add = (s: { teamAId: string; teamBId: string; winnerTeamId?: string | null }) => {
    if (!has(s) || !s.winnerTeamId) return;
    if (s.winnerTeamId === "user") wins += 1;
    else losses += 1;
  };
  for (const r of t.swiss.rounds) r.series.forEach(add);
  for (const r of t.playoffs?.rounds ?? []) r.series.forEach(add);
  return wins + losses > 0 ? { wins, losses } : null;
}

/** The user's next pairing (the next round holds their series), or null. */
export function userNextPairOf(t: TournamentState): [string, string] | null {
  if (t.userEliminated || t.stage === "finished") return null;
  if (t.stage === "swiss") return upcomingSwissPairings(t.swiss)?.find((p) => p[0] === "user" || p[1] === "user") ?? null;
  if (!t.playoffs || t.playoffs.finished) return null;
  return nextPlayoffPairings(t.playoffs).find((p) => p[0] === "user" || p[1] === "user") ?? null;
}

/** True when the user is out of the event (eliminated, or it finished without them on top). */
export function userOutOf(t: TournamentState): boolean {
  if (t.userEliminated) return true;
  if (t.stage === "finished") return t.playoffs ? t.playoffs.championTeamId !== "user" : t.swiss.records.find((r) => r.teamId === "user")?.status !== "advanced";
  return false;
}

/**
 * Where the user stands in a bracket, in the bracket's own words: the round
 * they play next ("UB Round 2", "LB Round 4", "Grand Final"), or the side they
 * wait on ("Upper bracket", "Lower bracket") while the other side plays.
 */
export function userBracketStageOf(t: TournamentState, roundNames: Record<string, string>, C: CareerCopy): string | null {
  const p = t.playoffs;
  if (!p || t.stage !== "playoffs" || userOutOf(t) || p.finished) return null;
  const order = roundOrderFor(p.format);
  if (userNextPairOf(t)) {
    const name = order[p.rounds.length];
    return name ? (roundNames[name] ?? name) : null;
  }
  if (/double|hybrid/.test(p.format)) {
    const lost = p.rounds.some((r) => r.series.some((s) => has(s) && s.winnerTeamId && s.winnerTeamId !== "user"));
    return lost ? C.rc4Flows.lower : C.rc4Flows.upper;
  }
  const ahead = order[p.rounds.length + 1];
  return ahead ? (roundNames[ahead] ?? ahead) : null;
}

function stakesText(C: CareerCopy, s: Stakes | null, def: CareerEventDef): string | null {
  if (!s) return null;
  const L = C.clubPrep.stakes.label;
  if (s.label === "cupRound") {
    // The stage badge already names the tie's round: the stake is where a win leads.
    if (def.club?.kind === "cup") {
      const next = clubCupTeamsLeftOf((def.club.region ?? def.region ?? "EU") as Region, (def.club.round ?? 1) + 1);
      return next >= 2 ? C.rc4Flows.cupStake(C.clubEra.pyramid.cupRound(next)) : C.rc4Flows.cupFinalStake;
    }
    return L.cupRound(cupRoundNameOf(C, s.roundLabel));
  }
  const v = (L as unknown as Record<string, unknown>)[s.label];
  return typeof v === "string" ? v : null;
}

const ratingOf = (n: number | undefined | null) => (typeof n === "number" && Number.isFinite(n) ? Math.round(n) : null);

/**
 * The HQ card's day for `def` on `day`. `roundNames` is the tournament copy's
 * round names (TOURNAMENT_UI.roundNames).
 */
export function eventDayViewOf(
  save: CareerSave,
  C: CareerCopy,
  roundNames: Record<string, string>,
  def: CareerEventDef,
  day: number,
): EventDayView {
  const t = save.activeEvent?.def.id === def.id ? save.activeEvent.tournament : null;
  const dow = dateOfDay(save.clock.seasonIndex, day, save).dow;
  const club = def.club;
  const single = isSingleSeriesDay(def);
  const prep = club ? clubPrepWeekOf(save) : null;
  const stakes = prep && prep.eventId === def.id ? stakesText(C, prep.stakes, def) : null;
  const F = C.rc4Flows;
  const out = t ? userOutOf(t) : false;
  const pair = t ? userNextPairOf(t) : null;
  const userRating = ratingOf(t?.teams.user?.rating.total ?? eventTeamPreview(save, def).rating.total);

  // The stage in plain words.
  let stage: string | null = null;
  if (club?.kind === "league" || club?.kind === "chal") stage = F.stage[club.kind](club.round ?? 1);
  else if (club?.kind === "cup") stage = F.stage.cup(C.clubEra.pyramid.cupRound(clubCupTeamsLeftOf((club.region ?? def.region ?? "EU") as Region, club.round ?? 1)));
  else if (t) {
    if (out) stage = F.stage.out;
    else if (t.stage === "swiss") stage = (t.swiss.kind ? F.stage.groups : F.stage.swiss)(t.swiss.rounds.length + 1);
    else stage = userBracketStageOf(t, roundNames, C);
  } else if (def.format === "swissOnly" || (def.format === "swiss" && (!def.layout || def.layout.stage === "swiss"))) {
    stage = F.stage.swiss(1);
  }

  if (single) {
    const oppRef = pair ? (pair[0] === "user" ? pair[1] : pair[0]) : clubOpponentOf(save, def);
    let userLine: string | null = userRating !== null ? F.single.rating(userRating) : null;
    let oppLine: string | null = null;
    if (oppRef) {
      const oppRating = ratingOf(t?.teams[oppRef]?.rating.total ?? save.world.orgs[oppRef]?.rating);
      oppLine = oppRating !== null ? F.single.rating(oppRating) : null;
    }
    const clubNow = clubSeasonOf(save);
    if ((club?.kind === "league" || club?.kind === "chal") && club.region && clubNow) {
      const table = clubTableViewOf(clubNow, club.kind, club.region);
      if (table?.started) {
        const row = (ref: string) => table.rows.find((r) => r.ref === ref);
        const u = row("user");
        const o = oppRef ? row(oppRef) : undefined;
        if (u) userLine = F.single.tableLine(u.rank, u.wins, u.losses);
        if (o) oppLine = F.single.tableLine(o.rank, o.wins, o.losses);
      }
    }
    return {
      shape: "single",
      brand: eventBrandIdOf(def.name),
      stage,
      dow,
      stakes,
      user: { ref: "user", line: userLine },
      opponent: oppRef ? { ref: oppRef, line: oppLine } : null,
      record: null,
      out,
      cta: !t || (!out && t.stage !== "finished") ? F.toMatch : null,
    };
  }

  const oppRef = pair ? (pair[0] === "user" ? pair[1] : pair[0]) : null;
  const oppRating = oppRef ? ratingOf(t?.teams[oppRef]?.rating.total) : null;
  const paused = Boolean(t && isTwoDayEvent(def) && day === def.day && t.stage === "playoffs" && atPlayoffsStart(t));
  return {
    shape: "path",
    brand: eventBrandIdOf(def.name),
    stage,
    dow,
    stakes,
    user: { ref: "user", line: userRating !== null ? F.single.rating(userRating) : null },
    opponent: oppRef ? { ref: oppRef, line: oppRating !== null ? F.single.rating(oppRating) : null } : null,
    record: t ? userEventRecordOf(t) : null,
    out,
    cta: paused ? F.continueToDay(dateOfDay(save.clock.seasonIndex, playoffsDayFor(def), save).dow) : null,
  };
}
