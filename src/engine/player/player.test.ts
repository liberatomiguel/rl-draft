import { describe, expect, it } from "vitest";
import { PC_IDLE, PC_MATCH, PC_TIME, REGIONS_PC, STATS, TRAITS } from "@/config/playerCareer";
import { botSeason } from "./bot";
import { createEvent, runToMe } from "./bracket";
import { dateOfWeek, weekInfo } from "./calendar";
import { createSave, nameOk, type CreateInput } from "./create";
import { advance, dismissReport, finishAuto, skipAhead, stopAt } from "./flow";
import { catchUp, takeFind } from "./idle";
import { callEdge, ctxOf, newGame, autoTick, startSeries } from "./match";
import { acceptOffer, trioOffers } from "./offers";
import { ROAD } from "./road";
import { startSeason } from "./season";
import { answerStory, storyOf, STORIES } from "./story";
import type { PlayerSave, Side } from "./types";
import { ME } from "./types";
import { orgStrength } from "./scene";
import { mySide } from "./team";

describe("calendar", () => {
  it("starts every week of every season on a Monday", () => {
    for (let s = 0; s < 12; s++) for (const w of [1, 18, PC_TIME.weeks]) expect(dateOfWeek(s, w).getUTCDay()).toBe(1);
  });
});

const HOUR = PC_IDLE.stepMs;
const make = (over: Partial<CreateInput> = {}): PlayerSave =>
  createSave({ seed: 42, now: 0, name: "Kaique", country: "BR", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null, ...over });
const clone = (s: PlayerSave): PlayerSave => structuredClone(s);
const sane = (s: PlayerSave) => {
  for (const k of STATS) {
    expect(s.me.attrs[k]).toBeGreaterThanOrEqual(30);
    expect(s.me.attrs[k]).toBeLessThanOrEqual(99);
  }
  expect(s.me.energy).toBeGreaterThanOrEqual(0);
  expect(s.me.energy).toBeLessThanOrEqual(100);
  expect(s.me.money).toBeGreaterThanOrEqual(0);
  for (const o of Object.values(s.scene.orgs)) {
    expect(o.ids).toHaveLength(3);
    expect(new Set(o.ids).size).toBe(3);
    for (const id of o.ids) if (id !== ME) expect(s.scene.players[id]).toBeDefined();
  }
  expect(JSON.stringify(s)).not.toContain("null,null,null,null");
  expect(JSON.parse(JSON.stringify(s))).toEqual(s);
};

describe("day one", () => {
  it("is thirteen, unknown, in RLCS X, in a world of sixteen teams a region", () => {
    const s = make();
    expect(s.clock).toEqual({ s: 0, w: 1, step: 0 });
    expect(s.team).toBeNull();
    for (const r of REGIONS_PC) expect(Object.values(s.scene.orgs).filter((o) => o.r === r).length).toBeGreaterThanOrEqual(16);
    sane(s);
    expect(make()).toEqual(s);
    expect(nameOk(" a ")).toBe(false);
  });

  it("finds friends to play with inside the first weeks", () => {
    const s = make();
    const got = skipAhead(s, 8);
    expect(got.stop).toBe("offer");
    expect(s.offers).toHaveLength(3);
    expect(s.clock.w).toBeLessThanOrEqual(5);
  });
});

describe("skipping ahead", () => {
  it("always moves, whatever is on the table", { timeout: 30000 }, () => {
    const s = make({ seed: 11, diff: "easy" });
    const at = () => `${s.clock.s}:${s.clock.w}:${s.clock.step}`;
    for (let i = 0; i < 400 && s.clock.s < 5; i++) {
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
    expect(s.clock.s).toBe(5);
  });
});

describe("careers", () => {
  it.each(REGIONS_PC.map((r) => [r]))("%s: four seasons without a dead end", { timeout: 30000 }, (region) => {
    const s = make({ region, seed: 7 });
    for (let i = 0; i < 4; i++) botSeason(s, i % 2 ? "careless" : "good", sane);
    expect(s.clock.s).toBe(4);
    expect(s.history).toHaveLength(4);
    expect(s.career.series).toBeGreaterThan(80);
    expect(JSON.stringify(s).length).toBeLessThan(160_000);
    sane(s);
  });

  it("outlives the real rosters", { timeout: 60000 }, () => {
    const s = make({ region: "EU", seed: 3 });
    for (let i = 0; i < 11; i++) botSeason(s, "coach", sane);
    expect(s.worldsWinners).toHaveLength(11);
    const top = Math.max(...Object.values(s.scene.orgs).map((o) => orgStrength(s.scene, o, 80)));
    expect(top).toBeGreaterThan(88);
  });
});

describe("idle", () => {
  it("gives exactly what playing the same blocks gives", () => {
    const a = make();
    const b = clone(a);
    for (let i = 0; i < 6; i++) advance(a);
    expect(catchUp(b, 6 * HOUR + 1000, "2026-12-22")).toBe(true);
    expect(b.me).toEqual(a.me);
    expect(b.clock).toEqual(a.clock);
    expect(b.idle.report!.steps).toBe(6);
  });

  it("stops after three weeks, however long the absence", () => {
    const s = make();
    s.offers = trioOffers(s);
    acceptOffer(s, s.offers[0].id);
    s.clock.w = 14;
    catchUp(s, 400 * HOUR, "2026-12-22");
    expect(s.idle.report!.steps).toBeLessThanOrEqual(PC_IDLE.maxSteps);
    expect(s.idle.anchor).toBe(400 * HOUR);
  });

  it("never plays an RLCS event, and says why it stopped", { timeout: 30000 }, () => {
    const s = make({ region: "NA", seed: 11 });
    for (let i = 0; i < 3; i++) botSeason(s, "good");
    let now = 0;
    s.idle.anchor = 0;
    for (let i = 0; i < 40 && s.phase === "week"; i++) {
      const w = s.clock.w;
      now += 24 * HOUR;
      catchUp(s, now, `d${i}`);
      const r = s.idle.report!;
      expect(r.cups.every((c) => c.kind !== "regional" && c.kind !== "major" && c.kind !== "worlds" && c.kind !== "qualifier") || s.team?.role === "sub").toBe(true);
      if (stopAt(s) === "official") {
        expect(weekInfo(s.clock.w).official).not.toBeNull();
        advance(s);
        finishAuto(s);
      }
      s.offers = [];
      expect(s.clock.w).toBeGreaterThanOrEqual(s.clock.s === 3 ? w : 0);
    }
  });

  it("brings one find a day and survives a clock that goes back", () => {
    const s = make();
    catchUp(s, 5 * HOUR, "d1");
    const finds = s.idle.report!.finds!;
    expect(finds).toHaveLength(3);
    expect(takeFind(s, finds[0])).toBe(true);
    expect(takeFind(s, finds[1])).toBe(false);
    s.idle.report = null;
    catchUp(s, 10 * HOUR, "d1");
    expect(s.idle.report!.finds).toBeNull();
    const before = clone(s);
    expect(catchUp(s, 2 * HOUR, "d1")).toBe(false);
    expect(s.me).toEqual(before.me);
  });

  it("does nothing while it is off, but the find is still there", () => {
    const s = make();
    s.idle.on = false;
    const me = clone(s).me;
    expect(catchUp(s, 9 * HOUR, "d1")).toBe(true);
    expect(s.me).toEqual(me);
    expect(s.idle.report!.steps).toBe(0);
    expect(s.idle.report!.finds).toHaveLength(3);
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
  const seat = () => {
    const s = make();
    s.offers = trioOffers(s);
    acceptOffer(s, s.offers[1].id);
    s.team!.chem = 50;
    return s;
  };

  it("is close to even between equals and leans to the better side", { timeout: 30000 }, () => {
    const s = seat();
    const win = (gap: number) => {
      let w = 0;
      for (let i = 0; i < 700; i++) {
        const level = mySide(s).s - gap;
        const x = startSeries(s, { id: "cup:1", n: "Opp", r: "SAM", s: level, st: "counter" }, `t:${gap}:${i}`, 5, "swiss", 1);
        const ctx = { ...ctxOf(s, x), mechs: [] };
        x.sides[1].s = level + callEdge(x, ctx, { stance: "balanced", prio: "passing" });
        x.focus = 80;
        const g = newGame(x);
        while (!g.over) autoTick(x, g, { stance: "balanced", prio: "passing" }, ctx);
        if (g.score[0] > g.score[1]) w += 1;
      }
      return w / 700;
    };
    expect(win(0)).toBeGreaterThan(0.43);
    expect(win(0)).toBeLessThan(0.57);
    expect(Math.abs(win(12) - 1 / (1 + Math.exp(-PC_MATCH.k * 12)))).toBeLessThan(0.07);
  });

  it("reads a call that is repeated", () => {
    const s = seat();
    const x = startSeries(s, { id: "cup:1", n: "Opp", r: "SAM", s: 50, st: "solo" }, "r", 7, "swiss", 1);
    const ctx = ctxOf(s, x);
    const plan = { stance: "balanced" as const, prio: "cover" as const };
    const first = callEdge(x, ctx, plan);
    x.games.push({ score: [1, 0], ot: false, rating: 7, box: [[], []], prio: "cover", stance: "balanced" });
    expect(callEdge(x, ctx, plan)).toBeLessThan(first);
  });

  it("no call wins against every style", () => {
    const { stanceVs, priorityVs } = PC_MATCH;
    for (const st of ["defend", "balanced", "attack"] as const) expect(Object.values(stanceVs).filter((r) => r[st] === Math.max(...Object.values(r))).length).toBeLessThan(4);
    for (const p of Object.keys(PC_MATCH.uses) as (keyof typeof PC_MATCH.uses)[]) expect(Object.values(priorityVs).filter((r) => r[p] === Math.max(...Object.values(r))).length).toBeLessThan(3);
  });
});

describe("the tables", () => {
  it("every scene has at least two ways out and every goal is asked once", () => {
    for (const d of STORIES) expect(storyOf(d.id)!.choices.length).toBeGreaterThanOrEqual(2);
    expect(new Set(STORIES.map((d) => d.id)).size).toBe(STORIES.length);
    const goals = ROAD.flatMap((c) => c.goals.map((g) => g.id));
    expect(new Set(goals).size).toBe(goals.length);
    for (const c of ROAD) expect(c.need).toBeLessThanOrEqual(c.goals.length);
    expect(new Set(TRAITS).size).toBe(TRAITS.length);
    expect(PC_TIME.steps).toBe(4);
  });
});
