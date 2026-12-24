/**
 * rc.36 — front T2 (POL-01, Miguel's rc.35 playtest; ROAD-TO-WORLDS-DECISIONS
 * R83), as R471 left it: growth lands the day it is trained (nothing is held
 * for the end of a cycle any more, so there is no promise to keep), a signing
 * joining the running period, an unknown phase read after a few training days,
 * an rc.35 save with a running 14-day cycle, Heavy / Hard's modest absence
 * risk, and the arc bot training as its players would. Deterministic: one
 * seed per case.
 */

import { describe, expect, it } from "vitest";
import { CAREER_PLAN, CAREER_SCOUT } from "@/config/balance";
import { trainingEta } from "@/engine/career/development";
import { sanitizePackage } from "@/engine/career/training";
import type { CareerSave, ScrimLevel, SquadPlayer, TrainingPackage, TrainingSession, TrainingSummary } from "@/engine/career/types";
import { playArcCareer } from "./careerArcBot";
import {
  advanceDayFlow,
  advanceToNextStopFlow,
  createCareerSave,
  finishEvent,
  isEventPaused,
  migrateSaveToV5,
  resolveInsertFlow,
  signPlayerFlow,
  simEventToEnd,
  startEvent,
  type CreateCareerInput,
} from "./careerFlow";
import {
  projectTrainingPackage,
  reportKeyOf,
  setTrainingPackageFlow,
  squadPhaseLevelOf,
  trainingDayStart,
  trainingOf,
  trainingReportOf,
  wearUnavailabilityAddOf,
} from "./careerTraining";
import { walkPastForTests } from "./careerClockForTests";

const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Promise Org",
    abbrev: "PRM",
    managerName: "Bot",
    country: "BR",
    region: "SAM",
    crestId: "shield",
    colors: { primary: "#f97316", secondary: "#fde68a" },
    buffType: "consistency",
  },
  difficulty: "normal",
  prefs: { autoEnterUnofficials: false },
  rosterKey: "prospects",
  trainingMode: "manual",
};

const pkgOf = (week: TrainingSession[], workload: TrainingPackage["workload"], scrimLevel: ScrimLevel | "auto" = "auto") => sanitizePackage({ week, workload, scrimLevel });
const DEV: TrainingPackage = pkgOf(["develop", "scrim", "develop", "style", "develop"], "heavy", "even");

function step(input: CareerSave): CareerSave {
  let save = input;
  if (save.pendingInsert && save.pendingInsert.day === save.clock.day) save = resolveInsertFlow(save, "b").save;
  if (save.activeEvent) {
    save = simEventToEnd(save);
    if (!isEventPaused(save) && save.activeEvent?.tournament.stage === "finished") save = finishEvent(save);
  } else if (save.pendingEventDef && save.pendingEventDef.day === save.clock.day) {
    save = simEventToEnd(startEvent(save, false));
    if (!isEventPaused(save) && save.activeEvent?.tournament.stage === "finished") save = finishEvent(save);
  }
  if (save.phase !== "running") return save;
  return advanceDayFlow(walkPastForTests(save));
}

function playTo(input: CareerSave, day: number, onDay?: (s: CareerSave) => CareerSave): CareerSave {
  let save = input;
  let stuck = 0;
  for (let guard = 0; save.clock.day < day && save.phase === "running" && guard < 1000; guard++) {
    const before = save.clock.day;
    save = step(save);
    if (save.clock.day !== before) {
      stuck = 0;
      if (onDay) save = onDay(save);
    } else if (++stuck > 4) break;
  }
  return save;
}

const reload = (s: CareerSave): CareerSave => migrateSaveToV5(JSON.parse(JSON.stringify(s)))!;

describe("R471 — growth lands the day it is trained", { timeout: 120_000 }, () => {
  it("a week set after today's session runs from the next one, without repaying today", () => {
    const start = playTo(createCareerSave(INPUT, 36_009), 2);
    const started = setTrainingPackageFlow(start, DEV).save;
    expect(started.squad).toEqual(start.squad);
    expect(started.scrimLog).toEqual(start.scrimLog); // the week's Tuesday scrim is not run after the fact
    expect(trainingOf(started).plan).toMatchObject({ packageFromDay: 3, lastSessionDay: 2, package: DEV });
    const tomorrow = step(started);
    expect(trainingOf(tomorrow).plan!.lastSessionDay).toBe(3);
    expect(tomorrow.squad.some((p, i) => p.overall > started.squad[i].overall)).toBe(true);
    const again = setTrainingPackageFlow(tomorrow, DEV).save;
    expect(again.squad).toEqual(tomorrow.squad);
  });

  it("nothing is held for the end of the period: what the report says is what the days gave", () => {
    const pkg = setTrainingPackageFlow(createCareerSave(INPUT, 36_001), DEV).save;
    const promise = projectTrainingPackage(pkg, trainingOf(pkg).plan!.package);
    const ranOn1 = Object.fromEntries(Object.entries(trainingOf(pkg).plan!.players).map(([id, e]) => [id, e.sessions]));
    const eve = playTo(pkg, 28);
    expect(Object.values(trainingOf(eve).plan!.players).every((e) => !e.held)).toBe(true);
    const done = playTo(eve, 29);
    const summary = trainingOf(done).history[0];
    expect(summary).toMatchObject({ periodIndex: 0, author: "user" });
    expect(summary.players.every((p) => !p.completion)).toBe(true);
    const starters = summary.players.filter((p) => done.starterIds.includes(p.id));
    const delivered = starters.reduce((n, p) => n + p.sessions + p.scrims - (ranOn1[p.id] ?? 0), 0) / starters.length;
    expect(Math.abs(delivered - promise.startersAvg)).toBeLessThan(0.15);
    expect(trainingReportOf(done)).toMatchObject({ periodIndex: 0 });
  });

  it("never pays twice — a reload, the same day twice, the batched Advance and +1 day reach the same save", () => {
    const pkg = setTrainingPackageFlow(createCareerSave(INPUT, 36_002), DEV).save;
    const eve = playTo(pkg, 28);
    // A reload on the last day, then the filing.
    const a = playTo(reload(eve), 29);
    const b = playTo(eve, 29);
    expect(a.squad).toEqual(b.squad);
    expect(trainingOf(a).history).toEqual(trainingOf(b).history);
    // The first day of a period twice (and reloaded): nothing lands again.
    const twice = structuredClone(b);
    trainingDayStart(twice);
    expect(twice.squad).toEqual(b.squad);
    expect(reload(b).squad).toEqual(b.squad);
    // The batched Advance through the boundary = stepping day by day.
    const skipped = advanceToNextStopFlow(walkPastForTests(eve));
    let stepped = walkPastForTests(eve);
    for (let g = 0; g < 60 && stepped.clock.day < skipped.clock.day; g++) stepped = advanceDayFlow(stepped);
    expect(stepped.squad).toEqual(skipped.squad);
    expect(trainingOf(stepped)).toEqual(trainingOf(skipped));
  });

  it("changing the week midway keeps what was earned", () => {
    const mid = playTo(setTrainingPackageFlow(createCareerSave(INPUT, 36_003), DEV).save, 15);
    const lighter = setTrainingPackageFlow(mid, pkgOf(["style", "rest", "plays", "develop", "rest"], "light")).save;
    expect(lighter.squad).toEqual(mid.squad);
    expect(trainingOf(lighter).plan!.package).toMatchObject({ objective: "recovery", workload: "light" });
    // Null goes back to the standard week, never to nothing.
    const standard = setTrainingPackageFlow(mid, null).save;
    expect(standard.squad).toEqual(mid.squad);
    expect(trainingOf(standard).plan).toMatchObject({ author: "base" });
    expect(trainingOf(standard).plan!.package!.week).toHaveLength(5);
  });
});

describe("rc.36 T2 — a signing joins the running cycle; an unknown phase is read after a few training days", { timeout: 120_000 }, () => {
  function signKid(save0: CareerSave): { save: CareerSave; id: string } {
    const save = { ...structuredClone(save0), reputation: 60 };
    save.finances = { ...save.finances, balance: 2_000_000 };
    const reserve = save.squad.find((p) => !save.starterIds.includes(p.id));
    for (const id of save.world.freeAgentIds.filter((x) => x.startsWith("fic:"))) {
      const res = signPlayerFlow(save, id, { lengthSeasons: 1, releaseId: save.squad.length >= 4 ? reserve?.id : undefined });
      if (!res.error) return { save: res.save, id };
    }
    throw new Error("no free agent signed");
  }

  it("he is in the plan the day he signs (a summary line), trains its package from his first session and is filed with it", () => {
    const pkg = setTrainingPackageFlow(createCareerSave(INPUT, 36_005), DEV).save;
    const { save, id } = signKid(playTo(pkg, 4));
    const plan = trainingOf(save).plan!;
    expect(plan.players[id]).toMatchObject({ joinedDay: save.clock.day, sessions: 0 });
    expect(plan.notes.some((n) => n.key === "joined")).toBe(true);
    expect(projectTrainingPackage(save, plan.package).players.some((p) => p.id === id)).toBe(true);
    const later = playTo(save, 29);
    const row = trainingOf(later).history[0].players.find((p) => p.id === id);
    expect(row).toMatchObject({ joined: true });
    expect(row!.sessions).toBeGreaterThan(0);
  });

  it(`a "?" phase reads after CAREER_PLAN.phaseRevealDays training days, with a feed line — never earlier`, () => {
    const { save, id } = signKid(createCareerSave(INPUT, 36_006));
    const kid = () => save.squad.find((p) => p.id === id)!;
    expect(kid().scoutLevel).toBeLessThan(CAREER_SCOUT.phaseRevealLevel);
    expect(squadPhaseLevelOf(kid())).toBeLessThan(CAREER_SCOUT.phaseRevealLevel);
    let s = save;
    let days = 0;
    for (let guard = 0; guard < 30 && days < CAREER_PLAN.phaseRevealDays; guard++) {
      const before = (s.squad.find((p) => p.id === id)?.phaseDays ?? 0) as number;
      s = step(s);
      const p = s.squad.find((x) => x.id === id)!;
      if ((p.phaseDays ?? 0) > before) days += 1;
      if (days < CAREER_PLAN.phaseRevealDays) expect(squadPhaseLevelOf(p)).toBeLessThan(CAREER_SCOUT.phaseRevealLevel);
    }
    const p = s.squad.find((x) => x.id === id) as SquadPlayer;
    expect(p.phaseDays).toBe(CAREER_PLAN.phaseRevealDays);
    expect(squadPhaseLevelOf(p)).toBe(CAREER_SCOUT.phaseRevealLevel);
    expect(p.scoutLevel).toBeLessThan(CAREER_SCOUT.phaseRevealLevel); // the potential band is not narrowed for free
    expect(s.mail.some((n) => n.titleKey === "phaseRead" && n.params?.player === p.name)).toBe(true);
    // One more day changes nothing (no second line).
    const lines = s.mail.filter((n) => n.titleKey === "phaseRead").length;
    expect(playTo(s, s.clock.day + 3).mail.filter((n) => n.titleKey === "phaseRead").length).toBe(lines);
  });
});

describe("rc.36 T2 — an rc.35 save with a running 14-day cycle converts cleanly", { timeout: 120_000 }, () => {
  /** An rc.35 shape: the 14-day plan running (no hold fields), its filed 14-day summaries, the "season:index" seen key. */
  function asRc35(save: CareerSave, plan: { startDay: number; endDay: number; periodIndex: number }, filed: TrainingSummary[], seen: string): CareerSave {
    const old = structuredClone(save);
    const t = old.training!;
    Object.assign(t.plan!, plan);
    for (const e of Object.values(t.plan!.players)) {
      delete e.held;
      delete e.cycleGain;
    }
    t.history = filed;
    t.reportSeen = seen;
    return old;
  }

  function summaryFor(save: CareerSave, periodIndex: number, startDay: number, endDay: number): TrainingSummary {
    return {
      seasonIndex: 0,
      periodIndex,
      startDay,
      endDay,
      package: DEV,
      author: "user",
      players: save.squad.map((p) => ({ id: p.id, name: p.name, before: p.overall, after: p.overall, attrs: {}, sessions: 0, scrims: 0, series: 0, seriesGain: 0, coachShare: 0, declined: 0, wear: 0 })),
      scrims: {},
      chemStart: 0,
      chemEnd: 0,
      coaches: [],
      notes: [],
    };
  }

  it("a cycle on rc.35's second half (days 15–28) runs to its end; the 28-day grid follows with no index clash and no old report popping", () => {
    const now = playTo(setTrainingPackageFlow(createCareerSave(INPUT, 36_007), DEV).save, 20);
    const old = asRc35(now, { startDay: 15, endDay: 28, periodIndex: 1 }, [summaryFor(now, 0, 1, 14)], "0:0");
    const loaded = reload(old);
    const t = trainingOf(loaded);
    expect(t.reportSeen).toBe(reportKeyOf({ seasonIndex: 0, startDay: 1 }));
    expect(t.plan).toMatchObject({ startDay: 15, endDay: 28, periodIndex: 1 });
    expect(trainingReportOf(loaded)).toBeNull();
    expect(reload(loaded)).toEqual(loaded); // idempotent
    // Its end: filed (its report shows, once), then the grid's period 2 (days 29–56) opens on the same week.
    const end = playTo(loaded, 29);
    expect(trainingOf(end).history[0]).toMatchObject({ startDay: 15, periodIndex: 1 });
    expect(trainingReportOf(end)).toMatchObject({ startDay: 15 });
    expect(trainingOf(end).plan).toMatchObject({ startDay: 29, endDay: 56, periodIndex: 1, package: DEV });
    // The grid's period with the same index is filed too (rc.35 keyed by index would have dropped it).
    const next = playTo(setTrainingPackageFlow(end, DEV).save, 57);
    const filed = trainingOf(next).history.map((h) => `${h.startDay}-${h.endDay}`);
    expect(filed.slice(0, 3)).toEqual(["29-56", "15-28", "1-14"]);
    expect(trainingReportOf(next)).toMatchObject({ startDay: 29 });
  });

  it("a cycle on rc.35's first half (days 1–14) runs to day 14; the grid's period then runs from day 15 and both are filed", () => {
    const now = playTo(setTrainingPackageFlow(createCareerSave(INPUT, 36_008), DEV).save, 10);
    const old = asRc35(now, { startDay: 1, endDay: 14, periodIndex: 0 }, [], "");
    const loaded = reload(old);
    const at15 = playTo(loaded, 15);
    expect(trainingOf(at15).history[0]).toMatchObject({ startDay: 1, endDay: 14, periodIndex: 0 });
    expect(trainingOf(at15).plan).toMatchObject({ startDay: 15, endDay: 28, periodIndex: 0, package: DEV });
    const at29 = playTo(setTrainingPackageFlow(at15, DEV).save, 29);
    expect(trainingOf(at29).history.map((h) => h.startDay).slice(0, 2)).toEqual([15, 1]);
    expect(trainingOf(at29).plan).toMatchObject({ startDay: 29, periodIndex: 1 });
  });
});

describe("rc.36 T2 — Heavy and Hard raise the absence risk, modestly and additively", { timeout: 120_000 }, () => {
  it("each adds a little to a period, both together more, inside the +4 cap; an easy scrim never cancels a heavy load", () => {
    const start = createCareerSave(INPUT, 36_009);
    const pts = (workload: TrainingPackage["workload"], level: ScrimLevel, scrims = true) => {
      const s = setTrainingPackageFlow(start, pkgOf(["develop", scrims ? "scrim" : "style", scrims ? "scrim" : "plays", "style", "develop"], workload, level)).save;
      return Math.round(wearUnavailabilityAddOf(s) * 1000) / 10;
    };
    const cap = CAREER_PLAN.wear.chanceMax * 100;
    expect(pts("normal", "even")).toBe(0);
    expect(pts("normal", "even", false)).toBe(0);
    const heavy = pts("heavy", "even");
    const hard = pts("normal", "hard");
    const both = pts("heavy", "hard");
    expect(heavy).toBeGreaterThanOrEqual(1.2);
    expect(heavy).toBeLessThanOrEqual(2.5);
    expect(hard).toBeGreaterThanOrEqual(1.2);
    expect(hard).toBeLessThanOrEqual(2.5); // rc.35: Hard alone hit the cap
    expect(both).toBeGreaterThan(Math.max(heavy, hard));
    expect(both).toBeLessThanOrEqual(cap);
    const heavyEasy = pts("heavy", "easy");
    expect(heavyEasy).toBeGreaterThan(0); // rc.35: 0
    expect(heavyEasy).toBeLessThan(heavy);
    expect(pts("light", "hard")).toBeLessThan(hard);
    // R471: a rest day takes wear off.
    const rested = setTrainingPackageFlow(start, pkgOf(["develop", "scrim", "scrim", "style", "rest"], "heavy", "hard")).save;
    expect(Math.round(wearUnavailabilityAddOf(rested) * 1000) / 10).toBeLessThan(both);
  });
});

describe("rc.36 T2 — HQ's green bar fills only toward the next point the card prints", () => {
  it("progress runs 0 → 1 from the last shown overall to the next one and resets as the number ticks up", () => {
    const save = createCareerSave(INPUT, 36_010);
    const p0 = save.squad[0];
    const ctx = { seasonIndex: 0, coachOverall: null, gearBonus: 0, trainingWeekBonus: false, model: 2, day: 10, careerSeed: save.careerSeed };
    const at = (overall: number) => trainingEta({ ...p0, overall, potential: 95, gainedThisSeason: 0, gainedThisSplit: 0 }, ctx);
    // 78.6 prints 79: the bar leads to 80 (lands at 79.5) — 0.1 of the way.
    expect(at(78.6)).toMatchObject({ nextPoint: 80 });
    expect(at(78.6).progress).toBeCloseTo(0.1, 5);
    expect(at(78.6).toNext).toBeCloseTo(0.9, 5);
    // 78.4 prints 78: the bar leads to 79 — 0.9 of the way.
    expect(at(78.4)).toMatchObject({ nextPoint: 79 });
    expect(at(78.4).progress).toBeCloseTo(0.9, 5);
    // The tick to a new printed point resets it.
    expect(at(78.5).progress).toBeCloseTo(0, 5);
    expect(at(78.5).nextPoint).toBe(80);
    expect(at(79.49).progress).toBeGreaterThan(0.98);
  });
});

describe("rc.36 T2 — the arc bot trains as its players would (no measurement drops the week)", { timeout: 300_000 }, () => {
  it("a week runs in every period, for every kind of manager", () => {
    const share = (policy: "autopilot" | "delegator" | "trainer") => {
      const career = playArcCareer({ region: "EU", difficulty: "normal", policy, seed: 36_011, seasons: 1 });
      expect(career.softlock).toBeNull();
      const objectives = career.seasons[0].training?.objectives ?? [];
      expect(objectives.length).toBe(periodsInSeason);
      return objectives.filter((o) => o !== "base").length / objectives.length;
    };
    const periodsInSeason = 8;
    expect(share("autopilot")).toBe(1);
    expect(share("delegator")).toBe(1);
    expect(share("trainer")).toBe(1);
  });
});
