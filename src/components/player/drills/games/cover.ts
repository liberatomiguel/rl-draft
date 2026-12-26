/** Rotation, from above: the ball moves, two mates take two of the three places behind it, and he drives to the one left. */

import { DRILLS, byLevel } from "@/config/playerDrills";
import type { Game, Input, Make } from "../game";
import { STEP, clamp, hypot, lerp, mix, toward, turnTo } from "../physics";
import { share } from "../score";
import { INK, type Stage } from "../stage";

const D = DRILLS.cover;
export const FIELD = { hw: 1600, end: 2800, goal: 560 } as const;
export const CAR = 380;
export const BALL = 125;
interface P {
  x: number;
  y: number;
}
interface Car extends P {
  a: number;
  v: number;
}
export const dist = (a: P, b: P): number => hypot(a.x - b.x, a.y - b.y);
const PASS = 0.65;

/** Drives a car to a place: it turns as it goes, and slows to stop on it. */
export function drive(c: Car, to: P, top: number, turn = 6.5): void {
  const d = dist(c, to);
  const want = d < 30 ? 0 : Math.min(top, d * 4.2);
  if (d > 30) {
    const off = turnTo(c.a, Math.atan2(to.x - c.x, to.y - c.y));
    c.a += clamp(off * 9, -turn, turn) * STEP;
    c.v = toward(c.v, want * Math.max(0.25, Math.cos(off)), 5200 * STEP);
  } else c.v = toward(c.v, 0, 9000 * STEP);
  c.x += Math.sin(c.a) * c.v * STEP;
  c.y += Math.cos(c.a) * c.v * STEP;
}

/** Pressure on the ball, the middle behind it, and the far post. */
function places(b: P): [P, P, P] {
  const own = { x: 0, y: -FIELD.end };
  const d = dist(b, own);
  const side = b.x < 0 ? -1 : 1;
  return [
    { x: lerp(b.x, own.x, 400 / d), y: lerp(b.y, own.y, 400 / d) },
    { x: b.x * 0.28 - side * 60, y: lerp(b.y, own.y, 0.46) },
    { x: -side * 640, y: -FIELD.end + 520 },
  ];
}

export const cover: Make = ({ rng, level, fx, w }): Game => {
  let time = byLevel(D.time, level);
  const claims = byLevel(D.claims, level);
  const show = byLevel(D.show, level);
  const plays = byLevel(D.plays, level);
  const marks: number[] = [];
  const me: Car = { x: 0, y: -1700, a: 0, v: 0 };
  const mates: Car[] = [
    { x: -700, y: -900, a: 0, v: 0 },
    { x: 700, y: -500, a: 0, v: 0 },
  ];
  const foes: Car[] = [
    { x: 0, y: 700, a: Math.PI, v: 0 },
    { x: -900, y: 1100, a: Math.PI, v: 0 },
    { x: 900, y: 1300, a: Math.PI, v: 0 },
  ];
  const ball = { x: 0, y: 420, a: 0 };
  let from: P = { ...ball };
  let to: P = { ...ball };
  let ahead: P = { x: 0, y: 0 };
  let spots = places(ball);
  /** Which place each mate takes; the one left is his. */
  let taken: [number, number] = [0, 1];
  let mine = 2;
  let holder = 0;
  let next = 1;
  let t = 0;
  let start = 0;
  let endAt = -1;
  let gap = false;
  /** When he got to his place, -1 while he is off it. */
  let there = -1;
  let aim: P | null = null;

  const somewhere = (side: number): P => ({ x: side * rng.range(560, 1230), y: rng.range(-1050, 620) });
  ahead = somewhere(rng.chance(0.5) ? 1 : -1);
  const play = () => {
    from = { x: ball.x, y: ball.y };
    to = ahead;
    ahead = somewhere(rng.chance(0.75) ? -Math.sign(to.x) : Math.sign(to.x));
    holder = next;
    next = (holder + 1 + rng.int(0, 1)) % 3;
    spots = places(to);
    // His place is never the one he is already on, and always one he can reach.
    const ok = [0, 1, 2].filter((k) => dist(me, spots[k]) > 520 && dist(me, spots[k]) < D.speed * time * 0.62);
    mine = ok.length ? rng.pick(ok) : 1;
    const [a, b] = [0, 1, 2].filter((k) => k !== mine);
    const straight = dist(mates[0], spots[a]) + dist(mates[1], spots[b]) <= dist(mates[0], spots[b]) + dist(mates[1], spots[a]);
    taken = straight ? [a, b] : [b, a];
    start = t;
    endAt = -1;
    there = -1;
    fx.sound("touch", 0.4);
  };
  play();

  const game: Game = {
    hud: { marks, of: plays, clock: time, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      const s = t - start;
      if (i.tap) aim = { x: clamp(i.tap.x, -FIELD.hw + 120, FIELD.hw - 120), y: clamp(i.tap.y, -FIELD.end + 150, FIELD.end - 150) };
      if (i.x || i.y) {
        aim = null;
        drive(me, { x: me.x + i.x * 900, y: me.y + i.y * 900 }, D.speed, 9);
      } else drive(me, aim ?? me, D.speed, 9);
      me.x = clamp(me.x, -FIELD.hw + 100, FIELD.hw - 100);
      me.y = clamp(me.y, -FIELD.end + 120, FIELD.end - 120);
      mates.forEach((m, k) => {
        if (s > 0.18 + k * 0.16) drive(m, spots[taken[k]], 1650);
      });
      foes.forEach((f, k) => {
        const spot = k === holder ? { x: to.x + (to.x - spots[0].x) * 0.62, y: to.y + (to.y - spots[0].y) * 0.62 } : k === next ? { x: ahead.x, y: ahead.y + 260 } : { x: (ahead.x < 0 ? 1 : -1) * 620, y: Math.max(to.y, ahead.y) + 750 };
        drive(f, spot, k === holder ? 2300 : 900);
        if (k === holder && dist(f, spot) < 60) f.a += turnTo(f.a, Math.atan2(to.x - f.x, to.y - f.y)) * 0.12;
      });

      if (endAt >= 0) {
        const k = clamp((t - endAt) / 0.5, 0, 1);
        if (gap) {
          ball.x = lerp(to.x, 0, k);
          ball.y = lerp(to.y, -FIELD.end - 90, k);
          ball.a += STEP * 14;
        }
        if (t - endAt > (gap ? 0.95 : 0.3)) {
          if (marks.length >= plays) game.done = share(marks, plays);
          else {
            if (gap) Object.assign(ball, { x: 0, y: 300 });
            time *= D.faster;
            play();
          }
        }
        return;
      }
      const k = clamp(s / PASS, 0, 1);
      if (k < 1) ball.a += STEP * 12;
      ball.x = lerp(from.x, to.x, 1 - (1 - k) ** 2);
      ball.y = lerp(from.y, to.y, 1 - (1 - k) ** 2);
      game.hud.clock = Math.max(0, time - s);
      const off = dist(me, spots[mine]);
      if (off >= D.near[0]) there = -1;
      else if (there < 0) {
        there = s;
        fx.sound("touch", 0.25);
      }
      if (s >= time) {
        const n = D.near.findIndex((x) => off < x);
        const v = n < 0 ? 0 : n === 0 && there > time * D.early ? D.pts[1] : D.pts[n];
        marks.push(v);
        gap = v === 0;
        endAt = t;
        fx.sound(gap ? "miss" : "note", marks.length);
        fx.say(gap ? w.gap : v === 1 ? w.covered : w.close, spots[mine].x, spots[mine].y, gap ? "bad" : v === 1 ? "good" : "ink");
        if (!gap) fx.burst("ring", spots[mine].x, spots[mine].y);
      }
    },
    ideal: () => (endAt < 0 && t - start > 0.25 ? { tap: spots[mine] } : {}),
    pointer: (s: Stage, x: number, y: number) => s.fromTop(x, y),
    draw(s: Stage) {
      s.top(0, -620, FIELD.hw * 2 + 160, 4900);
      s.topPitch(FIELD.hw, -FIELD.end, FIELD.end, FIELD.goal, { own: true, theirs: true }, s.tone, s.rival);
      const { g } = s;
      const left = clamp((t - start) / time, 0, 1);
      if (endAt >= 0) s.ring(spots[mine].x, spots[mine].y, 230, gap ? INK.bad : INK.good, 3, gap ? `${INK.bad}33` : `${INK.good}33`);
      else if (show > 0 && t - start > PASS * 0.5) {
        g.globalAlpha = show;
        spots.forEach((p, k) => {
          const mate = claims && t - start > PASS ? taken.indexOf(k) : -1;
          if (mate < 0) return s.ring(p.x, p.y, 230, there >= 0 && k === mine ? INK.good : INK.ink, 3, "rgba(244,246,252,0.2)", [7, 9]);
          s.ring(p.x, p.y, 230, s.tone, 2, `${s.tone}22`);
          s.path([[mates[mate].x, mates[mate].y], [p.x, p.y]], `${s.tone}88`, 2, undefined, [2, 9]);
        });
        g.globalAlpha = 1;
      }
      if (aim && dist(me, aim) > 90) {
        s.path([[me.x, me.y], [aim.x, aim.y]], "rgba(244,246,252,0.35)", 2, undefined, [2, 9]);
        s.ring(aim.x, aim.y, 60, INK.ink, 2);
      }
      foes.forEach((f) => s.carTop(f.x, f.y, f.a, s.rival, CAR));
      mates.forEach((m) => s.carTop(m.x, m.y, m.a, s.tone, CAR));
      // The time he has: a ring that closes on the ball.
      if (endAt < 0) s.ring(ball.x, ball.y, mix(620, BALL + 30, left), left > 0.7 ? INK.bad : "rgba(244,246,252,0.5)", 2.5);
      s.ballRoll(ball.x, ball.y, 0, ball.a, s.heading(Math.atan2(to.x - from.x, to.y - from.y)), BALL);
      self(s, me);
    },
  };
  return game;
};

/** His own car, told apart from his mates' by a ring at its wheels. */
export function self(s: Stage, me: Car): void {
  s.ring(me.x, me.y, 225, INK.ink, 3, "rgba(244,246,252,0.12)");
  s.carTop(me.x, me.y, me.a, s.tone, CAR);
}
