/** R470: the game plan on a career save — a new club's, setting it, an event in progress, and a save from before it. */
import { describe, expect, it } from "vitest";
import { STYLE_KEYS } from "@/engine/career/styles";
import type { CareerSave } from "@/engine/career/types";
import { advanceDayFlow, createCareerSave, migrateSaveToV5, resolveInsertFlow, startEvent, type CreateCareerInput } from "./careerFlow";
import { walkPastForTests } from "./careerClockForTests";
import { squadPlanFitOf, trainingOf } from "./careerTraining";
import { coachAdaptsOf, reseedGamePlan, setGamePlanFlow } from "./gamePlanFlow";

const INPUT: CreateCareerInput = {
  identity: { orgName: "Plan Org", abbrev: "PLN", managerName: "Bot", country: "BR", region: "SAM", crestId: "shield", colors: { primary: "#f97316", secondary: "#fde68a" }, buffType: "consistency" },
  difficulty: "normal",
  prefs: { autoEnterUnofficials: true },
  rosterKey: "balanced",
};
const reload = (s: CareerSave): CareerSave => migrateSaveToV5(JSON.parse(JSON.stringify(s)))!;

/** Walks to the first event of the club and opens it. */
function firstEvent(input: CareerSave): CareerSave {
  let save = input;
  for (let g = 0; g < 60; g++) {
    if (save.pendingInsert?.day === save.clock.day) save = resolveInsertFlow(save, "b").save;
    if (save.pendingEventDef?.day === save.clock.day) return startEvent(save, true);
    save = advanceDayFlow(walkPastForTests(save));
  }
  throw new Error("no event");
}

describe("the game plan on a save (R470)", () => {
  it("a new club has one, its squad knows part of it, and a reload changes nothing", () => {
    const save = createCareerSave(INPUT, 47_001);
    expect(save.identity.gamePlan).toBeDefined();
    expect(coachAdaptsOf(save)).toBe(true);
    for (const p of save.squad) for (const key of STYLE_KEYS) expect(p.styleKnow![key]).toBeGreaterThan(0);
    expect(reload(save).identity).toEqual(save.identity);
    expect(reload(save).squad).toEqual(save.squad);
  });

  it("creating a career leaves the caller's identity alone, so the next one gets its own plan", () => {
    createCareerSave(INPUT, 47_001);
    expect(INPUT.identity).not.toHaveProperty("gamePlan");
  });

  it("sets one axis at a time, refuses nonsense, and what the squad knows stays", () => {
    const save = createCareerSave(INPUT, 47_002);
    const was = save.identity.gamePlan!;
    const game = was.game === "pressure" ? "counter" : "pressure";
    const res = setGamePlanFlow(save, { game });
    expect(res.error).toBeUndefined();
    expect(res.save.identity.gamePlan).toEqual({ ...was, game });
    expect(res.save.squad).toEqual(save.squad);
    expect(squadPlanFitOf(res.save).game).toBeLessThan(squadPlanFitOf(save).game);
    expect(setGamePlanFlow(save, { ...was }).save).toBe(save);
    expect(setGamePlanFlow(save, { game: "tikitaka" as never }).error).toBe("invalid");
    const kept = setGamePlanFlow(save, { adapt: false }).save;
    expect(coachAdaptsOf(kept)).toBe(false);
    expect(kept.identity.gamePlan).toMatchObject(was);
  });

  it("a week the staff plans answers a new plan at once; the manager's own week is left alone", () => {
    const save = createCareerSave({ ...INPUT, difficulty: "easy" }, 47_003);
    expect(trainingOf(save).plan!.author).toBe("auto");
    const was = save.identity.gamePlan!;
    const game = was.game === "pressure" ? "counter" : "pressure";
    const next = setGamePlanFlow(save, { game }).save;
    const styleDays = (s: CareerSave) => trainingOf(s).plan!.package!.week!.filter((x) => x === "style").length;
    expect(styleDays(next)).toBeGreaterThanOrEqual(styleDays(save));
    const own = createCareerSave({ ...INPUT, difficulty: "hard" }, 47_003);
    expect(trainingOf(setGamePlanFlow(own, { game }).save).plan!.package).toEqual(trainingOf(own).plan!.package);
  });

  it("an event in progress plays the new plan from the next series on", () => {
    const save = firstEvent(createCareerSave(INPUT, 47_004));
    const mine = save.activeEvent!.tournament.teams.user.style;
    if (!mine) return; // styles off in this build
    expect([mine.game.natural, mine.plays.natural]).toEqual([save.identity.gamePlan!.game, save.identity.gamePlan!.plays]);
    const game = mine.game.natural === "pressure" ? "counter" : "pressure";
    const next = setGamePlanFlow(save, { game }).save;
    expect(next.activeEvent!.tournament.teams.user.style!.game.natural).toBe(game);
  });

  it("a save from before R470 gets a plan and its squad knows it; loading twice changes nothing", () => {
    const old = structuredClone(createCareerSave(INPUT, 47_005)) as CareerSave;
    delete old.identity.gamePlan;
    for (const p of old.squad) delete p.styleKnow;
    old.clubPrep = { seasonIndex: 0, week: 1, focus: "sharpen", style: "counter" } as unknown as CareerSave["clubPrep"];
    const loaded = reload(old);
    expect(loaded.identity.gamePlan).toBeDefined();
    expect(loaded.squad.every((p) => p.styleKnow)).toBe(true);
    expect(loaded.squad.map((p) => p.overall)).toEqual(old.squad.map((p) => p.overall));
    expect(loaded.clubPrep).toEqual({ seasonIndex: 0, week: 1 });
    expect(reload(loaded)).toEqual(loaded);
  });

  it("a manager who moves club takes over the new squad's own plan", () => {
    const save = createCareerSave(INPUT, 47_006);
    const moved = structuredClone(setGamePlanFlow(save, { game: save.identity.gamePlan!.game === "pressure" ? "counter" : "pressure" }).save);
    reseedGamePlan(moved);
    expect(moved.identity.gamePlan).toEqual(save.identity.gamePlan);
  });
});
