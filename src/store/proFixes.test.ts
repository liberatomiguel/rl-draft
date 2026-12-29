/** The Pro's first weeks, his offers after the dataset's last season, and the shop on a save. */

import { describe, expect, it } from "vitest";
import { CAREER_PRO_TEAM, CAREER_SEASONS } from "@/config/balance";
import { datasetEndsOrgBy, orgOffersFor } from "@/engine/career/pro/offers";
import { SERVICE_IDS } from "@/engine/career/pro/shop";
import { weekOfDay } from "@/engine/career/calendar";
import type { ProSave } from "@/engine/career/pro/types";
import { newProBotSave, proBotDecide } from "./proBot";
import { acceptProOfferFlow, advanceProToNextStopFlow, buyProItemFlow, deferProOffersFlow, offersToAnswerOf, openProOffersOf, shopBlockOf } from "./proFlow";

const toFirstOffer = (save: ProSave): ProSave => {
  for (let i = 0; i < 12 && offersToAnswerOf(save).length === 0; i++) save = advanceProToNextStopFlow(save);
  return save;
};

describe("Pro: the first weeks", () => {
  it("every start gets its first call by week 4, and it asks until he answers or leaves it for later", () => {
    for (const [region, seed, age] of [["NA", 1, 13], ["EU", 2, 13], ["SAM", 3, 14], ["OCE", 4, 14]] as const) {
      const save = toFirstOffer(newProBotSave(region, "normal", seed, age));
      expect(offersToAnswerOf(save).length, region).toBeGreaterThan(0);
      expect(weekOfDay(save.clock.day), region).toBeLessThanOrEqual(CAREER_PRO_TEAM.inviteAfterWeeks + 1);
      const later = deferProOffersFlow(save);
      expect(offersToAnswerOf(later)).toEqual([]);
      expect(openProOffersOf(later).length).toBeGreaterThan(0);
      expect(advanceProToNextStopFlow(later).clock.day, region).toBeGreaterThan(save.clock.day);
    }
  }, 120_000);
});

describe("Pro: offers after the dataset's last season", () => {
  it("a real org is not over because its record ends", () => {
    const save = newProBotSave("NA", "normal", 9, 14);
    const refs = Object.keys(save.world.orgs);
    for (const ref of refs) expect(datasetEndsOrgBy(ref, CAREER_SEASONS.length)).toBe(false);
    const late: ProSave = {
      ...save,
      clock: { ...save.clock, seasonIndex: CAREER_SEASONS.length + 1 },
      player: { ...save.player, birthYear: save.player.birthYear, attrs: { offense: 92, defense: 92, mechanics: 92, consistency: 92, clutch: 92, experience: 92 } },
    };
    const offers = orgOffersFor(late, { guarantee: true } as Parameters<typeof orgOffersFor>[1]);
    expect(offers.length).toBeGreaterThan(0);
    expect(offers.every((o) => save.world.orgs[o.ref ?? ""])).toBe(true);
  });
});

describe("Pro: the shop on a save", () => {
  const rich = (s: ProSave): ProSave => ({ ...s, player: { ...s.player, money: 500_000 } });

  it("a bootcamp needs a team, trains him once a split and is explained in the log", () => {
    let save = rich(newProBotSave("NA", "normal", 11, 14));
    expect(shopBlockOf(save, "bootcamp")).toBe("needsTeam");
    expect(buyProItemFlow(save, "bootcamp")).toBe(save);
    save = toFirstOffer(save);
    save = rich(acceptProOfferFlow(save, offersToAnswerOf(save)[0].id));
    const after = buyProItemFlow(save, "bootcamp");
    expect(after).not.toBe(save);
    expect(after.growthLog.some((g) => g.source === "bootcamp")).toBe(true);
    expect(after.player.energy).toBeLessThan(save.player.energy);
    expect(after.player.chemistry ?? 0).toBeGreaterThan(save.player.chemistry ?? 0);
    expect(shopBlockOf(after, "bootcamp")).toBe("usedThisSplit");
  }, 120_000);

  it("services end with the season, gear stays, a milestone is news", () => {
    let save = rich(newProBotSave("NA", "normal", 12, 14));
    for (const id of SERVICE_IDS) save = buyProItemFlow(save, id);
    save = buyProItemFlow(buyProItemFlow(save, "setup"), "car");
    expect(save.player.services).toHaveLength(SERVICE_IDS.length);
    expect(save.news[0].key).toBe("milestone");
    for (let i = 0; i < 400 && save.clock.seasonIndex === 0; i++) save = advanceProToNextStopFlow(proBotDecide(save));
    expect(save.clock.seasonIndex).toBe(1);
    expect(save.player.services ?? []).toEqual([]);
    expect(save.player.gear?.setup).toBe(1);
    expect(save.player.milestones).toEqual(["car"]);
  }, 300_000);
});
