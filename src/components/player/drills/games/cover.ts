/**
 * Rotation, from above, as a trio does it (PC97): the first man meets the ball, the second waits behind him, the third keeps the
 * far post. When the ball moves on they turn: the first goes out wide and back to the far post, and the other two step up.
 */

import { byLevel, varied } from "@/config/playerDrills";
import { arrow, type Game, type Input, type Make } from "../game";
import { STEP, clamp, hypot, lerp, mix, toward, turnTo } from "../physics";
import { share } from "../score";
import { INK, type Stage } from "../stage";

/** The pitch in its real shape, 8 by 10, with cars three times their size so that they read. */
export const FIELD = { hw: 2050, end: 2560, goal: 450 } as const;
export const CAR = 370;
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

/** The three places behind a ball: between it and his goal, the middle further back, and the far post. */
export function places(b: P): [P, P, P] {
  const own = { x: 0, y: -FIELD.end };
  const d = dist(b, own);
  const side = b.x < 0 ? -1 : 1;
  // The further the ball, the higher and the more inside the last man stands.
  const up = clamp((b.y + 700) / 2200, 0, 1);
  return [
    { x: lerp(b.x, own.x, 340 / d), y: lerp(b.y, own.y, 340 / d) },
    { x: b.x * 0.34, y: Math.max(-FIELD.end + 640, b.y - 1200) },
    { x: -side * lerp(FIELD.goal + 60, FIELD.goal - 60, up), y: lerp(-FIELD.end + 300, -FIELD.end + 720, up) },
  ];
}
const [FIRST, SECOND, THIRD] = [0, 1, 2] as const;
/** Who was first is third next, and the others step up. */
const turned = (role: number) => (role + 2) % 3;

export const cover: Make = ({ rng, level, fx, w, v }): Game => {
  const D = varied("cover", v);
  let time = byLevel(D.time, level);
  const show = byLevel(D.show, level);
  const call = byLevel(D.call, level);
  const plays = byLevel(D.plays, level);
  const marks: number[] = [];
  const start0 = { x: rng.chance(0.5) ? 1150 : -1150, y: 300 };
  const [a0, b0, c0] = places(start0);
  // He opens as the second man, so his first job is the ball.
  const roles = [SECOND, FIRST, THIRD] as [number, number, number];
  const me: Car = { ...b0, a: 0, v: 0 };
  const mates: Car[] = [
    { ...a0, a: 0, v: 0 },
    { ...c0, a: 0, v: 0 },
  ];
  /** The corner a mate goes round on his way out, or null. */
  const round: (P | null)[] = [null, null];
  const foes: Car[] = [
    { x: start0.x, y: start0.y + 260, a: Math.PI, v: 0 },
    { x: -start0.x * 0.7, y: 900, a: Math.PI, v: 0 },
    { x: 0, y: 1900, a: Math.PI, v: 0 },
  ];
  const ball = { ...start0, a: 0 };
  let from: P = { ...start0 };
  let to: P = { ...start0 };
  let ahead: P = { ...start0 };
  let spots = places(ball);
  let mine = 0;
  let holder = 0;
  let next = 1;
  let t = 0;
  let start = 0;
  let endAt = -1;
  let gap = false;
  /** When he got to his place, -1 while he is off it. */
  let there = -1;
  let aim: P | null = null;

  /** Where the ball goes next: across more often than not, and somewhere his next place is a drive away, not under him. */
  const somewhere = (now: P, him: P, role: number): P => {
    let best: P = { x: -Math.sign(now.x || 1) * 1200, y: 200 };
    let off = Infinity;
    for (let n = 0; n < 24; n++) {
      const p = { x: (rng.chance(0.7) ? -1 : 1) * Math.sign(now.x || 1) * rng.range(750, 1600), y: rng.range(-1300, 700) };
      if (dist(p, now) < 900) continue;
      const d = dist(him, places(p)[role]);
      const miss = Math.max(0, 750 - d) + Math.max(0, d - D.speed * time * 0.66);
      if (miss < off) [best, off] = [p, miss];
      if (!miss) break;
    }
    return best;
  };
  ahead = somewhere(ball, me, turned(roles[0]));
  const play = () => {
    from = { x: ball.x, y: ball.y };
    to = ahead;
    spots = places(to);
    roles.forEach((r, k) => {
      roles[k] = turned(r);
      // Out along the side he is on, behind the second man, never across the play.
      if (k) round[k - 1] = r === FIRST ? { x: Math.sign(mates[k - 1].x || 1) * 1650, y: Math.max(-FIELD.end + 700, spots[SECOND].y - 250) } : null;
    });
    mine = roles[0];
    ahead = somewhere(to, spots[mine], turned(mine));
    holder = next;
    next = (holder + 1 + rng.int(0, 1)) % 3;
    start = t;
    endAt = -1;
    there = -1;
    game.hud.ask = call ? [w.first, w.second, w.third][mine] : null;
    fx.sound("touch", 0.4);
  };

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
        const way = round[k];
        if (way && (dist(m, way) < 420 || m.y < way.y)) round[k] = null;
        if (s > 0.12 + k * 0.12) drive(m, round[k] ?? spots[roles[k + 1]], D.mates);
        // In his place he looks at the ball.
        if (!round[k] && dist(m, spots[roles[k + 1]]) < 60) m.a += turnTo(m.a, Math.atan2(ball.x - m.x, ball.y - m.y)) * 0.05;
      });
      foes.forEach((f, k) => {
        // The one with the ball behind it, one ready where it goes next, one back in his own half.
        const spot = k === holder ? { x: to.x + (to.x - spots[0].x) * 0.7, y: to.y + (to.y - spots[0].y) * 0.7 } : k === next ? { x: ahead.x * 0.92, y: ahead.y + 520 } : { x: to.x * 0.2, y: Math.min(FIELD.end - 450, Math.max(to.y, ahead.y) + 1350) };
        drive(f, spot, k === holder ? 2400 : 1250);
        if (dist(f, spot) < 60) f.a += turnTo(f.a, Math.atan2(ball.x - f.x, ball.y - f.y)) * 0.1;
      });

      if (endAt >= 0) {
        if (gap) {
          // To the place nobody was in, and from there into the goal.
          const hole = spots[mine];
          const [a, b] = [dist(to, hole), hypot(hole.x, hole.y + FIELD.end + 90)];
          const d = clamp((t - endAt) / 0.75, 0, 1) * (a + b);
          const [p, q, u] = d < a ? [to, hole, d / a] : [hole, { x: 0, y: -FIELD.end - 90 }, (d - a) / b];
          ball.x = lerp(p.x, q.x, u);
          ball.y = lerp(p.y, q.y, u);
          ball.a += STEP * 14;
        }
        if (t - endAt > (gap ? 1 : 0.22)) {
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
        // Two on the same ball is a mistake of its own.
        fx.say(gap ? (mine !== FIRST && dist(me, to) < 620 ? w.double : w.gap) : v === 1 ? w.covered : w.close, spots[mine].x, spots[mine].y, gap ? "bad" : v === 1 ? "good" : "ink");
        // The first man gets there and the ball moves on.
        if (!gap) fx.burst(mine === FIRST ? "hit" : "ring", mine === FIRST ? to.x : spots[mine].x, mine === FIRST ? to.y : spots[mine].y);
      }
    },
    ideal(finger) {
      if (endAt >= 0 || t - start < 0.25) return {};
      const p = spots[mine];
      return finger ? { tap: p } : { x: arrow(p.x - me.x, 60), y: arrow(p.y - me.y, 60) };
    },
    pointer: (s: Stage, x: number, y: number) => s.fromTop(x, y),
    draw(s: Stage) {
      s.top(0, 0, FIELD.hw * 2 + 120, FIELD.end * 2 + 420);
      s.topPitch(FIELD.hw, -FIELD.end, FIELD.end, FIELD.goal, { own: true, theirs: true }, s.tone, s.rival);
      const { g } = s;
      const left = clamp((t - start) / time, 0, 1);
      const p = spots[mine];
      if (endAt >= 0) s.ring(p.x, p.y, 230, gap ? INK.bad : INK.good, 3, gap ? `${INK.bad}33` : `${INK.good}33`);
      else if (show > 0) {
        g.globalAlpha = show;
        s.path([[me.x, me.y], [p.x, p.y]], "rgba(244,246,252,0.4)", 2, undefined, [2, 9]);
        s.ring(p.x, p.y, 230, there >= 0 ? INK.good : INK.ink, 3, "rgba(244,246,252,0.2)", [7, 9]);
        g.globalAlpha = 1;
      }
      if (aim && dist(me, aim) > 90) s.ring(aim.x, aim.y, 60, INK.ink, 2);
      foes.forEach((f) => s.carTop(f.x, f.y, f.a, s.rival, CAR));
      mates.forEach((m) => s.carTop(m.x, m.y, m.a, s.tone, CAR));
      // The time he has: a ring that closes on the ball.
      if (endAt < 0) s.ring(ball.x, ball.y, mix(560, BALL + 30, left), left > 0.7 ? INK.bad : "rgba(244,246,252,0.5)", 2.5);
      s.ballRoll(ball.x, ball.y, 0, ball.a, s.heading(Math.atan2(to.x - from.x, to.y - from.y)), BALL);
      self(s, me);
    },
  };
  play();
  return game;
};

/** His own car, told apart from his mates' by a ring at its wheels. */
export function self(s: Stage, me: Car): void {
  s.ring(me.x, me.y, 225, INK.ink, 3, "rgba(244,246,252,0.12)");
  s.carTop(me.x, me.y, me.a, s.tone, CAR);
}
