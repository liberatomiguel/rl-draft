/** Mechanics, from the side: a line of ramps, each throws him a different height. The flip on the landing is a wavedash: it keeps him fast. */

import { byLevel, varied } from "@/config/playerDrills";
import type { Game, Input, Make } from "../game";
import { STEP, clamp, mix, toward } from "../physics";
import { share } from "../score";
import { INK, track, type Stage } from "../stage";

const GROUND = 40;
const RAMP = { l: 230, h: 74 } as const;

export const dash: Make = ({ rng, level, fx, w, v }): Game => {
  const D = varied("dash", v);
  const guide = byLevel(D.guide, level);
  const car = { x: 0, y: GROUND, vx: D.speed[0] + 200, vy: 0, a: 0, spin: 0 };
  const marks: number[] = [];
  const past: { x: number; y: number }[] = [];
  let ramp = 520;
  /** The last ramp, still on the screen, and the one after this landing. */
  let gone = -1e6;
  let height = 0;
  let t = 0;
  /** Where and when this jump comes down; -1 on the ground. */
  let land = { x: 0, at: -1 };
  /** When he pressed in this jump. */
  let press = -1;
  let run = 0;
  let over = -1;
  let puff = 0;
  let burn = 0;

  const air = () => Math.sqrt((2 * height) / D.gravity) * 2;
  const next = () => {
    height = rng.range(D.height[0], byLevel(D.top, level));
  };
  next();
  const book = (off: number | null) => {
    const by = off === null ? -1 : D.window.findIndex((x) => Math.abs(off) <= x);
    const v = by < 0 ? 0 : D.pts[by];
    marks.push(v);
    run = v >= D.pts[1] ? run + 1 : 0;
    if (v) {
      car.vx = Math.min(D.speed[1], car.vx + D.gain * v);
      car.spin = 1;
      burn = 0.28;
      fx.sound("note", clamp(run, 1, 14));
      fx.burst(v === 1 ? "ring" : "hit", car.x, 30);
      fx.burst("dust", car.x, 0);
      if (v === 1) fx.shake(3);
    } else {
      car.vx = Math.max(D.speed[0], car.vx * D.lose);
      fx.sound("miss");
      fx.burst("dust", car.x, 0);
      fx.shake(4);
    }
    fx.say(v === 1 ? w.perfect : off === null ? w.missed : off < 0 ? w.early : w.late, car.x + 60, 330, v === 1 ? "good" : v ? "ink" : "bad");
    if (marks.length >= D.jumps) over = t;
  };
  /** Down, and pressed or not: a late press still has a moment. */
  let owed = -1;

  const game: Game = {
    hud: { marks, of: D.jumps, clock: null, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      car.x += car.vx * STEP;
      car.spin = Math.max(0, car.spin - STEP / 0.3);
      burn -= STEP;
      if (burn > 0) {
        fx.flame(car.x - 74, 34, car.vx - 800, 10);
        puff -= STEP;
        if (puff <= 0) {
          fx.sound("boost");
          puff = 0.09;
        }
      }
      track(past, { x: car.x - 40, y: car.y }, 14);
      if (over >= 0) {
        if (t - over > 0.9) game.done = share(marks, D.jumps);
        return;
      }
      if (land.at >= 0) {
        // In the air: the nose comes up for the landing.
        car.vy -= D.gravity * STEP;
        car.y += car.vy * STEP;
        car.a = toward(car.a, car.vy > 0 ? 0.32 : 0.2, 1.6 * STEP);
        if (i.goHit && press < 0) {
          press = t;
          fx.sound("jump");
          if (land.at - t > D.window[2]) car.spin = 1;
        }
        if (car.y <= GROUND && car.vy < 0) {
          Object.assign(car, { y: GROUND, vy: 0 });
          land = { x: 0, at: -1 };
          if (press >= 0) book(press - t);
          else owed = t;
          press = -1;
        }
        return;
      }
      car.a = toward(car.a, 0, 3 * STEP);
      if (owed >= 0) {
        if (i.goHit || t - owed > D.window[2]) {
          book(i.goHit ? t - owed : null);
          owed = -1;
        }
      }
      if (car.x > ramp) {
        if (owed >= 0) {
          book(null);
          owed = -1;
          if (over >= 0) return;
        }
        // Off the ramp: how high is the ramp's, how far is his speed's.
        car.y = GROUND + 1;
        car.vy = Math.sqrt(2 * D.gravity * height);
        car.a = 0.42;
        land = { x: car.x + car.vx * air(), at: t + air() };
        gone = ramp;
        ramp = land.x + D.speed[1] * D.floor;
        next();
        fx.sound("jump");
        fx.burst("dust", car.x, 0);
      }
    },
    ideal: () => ({ goHit: land.at >= 0 && press < 0 && land.at - t < STEP * 2 }),
    draw(s: Stage) {
      // Faster, he sees further.
      const fast = clamp((car.vx - D.speed[0]) / (D.speed[1] - D.speed[0]), 0, 1);
      const z = Math.max(Math.min(s.w / mix(1500, 1800, fast), s.free / 820), 0.22);
      const see = s.w / z;
      const cx = car.x + see * 0.24;
      s.side(cx, -(s.free / z) * s.low, z, 0.5);
      s.sideArena(cx, z, cx - see, cx + see, 1e7);
      const { g } = s;
      for (const x of [gone, ramp]) wedge(s, x);
      // Where he comes down, and a ring that closes when he does.
      if (land.at >= 0 && guide > 0) {
        const left = Math.max(0, land.at - t);
        const [sx, sy, k] = s.at(land.x, 0);
        g.globalAlpha = guide;
        g.lineWidth = 3;
        for (const [r, c] of [[92, "rgba(244,246,252,0.4)"], [92 + left * 330, left < D.window[1] ? INK.good : INK.ink]] as const) {
          g.strokeStyle = c;
          g.beginPath();
          g.ellipse(sx, sy + 4 * k, r * k, r * 0.24 * k, 0, 0, 7);
          g.stroke();
        }
        g.globalAlpha = 1;
      }
      s.shadow(car.x, 0, 0, 80, mix(0.5, 0.18, (car.y - GROUND) / 400));
      if (fast > 0.15) s.trail(past, s.tone, 80);
      s.carSide(car.x, car.y, car.spin > 0 ? car.a - (1 - car.spin) * Math.PI * 2 : car.a, s.tone, false, 170);
      if (run >= 4) {
        const [sx, sy] = s.at(car.x, 0);
        s.text(w.run(run), sx, sy + 42, s.w < 600 ? 17 : 21, INK.gold);
      }
    },
  };
  return game;
};

/** A ramp that ends at `x`. */
function wedge(s: Stage, x: number): void {
  const { g } = s;
  const [sx, sy, z] = s.at(x, 0);
  if (sx < -300 || sx - RAMP.l * z > s.w + 60) return;
  const [l, h, up] = [RAMP.l * z, RAMP.h * z, 34 * z];
  const y = sy + 16 * z;
  const quad = (p: readonly (readonly [number, number])[], fill: string) => {
    g.beginPath();
    p.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py)));
    g.fillStyle = fill;
    g.fill();
  };
  quad([[sx - l, y], [sx, y - h], [sx + up, y - h - up], [sx - l + up, y - up]], "#3d66f0");
  quad([[sx - l, y], [sx, y - h], [sx, y]], "#2747b8");
  g.strokeStyle = INK.ink;
  g.lineWidth = Math.max(3, 9 * z);
  g.beginPath();
  g.moveTo(sx, y - h);
  g.lineTo(sx + up, y - h - up);
  g.stroke();
}
