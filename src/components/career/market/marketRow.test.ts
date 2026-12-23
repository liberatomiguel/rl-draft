/** The market card's exceptions read the same rules the flow refuses by. */

import { describe, expect, it } from "vitest";
import { firstDayOfWeek } from "@/engine/career/calendar";
import { playerViewById } from "@/engine/career/development";
import type { CareerSave } from "@/engine/career/types";
import { createCareerSave, feeAskOf, feeOfferPlanFor } from "@/store/careerFlow";
import { beyondMeans, gainOver, weakestStarterOf } from "./marketRow";

function windowSave(): CareerSave {
  const save = createCareerSave(
    {
      identity: { orgName: "Fresh Org", abbrev: "FRS", managerName: "Bot", country: "BR", region: "SAM", crestId: "shield", colors: { primary: "#f97316", secondary: "#fde68a" }, buffType: "consistency" },
      difficulty: "normal",
      style: "balanced",
      rosterKey: "prospects",
    },
    4_242,
  );
  save.reputation = 100;
  save.clock.day = firstDayOfWeek(11);
  return save;
}

describe("market card exceptions", () => {
  it("flags a fee exactly when the club's offer at that fee is refused for money", () => {
    const save = windowSave();
    const ids = Object.values(save.world.orgs)
      .flatMap((o) => o.playerIds)
      .slice(0, 60);
    const seen = { broke: 0, fine: 0 };
    for (const balance of [1_000, 60_000, 400_000]) {
      save.finances.balance = balance;
      for (const id of ids) {
        const fee = feeAskOf(save, id);
        if (fee === null) continue;
        const plan = feeOfferPlanFor(save, id, fee);
        if ("error" in plan && plan.error !== "funds") continue;
        const broke = beyondMeans(save, { orgRef: "org", fee, bonus: 0 }, null);
        expect(broke).toBe("error" in plan);
        seen[broke ? "broke" : "fine"] += 1;
      }
    }
    expect(seen.broke).toBeGreaterThan(0);
    expect(seen.fine).toBeGreaterThan(0);
  });

  it("measures a player against the lowest starter, and against nobody while a seat is open", () => {
    const save = windowSave();
    const weakest = weakestStarterOf(save)!;
    const low = Math.min(...save.starterIds.map((id) => save.squad.find((p) => p.id === id)!.overall));
    expect(weakest.overall).toBe(low);
    const view = playerViewById(save.world.freeAgentIds[0], { careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world: save.world })!;
    expect(gainOver(weakest, { view: { ...view, overall: Math.round(low) + 4 } })).toBe(4);
    expect(gainOver(weakest, { view: { ...view, overall: Math.round(low) - 4 } })).toBe(0);
    save.squad = save.squad.filter((p) => p.id !== weakest.id);
    expect(weakestStarterOf(save)).toBeNull();
  });
});
