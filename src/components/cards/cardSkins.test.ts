/**
 * v2.4 special-card skins: every rarity × card type resolves to a palette and
 * frame whose static files exist; the look is the rarity's alone (v2.4.2: no
 * award palettes), and the effects grow with the rarity.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { specialCards } from "@/data";
import type { SpecialCardType, SpecialRarity } from "@/engine/types";
import { hasPoly, skinClasses, skinOf } from "./cardSkins";

const RARITIES: SpecialRarity[] = [
  "rare", "breakout", "epic", "specialist", "mythic", "legendary",
  "creator", "wings", "community", "national", "hall_of_fame", "hof_contender", "legacy",
];
const TYPES: SpecialCardType[] = [
  "moment", "major_mvp", "tournament_mvp", "worlds_mvp", "season_mvp", "mythic", "legend",
  "coach", "national", "specialist", "breakout", "season_edition", "legacy_org",
];
const root = process.cwd();
const css = readFileSync(join(root, "src", "app", "cards.css"), "utf8");

describe("special-card skins (v2.4)", () => {
  it("every rarity × type has its art, ornament and palette class", () => {
    for (const rarity of RARITIES) {
      for (const cardType of TYPES) {
        const skin = skinOf({ rarity, cardType });
        expect(existsSync(join(root, "public", "cards", "skins", `${skin.palette}.svg`))).toBe(true);
        expect(existsSync(join(root, "public", "cards", "skins", `${skin.palette}.${skin.frame}.svg`))).toBe(true);
        expect(css).toContain(`.sc-p-${skin.palette}.sc-f-${skin.frame} {`);
      }
    }
  });

  it("an award never changes the look: the rarity owns it", () => {
    for (const rarity of RARITIES) {
      const base = skinOf({ rarity, cardType: "moment" });
      for (const cardType of TYPES) expect(skinOf({ rarity, cardType })).toEqual(base);
    }
    expect(skinClasses(skinOf({ rarity: "hall_of_fame", cardType: "legend" }))).not.toContain("sc-light");
  });

  it("effects grow with the rarity, polychrome from Epic up", () => {
    const order: SpecialRarity[] = ["rare", "breakout", "epic", "specialist", "mythic", "legendary", "hall_of_fame"];
    const levels = order.map((rarity) => skinOf({ rarity }).fxLevel);
    expect(levels).toEqual([...levels].sort((a, b) => a - b));
    expect(new Set(levels).size).toBe(order.length);
    expect(hasPoly(skinOf({ rarity: "breakout" }))).toBe(false);
    for (const rarity of ["epic", "specialist", "mythic", "legendary", "hall_of_fame", "hof_contender", "national", "wings"] as const) {
      expect(hasPoly(skinOf({ rarity }))).toBe(true);
    }
    expect(css.length).toBeGreaterThan(0);
  });

  it("every special in the catalogue resolves", () => {
    for (const sp of specialCards) expect(skinClasses(skinOf(sp))).toMatch(/^sc sc-p-/);
  });
});
