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
// v2.2.11: post-Kick-Off 2027 ratings change later seasons. An isolated run with
// the pre-review dataset reproduces the previous digests; first seasons are unchanged.
const BASE: Record<string, string[]> = {
  // v2.2 BOARD: refreshed for the formerSquad fix in agePassAndIntake (every build): seasons 2-3 moved.
  // v2.2.0-rc.8: refreshed for R200 (v2.3, every build): the only difference in the save is the
  // "window closes in 6 days" news items and the ids after them (checked by diffing the saves).
  // v2.3.0-rc.2: rosters v2 changes the world in every build; rc.1 digests passed on a9f03080 first.
  // rc4 F4 (R404, every build): a player leaving the squad keeps his squad overall in the world
  // (overallDelta written on leave). That alone moves NA:9100: Natto (fic:APAC:9), sold on day 150,
  // reads his squad overall at his new team (delta 4.91, not the stale 2.40), and APAC's results
  // follow. With R404 switched off the previous digests (bd21fb0b, a79ff7ae, 21c6599b) come back;
  // the fee offers and the opening moves change nothing here (both checked on the branch).
  // R470/R471 (every build): the game plan and the training week change training, scrims and matches.
  // The previous digests pass on staging v2.4.0-rc.9 (9d6d3b49); 144 paired seasons there and here keep ratings and win rates level.
  "NA:9100": ["95abe332", "afd90d75", "4b7ee11c"],
  "SAM:17019": ["bc524b41", "e3b62a25", "e8a8d84f"],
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
