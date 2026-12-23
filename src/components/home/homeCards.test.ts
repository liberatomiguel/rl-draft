/** The Home's cards are written by hand to keep the dataset off the page: they must say what the dataset says. */
import { describe, expect, it } from "vitest";
import { orgById, seasonById } from "@/data";
import { resolveSpecial } from "@/engine/cards";
import { hasSpecialPhoto, orgLogoSrc } from "@/lib/assets";
import { HOME_CARDS, HOME_CLUBS } from "./homeCards";

describe("home cards", () => {
  it.each(HOME_CARDS.map((c) => [c.id, c] as const))("%s matches the dataset", (_id, card) => {
    const real = resolveSpecial(card.special);
    const org = orgById.get(real.orgId!)!;
    const order = seasonById.get(real.seasonId!)!.order;
    const era = org.logoEras?.find((e) => order <= e.untilOrder);
    expect({ name: card.name, country: card.country, org: card.org, season: card.season, logo: card.logo }).toEqual({
      name: real.name,
      country: real.country,
      org: real.orgName,
      season: real.seasonShort,
      logo: era ? `${org.id}@${era.key}` : org.id,
    });
    expect(hasSpecialPhoto(card.id)).toBe(true);
  });

  it("the clubs exist and have a logo", () => {
    for (const id of HOME_CLUBS) {
      expect(orgById.has(id), id).toBe(true);
      expect(orgLogoSrc(id, 72), id).not.toBeNull();
    }
  });
});
