/** R471: the training week (career/trainingWeek.ts): what a week is, how an old package reads as one, what a coach plans. */
import { describe, expect, it } from "vitest";
import { CAREER_WEEK as W } from "@/config/balance";
import type { TrainingSession } from "./types";
import { cleanWeek, coachWeekFor, countOf, DEFAULT_WEEK, objectiveOfWeek, repeatShareOn, sameWeek, scrimDaysOfWeek, sessionOn, SESSIONS, sessionsFor, WEEK_LENGTH, weekFromPackage, type CoachWeekInput, TRAINING_FOCUSES, weekOfFocus } from "./trainingWeek";

const input = (over: Partial<CoachWeekInput> = {}): CoachWeekInput => ({ gameFit: 0.75, playsFit: 0.8, tired: false, bigEvent: false, prep: null, ...over });

describe("the training week (R471)", () => {
  it("is five known sessions, Monday to Friday; the weekend has none", () => {
    expect(DEFAULT_WEEK).toHaveLength(WEEK_LENGTH);
    expect(cleanWeek([...DEFAULT_WEEK])).toEqual([...DEFAULT_WEEK]);
    expect(cleanWeek(DEFAULT_WEEK.slice(1))).toBeNull();
    expect(cleanWeek(["develop", "develop", "develop", "develop", "nap"])).toBeNull();
    expect(cleanWeek(undefined)).toBeNull();
    expect(sessionOn(DEFAULT_WEEK, 1)).toBe(DEFAULT_WEEK[0]);
    expect(sessionOn(DEFAULT_WEEK, 6)).toBeNull();
    expect(sessionsFor(true)).toEqual(SESSIONS);
    expect(sessionsFor(false)).not.toContain("study");
  });

  it("the standard week trains growth and both halves of the game plan", () => {
    for (const kind of ["develop", "style", "plays"] as const) expect(countOf(DEFAULT_WEEK, kind)).toBeGreaterThan(0);
  });

  it("repeating a session lands less each time", () => {
    const week: TrainingSession[] = ["develop", "style", "develop", "develop", "style"];
    expect([1, 3, 4].map((d) => repeatShareOn(week, d))).toEqual(W.repeatShare.slice(0, 3));
    expect([2, 5].map((d) => repeatShareOn(week, d))).toEqual(W.repeatShare.slice(0, 2));
  });

  it("reads scrims and what the week is mostly for", () => {
    expect(scrimDaysOfWeek(["scrim", "develop", "scrim", "style", "plays"])).toEqual([1, 3]);
    expect(objectiveOfWeek(["rest", "develop", "develop", "rest", "plays"])).toBe("recovery");
    expect(objectiveOfWeek(["develop", "develop", "style", "scrim", "plays"])).toBe("development");
    expect(objectiveOfWeek(["style", "develop", "style", "scrim", "plays"])).toBe("preparation");
  });

  it("turns a 28-day package into its week, with the scrims it asked for (two at most)", () => {
    for (const objective of ["development", "preparation", "recovery"] as const) {
      for (const scrimsPerWeek of [0, 1, 2, 3]) {
        const week = weekFromPackage({ objective, scrimsPerWeek });
        expect(cleanWeek(week)).toEqual(week);
        if (objective === "development") expect(countOf(week, "scrim")).toBe(Math.min(2, scrimsPerWeek));
        else expect(countOf(week, "scrim")).toBeLessThanOrEqual(2);
      }
    }
  });

  it("a coach works on the half the squad knows least, goes back to growth once it knows both, and rests a worn squad", () => {
    expect(coachWeekFor(input())).toEqual([...W.default]);
    const raw = coachWeekFor(input({ gameFit: 0.4, playsFit: 0.7 }));
    expect(countOf(raw, "style")).toBe(countOf(W.default, "style") + 1);
    const rawPlays = coachWeekFor(input({ gameFit: 0.7, playsFit: 0.4 }));
    expect(countOf(rawPlays, "plays")).toBe(countOf(W.default, "plays") + 1);
    const fluent = coachWeekFor(input({ gameFit: 0.95, playsFit: 0.9 }));
    expect(countOf(fluent, "develop")).toBe(countOf(W.default, "develop") + 1);
    expect(coachWeekFor(input({ tired: true }))).toContain("rest");
    expect(coachWeekFor(input({ prep: "study" }))[0]).toBe("study");
    expect(coachWeekFor(input({ prep: "rest" }))).toContain("rest");
    for (const w of [raw, rawPlays, fluent]) expect(cleanWeek(w)).toEqual(w);
  });

  it("R472: a focus leans the coach's week and still leaves him the rest day, the study and the big event", () => {
    const fits = [[0.4, 0.7], [0.75, 0.75], [0.95, 0.9]] as const;
    for (const [gameFit, playsFit] of fits) {
      const at = (over: Partial<Parameters<typeof coachWeekFor>[0]>) => coachWeekFor(input({ gameFit, playsFit, ...over }));
      const count = (focus: "growth" | "balanced" | "plan", s: "develop" | "style" | "plays") => countOf(at({ focus }), s);
      expect(at({ focus: "balanced" })).toEqual(at({}));
      expect(count("growth", "develop")).toBe(3);
      expect(count("plan", "develop")).toBeLessThan(count("growth", "develop"));
      expect(count("plan", "style") + count("plan", "plays")).toBeGreaterThan(count("growth", "style") + count("growth", "plays"));
      for (const focus of TRAINING_FOCUSES) {
        expect(cleanWeek(at({ focus }))).not.toBeNull();
        expect(at({ focus, tired: true })).toContain("rest");
        expect(at({ focus, prep: "study" })[0]).toBe("study");
      }
    }
    expect(coachWeekFor(input({ gameFit: 0.4, playsFit: 0.4, focus: "plan" }))).not.toContain("develop");
    expect(weekOfFocus("balanced")).toEqual([...W.default]);
    for (const focus of TRAINING_FOCUSES) expect(cleanWeek(weekOfFocus(focus))).toEqual(weekOfFocus(focus));
  });

  it("compares weeks day by day", () => {
    expect(sameWeek(DEFAULT_WEEK, [...DEFAULT_WEEK])).toBe(true);
    expect(sameWeek(DEFAULT_WEEK, [...DEFAULT_WEEK].reverse())).toBe(false);
    expect(sameWeek(undefined, DEFAULT_WEEK)).toBe(false);
  });
});
