import { describe, expect, it } from "vitest";
import { countUpAt } from "./countUp";

describe("countUpAt", () => {
  it("never shows a negative number when the first frame predates the start", () => {
    // The digest's 3rd place: $12,000 and 260 points, a frame stamped 16 ms early.
    expect(countUpAt(12000, -16, 900)).toBe(0);
    expect(countUpAt(260, -16, 900)).toBe(0);
  });

  it("ends exactly on the value and never overshoots", () => {
    expect(countUpAt(12000, 900, 900)).toBe(12000);
    expect(countUpAt(12000, 5000, 900)).toBe(12000);
    expect(countUpAt(260, 0, 0)).toBe(260);
  });

  it("climbs monotonically between 0 and the value", () => {
    let prev = 0;
    for (let t = 0; t <= 900; t += 15) {
      const shown = countUpAt(12000, t, 900);
      expect(shown).toBeGreaterThanOrEqual(prev);
      expect(shown).toBeLessThanOrEqual(12000);
      prev = shown;
    }
  });
});
