/**
 * rc.4 F5 (R411–R414), store side: a real org's followers start from its own
 * base on day one (Miguel: "no modo com org real, o sistema não está
 * funcionando"), a founded club starts small, and the load repair brings
 * rc.3's compounded numbers ("6.5 trillion fans") back into the band once.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CLUB, CAREER_FEED, FEATURES } from "@/config/balance";
import { followersBandOf } from "@/engine/career/followers";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region, TournamentState } from "@/engine/types";
import { createCareerSave } from "./careerFlow";
import { followersOf, followersTargetFor, recordFeedSeries, repairFanFeedOnLoad } from "./fanFeedFlow";

const flags = FEATURES as { fanFeed: boolean; realOrgStart: boolean; clubEra: boolean };
const before = { ...flags };
beforeAll(() => {
  flags.fanFeed = true;
  flags.realOrgStart = true;
  flags.clubEra = true;
});
afterAll(() => Object.assign(flags, before));

const ERA = CAREER_CLUB.fromSeasonIndex;
const IDENTITY = { abbrev: "ORG", managerName: "Bot", crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" } as const;

function takeover(region: Region, pick: "top" | "mid" | "last", seed = 9100): CareerSave {
  const world = computeStars(buildWorldAtCreation(seed, ERA), { seasonIndex: ERA, careerSeed: seed, difficulty: "normal" });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: ERA, difficulty: "normal", world });
  const o = list[pick === "top" ? 0 : pick === "mid" ? Math.floor(list.length / 2) : list.length - 1];
  return createCareerSave(
    { identity: { ...IDENTITY, orgName: o.name, country: o.country, region }, difficulty: "normal", rosterKey: "balanced", realOrgRef: o.ref, startSeasonIndex: ERA },
    seed,
  );
}

const founded = (region: Region, seed = 9100): CareerSave =>
  createCareerSave({ identity: { ...IDENTITY, orgName: "Garage Club", country: "BR", region }, difficulty: "normal", rosterKey: "balanced" }, seed);

/** One user series won against `opp` (a hand-built swiss round). */
const oneWin = (opp: string): TournamentState =>
  ({
    teams: { [opp]: { id: opp, name: opp } },
    swiss: { rounds: [{ round: 1, series: [{ teamAId: "user", teamBId: opp, games: [], score: [3, 1], winnerTeamId: "user", ratingDiff: 0, upset: false }], userSeriesIndex: 0 }] },
    playoffs: null,
  }) as unknown as TournamentState;

describe("a real org starts from its own base (R412)", () => {
  it("before any event, ordered by the org's size and squad, far above a founded club", () => {
    const [top, mid, last] = (["top", "mid", "last"] as const).map((p) => takeover("EU", p));
    const garage = founded("EU");
    const [a, b, c, g] = [top, mid, last, garage].map((s) => followersOf(s)!);
    expect(top.fanFeed).toBeUndefined();
    expect(a).toBe(followersTargetFor(top));
    expect(a).toBeGreaterThan(b);
    expect(b).toBeGreaterThan(g);
    expect(c).toBeGreaterThan(g);
    expect(a).toBeGreaterThan(300_000);
    expect(a).toBeLessThanOrEqual(CAREER_FEED.bounded.ceiling);
    expect(g).toBeLessThan(600);
  });

  it("the feed's first event starts it at that base (rc.3: 400 + 6 x reputation, a garage club's number)", () => {
    const save = takeover("NA", "top");
    const base = followersOf(save)!;
    recordFeedSeries(save, oneWin("rival"), { id: "x:1", name: "League", tier: "regional", seasonIndex: save.clock.seasonIndex, week: 2, day: save.clock.day } as never);
    expect(save.fanFeed!.followers).toBeGreaterThan(base);
    expect(save.fanFeed!.followers).toBeLessThanOrEqual(followersBandOf(base).hi);
    expect(save.fanFeed!.model).toBe(2);
    expect(save.fanFeed!.owner).toBe(save.identity.realOrgRef);
  });
});

describe("the load repair (R413)", () => {
  it("brings a compounded number into the band once, keeps a sane one, and is idempotent", () => {
    const save = founded("SAM");
    save.fanFeed = { v: 1, seq: 1, series: [], posts: [], answered: 0, followers: 6.5e12, offer: null };
    repairFanFeedOnLoad(save);
    const band = followersBandOf(followersTargetFor(save));
    expect(save.fanFeed.followers).toBe(band.hi);
    expect(save.fanFeed.model).toBe(2);
    const once = structuredClone(save.fanFeed);
    repairFanFeedOnLoad(save);
    expect(save.fanFeed).toEqual(once);

    const sane = founded("SAM");
    const inside = Math.round(followersTargetFor(sane) * 1.1);
    sane.fanFeed = { v: 1, seq: 1, series: [], posts: [], answered: 0, followers: inside, offer: null };
    repairFanFeedOnLoad(sane);
    expect(sane.fanFeed.followers).toBe(inside);
  });

  it("an old takeover's garage number rises to its org's band", () => {
    const save = takeover("SAM", "top");
    save.fanFeed = { v: 1, seq: 1, series: [], posts: [], answered: 0, followers: 700, offer: null };
    repairFanFeedOnLoad(save);
    expect(save.fanFeed.followers).toBe(followersBandOf(followersTargetFor(save)).lo);
  });
});

describe("time and seats", () => {
  it("relaxes toward the target as the weeks pass", () => {
    const save = founded("EU");
    const target = followersTargetFor(save);
    const hi = followersBandOf(target).hi;
    save.fanFeed = { v: 1, seq: 1, series: [], posts: [], answered: 0, followers: hi, offer: null, model: 2, at: { seasonIndex: save.clock.seasonIndex, day: save.clock.day }, owner: "founded:Garage Club" };
    expect(followersOf(save)).toBe(hi);
    save.clock = { ...save.clock, day: save.clock.day + 70 };
    const later = followersOf(save)!;
    expect(later).toBeLessThan(hi);
    expect(later).toBeGreaterThanOrEqual(followersTargetFor(save));
  });

  it("another org's feed starts from the new org's own number", () => {
    const save = founded("EU");
    save.fanFeed = { v: 1, seq: 1, series: [], posts: [], answered: 0, followers: 123_456, offer: null, model: 2, at: { seasonIndex: save.clock.seasonIndex, day: save.clock.day }, owner: "some-real-org" };
    expect(followersOf(save)).toBe(followersTargetFor(save));
  });
});
