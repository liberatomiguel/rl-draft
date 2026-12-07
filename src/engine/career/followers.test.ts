/**
 * rc.4 F5 (R411–R414): the bounded followers. The target reads what the org
 * is; the number relaxes toward it and results move it around it, never out
 * of the band, never past the ceiling ("my team has 6.5 trillion fans").
 */
import { describe, expect, it } from "vitest";
import { CAREER_FEED } from "@/config/balance";
import { followersBandOf, followersBumped, followersRelaxed, followersTargetOf, legacySizeOf, likesReachOf, type FollowersInput } from "./followers";

const B = CAREER_FEED.bounded;
const none = { regional: 0, big: 0 };
const input = (over: Partial<FollowersInput> = {}): FollowersInput => ({
  orgSize: null,
  region: "EU",
  reputation: 5,
  standing: 0,
  titles: { regional: 0, major: 0, worlds: 0 },
  recent: { now: none, last: none },
  ...over,
});

const biggestReal = input({ orgSize: "+++", reputation: 50, standing: 1 });
const midReal = input({ orgSize: "++", reputation: 24, standing: 0.5 });
const smallReal = input({ orgSize: "~", reputation: 14, standing: 0.2 });
const garage = input();

describe("the target: what the org is worth", () => {
  it("orders the orgs by size and squad: the biggest real org, a mid one, a small one, a garage club", () => {
    const [big, mid, small, found] = [biggestReal, midReal, smallReal, garage].map(followersTargetOf);
    expect(big).toBeGreaterThan(mid);
    expect(mid).toBeGreaterThan(small);
    expect(small).toBeGreaterThan(found);
    // A real org starts from its own base, far above a garage club; a garage club starts small.
    expect(big).toBeGreaterThan(500_000);
    expect(mid).toBeGreaterThan(20_000);
    expect(found).toBeLessThan(B.base * 1.2);
    expect(found).toBeGreaterThanOrEqual(B.floor);
  });

  it("reads the squad's standing, the reputation, recent titles and the region", () => {
    const at = (over: Partial<FollowersInput>) => followersTargetOf(input({ orgSize: "+", ...over }));
    expect(at({ standing: 1 })).toBeGreaterThan(at({ standing: 0 }));
    expect(at({ reputation: 80 })).toBeGreaterThan(at({ reputation: 10 }));
    expect(at({ recent: { now: { regional: 1, big: 1 }, last: none } })).toBeGreaterThan(at({}));
    expect(at({ recent: { now: none, last: { regional: 0, big: 1 } } })).toBeGreaterThan(at({}));
    expect(at({ region: "EU" })).toBeGreaterThan(at({ region: "OCE" }));
  });

  it("a founded club grows to a big org's size over a long successful career, never past the ceiling", () => {
    expect(legacySizeOf({ regional: 0, major: 0, worlds: 0 })).toBe(1);
    expect(legacySizeOf({ regional: 1, major: 0, worlds: 0 })).toBeGreaterThan(1);
    const dynasty = input({ reputation: 100, standing: 1, titles: { regional: 10, major: 5, worlds: 3 }, recent: { now: { regional: 2, big: 2 }, last: { regional: 2, big: 2 } } });
    const t = followersTargetOf(dynasty);
    expect(t).toBeGreaterThanOrEqual(followersTargetOf(biggestReal) * 0.9);
    expect(t).toBeLessThanOrEqual(B.ceiling);
    // Everything at its most: still the ceiling, never more.
    const most = input({ orgSize: "+++", reputation: 1_000, standing: 5, titles: { regional: 1e6, major: 1e6, worlds: 1e6 }, recent: { now: { regional: 99, big: 99 }, last: { regional: 99, big: 99 } } });
    expect(followersTargetOf(most)).toBe(B.ceiling);
  });
});

describe("relax and move: bounded around the target", () => {
  it("relaxes toward the target without passing it, up faster than down", () => {
    const target = 50_000;
    const up = followersRelaxed(10_000, target, 4);
    const down = followersRelaxed(250_000, target, 4);
    expect(up).toBeGreaterThan(10_000);
    expect(up).toBeLessThan(target);
    expect(down).toBeLessThan(250_000);
    expect(down).toBeGreaterThan(target);
    expect(Math.log(up / 10_000) / Math.log(target / 10_000)).toBeGreaterThan(Math.log(250_000 / down) / Math.log(250_000 / target));
    expect(followersRelaxed(10_000, target, 0)).toBe(10_000);
    expect(followersRelaxed(10_000, target, 520)).toBeCloseTo(target, -2);
  });

  it("a win streak or a losing run never leaves the band", () => {
    const target = 20_000;
    const band = followersBandOf(target);
    let n = target;
    for (let i = 0; i < 1_000; i++) n = followersBumped(n, target, CAREER_FEED.followers.title);
    expect(n).toBeLessThanOrEqual(band.hi);
    expect(n).toBeGreaterThan(target);
    for (let i = 0; i < 1_000; i++) n = followersBumped(n, target, CAREER_FEED.followers.receipt);
    expect(n).toBeGreaterThanOrEqual(band.lo);
    expect(n).toBeLessThan(target);
  });

  it("moves in full at the target, less past it, at least one follower at a small club", () => {
    const target = 10_000;
    const atTarget = followersBumped(target, target, 0.03) - target;
    const past = followersBumped(12_000, target, 0.03) - 12_000;
    expect(atTarget).toBe(300);
    expect(past).toBeGreaterThan(0);
    expect(past / 12_000).toBeLessThan(atTarget / target);
    expect(followersBumped(B.floor, B.floor, 0.001)).toBe(B.floor + CAREER_FEED.followers.minStep);
    // Toward the target from outside the band: the move is not cut.
    expect(followersBumped(1_000, target, 0.03)).toBe(1_030);
  });

  it("ten seasons of a dynasty stay near the target: no compounding (rc.3: x10 a season)", () => {
    const target = 400_000;
    let n = target;
    // 10 seasons x 32 weeks: two series won a week, a title every fourth week, relaxing between.
    for (let w = 0; w < 320; w++) {
      n = followersRelaxed(n, target, 1);
      n = followersBumped(n, target, CAREER_FEED.followers.win);
      n = followersBumped(n, target, CAREER_FEED.followers.win);
      if (w % 4 === 0) n = followersBumped(n, target, CAREER_FEED.followers.title);
    }
    expect(n).toBeLessThanOrEqual(followersBandOf(target).hi);
    expect(n).toBeGreaterThanOrEqual(target);
  });
});

describe("likes reach", () => {
  it("grows with the followers by a power, from 1 to the cap", () => {
    expect(likesReachOf(0)).toBe(1);
    expect(likesReachOf(CAREER_FEED.reachUnit)).toBe(1);
    expect(likesReachOf(40_000)).toBeGreaterThan(likesReachOf(4_000));
    expect(likesReachOf(1e12)).toBe(B.reachMax);
  });
});
