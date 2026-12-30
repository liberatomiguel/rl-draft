/** Replay analysis, from above: the play runs and stops. Find the man out of place, or say where the ball crosses the line; then it runs on and shows it. */

import { byLevel, varied } from "@/config/playerDrills";
import { type Game, type Input, type Make } from "../game";
import { STEP, clamp, lerp } from "../physics";
import { share } from "../score";
import { INK, type Stage } from "../stage";
import { BALL, CAR, FIELD, dist, places } from "./cover";

interface P {
  x: number;
  y: number;
}
interface Look {
  kind: "man" | "ball";
  ball: readonly P[];
  /** Ours, then theirs: where each starts and where he is when it stops. */
  cars: readonly { from: P; to: P }[];
  wrong: number;
  /** Where he should be, or where the ball crosses. */
  right: P;
  line: number;
}
const ease = (k: number) => k * k * (3 - 2 * k);
/** A point `k` of the way along a line of points, by length. */
export function along(list: readonly P[], k: number): P {
  const parts = list.slice(1).map((p, i) => dist(list[i], p));
  let left = clamp(k, 0, 1) * parts.reduce((a, b) => a + b, 0);
  for (let i = 0; i < parts.length; i++) {
    if (left <= parts[i] || i === parts.length - 1) return { x: lerp(list[i].x, list[i + 1].x, parts[i] ? left / parts[i] : 0), y: lerp(list[i].y, list[i + 1].y, parts[i] ? left / parts[i] : 0) };
    left -= parts[i];
  }
  return list[0];
}
export const spot: Make = ({ rng, level, fx, w, v }): Game => {
  const D = varied("spot", v);
  const run = byLevel(D.run, level);
  const think = byLevel(D.think, level);
  const marks: number[] = [];
  const near = (p: P, by: number): P => ({ x: clamp(p.x + rng.range(-by, by), -1800, 1800), y: clamp(p.y + rng.range(-by, by), -2350, 2350) });

  function man(): Look {
    const side = rng.chance(0.5) ? 1 : -1;
    const from = { x: -side * rng.range(200, 900), y: rng.range(500, 1200) };
    const at = { x: side * rng.range(900, 1550), y: rng.range(-500, 450) };
    // First man on the ball, second in the middle behind it, third at the far post: the same places the rotation training teaches.
    const good = places(at);
    const wrong = rng.int(0, 2);
    const bad: P[] = [
      // Past the ball and out of the play; on it with the first man; up the pitch with nobody at the back.
      { x: at.x - side * rng.range(900, 1400), y: at.y + rng.range(1000, 1400) },
      { x: at.x - side * 460, y: at.y - 170 },
      { x: -side * rng.range(900, 1400), y: at.y + rng.range(0, 500) },
    ];
    const ours = good.map((p, k) => (k === wrong ? bad[k] : near(p, 70)));
    const foes = [
      { x: at.x + side * 90, y: at.y + 300 },
      { x: -side * rng.range(150, 500), y: at.y + rng.range(500, 900) },
      { x: rng.range(-400, 400), y: rng.range(1700, 2100) },
    ];
    // What the hole costs: the ball goes to it, and then in.
    const hole = good[wrong];
    return {
      kind: "man",
      ball: [from, at, wrong === 2 ? { x: hole.x, y: hole.y + 260 } : hole, { x: 0, y: -FIELD.end - 60 }],
      cars: [...ours, ...foes].map((to) => ({ from: near({ x: to.x * 0.6 + rng.range(-300, 300), y: to.y + rng.range(-200, 500) }, 260), to })),
      wrong,
      right: hole,
      line: 0,
    };
  }
  function flight(): Look {
    const side = rng.chance(0.5) ? 1 : -1;
    const wall = FIELD.hw - BALL;
    const a = { x: -side * rng.range(300, 1100), y: rng.range(1000, 1700) };
    const hit = { x: side * wall, y: a.y - rng.range(900, 1500) };
    const line = -rng.range(900, 1700);
    // Off the wall at the angle it came, a little slower across.
    const slope = ((hit.y - a.y) / Math.abs(hit.x - a.x)) * rng.range(1, 1.12);
    const x = clamp(hit.x - side * ((line - hit.y) / slope), -wall, wall);
    const cross = { x, y: Math.abs(x) === wall ? hit.y + slope * wall * 2 : line };
    const end = { x: clamp(x - side * (500 / -slope), -wall, wall), y: line - 500 };
    const cars = [
      { x: a.x + side * -90, y: a.y + 280 },
      { x: rng.range(-900, 900), y: rng.range(-300, 500) },
      { x: rng.range(-400, 400), y: -2200 },
      { x: a.x + rng.range(500, 800) * side, y: a.y + 500 },
      { x: rng.range(-900, 900), y: rng.range(700, 1400) },
      { x: rng.range(-1100, 1100), y: rng.range(-900, -300) },
    ].map((to) => ({ from: near(to, 420), to: near(to, 60) }));
    return { kind: "ball", ball: [a, hit, { x: cross.x, y: line }, end], cars, wrong: -1, right: { x: cross.x, y: line }, line };
  }

  let look = man();
  let t = 0;
  let from = 0;
  /** When it stopped, and when he answered. */
  let held = -1;
  let told = -1;
  let pick: P | null = null;
  let cursor = 0;
  /** Share of the ball's way that he sees before it stops. */
  const seen = () => {
    const all = look.ball.slice(1).reduce((a, p, i) => a + dist(look.ball[i], p), 0);
    const first = dist(look.ball[0], look.ball[1]);
    return look.kind === "man" ? first / all : (first * 0.72) / all;
  };

  /** The mate on that side of the one he is on: the nearest to the arrow's line. */
  const beside = (k: number, x: number, y: number): number => {
    const a = look.cars[k].to;
    let best = k;
    let least = Infinity;
    look.cars.slice(0, 3).forEach((c, i) => {
      const [dx, dy] = [c.to.x - a.x, c.to.y - a.y];
      const [on, off] = [dx * x + dy * y, Math.abs(dx * y - dy * x)];
      if (i !== k && on > 60 && on + off * 2 < least) [best, least] = [i, on + off * 2];
    });
    return best;
  };
  const answer = (p: P | null) => {
    told = t;
    pick = p;
    const quick = 1 - clamp((t - held) / think, 0, 1) * 0.12;
    let v = 0;
    if (p && look.kind === "man") {
      const k = look.cars.slice(0, 3).reduce((a, c, i) => (dist(p, c.to) < dist(p, look.cars[a].to) ? i : a), 0);
      v = k === look.wrong ? 1 : 0;
      pick = look.cars[k].to;
    } else if (p) {
      const n = D.near.findIndex((x) => Math.abs(p.x - look.right.x) < x);
      v = n < 0 ? 0 : D.pts[n];
    }
    marks.push(v ? Math.min(1, v * quick + 0.04) : 0);
    fx.sound(v >= 0.75 ? "note" : v ? "touch" : "miss", marks.length);
    const at = look.kind === "man" ? look.cars[look.wrong].to : look.right;
    fx.say(!p ? w.time : v >= 1 ? w.right : v ? w.close : w.wrong, at.x, at.y, v >= 0.75 ? "good" : v ? "ink" : "bad");
    game.hud.ask = null;
    game.hud.clock = null;
  };

  const game: Game = {
    hud: { marks, of: D.looks, clock: null, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      if (held < 0) {
        if (t - from >= run) {
          held = t;
          cursor = 0;
          fx.sound("whistle");
          game.hud.ask = look.kind === "man" ? w.whoIsOut : w.whereCrosses;
        }
        return;
      }
      if (told < 0) {
        game.hud.clock = Math.max(0, think - (t - held));
        if (look.kind === "man") {
          if (i.xHit || i.yHit) cursor = beside(cursor, i.xHit, i.yHit);
          if (i.tap) {
            const tap = i.tap;
            if (look.cars.slice(0, 3).some((c) => dist(c.to, tap) < 480)) answer(tap);
          } else if (i.goHit) answer(look.cars[cursor].to);
        } else {
          cursor = clamp(cursor + i.x * 1500 * STEP, -FIELD.hw + BALL, FIELD.hw - BALL);
          if (i.tap) answer({ x: i.tap.x, y: look.line });
          else if (i.goHit) answer({ x: cursor, y: look.line });
        }
        if (told < 0 && t - held > think) answer(null);
        return;
      }
      if (t - told > D.after + 0.3) {
        if (marks.length >= D.looks) {
          game.done = share(marks, D.looks);
          return;
        }
        look = marks.length % 2 ? flight() : man();
        from = t;
        held = told = -1;
        pick = null;
      }
    },
    ideal(finger) {
      if (held < 0 || told >= 0 || t - held < 0.8) return {};
      if (finger) return { tap: look.kind === "man" ? look.cars[look.wrong].to : look.right };
      if (look.kind === "ball") return Math.abs(look.right.x - cursor) > 20 ? { x: Math.sign(look.right.x - cursor) } : { goHit: true };
      if (cursor === look.wrong) return { goHit: true };
      for (const [xHit, yHit] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) if (beside(cursor, xHit, yHit) === look.wrong) return { xHit, yHit };
      return { yHit: 1 };
    },
    pointer: (s: Stage, x: number, y: number) => s.fromTop(x, y),
    draw(s: Stage) {
      s.top(0, 0, FIELD.hw * 2 + 120, FIELD.end * 2 + 420);
      s.topPitch(FIELD.hw, -FIELD.end, FIELD.end, FIELD.goal, { own: true, theirs: true }, s.tone, s.rival);
      const { g } = s;
      const k0 = held < 0 ? clamp((t - from) / run, 0, 1) : 1;
      const k1 = told < 0 ? 0 : clamp((t - told) / D.after, 0, 1);
      const cut = seen();
      const pos = look.cars.map((c) => ({ x: lerp(c.from.x, c.to.x, ease(k0)), y: lerp(c.from.y, c.to.y, ease(k0)) }));
      const stopped = held >= 0;
      if (look.kind === "ball" && stopped) {
        s.path([[-FIELD.hw, look.line], [FIELD.hw, look.line]], INK.gold, 3, undefined, [10, 9]);
        const x = pick ? pick.x : cursor;
        s.ring(x, look.line, BALL + 25, INK.ink, 3, "rgba(244,246,252,0.14)");
        if (told >= 0) s.ring(look.right.x, look.line, BALL + 25, INK.good, 3.5);
      }
      if (look.kind === "man" && stopped && told < 0) {
        pos.slice(0, 3).forEach((p, i) => s.ring(p.x, p.y, 250, i === cursor ? INK.ink : "rgba(244,246,252,0.45)", i === cursor ? 3 : 2, undefined, i === cursor ? undefined : [7, 8]));
      }
      if (look.kind === "man" && told >= 0) {
        const p = pos[look.wrong];
        s.path([[p.x, p.y], [look.right.x, look.right.y]], INK.good, 3, undefined, [3, 10]);
        s.ring(look.right.x, look.right.y, 230, INK.good, 3, `${INK.good}26`);
        if (pick && dist(pick, p) > 10) s.ring(pick.x, pick.y, 250, INK.bad, 3);
        s.ring(p.x, p.y, 250, INK.good, 3);
      }
      pos.forEach((p, i) => {
        const c = look.cars[i];
        const back = i > 2 ? Math.PI : 0;
        const d = dist(c.from, c.to);
        s.carTop(p.x, p.y, d > 60 ? Math.atan2(c.to.x - c.from.x, c.to.y - c.from.y) : back, i < 3 ? s.tone : s.rival, CAR);
      });
      const now = told >= 0 ? lerp(cut, 1, look.kind === "man" ? ease(k1) : k1) : cut * k0;
      const b = along(look.ball, now);
      const back = told >= 0 ? Math.max(0, now - 0.3) : 0;
      s.trail(Array.from({ length: 16 }, (_, i) => along(look.ball, lerp(back, now, i / 15))), told >= 0 && look.kind === "ball" ? INK.good : INK.ink, 110);
      s.ballRoll(b.x, b.y, 0, (told >= 0 ? k1 * 9 + 6 : k0 * 6) * 2, 0, BALL);
      // The replay's own bar.
      const [bw, by] = [Math.min(s.w - 48, 520), s.free - 16];
      const bx = (s.w - bw) / 2;
      const p = told >= 0 ? lerp(0.62, 1, k1) : k0 * 0.62;
      g.fillStyle = "rgba(214,226,255,0.2)";
      g.fillRect(bx, by, bw, 4);
      g.fillStyle = INK.ink;
      g.fillRect(bx, by, bw * p, 4);
      g.fillStyle = INK.orange;
      g.fillRect(bx + bw * 0.62 - 1.5, by - 4, 3, 12);
    },
  };
  return game;
};
