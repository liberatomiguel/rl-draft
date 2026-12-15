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
import { simulateDuelSeries } from "../duelMatch";
import type { LeagueEntrant, LeagueSetup } from "./leagueRules";
import type { LeagueSeries } from "./leagueSim";

export interface LeagueViewerGame {
  script: ViewerScript;
  /** Seats on the blue and orange sides. */
  blue: number;
  orange: number;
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
  const teamA = { ...core.t1, name: name(seat1) };
  const teamB = { ...core.t2, name: name(seat2) };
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
