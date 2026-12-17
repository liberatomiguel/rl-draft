/**
 * v2.3 friends league: the matches. The whole league is a function of the
 * setup and the locked teams in seat order, and nothing else: every browser that
 * holds them works out the same groups, tables, bracket and champion.
 *
 * Every series is the duel's (`playDuel`), on its own seed stream (the match
 * id), with the length the format gives its stage. Group games read as "swiss"
 * series, playoff games as "playoff" ones (experience counts), as in a run.
 *
 * Tables: wins, then game difference, then goal difference, then goals scored,
 * then a lot drawn from the seed. No head-to-head: it is not transitive with
 * three teams level, and every browser must sort the same way.
 */

import { deriveSeed } from "../career/seeds";
import { playDuel, type DuelSeries } from "../duelMatch";
import {
  groupFixtures,
  matchdayCount,
  planLeague,
  playoffSeeding,
  type LeagueEntrant,
  type LeaguePlan,
  type LeagueSetup,
} from "./leagueRules";

export interface LeagueSeries {
  id: string;
  stage: "group" | "playoff";
  /** Group stage: the group and matchday. */
  group?: number;
  matchday?: number;
  /** Playoffs: the round (0 = the first played) and the slot in it. */
  round?: number;
  slot?: number;
  bestOf: number;
  /** Seats (indices into `LeagueResult.seats`), A first. */
  a: number;
  b: number;
  score: [number, number];
  winner: number;
  series: DuelSeries;
}

export interface StandingRow {
  seat: number;
  played: number;
  wins: number;
  losses: number;
  gamesFor: number;
  gamesAgainst: number;
  goalsFor: number;
  goalsAgainst: number;
}

export type PlayoffRoundName = "quarterfinal" | "semifinal" | "final";

export interface LeagueResult {
  plan: LeaguePlan;
  /** The locked seats, in seat order. */
  seats: LeagueEntrant[];
  /** Seats per group, in the order drawn. */
  groups: number[][];
  groupMatches: LeagueSeries[];
  /** Final tables, one per group. */
  tables: StandingRow[][];
  /** Playoff rounds, first to final. */
  playoffs: LeagueSeries[][];
  champion: number | null;
  runnerUp: number | null;
}

const emptyRow = (seat: number): StandingRow => ({ seat, played: 0, wins: 0, losses: 0, gamesFor: 0, gamesAgainst: 0, goalsFor: 0, goalsAgainst: 0 });

function goalsOf(s: DuelSeries): [number, number] {
  let a = 0;
  let b = 0;
  for (const g of s.games) {
    a += g.final[0];
    b += g.final[1];
  }
  return [a, b];
}

/** The table of a group from its played matches (all of them, or the first matchdays). */
export function tableOf(seed: number, seats: readonly number[], matches: readonly LeagueSeries[]): StandingRow[] {
  const rows = new Map(seats.map((s) => [s, emptyRow(s)]));
  for (const m of matches) {
    const ra = rows.get(m.a);
    const rb = rows.get(m.b);
    if (!ra || !rb) continue;
    const [ga, gb] = goalsOf(m.series);
    ra.played += 1;
    rb.played += 1;
    ra.gamesFor += m.score[0];
    ra.gamesAgainst += m.score[1];
    rb.gamesFor += m.score[1];
    rb.gamesAgainst += m.score[0];
    ra.goalsFor += ga;
    ra.goalsAgainst += gb;
    rb.goalsFor += gb;
    rb.goalsAgainst += ga;
    if (m.winner === m.a) {
      ra.wins += 1;
      rb.losses += 1;
    } else {
      rb.wins += 1;
      ra.losses += 1;
    }
  }
  const lot = (s: number) => deriveSeed(seed >>> 0, `league:lot:${s}`);
  return [...rows.values()].sort(
    (x, y) =>
      y.wins - x.wins ||
      y.gamesFor - y.gamesAgainst - (x.gamesFor - x.gamesAgainst) ||
      y.goalsFor - y.goalsAgainst - (x.goalsFor - x.goalsAgainst) ||
      y.goalsFor - x.goalsFor ||
      lot(x.seat) - lot(y.seat),
  );
}

function play(setup: LeagueSetup, seats: readonly LeagueEntrant[], m: Omit<LeagueSeries, "score" | "winner" | "series">): LeagueSeries {
  const series = playDuel(setup.rules, seats[m.a].team!, seats[m.b].team!, {
    bestOf: m.bestOf,
    stream: `league:${m.id}`,
    stage: m.stage === "group" ? "swiss" : "playoff",
  });
  return { ...m, score: series.score, winner: series.winner === "a" ? m.a : m.b, series };
}

/** The name of a playoff round by the teams still in it. */
export function playoffRoundName(teamsLeft: number): PlayoffRoundName {
  return teamsLeft >= 8 ? "quarterfinal" : teamsLeft >= 4 ? "semifinal" : "final";
}

/**
 * Plays the league. `entrants` are the seats in order; only the locked ones
 * (with a team) play. Throws on a team the dataset does not know.
 */
export function playLeague(setup: LeagueSetup, entrants: readonly LeagueEntrant[]): LeagueResult {
  const seats = entrants.filter((e) => e.team);
  const plan = planLeague(seats.length, setup);
  const seed = setup.rules.seed;
  const { groups, fixtures } = groupFixtures(seed, plan);

  const groupMatches = fixtures.map((f) =>
    play(setup, seats, { id: f.id, stage: "group", group: f.group, matchday: f.matchday, bestOf: plan.groupBestOf, a: f.a, b: f.b }),
  );
  const tables = groups.map((g, gi) => tableOf(seed, g, groupMatches.filter((m) => m.group === gi)));

  const playoffs: LeagueSeries[][] = [];
  let champion: number | null = null;
  let runnerUp: number | null = null;

  if (plan.playoffTeams >= 2) {
    // First round from the tables (or, with no group stage, the two seats).
    let pairs: [number, number][] = plan.groups.length
      ? playoffSeeding(plan).map(([[ga, pa], [gb, pb]]) => [tables[ga][pa].seat, tables[gb][pb].seat])
      : [[0, 1]];
    let round = 0;
    while (pairs.length) {
      const teamsLeft = pairs.length * 2;
      const final = teamsLeft === 2;
      const bestOf = final ? plan.finalBestOf : plan.playoffBestOf;
      const matches = pairs.map(([a, b], slot) => play(setup, seats, { id: `p${round}.${slot}`, stage: "playoff", round, slot, bestOf, a, b }));
      playoffs.push(matches);
      if (final) {
        champion = matches[0].winner;
        runnerUp = matches[0].winner === matches[0].a ? matches[0].b : matches[0].a;
        break;
      }
      const next: [number, number][] = [];
      for (let i = 0; i < matches.length; i += 2) next.push([matches[i].winner, matches[i + 1].winner]);
      pairs = next;
      round += 1;
    }
  } else if (tables.length) {
    champion = tables[0][0]?.seat ?? null;
    runnerUp = tables[0][1]?.seat ?? null;
  }

  return { plan, seats, groups, groupMatches, tables, playoffs, champion, runnerUp };
}

// ---------------------------------------------------------------------------
// The show, step by step (the watch party)
// ---------------------------------------------------------------------------

/**
 * The steps the room goes through (v2.3 rc, Miguel 15/12: it runs itself).
 * A round is two steps: everyone watches their own series (`matchday`,
 * `playoff`), then its results (`table`, `bracket`). The final's results
 * are the champion.
 */
export type LeagueStep =
  | { kind: "reveal" }
  | { kind: "matchday"; index: number }
  | { kind: "table"; index: number }
  | { kind: "playoff"; round: number; name: PlayoffRoundName }
  | { kind: "bracket"; round: number; name: PlayoffRoundName }
  | { kind: "champion" };

export function leagueSteps(result: Pick<LeagueResult, "plan" | "playoffs">): LeagueStep[] {
  const steps: LeagueStep[] = [{ kind: "reveal" }];
  for (let d = 0; d < matchdayCount(result.plan); d++) steps.push({ kind: "matchday", index: d }, { kind: "table", index: d });
  result.playoffs.forEach((r, i) => {
    const name = playoffRoundName(r.length * 2);
    steps.push({ kind: "playoff", round: i, name });
    if (i < result.playoffs.length - 1) steps.push({ kind: "bracket", round: i, name });
  });
  steps.push({ kind: "champion" });
  return steps;
}

/** A step where everyone watches their own series. */
export const isRoundStep = (st: LeagueStep | undefined): st is Extract<LeagueStep, { kind: "matchday" | "playoff" }> =>
  st?.kind === "matchday" || st?.kind === "playoff";

/** The series played in a round step (none on the other steps). */
export function roundSeries(result: Pick<LeagueResult, "groupMatches" | "playoffs">, st: LeagueStep | undefined): LeagueSeries[] {
  if (st?.kind === "matchday") return result.groupMatches.filter((m) => m.matchday === st.index);
  if (st?.kind === "playoff") return result.playoffs[st.round] ?? [];
  return [];
}

/**
 * What a step shows. A matchday's results come out at its table, a playoff
 * round's at its bracket (the final's at the champion): while the round plays,
 * only the series a screen has watched shows its score.
 */
export interface Revealed {
  /** Matchdays whose results are out. */
  matchdays: number;
  /** Playoff rounds whose sides are shown. */
  playoffKnown: number;
  /** Playoff rounds whose results are out. */
  playoffDecided: number;
  champion: boolean;
}

export function revealedAt(steps: readonly LeagueStep[], cursor: number): Revealed {
  const out: Revealed = { matchdays: 0, playoffKnown: 0, playoffDecided: 0, champion: false };
  for (const st of steps.slice(0, Math.max(0, cursor) + 1)) {
    if (st.kind === "table") out.matchdays = st.index + 1;
    if (st.kind === "playoff") out.playoffKnown = st.round + 1;
    if (st.kind === "bracket") out.playoffDecided = st.round + 1;
    if (st.kind === "champion") {
      out.champion = true;
      out.playoffDecided = out.playoffKnown;
    }
  }
  return out;
}
