import { describe, expect, it } from "vitest";
import { LEAGUE } from "@/config/balance";
import { isKnownDuelTeam } from "../duelMatch";
import { botTeam } from "./leagueBot";
import { encodeEntry, encodeInvite, encodeLeague, parseEntry, parseInvite, parseLeague, readLeagueHash } from "./leagueCode";
import {
  drawGroups,
  groupFixtures,
  groupMatchCount,
  makeLeagueSetup,
  matchdayCount,
  planLeague,
  roomIdOf,
  roundRobin,
  type LeagueEntrant,
  type LeagueSetup,
} from "./leagueRules";
import { leagueSteps, playLeague, revealedAt } from "./leagueSim";
import { leagueViewerGame } from "./leagueViewer";

const setupOf = (seed: number, opts: Parameters<typeof makeLeagueSetup>[0] = {}): LeagueSetup =>
  makeLeagueSetup({ name: "Sunday League", ...opts }, seed, roomIdOf(seed * 7 + 3));

function botsFor(setup: LeagueSetup, n: number): LeagueEntrant[] {
  return Array.from({ length: n }, (_, i) => ({ id: `bot-${i}`, name: `CPU ${i + 1}`, bot: true, team: botTeam(setup.rules, i) }));
}

describe("league plan", () => {
  it("fits the format to the number of teams", () => {
    const f = makeLeagueSetup({ format: { groups: 2, playoffTeams: 8 } }, 1, "0000001").format;
    expect(planLeague(f, 12)).toMatchObject({ groups: [6, 6], playoffTeams: 8 });
    expect(planLeague(f, 7)).toMatchObject({ groups: [4, 3], playoffTeams: 4 });
    expect(planLeague(f, 5)).toMatchObject({ groups: [5], playoffTeams: 4 });
    expect(planLeague(f, 3)).toMatchObject({ groups: [3], playoffTeams: 2 });
    expect(planLeague(f, 2)).toMatchObject({ groups: [], playoffTeams: 2 });
    const table = makeLeagueSetup({ format: { playoffTeams: 0 } }, 1, "0000001").format;
    expect(planLeague(table, 6)).toMatchObject({ groups: [6], playoffTeams: 0 });
  });

  it("plays every pair of a group once, nobody twice on a matchday", () => {
    for (const n of [3, 4, 5, 6, 7, 12]) {
      const seats = Array.from({ length: n }, (_, i) => i);
      const days = roundRobin(seats);
      const pairs = new Set<string>();
      for (const day of days) {
        const busy = new Set<number>();
        for (const [a, b] of day) {
          expect(busy.has(a) || busy.has(b)).toBe(false);
          busy.add(a);
          busy.add(b);
          pairs.add([a, b].sort((x, y) => x - y).join("-"));
        }
      }
      expect(pairs.size).toBe((n * (n - 1)) / 2);
      expect(days.length).toBe(n % 2 === 0 ? n - 1 : n);
    }
  });

  it("deals every seat into one group, and the draw follows the seed", () => {
    const g = drawGroups(42, 11, [6, 5]);
    expect(g.map((x) => x.length)).toEqual([6, 5]);
    expect(new Set(g.flat()).size).toBe(11);
    expect(drawGroups(42, 11, [6, 5])).toEqual(g);
    expect(drawGroups(43, 11, [6, 5])).not.toEqual(g);
  });

  it("schedules the group stage", () => {
    const plan = planLeague(setupOf(9, { format: { groups: 2 } }).format, 10);
    const { fixtures } = groupFixtures(9, plan);
    expect(fixtures.length).toBe(groupMatchCount(plan));
    expect(Math.max(...fixtures.map((f) => f.matchday)) + 1).toBe(matchdayCount(plan));
    expect(new Set(fixtures.map((f) => f.id)).size).toBe(fixtures.length);
  });
});

describe("league links", () => {
  it("an invite carries the room and every rule", () => {
    const s = setupOf(123456, { rerolls: 3, showOverall: false, region: "EU", format: { groups: 2, groupBestOf: 3, playoffTeams: 8, playoffBestOf: 5, finalBestOf: 7 }, maxTeams: 12, draftMinutes: 15, name: "Liga dos Amigos ção" });
    const parsed = parseInvite(encodeInvite(s));
    expect(parsed).toEqual({ ok: true, value: s });
  });

  it("a changed invite reads as tampered, another format as unsupported", () => {
    const code = encodeInvite(setupOf(5));
    expect(parseInvite(code.replace(".c17.", ".c13."))).toEqual({ ok: false, reason: "tampered" });
    expect(parseInvite(code.replace(/^L1/, "L9"))).toEqual({ ok: false, reason: "unsupported" });
    expect(parseInvite("")).toEqual({ ok: false, reason: "missing" });
    expect(parseInvite("hello")).toEqual({ ok: false, reason: "malformed" });
  });

  it("an entry and the whole league round-trip", () => {
    const s = setupOf(77);
    const [bot] = botsFor(s, 1);
    const entry = { room: s.room, id: "p1x9", name: "Miguel", team: bot.team! };
    expect(parseEntry(encodeEntry(entry), s.rules.mode)).toEqual({ ok: true, value: entry });
    const seats = botsFor(s, 5).map((e, i) => (i === 2 ? { ...e, bot: undefined, name: "Ana" } : e));
    const back = parseLeague(encodeLeague(s, seats));
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(back.value.setup).toEqual(s);
    expect(back.value.entrants.map((e) => [e.name, Boolean(e.bot)])).toEqual(seats.map((e) => [e.name, Boolean(e.bot)]));
    expect(back.value.entrants.map((e) => e.team)).toEqual(seats.map((e) => e.team));
  });

  it("twelve teams stay well under the code limit", () => {
    const s = setupOf(31337, { maxTeams: 12 });
    const code = encodeLeague(s, botsFor(s, 12));
    expect(code.length).toBeLessThan(LEAGUE.maxCodeLength / 2);
  });

  it("a hash with two codes reads as the last one", () => {
    expect(readLeagueHash("#j=AAA")).toEqual({ key: "j", code: "AAA" });
    expect(readLeagueHash("#j=AAA#v=BBB")).toEqual({ key: "v", code: "BBB" });
    expect(readLeagueHash("#x=1&e=CCC")).toEqual({ key: "e", code: "CCC" });
    expect(readLeagueHash("")).toBeNull();
  });
});

describe("league matches", () => {
  it("bots draft whole, valid teams on the league's boards", () => {
    const s = setupOf(2024);
    for (let i = 0; i < 4; i++) expect(isKnownDuelTeam(botTeam(s.rules, i), "classic")).toBe(true);
    expect(botTeam(s.rules, 1)).toEqual(botTeam(s.rules, 1));
  });

  it("a league is always the full team (players, sub, coach and org)", () => {
    for (const seed of [1, 2024, 9001]) expect(setupOf(seed).rules.mode).toBe("classic");
    const team = botTeam(setupOf(2024).rules, 0);
    expect(team.sub).toBeTruthy();
    expect(team.coach).toBeTruthy();
    expect(team.orgLineup).toBeTruthy();
    expect(team.players).toHaveLength(3);
  });

  it("bots on the same boards draft different teams", () => {
    for (const seed of [2024, 77, 9001]) {
      const s = setupOf(seed);
      const teams = new Set(Array.from({ length: 8 }, (_, i) => JSON.stringify(botTeam(s.rules, i))));
      expect(teams.size).toBeGreaterThanOrEqual(6);
    }
  });

  it("is a function of the setup and the teams", () => {
    const s = setupOf(99, { format: { groups: 2, playoffTeams: 4 } });
    const seats = botsFor(s, 8);
    const one = playLeague(s, seats);
    const two = playLeague(s, seats.map((e) => ({ ...e })));
    const sig = (r: typeof one) => JSON.stringify([r.groupMatches.map((m) => [m.id, m.score]), r.playoffs.map((x) => x.map((m) => [m.a, m.b, m.score])), r.champion]);
    expect(sig(two)).toBe(sig(one));
    expect(one.groupMatches.length).toBe(12);
    expect(one.playoffs.map((r) => r.length)).toEqual([2, 1]);
    expect(one.champion).toBe(one.playoffs[1][0].winner);
  });

  it("plays each series to its length, tables add up", () => {
    const s = setupOf(4242, { format: { groupBestOf: 3, playoffTeams: 2, finalBestOf: 7 } });
    const r = playLeague(s, botsFor(s, 5));
    for (const m of r.groupMatches) expect(Math.max(...m.score)).toBe(2);
    expect(Math.max(...r.playoffs[0][0].score)).toBe(4);
    const t = r.tables[0];
    expect(t.reduce((n, row) => n + row.wins, 0)).toBe(10);
    expect(t.every((row) => row.played === 4)).toBe(true);
    // The finalists are the top two.
    expect([r.playoffs[0][0].a, r.playoffs[0][0].b]).toEqual([t[0].seat, t[1].seat]);
  });

  it("with no playoffs the table decides, with two teams the final is all", () => {
    const s = setupOf(8, { format: { playoffTeams: 0 } });
    const r = playLeague(s, botsFor(s, 4));
    expect(r.playoffs).toEqual([]);
    expect(r.champion).toBe(r.tables[0][0].seat);
    const two = playLeague(setupOf(8), botsFor(setupOf(8), 2));
    expect(two.groupMatches).toEqual([]);
    expect(two.playoffs.length).toBe(1);
  });

  it("steps reveal the league in order", () => {
    const s = setupOf(10, { format: { groups: 2, playoffTeams: 8 } });
    const r = playLeague(s, botsFor(s, 12));
    const steps = leagueSteps(r);
    expect(steps.map((x) => x.kind)).toEqual(["reveal", ...Array(5).fill("matchday"), "playoff", "playoff", "playoff", "champion"]);
    expect(revealedAt(steps, 0)).toEqual({ matchdays: 0, playoffKnown: 0, playoffDecided: 0, champion: false });
    // The quarterfinals: their sides, not their results.
    expect(revealedAt(steps, 6)).toEqual({ matchdays: 5, playoffKnown: 1, playoffDecided: 0, champion: false });
    expect(revealedAt(steps, 7)).toEqual({ matchdays: 5, playoffKnown: 2, playoffDecided: 1, champion: false });
    expect(revealedAt(steps, steps.length - 1)).toEqual({ matchdays: 5, playoffKnown: 3, playoffDecided: 3, champion: true });
  });

  it("a viewer game scores the series' goals", () => {
    const s = setupOf(555);
    const r = playLeague(s, botsFor(s, 4));
    const final = r.playoffs[r.playoffs.length - 1][0];
    final.series.games.forEach((g, i) => {
      const v = leagueViewerGame(s, r.seats, final, i, null)!;
      const blueGoals = v.script.goals.filter((x) => x.team === 0).length;
      const orangeGoals = v.script.goals.filter((x) => x.team === 1).length;
      const [ga, gb] = g.final;
      expect(v.orange).toBe(final.b);
      expect([blueGoals, orangeGoals]).toEqual([ga, gb]);
    });
  });

  it("twelve teams in one group play in reasonable time", () => {
    const s = setupOf(1, { format: { groups: 1, playoffTeams: 8 } });
    const seats = botsFor(s, 12);
    const t0 = performance.now();
    const r = playLeague(s, seats);
    const ms = performance.now() - t0;
    expect(r.groupMatches.length).toBe(66);
    expect(ms).toBeLessThan(4000);
  });
});
