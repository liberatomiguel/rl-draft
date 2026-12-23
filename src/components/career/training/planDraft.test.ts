import { describe, expect, it } from "vitest";
import { OBJECTIVES, SCRIM_CHOICES, SQUAD_FOCI, WORKLOADS } from "@/engine/career/training";
import { packageOfPicks, picksOf, samePicks } from "./planDraft";

describe("the plan's draft", () => {
  it("reads every plan back as the picks that made it", () => {
    for (const objective of OBJECTIVES)
      for (const focus of SQUAD_FOCI)
        for (const workload of WORKLOADS)
          for (const scrims of SCRIM_CHOICES) {
            const picks = { objective, focus, workload, scrims };
            expect(samePicks(picksOf(packageOfPicks(picks)), picks)).toBe(true);
          }
  });

  it("is no plan until the four choices are in", () => {
    expect(packageOfPicks(picksOf(null))).toBeNull();
    expect(packageOfPicks({ objective: "development", focus: "balanced", workload: "normal", scrims: null })).toBeNull();
  });
});
