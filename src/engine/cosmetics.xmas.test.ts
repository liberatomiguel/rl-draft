import { describe, expect, it } from "vitest";
import { cosmeticById } from "@/data/cosmetics";
import { cosmeticFacts, deriveOwnedIds, lockerItems, refreshOwned } from "./cosmetics";

const GIFT = ["xmas-title-north-pole-mvp", "xmas-banner-snow-day"];
const owned = (lastDay: string | null) => deriveOwnedIds(cosmeticFacts({ login: { lastDay, best: 1 } } as never)).filter((id) => GIFT.includes(id));

describe("the Christmas 2026 login gift", () => {
  it("is paid for a login counted from 24 to 26 December, inclusive", () => {
    for (const day of ["2026-12-24", "2026-12-25", "2026-12-26"]) expect(owned(day), day).toEqual(GIFT);
    for (const day of ["2026-12-23", "2026-12-27", "2025-12-25", "2027-12-25", null]) expect(owned(day), String(day)).toEqual([]);
  });

  it("stays after the window, and is never listed as locked", () => {
    const got = refreshOwned({}, cosmeticFacts({ login: { lastDay: "2026-12-25" } } as never), "2026-12-25T10:00:00.000Z");
    const later = refreshOwned(got, cosmeticFacts({ login: { lastDay: "2027-02-01" } } as never));
    expect(Object.keys(later)).toEqual(expect.arrayContaining(GIFT));
    for (const id of GIFT) {
      const def = cosmeticById.get(id)!;
      expect(def.tier).toBe("epic");
      expect(lockerItems({}, def.kind).locked.map((c) => c.id)).not.toContain(id);
    }
  });
});
