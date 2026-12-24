import { describe, expect, it } from "vitest";
import { MECHS, PC_IDLE, PC_MATCH, PC_ORG, PC_RANKED, PC_TIME, PROGRAMS, QUEUES, QUEUE_SIZE, REGIONS_PC, STATS, TRAITS } from "@/config/playerCareer";
import { botSeason } from "./bot";
import { createEvent, runToMe } from "./bracket";
import { dateOfWeek } from "./calendar";
import { CHAPTERS, chapterGoals, checkPath } from "./chapters";
import { createSave, nameOk, type CreateInput } from "./create";
import { advance, dismissReport, endSeries, endSession, finishAuto, openSession, playBlock, seriesGame, sessionGame, setPlan, simSession, skipAhead, stopAt } from "./flow";
import { overallOf } from "./growth";
import { aims, nextMove } from "./guide";
import { heal } from "./heal";
import { catchUp, idleLeft, routineOpen } from "./idle";
import { buyGear, gearLevel, lentLevel } from "./life";
import { boxAt, ctxOf, planEdge, playGame, seriesOver, startSeries } from "./match";
import { acceptOffer, formTrio, indieOffer, trioOffers } from "./offers";
import { coachProgram, programLock, programOpen } from "./programs";
import { heldMmr, topPeak } from "./ranked";
import { startSeason } from "./season";
import { newSession, playOut } from "./session";
import { answerStory, storyOf, STORIES } from "./story";
import type { PlayerSave, Side } from "./types";
import { ME } from "./types";
import { orgStrength } from "./scene";
import { mySide } from "./team";

const HOUR = PC_IDLE.stepMs;
const make = (over: Partial<CreateInput> = {}): PlayerSave =>
  createSave({ seed: 42, now: 0, name: "Kaique", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null, ...over });
/** Past the first days: the basics known, nothing waiting. */
const ready = (over: Partial<CreateInput> = {}): PlayerSave => {
  const s = make(over);
  s.path.fresh = null;
  playBlock(s, { a: "train", p: "freeplay" }, 0.8);
  openSession(s, "ranked", { q: "3v3" });
  simSession(s);
  playBlock(s, { a: "rest" });
  s.done = null;
  return s;
};
const withTrio = (over: Partial<CreateInput> = {}): PlayerSave => {
  const s = ready(over);
  s.offers = trioOffers(s);
  acceptOffer(s, s.offers[1].id);
  checkPath(s);
  s.path.fresh = null;
  return s;
};
const clone = (s: PlayerSave): PlayerSave => structuredClone(s);
const sane = (s: PlayerSave) => {
  for (const k of STATS) {
    expect(s.me.attrs[k]).toBeGreaterThanOrEqual(30);
    expect(s.me.attrs[k]).toBeLessThanOrEqual(99);
  }
  for (const v of [s.me.energy, s.me.mood, s.me.rep, s.team?.chem ?? 0, ...Object.values(s.team?.prep ?? {})]) {
    expect(v).toBeGreaterThanOrEqual(0);
    expect(v).toBeLessThanOrEqual(100);
  }
  expect(s.me.money).toBeGreaterThanOrEqual(0);
  for (const o of Object.values(s.scene.orgs)) {
    expect(o.ids).toHaveLength(3);
    expect(new Set(o.ids).size).toBe(3);
    for (const id of o.ids) if (id !== ME) expect(s.scene.players[id]).toBeDefined();
  }
  // Nobody plays for two teams.
  const all = Object.values(s.scene.orgs).flatMap((o) => o.ids);
  expect(new Set(all).size).toBe(all.length);
  if (s.team && s.team.kind !== "org") for (const m of s.team.mates) expect(all).not.toContain(m.id);
  expect(JSON.parse(JSON.stringify(s))).toEqual(s);
};

describe("calendar", () => {
  it("starts every week of every season on a Monday", () => {
    for (let s = 0; s < 12; s++) for (const w of [1, 18, PC_TIME.weeks]) expect(dateOfWeek(s, w).getUTCDay()).toBe(1);
  });
});

describe("day one", () => {
  it("is thirteen, unknown, in RLCS X, Diamond in three queues, in a world of sixteen teams a region", () => {
    const s = make();
    expect(s.clock).toEqual({ s: 0, w: 1, step: 0 });
    expect(s.team).toBeNull();
    expect(overallOf(s.me.attrs)).toBeGreaterThan(48);
    expect(overallOf(s.me.attrs)).toBeLessThan(54);
    for (const q of QUEUES) expect(s.me.q[q].mmr).toBeGreaterThan(980);
    for (const r of REGIONS_PC) expect(Object.values(s.scene.orgs).filter((o) => o.r === r).length).toBeGreaterThanOrEqual(16);
    sane(s);
    expect(make()).toEqual(s);
    expect(nameOk(" a ")).toBe(false);
  });

  it("leads by the hand: chapter, training, ranked, and the routine only after both", () => {
    const s = make();
    expect(nextMove(s)).toEqual({ k: "chapter" });
    s.path.fresh = null;
    expect(nextMove(s)).toMatchObject({ k: "block", b: { a: "train", p: "freeplay" }, why: "firstTrain" });
    expect(routineOpen(s)).toBe(false);
    expect(catchUp(s, 50 * HOUR)).toBe(false);
    playBlock(s, { a: "train", p: "freeplay" }, 0.5);
    expect(s.done?.log.first).toBe(true);
    expect(nextMove(s)).toMatchObject({ k: "block", b: { a: "ranked" }, why: "firstRanked" });
    openSession(s, "ranked", { q: "3v3" });
    simSession(s);
    expect(routineOpen(s)).toBe(true);
    expect(aims(s).length).toBeGreaterThanOrEqual(2);
  });

  it("the partner calls at Champion, waits, and the trio is his to put together", { timeout: 30000 }, () => {
    const s = ready();
    for (let i = 0; i < 80 && !s.meet; i++) {
      if (i % 2) playBlock(s, { a: s.me.energy < 35 ? "rest" : "train" }, 0.8);
      else {
        openSession(s, "ranked", { q: "3v3" });
        simSession(s);
      }
    }
    expect(s.meet).not.toBeNull();
    expect(s.clock.w).toBeLessThanOrEqual(PC_RANKED.partner.week + 1);
    expect(topPeak(s) >= PC_RANKED.partner.mmr || s.clock.w >= PC_RANKED.partner.week).toBe(true);
    expect(stopAt(s)).toBe("meet");
    const partner = s.meet!.partner.n;
    expect(formTrio(s, 0, 9)).toBe(false);
    expect(formTrio(s, 2, 1)).toBe(true);
    checkPath(s);
    expect(s.team!.mates.map((m) => m.n)).toContain(partner);
    expect(s.path.ch).toBe(2);
    expect(s.path.fresh).toBe(2);
    sane(s);
  });
});

describe("the chapters", () => {
  it("never go back, count what was done early and pay each goal once", () => {
    const s = withTrio();
    expect(s.path.ch).toBe(2);
    s.team = null;
    checkPath(s);
    expect(s.path.ch).toBe(2);
    s.titles.unshift({ kind: "regional", s: 0, split: 1, team: "X", mvp: false });
    checkPath(s);
    expect(s.path.done).toContain("regionalWin");
    const money = s.me.money;
    checkPath(s);
    expect(s.me.money).toBe(money);
    // A jump over chapters lands on the furthest one.
    s.bests.major = 16;
    checkPath(s);
    expect(s.path.ch).toBe(6);
    const ids = CHAPTERS.flatMap((c) => c.goals.map((g) => g.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CHAPTERS) if (c.exit) expect(c.goals.some((g) => g.id === c.exit)).toBe(true);
    for (const g of chapterGoals(s)) expect(g.v).toBeLessThanOrEqual(g.of);
  });
});

describe("skipping ahead", () => {
  it("always moves, whatever is on the table", { timeout: 30000 }, () => {
    const s = withTrio({ seed: 11, diff: "easy" });
    // The last week closes on its own first day: the review is the move there.
    const at = () => `${s.clock.s}:${s.clock.w}:${s.clock.step}:${s.phase}`;
    for (let i = 0; i < 700 && s.clock.s < 4; i++) {
      s.path.fresh = null;
      if (s.meet) formTrio(s, 0, 0);
      dismissReport(s);
      if (s.phase === "review") {
        startSeason(s, s.review?.traits[0] ?? null);
        continue;
      }
      if (s.story.pending) answerStory(s, 0);
      // Offers are only answered now and then, so they also run out on their own.
      if (s.offers.length && (!s.team || i % 9 === 0)) acceptOffer(s, s.offers[0].id);
      const before = at();
      if (stopAt(s, true)) advance(s);
      else skipAhead(s, 8);
      if (s.phase === "event") finishAuto(s);
      expect(at()).not.toBe(before);
    }
    expect(s.clock.s).toBe(4);
  });
});

describe("careers", () => {
  it.each(REGIONS_PC.map((r) => [r]))("%s: four seasons without a dead end", { timeout: 30000 }, (region) => {
    const s = make({ region, seed: 7 });
    for (let i = 0; i < 4; i++) botSeason(s, i % 2 ? "careless" : "good", sane);
    expect(s.clock.s).toBe(4);
    expect(s.history).toHaveLength(4);
    expect(s.career.series).toBeGreaterThan(50);
    expect(s.path.ch).toBeGreaterThanOrEqual(3);
    expect(JSON.stringify(s).length).toBeLessThan(200_000);
    sane(s);
  });

  it("outlives the real rosters", { timeout: 60000 }, () => {
    const s = make({ region: "EU", seed: 3 });
    for (let i = 0; i < 11; i++) botSeason(s, "coach", sane);
    expect(s.worldsWinners).toHaveLength(11);
    const top = Math.max(...Object.values(s.scene.orgs).map((o) => orgStrength(s.scene, o, 80)));
    expect(top).toBeGreaterThan(88);
    // The awards night always has names, reasons and a winner.
    expect(s.nominated).toBe(true);
  });
});

describe("the independent lineup", () => {
  it("is made of real players without a team that season, at a level he can join", () => {
    for (const region of REGIONS_PC) {
      const s = withTrio({ region });
      for (const k of STATS) s.me.attrs[k] = 61;
      const o = indieOffer(s, "x");
      if (!o) continue;
      expect(o.mates).toHaveLength(2);
      for (const m of o.mates) {
        expect(m.id.startsWith("r:")).toBe(true);
        expect(s.scene.players[m.id]).toBeUndefined();
        expect(m.o).toBeLessThan(70);
        expect(m.p).toBeGreaterThan(m.o);
      }
      s.offers = [o];
      acceptOffer(s, o.id);
      expect(s.team!.kind).toBe("indie");
      sane(s);
    }
  });
});

describe("training", () => {
  it("opens with the basics, and the rest by chapter, practice or tools", () => {
    const s = make();
    expect(PROGRAMS.filter((p) => programOpen(s, p.id)).map((p) => p.id)).toEqual(["freeplay", "shooting", "defending"]);
    expect(programLock(s, "aerial")).toEqual({ k: "after", p: "freeplay" });
    expect(programLock(s, "rotation")).toEqual({ k: "chapter", n: 2 });
    expect(programLock(s, "replay")).toEqual({ k: "tools" });
    s.path.ch = 3;
    s.me.money = 5000;
    expect(buyGear(s, "pc") && buyGear(s, "pc")).toBe(true);
    expect(programOpen(s, "replay")).toBe(true);
    for (const p of PROGRAMS) expect(Object.values(p.stats).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
    expect(PROGRAMS.map((p) => p.id)).toContain(coachProgram(s, false));
    // Every mechanic can be practised somewhere.
    for (const m of MECHS) expect(PROGRAMS.some((p) => p.mechs.includes(m.kind))).toBe(true);
  });

  it("by hand is worth up to fifteen per cent more, never less", () => {
    const gain = (perf?: number) => {
      const s = ready();
      const before = s.me.attrs.offense;
      if (perf === undefined) {
        s.known.prog.shooting = { n: 1, best: 0 };
        s.plan.blocks[0] = { a: "train", p: "shooting" };
        advance(s);
      } else {
        s.known.prog.shooting = { n: 1, best: 0 };
        playBlock(s, { a: "train", p: "shooting" }, perf);
      }
      return s.me.attrs.offense - before;
    };
    expect(gain(0)).toBeCloseTo(gain(), 2);
    expect(gain(1) / gain()).toBeGreaterThan(1.13);
    expect(gain(1) / gain()).toBeLessThan(1.17);
  });

  it("lends the club's setup and takes it back", () => {
    const s = withTrio();
    const org = Object.values(s.scene.orgs).filter((o) => o.r === "SAM").sort((a, b) => orgStrength(s.scene, b) - orgStrength(s.scene, a))[0];
    s.team = { ...s.team!, kind: "org", org: org.ref, mates: [] };
    expect(lentLevel(s, "pc")).toBeGreaterThan(0);
    expect(gearLevel(s, "pc")).toBe(lentLevel(s, "pc"));
    s.team = null;
    expect(gearLevel(s, "pc")).toBe(s.gear.pc);
  });
});

describe("ranked", () => {
  it.each(QUEUES.map((q) => [q]))("%s: the right number of cars, its own ladder, the same night watched or not", (q) => {
    const a = ready();
    const b = clone(a);
    const others = QUEUES.filter((x) => x !== q).map((x) => clone(a).me.q[x]);
    openSession(a, "ranked", { q, games: 6 });
    for (let i = 0; i < 6; i++) sessionGame(a);
    expect(a.session!.games[0].sides[0].players).toHaveLength(QUEUE_SIZE[q]);
    expect(a.session!.games[0].sides[1].players).toHaveLength(QUEUE_SIZE[q]);
    endSession(a);
    b.plan.blocks[a.clock.step - 1] = { a: "ranked", q };
    advance(b);
    expect(a.me.q[q]).toEqual(b.me.q[q]);
    expect(QUEUES.filter((x) => x !== q).map((x) => a.me.q[x])).toEqual(others);
    expect(a.me.attrs).toEqual(b.me.attrs);
    expect(a.done?.games).toHaveLength(6);
  });

  it("a new plan is for the next game, and getting up early costs what was played", () => {
    const s = ready();
    const energy = s.me.energy;
    openSession(s, "ranked", { q: "2v2" });
    sessionGame(s);
    const first = clone(s).session!.games[0];
    setPlan(s, { stance: "attack", prio: "finish" });
    expect(s.session!.games[0]).toEqual(first);
    sessionGame(s);
    expect(s.session!.games[1].line.prio).toBe("finish");
    endSession(s);
    expect(s.done!.games).toHaveLength(2);
    expect(energy - s.me.energy).toBeLessThan(6);
    openSession(s, "ranked");
    const step = s.clock.step;
    endSession(s);
    expect(s.clock.step).toBe(step);
  });

  it("settles where his level is and goes no further", () => {
    const s = ready();
    for (let i = 0; i < 90; i++) {
      s.clock.w = 3 + i;
      s.clock.step = 0;
      s.me.energy = 80;
      const at = { ...s.me.attrs };
      openSession(s, "ranked", { q: "1v1" });
      simSession(s);
      s.me.attrs = at;
      s.phase = "week";
    }
    expect(Math.abs(s.me.q["1v1"].mmr - heldMmr(s, "1v1"))).toBeLessThan(150);
  });
});

describe("the team", () => {
  it("scrims leave a report, and the plan it asks for is worth more", () => {
    const s = withTrio();
    s.clock.step = 0;
    openSession(s, "scrim", { up: true });
    simSession(s);
    const r = s.team!.report!;
    expect(r.v[r.worst]).toBe(Math.min(...Object.values(r.v)));
    const before = s.team!.prep[r.worst];
    playBlock(s, { a: "team" });
    expect(s.team!.prep[r.worst] - before).toBeGreaterThan(18);
    expect(s.team!.report!.used).toBe(true);
  });

  it("a club that takes the lineup takes all three", () => {
    const s = withTrio();
    const org = Object.values(s.scene.orgs).find((o) => o.r === "SAM" && !o.ids.includes(s.rival.id))!;
    const mates = s.team!.mates.map((m) => m.id);
    s.offers = [{ id: "w", kind: "org", org: org.ref, name: org.n, region: "SAM", mates: s.team!.mates, role: "starter", wage: 200, seasons: 2, strength: 60, st: org.st, why: "results", whole: true, goal: "regional", s: s.clock.s, w: 36 }];
    acceptOffer(s, "w");
    expect(s.scene.orgs[org.ref].ids).toEqual([ME, ...mates]);
    expect(s.team!.goal).toEqual({ id: "regional" });
    sane(s);
  });
});

describe("the plays of a game", () => {
  it("add up to its box", () => {
    const s = withTrio();
    let games = 0;
    for (let i = 0; i < 9; i++) {
      const x = newSession(s, "ranked", { q: QUEUES[i % 3] });
      x.key += `:${i}`;
      playOut(s, x);
      for (const g of x.games) {
        expect(boxAt(g.line, Infinity)).toEqual(g.line.box);
        expect(boxAt(g.line, -1).flat(2).every((v) => v === 0)).toBe(true);
        games += 1;
      }
    }
    expect(games).toBe(54);
  });
});

describe("idle", () => {
  it("trains and plays ranked, and nothing else moves", () => {
    const s = ready();
    const a = clone(s);
    s.me.energy = a.me.energy = 20;
    s.idle.anchor = 0;
    expect(catchUp(s, 4 * PC_IDLE.stepMs + 1000)).toBe(true);
    const r = s.idle.report!;
    expect(r.blocks.map((b) => b.a)).toEqual(["train", "ranked", "train", "ranked"]);
    expect(r.after.ovr).toBeGreaterThan(r.before.ovr);
    expect(s.clock).toEqual(a.clock);
    expect(s.log).toEqual(a.log);
    expect([s.me.energy, s.me.mood, s.me.money, s.phase]).toEqual([20, a.me.mood, a.me.money, a.phase]);
    expect([s.offers, s.event, s.scene.orgs]).toEqual([a.offers, a.event, a.scene.orgs]);
    // Two nights of ranked in the same week are two different nights.
    expect(s.me.q["3v3"].w + s.me.q["3v3"].l).toBe(a.me.q["3v3"].w + a.me.q["3v3"].l + 12);
    sane(s);
  });

  it("runs on the sessions the weeks he plays saved up, whatever the days", () => {
    const s = ready();
    let now = 0;
    s.idle.anchor = 0;
    for (let i = 0; i < 10; i++) {
      now += 48 * HOUR;
      expect(catchUp(s, now)).toBe(i === 0);
      if (i === 0) expect([s.idle.report!.blocks.length, s.idle.report!.out]).toEqual([PC_IDLE.maxSteps, true]);
      s.idle.report = null;
    }
    expect(idleLeft(s)).toBe(0);
    expect(s.idle.anchor).toBe(now);
    // The next week saves more.
    s.path.fresh = s.meet = null;
    s.offers = [];
    while (idleLeft(s) === 0) {
      advance(s);
      if (s.phase === "event") finishAuto(s);
    }
    expect(idleLeft(s)).toBe(PC_IDLE.perWeek);
    for (let i = 0; i < 40; i++) {
      s.path.fresh = s.meet = null;
      s.offers = [];
      advance(s);
      if (s.phase === "event") finishAuto(s);
    }
    expect(idleLeft(s)).toBe(PC_IDLE.maxSteps);
  });

  it("does what he asked for, with what he knows", () => {
    const s = ready();
    s.idle.anchor = 0;
    s.idle.mix = "ranked";
    s.idle.q = "1v1";
    catchUp(s, 3 * PC_IDLE.stepMs);
    expect(s.idle.report!.blocks.map((b) => b.q)).toEqual(["1v1", "1v1", "1v1"]);
    // A programme he never did is the coach's call.
    s.idle.report = null;
    s.idle.mix = "train";
    s.idle.p = "pressure" as never;
    catchUp(s, 5 * PC_IDLE.stepMs);
    for (const b of s.idle.report!.blocks) expect(s.known.prog[b.p!]?.n).toBeGreaterThan(1);
  });

  it("leaves an open night of ranked its own account", () => {
    const s = ready();
    openSession(s, "ranked", { q: "3v3" });
    sessionGame(s);
    s.idle.anchor = 0;
    const mmr = s.me.q["3v3"].mmr;
    catchUp(s, 6 * PC_IDLE.stepMs);
    const own = s.session!.games[0].mmr!;
    expect(s.me.q["3v3"].mmr).not.toBe(mmr);
    endSession(s);
    expect(s.done!.log.mmr).toBe(own);
  });

  it("survives a clock that goes back, and does nothing while off", () => {
    const s = ready();
    s.idle.anchor = 10 * HOUR;
    const before = clone(s);
    expect(catchUp(s, 2 * HOUR)).toBe(false);
    expect(s.me).toEqual(before.me);
    s.idle.on = false;
    expect(catchUp(s, 60 * HOUR)).toBe(false);
    expect(s.me).toEqual(before.me);
  });
});

describe("events", () => {
  const teams = (n: number): Side[] => Array.from({ length: n }, (_, i) => ({ id: `t${i}`, n: `T${i}`, r: "EU", s: 90 - i, st: "solo" }));

  it("a Swiss sends eight on and leaves every place filled", () => {
    for (let seed = 1; seed < 40; seed++) {
      const ev = createEvent({ key: `k${seed}`, kind: "regional", split: 1, lan: false, format: "swiss", bo: [5, 7], teams: teams(16), meId: null });
      runToMe(ev, seed);
      expect(ev.done).toBe(true);
      expect([...ev.place].sort((a, b) => a - b)).toEqual([1, 2, 4, 4, 8, 8, 8, 8, 11, 11, 11, 14, 14, 14, 16, 16]);
    }
  });

  it("a Swiss repeats a meeting only when the group leaves no other draw", () => {
    let again = 0;
    for (let seed = 1; seed < 40; seed++) {
      const ev = createEvent({ key: `k${seed}`, kind: "regional", split: 1, lan: false, format: "swiss", bo: [5, 7], teams: teams(16), meId: null });
      runToMe(ev, seed);
      const met = ev.rounds.filter((r) => r.k === "swiss").flatMap((r) => r.pairs.map((p) => [p.a, p.b].sort((a, b) => a - b).join()));
      again += met.length - new Set(met).size;
    }
    expect(again).toBeLessThanOrEqual(4);
  });

  it("a qualifier ranks its eight", () => {
    const ev = createEvent({ key: "q", kind: "qualifier", split: 1, lan: false, format: "swissOnly", bo: [3, 3], teams: teams(16), meId: null });
    runToMe(ev, 5);
    expect(ev.place.filter((p) => p <= 8).sort()).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("an elimination of eight has one champion", () => {
    const ev = createEvent({ key: "c", kind: "local", split: 0, lan: false, format: "single", bo: [3, 3], teams: teams(8), meId: null });
    runToMe(ev, 5);
    expect([...ev.place].sort((a, b) => a - b)).toEqual([1, 2, 4, 4, 8, 8, 8, 8]);
  });
});

describe("the match", () => {
  const plan = { stance: "balanced" as const, prio: "natural" as const };

  it("is close to even between equals and leans to the better side, one to three a side", { timeout: 30000 }, () => {
    const s = withTrio();
    s.team!.chem = 50;
    for (const size of [1, 3]) {
      const win = (gap: number) => {
        let w = 0;
        for (let i = 0; i < 600; i++) {
          const level = mySide(s).s - gap;
          const x = startSeries(s, { id: "cup:1", n: "Opp", r: "SAM", s: level, st: "counter" }, `t:${gap}:${i}`, 5, "swiss", 1);
          const ctx = { ...ctxOf(s, x), mechs: [], sign: null, traits: [] };
          x.sides[1].s = level + planEdge(ctx, "counter", plan);
          for (const side of x.sides) side.players.length = size;
          const g = playGame(x.sides, ctx, plan, x.key, 1);
          expect(g.box[0]).toHaveLength(size);
          expect(g.box[0].reduce((a, r) => a + r[0], 0)).toBe(g.score[0]);
          expect(g.ev.filter((e) => e.k === "goal" && e.s === 1)).toHaveLength(g.score[1]);
          if (g.score[0] > g.score[1]) w += 1;
        }
        return w / 600;
      };
      expect(win(0)).toBeGreaterThan(0.42);
      expect(win(0)).toBeLessThan(0.58);
      expect(Math.abs(win(12) - 1 / (1 + Math.exp(-PC_MATCH.k * 12)))).toBeLessThan(0.08);
    }
  });

  it("a series is played on the plan of each game, and a reload cannot change one", { timeout: 30000 }, () => {
    const s = withTrio({ seed: 5 });
    for (let i = 0; i < 60 && s.phase !== "event"; i++) {
      s.path.fresh = null;
      s.offers = [];
      advance(s);
    }
    expect(s.phase).toBe("event");
    const other = clone(s);
    setPlan(s, { stance: "attack", prio: "demos" });
    seriesGame(s);
    setPlan(other, { stance: "attack", prio: "demos" });
    seriesGame(other);
    expect(other.series).toEqual(s.series);
    expect(s.series!.games[0].stance).toBe("attack");
    while (!seriesOver(s.series!)) seriesGame(s);
    const n = s.series!.games.length;
    seriesGame(s);
    expect(s.series!.games).toHaveLength(n);
    endSeries(s);
    expect(s.career.series).toBe(1);
  });

  it("no plan wins against every style", () => {
    const { stanceVs, priorityVs } = PC_MATCH;
    for (const st of ["defend", "balanced", "attack"] as const) expect(Object.values(stanceVs).filter((r) => r[st] === Math.max(...Object.values(r))).length).toBeLessThan(4);
    for (const p of Object.keys(PC_MATCH.uses) as (keyof typeof PC_MATCH.uses)[]) expect(Object.values(priorityVs).filter((r) => r[p] === Math.max(...Object.values(r))).length).toBeLessThan(3);
  });
});

describe("a save of the first builds", () => {
  it("keeps what he earned and lands in the right chapter", { timeout: 30000 }, () => {
    const s = make({ region: "NA", seed: 11 });
    for (let i = 0; i < 5; i++) botSeason(s, "good");
    const now = clone(s);
    // What rc.2 wrote: one ladder, a loadout, the old gear, no path.
    const { q, mood, rep, sign, ...me } = now.me;
    void [mood, rep, sign];
    const old = { ...now, me: { ...me, mmr: q["3v3"].mmr, peakMmr: q["3v3"].peak, loadout: ["flick"] }, gear: { pc: 3, monitor: 2, controller: 1, chair: 0, home: 2 }, road: { done: [], chapters: 4, fresh: [] }, drills: {}, persona: { star: 1, heart: 2, ice: 3 } } as Record<string, unknown>;
    for (const k of ["path", "known", "view", "contacts", "meet", "session", "sessionFrom", "done", "lux", "deals", "biz", "campAt", "proRegional", "nominated", "records", "curve", "eventConceded"]) delete old[k];
    const healed = heal(old as unknown as PlayerSave);
    expect(healed.me.attrs).toEqual(now.me.attrs);
    expect(healed.me.money).toBe(now.me.money);
    expect(healed.me.q["3v3"].mmr).toBe(q["3v3"].mmr);
    expect(healed.titles).toEqual(now.titles);
    expect(healed.gear.pc).toBe(3);
    expect(healed.path.ch).toBeGreaterThanOrEqual(4);
    expect(healed.path.fresh).not.toBeNull();
    sane(healed);
    botSeason(healed, "good", sane);
    expect(heal(healed)).toBe(healed);
  });
});

describe("the tables", () => {
  it("every scene has at least two ways out, and a club of any size can call", () => {
    for (const d of STORIES) expect(storyOf(d.id)!.choices.length).toBeGreaterThanOrEqual(2);
    expect(new Set(STORIES.map((d) => d.id)).size).toBe(STORIES.length);
    expect(new Set(TRAITS).size).toBe(TRAITS.length);
    expect(PC_ORG.rep).toHaveLength(PC_ORG.tiers.length);
    expect(PC_ORG.gear).toHaveLength(PC_ORG.tiers.length);
    expect(PC_TIME.steps).toBe(4);
  });
});
