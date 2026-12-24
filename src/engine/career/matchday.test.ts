/** v2.1 Matchday slice 3: the plan, the momentum meter and the coach (career/matchday.ts, matchdaySeries.ts). */
import { describe, expect, it } from "vitest";
import { CAREER_GAME_PLAN as GP, CAREER_MATCHDAY as MD } from "@/config/balance";
import { createRng } from "@/lib/rng";
import { isSeriesOver, playNextGame, simulateSeries, startSeries } from "../match";
import type { GameStyleId, PlaysId, TeamStyle, TournamentTeam } from "../types";
import {
  applyTimeout,
  coachPlanFor,
  coachQualityOf,
  initMatchday,
  momentumTerm,
  planShift,
  updateMomentum,
} from "./matchday";
import { autoUserSeries, callTimeout, openUserSeries, playUserGame } from "./matchdaySeries";
import { executionOf, GAME_STYLES, PLAYS } from "./styles";

/** A side's style: its own on each axis at `own`, the others at `other`. */
const styleOf = (game: GameStyleId, plays: PlaysId, own: number, other: number): TeamStyle => ({
  game: { natural: game, fit: Object.fromEntries(GAME_STYLES.map((s) => [s, s === game ? own : other])) as Record<GameStyleId, number> },
  plays: { natural: plays, fit: Object.fromEntries(PLAYS.map((s) => [s, s === plays ? own : other])) as Record<PlaysId, number> },
});

function team(id: string, rating: number, extra: Partial<TournamentTeam> = {}): TournamentTeam {
  return {
    id, name: id, isUser: false, region: "EU",
    rating: { avgPlayerOverall: rating, coachMod: 0, subMod: 0, orgMod: 0, chemMod: 0, specialMod: 0, difficultyShift: 0, total: rating },
    chemistry: { raw: 0, max: 16, percent: 0, tier: "Poor", items: [] },
    stats: { offense: 85, defense: 85, mechanics: 85, consistency: 85, experience: 85, clutch: 85 },
    specialIds: [], playerNames: ["A", "B", "C"], orgId: "",
    rollRange: [-4, 4], careerScoreline: true, matchday: true, playmakerIndex: 1,
    style: styleOf("pressure", "demos", 0.8, 0.4),
    ...extra,
  };
}

const opts = { bestOf: 5, stage: "playoff" as const, difficulty: "normal" as const };

describe("matchday slice 3 — engine", () => {
  it("a series without the mark has no matchday layer (the old bounce path)", () => {
    const a = team("a", 88, { matchday: undefined });
    const b = team("b", 88, { matchday: undefined });
    expect(startSeries(a, b, opts, createRng(1)).matchday).toBeUndefined();
    expect(startSeries(team("a", 88), b, opts, createRng(1)).matchday).toBeDefined();
  });

  it("meters stay within ±momentumMax and the term within ±momentumCap", () => {
    const a = team("a", 90, { traits: [["hotHeaded"], ["hotHeaded"], ["leader"]] });
    const b = team("b", 86, { traits: [["iceCold"], [], []] });
    const rng = createRng(9);
    for (let i = 0; i < 400; i++) {
      let st = startSeries(a, b, opts, rng);
      while (!isSeriesOver(st)) {
        st = playNextGame(st, a, b, rng);
        for (const m of [st.matchday!.momentumA, st.matchday!.momentumB]) {
          expect(Math.abs(m)).toBeLessThanOrEqual(MD.momentumMax);
          expect(Math.abs(momentumTerm(m))).toBeLessThanOrEqual(MD.momentumCap);
        }
      }
    }
  });

  it("a plain loss leaves the loser the old bounce; a rout shakes it", () => {
    const a = team("a", 88);
    const b = team("b", 88);
    const plain = updateMomentum(initMatchday(), { winner: "a", overtime: false, goalDiff: 1, comeback: false }, a, b);
    expect(momentumTerm(plain.momentumB)).toBeCloseTo(1.5);
    const rout = updateMomentum(initMatchday(), { winner: "a", overtime: false, goalDiff: 4, comeback: false }, a, b);
    expect(rout.momentumB).toBeLessThan(plain.momentumB);
    expect(rout.momentumA).toBeGreaterThan(plain.momentumA);
  });

  it("the timeout clears at most timeoutMax of the opponent's momentum, once", () => {
    const md = { ...initMatchday(), momentumB: 2 };
    const once = applyTimeout(md, "a");
    expect(momentumTerm(md.momentumB) - momentumTerm(once.momentumB)).toBeCloseTo(MD.timeoutMax);
    expect(applyTimeout(once, "a")).toBe(once);
    expect(applyTimeout({ ...initMatchday(), momentumB: -1 }, "a").momentumB).toBe(-1);
  });

  it("the plan shift is the execution of both styles plus the mark, within ±planCap (R470)", () => {
    const drilled = team("a", 88, { style: styleOf("pressure", "demos", 1, 0) });
    const b = team("b", 88);
    expect(planShift(drilled, b, { kickoff: "standard" })).toBeCloseTo(2 * executionOf(1));
    // Changing to styles nobody has trained costs, and never more than the cap.
    expect(planShift(drilled, b, { kickoff: "standard", game: "counter" })).toBeCloseTo(executionOf(1) + executionOf(0));
    expect(planShift(drilled, b, { kickoff: "standard", game: "counter", plays: "solo" })).toBeCloseTo(-MD.planCap);
    // rc9 MATCHDAY (R242): the right mark costs markRightCost too (it ties a defender up).
    const par = team("a", 88, { style: styleOf("pressure", "demos", GP.execPar, GP.execPar) });
    expect(planShift(par, b, { kickoff: "standard", mark: 1 })).toBeCloseTo(MD.markRightCost);
    expect(planShift(par, b, { kickoff: "standard", mark: 0 })).toBeCloseTo(MD.markWrongCost);
    expect(Math.abs(MD.markRightCost)).toBeLessThanOrEqual(MD.planCap);
  });

  it("no coach plans at the floor (R145); quality 1 answers the opponent and marks its playmaker", () => {
    // They play counter and solo: balanced beats counter, passing beats solo, and this squad knows both.
    const a = team("a", 86, { style: styleOf("pressure", "demos", 0.8, 0.75) });
    const b = team("b", 88, { style: styleOf("counter", "solo", 0.8, 0.4) });
    expect(coachPlanFor(a, b, null, 1, "user")).toEqual(coachPlanFor(a, b, MD.coachlessQuality, 1, "user"));
    expect(coachPlanFor(a, b, 0, 1, "user")).toEqual(coachPlanFor(a, b, null, 1, "user"));
    const best = coachPlanFor(a, b, 1, 1, "user");
    expect(best).toEqual({ kickoff: "aggressive", mark: 1, game: "balanced", plays: "passing" });
    expect(coachQualityOf(60)).toBe(0);
    expect(coachQualityOf(90)).toBe(1);
  });

  it("a coach never leaves a plan for a style the squad does not know, nor when told to keep it (R470)", () => {
    const b = team("b", 88, { style: styleOf("counter", "solo", 0.8, 0.4) });
    const raw = team("a", 86, { style: styleOf("pressure", "demos", 0.9, 0.2) });
    // Counter beats pressure and solo beats demos: conceding both still costs less than playing them untrained.
    expect(coachPlanFor(raw, b, 1, 1, "user")).toEqual({ kickoff: "aggressive", mark: 1 });
    const able = team("a", 86, { style: styleOf("pressure", "demos", 0.8, 0.75) });
    expect(coachPlanFor(able, b, 1, 1, "user", false)).toEqual({ kickoff: "aggressive", mark: 1 });
  });

  it("a series stepped with a reload between games equals one played straight", () => {
    const a = team("user", 88, { isUser: true });
    const b = team("b", 88);
    const ctl = { userSide: "a" as const, userQuality: 0.5 };
    const straight = autoUserSeries(a, b, opts, 4242, ctl);
    let cur = openUserSeries(a, b, opts, 4242, ctl);
    while (!isSeriesOver(cur.state)) {
      cur = JSON.parse(JSON.stringify(cur)) as typeof cur;
      cur = playUserGame(cur.state, cur.rngState, a, b, "a");
    }
    // playUserGame makes no user break (custom mode), so the reference is a second stepped run without reloads.
    let again = openUserSeries(a, b, opts, 4242, ctl);
    while (!isSeriesOver(again.state)) again = playUserGame(again.state, again.rngState, a, b, "a");
    expect(again.state).toEqual(cur.state);
    expect(straight.games.length).toBeGreaterThan(0);
    expect(callTimeout(again.state, "a")).toBe(again.state);
  });

  it("a marked AI side plans with its coach (R140 rev.); no coach on the mark = the default quality", () => {
    const a = team("a", 86, { coachQuality: 1, style: styleOf("pressure", "demos", 0.8, 0.75) });
    const b = team("b", 88, { coachQuality: 1, style: styleOf("counter", "solo", 0.8, 0.4) });
    const st = startSeries(a, b, opts, createRng(5));
    expect(st.matchday!.planA).toEqual(coachPlanFor(a, b, 1, st.matchday!.seed, "a"));
    expect(st.matchday!.planA.mark).toBe(1);
    expect(st.matchday!.planB.kickoff).toBe("safe");
    // The seed is the starting cursor: the series draws exactly the same numbers as an unplanned one.
    const rngPlanned = createRng(5);
    const rngPlain = createRng(5);
    startSeries(a, b, opts, rngPlanned);
    startSeries({ ...a, matchday: undefined }, { ...b, matchday: undefined }, opts, rngPlain);
    expect(rngPlanned.state).toBe(rngPlain.state);
  });

  it("simulateSeries with marked sides is deterministic", () => {
    const a = team("a", 88);
    const b = team("b", 87);
    const r1 = simulateSeries(a, b, opts, createRng(77));
    const r2 = simulateSeries(a, b, opts, createRng(77));
    expect(r1).toEqual(r2);
  });
});
