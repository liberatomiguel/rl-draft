import { describe, expect, it } from "vitest";
import { getCopy } from "@/content/copy";
import { botTeam } from "@/engine/league/leagueBot";
import { makeLeagueSetup, roomIdOf, type LeagueEntrant, type LeagueSetup } from "@/engine/league/leagueRules";
import { playLeague } from "@/engine/league/leagueSim";
import { finalPlacings, seatRecord, seatRoad } from "@/engine/league/leagueStats";
import { buildLeagueShare } from "./leagueShare";

const setupOf = (seed: number): LeagueSetup => makeLeagueSetup({ name: "Sunday League" }, seed, roomIdOf(seed * 7 + 3));
const botsFor = (setup: LeagueSetup, n: number): LeagueEntrant[] =>
  Array.from({ length: n }, (_, i) => ({ id: `bot-${i}`, name: `CPU ${i + 1}`, bot: true, team: botTeam(setup.rules, i) }));

describe("a league's road and its share image", () => {
  const setup = setupOf(4242);
  const seats = botsFor(setup, 6);
  const result = playLeague(setup, seats);

  it("lists a team's series in the order played, with its record", () => {
    const champion = result.champion!;
    const road = seatRoad(result, champion);
    expect(road.length).toBeGreaterThan(0);
    expect(road.every((m) => m.a === champion || m.b === champion)).toBe(true);
    // Groups first, then the playoffs ending with the final.
    const firstPlayoff = road.findIndex((m) => m.stage === "playoff");
    expect(road.slice(firstPlayoff).every((m) => m.stage === "playoff")).toBe(true);
    expect(road[road.length - 1]).toBe(result.playoffs[result.playoffs.length - 1][0]);
    const rec = seatRecord(result, champion);
    expect(rec.wins + rec.losses).toBe(road.length);
    expect(rec.wins).toBeGreaterThan(rec.losses);
  });

  it("speaks for the screen's own seat, or for the champion", () => {
    const copy = getCopy();
    const champion = result.champion!;
    const champ = buildLeagueShare({ result, setup, seats, subject: champion, mine: true, copy, bannerUrl: null })!;
    expect(champ.image.champion).toBe(true);
    expect(champ.image.placementLabel).toBe(copy.SHARE_UI.championTitle);
    expect(champ.image.cards.length).toBe(6);
    expect(champ.text).toContain("Sunday League");

    const other = finalPlacings(result).find((p) => p.seat !== champion)!;
    const mine = buildLeagueShare({ result, setup, seats, subject: other.seat, mine: true, copy, bannerUrl: "x.webp" })!;
    expect(mine.image.champion).toBe(false);
    expect(mine.image.placementLabel).toBe(copy.LEAGUE_UI.sharePlace(other.place));
    expect(mine.image.bannerUrl).toBe("x.webp");

    const watch = buildLeagueShare({ result, setup, seats, subject: champion, mine: false, copy, bannerUrl: "x.webp" })!;
    expect(watch.image.bannerUrl).toBeNull();
    expect(watch.text).toContain(seats[champion].name);
  });
});
