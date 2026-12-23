import { describe, expect, it } from "vitest";
import { growthRoadOf } from "./growthRoad";

describe("growthRoadOf", () => {
  it("starts at the point the card prints and ends three points on", () => {
    const road = growthRoadOf({ now: 82, end: 82.25, band: { min: 84, max: 85.5 } });
    expect(road.fill).toBeCloseTo(0.5 / 3.5, 6);
    expect(road.move.from).toBeCloseTo(road.fill, 6);
    expect(road.move.to).toBeCloseTo(0.75 / 3.5, 6);
    expect(road.move.up).toBe(true);
    expect(road.marks.map((m) => m.point)).toEqual([83, 84, 85]);
    expect(road.marks[0].at).toBeCloseTo(1 / 3.5, 6);
    expect(road.bandFrom).toBeCloseTo(2 / 3.5, 6);
  });

  it("shows only the next points of a long road", () => {
    const road = growthRoadOf({ now: 70, end: 70.4, band: { min: 88, max: 92 } });
    expect(road.marks.map((m) => m.point)).toEqual([71, 72, 73]);
    expect(road.bandFrom).toBe(1);
  });

  it("is a single point long when his potential is behind him", () => {
    const road = growthRoadOf({ now: 90.2, end: 90.2, band: { min: 89, max: 90 } });
    expect(road.marks).toEqual([]);
    expect(road.fill).toBeCloseTo(0.7, 6);
    expect(road.bandFrom).toBe(1);
  });

  it("shows a loss from where he is back to where he ends", () => {
    const road = growthRoadOf({ now: 88.1, end: 87.9, band: { min: 88, max: 88 } });
    expect(road.move.up).toBe(false);
    expect(road.fill).toBeCloseTo(road.move.from, 6);
    expect(road.move.to).toBeGreaterThan(road.move.from);
  });
});
