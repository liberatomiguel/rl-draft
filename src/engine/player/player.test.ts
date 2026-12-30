import { describe, expect, it } from "vitest";
import { MECHS, PC_CALENDAR, PC_IDLE, PC_MATCH, PC_MVP, PC_ORG, PC_RANKED, PC_RANKS, PC_RANK_MIN, PC_TIME, PC_TRAIN, PC_WIRE, PLAY_IDS, PROGRAMS, QUEUES, QUEUE_SIZE, REGIONS_PC, RHYTHM, STANCES, STATS, STYLES, TRAITS, type ProgramId, type QueueId } from "@/config/playerCareer";
import { orgById } from "@/data";
import { PLAYER_EN } from "@/content/copy.player.en";
import { PLAYER_PT } from "@/content/copy.player.pt";
import { wireText } from "@/content/player/wireText";
import { botSeason } from "./bot";
import { createEvent, runToMe } from "./bracket";
import { dateOfWeek, seasonYearOf } from "./calendar";
import { CHAPTERS, chapterGoals, moveCost, checkPath } from "./chapters";
import { passTrial } from "./early";
import { createSave, nameOk, type CreateInput } from "./create";
import { advance, closeWeek, dismissReport, endSeries, endSession, finishAuto, openSession, playBlock, runRoutine, seenBy, seriesGame, sessionGame, setPlan, simSession, skipAhead, stopAt } from "./flow";
import { ahead, weekDays } from "./days";
import { overallOf } from "./growth";
import { nextMove } from "./guide";
import { isCup, sideCup, soloSide, studied } from "./events";
import { wayOf } from "./garage";
import { heal } from "./heal";
import { catchUp, climbOf, comingUp, growthOf, idleShare, liveStep, nightOf, planOf, routineOpen, setIdlePlan, startRun } from "./idle";
import { buyGear, gearLevel, lentLevel } from "./life";
import { boxAt, ctxOf, npc, planEdge, playGame, playVs, seriesOver, sideFrom, stanceVs, startSeries, strangers } from "./match";
import { news, wireNote } from "./news";
import { acceptOffer, callPartner, callsOf, dressTeam, formTrio, indieOffer, passMeet, trioOffers } from "./offers";
import { canLearn, coachProgram, mechLevel, mechOpen, mechPart, mechTarget, programDef, programLock, programOpen, runProgram } from "./programs";
import { mechNow, mechProgram } from "./profileView";
import { planWeek, rhythmOf } from "./week";
import { boardPlace, worldBoard } from "./board";
import { divisionsUp, gamePoints, heldMmr, lobbyOf, mmrAt, mmrOfLevel, modernMmr, nightQueue, peakPos, peakRank, rankIndexOf, rankNews, rankSeen, rankView, teamRating } from "./ranked";
import { calledOff, press } from "./press";
import { startSeason } from "./season";
import { newSession, noteRank, playOut } from "./session";
import { answerStory, storyOf, STORIES } from "./story";
import type { IdleReport, PlayerSave, Side, WireKind } from "./types";
import { ME } from "./types";
import { orgStrength } from "./scene";
import { hasCoach, mySide, myTeamStrength, rivalOn } from "./team";
import { breakingOf, leadStory, unreadNews, wireOf } from "./wire";

const HOUR = 3_600_000;
const make = (over: Partial<CreateInput> = {}): PlayerSave =>
  createSave({ seed: 42, now: 0, name: "Kaique", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null, ...over });
/** Past the first week, its 1v1 cup watched from home: the basics known, nothing waiting. */
const ready = (over: Partial<CreateInput> = {}): PlayerSave => {
  const s = make(over);
  s.path.fresh = null;
  playBlock(s, { a: "train", p: "freeplay" }, 0.8);
  openSession(s, "ranked", { q: "3v3" });
  simSession(s);
  playBlock(s, { a: "rest" });
  if (s.clock.step === PC_TIME.steps - 1) closeWeek(s);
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
/** Whatever waits for an answer gets the first one, and a cup of his own is over. */
const answerAll = (s: PlayerSave) => {
  if (s.path.fresh) s.path.fresh = null;
  if (s.story.pending) answerStory(s, 0);
  if (s.invite) passTrial(s);
  if (s.phase === "week" && s.clock.step === PC_TIME.steps - 1) advance(s);
  if (s.phase === "event") finishAuto(s);
  if (s.report) dismissReport(s);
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
    for (const q of QUEUES) expect(PC_RANKS[rankIndexOf(q, s.me.q[q].mmr)].art).toBe("diamond");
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
  });

  it("every team whose trial he passed calls, whole, and nobody else (PC123)", () => {
    const s = ready();
    const pool = s.scene.players;
    const four = Object.values(pool).slice(0, 4).map((p) => ({ ...p }));
    s.trials = [
      { team: "Passed Ok", mates: four.slice(0, 2), rating: 6.6, liked: true, w: 3 },
      { team: "Said No", mates: four.slice(0, 2), rating: 5.1, liked: false, w: 6 },
      { team: "Passed Well", mates: four.slice(2, 4), rating: 7.8, liked: true, w: 11 },
    ];
    s.contacts = [];
    s.me.q["3v3"].mmr = s.me.q["3v3"].peak = 2400;
    callPartner(s);
    const calls = callsOf(s.meet!);
    expect(calls.map((c) => [c.team, c.rating])).toEqual([["Passed Well", 7.8], ["Passed Ok", 6.6]]);
    expect(calls.map((c) => c.mates.map((p) => p.n))).toEqual([four.slice(2, 4).map((p) => p.n), four.slice(0, 2).map((p) => p.n)]);
    expect(formTrio(s, 1, "Passed Ok")).toBe(true);
    expect(s.team!.mates.map((p) => p.n)).toEqual(four.slice(0, 2).map((p) => p.n));
  });

  it("the partner calls at Champion, waits, and the trio is his to put together", { timeout: 30000 }, () => {
    const s = ready();
    for (let i = 0; i < 80 && !s.meet; i++) {
      if (i % 2) playBlock(s, { a: s.me.energy < 35 ? "rest" : "train" }, 0.8);
      else {
        openSession(s, "ranked", { q: "3v3" });
        simSession(s);
      }
      answerAll(s);
    }
    expect(s.meet).not.toBeNull();
    expect(peakPos(s)).toBeGreaterThanOrEqual(PC_RANKED.partner.rank);
    expect(stopAt(s)).toBe("meet");
    const partner = s.meet!.partner.n;
    // Not now: the same idea is back in a few weeks.
    const later = clone(s);
    passMeet(later);
    expect(later.meet).toBeNull();
    expect(nextMove(later).k).not.toBe("meet");
    expect(formTrio(s, 9, "Late Shift")).toBe(false);
    expect(formTrio(s, 0, " ")).toBe(false);
    expect(formTrio(s, 0, Object.values(s.scene.orgs)[0].n)).toBe(false);
    const crest = { id: "shield:star", colors: { primary: "#112233", secondary: "#ffffff" } };
    const called = s.meet!.calls![0].mates.map((m) => m.n);
    // A save from before PC123 has no calls: the same two.
    const old = clone(s);
    delete old.meet!.calls;
    expect(formTrio(old, 0, "Late Shift")).toBe(true);
    expect(old.team!.mates.map((m) => m.n)).toEqual(called);
    expect(formTrio(s, 0, "  Late   Shift ", crest)).toBe(true);
    expect(s.team!.mates.map((m) => m.n)).toEqual(called);
    expect([s.team!.name, s.team!.crest]).toEqual(["Late Shift", crest]);
    expect(dressTeam(s, "Night Shift", { ...crest, id: "round:star" })).toBe(true);
    expect([s.team!.name, s.team!.crest!.id]).toEqual(["Night Shift", "round:star"]);
    // He may have found his team before his first 1v1: it is on every week until he plays it (PC157).
    delete s.bests.duel;
    s.clock.step = 1;
    delete s.sideOff;
    s.phase = "week";
    expect([sideCup(s), stopAt(s), nextMove(s).k]).toEqual(["duel", "cup", "side"]);
    s.bests.duel = 4;
    s.me.money = Math.max(s.me.money, moveCost(1)!);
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
    // A trio alone does not close the first chapter.
    expect(s.path.done).toContain("firstTrio");
    expect(s.path.ch).toBe(1);
    s.path.ch = 2;
    s.team = null;
    checkPath(s);
    expect(s.path.ch).toBe(2);
    s.titles.unshift({ kind: "regional", s: 0, split: 1, team: "X", mvp: false });
    checkPath(s);
    expect(s.path.done).toContain("regionalWin");
    const money = s.me.money;
    checkPath(s);
    expect(s.me.money).toBe(money);
    // One at a time, and only with every goal of it done (PC140): the move is paid as it opens.
    s.bests.major = 16;
    checkPath(s);
    expect(s.path.ch).toBe(2);
    s.path.done = CHAPTERS.slice(0, 2).flatMap((c) => c.goals.map((g) => g.id)).filter((id) => id !== "move");
    s.path.fresh = null;
    s.me.money = moveCost(2)! - 1;
    checkPath(s);
    expect(s.path.ch).toBe(2);
    s.me.money = moveCost(2)! + 40;
    checkPath(s);
    expect(s.path.ch).toBe(3);
    expect(s.me.money).toBe(40);
    checkPath(s);
    expect(s.path.ch).toBe(3);
    const ids = CHAPTERS.flatMap((c) => c.goals.map((g) => g.id)).filter((id) => id !== "move");
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CHAPTERS) expect(c.goals.some((g) => g.id === "move")).toBe(moveCost(c.n) !== null);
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
      if (s.meet) formTrio(s, 0, s.meet.names[0]);
      if (s.story.pending) answerStory(s, 0);
      dismissReport(s);
      if (s.phase === "review") {
        startSeason(s, s.review?.traits[0] ?? null);
        continue;
      }
      if (s.story.pending) answerStory(s, 0);
      // Offers are only answered now and then, so they also run out on their own.
      if (s.offers.length && (!s.team || i % 9 === 0)) acceptOffer(s, s.offers[0].id);
      const before = at();
      if (stopAt(s, seenBy(s))) advance(s);
      else skipAhead(s, 8);
      if (s.phase === "event") finishAuto(s);
      expect(at()).not.toBe(before);
    }
    expect(s.clock.s).toBe(4);
  });
});

describe("the week on screen", () => {
  it("shows seven dated days, what was done and what the routine will do", () => {
    const s = withTrio();
    s.clock.step = 1;
    s.log = [{ a: "train", p: "freeplay", g: { mechanics: 0.2 }, energy: -14, mood: 0 }];
    s.me.energy = 90;
    s.plan.blocks = [{ a: "train" }, { a: "ranked", q: "2v2" }, { a: "rest" }];
    const v = weekDays(s);
    expect(v.cells.map((c) => c.step)).toEqual([0, 0, 1, 1, 2, 3, 3]);
    expect(v.cells.map((c) => c.date.getUTCDay())).toEqual([1, 2, 3, 4, 5, 6, 0]);
    expect(v.cells.map((c) => c.state)).toEqual(["done", "done", "now", "now", "next", "next", "next"]);
    expect(v.cells[0].log?.g.mechanics).toBe(0.2);
    expect(v.cells[2].plan?.b).toEqual({ a: "ranked", q: "2v2" });
    expect(v.cells[2].plan!.energy).toBeLessThan(0);
    expect(v.cells[4].plan!.energy).toBeGreaterThan(0);
    expect(v.cells[5].plan).toBeNull();
    // Tired, he rests, and the strip says so before he does.
    s.me.energy = 8;
    expect(weekDays(s).cells[2].plan).toMatchObject({ b: { a: "rest" }, tired: true });
  });

  it("shows the field of the weekend, the same teams that then play it", { timeout: 30000 }, () => {
    const s = withTrio({ seed: 5 });
    let seen = 0;
    for (let i = 0; i < 160 && seen < 6; i++) {
      s.path.fresh = null;
      s.offers = [];
      const v = weekDays(s).weekend;
      const before = s.clock.step;
      advance(s);
      if (before !== 3 || s.phase !== "event") continue;
      seen += 1;
      expect(v.kind).toBe(s.event!.kind);
      expect(v.field.map((t) => t.n)).toEqual(s.event!.teams.map((t) => t.n));
      expect(v.field.filter((t) => t.me)).toHaveLength(1);
      finishAuto(s);
    }
    expect(seen).toBe(6);
  });

  it("looks ahead over the end of the season", () => {
    const s = withTrio();
    s.clock.w = 30;
    // RLCS X has no Worlds.
    expect(ahead(s, 6).some((x) => x.rlcs === "worlds")).toBe(false);
    s.clock.s = 1;
    const list = ahead(s, 12);
    expect(list).toHaveLength(12);
    expect(list.filter((x) => x.now)).toHaveLength(1);
    expect(list.find((x) => x.rlcs === "worlds")!.mine).not.toBe("worlds");
    expect(list.find((x) => x.opens === "season")).toMatchObject({ s: 2, w: 1, window: true });
    for (let i = 1; i < list.length; i++) expect(list[i].date.getTime()).toBeGreaterThan(list[i - 1].date.getTime());
  });

  it("one press tells what it did; week by week, time stops for what needs him", { timeout: 30000 }, () => {
    const s = withTrio({ seed: 9 });
    s.meet = null;
    s.offers = [];
    const one = runRoutine(s)!;
    expect(one).toMatchObject({ step: s.clock.step - 1, weeks: 0 });
    expect(one.log).toBe(s.log[s.log.length - 1]);
    const stops = new Set<string>();
    for (let i = 0; i < 90; i++) {
      s.path.fresh = null;
      if (s.story.pending) answerStory(s, 0);
      const from = { offers: s.offers.map((o) => o.id), w: s.clock.s * 36 + s.clock.w };
      const { weeks, stop } = skipAhead(s, 1);
      stops.add(stop);
      expect(weeks).toBe(s.clock.s * 36 + s.clock.w - from.w);
      if (stop === "limit") expect(weeks).toBe(1);
      if (stop === "offer") expect(s.offers.some((o) => !from.offers.includes(o.id))).toBe(true);
      if (stop === "cup" || stop === "official") {
        advance(s);
        finishAuto(s);
        dismissReport(s);
      }
      if (stop === "season") startSeason(s, null);
    }
    for (const x of ["cup", "season"]) expect(stops).toContain(x);
    // One block at a time, as Home does it: what waits for him comes back at every press until he deals with it.
    const h = withTrio({ seed: 9 });
    h.path.fresh = 2;
    expect(runRoutine(h)!.stop).toBe("chapter");
    expect(runRoutine(h)!.stop).toBe("chapter");
    h.path.fresh = null;
    let last = runRoutine(h);
    for (let i = 0; i < 60 && !last?.stop; i++) last = runRoutine(h);
    expect(last?.stop).toBeTruthy();
    // The partner's call stops it once.
    const t = ready();
    for (let i = 0; i < 300 && !t.meet; i++) {
      if (skipAhead(t, 1).stop === "meet") break;
      answerAll(t);
    }
    expect(t.meet).not.toBeNull();
    expect(skipAhead(t, 1).stop).not.toBe("meet");
  });
});

describe("the newsroom and the awards", () => {
  it("breaks a story once, and never one that only says how the week stands", { timeout: 30000 }, () => {
    const s = make({ region: "SAM", seed: 77 });
    const list: string[] = [];
    for (let i = 0; i < 2; i++)
      botSeason(s, "good", undefined, (x) => {
        if (x.phase !== "week") return;
        const b = breakingOf(x);
        if (!b) return;
        expect(b.no).toBeDefined();
        expect(list).not.toContain(b.id);
        list.push(b.id);
        x.view.told = x.nextNews - 1;
        expect(breakingOf(x)).toBeNull();
      });
    expect(list.length).toBeGreaterThanOrEqual(2);
    expect(list.length).toBeLessThanOrEqual(20);
  });

  it("breaks what the scene talks about: the bombs of the market and the Worlds the pandemic took, never a rank", { timeout: 30000 }, () => {
    const s = make({ region: "EU", seed: 9 });
    const told: { k: string; s: number; w: number; en: string; pt: string }[] = [];
    for (let i = 0; i < 3; i++)
      botSeason(s, "careless", undefined, (x) => {
        const b = x.phase === "week" ? breakingOf(x) : null;
        if (!b) return;
        x.view.told = x.nextNews - 1;
        told.push({ k: b.k, s: b.s, w: b.w, en: wireText(PLAYER_EN, b).title, pt: wireText(PLAYER_PT, b).title });
      });
    // RLCS X: the lineup everybody fears, then no Worlds; nobody holds the title a year later.
    expect(told.find((x) => x.s === 0 && x.w === PC_WIRE.market.first)).toMatchObject({ k: "lineup" });
    expect(told.filter((x) => x.k === "worldsOff")).toEqual([expect.objectContaining({ s: 0, w: PC_CALENDAR.cancelled.week })]);
    expect(told.find((x) => x.k === "worldsOff")!.pt).toMatch(/RLCS X.*pandemia|Pandemia.*RLCS X/);
    expect(s.worldsWinners.map((x) => x.s)).toEqual([2, 1]);
    // The market opens each season after it, with names and clubs that are really there.
    for (const y of [1, 2]) expect(told.filter((x) => x.s === y && x.w <= 2 && (x.k === "move" || x.k === "lineup")).length).toBeGreaterThanOrEqual(1);
    expect(told.some((x) => /Vitality.*zen/.test(x.en))).toBe(true);
  });

  it("an old save in RLCS X that already crowned a champion keeps it, and hears nothing of a cancellation", () => {
    const s = make();
    s.clock.w = 35;
    s.worldsWinners = [{ s: 0, n: "Team BDS", ref: "team-bds" }];
    expect(calledOff(s)).toBe(false);
    s.worldsWinners = [];
    expect(calledOff(s)).toBe(true);
    press(s);
    press(s);
    expect(s.wire!.filter((x) => x.k === "worldsOff")).toHaveLength(1);
  });

  it("has a front page every week, true to the save, in both languages", { timeout: 60000 }, () => {
    const s = make({ region: "EU", seed: 21 });
    const kinds = new Set<string>();
    const titles: string[] = [];
    for (let i = 0; i < 5; i++)
      botSeason(s, "good", undefined, (x) => {
        if (x.clock.step) return;
        const list = wireOf(x);
        const lead = leadStory(x, list)!;
        expect(lead).toBeTruthy();
        expect(new Set(list.map((w) => w.id)).size).toBe(list.length);
        expect(x.wire?.length ?? 0).toBeLessThanOrEqual(PC_WIRE.keep);
        titles.push(wireText(PLAYER_EN, lead).title);
        for (const w of list) {
          kinds.add(w.k);
          for (const C of [PLAYER_EN, PLAYER_PT]) {
            const t = wireText(C, w);
            expect(`${t.title} ${t.body}`, JSON.stringify(w)).not.toMatch(/undefined|null|NaN|\u2014|\u00b7| {2}|\s[.,]/);
          }
          for (const r of w.refs) if (r.id) expect(orgById.has(r.id)).toBe(true);
        }
      });
    for (const k of ["result", "upset", "mvp", "through", "eve", "soon", "race", "world", "rising", "ladder", "move", "lineup", "opening", "award", "meResult", "meSigned", "worldsOff", "prodigy", "rumour", "relocate"]) expect(kinds, k).toContain(k);
    // The same story keeps its headline, and the front page changes.
    expect(new Set(titles).size).toBeGreaterThan(60);
  });

  it("says when a race is level, with how many", () => {
    const s = make({ region: "EU" });
    const teams = Object.values(s.scene.orgs).filter((o) => o.r === "EU").slice(0, 3);
    const story = (k: WireKind) => [0, 1, 2, 3].flatMap((i) => { s.clock.w = 5 + i; return wireOf(s).filter((x) => x.k === k); })[0];
    for (const [n, pts] of [[1, [20, 16, 12]], [2, [20, 20, 12]], [3, [20, 20, 20]]] as const) {
      s.table.split = Object.fromEntries(teams.map((o, i) => [o.ref, pts[i]]));
      s.table.season = { ...s.table.split };
      for (const k of ["race", "world"] as const) {
        const x = story(k);
        expect(x.p.level).toBe(n);
        expect(x.refs).toHaveLength(Math.max(2, n));
        for (const C of [PLAYER_EN, PLAYER_PT]) {
          const { body } = wireText(C, x);
          // A tie gives its one figure once; a lead gives both.
          expect(body.match(/20/g), body).toHaveLength(1);
          expect(body.includes("16")).toBe(n === 1);
        }
      }
    }
  });

  it("counts as unread only what happened since he opened the news", { timeout: 30000 }, () => {
    const s = make({ region: "EU", seed: 21 });
    botSeason(s, "good");
    expect(unreadNews(s)).toBeLessThanOrEqual(PC_WIRE.show);
    expect(unreadNews(s)).toBeGreaterThan(0);
    s.readNews = s.nextNews - 1;
    expect(unreadNews(s)).toBe(0);
    // How the week stands is no news.
    s.clock.w += 1;
    expect(unreadNews(s)).toBe(0);
    news(s, "promoted", { team: "X" });
    expect(unreadNews(s)).toBe(1);
    wireNote(s, "result", { kind: "major", split: 1, team: "A", vs: "B", a: 4, b: 2 }, []);
    expect(unreadNews(s)).toBe(2);
  });

  it("the awards judge everybody on the same scale, and a rookie is somebody in a first year", { timeout: 60000 }, () => {
    const s = make({ region: "NA", seed: 1000 });
    for (let y = 0; y < 3; y++)
      botSeason(s, "good", (x) => {
        const list = (id: string) => x.review!.gala.find((g) => g.id === id)?.list ?? [];
        for (const n of list("mvp")) {
          // A rating a season of the match engine can give.
          expect(n.rating).toBeGreaterThan(5);
          expect(n.rating).toBeLessThan(7.6);
        }
        // One MVP for each event of the year his region plays in, and the vote counts them.
        const mvps = x.table.mvps ?? {};
        const total = (i: 0 | 1) => Object.values(mvps).reduce((a, v) => a + v[i], 0);
        expect(total(0)).toBe(x.champions.filter((c) => c.k === "regional" && c.r === "NA").length);
        expect(total(1)).toBe(x.champions.filter((c) => c.k === "major" || c.k === "worlds").length);
        for (const n of list("mvp")) expect(n.mvps ?? 0, n.n).toBe(mvps[n.n]?.[1] ?? 0);
        const year = seasonYearOf(x.clock.s);
        for (const n of list("rookie"))
          if (!n.me) expect(Object.values(x.scene.players).some((p) => p.n === n.n && year - p.b <= PC_TIME.rlcsAge + 1), n.n).toBe(true);
        if (list("rookie").some((n) => n.me)) expect(x.history.slice(1).every((h) => h.org === null)).toBe(true);
      });
  });

  it("the leaderboard is in order, with him where his MMR puts him", () => {
    const s = withTrio();
    for (const q of QUEUES) {
      expect(worldBoard(s, q)).toHaveLength(PC_RANKED.board.places);
      expect(boardPlace(s, q)).toBeNull();
    }
    // The best of the world, whatever their region, and some nobody knows.
    expect(new Set(worldBoard(s, "3v3").map((r) => r.r)).size).toBeGreaterThan(2);
    expect(worldBoard(s, "3v3").filter((r) => !r.team).length).toBeGreaterThan(3);
    const t = clone(s);
    t.me.q["3v3"].mmr = 2250;
    const list = worldBoard(t, "3v3");
    expect(list).toHaveLength(PC_RANKED.board.places);
    expect(list.findIndex((r) => r.me) + 1).toBe(boardPlace(t, "3v3"));
    list.forEach((r, i) => expect(r.place).toBe(i + 1));
    for (let i = 1; i < list.length; i++) expect(list[i].mmr).toBeLessThanOrEqual(list[i - 1].mmr);
    expect(list.at(-1)!.mmr).toBeGreaterThan(1862);
  });

  it("the MVP race has names, reasons and one winner, him when he leads it", { timeout: 60000 }, () => {
    const s = make({ region: "NA", seed: 8 });
    let won = 0;
    let listed = 0;
    let races = 0;
    for (let i = 0; i < 5; i++)
      botSeason(s, "good", undefined, (x) => {
        const r = x.report;
        if (!r?.mvpRace) return;
        races += 1;
        expect(r.mvpRace).toHaveLength(PC_MVP.rows);
        expect(r.mvp).toBe(r.mvpRace[0].me === true);
        expect(r.mvpRace.filter((m) => m.me).length).toBeLessThanOrEqual(1);
        won += r.mvp ? 1 : 0;
        listed += r.mvpRace.some((m) => m.me) ? 1 : 0;
      });
    expect(races).toBeGreaterThan(20);
    expect(listed).toBeGreaterThan(won);
    expect(won).toBeGreaterThan(0);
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
    // Eleven seasons, and nobody won the one the pandemic took.
    expect(s.worldsWinners.map((w) => w.s)).toEqual([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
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

  it("by hand is worth up to a quarter more, never less", () => {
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
    expect(gain(1) / gain()).toBeGreaterThan(PC_TRAIN.hand + 0.98);
    expect(gain(1) / gain()).toBeLessThan(PC_TRAIN.hand + 1.02);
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
    openSession(a, "ranked", { q });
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
  it("pulls his 3v3 up to his level, never past the best he reached by queueing", () => {
    const s = withTrio();
    for (const k of STATS) s.me.attrs[k] = 82;
    s.me.q["2v2"] = { ...s.me.q["2v2"], mmr: 1900, peak: 1968 };
    const best = Math.round(mmrAt("3v3", peakPos(s)));
    const { w, l, mmr, trail } = s.me.q["3v3"];
    const [from, points] = [mmr, trail.length];
    for (let i = 0; i < 120; i++) teamRating(s);
    const x = s.me.q["3v3"];
    // Close to what his level holds, wherever the curve puts it.
    const held = Math.round(heldMmr(s, "3v3"));
    expect(x.mmr).toBeGreaterThan(Math.min(best, held) - 80);
    expect(x.mmr).toBeLessThanOrEqual(Math.min(best, Math.round(heldMmr(s, "3v3"))));
    expect([x.w, x.l, peakRank(s)]).toEqual([w, l, 13]);
    expect(x.trail.length).toBeGreaterThan(points);
    // Nothing left to climb, nothing written.
    const before = clone(s);
    expect(teamRating(s)).toBe(0);
    expect(s).toEqual(before);
    // Only his own games open a rank: without them he stays where he was.
    const alone = withTrio();
    for (const k of STATS) alone.me.attrs[k] = 82;
    const peak = peakRank(alone);
    for (let i = 0; i < 120; i++) teamRating(alone);
    expect(peakRank(alone)).toBe(peak);
    expect(from).toBeLessThan(held - 300);
  });

  it("a night nobody chose is 3v3 half the weeks, the other two now and then, and only 3v3 before there is a team", () => {
    const queues = (s: PlayerSave) => Array.from({ length: 12 }, (_, i) => ((s.clock.w = i + 1), nightQueue(s)));
    expect(new Set(queues(make()))).toEqual(new Set(["3v3"]));
    expect(queues(withTrio()).filter((q) => q === "2v2")).toHaveLength(3);
    expect(queues(withTrio()).filter((q) => q === "3v3")).toHaveLength(6);
  });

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

describe("the time away", () => {
  const night = (s: PlayerSave, hours: number) => {
    s.idle.report = null;
    s.idle.anchor = 0;
    return catchUp(s, hours * HOUR) ? s.idle.report! : null;
  };

  /** One queue, with a training now and then. */
  const mixed = (s: PlayerSave) => setIdlePlan(s, { mix: "both", qs: ["3v3"], p: null });
  /** The page closes on what he left him at. */
  const leave = (s: PlayerSave, mix: "ranked" | "train", qs: QueueId[] = [...QUEUES], p: ProgramId | null = null) => {
    setIdlePlan(s, { mix, qs, p });
    startRun(s);
    liveStep(s, 0);
  };

  it("is many games and some training, and nothing else of the career moves", () => {
    const s = ready();
    mixed(s);
    const a = clone(s);
    s.me.energy = a.me.energy = 20;
    s.idle.boost = 3;
    const r = night(s, 9)!;
    const games = r.ranked!.line.length - 1;
    expect(games).toBeGreaterThanOrEqual(20);
    expect(games).toBeLessThanOrEqual(40);
    expect(r.train.reduce((x, t) => x + t.min, 0)).toBe(180);
    expect(r.after.ovr).toBeGreaterThan(r.before.ovr);
    expect(s.clock).toEqual(a.clock);
    expect(s.log).toEqual(a.log);
    expect([s.me.energy, s.me.mood, s.me.money, s.phase, s.idle.boost]).toEqual([20, a.me.mood, a.me.money, a.phase, 3]);
    expect([s.offers, s.event, s.scene.orgs]).toEqual([a.offers, a.event, a.scene.orgs]);
    expect(games).toBeGreaterThan(0);
    expect(s.me.q["3v3"].w + s.me.q["3v3"].l).toBe(a.me.q["3v3"].w + a.me.q["3v3"].l);
    // However many trainings, the night is one run of each programme.
    expect(s.tally.train).toBe((a.tally.train ?? 0) + r.train.length);
    sane(s);
  });

  it("tells the night: the line, the ranks, the runs and his best game whole", () => {
    const s = ready();
    mixed(s);
    const r = night(s, 12)!;
    const x = nightOf("3v3", r.ranked!.line);
    expect(r.ranked!.line[0]).toBe(r.before.q["3v3"]);
    expect(r.ranked!.line.at(-1)).toBe(r.after.q["3v3"]);
    expect(x.won + x.lost).toBe(x.games);
    expect(x.up).toBeLessThanOrEqual(x.won);
    expect(r.best!.no).toBeLessThanOrEqual(x.games);
    const { sides, line } = r.best!.game;
    expect(sides[0].players).toHaveLength(3);
    expect(line.score[0]).toBeGreaterThan(line.score[1]);
    // Whole: the stage plays it as it was.
    expect(boxAt(line, Infinity)).toEqual(line.box);
    expect(JSON.stringify(r).length).toBeLessThan(6000);
    expect(nightOf("3v3", [1065, 1080, 1085, 1077, 1070])).toMatchObject({ won: 2, lost: 2, up: 2, down: 2, high: 1085, low: 1065, marks: [{ no: 1, from: 6, to: 7 }, { no: 4, from: 7, to: 6 }] });
  });

  it("moves his MMR in small steps, about the same up and down: a game by himself is worth less than one he plays", () => {
    const under = () => {
      const s = ready();
      for (const k of STATS) s.me.attrs[k] = 73;
      return s;
    };
    const s = under();
    leave(s, "ranked");
    const q = { ...s.me.q["3v3"] };
    const { line } = night(s, 9)!.ranked!;
    const { min, max } = PC_RANKED.alone;
    const moved = line.slice(1).map((v, i) => Math.abs(v - line[i]));
    expect(Math.min(...moved)).toBeGreaterThanOrEqual(min);
    expect(Math.max(...moved)).toBeLessThanOrEqual(max);
    // The record is of the games he sat down for.
    expect([q.w, q.l]).toEqual([s.me.q["3v3"].w, s.me.q["3v3"].l]);
    // Far under his level he wins nearly all of them; the best of them is worth less than the worst he plays.
    expect(line.at(-1)! - line[0]).toBeGreaterThan(40);
    expect(max).toBeLessThan(PC_RANKED.points.min);
  });

  it("moves 9 to 12 points in most ranked games, by the opponents, and neither gives nor takes on the whole (PC98)", () => {
    const s = ready();
    s.me.traits = [];
    const games = Array.from({ length: 4000 }, (_, i) => lobbyOf(s, "t", i));
    const won = games.map((x) => gamePoints(s, true, x));
    const lost = games.map((x) => -gamePoints(s, false, x));
    const all = [...won, ...lost];
    expect(all.filter((v) => v >= 9 && v <= 12).length / all.length).toBeGreaterThan(0.8);
    expect(Math.min(...all)).toBeGreaterThanOrEqual(PC_RANKED.points.min);
    expect(Math.max(...all)).toBeLessThanOrEqual(PC_RANKED.points.max);
    // Over a stronger side a win pays more than a defeat costs, and the other way round.
    games.forEach((x, i) => (x > 0 ? expect(won[i]).toBeGreaterThanOrEqual(lost[i]) : expect(won[i]).toBeLessThanOrEqual(lost[i])));
    const sum = (l: number[]) => l.reduce((a, b) => a + b, 0) / l.length;
    expect(sum(won) - sum(lost)).toBeCloseTo(0, 0);
  });

  it("fades along the night, stops at the cap, and pays less each time he only comes and goes", () => {
    const gain = (r: IdleReport) => r.after.ovr - r.before.ovr;
    const at = (h: number) => gain(night(ready(), h)!);
    expect(at(4)).toBeGreaterThan(at(8) / 2);
    expect(night(ready(), 0.4)).toBeNull();
    const long = night(ready(), 72)!;
    expect(long.lived).toBe(PC_IDLE.capMs);
    expect(gain(long)).toBeCloseTo(at(12), 5);
    const s = ready();
    const first = gain(night(s, 12)!);
    expect(idleShare(s)).toBeCloseTo(PC_IDLE.again, 2);
    for (let i = 0; i < 12; i++) night(s, 12);
    expect(idleShare(s)).toBe(PC_IDLE.least);
    expect(gain(night(s, 12)!)).toBeLessThan(first * 0.12);
    // The weeks he plays bring it back.
    s.clock.w += 2;
    expect(idleShare(s)).toBeCloseTo(PC_IDLE.least + 2 * PC_IDLE.back, 5);
    s.clock.w += 20;
    expect(idleShare(s)).toBe(1);
  });

  it("does what he asked for, with what he knows", () => {
    const s = ready();
    leave(s, "ranked", ["1v1"]);
    const r = night(s, 3)!;
    expect([r.ranked!.q, r.train]).toEqual(["1v1", []]);
    expect(r.after.q["2v2"]).toBe(r.before.q["2v2"]);
    // Every queue in turn: each one moves, and the report counts them all.
    const every = ready();
    const e = night(every, 9)!;
    expect(QUEUES.every((q) => e.after.q[q] !== e.before.q[q])).toBe(true);
    expect(e.ranked!.games).toBeGreaterThan(e.ranked!.line.length);
    // A programme he never did is the coach's call.
    leave(s, "train", [], "pressure");
    const t = night(s, 3)!;
    expect(t.ranked).toBeNull();
    for (const x of t.train) expect(s.known.prog[x.p]).toBeDefined();
    expect(t.train.map((x) => x.p)).not.toContain("pressure");
  });

  it("goes round the picked queues evenly, and plays what the plan said it would (PC120)", () => {
    const s = ready();
    startRun(s);
    const plan = { mix: "both" as const, qs: ["1v1", "3v3"] as const, p: null };
    setIdlePlan(s, { ...plan, qs: [...plan.qs] });
    const list = comingUp(s, planOf(s), 24);
    const of = (q: string) => list.filter((x) => x.a === "ranked" && x.q === q).length;
    expect(of("1v1")).toBe(of("3v3"));
    expect(of("2v2")).toBe(0);
    expect(list.some((x) => x.a === "train")).toBe(true);
    let now = 1_000_000;
    for (const x of list.slice(0, 5)) {
      liveStep(s, now);
      const on = s.idle.live!.now!;
      expect(on.a === "ranked" ? on.q : on.p).toBe(x.a === "ranked" ? x.q : x.p);
      now = on.at + on.ms;
    }
  });

  it("does both when nobody left him at it, whatever the plan says (PC117)", () => {
    const s = ready();
    setIdlePlan(s, { mix: "train", qs: ["2v2"], p: null });
    const r = night(s, 6)!;
    expect(r.ranked!.q).toBe("2v2");
    expect(r.train.length).toBeGreaterThan(0);
    // The same on screen, and by hand it is the plan.
    const seen = (auto: boolean) => {
      startRun(s, auto);
      const acts = new Set<string>();
      let now = 0;
      for (let i = 0; i < 8; i++) {
        liveStep(s, now);
        acts.add(s.idle.live!.now!.a);
        now += s.idle.live!.now!.ms;
      }
      return [...acts].sort();
    };
    expect(seen(true)).toEqual(["ranked", "train"]);
    expect(seen(false)).toEqual(["train"]);
    // A save from before the plan opens with both.
    const old = ready();
    delete old.idle.qs;
    old.idle.mix = "ranked";
    expect(planOf(heal(old))).toEqual({ mix: "both", qs: [...QUEUES], p: null });
  });

  it("a new rank is news once; one lost and won back only when he plays for it (PC119)", () => {
    const s = ready();
    const m = s.me.q["2v2"];
    m.mmr = m.peak = PC_RANK_MIN["2v2"][5] - 1;
    s.view.ranks!["2v2"] = 4;
    expect(rankNews(s).filter((x) => x.q === "2v2")).toEqual([]);
    m.mmr = m.peak = PC_RANK_MIN["2v2"][5];
    expect(rankNews(s).filter((x) => x.q === "2v2")).toEqual([{ q: "2v2", from: 4, to: 5 }]);
    rankSeen(s, "2v2");
    m.mmr -= 20;
    m.mmr += 20;
    expect(rankNews(s).filter((x) => x.q === "2v2")).toEqual([]);
    // Down a rank, then a night of his own that wins it back.
    m.mmr = PC_RANK_MIN["2v2"][5] - 1;
    s.clock.step = 0;
    openSession(s, "ranked", { q: "2v2" });
    sessionGame(s);
    m.mmr = PC_RANK_MIN["2v2"][5] + 5;
    endSession(s);
    expect(rankNews(s).filter((x) => x.q === "2v2")).toEqual([{ q: "2v2", from: 4, to: 5 }]);
    // An old save has no news waiting.
    const old = ready();
    delete old.view.ranks;
    expect(rankNews(heal(old))).toEqual([]);
  });

  it("in a 1v1 cup he stands with the rank of his 1v1 ladder (PC118)", () => {
    const s = ready();
    for (const at of [2, 6, 11]) {
      s.me.q["1v1"].mmr = PC_RANK_MIN["1v1"][at];
      expect(soloSide(s).id).toBe(`duel:me:${at}`);
    }
  });

  it("leaves an open night of ranked its own account", () => {
    const s = ready();
    openSession(s, "ranked", { q: "3v3" });
    sessionGame(s);
    const mmr = s.me.q["3v3"].mmr;
    night(s, 9);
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
    expect(s.idle.anchor).toBe(2 * HOUR);
    expect(s.me).toEqual(before.me);
    s.idle.on = false;
    expect(catchUp(s, 60 * HOUR)).toBe(false);
    expect(s.me).toEqual(before.me);
  });

  it("opens a save that still had its sessions saved up", () => {
    const s = ready();
    Object.assign(s.idle, { bank: { w: 1, n: 6 } });
    s.idle.report = { ms: 1, blocks: [], news: [] } as never;
    const h = heal(s);
    expect(h).toBe(s);
    expect("bank" in h.idle || h.idle.report !== null).toBe(false);
    expect(night(h, 9)).not.toBeNull();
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

  it("only the favourite is studied, and a weaker opponent never ends up the stronger one", () => {
    const s = withTrio();
    expect(studied(s, "worlds", 50)).toBe(0);
    for (const k of STATS) s.me.attrs[k] = 95;
    for (const m of s.team!.mates) m.o = 95;
    const mine = myTeamStrength(s);
    expect(mine).toBeGreaterThan(88);
    expect(studied(s, "worlds", mine + 6)).toBe(0);
    expect(studied(s, "community", mine - 20)).toBe(0);
    s.titles = Array.from({ length: 12 }, () => ({ s: s.clock.s, split: 3, kind: "major" as const, w: s.clock.w, team: "T" })) as unknown as PlayerSave["titles"];
    let before = 0;
    for (let o = mine - 25; o < mine + 8; o += 0.5) {
      const now = o + studied(s, "major", o);
      expect(now).toBeGreaterThanOrEqual(before - 0.02);
      before = now;
    }
    expect(studied(s, "major", mine - 20)).toBeGreaterThan(5);
  });
});

describe("the psycho", () => {
  it("opens after the side wall shot, and what he practised is his after a reload", () => {
    const s = make();
    s.me.attrs.mechanics = 90;
    s.me.mechs = {};
    expect(mechOpen(s, "psycho")).toBe(false);
    const cost = MECHS.find((m) => m.id === "sidewall")!.cost;
    s.me.mechs.sidewall = cost;
    expect(mechOpen(s, "psycho")).toBe(true);
    s.me.attrs.mechanics = 80;
    expect(mechOpen(s, "psycho")).toBe(false);
    s.me.mechs.psycho = 7;
    s.plan.mech = "psycho";
    const h = heal(clone(s));
    expect([h.me.mechs.psycho, h.me.mechs.doubletap, h.plan.mech]).toEqual([7, undefined, "psycho"]);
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

  it("a 1v1 has the goals of a 1v1, and its overtimes end in minutes", { timeout: 30000 }, () => {
    const s = make();
    const games = (level: number, size = 1) =>
      Array.from({ length: 1500 }, (_, i) => {
        const side = (id: string) => sideFrom({ id, n: id, r: "SAM", s: level, st: "counter" }, Array.from({ length: size }, (__, k) => npc(id + k, level, "allround")));
        return playGame([side("a"), side("b")], { ...ctxOf(s), mechs: [], sign: null, traits: [] }, plan, `duel:${level}:${i}`, 1);
      });
    const mean = (l: readonly number[]) => l.reduce((a, b) => a + b, 0) / l.length;
    const [low, high] = [games(50), games(90)];
    const goals = (l: typeof low) => mean(l.map((g) => g.score[0] + g.score[1]));
    // Real ones: 9.3 in Diamond, 12.5 between pros, one in eight to ten in overtime.
    expect(goals(low)).toBeGreaterThan(8.5);
    expect(goals(low)).toBeLessThan(10.5);
    expect(goals(high)).toBeGreaterThan(goals(low) + 1.5);
    expect(goals(high)).toBeLessThan(14);
    const over = [...low, ...high].filter((g) => g.ot).map((g) => (g.ev.filter((e) => e.k === "goal").at(-1)!.t - 300) / 60);
    expect(over.length / 3000).toBeGreaterThan(0.07);
    expect(over.length / 3000).toBeLessThan(0.2);
    expect(over.filter((m) => m <= 7).length / over.length).toBeGreaterThan(0.9);
    expect(Math.max(...over)).toBeLessThanOrEqual(20);
    // A 2v2: 5.9 in ranked, 5.6 between pros.
    const duo = games(60, 2);
    expect(goals(duo)).toBeGreaterThan(5.3);
    expect(goals(duo)).toBeLessThan(6.4);
    expect(mean(duo.map((g) => g.rating))).toBeGreaterThan(6);
    expect(mean(duo.map((g) => g.rating))).toBeLessThan(7);
    // His rating reads the same as in a 3v3: a win is a good game, not a ten.
    expect(mean(low.map((g) => g.rating))).toBeGreaterThan(6);
    expect(mean(low.map((g) => g.rating))).toBeLessThan(7);
    for (const g of low) {
      const at = g.ev.filter((e) => e.k === "goal").map((e) => e.t);
      for (let i = 1; i < at.length; i++) expect(at[i] - at[i - 1]).toBeGreaterThanOrEqual(PC_MATCH.duel.goalGap);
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
    for (const st of ["defend", "balanced", "attack"] as const) expect(STYLES.filter((x) => stanceVs(x, st) > 0).length).toBeLessThan(4);
    for (const p of PLAY_IDS) expect(STYLES.filter((x) => playVs(x, p) > 0).length).toBeLessThan(3);
    // Every style has an answer on both axes, and a wrong one.
    for (const x of STYLES) {
      expect(STANCES.map((st) => Math.sign(stanceVs(x, st))).sort()).toEqual([-1, 0, 1].sort());
      expect(PLAY_IDS.map((p) => Math.sign(playVs(x, p))).sort()).toEqual([-1, 0, 1].sort());
    }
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
    expect(healed.me.q["3v3"].mmr).toBe(modernMmr("3v3", q["3v3"].mmr));
    expect(healed.titles).toEqual(now.titles);
    expect(healed.gear.pc).toBe(3);
    expect(healed.path.ch).toBeGreaterThanOrEqual(4);
    expect(healed.path.fresh).not.toBeNull();
    sane(healed);
    botSeason(healed, "good", sane);
    expect(heal(healed)).toBe(healed);
  });
});

describe("who is on the other side", () => {
  it("nobody he knows plays for a side of strangers, and the rest of that side stays", () => {
    const s = make({ seed: 11 });
    for (let i = 0; i < 60; i++) {
      const before = strangers(s, `final:${i}`, "SAM", 60, 3).map((p) => p.n);
      expect(new Set(before).size).toBe(3);
      const mate = { ...Object.values(s.scene.players)[0], n: before[i % 3] };
      const after = strangers({ ...s, contacts: [{ p: mate, q: "3v3" }] }, `final:${i}`, "SAM", 60, 3).map((p) => p.n);
      expect(after).not.toContain(before[i % 3]);
      expect(new Set(after).size).toBe(3);
      expect(after.filter((n) => before.includes(n)).length).toBe(2);
    }
  });
});

describe("the tables", () => {
  it("every scene has at least two ways out, and a club of any size can call", () => {
    for (const d of STORIES) expect(storyOf(d.id)!.choices.length).toBeGreaterThanOrEqual(2);
    expect(new Set(STORIES.map((d) => d.id)).size).toBe(STORIES.length);
    // Every scene has its words, an answer for each choice, with or without somebody to name.
    for (const C of [PLAYER_EN, PLAYER_PT]) {
      expect(Object.keys(C.STORY.s).sort()).toEqual(STORIES.map((d) => d.id).sort());
      for (const d of STORIES) {
        expect(C.STORY.s[d.id].c, d.id).toHaveLength(d.choices.length);
        for (const p of [{ mate: "Ana", team: "Trio", rival: "Leo", club: "FURIA", pro: "yanxnz", friend: "Bia", crew: "Norte" }, { mate: "", team: "", rival: "Leo", club: "", pro: "", friend: "Bia", crew: "Norte" }]) expect(C.STORY.s[d.id].d(p), d.id).not.toMatch(/undefined|\u2014| {2}|^ | [.,]/);
      }
    }
    expect(new Set(TRAITS).size).toBe(TRAITS.length);
    expect(PC_ORG.rep).toHaveLength(PC_ORG.tiers.length);
    expect(PC_ORG.gear).toHaveLength(PC_ORG.tiers.length);
    expect(PC_TIME.steps).toBe(4);
  });
});

describe("the third pass", () => {
  it("reads every queue on its own ladder", () => {
    const at = (q: "1v1" | "2v2" | "3v3", mmr: number) => PC_RANKS[rankIndexOf(q, mmr)];
    expect([at("1v1", 815).art, at("2v2", 835).art, at("3v3", 835).art]).toEqual(["diamond", "diamond", "diamond"]);
    expect([at("1v1", 1340).id, at("1v1", 1341).id, at("2v2", 1860).id, at("3v3", 1861).id, at("3v3", 1862).id]).toEqual(["grand-champion-3", "ssl", "ssl", "grand-champion-3", "ssl"]);
    expect([at("2v2", 1194).div, at("2v2", 1195).div, at("3v3", 1711).div, at("3v3", 1712).div]).toEqual([1, 2, 2, 3]);
    for (const q of QUEUES) for (let i = 1; i < PC_RANKS.length; i++) expect(rankView(q, mmrAt(q, i)).index).toBe(i);
  });

  it("cuts every rank but the last in four divisions", () => {
    for (const q of QUEUES) {
      for (let i = 1; i < PC_RANKS.length - 1; i++) {
        const [from, to] = [mmrAt(q, i), mmrAt(q, i + 1)];
        expect([0, 0.3, 0.5, 0.8].map((v) => rankView(q, from + (to - from) * v).sub)).toEqual([1, 2, 3, 4]);
        // The number under the bar takes him there: a division at a time, then the next rank.
        let v = rankView(q, from);
        for (const sub of [2, 3, 4]) expect((v = rankView(q, v.subNext!)).sub).toBe(sub);
        expect(rankView(q, v.subNext!)).toMatchObject({ index: i + 1, sub: i + 1 === PC_RANKS.length - 1 ? 0 : 1 });
      }
      expect(rankView(q, 3000)).toMatchObject({ sub: 0, subNext: null });
      expect(divisionsUp(q, mmrAt(q, 4.1), mmrAt(q, 5.1))).toBe(4);
      expect(divisionsUp(q, mmrAt(q, 4.3), mmrAt(q, 4.1))).toBe(-1);
      expect(divisionsUp(q, mmrAt(q, 12.9), 3000)).toBe(1);
    }
  });

  it("a save from before keeps its ranks, on the new numbers", () => {
    const s = ready();
    delete s.ladder;
    s.me.q["2v2"].mmr = s.me.q["2v2"].peak = 1250;
    s.me.q["2v2"].trail = [1250];
    const h = heal(clone(s));
    expect(h.ladder).toBe(3);
    expect(h.me.q["2v2"].mmr).toBe(modernMmr("2v2", 1250));
    expect(heal(clone(h))).toEqual(h);
  });

  it("nobody follows a player of the low ranks, and a save from before loses only those fans", () => {
    const s = ready();
    for (let r = 1; r < 10; r++) {
      s.me.q["3v3"].peak = s.me.q["3v3"].mmr = mmrAt("3v3", r);
      expect(noteRank(s, "3v3", 0)).toBe(0);
    }
    s.me.q["3v3"].peak = s.me.q["3v3"].mmr = mmrAt("3v3", 13);
    expect(noteRank(s, "3v3", 0)).toBeGreaterThan(0);
    const old = ready();
    old.ladder = 2;
    old.me.q["3v3"].peak = mmrAt("3v3", 7);
    old.me.fans = 449;
    expect(heal(clone(old)).me.fans).toBeLessThan(30);
    expect(heal(clone({ ...old, me: { ...old.me, fans: 50_000 } })).me.fans).toBeGreaterThan(49_000);
  });

  it("a save from before keeps its plan and its mechanics, on what the stage shows", () => {
    const s = ready();
    (s.plan.call as { prio: string }).prio = "boost";
    (s.plan as { mech: string | null }).mech = "ceiling";
    (s.me.mechs as Record<string, number>).ceiling = 5;
    const had = s.me.mechs.sidewall ?? 0;
    const h = heal(clone(s));
    expect(PLAY_IDS).toContain(h.plan.call.prio);
    expect(h.plan.call.prio).toBe("demos");
    expect([h.plan.mech, h.me.mechs.sidewall]).toEqual(["sidewall", had + 5]);
    expect(Object.keys(h.me.mechs).every((id) => MECHS.some((m) => m.id === id))).toBe(true);
    expect(heal(clone(h))).toEqual(h);
  });

  it("a career from before can already fly and dribble, and stands on what its mechanics grow from", () => {
    const s = ready();
    delete s.ladder;
    s.me.attrs.mechanics = 80;
    s.me.mechs = { flipreset: MECHS.find((m) => m.id === "flipreset")!.cost * 3 };
    const h = heal(clone(s));
    expect((["flipreset", "airdribble", "aerial", "dribble"] as const).map((id) => mechLevel(h, id))).toEqual([3, 3, 4, 4]);
    // A career of today learns them by practice.
    const now = ready();
    now.me.attrs.mechanics = 80;
    now.me.mechs = {};
    expect(heal(clone(now)).me.mechs).toEqual({});
  });

  it("Champion goes by early, and who plays at the RLCS level is a Grand Champion (PC157)", () => {
    for (const q of ["1v1", "2v2", "3v3"] as const) {
      const rank = (level: number) => rankIndexOf(q, mmrOfLevel(q, level));
      expect([rank(52), rank(60), rank(69), rank(80), rank(86)]).toEqual([7, 10, 11, 12, 13]);
    }
    // A goal met under its old name stays met.
    const s = ready();
    s.path.ch = 3;
    (s.path.done as string[]).push("champion3");
    expect(chapterGoals(s).find((g) => g.id === "reachGC")!.done).toBe(true);
  });

  it("every week of the RLCS leaves him a training, whatever his studio (PC156)", () => {
    const s = withTrio();
    s.clock.s = 3;
    s.gear.studio = 3;
    let big = 0;
    for (let w = 1; w <= PC_TIME.weeks; w++) {
      s.clock.w = w;
      if (!RHYTHM.big.includes(rhythmOf(s))) continue;
      big++;
      s.plan.own = false;
      planWeek(s);
      expect(s.plan.blocks.some((b) => b.a === "train")).toBe(true);
    }
    expect(big).toBeGreaterThan(5);
  });

  it("a mastered pick gives way to the next mechanic, and what the page shows is what he trains (PC156)", () => {
    const s = ready();
    const cost = (id: string) => MECHS.find((m) => m.id === id)!.cost;
    s.me.attrs = { offense: 84, defense: 84, mechanics: 84, consistency: 84, experience: 84, clutch: 84 };
    s.gear.controller = 2;
    s.me.mechs = Object.fromEntries(MECHS.map((m) => [m.id, m.cost * 4])) as PlayerSave["me"]["mechs"];
    s.me.mechs.flipreset = cost("flipreset") * 3;
    // His pick was mastered before the next one opened.
    s.plan.mech = "airdribble";
    expect(mechPart(s, "flipreset")).toBeCloseTo(0, 3);
    expect(mechNow(s)).toBe("flipreset");
    const p = mechProgram(s, "flipreset")!;
    expect(mechTarget(s, programDef(p))).toBe("flipreset");
    s.plan.mech = "flipreset";
    const was = s.tally.mech ?? 0;
    for (let i = 0; i < 6; i++) runProgram(s, p, { a: "train", energy: 0, mood: 0, g: {} });
    expect(mechLevel(s, "flipreset")).toBe(4);
    expect((s.tally.mech ?? 0) - was).toBeGreaterThan(0);
    expect(s.plan.mech).toBeNull();
    // A programme his pick has no place in still teaches something of its own.
    s.plan.mech = "psycho";
    s.me.mechs.psycho = 1;
    s.me.mechs.dribble = 1;
    expect(mechTarget(s, programDef("freeplay"))).toBe("dribble");
    s.me.mechs = Object.fromEntries(MECHS.map((m) => [m.id, m.cost * 4])) as PlayerSave["me"]["mechs"];
    expect(canLearn(s)).toBe(false);
  });

  it("a sponsor's offer stops the run of the days until he answers", () => {
    const s = ready();
    const seen = seenBy(s);
    s.deals.offers = [{ id: "d1" } as PlayerSave["deals"]["offers"][number]];
    expect(stopAt(s, seen)).toBe("deal");
  });

  it("no money before a wage, a prize or a present", () => {
    const s = make();
    s.path.fresh = null;
    expect(s.me.money).toBe(0);
    for (let i = 0; i < 24; i++) {
      s.story.pending = null;
      s.story.cd = 9;
      playBlock(s, { a: i % 3 ? "train" : "rest" }, 0.7);
      if (s.clock.step >= 3) advance(s);
      s.path.fresh = null;
    }
    expect(s.me.money).toBe(0);
    s.story.pending = { id: "birthday", p: { mate: "", team: "", rival: "" } };
    answerStory(s, 1);
    expect(s.me.money).toBeGreaterThan(0);
    const g = make();
    g.story.pending = { id: "birthday", p: { mate: "", team: "", rival: "" } };
    answerStory(g, 0);
    expect([g.gear.controller, g.me.money]).toEqual([1, 0]);
  });

  it("a scene nobody tells any more leaves the save, and the car he drives stays his", () => {
    const s = ready();
    s.story.pending = { id: "grandma", p: { mate: "", team: "", rival: "" } };
    s.garage.config.car = "fennec";
    const h = heal(clone(s));
    expect(h.story.pending).toBeNull();
    expect(h.garage.owned).toContain("car:fennec");
    expect(["octane", "fennec", "dominus"].map((id) => wayOf(`car:${id}`))).toEqual([0, 60, 60]);
  });

  it("no rival before a championship, and no coach before a club", () => {
    const s = ready();
    expect([rivalOn(s), hasCoach(s)]).toEqual([false, false]);
    const t = withTrio();
    expect([rivalOn(t), hasCoach(t)]).toEqual([false, false]);
    for (const id of ["rivalPost", "rivalMessage"]) expect(storyOf(id)!.when({ ...t, me: { ...t.me, fans: 9000 } })).toBe(false);
  });

  it("searches more than one queue at once: every ladder keeps its own account", () => {
    const s = ready();
    const a = clone(s);
    expect(openSession(s, "ranked", { q: "2v2", also: ["3v3", "2v2"] })).toBe(true);
    expect(s.session!.also).toEqual(["3v3"]);
    const size = { "1v1": 1, "2v2": 2, "3v3": 3 } as const;
    while (s.session!.games.length < s.session!.total) sessionGame(s);
    for (const g of s.session!.games) expect(g.sides[1].players.length).toBe(size[g.q!]);
    endSession(s);
    const { log } = s.done!;
    expect(log.qs!.map((x) => [x.q, x.games])).toEqual([["2v2", 3], ["3v3", 3]]);
    for (const x of log.qs!) expect(s.me.q[x.q].mmr - a.me.q[x.q].mmr).toBe(x.mmr);
    expect(s.me.q["1v1"]).toEqual(a.me.q["1v1"]);
    // The night costs what one queue costs.
    const one = clone(a);
    openSession(one, "ranked", { q: "3v3" });
    simSession(one);
    expect(s.me.energy).toBe(one.me.energy);
    sane(s);
  });

  it("time stops for a decision", () => {
    const s = ready();
    s.offers = [];
    s.story.pending = { id: "schoolTest", p: { mate: "", team: "", rival: "" } };
    expect(nextMove(s).k).toBe("story");
    expect(stopAt(s)).toBe("story");
  });

  it("alone on screen: one thing after another at the pace of a game, worth less than playing", () => {
    const s = ready();
    setIdlePlan(s, { mix: "both", qs: ["3v3"], p: null });
    const a = clone(s);
    let now = 1_000_000;
    expect(liveStep(s, now)).toBe(true);
    const first = s.idle.live!.now!;
    expect(first.a).toBe("ranked");
    expect(liveStep(s, now + first.ms - 1)).toBe(false);
    for (let i = 0; i < 70; i++) {
      now += s.idle.live!.now!.ms;
      expect(liveStep(s, now)).toBe(true);
    }
    const run = s.idle.live!;
    // A training after every few games.
    const trains = Math.floor(70 / (PC_IDLE.live.games + 1));
    expect([run.trains, run.games]).toEqual([trains, 70 - trains]);
    expect(run.last.length).toBe(PC_IDLE.live.keep);
    expect(s.me.q["3v3"].mmr - a.me.q["3v3"].mmr).toBe(run.mmr["3v3"]);
    // The dock's lines end where he stands, and begin where the run found him.
    const [climb, up] = [climbOf(s, "3v3"), growthOf(s)];
    expect(climb.to).toBeCloseTo(rankView("3v3", s.me.q["3v3"].mmr).progress, 6);
    if (climb.ups === 0) expect(climb.from).toBeCloseTo(rankView("3v3", a.me.q["3v3"].mmr).progress, 6);
    expect(up.ovr - up.gained).toBeCloseTo(overallOf(a.me.attrs), 6);
    expect(up.gained).toBeGreaterThan(0);
    // It is no block of the week: nothing but skill and MMR moved.
    expect([s.clock, s.me.energy, s.me.money, s.tally.train, s.me.q["3v3"].w]).toEqual([a.clock, a.me.energy, a.me.money, a.tally.train, a.me.q["3v3"].w]);
    const mine = clone(a);
    playBlock(mine, { a: "train", p: "freeplay" }, 0.8);
    expect(overallOf(s.me.attrs) - overallOf(a.me.attrs)).toBeLessThan((overallOf(mine.me.attrs) - overallOf(a.me.attrs)) * 3);
    // Whoever sits down himself leaves what was on screen, and the count stays.
    openSession(s, "ranked", { q: "1v1" });
    expect([s.idle.live!.now, s.idle.live!.games]).toEqual([null, 70 - trains]);
    expect(s.session!.total).toBe(6);
    expect(liveStep(s, now + 1)).toBe(false);
  });

  it("goes with his club to another region, in a new season and in a save that was left behind", { timeout: 30000 }, () => {
    const s = make({ region: "SAM", diff: "easy" });
    for (let i = 0; i < 6 && s.team?.kind !== "org"; i++) botSeason(s, "good");
    expect(s.team?.kind).toBe("org");
    const org = s.scene.orgs[s.team!.org!];
    s.team!.region = org.r === "OCE" ? "NA" : "OCE";
    expect(heal(clone(s)).team!.region).toBe(org.r);
    // Whatever club he holds a season on, he is where it plays.
    for (let i = 0; i < 3; i++) {
      botSeason(s, "good");
      if (s.team?.kind === "org") expect(s.team.region).toBe(s.scene.orgs[s.team.org!].r);
    }
  });

  it("a reserve never watches two RLCS events in a row", { timeout: 30000 }, () => {
    const s = make({ region: "SAM", diff: "easy" });
    for (let i = 0; i < 6 && s.team?.kind !== "org"; i++) botSeason(s, "good");
    const season = s.clock.s;
    s.team!.endSeason = season + 3;
    for (let guard = 0; guard < 400 && s.clock.s === season && s.phase !== "review"; guard++) {
      s.path.fresh = s.report = s.story.pending = null;
      s.offers = [];
      s.deals.offers = [];
      const { team } = s;
      if (team) Object.assign(team, { role: "sub", trust: 5 });
      if (s.phase === "event") finishAuto(s);
      else advance(s);
    }
    const runs = s.runs!.filter((r) => !isCup(r.k));
    expect(runs.length).toBeGreaterThan(3);
    runs.forEach((r, i) => i > 0 && expect(r.rating + runs[i - 1].rating).toBeGreaterThan(0));
  });
});
