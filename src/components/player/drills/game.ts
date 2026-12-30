/** What a canvas drill is: steps that only read the input, and a drawing. The engine around it is `CanvasDrill`. */

import type { LAB_EN } from "@/content/player/drills.en";
import type { Rng } from "@/lib/rng";
import type { Stage } from "./stage";

export type Words = (typeof LAB_EN)["play"];
export type Tone = "good" | "bad" | "ink" | "gold";
export type Sound = "touch" | "note" | "boost" | "jump" | "goal" | "miss" | "whistle" | "save" | "beat";

/** What a step sets off: heard and seen, never read back. */
export interface Fx {
  /** `v`: the strength of a touch (0 to 1) or the step of a scale. */
  sound(k: Sound, v?: number): void;
  say(text: string, x: number, y: number, tone?: Tone, z?: number): void;
  burst(kind: "hit" | "goal" | "dust" | "ring", x: number, y: number, z?: number): void;
  /** One puff of the boost, from behind a car and going backwards. */
  flame(x: number, y: number, vx: number, vy: number, z?: number): void;
  shake(v: number): void;
}

/** Keys (arrows and space, nothing else: PC97) and fingers as one thing. `*Hit`: pressed on this step. Direction is -1, 0 or 1. */
export interface Input {
  x: number;
  y: number;
  go: boolean;
  goHit: boolean;
  xHit: number;
  yHit: number;
  /** Where he tapped the field, in its own units, on the step he did. */
  tap: { x: number; y: number } | null;
  /** Where his finger is on the field while it is down. */
  at: { x: number; y: number } | null;
}
export const NO_INPUT: Input = { x: 0, y: 0, go: false, goHit: false, xHit: 0, yHit: 0, tap: null, at: null };

export interface Hud {
  /** One figure per attempt so far, 0 to 1. */
  marks: readonly number[];
  of: number;
  /** Seconds left, or null: a drill without a clock. */
  clock: number | null;
  /** 0 to 1, or null: a drill without a tank. */
  fuel: number | null;
  /** A question or an order over the field. */
  ask: string | null;
}

export interface Game {
  hud: Hud;
  /** 0 to 1 when it is over. */
  done: number | null;
  step(i: Input): void;
  draw(s: Stage): void;
  /** What a good hand would press on this step, on the keys or with a finger: for the posters and the tests. */
  ideal(finger?: boolean): Partial<Input>;
  /** Screen to field, for a tap (only the drills that take one). */
  pointer?(s: Stage, x: number, y: number): { x: number; y: number };
}
export interface Setup {
  rng: Rng;
  /** 1 to 5. */
  level: number;
  /** Which variation of it: 0 the base one (PC136). */
  v?: number;
  fx: Fx;
  w: Words;
}
/** The arrow that takes him from here to there, or none when he is as good as there. */
export const arrow = (by: number, near: number): number => (Math.abs(by) > near ? Math.sign(by) : 0);
export type Make = (o: Setup) => Game;

/**
 * How a finger plays it. "drive": two arrows and a button under the field. "one": he taps or
 * holds anywhere. "field": he taps a place. "aim": he drags, and letting go is the button.
 */
export type Pad = "drive" | "one" | "field" | "aim";
