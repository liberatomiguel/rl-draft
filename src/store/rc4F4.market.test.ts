/**
 * rc4 F4 — the market front: one overall across a move (R404), the opening
 * window of 2027 (R405–R406) and the fee offer that takes days (R397–R403).
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CLUB, CAREER_TRANSFER, FEATURES } from "@/config/balance";
import { seasonModelOf, windowCloseDayFor } from "@/engine/career/calendar";
import { isCompetitiveAge, playerViewById } from "@/engine/career/development";
import { signableFor } from "@/engine/career/established";
import { openingHeadlinesOf, openingLockedIds, overallAfterMoveOf, realOffseasonMovesInto } from "@/engine/career/market";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerSave, TransferOffer } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import {
  acceptBidFlow,
  advanceDayFlow,
  createCareerSave,
  feeOfferPlanFor,
  justSignedElsewhere,
  releasePlayerFlow,
  rolloverToNextSeason,
  signingPlanFor,
} from "./careerFlow";
import { walkPastForTests } from "./careerClockForTests";
import { pendingDecisionsOf } from "./careerDecisions";

const flags = FEATURES as { clubEra: boolean; realOrgStart: boolean };
const before = { ...flags };
beforeAll(() => {
  flags.clubEra = true;
  flags.realOrgStart = true;
});
afterAll(() => {
  flags.clubEra = before.clubEra;
  flags.realOrgStart = before.realOrgStart;
});

const ERA = CAREER_CLUB.fromSeasonIndex;

/** A takeover (2027 unless `era` says otherwise) of the region's org whose ref matches (the last choice otherwise). */
function takeover(region: Region, seed: number, ref?: string, era: number = ERA): CareerSave {
  const world = computeStars(buildWorldAtCreation(seed, era), { seasonIndex: era, careerSeed: seed, difficulty: "normal" });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: era, difficulty: "normal", world });
  const pick = list.find((o) => o.ref === ref) ?? list[list.length - 1];
  return createCareerSave(
    {
      identity: { orgName: pick.name, abbrev: "ORG", managerName: "Bot", country: pick.country, region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
      difficulty: "normal",
      rosterKey: "balanced",
      realOrgRef: pick.ref,
      startSeasonIndex: era,
    },
    seed,
  );
}

const ctxOf = (save: CareerSave) => ({ careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world: save.world });

function bidFor(save: CareerSave, playerId: string, from: string): TransferOffer {
  const p = save.squad.find((x) => x.id === playerId)!;
  return {
    id: `bid-test-${playerId}`,
    direction: "out",
    playerId,
    playerName: p.name,
    fee: 100_000,
    salaryPerSplit: p.salaryPerSplit,
    lengthSeasons: 2,
    role: "starter",
    otherRef: from,
    status: "pending",
    resolveSeason: save.clock.seasonIndex,
    resolveDay: save.clock.day + 7,
    factors: [],
  };
}

describe("rc4 F4 R404: a player keeps his overall across a move", () => {
  it("a sale preserves Atomic's squad rating independently of his historical card", () => {
    const save = takeover("NA", 11, "shopify-rebellion");
    const atomic = save.squad.find((p) => p.id === "atomic");
    expect(atomic, "the 2027 Shopify Rebellion takeover fields Atomic").toBeDefined();
    expect(save.world.orgs.m80, "M80 is an AI org of the 2027 world").toBeDefined();
    // He declined in the user's squad (ageing, a bad season): the world never saw it.
    const worldOverall = playerViewById("atomic", ctxOf(save))!.overall;
    expect(worldOverall).toBeGreaterThan(84);
    atomic!.overall = 84;
    expect(playerViewById("atomic", ctxOf(save))!.overall).toBe(worldOverall);
    expect(Math.round(overallAfterMoveOf(atomic!, ctxOf(save)))).toBe(84);
    const offer = bidFor(save, "atomic", "m80");
    save.pendingOffers.push(offer);
    const res = acceptBidFlow(save, offer.id);
    expect(res.error).toBeUndefined();
    const after = res.save;
    expect(after.squad.some((p) => p.id === "atomic")).toBe(false);
    expect(after.world.orgs.m80.playerIds).toContain("atomic");
    expect(playerViewById("atomic", ctxOf(after))!.overall).toBeCloseTo(84, 4);
  });

  it("a release keeps a developed player's overall too (fractional, a player above his card)", () => {
    const save = takeover("EU", 23);
    const p = save.squad[0];
    const card = playerViewById(p.id, ctxOf(save))!.overall;
    p.overall = Math.min(99, card + 2.375);
    const res = releasePlayerFlow(save, p.id);
    expect(res.error).toBeUndefined();
    expect(playerViewById(p.id, ctxOf(res.save))!.overall).toBeCloseTo(p.overall, 4);
  });

  it("nothing is written when the world already reads him at his squad overall", () => {
    const save = takeover("EU", 29);
    const p = save.squad[1];
    // Day one's training may have moved him a fraction off his card: put him exactly where the world reads him.
    p.overall = playerViewById(p.id, ctxOf(save))!.overall;
    const deltaBefore = save.world.overallDelta[p.id];
    const res = releasePlayerFlow(save, p.id);
    expect(res.save.world.overallDelta[p.id]).toBe(deltaBefore);
  });
});

describe("rc4 F4 R405–R406: the 2027 window opens with the real off-season moves", () => {
  const moves = realOffseasonMovesInto(ERA);

  it("the real 2026 → 2027 moves are read from the dataset, best first", () => {
    expect(moves.length).toBeGreaterThan(20);
    for (let i = 1; i < moves.length; i++) expect(moves[i - 1].overall).toBeGreaterThanOrEqual(moves[i].overall);
    for (const m of moves) expect(m.fromOrgId).not.toBe(m.toOrgId);
    expect(realOffseasonMovesInto(ERA - 1).length).toBeGreaterThan(0);
  });

  it("a 2027 takeover logs them on day one, best on top, the user's org as itself, and the feed leads with them", () => {
    const save = takeover("EU", 23);
    const own = save.identity.realOrgRef!;
    expect(save.openingLocks).toEqual({ seasonIndex: ERA, untilWindow: CAREER_TRANSFER.openingMoves.lockUntilWindow, ids: moves.map((m) => m.playerId) });
    // The wire is newest first: the opening lines sit on top of day one's AI fills, best first.
    expect(save.transferLog.slice(0, moves.length).map((e) => e.playerId)).toEqual(moves.map((m) => m.playerId));
    for (const e of save.transferLog.slice(0, moves.length)) {
      expect(e).toMatchObject({ seasonIndex: ERA, day: 1, fee: 0 });
      expect(e.fromRef).not.toBe(own);
      expect(e.toRef).not.toBe(own);
    }
    // The feed: the count, then three headlines on top (the user's org, his region, the rest).
    const top = save.news.filter((n) => n.titleKey === "openingMove");
    expect(top.map((n) => n.params?.player)).toEqual(openingHeadlinesOf(moves, "EU", own, 3).map((m) => m.name));
    expect(save.news[0].titleKey).toBe("openingMove");
    expect(save.news.find((n) => n.titleKey === "openingMoves")?.params?.n).toBe(moves.length);
  });

  it("the headlines put the user's org first, then his region, best first inside each", () => {
    const mv = (playerId: string, fromOrgId: string, toOrgId: string, region: Region, overall: number) => ({ playerId, name: playerId, fromOrgId, toOrgId, region, overall });
    const list = [mv("a", "x", "y", "EU", 95), mv("b", "x", "own", "NA", 90), mv("c", "x", "z", "SAM", 88), mv("d", "own", "z", "EU", 80), mv("e", "x", "z", "SAM", 70)];
    expect(openingHeadlinesOf(list, "SAM", "own", 3).map((m) => m.playerId)).toEqual(["b", "d", "c"]);
    expect(openingHeadlinesOf(list, "SAM", undefined, 3).map((m) => m.playerId)).toEqual(["c", "e", "a"]);
    expect(openingHeadlinesOf(list, "OCE", undefined, 2).map((m) => m.playerId)).toEqual(["a", "b"]);
  });

  it("the movers are \"Just signed\" for the user and the AI until the winter window", () => {
    const save = takeover("NA", 11, "shopify-rebellion");
    const locks = save.openingLocks!;
    // Day one's AI pass left every mover where the world put him: at most his one opening line on the wire.
    for (const id of locks.ids) expect(save.transferLog.filter((e) => e.seasonIndex === ERA && e.playerId === id).length).toBeLessThanOrEqual(1);
    // One the org could otherwise sign (his level under its cap, of age, at an AI org).
    const mover = locks.ids.find((id) => {
      const v = playerViewById(id, ctxOf(save));
      return v && isCompetitiveAge(v.age) && signableFor(save, v) && !save.squad.some((p) => p.id === id) && Object.values(save.world.orgs).some((o) => o.playerIds.includes(id));
    })!;
    expect(mover).toBeDefined();
    expect(justSignedElsewhere(save, mover)).toBe(true);
    expect(signingPlanFor(save, mover, { lengthSeasons: 2 })).toEqual({ error: "justSigned" });
    expect(feeOfferPlanFor(save, mover, 1_000_000)).toEqual({ error: "justSigned" });
    // The lock reads window by window: the opening window only.
    expect(openingLockedIds(locks, ERA, 0)).toContain(mover);
    expect(openingLockedIds(locks, ERA, 1)).toEqual([]);
    expect(openingLockedIds(locks, ERA, null)).toEqual([]);
    expect(openingLockedIds(locks, ERA + 1, 0)).toEqual([]);
    expect(openingLockedIds(undefined, ERA, 0)).toEqual([]);
  });

  it("a 2026 takeover reaching 2027 locks the moves day one's AI pass made", () => {
    const save = takeover("EU", 37, undefined, ERA - 1);
    expect(save.openingLocks).toBeUndefined();
    const next = rolloverToNextSeason(save);
    expect(next.clock.seasonIndex).toBe(ERA);
    const dayOne = next.transferLog.filter((e) => e.seasonIndex === ERA && e.day === 1 && e.toRef !== null && e.toRef !== "user");
    if (dayOne.length === 0) {
      expect(next.openingLocks).toBeUndefined();
      return;
    }
    expect(next.openingLocks?.seasonIndex).toBe(ERA);
    for (const e of dayOne) expect(next.openingLocks!.ids).toContain(e.playerId);
  });

  it("R410: the opening window's report counts its first week, day one's moves included", () => {
    const save = takeover("EU", 23);
    const closeDay = windowCloseDayFor(0, seasonModelOf(save));
    expect(closeDay).toBeGreaterThan(14); // a club window runs three weeks
    const dayOne = save.transferLog.filter((t) => t.seasonIndex === ERA && t.day === 1).length;
    expect(dayOne).toBeGreaterThan(0);
    // The window's last day, then the Monday after it, the report's day. Nothing moved in between, so
    // rc.3's fixed two weeks (days 8 to 21) would have found nothing and sent no report at all.
    // Day one's offered cup is left behind with the jump.
    const lastDay = walkPastForTests({ ...save, pendingEventDef: null, unofficialOffer: null, clock: { ...save.clock, day: closeDay } });
    const monday = advanceDayFlow(lastDay);
    expect(monday.clock.day, `held by ${pendingDecisionsOf(lastDay).filter((d) => d.holds).map((d) => d.kind).join(", ")}`).toBe(closeDay + 1);
    // Public reporting: the digest is a feed item (communications.ts keeps it out of the inbox).
    const report = monday.news.find((n) => n.titleKey === "windowReport" && n.seasonIndex === ERA);
    expect(report?.params?.n).toBe(dayOne);
  });
});
