/** v2.2.5 (#370): the career reward frontier — a replayed stretch pays nothing. */
import { describe, expect, it } from "vitest";
import { advanceFrontier, compareFrontier, frontierOf, isCareerReplay, mergeFrontiers, type CareerFrontiers } from "./rewardFrontier";

const at = (seasonIndex: number, day: number, seq: number, careerSeed = 7) => ({ careerSeed, clock: { seasonIndex, day }, seq }) as never;

describe("career reward frontier", () => {
  it("orders by season, then day, then seq", () => {
    expect(compareFrontier([1, 5, 9], [2, 1, 0])).toBeLessThan(0);
    expect(compareFrontier([2, 1, 0], [2, 1, 3])).toBeLessThan(0);
    expect(compareFrontier([2, 9, 0], [2, 1, 99])).toBeGreaterThan(0);
  });

  it("forward play is never a replay; a save taken back in time is", () => {
    let f: CareerFrontiers = {};
    for (const s of [at(0, 1, 1), at(0, 1, 1), at(0, 2, 4), at(1, 1, 5)]) {
      expect(isCareerReplay(s, f)).toBe(false);
      f = advanceFrontier(f, s);
    }
    expect(f["7"]).toStrictEqual(frontierOf(at(1, 1, 5)));
    // The file exported on the morning of the final (same day, fewer news items).
    expect(isCareerReplay(at(1, 1, 4), f)).toBe(true);
    expect(isCareerReplay(at(0, 30, 3), f)).toBe(true);
    // Once the replay passes the old frontier it pays again.
    expect(isCareerReplay(at(1, 2, 6), f)).toBe(false);
    // Another career is untouched.
    expect(isCareerReplay(at(0, 1, 0, 8), f)).toBe(false);
  });

  it("never moves back and merges two devices per career, furthest first", () => {
    const f = advanceFrontier({}, at(2, 3, 10));
    expect(advanceFrontier(f, at(1, 9, 50))).toBe(f);
    const merged = mergeFrontiers({ "7": [2, 3, 10], "9": [0, 1, 1] }, { "7": [2, 4, 0], bad: [1] as never });
    expect(merged).toStrictEqual({ "7": [2, 4, 0], "9": [0, 1, 1] });
  });
});
