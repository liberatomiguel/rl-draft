/** R470: the club's game plan and how its players learn it (career/gamePlan.ts). */
import { describe, expect, it } from "vitest";
import { CAREER_GAME_PLAN as GP } from "@/config/balance";
import type { StatKey, StylePick } from "../types";
import { clubStyleOf, gamePlanOf, learnDay, learnSeries, planFitOf, planFocusFor, playerFits, playerKnow, seededKnow, seedGamePlan, squadLeanOf } from "./gamePlan";
import { STYLE_KEYS, styleWeightsOf } from "./styles";
import type { CareerIdentity, SquadPlayer } from "./types";

const ZERO: Record<StatKey, number> = { offense: 0, defense: 0, mechanics: 0, consistency: 0, experience: 0, clutch: 0 };
const player = (id: string, over: Partial<SquadPlayer> = {}): SquadPlayer => ({ id, name: id, overall: 84, archetype: "allround", attrOffsets: { ...ZERO }, ...over }) as SquadPlayer;
const PLAN: StylePick = { game: "pressure", plays: "passing" };
const FULL = { game: 1, plays: 0 };

describe("the club's game plan (R470)", () => {
  it("a career without one plays what its three best lean to; the plan set wins over the lean", () => {
    const wall = (id: string, overall: number) => player(id, { overall, archetype: "anchor", attrOffsets: { ...ZERO, defense: 6 } });
    const squad = [wall("a", 88), wall("b", 87), wall("c", 86), player("kid", { overall: 60, archetype: "mechanical" })];
    expect(squadLeanOf(squad).game).toBe("counter");
    expect(gamePlanOf({}, squad)).toEqual(squadLeanOf(squad));
    expect(gamePlanOf({ gamePlan: PLAN }, squad)).toEqual(PLAN);
  });

  it("seeds a plan once, and a squad that knows it as well as its coach drills it", () => {
    const save = { identity: {} as CareerIdentity, squad: [player("a"), player("b"), player("c")] };
    seedGamePlan(save, 0.8);
    const plan = save.identity.gamePlan!;
    expect(plan).toBeDefined();
    expect(save.squad[0].styleKnow).toEqual(seededKnow(plan, 0.8));
    const again = structuredClone(save);
    seedGamePlan(again, 0.1);
    expect(again).toEqual(save);
    expect(seededKnow(plan, 0.9)[plan.game]).toBeGreaterThan(seededKnow(plan, 0.2)[plan.game]);
    const other = STYLE_KEYS.find((k) => k !== plan.game && k !== plan.plays)!;
    expect(seededKnow(plan, 0.8)[other]).toBeLessThan(seededKnow(plan, 0.8)[plan.game]);
  });

  it("a player who has never trained here brings a little of the styles he leans to", () => {
    const p = player("new", { archetype: "playmaker" });
    expect(playerKnow(p, "pressure")).toBe(GP.signingKnow.lean);
    expect(playerKnow(p, "counter")).toBe(GP.signingKnow.other);
  });

  it("the side's proficiency is the fielded trio's average in what the plan says", () => {
    const know = (v: number) => Object.fromEntries(STYLE_KEYS.map((k) => [k, v])) as SquadPlayer["styleKnow"];
    const trio = [player("a", { styleKnow: know(1) }), player("b", { styleKnow: know(1) }), player("c", { styleKnow: know(0) })];
    const fit = planFitOf(trio, { gamePlan: PLAN });
    expect(fit.game).toBeCloseTo((1 + 1 + playerFits(trio[2]).pressure) / 3, 3);
    expect(clubStyleOf(trio, { gamePlan: PLAN }).plays.natural).toBe("passing");
  });

  it("a session teaches its half of the plan and the rest fades, the styles not set faster", () => {
    const p = player("a", { styleKnow: seededKnow(PLAN, 0.5) });
    const after = learnDay(p, PLAN, FULL, 1);
    expect(after.pressure).toBeGreaterThan(playerKnow(p, "pressure"));
    const drop = (k: "passing" | "counter") => 1 - after[k] / playerKnow(p, k);
    expect(drop("passing")).toBeCloseTo(GP.learn.forgetSet, 3);
    expect(drop("counter")).toBeCloseTo(GP.learn.forgetOther, 2);
    expect(learnDay(p, PLAN, FULL, 1.5).pressure).toBeGreaterThan(after.pressure);
  });

  it("weekly sessions bring a squad to a level and hold it there; a new style takes weeks, not a season", () => {
    let p = player("a", { styleKnow: seededKnow({ game: "counter", plays: "passing" }, 0.5) });
    const weeks: number[] = [];
    for (let w = 0; w < 24; w++) {
      for (let d = 0; d < 5; d++) p = { ...p, styleKnow: learnDay(p, PLAN, d === 1 ? FULL : d === 4 ? { game: 0.9, plays: 0 } : { game: 0, plays: 0 }, 1) };
      weeks.push(playerFits(p).pressure);
    }
    const fluentAt = weeks.findIndex((f) => f >= GP.levels[1]) + 1;
    expect(fluentAt).toBeGreaterThan(1);
    expect(fluentAt).toBeLessThanOrEqual(8);
    expect(weeks.at(-1)! - weeks.at(-4)!).toBeLessThan(0.03);
    for (let i = 1; i < weeks.length; i++) expect(weeks[i]).toBeGreaterThanOrEqual(weeks[i - 1] - 1e-4);
  });

  it("official series teach the plan by playing it, and nothing else", () => {
    const p = player("a", { styleKnow: seededKnow(PLAN, 0.5) });
    const after = learnSeries(p, PLAN, 4);
    expect(after.pressure!).toBeGreaterThan(p.styleKnow!.pressure!);
    expect(after.passing!).toBeGreaterThan(p.styleKnow!.passing!);
    expect(after.counter).toBe(p.styleKnow!.counter);
    expect(learnSeries(p, PLAN, 0)).toEqual(p.styleKnow);
  });

  it("the staff works on an attribute the plan asks for, never one already full", () => {
    const asks = (k: StatKey) => styleWeightsOf("pressure")[k] + styleWeightsOf("passing")[k];
    const pick = planFocusFor(player("a"), PLAN);
    expect(asks(pick)).toBeGreaterThan(0);
    const full = player("a", { attrOffsets: { ...ZERO, [pick]: 99 } });
    expect(planFocusFor(full, PLAN)).not.toBe(pick);
  });
});
