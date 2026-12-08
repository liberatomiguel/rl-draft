/**
 * v2.3.0 (Miguel: "quando você dá skip para o próximo evento, as notícias não
 * avançam"): the skip plays its days one by one. Root cause of the report: the
 * skip was ONE store write (advanceToNextStop), so the toasts of the whole
 * stretch were collected once and capped (TOASTS_PER_ACTION) and the per-write
 * hooks saw one jump. Now `startSkip` arms a run and the autopilot calls
 * `stepSkip` per day: each day is its own write, as with Play. Checked on the
 * REAL store: one day per step, the run ends on the stop the batched skip
 * lands on, `stopSkip` ends it early, and Play takes over from a skip.
 */

import { beforeEach, describe, expect, it } from "vitest";
import { isSkipStop } from "./careerFlow";
import { useCareerStore } from "./careerStore";

const INPUT = {
  identity: {
    orgName: "Skip Org",
    abbrev: "SKP",
    managerName: "Bot",
    country: "BR",
    region: "SAM" as const,
    crestId: "shield",
    colors: { primary: "#f97316", secondary: "#fde68a" },
    buffType: "consistency" as const,
  },
  difficulty: "normal" as const,
  style: "balanced" as const,
  rosterKey: "balanced" as const,
};

const active = () => {
  const s = useCareerStore.getState();
  return s.slots[s.activeSlot!]!;
};

describe("careerStore — the skip plays its days (v2.3.0)", () => {
  beforeEach(() => {
    useCareerStore.setState({ slots: [null, null, null], activeSlot: null, toasts: [], skipRun: null, autoAdvance: false });
    useCareerStore.getState().createCareer(0, INPUT, 23_011);
  });

  it("one day per step, ending on the stop the batched skip lands on", () => {
    const from = active().clock.day;
    // Where the one-write skip (still the bots' and tests' action) lands, on a copy of the state.
    const snapshot = useCareerStore.getState();
    useCareerStore.getState().advanceToNextStop();
    const target = active().clock.day;
    useCareerStore.setState({ slots: snapshot.slots, activeSlot: snapshot.activeSlot, toasts: [] });
    expect(active().clock.day).toBe(from);
    expect(target).toBeGreaterThan(from);

    useCareerStore.getState().startSkip();
    expect(useCareerStore.getState().skipRun).toEqual({ seasonIndex: active().clock.seasonIndex, fromDay: from });
    let steps = 0;
    while (useCareerStore.getState().skipRun && steps < 400) {
      const before = active().clock.day;
      useCareerStore.getState().stepSkip();
      steps += 1;
      // Exactly one day per write (a day that cannot move ends the run instead).
      expect(active().clock.day - before).toBeLessThanOrEqual(1);
    }
    expect(useCareerStore.getState().skipRun).toBeNull();
    expect(active().clock.day).toBe(target);
    expect(steps).toBe(target - from);
    expect(isSkipStop(active(), from)).toBe(true);
  });

  it("stopSkip ends the run where it is; Play takes over from a skip", () => {
    const from = active().clock.day;
    useCareerStore.getState().startSkip();
    useCareerStore.getState().stepSkip();
    useCareerStore.getState().stopSkip();
    expect(useCareerStore.getState().skipRun).toBeNull();
    expect(active().clock.day).toBe(from + 1);
    useCareerStore.getState().stepSkip(); // no run: nothing moves
    expect(active().clock.day).toBe(from + 1);

    useCareerStore.getState().startSkip();
    useCareerStore.getState().setAutoAdvance(true);
    expect(useCareerStore.getState().skipRun).toBeNull();
    expect(useCareerStore.getState().autoAdvance).toBe(true);
    // And a skip pauses Play.
    useCareerStore.getState().startSkip();
    expect(useCareerStore.getState().autoAdvance).toBe(false);
    expect(useCareerStore.getState().skipRun).not.toBeNull();
  });
});
