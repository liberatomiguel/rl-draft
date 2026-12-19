import { describe, expect, it } from "vitest";
import { botTeam } from "./leagueBot";
import { makeLeagueSetup, roomIdOf, type LeagueEntrant, type LeagueSetup } from "./leagueRules";
import { playLeague } from "./leagueSim";
import { goalsAt, leagueSeriesGoals, liveSeriesScore } from "./leagueViewer";
import type { SeriesLive } from "./leagueRoom";

const setupOf = (seed: number, opts: Parameters<typeof makeLeagueSetup>[0] = {}): LeagueSetup =>
  makeLeagueSetup({ name: "Sunday League", ...opts }, seed, roomIdOf(seed * 7 + 3));
const botsFor = (setup: LeagueSetup, n: number): LeagueEntrant[] =>
  Array.from({ length: n }, (_, i) => ({ id: `bot-${i}`, name: `CPU ${i + 1}`, bot: true, team: botTeam(setup.rules, i) }));

const liveOf = (ends: (number | null)[], go: (number | null)[]): SeriesLive => ({ ev: [], votes: {}, ends, go });

describe("league live scores (v2.3.7)", () => {
  it("the goals timeline ends on every game's score, seat A first", () => {
    const s = setupOf(41, { bestOf: 3, finalBestOf: 5 });
    const r = playLeague(s, botsFor(s, 6));
    for (const m of [...r.groupMatches, ...r.playoffs.flat()]) {
      const games = leagueSeriesGoals(s, r.seats, m);
      expect(games.length).toBe(m.series.games.length);
      games.forEach((g, i) => {
        expect(goalsAt(g, 1)).toEqual(m.series.games[i].final);
        expect(g.goals.every((x, j) => j === 0 || x.at >= g.goals[j - 1].at)).toBe(true);
        expect(g.goals.every((x) => x.at <= g.length)).toBe(true);
      });
    }
  });

  it("follows the room's clock: nothing before kickoff, part way at half time, the series at the end", () => {
    const s = setupOf(7, { bestOf: 3, finalBestOf: 3 });
    const r = playLeague(s, botsFor(s, 2));
    const m = r.playoffs[0][0];
    const games = leagueSeriesGoals(s, r.seats, m);
    // Game g plays from 1000 + g * 10_000 to + 8_000.
    const go = games.map((_, g) => 1000 + g * 10_000);
    const ends = games.map((_, g) => 1000 + g * 10_000 + 8_000);
    const lv = liveOf(ends, go);
    expect(liveSeriesScore(games, lv, 0, 500)).toEqual({ wins: [0, 0], game: 0, goals: null, started: false, over: false });
    expect(liveSeriesScore(games, lv, 0, 1000).goals).toEqual(goalsAt(games[0], 0));
    expect(liveSeriesScore(games, lv, 0, 5000).goals).toEqual(goalsAt(games[0], 0.5));
    const done = liveSeriesScore(games, lv, 0, 1e9);
    expect(done.wins).toEqual(m.score);
    expect(done.over).toBe(true);
    // Unknown end (no screen timed the game): the goals stay unknown.
    expect(liveSeriesScore(games, liveOf([null, null, null], go), 0, 5000).goals).toBeNull();
  });
});

describe("league live scores for series nobody shows", () => {
  it("runs a bots' series on the guessed length from the round's start", async () => {
    const { guessedGameMs } = await import("./leagueViewer");
    const { LEAGUE } = await import("@/config/balance");
    const s = setupOf(9, { bestOf: 3, finalBestOf: 3 });
    const r = playLeague(s, botsFor(s, 2));
    const m = r.playoffs[0][0];
    const games = leagueSeriesGoals(s, r.seats, m);
    const lv = liveOf(games.map(() => null), games.map(() => null));
    const start = LEAGUE.show.introMs;
    expect(liveSeriesScore(games, lv, 0, start - 1, true).goals).toBeNull();
    expect(liveSeriesScore(games, lv, 0, start + guessedGameMs(games[0]) / 2, true).goals).toEqual(goalsAt(games[0], 0.5));
    expect(liveSeriesScore(games, lv, 0, 1e9, true).wins).toEqual(m.score);
    // Without the guess the same series has no score.
    expect(liveSeriesScore(games, lv, 0, start + 1000).goals).toBeNull();
  });
});
