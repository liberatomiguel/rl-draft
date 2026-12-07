/**
 * rc4 F3 (R387, R388): every decision also arrives as mail, and the mail says
 * whether it still waits. A source that sends its own mail (a talk, a media
 * day, a bid) gets it stamped; one that sends none (the weekly insert, an
 * invite) gets one mail of its own that opens HQ. Answering marks the mail
 * answered; a decision the day passed by marks it lapsed. The inbox's "Reply
 * needed" reads that state, not the mail's key.
 */

import { describe, expect, it } from "vitest";
import { CAREER_CALENDAR, FEATURES } from "@/config/balance";
import { weekOfDay } from "@/engine/career/calendar";
import { emptyLockerRoom, type LockerTalk } from "@/engine/career/lockerRoom";
import { emptyMediaDays } from "@/engine/career/mediaDays";
import type { CareerEventDef, CareerSave, MailItem } from "@/engine/career/types";
import { mailNeedsReply } from "@/components/career/news/newsView";
import { pendingDecisionsOf } from "./careerDecisions";
import { createCareerSave, resolveInsertFlow, type CreateCareerInput } from "./careerFlow";
import { DECISION_MAIL_PREFIX, decisionHrefOf, decisionIdForTalk, decisionIdOfHash, decisionMailAfter, mailDecisionOf, waitingDecisionIdsOf } from "./decisionInbox";

const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Inbox Org",
    abbrev: "INB",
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

function fresh(seed = 38_301): CareerSave {
  const save = createCareerSave(INPUT, seed);
  for (let s = 0; s < 2; s++) for (let w = 1; w <= CAREER_CALENDAR.weeksPerSeason; w++) save.flags[`insertRolled:${s}:${w}`] = true;
  save.sponsorOffers = null;
  save.pendingOffers = [];
  save.mail = [];
  return save;
}

function withTalk(base: CareerSave, topic: LockerTalk["topic"], params?: LockerTalk["params"]): { save: CareerSave; talk: LockerTalk } {
  const save = structuredClone(base);
  const player = save.squad[0];
  const talk: LockerTalk = {
    id: "talk:1",
    playerId: player.id,
    topic,
    answers: topic === "side" ? ["enterHim", "passCup"] : ["lighten", "keepLoad"],
    neutral: topic === "side" ? "passCup" : "keepLoad",
    opened: { seasonIndex: save.clock.seasonIndex, day: save.clock.day },
    deadline: { seasonIndex: save.clock.seasonIndex, day: save.clock.day + 7 },
    variant: 0,
    ...(params ? { params } : {}),
  };
  save.lockerRoom = { ...emptyLockerRoom(), talks: [talk], seq: 1 };
  save.seq += 1;
  save.mail = [
    { id: `m:${save.seq}`, kind: "club", titleKey: `lockerTalk_${topic}`, bodyKey: `lockerTalk_${topic}_0`, params: { player: player.name, talkId: talk.id }, fromKey: "staff", seasonIndex: save.clock.seasonIndex, day: save.clock.day, read: false } as MailItem,
    ...save.mail,
  ];
  return { save, talk };
}

function cupOn(save: CareerSave, day: number): CareerEventDef {
  return { id: `${save.clock.seasonIndex}:${weekOfDay(day)}:unofficial`, seasonIndex: save.clock.seasonIndex, week: weekOfDay(day), day, split: 1, format: "single", tier: "t3", name: "Test Cup", teamSize: 1 } as CareerEventDef;
}

describe("rc4 F3: the decision's mail", () => {
  it("the weekly insert gets one mail of its own, opening HQ; answering it marks it answered", () => {
    const prev = fresh();
    const next = structuredClone(prev);
    next.pendingInsert = { id: "ins-showmatch", day: next.clock.day };
    decisionMailAfter(prev, next);
    const id = pendingDecisionsOf(next).find((d) => d.kind === "insert")!.id;
    const own = next.mail.filter((m) => m.titleKey === `${DECISION_MAIL_PREFIX}insert`);
    expect(own).toHaveLength(1);
    expect(own[0].params?.decision).toBe(id);
    expect(own[0].params?.insert).toBe("ins-showmatch");
    expect(own[0].linkTo).toBe(decisionHrefOf(id));
    expect(mailNeedsReply(own[0], waitingDecisionIdsOf(next))).toBe(true);

    // The same write again delivers nothing new.
    const again = structuredClone(next);
    decisionMailAfter(next, again);
    expect(again.mail.filter((m) => m.titleKey === `${DECISION_MAIL_PREFIX}insert`)).toHaveLength(1);

    const answered = resolveInsertFlow(next, "b").save;
    decisionMailAfter(next, answered);
    const mailNow = answered.mail.find((m) => m.params?.decision === id)!;
    expect(mailDecisionOf(mailNow, waitingDecisionIdsOf(answered))).toEqual({ id, state: "answered" });
    expect(mailNeedsReply(mailNow, waitingDecisionIdsOf(answered))).toBe(false);
  });

  it.runIf(FEATURES.lockerRoom)("a talk's own mail is stamped (no second mail); answered, it says so; lapsed, it says that", () => {
    const prev = fresh();
    const { save: next, talk } = withTalk(prev, "load");
    decisionMailAfter(prev, next);
    const talkMail = (s: CareerSave) => s.mail.find((m) => m.params?.talkId === talk.id)!;
    expect(next.mail.filter((m) => m.params?.decision === talk.id)).toHaveLength(1);
    expect(next.mail.some((m) => m.titleKey === `${DECISION_MAIL_PREFIX}talk`)).toBe(false);
    expect(talkMail(next).params?.decision).toBe(talk.id);
    expect(mailNeedsReply(talkMail(next), waitingDecisionIdsOf(next))).toBe(true);

    // Answered in the same day: the decision left the queue while the clock stood still.
    const answered = structuredClone(next);
    answered.lockerRoom!.talks[0].answer = "lighten";
    decisionMailAfter(next, answered);
    expect(mailDecisionOf(talkMail(answered), waitingDecisionIdsOf(answered))?.state).toBe("answered");

    // Left to its deadline: the clock moved and the staff answered.
    const lapsed = structuredClone(next);
    lapsed.clock = { ...lapsed.clock, day: talk.deadline.day };
    lapsed.lockerRoom!.talks[0].answer = "keepLoad";
    lapsed.lockerRoom!.talks[0].auto = true;
    decisionMailAfter(next, lapsed);
    expect(mailDecisionOf(talkMail(lapsed), waitingDecisionIdsOf(lapsed))?.state).toBe("lapsed");
  });

  it.runIf(FEATURES.mediaDays)("a media day's own mail is stamped with its offer", () => {
    const prev = fresh();
    const next = structuredClone(prev);
    const day = next.clock.day;
    next.mediaDays = {
      ...emptyMediaDays(),
      seq: 1,
      offers: [{ id: "media:1", brand: 0, playerId: next.squad[0].id, seasonIndex: next.clock.seasonIndex, made: day, from: day + 3, to: day + 4, deadline: day + 2, cash: 1_000, events: [], status: "open" }],
    };
    next.mail = [{ id: "m:99", kind: "club", titleKey: "mediaOffer", params: { player: next.squad[0].name, offerId: "media:1" }, fromKey: "sponsor", seasonIndex: next.clock.seasonIndex, day, read: false } as MailItem];
    decisionMailAfter(prev, next);
    expect(pendingDecisionsOf(next).some((d) => d.kind === "media" && d.id === "media:1" && !d.holds)).toBe(true);
    expect(next.mail.filter((m) => m.params?.decision === "media:1")).toHaveLength(1);
    expect(next.mail.find((m) => m.id === "m:99")?.params?.decision).toBe("media:1");
  });

  it.runIf(FEATURES.lockerRoom)("a 1v1 talk about the cup on offer is ONE decision with the invite (R386), announced by his talk's mail", () => {
    const base = fresh();
    base.unofficialOffer = cupOn(base, base.clock.day + 5);
    base.pendingEventDef = null;
    const { save: next, talk } = withTalk(base, "side", { eventId: base.unofficialOffer.id, size: 1 });
    const queue = pendingDecisionsOf(next);
    expect(queue.filter((d) => d.kind === "talk")).toHaveLength(0);
    const invite = queue.find((d) => d.kind === "invite")!;
    expect(invite).toBeDefined();
    expect(decisionIdForTalk(next, talk.id)).toBe(invite.id);
    decisionMailAfter(base, next);
    expect(next.mail.some((m) => m.titleKey === `${DECISION_MAIL_PREFIX}invite`)).toBe(false);
    expect(next.mail.find((m) => m.titleKey === "lockerTalk_side")?.params?.decision).toBe(invite.id);
  });

  it("an unstamped mail never asks (rc.9 tagged every bid ever received)", () => {
    const save = fresh();
    const old = { id: "m:1", kind: "offer", titleKey: "incomingBid", params: { player: "X" }, fromKey: "staff", seasonIndex: 0, day: 1, read: true } as MailItem;
    expect(mailNeedsReply(old, waitingDecisionIdsOf(save))).toBe(false);
  });

  it("the HQ link round-trips through the hash", () => {
    expect(decisionIdOfHash(decisionHrefOf("insert:ins-showmatch:0:12").replace("/career", ""))).toBe("insert:ins-showmatch:0:12");
    expect(decisionIdOfHash("#news")).toBeNull();
  });
});
