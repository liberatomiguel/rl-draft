/**
 * The training games' physics: Rocket League's sizes and speeds, in its own
 * units (uu) and seconds. Pure and fixed step, so a run depends on its seed
 * and on what the player pressed, never on the screen.
 */

export const STEP = 1 / 120;

export const RL = {
  ballR: 93,
  /** The Octane's box: length and height with its wheels. */
  carL: 124,
  carH: 62,
  goalH: 643,
} as const;

export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Angle and spin, for the picture. */
  a: number;
  w: number;
}
export const ballAt = (x: number, y: number, vx = 0, vy = 0): Ball => ({ x, y, vx, vy, a: 0, w: 0 });

export const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const mix = (a: number, b: number, t: number): number => lerp(a, b, clamp(t, 0, 1));
/** Moves `v` towards `to`, at most `by`. */
export const toward = (v: number, to: number, by: number): number => (v < to ? Math.min(to, v + by) : Math.max(to, v - by));
export const hypot = (x: number, y: number): number => Math.sqrt(x * x + y * y);
/** The short way round from one angle to another. */
export const turnTo = (from: number, to: number): number => Math.atan2(Math.sin(to - from), Math.cos(to - from));

/** The ball in the air for one step. */
export function flyBall(b: Ball, g: number, dt = STEP): void {
  b.vy -= g * dt;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  b.a += b.w * dt;
}

/** The floor: it bounces, slows a little and picks up the roll. Returns the speed of the landing, 0 without one. */
export function floorBounce(b: Ball, bounce = 0.6, r: number = RL.ballR): number {
  if (b.y > r || b.vy > 0) return 0;
  const hit = -b.vy;
  b.y = r;
  b.vy = hit > 60 ? hit * bounce : 0;
  b.vx *= hit > 60 ? 0.94 : 0.9985;
  b.w = b.vx / r;
  return hit;
}

export interface Hit {
  /** From the car to the ball. */
  nx: number;
  ny: number;
  depth: number;
}
/** The ball against the car's box turned by `a` (radians, nose up): null when they do not touch. */
export function touch(b: { x: number; y: number }, car: { x: number; y: number; a: number }, l: number = RL.carL, h: number = RL.carH, r: number = RL.ballR): Hit | null {
  const [c, s] = [Math.cos(car.a), Math.sin(car.a)];
  const [dx, dy] = [b.x - car.x, b.y - car.y];
  const [lx, ly] = [dx * c + dy * s, -dx * s + dy * c];
  const [qx, qy] = [clamp(lx, -l / 2, l / 2), clamp(ly, -h / 2, h / 2)];
  let [ox, oy] = [lx - qx, ly - qy];
  let d = hypot(ox, oy);
  if (d >= r) return null;
  if (d < 1e-6) [ox, oy, d] = [0, 1, 1]; // its centre is inside the box: out through the roof
  const [nx, ny] = [ox / d, oy / d];
  return { nx: nx * c - ny * s, ny: nx * s + ny * c, depth: r - d };
}

/** A touch: the ball leaves along the normal with the car's push behind it, never slower than `least`. */
export function strike(b: Ball, hit: Hit, car: { vx: number; vy: number }, bounce: number, least: number): number {
  b.x += hit.nx * hit.depth;
  b.y += hit.ny * hit.depth;
  const rel = (b.vx - car.vx) * hit.nx + (b.vy - car.vy) * hit.ny;
  if (rel > 0) return 0;
  const push = Math.max(-rel * (1 + bounce), least - rel);
  b.vx += hit.nx * push;
  b.vy += hit.ny * push;
  b.w = clamp(b.vx / RL.ballR, -9, 9);
  return push;
}

/** Vertical speed that takes a throw from height `y0` to `y1` in `t` seconds. */
export const loft = (y0: number, y1: number, t: number, g: number): number => (y1 - y0) / t + (g * t) / 2;
