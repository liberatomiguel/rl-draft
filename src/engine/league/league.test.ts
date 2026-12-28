import { describe, expect, it } from "vitest";
import { LEAGUE } from "@/config/balance";
import { FIRST_CAR } from "@/config/playerGarage";
import { carCode, parseCar } from "@/lib/garage/code";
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
import {
  applyCtl,
  canStart,
  gameGoes,
  gameBaseAt,
  gameStartAt,
  gateToAnswer,
  hostReceive,
  moveCursor,
  newRoom,
  publicRoom,
  revealLeague,
  seriesLive,
  setSeatTeam,
  startDraft,
  STEP_VOTE,
  stepDueAt,
  stepSkippedAt,
  tickDraft,
  type CtlContext,
  type LeagueRoomState,
} from "./leagueRoom";
import { liveSettings, playEndsAt, playheadAt, type PlayTrack } from "./leaguePlayhead";
import { duelBoardLineup, duelPickStream } from "../duelDraft";
import { leagueSteps, playLeague, revealedAt, roundSeries } from "./leagueSim";
import { encodeTeam } from "../duelLink";
import { leagueViewerGame } from "./leagueViewer";
import { viewerSkill } from "../career/viewerScript";
import { playerMemberFromPick } from "../teams";
import { finalPlacings, leagueLeaders, leaguePlayerLines } from "./leagueStats";

const setupOf = (seed: number, opts: Parameters<typeof makeLeagueSetup>[0] = {}): LeagueSetup =>
  makeLeagueSetup({ name: "Sunday League", ...opts }, seed, roomIdOf(seed * 7 + 3));

function botsFor(setup: LeagueSetup, n: number): LeagueEntrant[] {
  return Array.from({ length: n }, (_, i) => ({ id: `bot-${i}`, name: `CPU ${i + 1}`, bot: true, team: botTeam(setup.rules, i) }));
}

describe("league plan", () => {
  it("fits the shape to the number of teams; the organizer picks only the lengths", () => {
    const L = { bestOf: 1, finalBestOf: 3 };
    expect(planLeague(2, L)).toMatchObject({ groups: [], playoffTeams: 2, finalBestOf: 3 });
    expect(planLeague(3, L)).toMatchObject({ groups: [3], playoffTeams: 2 });
    expect(planLeague(5, L)).toMatchObject({ groups: [5], playoffTeams: 2 });
    expect(planLeague(6, L)).toMatchObject({ groups: [3, 3], playoffTeams: 4, playoffBestOf: 1 });
    expect(planLeague(7, L)).toMatchObject({ groups: [4, 3], playoffTeams: 4 });
    expect(planLeague(12, L)).toMatchObject({ groups: [6, 6], playoffTeams: 4, groupBestOf: 1 });
    expect(planLeague(1, L)).toMatchObject({ groups: [], playoffTeams: 0 });
    expect(planLeague(8, { bestOf: 3, finalBestOf: 7 })).toMatchObject({ groupBestOf: 3, playoffBestOf: 3, finalBestOf: 7 });
    // The defaults (Miguel, 17/12): every match Bo1, the final Bo3, ten rerolls.
    expect(setupOf(1)).toMatchObject({ bestOf: 1, finalBestOf: 3, rules: { rerolls: LEAGUE.defaultRerolls } });
    expect(LEAGUE.defaultRerolls).toBe(5);
    expect(setupOf(1, { bestOf: 2, finalBestOf: 4 })).toMatchObject({ bestOf: 1, finalBestOf: 3 });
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
    const plan = planLeague(10, setupOf(1));
    const { fixtures } = groupFixtures(9, plan);
    expect(fixtures.length).toBe(groupMatchCount(plan));
    expect(Math.max(...fixtures.map((f) => f.matchday)) + 1).toBe(matchdayCount(plan));
    expect(new Set(fixtures.map((f) => f.id)).size).toBe(fixtures.length);
  });
});

describe("league links", () => {
  it("an invite carries the room and every rule", () => {
    const s = setupOf(123456, { mode: "quick", rerolls: 10, showOverall: false, region: "EU", name: "Liga dos Amigos ção", bestOf: 3, finalBestOf: 7 });
    const parsed = parseInvite(encodeInvite(s));
    expect(parsed).toEqual({ ok: true, value: s });
  });

  it("a changed invite reads as tampered, another format as unsupported", () => {
    // Ten rerolls (the `a`), whatever the default.
    const code = encodeInvite(setupOf(5, { rerolls: 10 }));
    expect(code).toContain(".c113a.");
    expect(parseInvite(code.replace(".c113a.", ".c1139."))).toEqual({ ok: false, reason: "tampered" });
    expect(parseInvite(code.replace(/^L4/, "L2"))).toEqual({ ok: false, reason: "unsupported" });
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
    // The league link replays drafted teams: it does not carry how the boards were drawn (`matched`).
    expect(back.value.setup).toEqual({ ...s, rules: { ...s.rules, matched: undefined } });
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
    expect(Math.max(...r.playoffs[0][0].score)).toBe(Math.ceil(s.finalBestOf / 2));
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
      // Each side plays its own way, the same in every game, and each player with his own numbers.
      const first = leagueViewerGame(s, r.seats, final, 0, null)!.script;
      v.script.teams.forEach((t, k) => {
        expect(t.game).toBeDefined();
        expect(t.plays).toBeDefined();
        expect(t).toEqual(first.teams[k]);
        const cards = r.seats[k === 0 ? v.blue : v.orange].team!.players;
        const own = cards.map((c) => playerMemberFromPick(c.id, c.sp));
        for (const p of t.players) expect(p.skill).toBeCloseTo(viewerSkill(Math.round(own.find((o) => o.name === p.name)!.overall)));
      });
      expect(new Set(v.script.teams.flatMap((t) => t.players.map((p) => JSON.stringify(p.attrs)))).size).toBeGreaterThan(2);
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
  /** Straight to the reveal (the seats' teams already in). */
  const live = (room: LeagueRoomState, now: number) => revealLeague({ ...room, phase: "draft" }, now);

  it("fills as friends arrive; the organizer starts once every friend is ready", () => {
    let room = newRoom(invite, "phost01", "Miguel");
    expect(room.phase).toBe("lobby");
    expect(canStart(room)).toBe(false);
    room = hostReceive(room, { t: "join", from: "pfriend1", name: "Ana" }, s.rules.mode);
    expect(room.seats.length).toBe(2);
    // A friend not ready yet holds the start.
    expect(canStart(room)).toBe(false);
    expect(startDraft(room, 0)).toBe(room);
    room = hostReceive(room, { t: "set", from: "pfriend1", ok: true }, s.rules.mode);
    expect(canStart(room)).toBe(true);
    // A bot needs no switch; the organizer neither.
    room = setSeatTeam(room, "bot-1", "CPU 1", team(5), true);
    expect(canStart(room)).toBe(true);
    // A friend can take it back.
    expect(canStart(hostReceive(room, { t: "set", from: "pfriend1", ok: false }, s.rules.mode))).toBe(false);
    room = startDraft(room, 1000);
    expect(room.phase).toBe("draft");
    expect(room.draftEndsAt).toBe(1000 + LEAGUE.draftMs);
    // The draft is under way: nobody new takes a seat.
    expect(hostReceive(room, { t: "join", from: "pfriend2", name: "Bia" }, s.rules.mode).seats.length).toBe(3);
    // Before the reveal a friend sees only who is in.
    // Her car travels with the switch, is checked, and stays with the seat (#440).
    const car = carCode({ ...FIRST_CAR, car: "fennec", decal: "org:team-vitality" });
    expect(hostReceive(room, { t: "set", from: "pfriend1", ok: true, car: "<img>|x" }, s.rules.mode)).toBe(room);
    room = hostReceive(room, { t: "set", from: "pfriend1", ok: true, car }, s.rules.mode);
    expect(parseCar(room.seats.find((x) => x.id === "pfriend1")!.car)).toMatchObject({ car: "fennec", decal: "org:team-vitality" });
    room = hostReceive(room, { t: "entry", from: "pfriend1", name: "Ana", team: team(1) }, s.rules.mode);
    expect(publicRoom(room).seats.find((x) => x.id === "pfriend1")!.car).toBe(car);
    expect(publicRoom(room).seats.filter((x) => x.ready).length).toBe(2);
    expect(publicRoom(room).seats.some((x) => x.team)).toBe(false);
    // v2.3.7: a room on its own boards per seat sends the teams already in during the draft (not before it).
    expect(publicRoom(room, true).seats.find((x) => x.id === "pfriend1")?.team).toBe(team(1));
    expect(publicRoom({ ...room, phase: "lobby" }, true).seats.some((x) => x.team)).toBe(false);
    expect(tickDraft(room, 2000, () => null).phase).toBe("draft");
    // The last team in: the league is revealed at once.
    room = setSeatTeam(room, "phost01", "Miguel", team(0));
    room = tickDraft(room, 3000, () => null);
    expect(room.phase).toBe("live");
    expect(room.stepAt).toBe(3000);
    expect(room.seats.every((x) => x.team)).toBe(true);
  });

  it("the clock runs out: a seat without a team gets one, then the reveal", () => {
    let room = hostReceive(newRoom(invite, "phost01", "Miguel"), { t: "join", from: "pfriend1", name: "Ana" }, s.rules.mode);
    room = hostReceive(room, { t: "set", from: "pfriend1", ok: true }, s.rules.mode);
    room = startDraft(room, 0);
    room = setSeatTeam(room, "phost01", "Miguel", team(0));
    const end = LEAGUE.draftMs + LEAGUE.draftGraceMs;
    expect(tickDraft(room, end - 1, () => team(9)).phase).toBe("draft");
    const live = tickDraft(room, end, (seat) => (seat.id === "pfriend1" ? team(9) : null));
    expect(live.phase).toBe("live");
    expect(live.seats.find((x) => x.id === "pfriend1")?.team).toBe(team(9));
    // No team to give: the seat leaves; one team alone is no league.
    expect(tickDraft(room, end, () => null).phase).toBe("draft");
  });

  it("a round is a broadcast: it ends when its watched series' last game does", () => {
    const S = LEAGUE.show;
    let room = setSeatTeam(setSeatTeam(newRoom(invite, "phost01", "Miguel"), "phost01", "Miguel", team(0)), "pfriend1", "Ana", team(1));
    room = live(room, 0);
    const entrants = room.seats.map((x, i) => ({ id: x.id, name: x.name, team: botTeam(s.rules, i) }));
    const r = playLeague(s, entrants);
    const steps = leagueSteps(r);
    expect(stepDueAt(room, steps[0], [])).toBe(S.revealMs);
    room = moveCursor(room, 1, steps.length, 100);
    const [final] = roundSeries(r, steps[1]);
    const games = final.series.games.length;
    const watched = [{ id: final.id, games }];
    // Nothing loaded nor timed yet: every game waits its load cap and counts its play cap.
    expect(stepDueAt(room, steps[1], watched)).toBe(100 + S.introMs + games * (S.loadCapMs + S.gameCapMs) + (games - 1) * S.nextGameMs + S.doneGraceMs);
    // Nobody on screen: the results come at once.
    expect(stepDueAt(room, steps[1], [])).toBe(100 + S.introMs);
    const ctx: CtlContext = { now: 500, players: (id) => (id === final.id ? ["phost01", "pfriend1"] : null), online: ["phost01", "pfriend1"] };
    let at = 0;
    for (let g = 0; g < games; g++) {
      // Both screens have the game loaded: it starts goMs later (never before it could, never past the load cap).
      const loadCtx = { ...ctx, now: g === 0 ? 500 : at };
      // The organizer's own screen applies its control directly.
      room = applyCtl(room, "phost01", { step: 1, series: final.id, k: "loaded", g }, loadCtx);
      expect(gameGoes(seriesLive(room, final.id), g)).toBe(false);
      room = hostReceive(room, { t: "ctl", from: "pfriend1", step: 1, series: final.id, k: "loaded", g }, s.rules.mode, loadCtx);
      expect(gameGoes(seriesLive(room, final.id), g)).toBe(true);
      const start = gameStartAt(seriesLive(room, final.id), g, room.stepAt);
      const base = g === 0 ? 100 + S.introMs : at;
      expect(start).toBe(Math.min(Math.max(loadCtx.now + S.goMs, base), base + S.loadCapMs));
      at = start + 60_000;
      room = hostReceive(room, { t: "ctl", from: "pfriend1", step: 1, series: final.id, k: "end", g, at, n: 0 }, s.rules.mode, ctx);
      at += S.nextGameMs;
    }
    expect(stepDueAt(room, steps[1], watched)).toBe(at - S.nextGameMs + S.doneGraceMs);
    // A report that missed an event is not counted; another series or step is ignored.
    const stale = applyCtl(room, "pfriend1", { step: 1, series: final.id, k: "end", g: 0, at: 1, n: 5 }, ctx);
    expect(stale).toBe(room);
    expect(applyCtl(room, "pfriend1", { step: 2, series: final.id, k: "speed", v: 2 }, ctx)).toBe(room);
    expect(stepDueAt(room, steps[2], [])).toBeNull();
  });

  it("no countdown of the show runs over 3 s, and a load after the cap does not move a game's start (Miguel, 25/12)", () => {
    const S = LEAGUE.show;
    for (const ms of [S.revealMs, S.tableMs, S.introMs, S.nextGameMs, S.goMs, S.doneGraceMs, S.backToRoundMs]) expect(ms).toBeLessThanOrEqual(3000);
    // The series' screens never go back to the round just before its results.
    expect(S.doneGraceMs).toBeLessThan(S.backToRoundMs);
    // The game waits for a slow screen up to the cap; one that loads after that does not move its start.
    let room = setSeatTeam(setSeatTeam(newRoom(invite, "phost01", "Miguel"), "phost01", "Miguel", team(0)), "pfriend1", "Ana", team(1));
    room = moveCursor(live(room, 0), 1, 9, 100);
    const latest = 100 + S.introMs + S.loadCapMs;
    const ctx: CtlContext = { now: latest + 5000, players: () => ["phost01", "pfriend1"], online: ["phost01", "pfriend1"] };
    room = applyCtl(room, "phost01", { step: 1, series: "g1", k: "loaded", g: 0 }, { ...ctx, now: 500 });
    expect(gameStartAt(seriesLive(room, "g1"), 0, room.stepAt)).toBe(latest);
    room = applyCtl(room, "pfriend1", { step: 1, series: "g1", k: "loaded", g: 0 }, ctx);
    expect(gameStartAt(seriesLive(room, "g1"), 0, room.stepAt)).toBe(latest);
  });

  it("the series' friends set its speed and vote replays away; others cannot", () => {
    let room = setSeatTeam(setSeatTeam(newRoom(invite, "phost01", "Miguel"), "phost01", "Miguel", team(0)), "pfriend1", "Ana", team(1));
    room = setSeatTeam(room, "pfriend2", "Bia", team(2));
    room = moveCursor(live(room, 0), 1, 9, 100);
    const players = ["phost01", "pfriend1"];
    const ctx = (online: string[]): CtlContext => ({ now: 1000, players: (id) => (id === "g1" ? players : null), online });
    const both = ctx(["phost01", "pfriend1", "pfriend2"]);
    // A spectator cannot steer.
    expect(applyCtl(room, "pfriend2", { step: 1, series: "g1", k: "speed", v: 2 }, both)).toBe(room);
    // A speed waits for both friends too; a new pick replaces the friend's last one.
    room = applyCtl(room, "pfriend1", { step: 1, series: "g1", k: "speed", v: 4 }, both);
    room = applyCtl(room, "pfriend1", { step: 1, series: "g1", k: "speed", v: 2 }, both);
    expect(seriesLive(room, "g1").votes).toEqual({ "speed:2": ["pfriend1"] });
    expect(seriesLive(room, "g1").ev).toEqual([]);
    room = applyCtl(room, "phost01", { step: 1, series: "g1", k: "speed", v: 2 }, both);
    expect(seriesLive(room, "g1").ev).toEqual([{ at: 1000, k: "speed", v: 2 }]);
    expect(seriesLive(room, "g1").votes).toEqual({});
    expect(applyCtl(room, "pfriend1", { step: 1, series: "g1", k: "speed", v: 3 }, both)).toBe(room);
    // Picking the speed on air withdraws an open vote.
    room = applyCtl(room, "pfriend1", { step: 1, series: "g1", k: "speed", v: 1 }, both);
    expect(seriesLive(room, "g1").votes).toEqual({ "speed:1": ["pfriend1"] });
    room = applyCtl(room, "pfriend1", { step: 1, series: "g1", k: "speed", v: 2 }, both);
    expect(seriesLive(room, "g1").votes).toEqual({});
    // A replay skip waits for both friends (1/2, then 2/2).
    // v2.3.11 (#402): a replay no series could have adds nothing to the room.
    for (const [g, rep] of [[9, 0], [0, 61], [1e9, 1], [0, 1e9]]) {
      expect(applyCtl(room, "phost01", { step: 1, series: "g1", k: "skip", g, rep }, both)).toBe(room);
    }
    room = applyCtl(room, "phost01", { step: 1, series: "g1", k: "skip", g: 0, rep: 1 }, both);
    expect(seriesLive(room, "g1").votes).toEqual({ "0:1": ["phost01"] });
    room = applyCtl(room, "pfriend1", { step: 1, series: "g1", k: "skip", g: 0, rep: 1 }, both);
    expect(seriesLive(room, "g1").votes).toEqual({});
    expect(seriesLive(room, "g1").ev.at(-1)).toEqual({ at: 1000, k: "skip", g: 0, rep: 1 });
    // With the other friend away, one vote is enough.
    room = applyCtl(room, "phost01", { step: 1, series: "g1", k: "all", v: true }, ctx(["phost01"]));
    expect(seriesLive(room, "g1").ev.at(-1)).toEqual({ at: 1000, k: "all", v: true });
    // Replays back on, and highlights: votes too; asking for what is on air changes nothing.
    expect(applyCtl(room, "phost01", { step: 1, series: "g1", k: "all", v: true }, both)).toBe(room);
    room = applyCtl(room, "phost01", { step: 1, series: "g1", k: "all", v: false }, both);
    expect(seriesLive(room, "g1").votes).toEqual({ "all:0": ["phost01"] });
    room = applyCtl(room, "pfriend1", { step: 1, series: "g1", k: "all", v: false }, both);
    room = applyCtl(room, "pfriend1", { step: 1, series: "g1", k: "hl", v: true }, both);
    room = applyCtl(room, "phost01", { step: 1, series: "g1", k: "hl", v: true }, both);
    const on = liveSettings(seriesLive(room, "g1").ev, 1000, 1.5);
    expect(on).toEqual({ speed: 2, skipAll: false, hl: true });
    // A new step starts with fresh broadcasts.
    expect(moveCursor(room, 2, 9, 2000).live).toEqual({});
  });

  it("the teams and the results can be skipped by a majority vote (v2.3.5)", () => {
    const S = LEAGUE.show;
    let room = newRoom(invite, "phost01", "Miguel");
    room = setSeatTeam(room, "phost01", "Miguel", team(0));
    room = setSeatTeam(room, "pfriend1", "Ana", team(1));
    room = setSeatTeam(room, "pfriend2", "Bia", team(2));
    room = setSeatTeam(room, "bot1", "CPU", team(3), true);
    room = live(room, 0);
    const entrants = room.seats.map((x, i) => ({ id: x.id, name: x.name, team: botTeam(s.rules, i) }));
    const steps = leagueSteps(playLeague(s, entrants));
    const ctx: CtlContext = { now: 1500, players: () => null, online: ["phost01", "pfriend1", "pfriend2"] };
    const next = { k: "next" as const, step: 0, series: STEP_VOTE };
    expect(stepDueAt(room, steps[0], [])).toBe(S.revealMs);
    // Three friends here: two votes move it on; one vote waits; a bot, a repeat or another step counts nothing.
    let r1 = hostReceive(room, { t: "ctl", from: "pfriend1", ...next }, s.rules.mode, ctx);
    expect(stepSkippedAt(r1)).toBeNull();
    expect(hostReceive(r1, { t: "ctl", from: "pfriend1", ...next }, s.rules.mode, ctx)).toBe(r1);
    expect(applyCtl(r1, "bot1", next, ctx)).toBe(r1);
    expect(applyCtl(r1, "pfriend2", { ...next, step: 1 }, ctx)).toBe(r1);
    r1 = applyCtl(r1, "phost01", next, ctx);
    expect(stepSkippedAt(r1)).toBe(1500);
    expect(stepDueAt(r1, steps[0], [])).toBe(1500);
    // The next step starts without the vote.
    expect(stepSkippedAt(moveCursor(r1, 1, steps.length, 5000))).toBeNull();
    // Alone in the room: one vote.
    expect(stepSkippedAt(applyCtl(room, "phost01", next, { ...ctx, online: ["phost01"] }))).toBe(1500);
  });

  it("the gap before a series' next game can be skipped by its friends (v2.3.5)", () => {
    const S = LEAGUE.show;
    expect(S.nextGameMs).toBe(3000);
    let room = setSeatTeam(setSeatTeam(newRoom(invite, "phost01", "Miguel"), "phost01", "Miguel", team(0)), "pfriend1", "Ana", team(1));
    room = live(room, 0);
    const entrants = room.seats.map((x, i) => ({ id: x.id, name: x.name, team: botTeam(s.rules, i) }));
    const r = playLeague(s, entrants);
    const steps = leagueSteps(r);
    room = moveCursor(room, 1, steps.length, 100);
    const [final] = roundSeries(r, steps[1]);
    const ctx: CtlContext = { now: 500, players: (id) => (id === final.id ? ["phost01", "pfriend1"] : null), online: ["phost01", "pfriend1"] };
    const ctl = (from: string, c: Parameters<typeof applyCtl>[2], now: number) => applyCtl(room, from, c, { ...ctx, now });
    // Game 1 loaded on both screens, then it ends at 60 s.
    room = ctl("phost01", { step: 1, series: final.id, k: "loaded", g: 0 }, 500);
    room = ctl("pfriend1", { step: 1, series: final.id, k: "loaded", g: 0 }, 500);
    room = ctl("pfriend1", { step: 1, series: final.id, k: "end", g: 0, at: 60_000, n: 0 }, 1000);
    // Game 2 loaded early (the preload): its gate says end + 3 s.
    room = ctl("phost01", { step: 1, series: final.id, k: "loaded", g: 1 }, 61_000);
    room = ctl("pfriend1", { step: 1, series: final.id, k: "loaded", g: 1 }, 61_000);
    expect(gameStartAt(seriesLive(room, final.id), 1, room.stepAt)).toBe(63_000);
    const go = { step: 1, series: final.id, k: "go" as const, g: 1 };
    // Before the game ended, no skip; a spectator cannot vote.
    expect(ctl("phost01", go, 59_000)).toBe(room);
    expect(ctl("pwatch1", go, 61_500)).toBe(room);
    // Both friends vote: it starts skipGoMs later.
    room = ctl("phost01", go, 61_200);
    expect(gameStartAt(seriesLive(room, final.id), 1, room.stepAt)).toBe(63_000);
    room = ctl("pfriend1", go, 61_500);
    expect(gameStartAt(seriesLive(room, final.id), 1, room.stepAt)).toBe(61_500 + S.skipGoMs);
    // A skip before the game is loaded: its gate counts from the vote.
    let r2 = setSeatTeam(setSeatTeam(newRoom(invite, "phost01", "Miguel"), "phost01", "Miguel", team(0)), "pfriend1", "Ana", team(1));
    r2 = moveCursor(live(r2, 0), 1, steps.length, 100);
    r2 = applyCtl(r2, "pfriend1", { step: 1, series: final.id, k: "end", g: 0, at: 60_000, n: 0 }, ctx);
    r2 = applyCtl(r2, "phost01", go, { ...ctx, now: 61_000 });
    r2 = applyCtl(r2, "pfriend1", go, { ...ctx, now: 61_000 });
    expect(gameBaseAt(seriesLive(r2, final.id), 1, r2.stepAt)).toBe(61_000);
    // Then loaded on both screens: it starts skipGoMs after the last one.
    r2 = applyCtl(r2, "phost01", { step: 1, series: final.id, k: "loaded", g: 1 }, { ...ctx, now: 61_400 });
    r2 = applyCtl(r2, "pfriend1", { step: 1, series: final.id, k: "loaded", g: 1 }, { ...ctx, now: 61_500 });
    expect(gameStartAt(seriesLive(r2, final.id), 1, r2.stepAt)).toBe(61_500 + S.skipGoMs);
    // v2.3.7: the teams facing each other before game 1 can be skipped the same way.
    let r3 = setSeatTeam(setSeatTeam(newRoom(invite, "phost01", "Miguel"), "phost01", "Miguel", team(0)), "pfriend1", "Ana", team(1));
    r3 = moveCursor(live(r3, 0), 1, steps.length, 100);
    r3 = applyCtl(r3, "phost01", { step: 1, series: final.id, k: "loaded", g: 0 }, { ...ctx, now: 300 });
    r3 = applyCtl(r3, "pfriend1", { step: 1, series: final.id, k: "loaded", g: 0 }, { ...ctx, now: 400 });
    expect(gameStartAt(seriesLive(r3, final.id), 0, r3.stepAt)).toBe(100 + S.introMs);
    const go0 = { step: 1, series: final.id, k: "go" as const, g: 0 };
    r3 = applyCtl(r3, "phost01", go0, { ...ctx, now: 1000 });
    r3 = applyCtl(r3, "pfriend1", go0, { ...ctx, now: 1200 });
    expect(gameStartAt(seriesLive(r3, final.id), 0, r3.stepAt)).toBe(1200 + S.skipGoMs);
  });
});

describe("league broadcast playhead", () => {
  // 100 s of game, one goal replay [40, 50) that lasts 6 s on screen.
  const replays = [40, 50, 0, 0, 0, 6, 0, 0];
  const full: PlayTrack = { duration: 100, clips: null, replays };
  it("runs the game at the speed and the replay at its own pace", () => {
    // 40 s of game at 1.5x, the replay 6 s, 50 s more at 1.5x.
    expect(playEndsAt(full, [], 0, 0, 1.5)).toBeCloseTo(40_000 / 1.5 + 6_000 + 50_000 / 1.5, -2);
    // Past 1.5x the replay shortens with the speed.
    expect(playEndsAt(full, [], 0, 0, 3)).toBeCloseTo(30_000 + 3_000, -2);
    const mid = playheadAt(full, [], 0, 0, 30_000, 1.5);
    expect(mid.replay).toBe(0);
    expect(mid.done).toBe(false);
  });
  it("applies a speed change, a skipped replay and skip-all from their moment", () => {
    // Skip-all from the start: the replay's 10 s of game take no time.
    expect(playEndsAt(full, [{ at: 0, k: "all" }], 0, 0, 1.5)).toBeCloseTo(90_000 / 1.5, -2);
    // Replays off, then back on before the goal: the replay plays.
    const back = playEndsAt(full, [{ at: 0, k: "all", v: true }, { at: 1000, k: "all", v: false }], 0, 0, 1.5);
    expect(back).toBeCloseTo(playEndsAt(full, [], 0, 0, 1.5), -2);
    // The replay skipped 2 s into it.
    const skip = playEndsAt(full, [{ at: 40_000 / 1.5 + 2_000, k: "skip", g: 0, rep: 0 }], 0, 0, 1.5);
    expect(skip).toBeCloseTo(40_000 / 1.5 + 2_000 + 50_000 / 1.5, -2);
    // A skip for another game changes nothing.
    expect(playEndsAt(full, [{ at: 27_000, k: "skip", g: 1, rep: 0 }], 0, 0, 1.5)).toBeCloseTo(playEndsAt(full, [], 0, 0, 1.5), -1);
    // 2x from 10 s on.
    const fast = playEndsAt(full, [{ at: 10_000, k: "speed", v: 2 }], 0, 0, 1);
    expect(fast).toBeCloseTo(10_000 + 15_000 + 4_500 + 25_000, -2);
  });
  it("plays the whole game by default and jumps from clip to clip in highlights", () => {
    const hl: PlayTrack = { duration: 100, clips: [{ from: 0, to: 20 }, { from: 40, to: 60 }], replays };
    // The whole game: the clips are there, unused.
    expect(playEndsAt(hl, [], 0, 0, 1.5)).toBeCloseTo(playEndsAt(full, [], 0, 0, 1.5), -2);
    // Highlights from the start: 20 s at 2x, then the replay (4.5 s at 2x), then 10 s at 2x.
    expect(playEndsAt(hl, [], 0, 1000, 2, true)).toBeCloseTo(1000 + 10_000 + 4_500 + 5_000, -2);
    expect(playheadAt(hl, [], 0, 1000, 1000 + 10_500, 2, true).t).toBeGreaterThanOrEqual(40);
    // Highlights switched on at 25 s of game (between the clips): the play jumps to 40.
    const mid = playheadAt(hl, [{ at: 25_000, k: "hl", v: true }], 0, 0, 25_100, 1);
    expect(mid.t).toBeGreaterThanOrEqual(40);
    expect(mid.hl).toBe(true);
    // And back to the whole game: it goes on from there, not from the start.
    const off = playheadAt(hl, [{ at: 25_000, k: "hl", v: true }, { at: 30_000, k: "hl", v: false }], 0, 0, 30_100, 1);
    expect(off.hl).toBe(false);
    expect(off.t).toBeGreaterThan(40);
    // Highlights on past the last clip: the game is over.
    expect(playheadAt(hl, [{ at: 70_000, k: "hl", v: true }], 0, 0, 70_100, 1).done).toBe(true);
  });
});

describe("league boards in each friend's own order", () => {
  it("the same boards, met at other picks (an L3 room: shared boards)", () => {
    const m = setupOf(31337);
    const s = { ...m, rules: { ...m.rules, matched: false } };
    const plain = Array.from({ length: 6 }, (_, k) => duelBoardLineup(s.rules, k, 0));
    for (const seat of ["pa", "pb", "bot-3"]) {
      const own = { ...s.rules, order: seat };
      const streams = Array.from({ length: 6 }, (_, k) => duelPickStream(own, k));
      expect([...streams].sort()).toEqual([0, 1, 2, 3, 4, 5]);
      const mine = Array.from({ length: 6 }, (_, k) => duelBoardLineup(own, k, 0));
      expect([...mine].sort()).toEqual([...plain].sort());
    }
    expect(duelPickStream({ ...s.rules, order: "pa" }, 0)).toBe(duelPickStream({ ...s.rules, order: "pa" }, 0));
    const orders = new Set(["pa", "pb", "pc", "pd"].map((o) => Array.from({ length: 6 }, (_, k) => duelPickStream({ ...s.rules, order: o }, k)).join("")));
    expect(orders.size).toBeGreaterThan(1);
  });
});

describe("league leaders", () => {
  it("adds up the box scores per seat and player, and picks the leaders", () => {
    const s = setupOf(11);
    const r = playLeague(s, botsFor(s, 4));
    const all = [...r.groupMatches, ...r.playoffs.flat()];
    const lines = leaguePlayerLines(all);
    // Three starters per seat, every game counted.
    expect(lines).toHaveLength(12);
    const games = (seat: number) => all.filter((m) => m.a === seat || m.b === seat).reduce((n, m) => n + m.series.games.length, 0);
    for (const l of lines) expect(l.games).toBe(games(l.seat));
    const goals = all.reduce((n, m) => n + m.series.games.reduce((g, x) => g + x.final[0] + x.final[1], 0), 0);
    expect(lines.reduce((n, l) => n + l.goals, 0)).toBe(goals);
    const leaders = leagueLeaders(lines);
    expect(leaders.goals?.goals).toBe(Math.max(...lines.map((l) => l.goals)));
    expect(leaders.mvp).not.toBeNull();
    // The best player played enough games.
    const most = Math.max(...lines.map((l) => l.games));
    expect(leaders.mvp!.games).toBeGreaterThanOrEqual(Math.ceil(most * LEAGUE.stats.mvpMinGamesShare));
    // Nothing played: no leaders.
    expect(leagueLeaders(leaguePlayerLines([]))).toEqual({ goals: null, assists: null, saves: null, mvp: null });
  });

  it("places every team: champion, runner-up, the semifinal losers third, then the groups", () => {
    const s = setupOf(12);
    const r = playLeague(s, botsFor(s, 8));
    const places = finalPlacings(r);
    expect(places).toHaveLength(8);
    expect(new Set(places.map((p) => p.seat)).size).toBe(8);
    expect(places[0]).toEqual({ seat: r.champion, place: 1 });
    expect(places[1]).toEqual({ seat: r.runnerUp, place: 2 });
    expect(places.slice(2, 4).map((p) => p.place)).toEqual([3, 3]);
    expect(places.slice(4).map((p) => p.place)).toEqual([5, 6, 7, 8]);
    // Two teams: the final only.
    const two = playLeague(setupOf(8), botsFor(setupOf(8), 2));
    expect(finalPlacings(two).map((p) => p.place)).toEqual([1, 2]);
  });

  it("a screen away from its series answers only a gate it may open (v2.3.4)", () => {
    const live = { ev: [], votes: {}, ends: [] as (number | null)[] };
    expect(gateToAnswer(live, 3, 0)).toBe(0);
    // Game 1 is closed but game 0 has no end yet: answering now would count from the game cap.
    expect(gateToAnswer({ ...live, go: [1000] }, 3, 5000)).toBeNull();
    // Game 0 ended at 80 s: before that, nothing; after it, game 1.
    expect(gateToAnswer({ ...live, go: [1000], ends: [80_000] }, 3, 79_000)).toBeNull();
    expect(gateToAnswer({ ...live, go: [1000], ends: [80_000] }, 3, 81_000)).toBe(1);
    // Every gate open: nothing to answer.
    expect(gateToAnswer({ ...live, go: [1000, 90_000], ends: [80_000, 160_000] }, 2, 200_000)).toBeNull();
  });
});
