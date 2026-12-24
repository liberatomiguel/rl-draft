/**
 * v2.3 friends league: the match viewer's script of a league game. The series
 * is worked out again in the engine's canonical order (the duel's, ~1 ms) and
 * the game handed to `buildViewerScript`, the career's own, so a league game
 * looks like any other game in the viewer.
 *
 * Orange is the viewer's own side when they play in the match, otherwise side
 * B (the lower seed); blue is the other one.
 */

import { buildViewerScript, tagOf, type ViewerScript } from "../career/viewerScript";
import { buildGameTimeline } from "../career/matchTimeline";
import { teamStyleFor } from "../career/styles";
import { normalizeDuelTeam, simulateDuelSeries } from "../duelMatch";
import { playerMemberFromPick } from "../teams";
import type { TournamentTeam } from "../types";
import type { LeagueEntrant, LeagueSetup } from "./leagueRules";
import type { LeagueSeries } from "./leagueSim";
import { LEAGUE } from "@/config/balance";
import { gameBaseAt, gameStartAt, type SeriesLive } from "./leagueRoom";

/** Seconds of regulation (the viewer's `regulation`). */
const REGULATION_S = 300;

export interface LeagueViewerGame {
  script: ViewerScript;
  /** Seats on the blue and orange sides. */
  blue: number;
  orange: number;
}

/**
 * What the drafted cards say about a side, for the picture only (the series is already played): each player's own
 * numbers, and the way of playing the three lean to, the same in every game of the league.
 */
function drawnSide(side: TournamentTeam, entrant: LeagueEntrant, name: string): TournamentTeam {
  const players = normalizeDuelTeam(entrant.team!).players.map((c) => playerMemberFromPick(c.id, c.sp));
  return {
    ...side,
    name,
    style: teamStyleFor(players),
    starters: players.map((p) => ({
      ovr: Math.round(p.overall),
      off: Math.round(p.stats.offense),
      def: Math.round(p.stats.defense),
      mech: Math.round(p.stats.mechanics),
    })),
  };
}

export function leagueViewerGame(
  setup: LeagueSetup,
  seats: readonly LeagueEntrant[],
  match: Pick<LeagueSeries, "id" | "stage" | "bestOf" | "a" | "b">,
  gameIdx: number,
  viewerSeat: number | null,
): LeagueViewerGame | null {
  const ta = seats[match.a]?.team;
  const tb = seats[match.b]?.team;
  if (!ta || !tb) return null;
  const core = simulateDuelSeries(setup.rules, ta, tb, {
    bestOf: match.bestOf,
    stream: `league:${match.id}`,
    stage: match.stage === "group" ? "swiss" : "playoff",
  });
  const game = core.series.games[gameIdx];
  if (!game) return null;
  // Canonical side 1 is seat A unless the series was turned.
  const seat1 = core.turned ? match.b : match.a;
  const seat2 = core.turned ? match.a : match.b;
  const name = (seat: number) => seats[seat].name || `#${seat + 1}`;
  const teamA = drawnSide(core.t1, seats[seat1], name(seat1));
  const teamB = drawnSide(core.t2, seats[seat2], name(seat2));
  const orangeSeat = viewerSeat === match.a ? match.a : match.b;
  const { script } = buildViewerScript({
    series: core.series,
    game,
    roundKey: core.roundKey,
    teamA,
    teamB,
    userSide: orangeSeat === seat1 ? "a" : "b",
    tagA: tagOf(teamA.name),
    tagB: tagOf(teamB.name),
  });
  return { script, orange: orangeSeat, blue: orangeSeat === match.a ? match.b : match.a };
}

/** v2.3.7: one game's goals as the scoreboard follows them: seconds played (overtime after regulation) and the side. */
export interface LeagueGameGoals {
  /** Seconds of play the game lasts (regulation, plus the overtime's length). */
  length: number;
  /** In order; `side` 0 is seat A of the series, 1 seat B. */
  goals: { at: number; side: 0 | 1 }[];
}

/**
 * The goals of every game of a series, from the same timeline the match viewer plays (Miguel, 19/12: "see the
 * other game's score live, without the viewer"). The series is worked out again in canonical order (~1 ms).
 */
export function leagueSeriesGoals(
  setup: LeagueSetup,
  seats: readonly LeagueEntrant[],
  match: Pick<LeagueSeries, "id" | "stage" | "bestOf" | "a" | "b">,
): LeagueGameGoals[] {
  const ta = seats[match.a]?.team;
  const tb = seats[match.b]?.team;
  if (!ta || !tb) return [];
  const core = simulateDuelSeries(setup.rules, ta, tb, {
    bestOf: match.bestOf,
    stream: `league:${match.id}`,
    stage: match.stage === "group" ? "swiss" : "playoff",
  });
  // Canonical side "a" is seat A unless the series was turned.
  const sideOf = (s: "a" | "b"): 0 | 1 => ((s === "a") !== core.turned ? 0 : 1);
  return core.series.games.map((game) => {
    const tl = buildGameTimeline(core.series, game, core.roundKey);
    const goals = tl.beats
      .filter((b) => b.kind === "goal")
      .map((b) => ({ at: b.period === "overtime" ? REGULATION_S + b.clock : REGULATION_S - b.clock, side: sideOf(b.side) }));
    return { length: REGULATION_S + (tl.overtimeSeconds ?? 0), goals };
  });
}

/** Where a game on air stands for a screen that does not show it: its score at a share of its play. */
export function goalsAt(game: LeagueGameGoals, share: number): [number, number] {
  const t = Math.max(0, Math.min(1, share)) * game.length;
  const score: [number, number] = [0, 0];
  for (const g of game.goals) if (g.at <= t) score[g.side] += 1;
  return score;
}

/** A series on air as scores: the games won so far (seat A first) and the game on now, if its moment is known. */
export interface LiveSeriesScore {
  wins: [number, number];
  /** The game on air (0-based). */
  game: number;
  /** Its goals so far (seat A first); null between games, or while no screen has timed it. */
  goals: [number, number] | null;
  /** The first game has started; every game has ended. */
  started: boolean;
  over: boolean;
}

/** How long a game nobody times plays (room ms): its play at the default speed and a replay per goal. */
export function guessedGameMs(game: LeagueGameGoals): number {
  const S = LEAGUE.show;
  return (game.length / S.defaultSpeed) * 1000 + game.goals.length * S.replayGuessMs;
}

/**
 * The score of a series on the room's clock. A game a screen has timed (`live.ends`) runs from its start to that
 * end; with `guess`, a series no screen shows (bots against bots) runs on `guessedGameMs` from the round's start.
 */
export function liveSeriesScore(games: readonly LeagueGameGoals[], live: SeriesLive, stepAt: number, now: number, guess = false): LiveSeriesScore {
  const wins: [number, number] = [0, 0];
  const final = (g: LeagueGameGoals) => goalsAt(g, 1);
  let prevEnd: number | null = null;
  for (let game = 0; game < games.length; game++) {
    const timed = live.ends[game] !== null && live.ends[game] !== undefined;
    const guessing = !timed && guess && live.go?.[game] == null;
    const start: number = guessing ? (prevEnd === null ? gameBaseAt(live, 0, stepAt) : prevEnd + LEAGUE.show.nextGameMs) : gameStartAt(live, game, stepAt);
    if (now < start) return { wins, game, goals: null, started: game > 0, over: false };
    const end: number | null = timed ? (live.ends[game] as number) : guessing ? start + guessedGameMs(games[game]) : null;
    if (end === null) return { wins, game, goals: null, started: true, over: false };
    prevEnd = end;
    if (now < end) return { wins, game, goals: goalsAt(games[game], (now - start) / Math.max(1, end - start)), started: true, over: false };
    const [a, b] = final(games[game]);
    if (a !== b) wins[a > b ? 0 : 1] += 1;
  }
  const last = games.length - 1;
  return { wins, game: Math.max(0, last), goals: last >= 0 ? final(games[last]) : null, started: true, over: true };
}
