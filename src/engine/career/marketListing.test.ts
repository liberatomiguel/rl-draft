/** The Market screen lists every contracted player; bots and flow keep the short page. */
import { describe, expect, it } from "vitest";
import { isCompetitiveAge, playerViewById } from "./development";
import { listingFor } from "./market";
import { buildWorldAtCreation } from "./worldSim";

describe("the market's contracted players", () => {
  it("allContracted lists every one of them, once, best first", () => {
    const seed = 9100;
    const world = buildWorldAtCreation(seed);
    const ctx = { world, seasonIndex: 0, careerSeed: seed };
    const squadIds = Object.values(world.orgs)[0].playerIds.slice(0, 3);
    const expected = Object.values(world.orgs)
      .flatMap((o) => o.playerIds)
      .filter((id) => !squadIds.includes(id) && isCompetitiveAge(playerViewById(id, ctx)?.age ?? 0));

    const all = listingFor({ ...ctx, squadIds, signableCap: 70, allContracted: true }).contracted;
    expect(all.map((c) => c.view.id).sort()).toEqual([...expected].sort());
    for (let i = 1; i < all.length; i++) expect(all[i].view.overall).toBeLessThanOrEqual(all[i - 1].view.overall);

    const page = listingFor({ ...ctx, squadIds }).contracted;
    expect(page.length).toBeLessThan(all.length);
    expect(page).toEqual(all.slice(0, page.length));
  });
});
