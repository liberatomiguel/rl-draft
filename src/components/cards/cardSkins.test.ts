/**
 * v2.4 special-card skins: every rarity × card type resolves to a palette and
 * frame whose static files exist, editions recolour only the ranked rarities,
 * and the tier (shape, frame, effects) always stays the rarity's.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { specialCards } from "@/data";
import type { SpecialCardType, SpecialRarity } from "@/engine/types";
import { skinClasses, skinOf } from "./cardSkins";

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

  it("editions recolour inside the rarity: palette changes, tier stays", () => {
    const mythic = skinOf({ rarity: "mythic", cardType: "moment" });
    const worlds = skinOf({ rarity: "mythic", cardType: "worlds_mvp" });
    expect(worlds.palette).toBe("worlds");
    expect({ ...worlds, palette: "mythic" }).toEqual(mythic);
    expect(skinOf({ rarity: "epic", cardType: "major_mvp" }).palette).toBe("major");
    expect(skinOf({ rarity: "epic", cardType: "tournament_mvp" }).palette).toBe("major");
    expect(skinOf({ rarity: "epic", cardType: "season_mvp" }).palette).toBe("season-mvp");
    expect(skinOf({ rarity: "rare", cardType: "season_edition" }).palette).toBe("season-ed");
    expect(skinOf({ rarity: "rare", cardType: "season_edition" }).tier).toBe(1);
  });

  it("the special rarities own their look outright", () => {
    for (const rarity of ["hall_of_fame", "hof_contender", "legacy", "national", "wings", "creator", "community"] as const) {
      expect(skinOf({ rarity, cardType: "worlds_mvp" })).toEqual(skinOf({ rarity, cardType: "moment" }));
    }
    expect(skinClasses(skinOf({ rarity: "hall_of_fame", cardType: "legend" }))).not.toContain("sc-light"); // v2.4.1: photos with a background
  });

  it("every special in the catalogue resolves", () => {
    for (const sp of specialCards) expect(skinClasses(skinOf(sp))).toMatch(/^sc sc-p-/);
  });
});
