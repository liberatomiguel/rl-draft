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
import { allReady, holdStart, hostReceive, markWatched, moveCursor, newRoom, publicRoom, setSeatTeam, startLeague, stepDueAt, tickStart } from "./leagueRoom";
import { leagueSteps, playLeague, revealedAt, roundSeries } from "./leagueSim";
import { encodeTeam } from "../duelLink";
import { leagueViewerGame } from "./leagueViewer";

const setupOf = (seed: number, opts: Parameters<typeof makeLeagueSetup>[0] = {}): LeagueSetup =>
  makeLeagueSetup({ name: "Sunday League", ...opts }, seed, roomIdOf(seed * 7 + 3));

function botsFor(setup: LeagueSetup, n: number): LeagueEntrant[] {
  return Array.from({ length: n }, (_, i) => ({ id: `bot-${i}`, name: `CPU ${i + 1}`, bot: true, team: botTeam(setup.rules, i) }));
}

describe("league plan", () => {
  it("fits the format to the number of teams, nothing to choose", () => {
    expect(planLeague(2)).toMatchObject({ groups: [], playoffTeams: 2, finalBestOf: 5 });
    expect(planLeague(3)).toMatchObject({ groups: [3], playoffTeams: 2 });
    expect(planLeague(5)).toMatchObject({ groups: [5], playoffTeams: 2 });
    expect(planLeague(6)).toMatchObject({ groups: [3, 3], playoffTeams: 4, playoffBestOf: 3 });
    expect(planLeague(7)).toMatchObject({ groups: [4, 3], playoffTeams: 4 });
    expect(planLeague(12)).toMatchObject({ groups: [6, 6], playoffTeams: 4, groupBestOf: 1 });
    expect(planLeague(1)).toMatchObject({ groups: [], playoffTeams: 0 });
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
    const plan = planLeague(10);
    const { fixtures } = groupFixtures(9, plan);
    expect(fixtures.length).toBe(groupMatchCount(plan));
    expect(Math.max(...fixtures.map((f) => f.matchday)) + 1).toBe(matchdayCount(plan));
    expect(new Set(fixtures.map((f) => f.id)).size).toBe(fixtures.length);
  });
});

describe("league links", () => {
  it("an invite carries the room and every rule", () => {
    const s = setupOf(123456, { mode: "quick", rerolls: 10, showOverall: false, region: "EU", name: "Liga dos Amigos ção" });
    const parsed = parseInvite(encodeInvite(s));
    expect(parsed).toEqual({ ok: true, value: s });
  });

  it("a changed invite reads as tampered, another format as unsupported", () => {
    const code = encodeInvite(setupOf(5));
    expect(parseInvite(code.replace(".c15.", ".c13."))).toEqual({ ok: false, reason: "tampered" });
    expect(parseInvite(code.replace(/^L2/, "L1"))).toEqual({ ok: false, reason: "unsupported" });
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
    const s = setupOf(31337);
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
    for (const mode of ["classic", "quick"] as const) {
      const s = setupOf(2024, { mode });
      for (let i = 0; i < 4; i++) expect(isKnownDuelTeam(botTeam(s.rules, i), mode)).toBe(true);
      expect(botTeam(s.rules, 1)).toEqual(botTeam(s.rules, 1));
    }
  });

  it("bots on the same boards draft different teams", () => {
    for (const seed of [2024, 77, 9001]) {
      const s = setupOf(seed);
      const teams = new Set(Array.from({ length: 8 }, (_, i) => JSON.stringify(botTeam(s.rules, i))));
      expect(teams.size).toBeGreaterThanOrEqual(6);
    }
  });

  it("is a function of the setup and the teams", () => {
    const s = setupOf(99);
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
    const s = setupOf(4242);
    const r = playLeague(s, botsFor(s, 5));
    for (const m of r.groupMatches) expect(Math.max(...m.score)).toBe(1);
    expect(Math.max(...r.playoffs[0][0].score)).toBe(3);
    const t = r.tables[0];
    expect(t.reduce((n, row) => n + row.wins, 0)).toBe(10);
    expect(t.every((row) => row.played === 4)).toBe(true);
    // The finalists are the top two.
    expect([r.playoffs[0][0].a, r.playoffs[0][0].b]).toEqual([t[0].seat, t[1].seat]);
  });

  it("two teams play the final only", () => {
    const two = playLeague(setupOf(8), botsFor(setupOf(8), 2));
    expect(two.groupMatches).toEqual([]);
    expect(two.playoffs.length).toBe(1);
    expect(leagueSteps(two).map((x) => x.kind)).toEqual(["reveal", "playoff", "champion"]);
  });

  it("each round is watched, then its results come out", () => {
    const s = setupOf(10);
    const r = playLeague(s, botsFor(s, 8));
    const steps = leagueSteps(r);
    expect(steps.map((x) => x.kind)).toEqual(["reveal", "matchday", "table", "matchday", "table", "matchday", "table", "playoff", "bracket", "playoff", "champion"]);
    expect(revealedAt(steps, 0)).toEqual({ matchdays: 0, playoffKnown: 0, playoffDecided: 0, champion: false });
    // A matchday playing: its results are not out until its table.
    expect(revealedAt(steps, 1).matchdays).toBe(0);
    expect(revealedAt(steps, 2).matchdays).toBe(1);
    // The semifinals: their sides, then their results.
    expect(revealedAt(steps, 7)).toEqual({ matchdays: 3, playoffKnown: 1, playoffDecided: 0, champion: false });
    expect(revealedAt(steps, 8)).toEqual({ matchdays: 3, playoffKnown: 1, playoffDecided: 1, champion: false });
    expect(revealedAt(steps, 9)).toEqual({ matchdays: 3, playoffKnown: 2, playoffDecided: 1, champion: false });
    expect(revealedAt(steps, 10)).toEqual({ matchdays: 3, playoffKnown: 2, playoffDecided: 2, champion: true });
    expect(roundSeries(r, steps[1]).length).toBe(4);
    expect(roundSeries(r, steps[9]).length).toBe(1);
    expect(roundSeries(r, steps[2])).toEqual([]);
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

  it("twelve teams play in reasonable time", () => {
    const s = setupOf(1);
    const seats = botsFor(s, 12);
    const t0 = performance.now();
    const r = playLeague(s, seats);
    const ms = performance.now() - t0;
    expect(r.groupMatches.length).toBe(30);
    expect(ms).toBeLessThan(4000);
  });
});

describe("league room", () => {
  const s = setupOf(606);
  const invite = encodeInvite(s);
  const team = (i: number) => encodeTeam(botTeam(s.rules, i));

  it("fills as friends arrive and starts on its own once everyone is ready", () => {
    let room = newRoom(invite, "phost01", "Miguel");
    expect(room.phase).toBe("draft");
    room = hostReceive(room, { t: "join", from: "pfriend1", name: "Ana" }, s.rules.mode);
    expect(room.seats.length).toBe(2);
    room = setSeatTeam(room, "phost01", "Miguel", team(0));
    room = tickStart(room, 1000);
    expect(room.startsAt).toBeNull();
    room = hostReceive(room, { t: "entry", from: "pfriend1", name: "Ana", team: team(1) }, s.rules.mode);
    expect(allReady(room)).toBe(true);
    // Before the reveal a friend sees only who is ready.
    expect(publicRoom(room).seats.every((x) => x.ready && !x.team)).toBe(true);
    room = tickStart(room, 2000);
    expect(room.startsAt).toBe(2000 + LEAGUE.startCountdownMs);
    // Someone new arrives: the countdown stops.
    const joined = tickStart(hostReceive(room, { t: "join", from: "pfriend2", name: "Bia" }, s.rules.mode), 3000);
    expect(joined.startsAt).toBeNull();
    // The countdown runs out: the league starts.
    room = tickStart(room, 2000 + LEAGUE.startCountdownMs);
    expect(room.phase).toBe("live");
    expect(room.seats.every((x) => x.team)).toBe(true);
  });

  it("the organizer can hold the start for more friends", () => {
    let room = setSeatTeam(setSeatTeam(newRoom(invite, "phost01", "Miguel"), "phost01", "Miguel", team(0)), "bot-1", "CPU 1", team(1), true);
    room = holdStart(room, true);
    room = tickStart(room, 5000);
    expect(room.startsAt).toBeNull();
    expect(room.phase).toBe("draft");
    expect(startLeague(room, 6000).phase).toBe("live");
  });

  it("a round waits for whoever watches, then moves on", () => {
    let room = setSeatTeam(setSeatTeam(newRoom(invite, "phost01", "Miguel"), "phost01", "Miguel", team(0)), "pfriend1", "Ana", team(1));
    room = startLeague(room, 0);
    const entrants = room.seats.map((x, i) => ({ id: x.id, name: x.name, team: botTeam(s.rules, i) }));
    const r = playLeague(s, entrants);
    const steps = leagueSteps(r);
    expect(stepDueAt(room, steps[0], [], [])).toBe(LEAGUE.show.revealMs);
    room = moveCursor(room, 1, steps.length, 100);
    const final = roundSeries(r, steps[1]);
    const both = ["phost01", "pfriend1"];
    expect(stepDueAt(room, steps[1], final, both)).toBe(100 + final[0].series.games.length * LEAGUE.show.gameCapMs);
    room = markWatched(room, "phost01", 1);
    room = hostReceive(room, { t: "watched", from: "pfriend1", step: 0 }, s.rules.mode);
    expect(room.watched).toEqual(["phost01"]);
    room = hostReceive(room, { t: "watched", from: "pfriend1", step: 1 }, s.rules.mode);
    expect(stepDueAt(room, steps[1], final, both)).toBe(100);
    expect(stepDueAt(room, steps[2], [], both)).toBeNull();
  });
});
