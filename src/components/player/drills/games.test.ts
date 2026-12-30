/** Every training game: a good hand gets nearly everything, no hand gets nearly nothing, and a run lasts 20 to 30 seconds. */
import { describe, expect, it } from "vitest";
import type { DrillId } from "@/config/playerCareer";
import { PLAYER_EN } from "@/content/copy.player.en";
import { createRng } from "@/lib/rng";
import { NO_INPUT, type Fx, type Game, type Input } from "./game";
import { STEP } from "./physics";
import { REGISTRY } from "./registry";

const quiet: Fx = { sound() {}, say() {}, burst() {}, flame() {}, shake() {} };
type Hand = (g: Game, n: number) => Partial<Input>;
const idle: Hand = () => ({});
const good: Hand = (g) => g.ideal();
const finger: Hand = (g) => g.ideal(true);

async function play(id: DrillId, level: number, seed: number, hand: Hand, v = 0): Promise<{ v: number; sec: number; marks: number; of: number }> {
  const entry = REGISTRY[id];
  const make = await (entry.kind === "canvas" ? entry : entry.fallback).load();
  const g = make({ rng: createRng(seed), level, v, fx: quiet, w: PLAYER_EN.LAB.play });
  let n = 0;
  for (; g.done === null && n < 60 / STEP; n++) g.step({ ...NO_INPUT, ...hand(g, n) });
  expect(g.done, `${id} ends`).not.toBeNull();
  return { v: g.done!, sec: n * STEP, marks: g.hud.marks.length, of: g.hud.of };
}
const SEEDS = [1, 2, 3, 4, 5, 6, 7, 8];
const mean = (l: number[]) => l.reduce((a, b) => a + b, 0) / l.length;

describe.each(Object.keys(REGISTRY) as DrillId[])("%s", (id) => {
  it.each([1, 3, 5])("level %i spans the score in 20 to 30 seconds", async (level) => {
    const best = await Promise.all(SEEDS.map((x) => play(id, level, x, good)));
    const none = await Promise.all(SEEDS.map((x) => play(id, level, x, idle)));
    if (process.env.DRILLS) console.log(id, level, "good", mean(best.map((x) => x.v)).toFixed(2), Math.min(...best.map((x) => x.v)).toFixed(2), `${mean(best.map((x) => x.sec)).toFixed(1)}s`, "idle", mean(none.map((x) => x.v)).toFixed(2), `${mean(none.map((x) => x.sec)).toFixed(1)}s`);
    expect(mean(best.map((x) => x.v))).toBeGreaterThan(level === 5 ? 0.85 : 0.92);
    expect(mean(none.map((x) => x.v))).toBeLessThan(0.12);
    for (const x of [...best, ...none]) expect(x.marks).toBe(x.of);
    expect(mean(best.map((x) => x.sec))).toBeGreaterThan(18);
    expect(mean(best.map((x) => x.sec))).toBeLessThan(30);
    // Doing nothing does not hold him there either.
    expect(mean(none.map((x) => x.sec))).toBeLessThan(33);
  });

  it.each([1, 2].flatMap((v) => [v + 1, 5].map((level) => [v, level] as const)))("variation %i at level %i is fair by key and by finger (PC136)", async (v, level) => {
    const best = await Promise.all(SEEDS.map((x) => play(id, level, x, good, v)));
    const touch = await Promise.all(SEEDS.map((x) => play(id, level, x, finger, v)));
    const none = await Promise.all(SEEDS.map((x) => play(id, level, x, idle, v)));
    const [a, b, c] = [best, touch, none].map((l) => mean(l.map((x) => x.v)));
    if (process.env.DRILLS) console.log(id, "v", v, level, "good", a.toFixed(2), `${mean(best.map((x) => x.sec)).toFixed(1)}s`, "finger", b.toFixed(2), "idle", c.toFixed(2));
    expect(a).toBeGreaterThan(level === 5 ? 0.8 : 0.9);
    expect(b).toBeGreaterThan(0.78);
    expect(c).toBeLessThan(0.15);
    expect(mean(best.map((x) => x.sec))).toBeGreaterThan(17);
    expect(mean(best.map((x) => x.sec))).toBeLessThan(33);
  });

  it("is played with arrows and space alone, and with a finger as well (PC97)", async () => {
    const keys: Hand = (g) => {
      const i = g.ideal();
      expect([i.tap ?? null, i.at ?? null]).toEqual([null, null]);
      return i;
    };
    await play(id, 2, 1, keys);
    const touch = await Promise.all(SEEDS.map((x) => play(id, 3, x, finger)));
    expect(mean(touch.map((x) => x.v))).toBeGreaterThan(0.9);
  });
});
