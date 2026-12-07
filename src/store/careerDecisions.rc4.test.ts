/**
 * rc4 F3 (R383, R386, R389–R391): the queue holds every choice the manager
 * owes, the locker room's talks and the media days' offers included, with
 * their own clock rules kept (they never hold; a talk's last day to answer is
 * the day before the staff answer it; an offer stands until its deadline).
 * And the duplicates are gone: the "lighter week" insert is the locker room's
 * load talk, the "media day" insert is the media days' offer.
 */

import { describe, expect, it } from "vitest";
import { CAREER_CALENDAR, FEATURES } from "@/config/balance";
import { CAREER_INSERTS_CATALOG, insertById } from "@/data/career/inserts";
import { insertEligible, insertMerged, rollInsertFor } from "@/engine/career/inserts";
import { emptyLockerRoom, type LockerTalk } from "@/engine/career/lockerRoom";
import { emptyMediaDays } from "@/engine/career/mediaDays";
import type { CareerSave } from "@/engine/career/types";
import { clockHoldOf, pendingDecisionsOf, talkLastDayOf } from "./careerDecisions";
import { advanceDayFlow, createCareerSave, type CreateCareerInput } from "./careerFlow";

const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Queue Four",
    abbrev: "QFO",
    managerName: "Bot",
    country: "BR",
    region: "EU",
    crestId: "shield",
    colors: { primary: "#f97316", secondary: "#fde68a" },
    buffType: "consistency",
  },
  difficulty: "normal",
  style: "balanced",
  rosterKey: "balanced",
};

function fresh(seed = 38_303): CareerSave {
  const save = createCareerSave(INPUT, seed);
  for (let s = 0; s < 2; s++) for (let w = 1; w <= CAREER_CALENDAR.weeksPerSeason; w++) save.flags[`insertRolled:${s}:${w}`] = true;
  save.sponsorOffers = null;
  save.pendingOffers = [];
  return save;
}

function withLoadTalk(save: CareerSave): LockerTalk {
  const talk: LockerTalk = {
    id: "talk:load",
    playerId: save.squad[1].id,
    topic: "load",
    answers: ["lighten", "keepLoad"],
    neutral: "keepLoad",
    opened: { seasonIndex: save.clock.seasonIndex, day: save.clock.day },
    deadline: { seasonIndex: save.clock.seasonIndex, day: save.clock.day + 7 },
    variant: 1,
  };
  save.lockerRoom = { ...emptyLockerRoom(), talks: [talk], seq: 1 };
  return talk;
}

describe("rc4 F3: talks and media days in the one queue", () => {
  it.runIf(FEATURES.lockerRoom)("a talk is a decision that never holds; its last day is the day before the staff answer", () => {
    const save = fresh();
    const without = structuredClone(save);
    const talk = withLoadTalk(save);
    const d = pendingDecisionsOf(save).find((x) => x.kind === "talk");
    expect(d?.id).toBe(talk.id);
    expect(d?.holds).toBe(false);
    expect(d?.deadline).toEqual(talkLastDayOf(talk));
    expect(talkLastDayOf(talk).day).toBe(talk.deadline.day - 1);
    // It adds no hold: the clock stops (the board's package with its flag on) or moves exactly as without it.
    expect(clockHoldOf(save)?.id ?? null).toBe(clockHoldOf(without)?.id ?? null);
    expect(advanceDayFlow(save).clock).toEqual(advanceDayFlow(without).clock);
  });

  it.runIf(FEATURES.lockerRoom)("what holds today comes first; a talk waits behind it", () => {
    const save = fresh();
    withLoadTalk(save);
    save.pendingInsert = { id: "ins-showmatch", day: save.clock.day };
    const kinds = pendingDecisionsOf(save).map((d) => d.kind);
    expect(kinds.indexOf("insert")).toBeLessThan(kinds.indexOf("talk"));
  });

  it.runIf(FEATURES.mediaDays)("a media day's offer stands until its deadline and never holds", () => {
    const save = fresh();
    const without = structuredClone(save);
    const day = save.clock.day;
    save.mediaDays = { ...emptyMediaDays(), seq: 1, offers: [{ id: "media:7", brand: 0, playerId: save.squad[0].id, seasonIndex: save.clock.seasonIndex, made: day, from: day + 2, to: day + 3, deadline: day + 1, cash: 900, events: [], status: "open" }] };
    const d = pendingDecisionsOf(save).find((x) => x.kind === "media");
    expect(d?.holds).toBe(false);
    expect(d?.deadline).toEqual({ seasonIndex: save.clock.seasonIndex, day: day + 1 });
    expect(clockHoldOf(save)?.id ?? null).toBe(clockHoldOf(without)?.id ?? null);
    const past = structuredClone(save);
    past.clock = { ...past.clock, day: day + 2 };
    expect(pendingDecisionsOf(past).some((x) => x.kind === "media")).toBe(false);
  });
});

describe("rc4 F3: one situation, one trigger (R390, R391)", () => {
  it("only the lighter-week and media-day inserts are merged, each into its system", () => {
    const merged = CAREER_INSERTS_CATALOG.filter((d) => d.mergedInto).map((d) => [d.id, d.mergedInto]);
    expect(merged).toEqual([
      ["ins-media-day", "mediaDays"],
      ["ins-rest-request", "lockerLoad"],
    ]);
    expect(insertMerged(insertById.get("ins-rest-request")!)).toBe(FEATURES.lockerRoom);
    expect(insertMerged(insertById.get("ins-media-day")!)).toBe(FEATURES.mediaDays);
  });

  it("with the systems on, the merged inserts never roll (and the others still do)", () => {
    const seen = new Set<string>();
    for (const seed of [1, 2, 3, 4, 5, 6]) {
      const save = createCareerSave(INPUT, 38_400 + seed);
      save.reputation = 60; // every rep gate open
      save.finances.balance = 1_000_000;
      for (let s = 0; s < 2; s++) {
        save.clock = { ...save.clock, seasonIndex: s, day: 200 };
        for (let w = 1; w <= CAREER_CALENDAR.weeksPerSeason; w++) {
          const d = rollInsertFor({ ...save, insertsSeen: [] }, w);
          if (d) seen.add(d.id);
        }
      }
    }
    if (FEATURES.lockerRoom) expect(seen.has("ins-rest-request")).toBe(false);
    if (FEATURES.mediaDays) expect(seen.has("ins-media-day")).toBe(false);
    expect(seen.size).toBeGreaterThan(3);
    const save = fresh();
    save.reputation = 60;
    expect(insertEligible(insertById.get("ins-media-day")!, save)).toBe(!FEATURES.mediaDays);
    expect(insertEligible(insertById.get("ins-rest-request")!, save)).toBe(!FEATURES.lockerRoom);
  });
});
