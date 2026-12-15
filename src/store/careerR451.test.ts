/**
 * R451 (org-mode calibration, 15/12/2026): an established org's board puts a manager under its
 * ultimatum line on notice at the review (no fresh-season forgiveness, the next classification goal
 * is the ultimatum, a miss dismisses), and the owners take half the cash above `keepWeeks`.
 */
import { describe, expect, it, vi } from "vitest";

vi.mock("@/config/balance", async (orig) => {
  const m = await orig<typeof import("@/config/balance")>();
  return { ...m, FEATURES: { ...m.FEATURES, board: true, realOrgStart: true } };
});

import { CAREER_BOARD } from "@/config/balance";
import { quantize, weeklyWageBill } from "@/engine/career/economy";
import { structureWeeklyOf } from "@/engine/career/established";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import { boardAutoAnswer, boardOnSeasonStart, ultimatumProgressOf } from "./boardFlow";
import { createCareerSave, enterSeasonReview, type CreateCareerInput } from "./careerFlow";

const SEED = 4242;

function input(region: "NA" | "EU" | "SAM", realOrgRef: string): CreateCareerInput {
  return {
    identity: { orgName: "Test Club", abbrev: "TST", managerName: "Manager", country: "US", region, crestId: "shield", colors: { primary: "#f97316", secondary: "#ffffff" }, buffType: "offense" },
    difficulty: "normal",
    rosterKey: "balanced",
    realOrgRef,
  };
}

function takeover(index: number): CareerSave {
  let world = buildWorldAtCreation(SEED);
  world = computeStars(world, { seasonIndex: 0, careerSeed: SEED, difficulty: "normal" });
  const pick = realOrgChoicesFor("EU", { careerSeed: SEED, seasonIndex: 0, difficulty: "normal", world })[index];
  return boardAutoAnswer(boardAutoAnswer(createCareerSave(input("EU", pick.ref), SEED)));
}

/** The save moved to season `s` with its board season re-stamped, nothing played and a goal it cannot meet. */
function toSeason(save: CareerSave, s: number): void {
  save.clock = { seasonIndex: s, day: 1 };
  const out = { kind: "worldsFinish" as const, count: 1, place: 1, chance: 0.05 };
  const season = save.board!.season!;
  save.board!.season = { ...season, seasonIndex: s, checkpoints: [], met: null, offers: season.offers.map((o) => ({ ...o, objective: { ...out } })) };
  if (save.board!.season.mandate) save.board!.season.mandate = { ...save.board!.season.mandate, seasonIndex: s, classification: { ...save.board!.season.mandate.classification, objective: { ...out }, met: null } };
  if (save.seasonGoals?.plan) save.seasonGoals = { ...save.seasonGoals, plan: { ...save.seasonGoals.plan, seasonIndex: s, target: { ...out } }, targetMet: null };
  save.eventResults = [];
}

describe("R451 (P1): the notice", () => {
  it("under the ultimatum line at a review: notice, no forgiveness, the classification goal is the ultimatum, a miss dismisses", () => {
    const save = takeover(3);
    expect(save.board!.season?.mandate).toBeDefined();
    toSeason(save, 1);
    save.board!.confidence = 22;
    save.clock.day = 31 * 7;
    enterSeasonReview(save, null);
    expect(save.board!.dismissedSeason).toBeNull();
    expect(save.board!.noticeSeason).toBe(2);
    expect(save.mail.some((m) => m.titleKey === "boardNotice")).toBe(true);
    const confidence = save.board!.confidence;
    expect(confidence).toBeLessThan(CAREER_BOARD.confidence.ultimatum);

    // The next season: no forgiveness, and the mandate's classification goal is the ultimatum.
    save.phase = "running";
    save.clock = { seasonIndex: 2, day: 1 };
    boardOnSeasonStart(save);
    expect(save.board!.confidence).toBe(confidence);
    const u = save.board!.ultimatum!;
    expect(u.issuedSeason).toBe(2);
    expect(u.onGoal).toBe(true);
    expect(u.objective).toEqual(save.board!.season!.mandate!.classification.objective);
    expect(ultimatumProgressOf(save, u).target).toBeGreaterThanOrEqual(1);
    expect(save.mail.some((m) => m.titleKey === "boardUltimatum" && m.seasonIndex === 2)).toBe(true);

    // Missed: dismissed at the review.
    const next = boardAutoAnswer(save);
    next.eventResults = [];
    next.clock.day = 31 * 7;
    enterSeasonReview(next, null);
    expect(next.board!.ultimatum!.status).toBe("failed");
    expect(next.board!.dismissedSeason).toBe(2);
  }, 120_000);

  it("never in the board's grace season", () => {
    const save = takeover(3);
    save.board!.confidence = 10;
    save.clock.day = 31 * 7;
    save.eventResults = [];
    enterSeasonReview(save, null);
    // Season 0 is the grace season: the notice would make season 1 an ultimatum, which is allowed.
    expect(save.board!.dismissedSeason).toBeNull();
  }, 120_000);
});

describe("R451 (E1): the owners' share", () => {
  it("takes half the cash above keepWeeks of the running bill at an established org's review", () => {
    const save = takeover(3);
    toSeason(save, 1);
    save.finances = { ...save.finances, balance: 40_000_000 };
    save.clock.day = 31 * 7;
    enterSeasonReview(save, null);
    const entry = save.finances.ledger.find((e) => e.kind === "ownerDividend" && e.seasonIndex === 1);
    expect(entry).toBeDefined();
    expect(entry!.amount).toBeLessThan(0);
    const running = weeklyWageBill(save.squad.map((p) => p.salaryPerSplit), save.coach?.salaryPerSplit ?? null) + structureWeeklyOf(save.finances.gear, 1);
    const before = save.finances.balance - entry!.amount;
    expect(-entry!.amount).toBe(quantize((before - running * CAREER_BOARD.dividend.keepWeeks) * CAREER_BOARD.dividend.share));
    expect(save.finances.balance).toBeGreaterThan(running * CAREER_BOARD.dividend.keepWeeks);
    expect(save.mail.some((m) => m.titleKey === "ownerDividend")).toBe(true);
  }, 120_000);

  it("takes nothing from a club under the line", () => {
    const save = takeover(3);
    toSeason(save, 1);
    save.finances = { ...save.finances, balance: 1_000 };
    save.clock.day = 31 * 7;
    enterSeasonReview(save, null);
    expect(save.finances.ledger.some((e) => e.kind === "ownerDividend")).toBe(false);
  }, 120_000);
});
