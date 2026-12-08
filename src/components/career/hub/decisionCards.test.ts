/**
 * rc4 F3 (R383–R386): the one decision card's model. Every source with an
 * adapter gives two to four options, each with its gains and its costs in
 * words (and its figure when it has one), says what a lapse does and when, or
 * that the clock waits, and reads in both languages without a hole.
 */

import { describe, expect, it } from "vitest";
import { CAREER_CALENDAR, FEATURES } from "@/config/balance";
import { CAREER_INSERTS_CATALOG } from "@/data/career/inserts";
import { CAREER_EN, type CareerCopy } from "@/content/copy.career.en";
import { CAREER_PT } from "@/content/copy.career.pt";
import { weekOfDay } from "@/engine/career/calendar";
import { emptyLockerRoom, type LockerTalk, type TalkAnswer, type TalkTopic } from "@/engine/career/lockerRoom";
import { emptyMediaDays } from "@/engine/career/mediaDays";
import type { CareerEventDef, CareerSave, TransferOffer } from "@/engine/career/types";
import { pendingDecisionsOf, type PendingDecision } from "@/store/careerDecisions";
import { createCareerSave, type CreateCareerInput } from "@/store/careerFlow";
import { decisionCardOf, type DecisionCardModel } from "./decisionCards";

const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Card Org",
    abbrev: "CRD",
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

function fresh(): CareerSave {
  const save = createCareerSave(INPUT, 38_302);
  for (let s = 0; s < 2; s++) for (let w = 1; w <= CAREER_CALENDAR.weeksPerSeason; w++) save.flags[`insertRolled:${s}:${w}`] = true;
  save.sponsorOffers = null;
  save.pendingOffers = [];
  return save;
}

const TALKS: Record<TalkTopic, { answers: TalkAnswer[]; neutral: TalkAnswer }> = {
  bench: { answers: ["promiseMinutes", "earnIt", "blunt"], neutral: "earnIt" },
  bid: { answers: ["promiseStay", "promiseMinutes", "focus"], neutral: "focus" },
  request: { answers: ["sell", "promiseMinutes", "refuse"], neutral: "refuse" },
  load: { answers: ["lighten", "keepLoad"], neutral: "keepLoad" },
  more: { answers: ["pushHim", "holdBack"], neutral: "holdBack" },
  side: { answers: ["enterHim", "passCup"], neutral: "passCup" },
  start: { answers: ["startHim", "notYet"], neutral: "notYet" },
};

function talkSave(topic: TalkTopic): CareerSave {
  const save = fresh();
  const talk: LockerTalk = {
    id: `talk:${topic}`,
    playerId: save.squad[0].id,
    topic,
    ...TALKS[topic],
    opened: { seasonIndex: 0, day: save.clock.day },
    deadline: { seasonIndex: 0, day: save.clock.day + 7 },
    variant: 0,
    params: topic === "side" ? { eventId: "none", size: 2 } : topic === "start" ? { outId: save.squad[1].id, eventId: "none" } : undefined,
  };
  save.lockerRoom = { ...emptyLockerRoom(), talks: [talk], seq: 1 };
  return save;
}

function cupOn(save: CareerSave, day: number): CareerEventDef {
  return { id: `${save.clock.seasonIndex}:${weekOfDay(day)}:unofficial`, seasonIndex: save.clock.seasonIndex, week: weekOfDay(day), day, split: 1, format: "single", tier: "t3", name: "Test Cup", teamSize: 1 } as CareerEventDef;
}

function bid(save: CareerSave): TransferOffer {
  const p = save.squad[0];
  return { id: "bid:card:1", direction: "out", playerId: p.id, playerName: p.name, fee: 20_000, salaryPerSplit: 0, lengthSeasons: 2, role: "starter", otherRef: Object.keys(save.world.orgs)[0], status: "pending", resolveSeason: save.clock.seasonIndex, resolveDay: save.clock.day + 3, factors: [], blockbuster: true };
}

const HOLE = /undefined|NaN|\[object|\{\w+\}/;

function cardsOf(save: CareerSave, C: CareerCopy): { d: PendingDecision; model: DecisionCardModel | null }[] {
  return pendingDecisionsOf(save).map((d) => ({ d, model: decisionCardOf(save, d, C) }));
}

function check(model: DecisionCardModel, label: string): void {
  expect(model.options.length, label).toBeGreaterThanOrEqual(2);
  expect(model.options.length, label).toBeLessThanOrEqual(4);
  expect(model.title, label).toBeTruthy();
  expect(model.context, label).toBeTruthy();
  for (const text of [model.title, model.context, model.lapse ?? "", model.figure?.value ?? "", model.figure?.label ?? ""]) expect(text, label).not.toMatch(HOLE);
  for (const o of model.options) {
    expect(o.label, `${label}/${o.key}`).toBeTruthy();
    expect(o.label, `${label}/${o.key}`).not.toMatch(HOLE);
    expect(o.pros.length + o.cons.length, `${label}/${o.key} has no gain and no cost`).toBeGreaterThan(0);
    for (const l of [...o.pros, ...o.cons]) {
      expect(l.text, `${label}/${o.key}`).toBeTruthy();
      expect(`${l.text} ${l.value ?? ""}`, `${label}/${o.key}`).not.toMatch(HOLE);
    }
  }
  // Either a lapse (what and when, with its default tagged once) or the clock waits.
  if (model.lapse) expect(model.options.filter((o) => o.lapse), label).toHaveLength(1);
  else expect(model.holds, `${label}: no lapse line, so the clock must wait`).toBe(true);
}

describe.each([
  ["en", CAREER_EN],
  ["pt", CAREER_PT],
] as const)("rc4 F3: the decision card (%s)", (lang, C) => {
  it("every weekly insert", () => {
    for (const def of CAREER_INSERTS_CATALOG) {
      const save = fresh();
      save.pendingInsert = { id: def.id, day: save.clock.day };
      const card = cardsOf(save, C).find((c) => c.d.kind === "insert");
      expect(card?.model, def.id).toBeTruthy();
      check(card!.model!, `${lang}:${def.id}`);
      expect(card!.model!.holds).toBe(true);
    }
  });

  it.runIf(FEATURES.lockerRoom)("every locker-room talk: its answers, no lapse, holding the clock (rc.5, R437)", () => {
    for (const topic of Object.keys(TALKS) as TalkTopic[]) {
      const save = talkSave(topic);
      const card = cardsOf(save, C).find((c) => c.d.kind === "talk");
      expect(card?.model, topic).toBeTruthy();
      const m = card!.model!;
      check(m, `${lang}:talk:${topic}`);
      expect(m.holds).toBe(true);
      expect(m.lapse).toBeNull();
      expect(m.options.map((o) => o.key)).toEqual(TALKS[topic].answers);
      expect(m.options.some((o) => o.lapse)).toBe(false);
      expect(m.subject.type).toBe("player");
    }
  });

  it.runIf(FEATURES.mediaDays)("a media day: pay against days away; holds the clock, no lapse (rc.5, R437)", () => {
    const save = fresh();
    const day = save.clock.day;
    save.mediaDays = { ...emptyMediaDays(), seq: 1, offers: [{ id: "media:1", brand: 1, playerId: save.squad[0].id, seasonIndex: 0, made: day, from: day + 3, to: day + 5, deadline: day + 2, cash: 1_500, events: [{ id: "e", name: "Some Open" }], tired: true, status: "open" }] };
    const m = cardsOf(save, C).find((c) => c.d.kind === "media")!.model!;
    check(m, `${lang}:media`);
    expect(m.options.some((o) => o.lapse)).toBe(false);
    expect(m.lapse).toBeNull();
    expect(m.holds).toBe(true);
    expect(m.figure?.value).toBeTruthy();
  });

  it("an invite, and an invite a player asked to play (one card, three answers)", () => {
    const plain = fresh();
    plain.unofficialOffer = cupOn(plain, plain.clock.day + 5);
    const a = cardsOf(plain, C).find((c) => c.d.kind === "invite")!.model!;
    check(a, `${lang}:invite`);
    expect(a.options).toHaveLength(2);
    if (!FEATURES.lockerRoom) return;
    const asked = talkSave("side");
    asked.unofficialOffer = cupOn(asked, asked.clock.day + 5);
    asked.lockerRoom!.talks[0].params = { eventId: asked.unofficialOffer.id, size: 1 };
    const cards = cardsOf(asked, C);
    expect(cards.some((c) => c.d.kind === "talk")).toBe(false);
    const b = cards.find((c) => c.d.kind === "invite")!.model!;
    check(b, `${lang}:invite+side`);
    expect(b.options.map((o) => o.key)).toEqual(["with", "without", "pass"]);
  });

  it("a bid: the fee, the wage bill and what refusing a Blockbuster costs", () => {
    const save = fresh();
    save.pendingOffers = [bid(save)];
    const m = cardsOf(save, C).find((c) => c.d.kind === "bid")!.model!;
    check(m, `${lang}:bid`);
    expect(m.tags.length).toBeGreaterThan(0);
    expect(m.options[0].pros.length).toBeGreaterThanOrEqual(1);
    expect(m.options[1].cons.length).toBeGreaterThanOrEqual(1);
  });

  it("rc4 integration: a fee offer the org answered, their price or his terms, or walk away", () => {
    const save = fresh();
    const org = Object.values(save.world.orgs).find((o) => o.playerIds.length > 0)!;
    const day = save.clock.day;
    const base = { id: "fee:card:1", playerId: org.playerIds[0], playerName: "Target", orgRef: org.ref, fee: 45_000, ask: 50_000, seasonIndex: save.clock.seasonIndex, day, windowIdx: 0 as const, answerDay: day, resolveDay: day + 10 };
    save.feeOffers = [{ ...base, offered: 30_000, status: "countered" }];
    const c = cardsOf(save, C).find((x) => x.d.id === base.id)!;
    check(c.model!, `${lang}:feeOffer:countered`);
    expect(c.model!.options.map((o) => o.key)).toEqual(["acceptCounter", "walk"]);
    expect(c.model!.options[0].cons).toHaveLength(2); // the fee when he signs, and how far above the offer
    expect(c.model!.lapse).toBeNull();
    // During an event the clock runs: the card says when the deal lapses, and walking away is that answer.
    const running = decisionCardOf(save, { ...c.d, holds: false }, C)!;
    check(running, `${lang}:feeOffer:event`);
    expect(running.options.find((o) => o.lapse)?.key).toBe("walk");
    save.feeOffers = [{ ...base, status: "agreed" }];
    const a = cardsOf(save, C).find((x) => x.d.id === base.id)!.model!;
    check(a, `${lang}:feeOffer:agreed`);
    expect(a.options.map((o) => o.key)).toEqual(["terms", "walk"]);
    expect(a.options.every((o) => o.act.type === "feeOffer")).toBe(true);
    // An offer still waiting for its answer is no decision yet.
    save.feeOffers = [{ ...base, status: "waiting" }];
    expect(cardsOf(save, C).some((x) => x.d.id === base.id)).toBe(false);
  });
});
