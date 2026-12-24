/** The Home's cards are written by hand to keep the dataset off the page: they must say what the dataset says. */
import { describe, expect, it } from "vitest";
import { orgById, specialCards } from "@/data";
import { resolveSpecial } from "@/engine/cards";
import { hasSpecialPhoto, orgLogoSrc } from "@/lib/assets";
import { HOME_CARDS, HOME_CLUBS } from "./homeCards";

describe("home cards", () => {
  it.each(HOME_CARDS.map((c) => [c.id, c] as const))("%s matches the dataset", (id, card) => {
    const special = specialCards.find((c) => c.id === id)!;
    const real = resolveSpecial(special);
    expect(card).toEqual({
      id,
      name: real.name,
      overall: special.overall,
      rarity: special.rarity,
    });
    expect(hasSpecialPhoto(id)).toBe(true);
  });

  it("the clubs exist and have a logo", () => {
    for (const id of HOME_CLUBS) {
      expect(orgById.has(id), id).toBe(true);
      expect(orgLogoSrc(id, 72), id).not.toBeNull();
    }
  });
});
