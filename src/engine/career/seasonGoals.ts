/**
 * Road to Worlds — the board's season goal (rc.36, ROADMAP UX-02, R87). Pure.
 *
 * A goal is set ONCE at the season's start and never moves: built from the
 * squad's level against its region's field (`TeamLevel`, the sponsors' level
 * model: the seed rating, the region, the difficulty edge), the career's
 * stage, its resources (the runway, a loan owed) and last season's goal.
 * It counts over the whole season — its Community Cups, the nine regionals,
 * the three Majors, Worlds — so its deadline is the last event that can
 * count, and its progress reads straight off the season's results.
 *
 * The chances come from the sponsors' fitted curves (CAREER_SPONSOR.goalModel)
 * read `seasonForm` points up (squads grow through a season): one regional
 * week at a time (binomial over the nine; playing Sunday's regional on its
 * own curve against the qualifier's line), one Major a split (binomial over
 * the three); Worlds reads as `worldsFromMajors` Majors qualified (Season
 * Points decide it, and they move with the Majors); a cup on a series curve
 * against the two closest stronger orgs. The target is picked inside
 * CAREER_SEASON_GOAL.targetBand, leaving room for a stretch; the stretch
 * inside its own band and at least `stretchGap` less likely. Measured and
 * fitted on CAREER_GOALS=1 (store/careerSeasonGoals.probe.test.ts).
 */

import { CAREER_CALENDAR, CAREER_CLUB, CAREER_QUALIFIER, CAREER_SEASON_GOAL, CAREER_SPONSOR, CAREER_UNOFFICIAL } from "@/config/balance";
import type { Placement, Region } from "../types";
import { clubCupSizeOf, clubCupTeamsLeftOf, clubCupWeekOf, clubLeagueRoundsFor, clubLeagueWeekOf, firstDayOfWeek, seasonSchedule, weekOfDay, worldsCancelledIn } from "./calendar";
import { clubTableKey, sortTable, tableComplete } from "./clubEra";
import {
  binomialTail,
  goalChance,
  goalDeadlineOf,
  goalProgressOf,
  majorQualifyChance,
  regionalChance,
  slotOf,
  type CareerDay,
  type TeamLevel,
} from "./sponsorDeals";
import type {
  CareerSave,
  CompactEventResult,
  SeasonGoalKind,
  SeasonGoalPlan,
  SeasonGoalSpec,
  SeasonGoalStage,
  SponsorGoal,
} from "./types";

const G = CAREER_SEASON_GOAL;

/**
 * The goal model's settings — CAREER_SEASON_GOAL by default; the probe's
 * offline evaluation passes variants (its seasons do not depend on the goal).
 */
export type SeasonGoalConfig = typeof CAREER_SEASON_GOAL;

const PLACE: Record<Placement, number> = {
  champion: 1,
  runner_up: 2,
  third: 3,
  fourth: 4,
  top4: 4,
  top6: 6,
  top8: 8,
  top12: 12,
  swiss_exit: 16,
};

const SCHEDULE = seasonSchedule();
/** The season's regional weeks (nine: three a split). */
const REGIONAL_WEEKS = SCHEDULE.filter((w) => w.kind === "regional").map((w) => w.week);
/** The season's Major weeks (three), with the week each one's split starts. */
const MAJOR_WEEKS = SCHEDULE.filter((w) => w.kind === "major").map((w) => w.week);
const SPLIT_START = new Map<number, number>(
  MAJOR_WEEKS.map((mw) => [mw, mw - CAREER_CALENDAR.majorOffset + 1]),
);
const REGIONALS = REGIONAL_WEEKS.length;
const MAJORS = MAJOR_WEEKS.length;
/** The weeks a Community Cup can be played (a split's open weeks), by split. */
const CUP_WEEKS: Record<1 | 2 | 3, number[]> = { 1: [], 2: [], 3: [] };
for (const w of SCHEDULE) if (w.kind === "open" && w.split) CUP_WEEKS[w.split].push(w.week);

const round3 = (x: number) => Math.round(x * 1000) / 1000;

// ---------------------------------------------------------------------------
// The goals a season offers, and their chances
// ---------------------------------------------------------------------------

/** Every season goal, least ambitious first in each family (the tie-break order). */
export const SEASON_GOAL_CANDIDATES: readonly Omit<SeasonGoalSpec, "chance">[] = [
  ...G.cupCounts.map((count) => ({ kind: "cupFinal" as const, count })),
  ...G.cupWinCounts.map((count) => ({ kind: "cupWin" as const, count })),
  ...G.regionalCounts.map((count) => ({ kind: "regionalReach" as const, count })),
  ...G.regionalCounts.map((count) => ({ kind: "regionalFinish" as const, count, place: 8 })),
  ...G.regionalCounts.map((count) => ({ kind: "regionalFinish" as const, count, place: 4 })),
  ...G.majorCounts.map((count) => ({ kind: "majorQualify" as const, count })),
  ...G.majorCounts.map((count) => ({ kind: "regionalFinish" as const, count, place: 1 })),
  ...G.majorCounts.slice(0, 2).map((count) => ({ kind: "majorFinish" as const, count, place: 4 })),
  { kind: "worldsQualify", count: 1 },
  { kind: "majorFinish", count: 1, place: 1 },
  { kind: "worldsFinish", count: 1, place: 4 },
  { kind: "majorFinish", count: 2, place: 1 },
  { kind: "worldsFinish", count: 1, place: 1 },
];

/**
 * Club era (stage B, B1.4): the season-goal menu of a club season, on the
 * club calendar's real counts. One league table (a regional goal is a table
 * finish, count 1), London and a league top 6 for the Major goals (count 1
 * or 2), the Club Finale for the Worlds goals. Community Cups stay.
 */
export const CLUB_SEASON_GOAL_CANDIDATES: readonly Omit<SeasonGoalSpec, "chance">[] = [
  ...G.cupCounts.map((count) => ({ kind: "cupFinal" as const, count })),
  ...G.cupWinCounts.map((count) => ({ kind: "cupWin" as const, count })),
  { kind: "regionalReach", count: 1 },
  { kind: "regionalFinish", count: 1, place: 8 },
  { kind: "regionalFinish", count: 1, place: 6 },
  { kind: "regionalFinish", count: 1, place: 4 },
  { kind: "majorQualify", count: 1 },
  { kind: "regionalFinish", count: 1, place: 1 },
  { kind: "majorQualify", count: 2 },
  { kind: "majorFinish", count: 1, place: 4 },
  { kind: "worldsQualify", count: 1 },
  { kind: "majorFinish", count: 1, place: 1 },
  { kind: "worldsFinish", count: 1, place: 4 },
  { kind: "worldsFinish", count: 1, place: 1 },
];

/** Club era: what the goal model knows of the user's club season (its region, and whether it is a partner). */
export interface ClubGoalInput {
  region: Region;
  partner: boolean;
  /** rc.3: the season plays the pyramid (the Regional Cup and Series goals join the menu). */
  pyramid?: boolean;
}

/**
 * rc.3 (SPEC-PYRAMID §2.5): the pyramid's goals — a Regional Cup round (by
 * the teams left) or its title, a Regional Series stop won or its Finals,
 * the Challenger League's playoffs or title. A side outside the league has
 * reachable goals here (R298: a weak non-partner always does).
 */
export const CLUB_PYRAMID_GOAL_CANDIDATES: readonly Omit<SeasonGoalSpec, "chance">[] = [
  { kind: "clubCup", count: 1, place: 16 },
  { kind: "clubCup", count: 1, place: 8 },
  { kind: "clubCup", count: 1, place: 4 },
  { kind: "clubCup", count: 1, place: 2 },
  { kind: "clubCup", count: 1, place: 1 },
  { kind: "clubSeries", count: 1, place: 8 },
  { kind: "clubSeries", count: 1, place: 1 },
  { kind: "clubChal", count: 1, place: 4 },
  { kind: "clubChal", count: 1, place: 1 },
];

/** A club season's goal menu: the club goals, and the pyramid's on its template (a Cup round below the field size only). */
export function clubGoalCandidatesFor(club: ClubGoalInput): readonly Omit<SeasonGoalSpec, "chance">[] {
  if (!club.pyramid) return CLUB_SEASON_GOAL_CANDIDATES;
  const size = clubCupSizeOf(club.region);
  return [...CLUB_SEASON_GOAL_CANDIDATES, ...CLUB_PYRAMID_GOAL_CANDIDATES.filter((c) => c.kind !== "clubCup" || (c.place ?? 1) < size)];
}

/**
 * Club era: one event's chances for a club season (the board's missions, the
 * sponsors' tries): a seat (league or Challenger), one league matchday won
 * (a regional top 8's curve), a London berth.
 */
export function clubEventChancesOf(
  level: TeamLevel,
  cup: FieldDraw | null | undefined,
  club: ClubGoalInput,
  cfg: SeasonGoalConfig = G,
): { seat: number; matchdayWin: number; london: number } {
  const form = seasonFormOf(level, cfg.seasonForm);
  return {
    seat: club.partner ? 1 : reachWeekChance(form, cup, cfg),
    matchdayWin: regionalChance(form, 8),
    london: club.partner ? 1 : CAREER_CLUB.kickoffRegions.includes(club.region) ? regionalChance(form, 1) : 0,
  };
}

/** Club era: a league finish at `place` or better, read on the regional curves (8 / 6 / 4 / 1). */
function leagueFinishChance(level: TeamLevel, place: number, region: Region): number {
  // An 8-team league: every seat is a top 8.
  if (place >= (CAREER_CLUB.leagueSize[region] ?? 8)) return 1;
  if (place >= 8) return regionalChance(level, 8);
  if (place >= 6) return regionalChance(level, 6);
  if (place >= 4) return regionalChance(level, 4);
  // A top 2 (the SAM / MENA Finale cut): between a top 4 and a win.
  if (place >= 2) return (regionalChance(level, 4) + regionalChance(level, 1)) / 2;
  return regionalChance(level, 1);
}

/**
 * Club era (B1.4): the engine's estimate of a goal in a club season. A
 * partner holds a league seat and a London berth; anyone else earns a seat
 * through the Opens (a top 4 of an Open, read on the regional top-4 curve)
 * and London through a Kick-Off Open win (four regions only).
 */
function clubGoalChance(
  spec: Pick<SeasonGoalSpec, "kind" | "count" | "place">,
  level: TeamLevel,
  cup: FieldDraw | null | undefined,
  cfg: SeasonGoalConfig,
  club: ClubGoalInput,
): number {
  const { region, partner } = club;
  const seat = partner ? 1 : reachWeekChance(level, cup, cfg);
  const inLeague = partner ? 1 : regionalChance(level, 4);
  const london = partner ? 1 : CAREER_CLUB.kickoffRegions.includes(region) ? regionalChance(level, 1) : 0;
  const top6 = inLeague * leagueFinishChance(level, 6, region);
  const q = majorQualifyChance(level);
  const finishGivenIn = (place: number) => (q > 0 ? Math.min(1, goalChance({ kind: "majorFinish", count: 1, place }, level) / q) : 0);
  const finale = inLeague * leagueFinishChance(level, CAREER_CLUB.finaleSlots[region] ?? 1, region);
  // rc.3: the pyramid's goals. A tie is a regional top 8's curve; a non-partner reaches the Cup
  // by strength or the Series' circuit seats, and plays the Series' open stops (six outside W15–25).
  const P = CAREER_CLUB.pyramid;
  const tie = regionalChance(level, 8);
  const inCup = partner ? 1 : 1 - (1 - seat) * (1 - regionalChance(level, 4));
  const cupSize = P.cup.fieldSize[region] ?? 16;
  const openStops = P.series.stopWeeks.filter((w) => w < P.series.leagueBusy[0] || w > P.series.leagueBusy[1]).length;
  switch (spec.kind) {
    case "clubCup": {
      if (!club.pyramid) return 0;
      const place = spec.place ?? 1;
      const wins = Math.round(Math.log2(cupSize / Math.max(1, place)));
      return inCup * tie ** Math.max(0, wins);
    }
    case "clubSeries":
      if (!club.pyramid || partner) return 0;
      return (spec.place ?? 1) <= 1 ? 1 - (1 - regionalChance(level, 1)) ** openStops : regionalChance(level, 4);
    case "clubChal": {
      if (!club.pyramid || partner) return 0;
      const inChal = Math.max(0, seat - inLeague);
      return inChal * ((spec.place ?? 1) <= 1 ? regionalChance(level, 4) : regionalChance(level, 8));
    }
    case "regionalReach":
      return seat;
    case "regionalFinish":
      return inLeague * leagueFinishChance(level, spec.place ?? 8, region);
    case "majorQualify":
      return spec.count >= 2 ? london * top6 : 1 - (1 - london) * (1 - top6);
    case "majorFinish":
      return london * finishGivenIn(spec.place ?? 4);
    case "worldsQualify":
      return finale;
    case "worldsFinish":
      return finale * finishGivenIn(spec.place ?? 4);
    default:
      return 0;
  }
}

/** The chance to qualify for Worlds (Season Points) — read as `worldsFromMajors` of the three Majors. */
function worldsChanceOf(level: TeamLevel, cfg: SeasonGoalConfig): number {
  return binomialTail(MAJORS, cfg.worldsFromMajors, majorQualifyChance(level));
}

/**
 * The squad against the lower end of its region's field: its Community Cup
 * draw — eligible while its rating is under the cups' ceiling, its margins
 * (difficulty edge included) over the two closest stronger orgs, the
 * semi-final's and the final's — and its margin over the Saturday
 * qualifier's line, the region's (direct + advancing)th org: the team it
 * must finish above to play Sunday's regional.
 */
export interface FieldDraw {
  eligible: boolean;
  /** Over the closest stronger org (the semi-final); the quarter-final's margin when no org is stronger. */
  vsSemi: number;
  /** Over the second closest (the final). */
  vsFinal: number;
  /** Over the qualifier's line (the region's 16th org, or its weakest). */
  vsLine: number;
}

export function fieldDrawFor(input: {
  region: Region;
  userRating: number;
  difficulty: string;
  orgs: readonly { region: Region; rating: number }[];
}): FieldDraw {
  const edge = CAREER_SPONSOR.levelEdge[input.difficulty] ?? 0;
  const above = input.orgs
    .filter((o) => o.region === input.region && o.rating > input.userRating)
    .map((o) => o.rating)
    .sort((a, b) => a - b);
  const vs = (r: number | undefined) => (r === undefined ? G.cupQuarterMargin : input.userRating - r) + edge;
  const home = input.orgs
    .filter((o) => o.region === input.region)
    .map((o) => o.rating)
    .sort((a, b) => b - a);
  const line = home[Math.min(home.length, CAREER_QUALIFIER.directSlots + CAREER_QUALIFIER.advanceSlots) - 1];
  return {
    eligible: input.userRating <= CAREER_UNOFFICIAL.t3RatingCeiling,
    vsSemi: Math.round(vs(above[0]) * 10) / 10,
    vsFinal: Math.round(vs(above[1]) * 10) / 10,
    vsLine: Math.round(((line === undefined ? 0 : input.userRating - line) + edge) * 10) / 10,
  };
}

/** One series at a margin (the cups' fitted curve, CAREER_SEASON_GOAL.cupSeries). */
function seriesAt(margin: number, cfg: SeasonGoalConfig): number {
  return 1 / (1 + Math.exp(-(margin - cfg.cupSeries.mid) / Math.max(0.1, cfg.cupSeries.scale)));
}

/** One cup: reaching its final (the quarter-final, then the semi-final), and winning it. */
function cupChances(cup: FieldDraw, cfg: SeasonGoalConfig): { final: number; win: number } {
  const final = seriesAt(cfg.cupQuarterMargin, cfg) * seriesAt(cup.vsSemi, cfg);
  return { final, win: final * seriesAt(cup.vsFinal, cfg) };
}

/** The level the league goals read: every margin `seasonForm` points up (the squad grows through the season). */
export function seasonFormOf(level: TeamLevel, form: number = G.seasonForm): TeamLevel {
  return {
    ...level,
    vs12: level.vs12 + form,
    vs8: level.vs8 + form,
    vs6: level.vs6 + form,
    vs4: level.vs4 + form,
    vs1: level.vs1 + form,
    vsCut: level.vsCut + form,
    vsMajor4: level.vsMajor4 + form,
    vsMajor8: level.vsMajor8 + form,
    vsMajor1: level.vsMajor1 + form,
  };
}

/**
 * One regional week's chance to play its Sunday regional, read over a season
 * (CAREER_SEASON_GOAL.reachCurve): the margin over the qualifier's line
 * (+ seasonForm) — over the region's 12th org when the draw is not known.
 */
function reachWeekChance(level: TeamLevel, cup: FieldDraw | null | undefined, cfg: SeasonGoalConfig): number {
  const c = cfg.reachCurve;
  const margin = cup && Number.isFinite(cup.vsLine) ? cup.vsLine + cfg.seasonForm : level.vs12;
  return 1 / (1 + Math.exp(-(margin - c.mid) / Math.max(0.1, c.scale)));
}

/**
 * The engine's estimate (0–1) that a season goal is reached, at the team's
 * level (its season-start level; league goals read it `seasonForm` up) and
 * its cup draw.
 */
export function seasonGoalChance(
  spec: Pick<SeasonGoalSpec, "kind" | "count" | "place">,
  startLevel: TeamLevel,
  cup?: FieldDraw | null,
  cfg: SeasonGoalConfig = G,
  club?: ClubGoalInput | null,
): number {
  if (spec.kind === "cupFinal" || spec.kind === "cupWin") {
    if (!cup?.eligible) return 0;
    const c = cupChances(cup, cfg);
    return binomialTail(cfg.cupsPerSeason, spec.count, spec.kind === "cupFinal" ? c.final : c.win);
  }
  const level = seasonFormOf(startLevel, cfg.seasonForm);
  if (club) return clubGoalChance(spec, level, cup, cfg, club);
  const q = majorQualifyChance(level);
  /** A Major finish once qualified (the sponsors' curve per split, over the qualifying chance). */
  const finishGivenIn = (place: number) =>
    q > 0 ? goalChance({ kind: "majorFinish", count: 1, place }, level) / q : 0;
  switch (spec.kind) {
    case "regionalReach":
      return binomialTail(REGIONALS, spec.count, reachWeekChance(level, cup, cfg));
    case "regionalFinish":
      return binomialTail(REGIONALS, spec.count, regionalChance(level, spec.place ?? 8));
    case "majorQualify":
      return binomialTail(MAJORS, spec.count, q);
    case "majorFinish":
      return binomialTail(MAJORS, spec.count, goalChance({ kind: "majorFinish", count: 1, place: spec.place ?? 4 }, level));
    case "worldsQualify":
      return worldsChanceOf(level, cfg);
    case "worldsFinish":
      return worldsChanceOf(level, cfg) * finishGivenIn(spec.place ?? 4);
    default:
      // rc.3: the pyramid's goals exist only in a club season.
      return 0;
  }
}

// ---------------------------------------------------------------------------
// The board's pick
// ---------------------------------------------------------------------------

export interface SeasonGoalInput {
  level: TeamLevel;
  /** The squad's Community Cup draw (fieldDrawFor); absent: no cup goals. */
  cup?: FieldDraw | null;
  seasonIndex: number;
  rep: number;
  /** False on the founding season (no season played yet). */
  hasHistory: boolean;
  /** Last season's target: met, missed, or unknown (null). */
  lastTargetMet: boolean | null;
  /** The weeks the balance covers at next Monday's net (null: no weekly burn). */
  runwayWeeks: number | null;
  /** The bank's emergency loan is owed. */
  loanOwed: boolean;
  /** Club era: a club season's menu and chances (absent: the classic season). */
  club?: ClubGoalInput | null;
}

export function seasonGoalStageOf(
  input: Pick<SeasonGoalInput, "hasHistory" | "rep">,
  cfg: SeasonGoalConfig = G,
): SeasonGoalStage {
  if (!input.hasHistory) return "founding";
  return input.rep >= cfg.establishedRep ? "established" : "rising";
}

function moneyOf(input: Pick<SeasonGoalInput, "runwayWeeks" | "loanOwed">, cfg: SeasonGoalConfig): "tight" | "flush" | undefined {
  if (input.loanOwed || (input.runwayWeeks !== null && input.runwayWeeks < cfg.tightRunwayWeeks)) return "tight";
  if (input.runwayWeeks === null || input.runwayWeeks >= cfg.flushRunwayWeeks) return "flush";
  return undefined;
}

/** The target's aimed chance: the stage's, moved by last season and the money, clamped. */
export function seasonGoalAimOf(input: Omit<SeasonGoalInput, "level" | "seasonIndex">, cfg: SeasonGoalConfig = G): number {
  let aim: number = cfg.targetAim[seasonGoalStageOf(input, cfg)];
  if (input.hasHistory && input.lastTargetMet === true) aim += cfg.afterMetShift;
  if (input.hasHistory && input.lastTargetMet === false) aim += cfg.afterMissShift;
  const money = moneyOf(input, cfg);
  if (money === "tight") aim += cfg.tightShift;
  if (money === "flush") aim += cfg.flushShift;
  return Math.min(cfg.aimClamp.max, Math.max(cfg.aimClamp.min, aim));
}

type Rated = SeasonGoalSpec;

/** Distance from a chance to a band (0 inside it). */
const offBand = (c: number, band: { min: number; max: number }) =>
  c < band.min ? band.min - c : c > band.max ? c - band.max : 0;

/**
 * The candidate inside `band` closest to `aim` (the earlier one on a tie);
 * when none is inside, the one nearest the band.
 */
function pickIn(pool: readonly Rated[], aim: number, band: { min: number; max: number }): Rated | null {
  let best: Rated | null = null;
  for (const c of pool) {
    if (!best) {
      best = c;
      continue;
    }
    const d = offBand(c.chance, band);
    const bd = offBand(best.chance, band);
    if (d < bd - 1e-9 || (Math.abs(d - bd) <= 1e-9 && Math.abs(c.chance - aim) < Math.abs(best.chance - aim) - 1e-9)) {
      best = c;
    }
  }
  return best;
}

const strip = (c: Rated, club?: boolean): SeasonGoalSpec => {
  const out: SeasonGoalSpec = { kind: c.kind, count: c.count, chance: round3(c.chance) };
  if (c.place !== undefined) out.place = c.place;
  if (club) out.club = true;
  return out;
};

/** The season's goal: the target nearest the aim inside its band, the stretch harder and inside its own. */
export function seasonGoalPlanFor(input: SeasonGoalInput, cfg: SeasonGoalConfig = G): SeasonGoalPlan {
  // v2.0 (C1): no Worlds goal in a season whose Worlds is not played (Season X).
  const noWorlds = !input.club && worldsCancelledIn(input.seasonIndex);
  const rated: Rated[] = (input.club ? clubGoalCandidatesFor(input.club) : SEASON_GOAL_CANDIDATES).filter(
    (c) => !noWorlds || (c.kind !== "worldsQualify" && c.kind !== "worldsFinish"),
  )
    .map((c) => ({
      ...c,
      chance: seasonGoalChance(c, input.level, input.cup, cfg, input.club),
    }))
    .filter((c) => c.chance > 0);
  const aim = seasonGoalAimOf(input, cfg);
  // A target leaves room for a stretch: some goal at least `stretchGap` less likely (a dominant
  // squad's target is never the hardest goal there is).
  const roomy = rated.filter((c) => rated.some((d) => d.chance <= c.chance - cfg.stretchGap + 1e-9));
  const target = pickIn(roomy.length > 0 ? roomy : rated, aim, cfg.targetBand)!;
  const harder = rated.filter((c) => c !== target && c.chance <= target.chance - cfg.stretchGap + 1e-9);
  const stretch =
    pickIn(harder, cfg.stretchAim, cfg.stretchBand) ??
    // The target is already the hardest goal there is: the next least likely one.
    [...rated].filter((c) => c !== target).sort((a, b) => a.chance - b.chance)[0];
  const money = moneyOf(input, cfg);
  const basis: SeasonGoalPlan["basis"] = {
    stage: seasonGoalStageOf(input, cfg),
    rank: input.level.rank,
    teams: input.level.teams,
  };
  if (money) basis.money = money;
  if (input.hasHistory && input.lastTargetMet !== null) basis.last = input.lastTargetMet ? "met" : "missed";
  return { seasonIndex: input.seasonIndex, target: strip(target, Boolean(input.club)), stretch: strip(stretch, Boolean(input.club)), basis };
}

// ---------------------------------------------------------------------------
// Deadline and progress
// ---------------------------------------------------------------------------

/** The last event a goal can count: the season's last regional, the last Major's field or final, Worlds'. */
export type SeasonGoalDeadlineEvent =
  | "lastCup"
  | "lastRegional"
  | "majorField"
  | "majorFinal"
  | "worldsField"
  | "worldsFinal"
  // Club era (B1.4): the league seats, the league's last round, London, the Finale field and final.
  | "leagueSeats"
  | "leagueEnd"
  | "london"
  | "finaleField"
  | "finaleFinal"
  // rc.3: the Regional Cup final, the last Series stop, the Series Finals field, the Challenger playoffs.
  | "pyrCup"
  | "pyrSeries"
  | "pyrSeriesFinals"
  | "chalPlayoffs";

export interface SeasonGoalDeadline {
  event: SeasonGoalDeadlineEvent;
  week: number;
  /** The day it is decided (a Sunday's final, or the Monday a field is announced). */
  on: CareerDay;
}

export function seasonGoalDeadlineOf(
  kind: SeasonGoalKind,
  seasonIndex: number,
  club?: { region: Region; pyramid?: boolean } | null,
  /** rc.3: the goal's place (a Series goal: 1 = a stop, 8 = the Finals). */
  place?: number,
): SeasonGoalDeadline {
  const C = CAREER_CALENDAR;
  const sunday = (week: number) => week * C.daysPerWeek;
  if (club) return clubGoalDeadlineOf(kind, seasonIndex, club.region, Boolean(club.pyramid), place);
  const lastRegional = REGIONAL_WEEKS[REGIONAL_WEEKS.length - 1];
  const lastMajor = MAJOR_WEEKS[MAJOR_WEEKS.length - 1];
  const lastCup = CUP_WEEKS[3][CUP_WEEKS[3].length - 1];
  switch (kind) {
    case "cupFinal":
    case "cupWin":
      return {
        event: "lastCup",
        week: lastCup,
        on: { seasonIndex, day: firstDayOfWeek(lastCup) + C.eventDayOfWeek - 1 },
      };
    case "regionalReach":
    case "regionalFinish":
      return { event: "lastRegional", week: lastRegional, on: { seasonIndex, day: sunday(lastRegional) } };
    case "majorQualify":
      return { event: "majorField", week: lastMajor, on: { seasonIndex, day: firstDayOfWeek(lastMajor) } };
    case "majorFinish":
      return { event: "majorFinal", week: lastMajor, on: { seasonIndex, day: sunday(lastMajor) } };
    case "worldsQualify":
      return { event: "worldsField", week: C.worldsWindowWeek, on: { seasonIndex, day: firstDayOfWeek(C.worldsWindowWeek) } };
    case "worldsFinish":
    default:
      return { event: "worldsFinal", week: C.worldsWeek, on: { seasonIndex, day: sunday(C.worldsWeek) } };
  }
}

/** Club era (B1.4): a goal's last chance on the club calendar. */
function clubGoalDeadlineOf(kind: SeasonGoalKind, seasonIndex: number, region: Region, pyramid = false, place?: number): SeasonGoalDeadline {
  const K = CAREER_CLUB.calendar;
  const P = CAREER_CLUB.pyramid;
  const sunday = (week: number) => week * CAREER_CALENDAR.daysPerWeek;
  const leagueEnd = clubLeagueWeekOf(clubLeagueRoundsFor(region), region, pyramid);
  const lastCup = K.finalWindowWeek - 1;
  switch (kind) {
    case "clubCup": {
      const week = clubCupWeekOf(region, 99);
      return { event: "pyrCup", week, on: { seasonIndex, day: firstDayOfWeek(week) + P.cup.finalDow - 1 } };
    }
    case "clubSeries": {
      if ((place ?? 1) > 1) return { event: "pyrSeriesFinals", week: P.series.finalsWeek, on: { seasonIndex, day: firstDayOfWeek(P.series.finalsWeek) } };
      const week = P.series.stopWeeks[P.series.stopWeeks.length - 1];
      return { event: "pyrSeries", week, on: { seasonIndex, day: sunday(week) } };
    }
    case "clubChal":
      return { event: "chalPlayoffs", week: K.challengerPlayoffsWeek, on: { seasonIndex, day: firstDayOfWeek(K.challengerPlayoffsWeek) + K.matchdayDow - 1 } };
    case "cupFinal":
    case "cupWin":
      return { event: "lastCup", week: lastCup, on: { seasonIndex, day: firstDayOfWeek(lastCup) + CAREER_CALENDAR.eventDayOfWeek - 1 } };
    case "regionalReach":
      return { event: "leagueSeats", week: K.leagueFirstWeek, on: { seasonIndex, day: firstDayOfWeek(K.leagueFirstWeek) } };
    case "regionalFinish":
    case "majorQualify":
      return { event: "leagueEnd", week: leagueEnd, on: { seasonIndex, day: sunday(leagueEnd) } };
    case "majorFinish":
      return { event: "london", week: K.londonWeek, on: { seasonIndex, day: sunday(K.londonWeek) } };
    case "worldsQualify":
      return { event: "finaleField", week: K.finaleFieldWeek, on: { seasonIndex, day: firstDayOfWeek(K.finaleFieldWeek) } };
    default:
      return { event: "finaleFinal", week: K.finaleWeek, on: { seasonIndex, day: sunday(K.finaleWeek) } };
  }
}

export interface SeasonGoalProgress {
  done: number;
  target: number;
  hit: boolean;
  /** Chances still to come (regionals, Majors, Worlds); 0 once the season's events are over. */
  left: number;
  /** It cannot be reached any more (not enough chances left). */
  out: boolean;
}

export interface SeasonGoalContext {
  seasonIndex: number;
  today: CareerDay;
  results: readonly CompactEventResult[];
  /** The current split's announced Major field (null until announced). */
  majorFieldRefs: readonly string[] | null;
  worldsFieldRefs: readonly string[] | null;
  /** The season's events are over (the review). */
  over?: boolean;
  /**
   * Club era (SPEC §4): the club season's reads. Present in a club season;
   * the goals then read the league table for the regional goals, London for
   * the Major goals and the Club Finale for the Worlds goals.
   */
  club?: ClubGoalReads | null;
}

/** Club era: what a season goal reads in a club season. */
export interface ClubGoalReads {
  /** Final rank on the user's table (league or Challenger), null until the table is over. */
  tableRank: number | null;
  /** The user's table is the league (not the Challenger League). */
  inLeague: boolean;
  /** The user holds a league or Challenger seat (the regional "reach"). */
  seated: boolean;
  /** London: in the bracket (null: not drawn yet), and the placement once played. */
  inLondon: boolean | null;
  londonPlacement: Placement | null;
  /** The league season is over (every table complete). */
  leagueOver: boolean;
  /** The Club Finale field (null until announced). */
  finaleRefs: readonly string[] | null;
  /** rc.3: the pyramid's reads (absent: an rc.2 club season). */
  pyramid?: ClubPyramidReads;
}

/** rc.3 (§2.5): what the pyramid's goals read. */
export interface ClubPyramidReads {
  /** The Cup: in its field (null until drawn), the fewest teams left in a round the user reached (1 = champion), out. */
  cupIn: boolean | null;
  cupBest: number | null;
  cupOut: boolean;
  /** The Series: stops won, stops still to play (open to the user), the Finals field (null until drawn), its champion. */
  seriesWins: number;
  seriesStopsLeft: number;
  seriesFinalsIn: boolean | null;
  seriesFinalsWon: boolean;
  seriesFinalsOver: boolean;
  /** The Challenger: the user's Challenger rank (null until its table is over), the playoffs' champion (null until played). */
  chalRank: number | null;
  chalChampion: boolean | null;
}

/**
 * Club era (SPEC §4 table): a classic goal read in a club season — reaching
 * regionals is holding a league seat; a regional finish is the league table's
 * place (one table: the count is the table); the Majors are London (and a
 * league top half, the second berth); Worlds is the Club Finale.
 */
function clubGoalProgressOf(
  spec: Pick<SeasonGoalSpec, "kind" | "count" | "place">,
  ctx: SeasonGoalContext,
  club: ClubGoalReads,
  mine: readonly CompactEventResult[],
  after: boolean,
): SeasonGoalProgress | null {
  const place = spec.place ?? (spec.kind === "regionalFinish" ? 8 : 4);
  const done = (hit: boolean, open: boolean): SeasonGoalProgress => ({
    done: hit ? 1 : 0,
    target: 1,
    hit,
    left: hit || !open ? 0 : 1,
    out: !hit && !open,
  });
  const leagueOpen = !after && !club.leagueOver;
  switch (spec.kind) {
    case "regionalReach":
      return done(club.seated, !after && !club.seated && club.tableRank === null);
    case "regionalFinish":
      return done(club.inLeague && club.tableRank !== null && club.tableRank <= place, leagueOpen && (club.seated || club.tableRank === null));
    case "majorQualify": {
      const topHalf = club.inLeague && club.tableRank !== null && club.tableRank <= 6;
      const n = (club.inLondon ? 1 : 0) + (topHalf ? 1 : 0);
      const target = Math.min(2, Math.max(1, spec.count));
      const left = (club.inLondon === null && !after ? 1 : 0) + (leagueOpen && club.inLeague && club.tableRank === null ? 1 : 0);
      return { done: Math.min(n, target), target, hit: n >= target, left, out: n < target && n + left < target };
    }
    case "majorFinish": {
      const p = club.londonPlacement;
      const hit = p !== null && PLACE[p] <= place;
      return done(hit, !after && club.inLondon !== false && p === null);
    }
    case "worldsQualify":
    case "worldsFinish": {
      const played = mine.find((r) => r.tier === "worlds");
      const inField = Boolean(played) || Boolean(club.finaleRefs?.includes("user"));
      const lost = !inField && (Boolean(club.finaleRefs) || after);
      if (spec.kind === "worldsQualify") return done(inField, !lost);
      return done(Boolean(played && PLACE[played.userPlacement!] <= place), !played && !lost && !after);
    }
    // rc.3 (§2.5): the pyramid's goals.
    case "clubCup": {
      const p = club.pyramid;
      const want = spec.place ?? 1;
      const hit = Boolean(p && p.cupBest !== null && p.cupBest <= want);
      return done(hit, Boolean(p) && !after && !p!.cupOut && p!.cupIn !== false);
    }
    case "clubSeries": {
      const p = club.pyramid;
      if (!p) return done(false, false);
      if ((spec.place ?? 1) <= 1) {
        const target = Math.max(1, spec.count);
        const left = after ? 0 : p.seriesStopsLeft;
        return { done: Math.min(p.seriesWins, target), target, hit: p.seriesWins >= target, left, out: p.seriesWins < target && p.seriesWins + left < target };
      }
      return done(Boolean(p.seriesFinalsIn), !after && p.seriesFinalsIn === null);
    }
    case "clubChal": {
      const p = club.pyramid;
      if (!p) return done(false, false);
      if ((spec.place ?? 1) <= 1) return done(p.chalChampion === true, !after && p.chalChampion === null && !club.inLeague);
      return done(p.chalRank !== null && p.chalRank <= (spec.place ?? 4), !after && p.chalRank === null && !club.inLeague);
    }
    default:
      return null;
  }
}

/** How far a season goal is, from the season's results and the announced fields. */
export function seasonGoalProgressOf(
  spec: Pick<SeasonGoalSpec, "kind" | "count" | "place">,
  ctx: SeasonGoalContext,
): SeasonGoalProgress {
  const mine = ctx.results.filter((r) => r.seasonIndex === ctx.seasonIndex && r.userPlacement !== undefined);
  const after = ctx.over || ctx.today.seasonIndex > ctx.seasonIndex;
  const week = after ? CAREER_CALENDAR.weeksPerSeason + 1 : weekOfDay(ctx.today.day);
  const target = Math.max(1, spec.count);
  const place = spec.place ?? (spec.kind === "regionalFinish" ? 8 : 4);
  if (ctx.club) {
    const club = clubGoalProgressOf(spec, ctx, ctx.club, mine, after);
    if (club) return club;
  }
  let done = 0;
  let left = 0;

  switch (spec.kind) {
    case "cupFinal":
    case "cupWin": {
      const cups = mine.filter((r) => r.tier === "t3");
      done = cups.filter((r) => PLACE[r.userPlacement!] <= (spec.kind === "cupWin" ? 1 : 2)).length;
      for (const split of [1, 2, 3] as const) {
        const entered = cups.filter((r) => CUP_WEEKS[split].includes(r.week)).length;
        const ahead = CUP_WEEKS[split].filter((w) => w > week || (w === week && !cups.some((r) => r.week === w))).length;
        left += Math.max(0, Math.min(CAREER_UNOFFICIAL.t3MaxEntriesPerSplit - entered, ahead));
      }
      break;
    }
    case "regionalReach":
    case "regionalFinish": {
      const regionals = mine.filter((r) => r.tier === "regional");
      done =
        spec.kind === "regionalReach"
          ? regionals.length
          : regionals.filter((r) => PLACE[r.userPlacement!] <= place).length;
      for (const w of REGIONAL_WEEKS) {
        if (w > week) left += 1;
        else if (w === week) {
          // This week's regional is still to play unless it was played, or Saturday's qualifier ended it.
          const gone = mine.some(
            (r) => r.week === w && (r.tier === "regional" || (r.tier === "qualifier" && r.userPlacement === "swiss_exit")),
          );
          if (!gone) left += 1;
        }
      }
      break;
    }
    case "majorQualify":
    case "majorFinish": {
      // The announced field belongs to the Major of the latest split that has started.
      const fieldMajor = [...MAJOR_WEEKS].reverse().find((mw) => (SPLIT_START.get(mw) ?? 0) <= week);
      for (const mw of MAJOR_WEEKS) {
        const played = mine.find((r) => r.tier === "major" && r.week === mw);
        let state: "in" | "lost" | "open";
        if (played) state = "in";
        else if (!after && mw === fieldMajor && ctx.majorFieldRefs) state = ctx.majorFieldRefs.includes("user") ? "in" : "lost";
        else state = mw < week || after ? "lost" : "open";
        if (spec.kind === "majorQualify") {
          if (state === "in") done += 1;
          else if (state === "open") left += 1;
        } else if (played && PLACE[played.userPlacement!] <= place) done += 1;
        else if (!played && state !== "lost") left += 1;
      }
      break;
    }
    case "worldsQualify":
    case "worldsFinish": {
      const played = mine.find((r) => r.tier === "worlds");
      const inField = Boolean(played) || Boolean(ctx.worldsFieldRefs?.includes("user"));
      const lost = !inField && (Boolean(ctx.worldsFieldRefs) || after);
      if (spec.kind === "worldsQualify") {
        done = inField ? 1 : 0;
        left = inField || lost ? 0 : 1;
      } else {
        done = played && PLACE[played.userPlacement!] <= place ? 1 : 0;
        left = played || lost || after ? 0 : 1;
        // v2.0 (C1): a Worlds that is not played (an older save's goal in Season X) — making the field is the goal.
        if (worldsCancelledIn(ctx.seasonIndex)) {
          done = inField ? 1 : 0;
          left = inField || lost ? 0 : 1;
        }
      }
      break;
    }
  }
  const hit = done >= target;
  return { done: Math.min(done, target), target, hit, left, out: !hit && done + left < target };
}

// ---------------------------------------------------------------------------
// The view HQ and the season screen read (plan, rc.35's split model, or a legacy key)
// ---------------------------------------------------------------------------

export type SeasonGoalLabel =
  | { scope: "season"; kind: SeasonGoalKind; count: number; place: number; club?: boolean | "matchday" }
  | { scope: "split"; kind: SponsorGoal["kind"]; count: number; place: number }
  | { scope: "legacy"; key: string };

export interface SeasonGoalRowView {
  role: "target" | "stretch";
  label: SeasonGoalLabel;
  progress: SeasonGoalProgress | null;
  deadline: SeasonGoalDeadline | null;
  /** Settled at the season review (null before; absent outcome on a legacy stretch). */
  met: boolean | null;
}

export interface SeasonGoalsView {
  target: SeasonGoalRowView;
  stretch: SeasonGoalRowView;
  repRisk: number;
  basis: SeasonGoalPlan["basis"] | null;
}

function contextOf(save: CareerSave): SeasonGoalContext {
  return {
    seasonIndex: save.clock.seasonIndex,
    today: { seasonIndex: save.clock.seasonIndex, day: save.clock.day },
    results: save.eventResults,
    majorFieldRefs: save.competition.majorFieldRefs,
    worldsFieldRefs: save.competition.worldsFieldRefs,
    over: save.phase === "seasonReview" || save.phase === "ended",
    club: clubGoalReadsOf(save),
  };
}

/** Club era: the club season's reads for the goals (null in a classic season). */
export function clubGoalReadsOf(save: CareerSave): ClubGoalReads | null {
  const club = save.competition.club;
  if (!club || club.seasonIndex !== save.clock.seasonIndex) return null;
  const region = save.identity.region;
  const league = club.tables[clubTableKey("league", region)];
  const chal = club.tables[clubTableKey("chal", region)];
  const inLeague = Boolean(league?.some((r) => r.ref === "user"));
  const table = inLeague ? league : chal?.some((r) => r.ref === "user") ? chal : null;
  const rank = table && tableComplete(table) ? sortTable(table).findIndex((r) => r.ref === "user") + 1 : null;
  const leagueOver = Object.values(club.tables).length > 0 && Object.values(club.tables).every(tableComplete);
  return {
    tableRank: rank,
    inLeague,
    seated: Boolean(table),
    inLondon: club.londonSlots ? club.londonSlots.includes("user") : null,
    londonPlacement: club.londonPlacements?.user ?? null,
    leagueOver,
    finaleRefs: club.finaleRefs,
    ...(club.pyramid ? { pyramid: clubPyramidReadsOf(save) } : {}),
  };
}

/** rc.3 (§2.5): the pyramid's reads of the user's season (the Cup, the Series, the Challenger). */
function clubPyramidReadsOf(save: CareerSave): ClubPyramidReads {
  const club = save.competition.club!;
  const region = save.identity.region;
  const P = CAREER_CLUB.pyramid;
  const cup = club.cup?.[region];
  let cupBest: number | null = null;
  let cupOut = false;
  if (cup && cup.entrants.length > 0) {
    cup.rounds.forEach((slots, i) => {
      if (!slots.includes("user")) return;
      const left = clubCupTeamsLeftOf(region, i + 1);
      cupBest = Math.min(cupBest ?? left, left);
      const winners = cup.winners[i];
      if (winners && !winners.includes("user")) cupOut = true;
      if (winners?.includes("user") && left === 2) cupBest = 1;
    });
    if (!cup.entrants.includes("user")) cupOut = true;
  }
  const series = club.series?.[region];
  const week = weekOfDay(save.clock.day);
  const seriesWins = Object.values(series?.winners ?? {}).filter((r) => r === "user").length;
  const partner = (club.partners[region] ?? []).includes("user");
  let stopsLeft = 0;
  P.series.stopWeeks.forEach((w, i) => {
    const played = Boolean(series?.winners[String(i + 1)]);
    const seated = (club.league[region] ?? []).includes("user") || (club.challenger[region] ?? []).includes("user");
    const open = !partner && (w < P.series.leagueBusy[0] || w > P.series.leagueBusy[1] || !seated);
    if (!played && w >= week && open) stopsLeft += 1;
  });
  const chal = club.tables[clubTableKey("chal", region)];
  const chalRank = chal && chal.some((r) => r.ref === "user") && tableComplete(chal) ? sortTable(chal).findIndex((r) => r.ref === "user") + 1 : null;
  const chalChampionRef = club.challengerChampions[region];
  return {
    cupIn: cup && cup.entrants.length > 0 ? cup.entrants.includes("user") : null,
    cupBest,
    cupOut,
    seriesWins,
    seriesStopsLeft: stopsLeft,
    seriesFinalsIn: series?.finalsRefs ? series.finalsRefs.includes("user") : null,
    seriesFinalsWon: series?.champion === "user",
    seriesFinalsOver: Boolean(series?.champion),
    chalRank,
    // Decided at the playoffs, or at the table's end for a side outside its top 4.
    chalChampion: chalChampionRef ? chalChampionRef === "user" : chalRank !== null && chalRank > CAREER_CLUB.challengerPlayoffTeams ? false : null,
  };
}

/** rc.35's split-scope goal, read as its best split so far (met if any split reached it). */
function splitProgressOf(
  goal: { kind: SponsorGoal["kind"]; count: number; place?: number },
  save: CareerSave,
): SeasonGoalProgress {
  const season = save.clock.seasonIndex;
  const over = save.phase === "seasonReview" || save.phase === "ended";
  let best: SeasonGoalProgress | null = null;
  let splitsLeft = 0;
  for (const split of [1, 2, 3] as const) {
    const slot = slotOf(season, split);
    const deadline = goalDeadlineOf({ slot, kind: goal.kind });
    const open = !over && save.clock.day <= deadline.day;
    if (open) splitsLeft += 1;
    const p = goalProgressOf(
      { ...goal, slot },
      { results: save.eventResults, inMajorField: open && Boolean(save.competition.majorFieldRefs?.includes("user")) },
    );
    const row: SeasonGoalProgress = { done: p.done, target: p.target, hit: p.hit, left: 0, out: false };
    if (!best) best = row;
    else if (!best.hit && (row.hit || row.done / row.target > best.done / best.target)) best = row;
  }
  const out = best!;
  return { ...out, left: out.hit ? 0 : splitsLeft, out: !out.hit && splitsLeft === 0 };
}

/** What the goals card shows: each goal's words, progress, deadline and outcome. */
export function seasonGoalsViewOf(save: CareerSave): SeasonGoalsView | null {
  const goals = save.seasonGoals;
  if (!goals) return null;
  const season = save.clock.seasonIndex;
  const plan = goals.plan && goals.plan.seasonIndex === season ? goals.plan : null;
  if (plan) {
    const ctx = contextOf(save);
    const row = (role: "target" | "stretch", spec: SeasonGoalSpec, met: boolean | null): SeasonGoalRowView => ({
      role,
      label: { scope: "season", kind: spec.kind, count: spec.count, place: spec.place ?? 0, ...(spec.club ? { club: spec.club } : {}) },
      progress: seasonGoalProgressOf(spec, ctx),
      deadline: seasonGoalDeadlineOf(
        spec.kind,
        season,
        spec.club && ctx.club ? { region: save.identity.region, pyramid: Boolean(ctx.club.pyramid) } : null,
        spec.place,
      ),
      met,
    });
    return {
      target: row("target", plan.target, goals.targetMet),
      stretch: row("stretch", plan.stretch, goals.stretchMet ?? null),
      repRisk: goals.repRisk,
      basis: plan.basis,
    };
  }
  if (goals.model) {
    const row = (role: "target" | "stretch", g: NonNullable<typeof goals.model>["target"], met: boolean | null): SeasonGoalRowView => ({
      role,
      label: { scope: "split", kind: g.kind, count: g.count, place: g.place ?? 0 },
      progress: splitProgressOf(g, save),
      deadline: (() => {
        const d = goalDeadlineOf({ slot: slotOf(season, 3), kind: g.kind });
        const event: SeasonGoalDeadlineEvent =
          g.kind === "majorQualify" ? "majorField" : g.kind === "majorFinish" ? "majorFinal" : "lastRegional";
        return { event, week: weekOfDay(d.day), on: d };
      })(),
      met,
    });
    return {
      target: row("target", goals.model.target, goals.targetMet),
      stretch: row("stretch", goals.model.stretch, goals.stretchMet ?? null),
      repRisk: goals.repRisk,
      basis: null,
    };
  }
  const legacy = (role: "target" | "stretch", key: string, met: boolean | null): SeasonGoalRowView => ({
    role,
    label: { scope: "legacy", key },
    progress: null,
    deadline: null,
    met,
  });
  return {
    target: legacy("target", goals.targetKey, goals.targetMet),
    stretch: legacy("stretch", goals.stretchKey, goals.stretchMet ?? null),
    repRisk: goals.repRisk,
    basis: null,
  };
}

/** Is a planned goal met, read at the season review (every event of the season played). */
export function seasonGoalMetAtReview(spec: SeasonGoalSpec, save: CareerSave): boolean {
  return seasonGoalProgressOf(spec, { ...contextOf(save), over: true }).hit;
}

/** Settled once by the season review; existing settled reviews are never repaid. */
export function seasonGoalReputationAfter(rep: number, targetMet: boolean, stretchMet: boolean): number {
  return Math.min(100, rep + (targetMet ? CAREER_SEASON_GOAL.reward.target : 0) + (stretchMet ? CAREER_SEASON_GOAL.reward.stretch : 0));
}
