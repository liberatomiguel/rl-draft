/**
 * v2.3.0-rc.6 (the match viewer, its waits): the viewer script of a game of the user's series, worked out
 * from the save, and of the NEXT game before it is played, so the viewer can simulate it while the plan is
 * read or the game before it is watched (`preloadViewerGame`). The series engine is pure in the save (the
 * same plan and calls play the same game) and `buildViewerScript` makes the same script from the same game,
 * so the stage's load finds the game ready. A call changed in between (a timeout, another style, a sub)
 * only means the preload is not the game asked for: the stage simulates that one as before.
 *
 * Presentation only: nothing here is written to the save.
 */
import { buildViewerScript, tagOf, type ViewerScript } from "@/engine/career/viewerScript";
import type { CareerSave } from "@/engine/career/types";
import type { SeriesPlan, SeriesResult, TournamentTeam } from "@/engine/types";
import { pendingUserSeriesOf, playUserSeriesNextFlow, setUserSeriesPlanFlow, userSeriesTeamsOf, userSeriesTimeoutFlow } from "@/store/careerFlow";

/** The series so far as a SeriesResult (the shape the timeline and the box score read). */
export function partialSeries(teamA: TournamentTeam, teamB: TournamentTeam, games: SeriesResult["games"], wins: [number, number]): SeriesResult {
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

/** The viewer script of game `idx` of the user's series as this save has it (null: not played yet). */
export function viewerScriptOfGame(save: CareerSave, idx: number): ViewerScript | null {
  const us = pendingUserSeriesOf(save);
  const teams = userSeriesTeamsOf(save);
  const md = us?.state.matchday;
  if (!us || !teams || !md || idx < 0 || idx >= us.state.games.length) return null;
  const { teamA, teamB } = teams;
  const state = us.state;
  const series = partialSeries(teamA, teamB, state.games, [state.winsA, state.winsB]);
  return buildViewerScript({
    series,
    game: series.games[idx],
    roundKey: us.roundKey,
    teamA,
    teamB,
    planA: md.planA,
    planB: md.planB,
    userSide: us.userSide,
    ...(us.userSide === "a" ? { tagA: save.identity.abbrev, tagB: tagOf(teamB.name) } : { tagA: tagOf(teamA.name), tagB: save.identity.abbrev }),
  }).script;
}

/**
 * The script of the series' next game as it will be played from this save: with `plan` set first (the plan
 * step's Play) or the timeout called first (a timeout queued for the break). Null when the series is over.
 */
export function nextViewerScript(save: CareerSave, opts: { plan?: SeriesPlan; timeout?: boolean } = {}): ViewerScript | null {
  const us = pendingUserSeriesOf(save);
  if (!us) return null;
  let s = save;
  if (opts.plan) s = setUserSeriesPlanFlow(s, opts.plan);
  if (opts.timeout) s = userSeriesTimeoutFlow(s);
  const next = playUserSeriesNextFlow(s);
  if (next === s) return null;
  return viewerScriptOfGame(next, us.state.games.length);
}
