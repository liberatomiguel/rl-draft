/**
 * rc.4 F5 (R419): sponsor pay that grows with the squad, as wage asks do.
 * Community: "sponsor pay doesn't scale quite as fast as the pay expectations of players".
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_SPONSOR, FEATURES } from "@/config/balance";
import type { Region } from "../types";
import { computeSalaryAsk } from "./economy";
import { levelPremiumOf, sponsorDecisionFor, teamLevelFor } from "./sponsorDeals";

const P = CAREER_SPONSOR.levelPremium;
const ask = (overall: number) =>
  computeSalaryAsk({ overall, age: 21, potential: overall, rep: P.repAt, seasonIndex: 0, lengthSeasons: 2, difficulty: "normal", careerSeed: 1, playerId: "p" });
// A field the reference squad already contends in (the Major field's 4th below it), so the level share is 1 throughout.
const orgs = (["EU", "NA"] as Region[]).flatMap((region) => Array.from({ length: 16 }, (_, i) => ({ region, rating: CAREER_SPONSOR.levelPremium.ref[4] - 3 - i })));

describe("the level premium (R419)", () => {
  // A club-era rule (R420): the tests run with the flag on, and check it is off without it.
  const flags = FEATURES as Record<string, unknown>;
  const was = flags.clubEra;
  beforeAll(() => { flags.clubEra = true; });
  afterAll(() => { flags.clubEra = was; });

  it("is 1 at or below the tier's reference, for Tiers 1–2 and without a rating", () => {
    expect(levelPremiumOf(4, { rating: P.ref[4] })).toBe(1);
    expect(levelPremiumOf(4, { rating: P.ref[4] - 5 })).toBe(1);
    expect(levelPremiumOf(3, { rating: P.ref[3] })).toBe(1);
    expect(levelPremiumOf(2, { rating: 99 })).toBe(1);
    expect(levelPremiumOf(1, { rating: 99 })).toBe(1);
    expect(levelPremiumOf(4, {})).toBe(1);
  });

  it("follows a player's wage ask from the reference up, and stops at the cap", () => {
    const ref = P.ref[4];
    for (const r of [ref + 1, ref + 3, ref + 5]) {
      const premium = levelPremiumOf(4, { rating: r });
      if (premium < P.cap) expect(premium).toBeCloseTo(ask(r) / ask(ref), 1);
    }
    let last = 1;
    for (let r = ref; r <= 99; r += 1) {
      const p = levelPremiumOf(4, { rating: r });
      expect(p).toBeGreaterThanOrEqual(last);
      expect(p).toBeLessThanOrEqual(P.cap);
      last = p;
    }
    expect(levelPremiumOf(4, { rating: 99 })).toBe(P.cap);
  });

  it("a stronger squad is offered more by the same tier's brands; the profiles keep their order", () => {
    const today = { seasonIndex: 2, day: 1 };
    const at = (rating: number) => sponsorDecisionFor({ tier: 4, today, careerSeed: 4, difficulty: "normal", level: teamLevelFor({ region: "EU", userRating: rating, difficulty: "normal", orgs }) });
    const contender = at(P.ref[4]);
    const top = at(P.ref[4] + 4);
    for (let i = 0; i < contender.length; i++) expect(top[i].terms!.weekly).toBeGreaterThan(contender[i].terms!.weekly);
    const weekly = top.map((o) => o.terms!.weekly);
    expect(weekly[0]).toBeLessThanOrEqual(weekly[1]);
    expect(weekly[1]).toBeLessThanOrEqual(weekly[2]);
    expect(top[0].terms!.weekly / contender[0].terms!.weekly).toBeCloseTo(levelPremiumOf(4, { rating: P.ref[4] + 4 }), 1);
    // Off for a caller that asks so: the tier's own value.
    const plain = sponsorDecisionFor({ tier: 4, today, careerSeed: 4, difficulty: "normal", level: teamLevelFor({ region: "EU", userRating: P.ref[4] + 4, difficulty: "normal", orgs }), levelPremium: false });
    expect(plain[0].terms!.weekly).toBe(contender[0].terms!.weekly);
  });

  it("is off without the club era (the flag-off build keeps its sponsor money)", () => {
    flags.clubEra = false;
    try {
      expect(levelPremiumOf(4, { rating: 99 })).toBe(1);
      expect(levelPremiumOf(3, { rating: P.ref[3] + 6 })).toBe(1);
    } finally {
      flags.clubEra = true;
    }
  });
});
