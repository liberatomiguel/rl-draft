/**
 * v2.3.0-rc.3 club era — the store side of the week's preparation and the
 * deeper match decisions (docs/club-era/SPEC-PYRAMID.md §3, PREP-REPORT.md).
 * The engine is engine/career/clubPrep.ts; this file reads the save, builds
 * the inputs and writes the one save field (`CareerSave.clubPrep`).
 *
 * Scope (R335): the user's OFFICIAL series in a club season with
 * FEATURES.clubEra on, on the matchday model (`activeEvent.matchday`). Every
 * hook below returns its input untouched anywhere else, so classic seasons
 * and flag-off builds stay bit-identical. careerFlow.ts / careerTraining.ts
 * call it from lines marked `// club-prep`.
 */

import { CAREER_CLUB, CAREER_CLUB_PREP, FEATURES } from "@/config/balance";
import { buildGameBoxScore } from "@/engine/career/boxScore";
import { clubCupTeamsLeftOf, clubPyramidOf, dayOfWeekOf, weekOfDay } from "@/engine/career/calendar";
import { clubEventPrize, clubMatchFee, clubTableKey, clubUserStatus, isClubRoundId, roundRobinPairs, sortTable } from "@/engine/career/clubEra";
import {
  bigGameWeight,
  bootcampAllowed,
  buildDossier,
  coachFocusFor,
  coachReadAfterGame,
  devMultOf,
  facedSetOf,
  foldFaced,
  formOf,
  fullDossierOf,
  naturalPickOf,
  prepBootcampCostFor,
  prepEventOf,
  probablePairFor,
  readTable,
  readsFor,
  seriesPrepFor,
  stakesFor,
  type ClubPrepSave,
  type CoachSuggestion,
  type Dossier,
  type PrepEvent,
  type PrepFocus,
  type Stakes,
  type TableRead,
  type StakesInput,
} from "@/engine/career/clubPrep";
import { pushLedger } from "@/engine/career/economy";
import { aiQualityOf, coachQualityOf, planningQuality } from "@/engine/career/matchday";
import { weekOfPackage } from "@/engine/career/training";
import type { CareerEventDef, CareerSave, TrainingSession } from "@/engine/career/types";
import { isSeriesOver } from "@/engine/match";
import { upcomingUserPairing } from "@/engine/tournament";
import type { Region, SeriesResult, TournamentState, TournamentTeam } from "@/engine/types";
import { backerLineOf, pendingUserSeriesOf, userSeriesTeamsOf } from "./careerFlow";
import { prizeOf } from "./sagaFlow";

// ---------------------------------------------------------------------------
// Scope
// ---------------------------------------------------------------------------

/**
 * Club prep runs in this save's current season: the flag and a pyramid club
 * season (R360: an rc.2 save inside its rc.2 club season gets the preparation
 * with the pyramid, at its next season turn, so that season plays as rc.2).
 */
export function clubPrepOn(save: Pick<CareerSave, "clubEraFrom" | "clubPyramidFrom" | "clock">): boolean {
  return FEATURES.clubEra && clubPyramidOf(save);
}

/** The week's official club event of the user (pending or running), or null. */
export function prepDefOf(save: CareerSave): { def: CareerEventDef; event: PrepEvent } | null {
  if (!clubPrepOn(save)) return null;
  const def = save.activeEvent?.def ?? save.pendingEventDef;
  if (!def?.club || def.seasonIndex !== save.clock.seasonIndex || def.week !== weekOfDay(save.clock.day)) return null;
  const event = prepEventOf(def.club);
  return event ? { def, event } : null;
}

function userQualityOf(save: CareerSave): number {
  return planningQuality(save.coach ? coachQualityOf(save.coach.overall) : null);
}

/** The player's stored choices, when they belong to this week. */
function weekPrep(save: CareerSave): ClubPrepSave | null {
  const p = save.clubPrep;
  return p && p.seasonIndex === save.clock.seasonIndex && p.week === weekOfDay(save.clock.day) ? p : null;
}

export interface FocusOfWeek {
  def: CareerEventDef;
  event: PrepEvent;
  focus: PrepFocus;
}

/**
 * R471: the sessions this week holds up to `beforeDay`: the ones that ran,
 * and the ones the plan still has. A session put on a day that has gone by
 * does not count.
 */
export function weekSessionsOf(save: Pick<CareerSave, "clock" | "training">, beforeDay: number): TrainingSession[] {
  const log = save.training?.weekLog;
  const week = weekOfDay(save.clock.day);
  const ran = log && log.seasonIndex === save.clock.seasonIndex && log.week === week ? log.ran : [];
  const pkg = save.training?.plan?.package;
  const monday = save.clock.day - dayOfWeekOf(save.clock.day) + 1;
  return (pkg ? weekOfPackage(pkg) : []).flatMap((session, i) => {
    const day = monday + i;
    if (day >= beforeDay) return [];
    if (ran[i]) return [ran[i]];
    return day >= save.clock.day ? [session] : [];
  });
}

/** What this week prepares for its match: a booked bootcamp, a study session, a rest day, or plain training. Null outside a prep week. */
export function prepFocusOf(save: CareerSave): FocusOfWeek | null {
  const at = prepDefOf(save);
  if (!at) return null;
  if (weekPrep(save)?.bootcampCost !== undefined) return { ...at, focus: "bootcamp" };
  const sessions = weekSessionsOf(save, at.def.day);
  return { ...at, focus: sessions.includes("study") ? "study" : sessions.includes("rest") ? "rest" : "train" };
}

/** What the coach puts in a club week he plans, with chance = his quality: a study session, a rest day, or nothing. */
export function coachPrepOf(save: CareerSave): "study" | "rest" | null {
  const at = prepDefOf(save);
  if (!at) return null;
  const f = coachFocusFor(at.event, userQualityOf(save), save.careerSeed, `${save.clock.seasonIndex}:${at.def.week}:user`);
  return f === "study" || f === "rest" ? f : null;
}

// ---------------------------------------------------------------------------
// Training hooks (careerTraining.runTrainingSession)
// ---------------------------------------------------------------------------

/** The week's development multiplier (1 outside a prep week). */
export function clubPrepDevMult(save: CareerSave): number {
  const f = prepFocusOf(save);
  return f ? devMultOf(f.focus) : 1;
}

/** The session's growth context with the week's development multiplier on every player's gain (R336). */
export function clubPrepGrowth<G extends { moraleFactors?: Record<string, number> }>(save: CareerSave, growth: G): G {
  const mult = clubPrepDevMult(save);
  if (mult === 1) return growth;
  const factors: Record<string, number> = {};
  for (const p of save.squad) factors[p.id] = (growth.moraleFactors?.[p.id] ?? 1) * mult;
  return { ...growth, moraleFactors: factors };
}

// ---------------------------------------------------------------------------
// The series: both sides' prep
// ---------------------------------------------------------------------------

/** Cup rounds left including this one (front A's ids `{s}:club:cup:{r}:r{n}`; 32-team cups in EU/NA, 16 elsewhere). */
function cupRoundsLeftOf(def: CareerEventDef): number | undefined {
  const ref = def.club as { kind: string; round?: number; region?: string } | undefined;
  if (!ref || ref.kind !== "cup" || !ref.round) return undefined;
  const cup = CAREER_CLUB.pyramid.cup;
  const size = cup.fieldSize[ref.region ?? def.region ?? ""] ?? 16;
  const total = cup.roundWeeks[size]?.length ?? 4;
  return Math.max(1, total - ref.round + 1);
}

/**
 * Integration (rc.3): the money side of the stakes — a table round's match
 * fees (front A, R317+) or a Cup tie's prize for advancing, with the round as
 * a stable key the screens name ("r32" | "r16" | "qf" | "sf" | "final").
 */
function stakesMoneyOf(save: CareerSave, def: CareerEventDef): Partial<Pick<StakesInput, "money" | "cup">> {
  const ref = def.club;
  if (!ref) return {};
  const s = save.clock.seasonIndex;
  const region = (ref.region ?? def.region ?? save.identity.region) as Region;
  if (ref.kind === "league" || ref.kind === "chal") {
    return {
      money: {
        win: clubMatchFee(ref.kind, region, true, s, save.difficulty),
        loss: clubMatchFee(ref.kind, region, false, s, save.difficulty),
      },
    };
  }
  if (ref.kind === "cup") {
    const left = clubCupTeamsLeftOf(region, ref.round ?? 1);
    const roundLabel = left <= 2 ? "final" : left === 4 ? "sf" : left === 8 ? "qf" : `r${left}`;
    return { cup: { advancePrize: prizeOf(save, clubEventPrize(ref, "champion", s, save.difficulty)), roundLabel } };
  }
  return {};
}

/** A league / Challenger round's table read against `oppRef` (null for any other event). */
export function tableReadOf(save: CareerSave, def: CareerEventDef, oppRef: string): TableRead | null {
  const ref = def.club;
  const club = save.competition.club;
  if (!ref || !club || (ref.kind !== "league" && ref.kind !== "chal")) return null;
  const region = (ref.region ?? def.region) as Region | undefined;
  if (!region) return null;
  const rows = club.tables[clubTableKey(ref.kind, region)];
  if (!rows) return null;
  const slots = (CAREER_CLUB.finaleSlots[region] ?? 0) + (club.londonWinnerRegion === region ? CAREER_CLUB.finaleLondonBonus : 0);
  return readTable({ rows, userRef: "user", oppRef, tableKind: ref.kind, finaleSlots: slots });
}

/** The user's opponent in a league / Challenger round before the event starts (the round robin). */
function roundOpponentOf(save: CareerSave, def: CareerEventDef): string | null {
  const ref = def.club;
  const club = save.competition.club;
  if (!ref || !club || (ref.kind !== "league" && ref.kind !== "chal") || !ref.round) return null;
  const region = (ref.region ?? def.region) as Region | undefined;
  const seats = region ? (ref.kind === "league" ? club.league[region] : club.challenger[region]) : undefined;
  if (!seats || seats.length < 2) return null;
  const pair = roundRobinPairs(seats, ref.round).find(([a, b]) => a === "user" || b === "user");
  return pair ? (pair[0] === "user" ? pair[1] : pair[0]) : null;
}

export interface SeriesPrepRead {
  def: CareerEventDef;
  event: PrepEvent;
  weight: 1 | 2 | 3;
  me: TournamentTeam;
  opp: TournamentTeam;
  userSide: "a" | "b";
  roundKey: string;
  focus: PrepFocus;
  aiFocus: PrepFocus;
  table: TableRead | null;
}

/** Both sides' prep for the user's next series of the running event (null outside the scope). */
export function seriesPrepReadOf(save: CareerSave, t: TournamentState): SeriesPrepRead | null {
  const ev = save.activeEvent;
  if (!ev?.matchday || !clubPrepOn(save)) return null;
  const event = prepEventOf(ev.def.club);
  if (!event) return null;
  const pairing = upcomingUserPairing(t, save.difficulty);
  if (!pairing) return null;
  const userSide = t.teams[pairing.teamAId]?.isUser ? "a" : "b";
  const me = t.teams[userSide === "a" ? pairing.teamAId : pairing.teamBId];
  const opp = t.teams[userSide === "a" ? pairing.teamBId : pairing.teamAId];
  if (!me || !opp) return null;
  const s = save.clock.seasonIndex;
  const table = tableReadOf(save, ev.def, opp.id);
  const weight = bigGameWeight({
    event,
    stage: pairing.options.stage,
    bestOf: pairing.options.bestOf,
    table,
    cupRoundsLeft: cupRoundsLeftOf(ev.def),
  });
  const week = ev.def.week;
  const userFocus = prepFocusOf(save)?.focus ?? "train";
  const aiQ = aiQualityOf(opp);
  const aiFocus = coachFocusFor(event, aiQ, save.careerSeed, `${s}:${week}:${opp.id}`);
  return {
    def: ev.def, event, weight, me, opp, userSide, roundKey: pairing.roundKey,
    focus: userFocus, aiFocus, table,
  };
}

/**
 * The round's teams with both sides of the user's official series prepared
 * (careerFlow.playEventRound / roundTeamsFor). The same object back outside
 * the scope, so a classic season plays byte for byte.
 */
export function clubPrepRound(save: CareerSave, t: TournamentState): TournamentState {
  const read = seriesPrepReadOf(save, t);
  if (!read) return t;
  const { me, opp, event, weight } = read;
  const s = save.clock.seasonIndex;
  const theirs = naturalPickOf(opp);
  const ours = naturalPickOf(me);
  const myPrep = seriesPrepFor(
    me,
    {
      focus: read.focus,
      reads: readsFor(fullDossierOf(read.focus), probablePairFor(save.careerSeed, s, "user", opp.id, theirs?.plays), theirs),
    },
    event,
    weight,
  );
  const aiPrep = seriesPrepFor(
    opp,
    {
      focus: read.aiFocus,
      reads: readsFor(fullDossierOf(read.aiFocus), probablePairFor(save.careerSeed, s, opp.id, "user", ours?.plays), ours),
    },
    event,
    weight,
  );
  // R342: London and the Finale are LANs — the `lan` trait reads on both sides of the user's series.
  const lan = event.lan ? { lanEvent: true as const } : {};
  return {
    ...t,
    teams: { ...t.teams, [me.id]: { ...me, ...lan, prep: myPrep }, [opp.id]: { ...opp, ...lan, prep: aiPrep } },
  };
}

// ---------------------------------------------------------------------------
// The event's end: the players faced (the dossier's known traits)
// ---------------------------------------------------------------------------

/** Records the opponents' players of the user's series (club seasons only). */
export function clubPrepEventDone(save: CareerSave, t: TournamentState): void {
  if (!clubPrepOn(save)) return;
  const names: string[] = [];
  const all = [...t.swiss.rounds.flatMap((r) => r.series), ...(t.playoffs?.rounds.flatMap((r) => r.series) ?? [])];
  for (const s of all) {
    const oppId = s.teamAId === "user" ? s.teamBId : s.teamBId === "user" ? s.teamAId : null;
    if (oppId) names.push(...(t.teams[oppId]?.playerNames ?? []));
  }
  if (names.length === 0) return;
  const s = save.clock.seasonIndex;
  const prev = save.clubPrep;
  save.clubPrep = { ...(prev ?? { seasonIndex: s, week: weekOfDay(save.clock.day) }), faced: foldFaced(prev?.faced, s, names) };
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

export interface PrepFlowResult {
  save: CareerSave;
  error?: "noPrepWeek" | "locked" | "notAllowed" | "funds" | "booked";
}

function clone(save: CareerSave): CareerSave {
  return structuredClone(save);
}

/** The week's stored choices, reset when the clock has left their week (the faced list stays). */
function freshWeek(save: CareerSave): ClubPrepSave {
  const s = save.clock.seasonIndex;
  const w = weekOfDay(save.clock.day);
  const p = save.clubPrep;
  if (p && p.seasonIndex === s && p.week === w) return { ...p };
  return { seasonIndex: s, week: w, ...(p?.faced ? { faced: p.faced } : {}) };
}

/** R351: a bootcamp is booked on the event week's Monday, before its first session. */
function bootcampOpen(save: CareerSave, def: CareerEventDef): boolean {
  const day = save.clock.day;
  return !save.activeEvent && day < def.day && weekOfDay(day) === def.week && dayOfWeekOf(day) === 1;
}

/**
 * R471: books the LAN bootcamp (London, the Finale) on the event week's
 * Monday: charged at once and final for the week (R337). It is the one part of
 * the week's preparation that is not a session of the training week.
 */
export function bookBootcampFlow(input: CareerSave): PrepFlowResult {
  const at = prepDefOf(input);
  if (!at) return { save: input, error: "noPrepWeek" };
  if (weekPrep(input)?.bootcampCost !== undefined) return { save: input, error: "booked" };
  if (!bootcampOpen(input, at.def)) return { save: input, error: "locked" };
  if (!bootcampAllowed(at.event, dayOfWeekOf(input.clock.day))) return { save: input, error: "notAllowed" };
  const cost = prepBootcampCostFor(input.clock.seasonIndex);
  if (input.finances.balance - cost < backerLineOf(input).floor) return { save: input, error: "funds" };
  const save = clone(input);
  save.finances = pushLedger(save.finances, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
    kind: "buff",
    amount: -cost,
    refName: "LAN bootcamp",
  });
  for (const p of save.squad) p.splitsTogether = Math.round((p.splitsTogether + CAREER_CLUB_PREP.bootcampChemistry) * 1e4) / 1e4;
  save.clubPrep = { ...freshWeek(save), bootcampCost: cost };
  return { save };
}

// ---------------------------------------------------------------------------
// Views (what the screens read)
// ---------------------------------------------------------------------------

export interface ClubPrepWeekView {
  eventId: string;
  kind: PrepEvent["kind"];
  lan: boolean;
  multiOpponent: boolean;
  week: number;
  /** The event's (first) match day. */
  matchDay: number;
  /** What the training week prepares (`prepFocusOf`). */
  focus: PrepFocus;
  /** A study session can still go on a day of this week. */
  studyOpen: boolean;
  bootcamp: { cost: number; allowed: boolean; booked: boolean };
  dossier: "basic" | "full";
  /** The next series' weight and stakes (single-opponent events before they start: the scheduled opponent). */
  weight: 1 | 2 | 3;
  stakes: Stakes | null;
  opponentRef: string | null;
}

/** The HQ preparation card (§4: focus, dossier level, stakes, weight). Null outside a prep week. */
export function clubPrepWeekOf(save: CareerSave): ClubPrepWeekView | null {
  const f = prepFocusOf(save);
  if (!f) return null;
  const { def, event } = f;
  const p = weekPrep(save);
  const dow = dayOfWeekOf(save.clock.day);
  const booked = p?.bootcampCost !== undefined;
  const daysAhead = save.activeEvent ? 0 : Math.min(def.day, save.clock.day - dow + 6) - save.clock.day;
  const running = save.activeEvent ? seriesPrepReadOf(save, save.activeEvent.tournament) : null;
  const opponentRef = running?.opp.id ?? roundOpponentOf(save, def);
  const table = running?.table ?? (opponentRef ? tableReadOf(save, def, opponentRef) : null);
  const weight =
    running?.weight ??
    bigGameWeight({ event, stage: "swiss", bestOf: event.kind === "london" ? CAREER_CLUB.londonBestOf : CAREER_CLUB.leagueBestOf, table, cupRoundsLeft: cupRoundsLeftOf(def) });
  const region = (def.club?.region ?? def.region ?? save.identity.region) as Region;
  const club = save.competition.club;
  const partner = club ? clubUserStatus(club, save.identity.region) === "partner" : false;
  const size = CAREER_CLUB.leagueSize[region] ?? 8;
  const stakes = stakesFor({
    event,
    weight,
    table,
    partner,
    leaguePoints: size >= 12 ? CAREER_CLUB.clubPoints.league12 : CAREER_CLUB.clubPoints.league8,
    ...(def.club?.kind === "kopen" || def.club?.kind === "lopen" ? { openKind: def.club.kind } : {}),
    ...stakesMoneyOf(save, def),
  });
  return {
    eventId: def.id,
    kind: event.kind,
    lan: event.lan,
    multiOpponent: event.multiOpponent,
    week: def.week,
    matchDay: def.day,
    focus: f.focus,
    studyOpen: !booked && daysAhead > 0,
    bootcamp: { cost: prepBootcampCostFor(save.clock.seasonIndex), allowed: bootcampAllowed(event, dow) && bootcampOpen(save, def) && !booked, booked },
    dossier: fullDossierOf(f.focus) ? "full" : "basic",
    weight,
    stakes,
    opponentRef,
  };
}

export interface ClubSeriesBrief {
  dossier: Dossier;
  weight: 1 | 2 | 3;
  stakes: Stakes;
  focus: PrepFocus;
}

/**
 * The pre-series screen in a club season (§3.2, §3.4, §3.5): the dossier at
 * the week's level, the weight and the stakes of the user's next series. Null outside the scope: the screen keeps today's report.
 */
export function clubSeriesBriefOf(save: CareerSave): ClubSeriesBrief | null {
  const ev = save.activeEvent;
  if (!ev) return null;
  const read = seriesPrepReadOf(save, ev.tournament);
  if (!read) return null;
  const full = fullDossierOf(read.focus);
  const s = save.clock.seasonIndex;
  const club = save.competition.club;
  const region = (ev.def.club?.region ?? ev.def.region) as Region | undefined;
  const kind = ev.def.club?.kind;
  let oppPos: number | null = null;
  if (club && region && (kind === "league" || kind === "chal")) {
    const rows = club.tables[clubTableKey(kind, region)];
    const i = rows ? sortTable(rows).findIndex((r) => r.ref === read.opp.id) : -1;
    oppPos = i >= 0 ? i + 1 : null;
  }
  const prepared = clubPrepRound(save, ev.tournament);
  const opp = prepared.teams[read.opp.id] ?? read.opp;
  const me = prepared.teams[read.me.id] ?? read.me;
  const dossier = buildDossier({
    me,
    opp,
    full,
    theyStudied: read.aiFocus === "study",
    pair: probablePairFor(save.careerSeed, s, "user", opp.id, opp.style?.plays.natural),
    form: formOf(save.eventResults, opp.id, isClubRoundId),
    tablePos: oppPos,
    faced: facedSetOf(save.clubPrep, s),
  });
  const partner = club ? clubUserStatus(club, save.identity.region) === "partner" : false;
  const size = CAREER_CLUB.leagueSize[region ?? save.identity.region] ?? 8;
  const stakes = stakesFor({
    event: read.event,
    weight: read.weight,
    table: read.table,
    partner,
    leaguePoints: size >= 12 ? CAREER_CLUB.clubPoints.league12 : CAREER_CLUB.clubPoints.league8,
    ...(kind === "kopen" || kind === "lopen" ? { openKind: kind } : {}),
    ...stakesMoneyOf(save, ev.def),
  });
  return { dossier, weight: read.weight, stakes, focus: read.focus };
}

/** The series so far as a SeriesResult (the box score's shape), like the series room's own. */
function partialSeries(teamA: TournamentTeam, teamB: TournamentTeam, games: SeriesResult["games"], wins: [number, number]): SeriesResult {
  return {
    teamAId: teamA.id,
    teamBId: teamB.id,
    games,
    score: wins,
    winnerTeamId: wins[0] >= wins[1] ? teamA.id : teamB.id,
    ratingDiff: Math.round((teamA.rating.total - teamB.rating.total) * 10) / 10,
    upset: false,
  };
}

/**
 * The coach's read after each game of the paused series (§3.6): up to two
 * suggestions, each one of the existing break actions (timeout →
 * `seriesTimeout`, style → `seriesAdjust(change)`, sub → `seriesSub`).
 * Club official series only (the same scope); [] otherwise.
 */
export function coachReadOf(save: CareerSave): CoachSuggestion[] {
  const us = pendingUserSeriesOf(save);
  const ev = save.activeEvent;
  if (!us || !ev || !clubPrepOn(save) || !prepEventOf(ev.def.club) || us.state.games.length === 0 || isSeriesOver(us.state)) return [];
  const teams = userSeriesTeamsOf(save);
  if (!teams) return [];
  const me = us.userSide === "a" ? teams.teamA : teams.teamB;
  const onCourt = (ev.fieldedIds ?? save.starterIds).map((id) => (us.sub && id === us.sub.outId ? us.sub.inId : id));
  let starters: { id: string; name: string; overall: number; lastRating: number }[] | undefined;
  if (onCourt.length >= 3) {
    const t = ev.tournament;
    const series = partialSeries(teams.teamA, teams.teamB, us.state.games, [us.state.winsA, us.state.winsB]);
    const last = us.state.games[us.state.games.length - 1];
    const box = buildGameBoxScore(series, last, us.roundKey, { a: t.teams[us.state.teamAId], b: t.teams[us.state.teamBId] });
    const lines = box.players[us.userSide];
    starters = onCourt.flatMap((id) => {
      const p = save.squad.find((x) => x.id === id);
      const i = p ? me.playerNames.indexOf(p.name) : -1;
      return p && i >= 0 && lines[i] ? [{ id: p.id, name: p.name, overall: p.overall, lastRating: lines[i].rating }] : [];
    });
  }
  const out = save.pendingUnavailability?.playerId;
  const bench = save.squad.filter((p) => !onCourt.includes(p.id) && p.id !== out).map((p) => ({ id: p.id, name: p.name, overall: p.overall }));
  return coachReadAfterGame({
    state: us.state,
    teamA: teams.teamA,
    teamB: teams.teamB,
    userSide: us.userSide,
    subAvailable: !us.sub && !ev.def.teamSize,
    ...(starters ? { starters } : {}),
    bench,
  });
}
