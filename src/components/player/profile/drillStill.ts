/**
 * A picture of a training game: the game itself, played by a script for a couple of
 * seconds and stopped there. Drawn once per programme and colour, on this device.
 */

import { PROGRAMS, type DrillId, type ProgramId } from "@/config/playerCareer";
import { createRng } from "@/lib/rng";
import { NO_INPUT, type Fx, type Input, type Words } from "../drills/game";
import { STEP } from "../drills/physics";
import { REGISTRY } from "../drills/registry";
import { Sprites, loadAtlas } from "../drills/sprites";
import { Stage } from "../drills/stage";

interface Shot {
  /** Seconds played before the picture, from which run, and what is pressed until then. */
  at: number;
  seed: number;
  level: number;
  play?: (t: number) => Partial<Input>;
  /** The part of the screen that is kept: its middle and its width, 0 to 1. */
  box: readonly [number, number, number];
}
/** The one step a press falls on. */
const hit = (t: number, at: number) => t >= at && t < at + STEP;
const SHOTS: Record<ProgramId, Shot> = {
  freeplay: { at: 1.6, seed: 3, level: 2, box: [0.27, 0.62, 0.42] },
  signature: { at: 2.35, seed: 3, level: 2, box: [0.3, 0.62, 0.45] },
  shooting: { at: 2, seed: 3, level: 2, play: (t) => ({ goHit: hit(t, 1.5) || hit(t, 1.75) }), box: [0.5, 0.55, 0.6] },
  defending: { at: 2, seed: 3, level: 2, play: (t) => (hit(t, 1.55) ? { tap: { x: -420, y: 380 } } : {}), box: [0.4, 0.55, 0.8] },
  aerial: { at: 2.2, seed: 3, level: 2, play: (t) => ({ go: t % 1 < 0.6, goHit: t < STEP }), box: [0.32, 0.35, 0.55] },
  consistency: { at: 3.05, seed: 3, level: 2, play: (t) => ({ goHit: hit(t, 3) }), box: [0.3, 0.75, 0.55] },
  rotation: { at: 0.8, seed: 3, level: 2, box: [0.4, 0.45, 0.55] },
  teamplay: { at: 1.6, seed: 3, level: 2, box: [0.45, 0.45, 0.6] },
  pressure: { at: 2.2, seed: 3, level: 2, play: (t) => ({ x: t > 1 && t < 1.5 ? 1 : 0 }), box: [0.35, 0.65, 0.5] },
  replay: { at: 2.4, seed: 3, level: 2, box: [0.55, 0.5, 0.7] },
};

/** The game's screen, and the picture. */
const [W, H] = [640, 360];
const [PW, PH] = [720, 405];
const mute = new Proxy({}, { get: () => "" }) as Words;

async function shoot(drill: DrillId, tone: string, shot: Shot): Promise<string> {
  const entry = REGISTRY[drill];
  const [img, make] = await Promise.all([loadAtlas(), (entry.kind === "canvas" ? entry : entry.fallback).load()]);
  const [cx, cy, wide] = shot.box;
  const k = PW / W / wide;
  const c = document.createElement("canvas");
  [c.width, c.height] = [Math.round(W * k), Math.round(H * k)];
  const stage = new Stage(c.getContext("2d")!, new Sprites(img), tone, "sans-serif", true);
  [stage.w, stage.h] = [W, H];
  const fx: Fx = { sound: () => {}, say: () => {}, burst: (...a) => stage.burst(...a), flame: (...a) => stage.flame(...a), shake: () => {} };
  const game = make({ rng: createRng(shot.seed), level: shot.level, fx, w: mute });
  const draw = (dt: number) => {
    stage.begin();
    game.draw(stage);
    stage.end(dt);
  };
  // The sparks and the boost age with the drawing, so the last second is drawn along the way.
  for (let t = 0, n = 0; t < shot.at; t += STEP, n++) {
    game.step({ ...NO_INPUT, ...shot.play?.(t) });
    if (n % 6 === 0 && t > shot.at - 1) draw(STEP * 6);
  }
  draw(0);
  const out = document.createElement("canvas");
  [out.width, out.height] = [PW, PH];
  const left = Math.min(c.width - PW, Math.max(0, cx * c.width - PW / 2));
  const top = Math.min(c.height - PH, Math.max(0, cy * c.height - PH / 2));
  out.getContext("2d")!.drawImage(c, -left, -top);
  return new Promise((ok, no) => out.toBlob((b) => (b ? ok(URL.createObjectURL(b)) : no(new Error("no picture"))), "image/webp", 0.9));
}

const made = new Map<string, Promise<string | null>>();
let last: Promise<unknown> = Promise.resolve();
/** One after the other, so a page of them never holds the screen. */
export function drillStill(program: ProgramId, tone: string): Promise<string | null> {
  const key = `${program}|${tone}`;
  let p = made.get(key);
  if (!p) {
    const { drill } = PROGRAMS.find((x) => x.id === program)!;
    p = last.then(() => shoot(drill, tone, SHOTS[program])).catch(() => null);
    last = p;
    made.set(key, p);
  }
  return p;
}
