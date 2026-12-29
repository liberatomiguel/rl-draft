/** The Pro's shop: prices, refusals, what each purchase does, and copy for every item and call. */

import { describe, expect, it } from "vitest";
import { CAREER_PRO_SHOP as S } from "@/config/balance";
import { CAREER_EN } from "@/content/copy.career.en";
import { CAREER_PT } from "@/content/copy.career.pt";
import { newProBotSave } from "@/store/proBot";
import { CALL_IDS, stakesOf } from "./moments";
import { bigStageEdgeOf, chemistryEdgeOf } from "./week";
import {
  GEAR_IDS, MILESTONE_IDS, SERVICE_IDS, SHOP_IDS, buyShopItem, callBonusOf, contentBoostOf, declineReliefOf, gearLevelOf, rankedBonusOf, restBonusOf, shopPriceOf, shopRefusalOf, trainingBoostOf,
  type ShopCtx,
} from "./shop";
import type { ProPlayer } from "./types";

const ctx: ShopCtx = { difficulty: "normal", week: 1, hasTeam: true, splitKey: "0:0" };
const rich = (over: Partial<ProPlayer> = {}): ProPlayer => ({ ...newProBotSave("NA", "normal", 5, 14).player, money: 10_000_000, ...over });

describe("Pro shop", () => {
  it("everything can be bought, and then there is nothing left to sell him", () => {
    let p = rich();
    for (const id of SHOP_IDS) for (let i = 0; i < 5 && shopRefusalOf(p, id, ctx) === null; i++) {
      const before = p.money;
      const price = shopPriceOf(p, id, ctx)!;
      p = buyShopItem(p, id, ctx);
      expect(p.money).toBe(before - price);
    }
    for (const id of GEAR_IDS) expect(gearLevelOf(p, id)).toBe(S.gear[id].levels.length);
    for (const id of [...GEAR_IDS, ...SERVICE_IDS, ...MILESTONE_IDS]) expect(shopRefusalOf(p, id, ctx)).toBe("owned");
    expect(shopRefusalOf(p, "bootcamp", ctx)).toBe("usedThisSplit");
    expect(shopRefusalOf(p, "bootcamp", { ...ctx, splitKey: "0:1" })).toBeNull();
    // All of it together stays small.
    expect(trainingBoostOf(p)).toBeLessThanOrEqual(1 + S.caps.training + 1e-9);
    expect(restBonusOf(p)).toBeLessThanOrEqual(S.caps.rest);
    expect(rankedBonusOf(p)).toBeLessThanOrEqual(S.caps.ranked);
    expect(callBonusOf(p)).toBeLessThanOrEqual(S.caps.call);
    expect(contentBoostOf(p)).toBeLessThanOrEqual(1 + S.caps.content + 1e-9);
    expect(declineReliefOf(p)).toBeLessThanOrEqual(S.caps.decline);
  });

  it("a refused purchase changes nothing: no money, no team", () => {
    const poor = rich({ money: 10 });
    for (const id of SHOP_IDS) expect(buyShopItem(poor, id, ctx)).toBe(poor);
    expect(shopRefusalOf(rich(), "bootcamp", { ...ctx, hasTeam: false })).toBe("needsTeam");
  });

  it("a service bought late costs less, never under its floor; the difficulty moves every price", () => {
    const p = rich();
    for (const id of SERVICE_IDS) {
      const full = shopPriceOf(p, id, ctx)!;
      expect(shopPriceOf(p, id, { ...ctx, week: 20 })!).toBeLessThan(full);
      expect(shopPriceOf(p, id, { ...ctx, week: 32 })!).toBeGreaterThanOrEqual(full * S.minServiceShare - 100);
    }
    for (const id of MILESTONE_IDS) {
      expect(shopPriceOf(p, id, { ...ctx, difficulty: "hard" })!).toBeGreaterThan(shopPriceOf(p, id, ctx)!);
      expect(shopPriceOf(p, id, { ...ctx, difficulty: "easy" })!).toBeLessThan(shopPriceOf(p, id, ctx)!);
    }
  });

  it("every item and every call reads in both languages", () => {
    for (const c of [CAREER_EN, CAREER_PT]) {
      for (const id of SHOP_IDS) {
        expect(c.proWorld.shop.names[id], id).toBeTruthy();
        expect(c.proWorld.shop.about[id], id).toBeTruthy();
      }
      for (const id of CALL_IDS) expect(c.proMoments.calls[id], id).toBeTruthy();
      for (const why of ["needsTeam", "usedThisSplit", "event"]) expect(c.proWorld.shop.blocked[why]).toBeTruthy();
    }
  });
});

describe("Pro: what a call decides, and what he builds", () => {
  it("asks at the first match point and at the decider, never before", () => {
    expect(stakesOf({ us: 0, them: 0, target: 3, calls: 0 })).toBeNull();
    expect(stakesOf({ us: 1, them: 1, target: 3, calls: 0 })).toBeNull();
    expect(stakesOf({ us: 2, them: 0, target: 3, calls: 0 })).toBe("closeOut");
    expect(stakesOf({ us: 1, them: 2, target: 3, calls: 0 })).toBe("lastChance");
    expect(stakesOf({ us: 2, them: 1, target: 3, calls: 1 })).toBeNull();
    expect(stakesOf({ us: 2, them: 2, target: 3, calls: 1 })).toBe("decider");
  });

  it("chemistry and the big stage lift his team, up to a limit", () => {
    expect(chemistryEdgeOf({ chemistry: 0 } as ProPlayer)).toBe(0);
    expect(chemistryEdgeOf({ chemistry: 100 } as ProPlayer)).toBeGreaterThan(chemistryEdgeOf({ chemistry: 40 } as ProPlayer));
    expect(bigStageEdgeOf(0)).toBe(0);
    expect(bigStageEdgeOf(500)).toBe(bigStageEdgeOf(100));
  });
});
