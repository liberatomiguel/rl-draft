/**
 * v2.2 ENDLESS: with FEATURES.endlessVariety off a career is byte for byte the
 * career of the base it was built on (staging rc.6, cfcf1cd). The hashes below
 * were taken by running this same file on that commit: three seasons of the
 * arc bot, the whole save at each season's end.
 */
import { describe, expect, it } from "vitest";
import { FEATURES } from "@/config/balance";
import type { CareerSave } from "@/engine/career/types";
import { playArcCareer } from "./careerArcBot";

function fnv(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16);
}

// v2.2.8: canonical org buffs change real AI ratings and match outcomes in all builds.
// Verified the previous digests pass on 03b10fe; refreshed with ENDLESS_PRINT_BASE=1.
// v2.2.9: explicit annual anchors/coaches, protected trio assembly and reviewed ratings.
// Verified v2.2.8 digests on cc00081, then captured this intentional new baseline.
const BASE: Record<string, string[]> = {
  // v2.2 BOARD: refreshed for the formerSquad fix in agePassAndIntake (every build): seasons 2-3 moved.
  // v2.2.0-rc.8: refreshed for R200 (v2.3, every build): the only difference in the save is the
  // "window closes in 6 days" news items and the ids after them (checked by diffing the saves).
  "NA:9100": ["71955c7f", "417386d", "599e5149"],
  "SAM:17019": ["7c848a16", "57392d06", "e132ed02"],
};

describe("endless variety off = the base career", () => {
  it("the flag is off in tests", () => {
    expect((FEATURES as Record<string, unknown>).endlessVariety ?? false).toBe(false);
  });
  for (const key of Object.keys(BASE)) {
    it(`${key}: three seasons hash like the base`, { timeout: 120_000 }, () => {
      const [region, seed] = key.split(":");
      const hashes: string[] = [];
      playArcCareer({
        region: region as CareerSave["identity"]["region"],
        difficulty: "normal",
        policy: "strong",
        seed: Number(seed),
        seasons: 3,
        budgetMs: 110_000,
        onSeason(moment, save) {
          if (moment === "end") hashes.push(fnv(JSON.stringify({ ...save, lastPlayedAt: 0, createdAtAppVersion: "2.1.0-rc.6" })));
        },
      });
      if (process.env.ENDLESS_PRINT_BASE === "1") console.log(`BASE ${key} ${JSON.stringify(hashes)}`);
      else expect(hashes).toEqual(BASE[key]);
    });
  }
});
