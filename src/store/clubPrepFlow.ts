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

import { CAREER_CLUB, CAREER_CLUB_PREP, CAREER_PLAN, FEATURES } from "@/config/balance";
import { buildGameBoxScore } from "@/engine/career/boxScore";
import { clubCupTeamsLeftOf, clubPyramidOf, dayOfWeekOf, weekOfDay } from "@/engine/career/calendar";
import { clubEventPrize, clubMatchFee, clubTableKey, clubUserStatus, isClubRoundId, roundRobinPairs, sortTable } from "@/engine/career/clubEra";
import {
  bigGameWeight,
  buildDossier,
  coachFocusFor,
  coachReadAfterGame,
  coachTalkFor,
  devMultOf,
  facedSetOf,
  focusAllowed,
  foldFaced,
  formOf,
  fullDossierOf,
  prepBootcampCostFor,
  prepEventOf,
  probablePairFor,
  readTable,
  readsFor,
  seriesPrepFor,
  stakesFor,
  PREP_FOCI,
  type ClubPrepSave,
  type CoachSuggestion,
  type Dossier,
  type PrepEvent,
  type PrepFocus,
  type Stakes,
  type TableRead,
  type TeamTalk,
  type StakesInput,
} from "@/engine/career/clubPrep";
import { pushLedger } from "@/engine/career/economy";
import { squadMoodOf, type MoodId } from "@/engine/career/lockerRoom";
import { aiQualityOf, coachQualityOf, planningQuality } from "@/engine/career/matchday";
import type { PackageEffect } from "@/engine/career/training";
import type { CareerEventDef, CareerSave } from "@/engine/career/types";
import { isSeriesOver } from "@/engine/match";
import { upcomingUserPairing } from "@/engine/tournament";
import type { PlayStyleId, Region, SeriesResult, TournamentState, TournamentTeam } from "@/engine/types";
import { backerLineOf, pendingUserSeriesOf, userSeriesTeamsOf } from "./careerFlow";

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
  style?: PlayStyleId;
  /** The coach's pick (the player set nothing this week). */
  byCoach: boolean;
  /** What the coach picks (shown as "the coach's pick"). */
  coachFocus: PrepFocus;
}

/** This week's focus: the player's, else the coach's (SPEC §3.1). Null outside a prep week. */
export function prepFocusOf(save: CareerSave): FocusOfWeek | null {
  const at = prepDefOf(save);
  if (!at) return null;
  const coachFocus = coachFocusFor(at.event, userQualityOf(save), save.careerSeed, `${save.clock.seasonIndex}:${at.def.week}:user`);
  const p = weekPrep(save);
  if (p?.focus) return { ...at, focus: p.focus, ...(p.style ? { style: p.style } : {}), byCoach: false, coachFocus };
  return { ...at, focus: coachFocus, byCoach: true, coachFocus };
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

/** Rest (R336): the week trains at the lightest load's wear (the package's own boost stays; the ×0.8 is the cost). */
export function clubPrepEffect(save: CareerSave, fx: PackageEffect): PackageEffect {
  if (fx.rest || fx.wearPerWeek === CAREER_PLAN.workloads.light.wearPerWeek) return fx;
  const f = prepFocusOf(save);
  if (f?.focus !== "rest") return fx;
  return { ...fx, wearPerWeek: CAREER_PLAN.workloads.light.wearPerWeek };
}

// ---------------------------------------------------------------------------
// The series: both sides' prep
// ---------------------------------------------------------------------------

function squadMood(save: CareerSave): MoodId {
  return squadMoodOf(save.lockerRoom, save.squad.map((p) => p.id));
}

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
    return { cup: { advancePrize: clubEventPrize(ref, "champion", s, save.difficulty), roundLabel } };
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

/** The player's talk for this event's series, else null (the coach then picks per series). */
function playerTalkOf(save: CareerSave, def: CareerEventDef): TeamTalk | null {
  const p = save.clubPrep;
  return p?.talk && p.talkEventId === def.id && p.seasonIndex === save.clock.seasonIndex ? p.talk : null;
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
  talk: TeamTalk;
  talkByCoach: boolean;
  aiTalk: TeamTalk;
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
  const userFocus = prepFocusOf(save)?.focus ?? coachFocusFor(event, userQualityOf(save), save.careerSeed, `${s}:${week}:user`);
  const aiQ = aiQualityOf(opp);
  const aiFocus = coachFocusFor(event, aiQ, save.careerSeed, `${s}:${week}:${opp.id}`);
  const seriesKey = `${ev.def.id}:${pairing.roundKey}`;
  const chosen = playerTalkOf(save, ev.def);
  const mood = squadMood(save);
  const talk = chosen ?? coachTalkFor(me, opp, mood, weight, userQualityOf(save), save.careerSeed, `${seriesKey}:user`);
  const aiTalk = coachTalkFor(opp, me, "neutral", weight, aiQ, save.careerSeed, `${seriesKey}:${opp.id}`);
  return {
    def: ev.def, event, weight, me, opp, userSide, roundKey: pairing.roundKey,
    focus: userFocus, aiFocus, talk, talkByCoach: chosen === null, aiTalk, table,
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
  const style = prepFocusOf(save)?.style;
  const myPrep = seriesPrepFor(
    me,
    opp,
    {
      focus: read.focus,
      ...(read.focus === "sharpen" && style ? { sharpen: style } : {}),
      talk: read.talk,
      mood: squadMood(save),
      reads: readsFor(fullDossierOf(read.focus), probablePairFor(save.careerSeed, s, "user", opp.id, opp.style?.natural), opp.style?.natural),
    },
    event,
    weight,
  );
  const aiPrep = seriesPrepFor(
    opp,
    me,
    {
      focus: read.aiFocus,
      talk: read.aiTalk,
      mood: "neutral",
      reads: readsFor(fullDossierOf(read.aiFocus), probablePairFor(save.careerSeed, s, opp.id, "user", me.style?.natural), me.style?.natural),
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

/** Records the opponents' players of the user's series (club seasons only); the talk lapses with its event. */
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
  error?: "noPrepWeek" | "locked" | "notAllowed" | "noStyle" | "funds" | "booked";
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

/**
 * R351 (integration): the week's plan is set on the event week's Monday,
 * before its first session (rc.3 front B allowed changes until the day before
 * the match, and a late switch paid the development cost of the days left only).
 */
function focusOpen(save: CareerSave, def: CareerEventDef): boolean {
  const day = save.clock.day;
  return !save.activeEvent && day < def.day && weekOfDay(day) === def.week && dayOfWeekOf(day) === 1;
}

/**
 * The week's focus (SPEC §3.1): set on the event week's Monday (R351); a
 * bootcamp only at a LAN and on the event week's Monday, charged at once and
 * final for the week (R337). `null` hands the week back to the coach.
 */
export function setPrepFocusFlow(input: CareerSave, focus: PrepFocus | null, style?: PlayStyleId): PrepFlowResult {
  const at = prepDefOf(input);
  if (!at) return { save: input, error: "noPrepWeek" };
  if (!focusOpen(input, at.def)) return { save: input, error: "locked" };
  const current = weekPrep(input);
  if (current?.bootcampCost !== undefined) return { save: input, error: "booked" };
  if (focus !== null && (!PREP_FOCI.includes(focus) || !focusAllowed(focus, at.event, dayOfWeekOf(input.clock.day)))) {
    return { save: input, error: "notAllowed" };
  }
  if (focus === "sharpen" && !style) return { save: input, error: "noStyle" };
  const save = clone(input);
  const next = freshWeek(save);
  delete next.focus;
  delete next.style;
  if (focus !== null) next.focus = focus;
  if (focus === "sharpen" && style) next.style = style;
  if (focus === "bootcamp") {
    const cost = prepBootcampCostFor(save.clock.seasonIndex);
    if (save.finances.balance - cost < backerLineOf(save).floor) return { save: input, error: "funds" };
    save.finances = pushLedger(save.finances, {
      seasonIndex: save.clock.seasonIndex,
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      kind: "buff",
      amount: -cost,
      refName: "LAN bootcamp",
    });
    for (const p of save.squad) p.splitsTogether = Math.round((p.splitsTogether + CAREER_CLUB_PREP.bootcampChemistry) * 1e4) / 1e4;
    next.bootcampCost = cost;
  }
  save.clubPrep = next;
  return { save };
}

/**
 * The team talk (SPEC §3.4) for every series of this week's event; `null`
 * hands it back to the coach (per series). Not while a series is under way:
 * a series not started yet re-reads its starting meter.
 */
export function setTeamTalkFlow(input: CareerSave, talk: TeamTalk | null): PrepFlowResult {
  const at = prepDefOf(input);
  if (!at) return { save: input, error: "noPrepWeek" };
  const us = pendingUserSeriesOf(input);
  if (us && us.state.games.length > 0 && !isSeriesOver(us.state)) return { save: input, error: "locked" };
  const save = clone(input);
  const next = freshWeek(save);
  delete next.talk;
  delete next.talkEventId;
  if (talk !== null) {
    next.talk = talk;
    next.talkEventId = at.def.id;
  }
  save.clubPrep = next;
  // A series opened but not started (custom mode's pre-series screen) re-reads its starting meters.
  const open = save.activeEvent?.userSeries;
  if (open && open.state.games.length === 0 && open.state.matchday) {
    const read = clubPrepRound(save, save.activeEvent!.tournament);
    const a = read.teams[open.state.teamAId]?.prep?.meter ?? 0;
    const b = read.teams[open.state.teamBId]?.prep?.meter ?? 0;
    open.state = { ...open.state, matchday: { ...open.state.matchday, momentumA: a, momentumB: b } };
  }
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
  /** The focus can still change (before the match day; not after a bootcamp booking). */
  canChange: boolean;
  focus: PrepFocus;
  style?: PlayStyleId;
  byCoach: boolean;
  coachFocus: PrepFocus;
  /** The week's training gain × this. */
  devMult: number;
  options: { focus: PrepFocus; allowed: boolean; devMult: number }[];
  bootcamp: { cost: number; allowed: boolean; booked: boolean };
  dossier: "basic" | "full";
  /** The player's talk for this event (null = the coach picks per series). */
  talk: TeamTalk | null;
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
  const canChange = focusOpen(save, def) && !booked;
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
    canChange,
    focus: f.focus,
    ...(f.style ? { style: f.style } : {}),
    byCoach: f.byCoach,
    coachFocus: f.coachFocus,
    devMult: devMultOf(f.focus),
    options: PREP_FOCI.map((focus) => ({ focus, allowed: focusAllowed(focus, event, dow), devMult: devMultOf(focus) })),
    bootcamp: { cost: prepBootcampCostFor(save.clock.seasonIndex), allowed: focusAllowed("bootcamp", event, dow) && canChange, booked },
    dossier: fullDossierOf(f.focus) ? "full" : "basic",
    talk: playerTalkOf(save, def),
    weight,
    stakes,
    opponentRef,
  };
}

export interface ClubSeriesBrief {
  dossier: Dossier;
  weight: 1 | 2 | 3;
  stakes: Stakes;
  talk: TeamTalk;
  talkByCoach: boolean;
  focus: PrepFocus;
}

/**
 * The pre-series screen in a club season (§3.2, §3.4, §3.5): the dossier at
 * the week's level, the weight, the stakes and the talk of the user's next
 * series. Null outside the scope: the screen keeps today's report.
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
    pair: probablePairFor(save.careerSeed, s, "user", opp.id, opp.style?.natural),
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
  return { dossier, weight: read.weight, stakes, talk: read.talk, talkByCoach: read.talkByCoach, focus: read.focus };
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
 * `seriesTimeout`, style → `seriesAdjust({ style })`, sub → `seriesSub`).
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
