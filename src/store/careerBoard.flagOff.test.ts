/**
 * v2.2 board front: with FEATURES.board and FEATURES.realOrgStart off (every
 * build but staging), a fixed-seed career is byte-for-byte the one the base
 * (staging rc.6, cfcf1cd) played: the same save at each season's end. The
 * digests below were produced on the base commit by this same test.
 */
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { FEATURES } from "@/config/balance";
import type { CareerSave } from "@/engine/career/types";
import { playArcCareer } from "./careerArcBot";

// Base cfcf1cd gave ["a42a77a750681368", "bce87b43a025194f"]; season 2 moved only by the formerSquad fix
// (agePassAndIntake keeps world.formerSquad in every build since v2.2), checked by toggling that one line.
// v2.2.0-rc.8: both seasons moved only by R200 (v2.3, every build): the "window closes in 6 days" news items.
// v2.2.8: canonical org buffs change real AI ratings and match outcomes in all builds.
// Previous digests pass on 03b10fe; BOARD_DIGEST=1 records the intentional new baseline.
// v2.2.9: annual history and market/coach fixes change the world in every build.
// v2.2.8 baselines passed on cc00081 before capturing these digests.
// v2.3.0-rc.2: rosters v2 (new 2021-22/2024/2025 cuts and anchors) change the world in every build;
// rc.1 digests passed on a9f03080 (staging) before capturing these.
// R470/R471 (every build): the game plan and the training week change training, scrims and matches.
// The previous digests pass on staging v2.4.0-rc.9 (9d6d3b49); 144 paired seasons there and here keep ratings and win rates level.
const BASE_DIGESTS: string[] = ["a28f521765b0aa6b", "2c2afacf1f99f8e2"];

describe("flags off", () => {
  it("plays exactly as the base commit", () => {
    expect((FEATURES as Record<string, unknown>).board ?? false).toBe(false);
    const digests: string[] = [];
    const out = playArcCareer({
      region: "NA",
      difficulty: "normal",
      policy: "tuned",
      seed: 777,
      seasons: 2,
      onSeason: (moment: "start" | "end", save: CareerSave) => {
        if (moment === "end") digests.push(createHash("sha1").update(JSON.stringify({ ...save, createdAtAppVersion: "2.1.0-rc.6" })).digest("hex").slice(0, 16));
      },
      budgetMs: 600_000,
    });
    if (process.env.BOARD_DIGEST) console.log("DIGESTS", JSON.stringify(digests));
    expect(out.softlock).toBeNull();
    for (const d of digests) expect(d).not.toContain("board");
    expect(digests).toEqual(BASE_DIGESTS);
  }, 600_000);
});
