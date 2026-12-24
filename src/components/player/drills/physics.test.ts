/** The training games' pure parts: the physics step, the touch, the score, and that a run depends only on its seed and its keys. */
import { describe, expect, it } from "vitest";
import { PC_TRAIN, PROGRAMS, type DrillId } from "@/config/playerCareer";
import { PLAYER_EN } from "@/content/copy.player.en";
import { createRng } from "@/lib/rng";
import { NO_INPUT, type Fx, type Input } from "./game";
import { RL, STEP, ballAt, floorBounce, flyBall, loft, strike, touch } from "./physics";
import { REGISTRY } from "./registry";
import { handBonus, share } from "./score";

const quiet: Fx = { sound() {}, say() {}, burst() {}, flame() {}, shake() {} };

describe("drill physics", () => {
  it("a throw lands where and when it was aimed", () => {
    const b = ballAt(0, 93, 500, loft(93, 400, 1.2, 650));
    for (let i = 0; i < 1.2 / STEP; i++) flyBall(b, 650);
    expect(b.x).toBeCloseTo(600, 0);
    expect(Math.abs(b.y - 400)).toBeLessThan(5);
  });

  it("the floor gives back less than it took", () => {
    const b = ballAt(0, 90, 300, -800);
    expect(floorBounce(b)).toBe(800);
    expect(b.y).toBe(RL.ballR);
    expect(b.vy).toBeGreaterThan(0);
    expect(b.vy).toBeLessThan(800);
    expect(floorBounce(b)).toBe(0);
  });

  it("the ball meets the car's box, turned as it is, and leaves along the contact", () => {
    const car = { x: 0, y: 100, a: 0, vx: 0, vy: 0 };
    expect(touch({ x: 0, y: 100 + RL.carH / 2 + RL.ballR + 1 }, car)).toBeNull();
    const b = ballAt(0, 100 + RL.carH / 2 + RL.ballR - 10, 0, -400);
    const hit = touch(b, car)!;
    expect(hit.ny).toBeCloseTo(1);
    expect(strike(b, hit, car, 0.5, 100)).toBeGreaterThan(0);
    expect(b.vy).toBeCloseTo(200);
    // Nose up, the box reaches where the flat one does not.
    const high = { x: 0, y: 100 + RL.carL / 2 + RL.ballR - 5 };
    expect(touch(high, car)).toBeNull();
    expect(touch(high, { ...car, a: Math.PI / 2 })).not.toBeNull();
  });
});

describe("drill score", () => {
  it("is the share of the marks, inside 0 and 1", () => {
    expect(share([1, 0.5, 0], 4)).toBeCloseTo(0.375);
    expect(share([1, 1, 1], 2)).toBe(1);
  });
  it("adds nothing to a C and everything to an S", () => {
    expect(handBonus(PC_TRAIN.grades[1] - 0.01)).toBe(0);
    expect(handBonus(PC_TRAIN.grades[3])).toBeCloseTo(PC_TRAIN.hand);
  });
});

describe("the nine games", () => {
  const ids = [...new Set(PROGRAMS.map((p) => p.drill))];
  const play = async (id: DrillId, seed: number, keys: (i: number) => Partial<Input>) => {
    const entry = REGISTRY[id];
    const make = await (entry.kind === "canvas" ? entry : entry.fallback).load();
    const game = make({ rng: createRng(seed), level: 2, fx: quiet, w: PLAYER_EN.LAB.play });
    let i = 0;
    while (game.done === null && i < 90 / STEP) game.step({ ...NO_INPUT, ...keys(i++) });
    return { perf: game.done, marks: [...game.hud.marks], seconds: i * STEP };
  };

  it.each(ids)("%s: ends by itself with nobody at the keys, and earns no grade", async (id) => {
    const r = await play(id, 11, () => ({}));
    expect(r.perf).not.toBeNull();
    expect(r.perf!).toBeLessThan(PC_TRAIN.grades[1]);
  });

  it.each(ids)("%s: the same seed and the same keys are the same run", async (id) => {
    const keys = (i: number): Partial<Input> => ({ x: Math.sign(Math.sin(i / 70)), go: i % 90 < 50, goHit: i % 90 === 0 });
    expect(await play(id, 5, keys)).toEqual(await play(id, 5, keys));
  });
});
