/**
 * rc4 F4 (R397–R403): no instant buy. Every purchase of a player under
 * contract is a fee offer his org answers in days (agreed, countered,
 * refused), then his terms in the negotiator on the agreed fee. The pure
 * arithmetic (answer days, verdicts, bounds) and the flows through the real
 * clock: the answer's day, the inbox line, the clock hold, the window's last
 * day, the deal after the close, the limits and the lapse.
 */

import { describe, expect, it } from "vitest";
import { CAREER_CONTRACT, CAREER_TRANSFER } from "@/config/balance";
import { firstDayOfWeek, windowCloseDayFor } from "@/engine/career/calendar";
import { playerViewById } from "@/engine/career/development";
import {
  clampFeeOffer,
  feeOfferAnswerDayFor,
  feeOfferBounds,
  feeOfferDaysFor,
  feeOfferOutlookFor,
  feeOfferReserveFor,
  feeOfferVerdictFor,
} from "@/engine/career/transferList";
import type { CareerPlayerView, CareerSave } from "@/engine/career/types";
import { clockHoldOf, parkDecisionFlow, pendingDecisionsOf } from "./careerDecisions";
import {
  acceptFeeCounterFlow,
  advanceDayFlow,
  createCareerSave,
  declineBidFlow,
  feeOfferFor,
  feeOfferPlanFor,
  feeOffersOf,
  justSignedElsewhere,
  sendFeeOfferFlow,
  signingPlanFor,
  signPlayerFlow,
  type CreateCareerInput,
} from "./careerFlow";
import { stepDayForTests } from "./careerClockForTests";

const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Offer Org",
    abbrev: "OFR",
    managerName: "Bot",
    country: "BR",
    region: "SAM",
    crestId: "shield",
    colors: { primary: "#f97316", secondary: "#fde68a" },
    buffType: "consistency",
  },
  difficulty: "normal",
  style: "balanced",
  rosterKey: "balanced",
};

/** Season 0's second window (weeks 11-12). */
const WINDOW_IDX = 1 as const;
const W_START = firstDayOfWeek(11);
const W_CLOSE = windowCloseDayFor(WINDOW_IDX);
const F = CAREER_TRANSFER.feeOffer;

/** A career parked on a window day with money and reputation to spare, a free seat, and no chores in the way. */
function windowSave(seed: number, day = W_START): CareerSave {
  const save = createCareerSave(INPUT, seed);
  save.finances.balance = 5_000_000;
  save.reputation = 100;
  save.clock.day = day;
  for (let s = 0; s < 2; s++) {
    for (let w = 1; w <= 32; w++) save.flags[`insertRolled:${s}:${w}`] = true;
  }
  save.sponsorOffers = null;
  if (save.squad.length >= CAREER_CONTRACT.squadCap) {
    const sub = save.squad.find((p) => !save.starterIds.includes(p.id));
    save.squad = save.squad.filter((p) => p !== sub);
  }
  return save;
}

function advanceTo(input: CareerSave, day: number): CareerSave {
  let save = input;
  let guard = 0;
  while (save.clock.day < day && guard++ < 40) {
    const next = stepDayForTests(save);
    if (next.clock.day === save.clock.day) throw new Error(`clock blocked on day ${save.clock.day}: ${JSON.stringify(clockHoldOf(save))}`);
    save = next;
  }
  expect(save.clock.day).toBe(day);
  return save;
}

const ctxOf = (save: CareerSave) => ({ careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world: save.world });

/** Players under contract the user may make an offer for today, strongest first. */
function targetsOf(save: CareerSave): CareerPlayerView[] {
  const out: CareerPlayerView[] = [];
  for (const org of Object.values(save.world.orgs)) {
    if (org.region !== save.identity.region) continue;
    for (const id of org.playerIds) {
      const v = playerViewById(id, ctxOf(save));
      if (!v || justSignedElsewhere(save, id)) continue;
      if ("plan" in feeOfferPlanFor(save, id, 0)) out.push(v);
    }
  }
  return out.sort((a, b) => b.overall - a.overall || a.id.localeCompare(b.id));
}

const askOf = (save: CareerSave, id: string): number => {
  const planned = feeOfferPlanFor(save, id, 0);
  if (!("plan" in planned)) throw new Error(planned.error);
  return planned.plan.ask;
};

function sent(save: CareerSave, id: string, fee: number): CareerSave {
  const res = sendFeeOfferFlow(save, id, fee);
  expect(res.error).toBeUndefined();
  return res.save;
}

describe("rc4 F4 fee offer — the arithmetic", () => {
  it("the higher the offer, the sooner the answer; 100 % or more still waits a day", () => {
    expect(feeOfferDaysFor(1)).toEqual(F.answerDays.full);
    expect(feeOfferDaysFor(1.2)).toEqual(F.answerDays.full);
    expect(feeOfferDaysFor(F.fastFrom)).toEqual(F.answerDays.fast);
    expect(feeOfferDaysFor(F.fastFrom - 0.01)).toEqual(F.answerDays.slow);
    for (const share of [0.6, 0.85, 0.95, 1, 1.15]) {
      const [lo, hi] = feeOfferDaysFor(share);
      for (let day = W_START; day <= W_CLOSE; day++) {
        for (const playerId of ["a", "b", "c", "d"]) {
          const answer = feeOfferAnswerDayFor({ careerSeed: 77, seasonIndex: 0, day, windowIdx: WINDOW_IDX, playerId, share });
          expect(answer).toBeGreaterThanOrEqual(day + 1);
          expect(answer).toBeLessThanOrEqual(Math.max(day + 1, Math.min(day + hi, W_CLOSE)));
          if (day + lo <= W_CLOSE) expect(answer).toBeGreaterThanOrEqual(day + lo);
        }
      }
    }
  });

  it("the verdict reads the org's floor: agreed at or above it, a counter just under it, refused further down", () => {
    const ask = 400_000;
    for (const reserve of [F.reserve[0], 0.87, 0.93, F.reserve[1]]) {
      expect(feeOfferVerdictFor({ fee: Math.ceil(ask * reserve), ask, reserve }).kind).toBe("agreed");
      const near = feeOfferVerdictFor({ fee: Math.floor(ask * (reserve - F.counterReach / 2)), ask, reserve });
      expect(near.kind).toBe("counter");
      if (near.kind === "counter") {
        expect(near.fee).toBeGreaterThanOrEqual(ask * reserve);
        expect(near.fee).toBeLessThanOrEqual(ask);
      }
      expect(feeOfferVerdictFor({ fee: Math.floor(ask * (reserve - F.counterReach - 0.02)), ask, reserve }).kind).toBe("refused");
    }
    // The ask itself (100 %) is always agreed: the floor never passes it.
    expect(feeOfferVerdictFor({ fee: ask, ask, reserve: F.reserve[1] }).kind).toBe("agreed");
  });

  it("the floor is fixed per player and window, inside its range", () => {
    for (const id of ["x", "y", "z"]) {
      const r = feeOfferReserveFor(5, 0, 1, id);
      expect(r).toBeGreaterThanOrEqual(F.reserve[0]);
      expect(r).toBeLessThanOrEqual(F.reserve[1]);
      expect(feeOfferReserveFor(5, 0, 1, id)).toBe(r);
    }
  });

  it("the slider's bounds hold the ask; an offer is clamped into them; the outlook never promises what the floor's range does not", () => {
    for (const ask of [0, 50, 12_345, 400_000, 2_750_000]) {
      const { min, max } = feeOfferBounds(ask);
      expect(min).toBeLessThanOrEqual(ask);
      expect(max).toBeGreaterThanOrEqual(ask);
      expect(clampFeeOffer(ask * 10, ask)).toBe(max);
      expect(clampFeeOffer(-1, ask)).toBe(min);
    }
    expect(feeOfferOutlookFor(F.reserve[1])).toBe("sure");
    expect(feeOfferOutlookFor(F.reserve[0])).toBe("even");
    expect(feeOfferOutlookFor(F.reserve[0] - F.counterReach - 0.01)).toBe("refuse");
  });
});

describe("rc4 F4 fee offer — through the flows", () => {
  it("no instant buy: a player under contract refuses a signing until his org agrees a fee; a free agent still signs at once", () => {
    const save = windowSave(311);
    const [target] = targetsOf(save);
    expect(target).toBeDefined();
    expect(signPlayerFlow(save, target.id, { lengthSeasons: 2 }).error).toBe("feeOfferFirst");
    expect(signingPlanFor(save, target.id, { lengthSeasons: 2 })).toEqual({ error: "feeOfferFirst" });
    const fa = save.world.freeAgentIds
      .map((id) => playerViewById(id, ctxOf(save)))
      .filter((v): v is CareerPlayerView => v !== null && v.age >= 16)
      .sort((a, b) => a.overall - b.overall)[0];
    expect(signPlayerFlow(save, fa.id, { lengthSeasons: 2 }).error).toBeUndefined();
  });

  it("an offer at the ask: nothing moves or is held while it waits, the org agrees the next day by inbox, the clock waits on it, and he signs on that fee", () => {
    const save = windowSave(312);
    const [target] = targetsOf(save);
    const ask = askOf(save, target.id);
    const snap = input(save);
    const waiting = sent(save, target.id, ask);
    const offer = feeOfferFor(waiting, target.id)!;
    expect(offer).toMatchObject({ status: "waiting", fee: ask, ask, answerDay: W_START + 1, resolveDay: W_CLOSE, windowIdx: WINDOW_IDX });
    // Nothing moved and no money is held.
    expect(waiting.finances.balance).toBe(save.finances.balance);
    expect(waiting.squad.map((p) => p.id)).toEqual(save.squad.map((p) => p.id));
    expect(waiting.world.orgs[offer.orgRef].playerIds).toContain(target.id);
    expect(input(save)).toBe(snap); // the flow never mutates its input
    // A waiting offer owes the manager nothing.
    expect(pendingDecisionsOf(waiting).some((d) => d.id === offer.id)).toBe(false);
    // The answer, the next day: an inbox line from his agent (Transfer).
    const answered = advanceTo(waiting, W_START + 1);
    const agreed = feeOfferFor(answered, target.id)!;
    expect(agreed.status).toBe("agreed");
    const mail = answered.mail.find((m) => m.titleKey === "feeOfferAgreed");
    expect(mail).toMatchObject({ kind: "offer" });
    expect(mail?.params).toMatchObject({ player: target.name, fee: ask });
    // It holds the clock like a bid: answered before the day turns (R110, no "Later").
    expect(pendingDecisionsOf(answered).find((d) => d.id === agreed.id)).toMatchObject({ kind: "bid", holds: true, canWait: false });
    expect(advanceDayFlow(answered).clock.day).toBe(answered.clock.day);
    // His terms, on the agreed fee.
    const before = answered.finances.balance;
    const signed = signPlayerFlow(answered, target.id, { lengthSeasons: 2 });
    expect(signed.error).toBeUndefined();
    expect(signed.save.squad.map((p) => p.id)).toContain(target.id);
    const feeLine = signed.save.finances.ledger.find((l) => l.kind === "transferOut" && l.refName === target.name);
    expect(feeLine?.amount).toBe(-ask);
    expect(before - signed.save.finances.balance).toBeGreaterThanOrEqual(ask);
    expect(feeOffersOf(signed.save)).toHaveLength(0);
    expect(clockHoldOf(signed.save)?.id).not.toBe(agreed.id);
  });

  it("a counter: taken, the fee is the org's price; refused far under the floor, with the tries left in the line", () => {
    const save = windowSave(313);
    const targets = targetsOf(save);
    // A counter: just under the drawn floor.
    const t1 = targets[0];
    const ask1 = askOf(save, t1.id);
    const r1 = feeOfferReserveFor(save.careerSeed, 0, WINDOW_IDX, t1.id);
    const low1 = clampFeeOffer(ask1 * (r1 - F.counterReach / 2), ask1);
    const expected = feeOfferVerdictFor({ fee: low1, ask: ask1, reserve: r1 });
    expect(expected.kind).toBe("counter");
    let s = sent(save, t1.id, low1);
    // Refused: far under the floor of another player.
    const t2 = targets[1];
    const ask2 = askOf(s, t2.id);
    const r2 = feeOfferReserveFor(save.careerSeed, 0, WINDOW_IDX, t2.id);
    const low2 = feeOfferBounds(ask2).min;
    expect(feeOfferVerdictFor({ fee: low2, ask: ask2, reserve: r2 }).kind).toBe("refused");
    s = sent(s, t2.id, low2);
    const last = Math.max(...feeOffersOf(s).map((o) => o.answerDay));
    const after = advanceTo(s, last);
    const countered = feeOfferFor(after, t1.id)!;
    expect(countered).toMatchObject({ status: "countered", offered: low1 });
    if (expected.kind === "counter") expect(countered.fee).toBe(expected.fee);
    expect(after.mail.some((m) => m.titleKey === "feeOfferCountered" && m.kind === "offer")).toBe(true);
    // The refusal: gone from the list, the line says how many tries are left.
    expect(feeOfferFor(after, t2.id)).toBeNull();
    const refused = after.mail.find((m) => m.titleKey === "feeOfferRefused");
    expect(refused?.params?.n).toBe(F.maxTries - 1);
    // Taking the counter: agreed at the org's price, then he signs on it.
    const taken = acceptFeeCounterFlow(after, countered.id);
    expect(taken.error).toBeUndefined();
    expect(feeOfferFor(taken.save, t1.id)).toMatchObject({ status: "agreed", fee: countered.fee });
    const signed = signPlayerFlow(taken.save, t1.id, { lengthSeasons: 2 });
    expect(signed.error).toBeUndefined();
    expect(signed.save.finances.ledger.find((l) => l.kind === "transferOut" && l.refName === t1.name)?.amount).toBe(-countered.fee);
  });

  it("one offer per player, a limit on offers out and on tries per window; withdrawing frees the slot", () => {
    const save = windowSave(314);
    const targets = targetsOf(save);
    // The asks read before any offer goes out (at the limit the plan itself refuses).
    const asks = new Map(targets.slice(0, F.maxOpen + 1).map((t) => [t.id, askOf(save, t.id)]));
    let s = save;
    for (const t of targets.slice(0, F.maxOpen)) s = sent(s, t.id, asks.get(t.id)!);
    expect(sendFeeOfferFlow(s, targets[0].id, 1).error).toBe("feeOfferOpen");
    expect(sendFeeOfferFlow(s, targets[F.maxOpen].id, asks.get(targets[F.maxOpen].id)!).error).toBe("feeOfferMax");
    const first = feeOfferFor(s, targets[0].id)!;
    // Withdrawing (the Deals tab, or "decline" on HQ's bid card) removes it.
    const withdrawn = declineBidFlow(s, first.id);
    expect(feeOfferFor(withdrawn, targets[0].id)).toBeNull();
    // The tries: maxTries offers for one player in a window, then no more.
    let t = withdrawn;
    for (let i = 1; i < F.maxTries; i++) {
      t = sent(t, targets[0].id, askOf(t, targets[0].id));
      t = declineBidFlow(t, feeOfferFor(t, targets[0].id)!.id);
    }
    expect(sendFeeOfferFlow(t, targets[0].id, askOf(save, targets[0].id)).error).toBe("feeOfferTries");
  });

  it("the window's last day: the answer comes when the day turns, and the agreed deal completes after the close", () => {
    const save = windowSave(315, W_CLOSE);
    const [target, other] = targetsOf(save);
    const ask = askOf(save, target.id);
    const planned = feeOfferPlanFor(save, target.id, ask);
    expect("plan" in planned && planned.plan.afterClose).toBe(true);
    const s = sent(save, target.id, ask);
    expect(feeOfferFor(s, target.id)).toMatchObject({ answerDay: W_CLOSE + 1, resolveDay: W_CLOSE + 1 });
    const after = advanceTo(s, W_CLOSE + 1);
    expect(feeOfferFor(after, target.id)?.status).toBe("agreed");
    // The window is closed: an offer for anyone else is refused, the agreed one still signs.
    expect(sendFeeOfferFlow(after, other.id, askOf(save, other.id)).error).toBe("windowClosed");
    const signed = signPlayerFlow(after, target.id, { lengthSeasons: 2 });
    expect(signed.error).toBeUndefined();
    expect(signed.save.squad.map((p) => p.id)).toContain(target.id);
  });

  it("an answered deal holds the clock at once (R110, no Later); an event in progress defers it; walking away pays nothing", () => {
    const save = windowSave(316, W_CLOSE - 2);
    const [target] = targetsOf(save);
    const s = sent(save, target.id, askOf(save, target.id));
    const answered = advanceTo(s, feeOfferFor(s, target.id)!.answerDay);
    const agreed = feeOfferFor(answered, target.id)!;
    expect(agreed.status).toBe("agreed");
    // No "Later": parking is refused and the clock waits on the answer, days before the deal's last day.
    expect(answered.clock.day).toBeLessThan(agreed.resolveDay);
    expect(pendingDecisionsOf(answered).find((d) => d.id === agreed.id)).toMatchObject({ canWait: false, holds: true });
    expect(parkDecisionFlow(answered, agreed.id).error).toBe("cannotWait");
    expect(advanceDayFlow(answered).clock.day).toBe(answered.clock.day);
    // An event in progress locks the roster: the deal is listed but holds nothing until it ends.
    const inEvent = { ...answered, activeEvent: { def: { id: "rc4-f4-test", tier: "regional" } } as unknown as CareerSave["activeEvent"] };
    expect(pendingDecisionsOf(inEvent).find((d) => d.id === agreed.id)).toMatchObject({ holds: false });
    // Walking away: the deal is off, nothing paid, the clock moves.
    const walked = declineBidFlow(answered, agreed.id);
    expect(feeOfferFor(walked, target.id)).toBeNull();
    expect(walked.finances.balance).toBe(answered.finances.balance);
    expect(advanceTo(walked, W_CLOSE + 1).squad.map((p) => p.id)).not.toContain(target.id);
  });

  it("a deal whose player left his org is off, nothing paid", () => {
    const save = windowSave(317);
    const [target] = targetsOf(save);
    const s = structuredClone(sent(save, target.id, askOf(save, target.id)));
    const org = s.world.orgs[feeOfferFor(s, target.id)!.orgRef];
    org.playerIds = org.playerIds.filter((id) => id !== target.id) as typeof org.playerIds;
    const next = advanceTo(s, W_START + 1);
    expect(feeOfferFor(next, target.id)).toBeNull();
    expect(next.mail.some((m) => m.titleKey === "feeOfferGone")).toBe(true);
  });
});

/** A snapshot of a save, for the never-mutates check. */
function input(save: CareerSave): string {
  return JSON.stringify({ squad: save.squad, balance: save.finances.balance, offers: save.feeOffers ?? null });
}
