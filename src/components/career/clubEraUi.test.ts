import { describe, expect, it } from "vitest";
import { clubEventDef } from "@/engine/career/calendar";
import { clubEventPrize } from "@/engine/career/clubEra";
import { clubPrizePoolOf, clubRewardRowsOf } from "./clubEraUi";

const SEASON = 6;

describe("what the lobby says a club event pays", () => {
  it("a Regional Series stop shows its own table, not $0", () => {
    const def = clubEventDef(SEASON, { kind: "series", region: "NA", stop: 1 });
    const rows = clubRewardRowsOf(def, "normal")!;
    expect(rows.reduce((n, r) => n + r.count, 0)).toBe(16);
    expect(rows[0].prize).toBe(clubEventPrize(def.club!, "champion", SEASON, "normal"));
    expect(clubPrizePoolOf(def, "normal")!).toBeGreaterThan(rows[0].prize);
  });
});
