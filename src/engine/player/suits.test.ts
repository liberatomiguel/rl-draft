/** "Suits you" (PC94): each style of player has a play, and a level hand has none. */
import { describe, expect, it } from "vitest";
import { overallOf, startAttrs } from "./growth";
import { bestPlay, suitsPlay } from "./match";
import type { ArchetypeId } from "./types";

const day1 = (arch: ArchetypeId) => {
  const attrs = startAttrs(arch);
  return { attrs, ovr: overallOf(attrs), mechs: [], sign: null, arch };
};

describe("the play that suits him", () => {
  it.each([["mechanical", "solo"], ["icecold", "demos"], ["anchor", "demos"], ["playmaker", "passing"], ["veteranmind", "passing"], ["allround", null]] as const)("%s: %s", (arch, play) => {
    expect(suitsPlay(day1(arch))).toBe(play);
  });

  it("follows what he becomes, not the order of the list", () => {
    const x = day1("allround");
    expect(suitsPlay({ ...x, attrs: { ...x.attrs, mechanics: 58, offense: 58 } })).toBe("solo");
    expect(suitsPlay({ ...x, attrs: { ...x.attrs, experience: 58, consistency: 58 } })).toBe("passing");
    expect(suitsPlay({ ...x, attrs: { ...x.attrs, defense: 58, clutch: 58 } })).toBe("demos");
    // Skills count: three levels of dribbling make it his.
    expect(bestPlay({ ...x, mechs: [{ id: "dribble", level: 3, serves: "solo" }] })).toBe("solo");
  });
});
