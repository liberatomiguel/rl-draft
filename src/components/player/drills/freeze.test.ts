/**
 * No training game may stop in the middle (v2.4.1). Each one is played badly in every way we could think of, against a
 * sound and a canvas as strict as a browser's: a number that is not one throws there, and used to freeze the run.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { DrillId } from "@/config/playerCareer";
import { PLAYER_EN } from "@/content/copy.player.en";
import { createRng, type Rng } from "@/lib/rng";
import manifest from "../../../../public/drills/manifest.json";
import { soundOf } from "./sound";
import { NO_INPUT, type Fx, type Game, type Input } from "./game";
import { STEP } from "./physics";
import { REGISTRY } from "./registry";
import type { Sprites } from "./sprites";
import { Stage } from "./stage";

const bad: string[] = [];
/** Kept as well as thrown: `sfx` swallows what a sound throws. */
const refuse = (why: string): never => {
  bad.push(why);
  throw new TypeError(why);
};
const finite = (what: string, list: readonly unknown[]) => {
  for (const v of list) if (typeof v === "number" && !Number.isFinite(v)) refuse(`${what}: non-finite (${list.join(", ")})`);
};

/** An AudioParam refuses what is not a number, and an exponential ramp refuses zero. */
class Param {
  set value(v: number) {
    finite("AudioParam.value", [v]);
  }
  setValueAtTime = (v: number, t: number) => finite("setValueAtTime", [v, t]);
  exponentialRampToValueAtTime = (v: number, t: number) => {
    finite("exponentialRamp", [v, t]);
    if (v <= 0) refuse("exponentialRamp to 0");
  };
}
let played = 0;
class StrictAudio {
  state = "running";
  currentTime = 1;
  destination = {};
  createGain = () => ({ gain: new Param(), connect() {} });
  createOscillator = () => ({ type: "", frequency: new Param(), connect() {}, start: (t: number) => (played++, finite("start", [t])), stop: (t: number) => finite("stop", [t]) });
}

/** The canvas calls that throw in a browser, throwing here too; the rest do nothing. */
function strictCanvas(w: number, h: number): CanvasRenderingContext2D {
  const gradient = (...a: number[]) => {
    finite("gradient", a);
    return { addColorStop: (at: number) => finite("addColorStop", [at]) };
  };
  const calls: Record<string, unknown> = {
    canvas: { width: w, height: h },
    createLinearGradient: gradient,
    createRadialGradient: gradient,
    arc: (x: number, y: number, r: number) => {
      finite("arc", [x, y, r]);
      if (r < 0) throw new RangeError("arc: negative radius");
    },
    ellipse: (x: number, y: number, a: number, b: number) => {
      finite("ellipse", [x, y, a, b]);
      if (a < 0 || b < 0) throw new RangeError("ellipse: negative radius");
    },
    drawImage: (img: unknown, ...a: number[]) => {
      if (!img) throw new TypeError("drawImage: no picture");
      finite("drawImage", a);
    },
  };
  return new Proxy(calls, { get: (o, k: string) => (k in o ? o[k] : (...a: unknown[]) => finite(k, a)), set: () => true }) as unknown as CanvasRenderingContext2D;
}
const pic = { width: 100, height: 60 } as HTMLCanvasElement;
const has = (id: string) => {
  if (!(id in manifest.at)) throw new Error(`no picture "${id}"`);
  return pic;
};
const art = {
  car: (view: string) => has(view) && has(`${view}-paint`),
  ball: (k: number | null) => has(k === null ? "ball" : `ball${((Math.round(k) % 12) + 12) % 12}`),
  light: () => pic,
  spot: () => pic,
  stand: () => pic,
} as unknown as Sprites;

type Hand = (g: Game, n: number, r: Rng) => Partial<Input>;
const wait = (steps: number, of: Partial<Input>): Partial<Input> => (steps === 0 ? of : {});
/** What the good hand presses, some steps later or lost now and then. */
const sloppy = (late: number): Hand => {
  const queue: Partial<Input>[] = [];
  return (g) => {
    queue.push(g.ideal());
    return queue.length > late ? queue.shift()! : {};
  };
};
const HANDS: Record<string, () => Hand> = {
  nothing: () => () => ({}),
  good: () => (g) => g.ideal(),
  finger: () => (g) => g.ideal(true),
  "a little late": () => sloppy(9),
  "late": () => sloppy(16),
  "too late": () => sloppy(26),
  mashing: () => (_, n) => ({ go: n % 14 < 7, ...wait(n % 14, { goHit: true }) }),
  "holding left": () => (_, n) => ({ x: -1, ...wait(n, { xHit: -1 }), ...wait(n % 50, { goHit: true }) }),
  "holding right": () => (_, n) => ({ x: 1, go: true, ...wait(n, { xHit: 1 }), ...wait(n % 90, { goHit: true }) }),
  "holding up and down": () => (_, n) => ({ y: n % 300 < 150 ? 1 : -1, ...wait(n % 150, { yHit: n % 300 ? -1 : 1 }) }),
  "all at once": () => (_, n, r) => ({
    x: r.int(-1, 1), y: r.int(-1, 1), go: r.chance(0.5), goHit: r.chance(0.05), xHit: r.chance(0.05) ? r.pick([-1, 1]) : 0, yHit: r.chance(0.05) ? r.pick([-1, 1]) : 0,
    tap: r.chance(0.02) ? { x: r.range(-4000, 4000), y: r.range(-4000, 4000) } : null,
    at: n % 200 < 100 ? { x: r.range(-4000, 4000), y: r.range(-4000, 4000) } : null,
  }),
};
const SIZES = [[320, 400], [390, 488], [720, 480], [1150, 647]] as const;

beforeAll(async () => {
  vi.useFakeTimers();
  vi.stubGlobal("window", { AudioContext: StrictAudio, setTimeout, addEventListener() {} });
  const { sfx } = await import("@/lib/sfx");
  // The first cue builds the sound, a moment later.
  sfx.click();
  vi.advanceTimersByTime(3000);
  sfx.click();
  vi.useRealTimers();
  expect(played, "the sound is on").toBeGreaterThan(0);
});
afterAll(() => vi.unstubAllGlobals());

describe.each(Object.keys(REGISTRY) as DrillId[])("%s never stops in the middle", (id) => {
  it.each(Object.keys(HANDS))("%s", { timeout: 60_000 }, async (hand) => {
    bad.length = 0;
    const entry = REGISTRY[id];
    const make = await (entry.kind === "canvas" ? entry : entry.fallback).load();
    // The three variations of each (PC136) are three games of their own.
    for (const v of [0, 1, 2])
     for (const level of [1, 2, 3, 4, 5])
      for (const seed of [1, 2, 3]) {
        const [w, h] = SIZES[(level + seed) % SIZES.length];
        const stage = new Stage(strictCanvas(w, h), art, "#ff6a1a", "x", false);
        [stage.w, stage.h] = [w, h];
        stage.pad = w < 600 && entry.kind === "canvas" && entry.pad === "drive" ? 84 : 0;
        const fx: Fx = { sound: soundOf, say: (...a) => stage.say(...a), burst: (...a) => stage.burst(...a), flame: (...a) => stage.flame(...a), shake: (v) => stage.shake(v) };
        const g = make({ rng: createRng(seed), level, v, fx, w: PLAYER_EN.LAB.play });
        const [press, r] = [HANDS[hand](), createRng(seed + 99)];
        let n = 0;
        for (; g.done === null && n < 60 / STEP; n++) {
          g.step({ ...NO_INPUT, ...press(g, n, r) });
          if (n % 12) continue;
          stage.begin();
          g.draw(stage);
          stage.end(STEP * 12);
        }
        expect(g.done, `variation ${v}, level ${level}, seed ${seed}: it ends`).not.toBeNull();
        expect(Number.isFinite(g.done), "the score is a number").toBe(true);
        expect(g.hud.marks.length).toBe(g.hud.of);
        expect(bad, `variation ${v}, level ${level}, seed ${seed}: nothing refused`).toEqual([]);
      }
  });
});
