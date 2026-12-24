import { describe, expect, it } from "vitest";
import { GEAR, HOME_COMFORT, LUX, LUX_IDS, PC_MOOD, YACHT_TRIP } from "@/config/playerCareer";
import { createSave } from "./create";
import { bizRange, bizWorth, buyBiz, buyLux, comfortOf, gearStep, luxOpen, takeTrip, tripMood, tripPrice } from "./life";
import type { PlayerSave } from "./types";

const rich = (home = 5): PlayerSave => {
  const s = createSave({ seed: 7, now: 0, name: "Kaique", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });
  s.path.ch = 7;
  s.clock.s = 10;
  s.gear.home = home;
  s.me.money = 60_000_000;
  s.me.rep = 90;
  return s;
};

describe("what the end of a career buys", () => {
  it("needs the ground it stands on", () => {
    expect(luxOpen(rich(3), "spa")).toBe(false);
    expect(luxOpen(rich(4), "spa") && luxOpen(rich(4), "jet")).toBe(true);
    expect(luxOpen(rich(4), "yacht")).toBe(false);
    expect(buyLux(rich(4), "yacht")).toBe(false);
  });

  it("adds a little to rest and to the energy saved, and stays small", () => {
    const s = rich();
    const rest = gearStep(s, "home");
    const saved = gearStep(s, "chair");
    for (const id of LUX_IDS) expect(buyLux(s, id), id).toBe(true);
    expect(gearStep(s, "home")).toBeCloseTo(rest + 0.04, 5);
    expect(gearStep(s, "chair")).toBeCloseTo(saved + 0.04, 5);
    expect(Math.max(...GEAR.chair.step) + 0.04).toBeLessThan(0.2);
    expect(gearStep(s, "pc")).toBe(0);
    expect(comfortOf(s)).toBe(PC_MOOD.comfortMax);
    expect(HOME_COMFORT[5] + LUX.yacht.comfort).toBeLessThan(PC_MOOD.comfortMax);
  });

  it("makes the week off cheap and better on his own boat, still once every four weeks", () => {
    const s = rich();
    const price = tripPrice(s, "beach");
    const family = tripPrice(s, "family");
    const mood = tripMood(s, "beach");
    buyLux(s, "yacht");
    expect(tripPrice(s, "beach")).toBeLessThan(price * (YACHT_TRIP.price + 0.05));
    expect(tripPrice(s, "beach")).toBeGreaterThan(0);
    expect(tripPrice(s, "family")).toBe(family);
    expect(tripMood(s, "beach")).toBe(mood + YACHT_TRIP.mood);
    expect(takeTrip(s, "beach")).toBe(true);
    expect(takeTrip(s, "beach")).toBe(false);
  });

  it("lets him run a tournament that pays back slowly", () => {
    const s = rich();
    expect(buyBiz(s, "circuit") && buyBiz(s, "circuit") && buyBiz(s, "circuit")).toBe(true);
    expect(buyBiz(s, "circuit")).toBe(false);
    const worth = bizWorth(s, "circuit");
    const [lo, hi] = bizRange(worth, "circuit");
    expect(lo).toBeGreaterThan(0);
    // Three splits a year: never paid back in under four years.
    expect(hi * 3 * 4).toBeLessThan(worth);
  });
});
