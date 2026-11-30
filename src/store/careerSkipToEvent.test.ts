/**
 * v2.1.3 (R261, Miguel 30/11: "Skip to goes to the next event, not to
 * Monday"): the batched Advance stops only at an event (its lobby, a followed
 * Major's end, a Hard save's fresh invite), a needed decision, or the season's
 * end. From day one, one press reaches the first event.
 */
import { describe, expect, it } from "vitest";
import { DAYS_PER_SEASON, dayOfWeekOf, isWindowStartWeek, weekOfDay } from "@/engine/career/calendar";
import type { CareerSave } from "@/engine/career/types";
import { walkPastForTests } from "./careerClockForTests";
import { clockHoldOf } from "./careerDecisions";
import { advanceToNextStopFlow, createCareerSave, inviteSurfacedToday, type CreateCareerInput } from "./careerFlow";

const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Skip Org",
    abbrev: "SKP",
    managerName: "Bot",
    country: "US",
    region: "NA",
    crestId: "shield",
    colors: { primary: "#1d4ed8", secondary: "#f8fafc" },
    buffType: "offense",
  },
  difficulty: "normal",
  rosterKey: "balanced",
};

/** Where a press may land: an event, a decision, a followed Major's end, the season's end. */
function stopReason(save: CareerSave): string | null {
  if (save.phase !== "running") return "phase";
  if (save.activeEvent) return "event";
  if (save.pendingEventDef && save.pendingEventDef.day === save.clock.day) return "lobby";
  if (clockHoldOf(save)) return `hold:${clockHoldOf(save)!.kind}`;
  if (inviteSurfacedToday(save)) return "invite";
  if (save.followEvent && !save.followEvent.dismissed) return "follow";
  if (save.clock.day >= DAYS_PER_SEASON) return "seasonEnd";
  return null;
}

describe("Skip to goes to the next event", () => {
  it("from day one, one press reaches the first event", () => {
    for (const difficulty of ["easy", "normal", "hard"] as const) {
      const start = walkPastForTests(createCareerSave({ ...INPUT, difficulty }, 70_301));
      const landed = advanceToNextStopFlow(start);
      expect(landed.clock.day, difficulty).toBeGreaterThan(start.clock.day);
      expect(stopReason(landed), `${difficulty} day ${landed.clock.day}`).not.toBeNull();
    }
  });

  it("across a season every press stops for a reason, never on a bare window Monday", () => {
    let save = walkPastForTests(createCareerSave(INPUT, 70_302));
    let presses = 0;
    while (save.phase === "running" && save.clock.day < DAYS_PER_SEASON && presses < 120) {
      const before = save.clock.day;
      const next = advanceToNextStopFlow(walkPastForTests(save));
      presses += 1;
      if (next.clock.day === before) {
        // Held where it stood (a lobby or a decision): answer it the way the test walk does and go on.
        save = walkPastForTests({ ...next, pendingEventDef: next.pendingEventDef?.day === next.clock.day ? null : next.pendingEventDef });
        if (save.clock.day === before && clockHoldOf(save)) break;
        continue;
      }
      const reason = stopReason(next);
      expect(reason, `stopped on day ${next.clock.day} for no reason`).not.toBeNull();
      const day = next.clock.day;
      if (dayOfWeekOf(day) === 1 && isWindowStartWeek(weekOfDay(day))) expect(reason).not.toBeNull();
      save = next;
    }
    expect(presses).toBeGreaterThan(3);
  }, 60_000);
});
