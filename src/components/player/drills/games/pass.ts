/** Team play, from above: he has the ball. Two mates run and the goal is ahead: one of the three opens for a moment. */

import { byLevel, varied } from "@/config/playerDrills";
import type { Game, Input, Make } from "../game";
import { STEP, clamp, hypot, lerp, mix, toward } from "../physics";
import { share } from "../score";
import { INK, type Stage } from "../stage";
import { BALL, CAR, FIELD, dist, drive, self } from "./cover";

interface P {
  x: number;
  y: number;
}
const GOAL: P = { x: 0, y: FIELD.end };

/** How close somebody is to the line from a to b. */
export function offLine(p: P, a: P, b: P): number {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const u = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return hypot(p.x - a.x - dx * u, p.y - a.y - dy * u);
}

export const pass: Make = ({ rng, level, fx, w, v }): Game => {
  const D = varied("pass", v);
  const time = byLevel(D.time, level);
  const press = byLevel(D.press, level);
  const lanes = byLevel(D.lanes, level);
  const window = byLevel(D.open, level);
  const marks: number[] = [];
  const car = (x: number, y: number, a = 0) => ({ x, y, a, v: 0 });
  const me = car(0, -1300);
  const mates = [car(-900, 0), car(900, 0)];
  /** Two markers, and the man in front of him. */
  const foes = [car(0, 0, Math.PI), car(0, 0, Math.PI), car(0, 900, Math.PI)];
  const ball = { x: 0, y: 0, a: 0 };
  let runs: { from: P; to: P; burst: P }[] = [];
  /** 0 and 1: a mate; 2: the goal. */
  let free = 0;
  let opens = 1.5;
  let t = 0;
  let start = 0;
  let sent: { who: number; from: P; to: P; at: number; for: number; ok: boolean; cut: P } | null = null;
  let shot: { from: P; to: P; at: number } | null = null;
  let endAt = -1;

  const set = () => {
    Object.assign(me, car(rng.range(-260, 260), -1450));
    free = rng.pick([0, 0, 1, 1, 2]);
    opens = rng.range(0.9, 0.9 + time * 0.28);
    runs = [-1, 1].map((side) => {
      const from = { x: side * rng.range(950, 1500), y: rng.range(-700, -100) };
      const to = { x: side * rng.range(850, 1450), y: from.y + rng.range(500, 900) };
      // He runs for the far post, in front of the goal.
      return { from, to, burst: { x: side * rng.range(500, 900), y: Math.min(1750, to.y + rng.range(700, 950)) } };
    });
    mates.forEach((m, k) => Object.assign(m, car(runs[k].from.x, runs[k].from.y)));
    foes.forEach((f, k) => {
      const p = k < 2 ? cutOff(k) : { x: me.x * 0.5, y: 500 };
      Object.assign(f, car(p.x, p.y, Math.PI));
    });
    sent = shot = null;
    endAt = -1;
    start = t;
  };
  /** Where a marker stands to close the line to his man. */
  function cutOff(k: number): P {
    return { x: lerp(me.x, mates[k].x, 0.7), y: lerp(me.y, mates[k].y, 0.7) };
  }
  const target = (k: number): P => {
    if (k === 2) return GOAL;
    const m = mates[k];
    const sec = dist(me, m) / D.ball;
    return { x: clamp(m.x + Math.sin(m.a) * m.v * sec, -1800, 1800), y: Math.min(2300, m.y + Math.cos(m.a) * m.v * sec) };
  };
  /** Whoever would reach the ball on that line, or null. */
  const blocker = (k: number) => {
    const to = target(k);
    return foes.find((f) => offLine(f, me, to) < D.cut) ?? null;
  };
  set();
  const end = (v: number, text: string, tone: "gold" | "ink" | "bad", p: P) => {
    marks.push(v);
    fx.say(text, p.x, p.y, tone);
    endAt = t;
  };

  const game: Game = {
    hud: { marks, of: D.plays, clock: time, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      const s = t - start;
      const open = s > opens && s < opens + window;

      runs.forEach((r, k) => {
        const m = mates[k];
        const goes = free === k && s > opens - 0.12;
        const u = clamp(s / (opens + 0.4), 0, 1);
        drive(m, goes ? r.burst : { x: lerp(r.from.x, r.to.x, u), y: lerp(r.from.y, r.to.y, u) }, goes ? 1500 : 760);
      });
      foes.forEach((f, k) => {
        if (k < 2) {
          // The one whose man breaks away is late, then gets back on the line.
          const late = free === k && s > opens - 0.12 && s < opens + window;
          drive(f, late ? { x: f.x + (runs[k].from.x > 0 ? -1 : 1) * 260, y: f.y - 120 } : cutOff(k), late ? 420 : 1250 * press + 500);
        } else {
          // In front of him: closes in, unless he bites on a mate and leaves the goal open.
          const bites = free === 2 && open;
          const side = runs[0].from.y > runs[1].from.y ? -1 : 1;
          const near = lerp(1700, 330, clamp(s / time, 0, 1));
          drive(f, bites ? { x: me.x + side * 760, y: me.y + 900 } : { x: lerp(me.x, 0, near / 4000), y: me.y + near }, bites ? 1500 : 1300);
        }
      });
      if (!sent && endAt < 0) {
        drive(me, { x: me.x * 0.98, y: -700 }, 300);
        ball.x = me.x + Math.sin(me.a) * 250;
        ball.y = me.y + Math.cos(me.a) * 250;
        ball.a += 3 * STEP;
        game.hud.clock = Math.max(0, time - s);
        let who = i.xHit ? (i.xHit < 0 ? 0 : 1) : i.yHit > 0 ? 2 : -1;
        if (i.tap) {
          const tap = i.tap;
          const d = [dist(tap, mates[0]), dist(tap, mates[1]), dist(tap, { x: 0, y: FIELD.end - 100 }) * 0.7];
          const k = d.indexOf(Math.min(...d));
          if (d[k] < 620) who = k;
        }
        if (who >= 0) {
          const cut = blocker(who);
          const to = target(who);
          sent = { who, from: { ...ball }, to, at: t, for: dist(ball, to) / D.ball, ok: !cut, cut: cut ? { x: cut.x, y: cut.y } : to };
          fx.sound("touch", 0.7);
          fx.burst("hit", ball.x, ball.y);
        } else if (s >= time) {
          fx.sound("miss");
          end(0, w.tackled, "bad", me);
        }
        return;
      }
      if (sent && endAt < 0) {
        const { who, from, to, ok, cut } = sent;
        const stop = ok ? 1 : clamp(dist(from, cut) / Math.max(1, dist(from, to)), 0.1, 1);
        const k = (t - sent.at) / sent.for;
        ball.a += 16 * STEP;
        ball.x = lerp(from.x, to.x, Math.min(k, stop));
        ball.y = lerp(from.y, to.y, Math.min(k, stop));
        if (k >= stop && !shot) {
          if (!ok) {
            fx.sound("miss");
            end(D.pts.cut, w.cut, "bad", ball);
          } else if (who === 2) {
            goal();
          } else {
            const alone = Math.min(...foes.map((f) => dist(f, mates[who]))) > D.space;
            if (alone && mates[who].y > 100) {
              shot = { from: { ...ball }, to: { x: (mates[who].x < 0 ? 1 : -1) * 300, y: FIELD.end + 60 }, at: t };
              fx.sound("touch", 1);
              fx.burst("hit", ball.x, ball.y);
            } else {
              fx.sound("note", 2);
              end(D.pts.kept, w.kept, "ink", ball);
            }
          }
        }
        if (shot) {
          const u = clamp((t - shot.at) / (dist(shot.from, shot.to) / 3400), 0, 1);
          ball.x = lerp(shot.from.x, shot.to.x, u);
          ball.y = lerp(shot.from.y, shot.to.y, u);
          if (u >= 1) goal();
        }
      }
      if (endAt >= 0 && t - endAt > 0.75) {
        if (marks.length >= D.plays) game.done = share(marks, D.plays);
        else set();
      }
    },
    ideal(finger) {
      if (sent || endAt >= 0 || t - start < opens + 0.25 || blocker(free)) return {};
      return finger ? { tap: free === 2 ? { x: 0, y: FIELD.end - 100 } : mates[free] } : free === 2 ? { yHit: 1 } : { xHit: free ? 1 : -1 };
    },
    pointer: (s: Stage, x: number, y: number) => s.fromTop(x, y),
    draw(s: Stage) {
      s.top(0, 0, FIELD.hw * 2 + 120, FIELD.end * 2 + 420);
      s.topPitch(FIELD.hw, -FIELD.end, FIELD.end, FIELD.goal, { own: true, theirs: true }, s.tone, s.rival);
      const { g } = s;
      if (!sent && endAt < 0) {
        for (const k of [0, 1, 2]) {
          const to = target(k);
          const clear = !blocker(k) && (k < 2 || t - start > 0.3);
          if (lanes > 0) {
            g.globalAlpha = lanes * (clear ? 0.95 : 0.3);
            s.path([[ball.x, ball.y], [to.x, to.y]], clear ? INK.good : INK.sub, clear ? 4 : 2, undefined, clear ? undefined : [3, 10]);
            g.globalAlpha = 1;
          }
          if (k < 2) s.ring(mates[k].x, mates[k].y, 250, "rgba(244,246,252,0.35)", 2, undefined, [6, 8]);
        }
      }
      foes.forEach((f) => s.carTop(f.x, f.y, f.a, s.rival, CAR));
      mates.forEach((m) => s.carTop(m.x, m.y, m.a, s.tone, CAR));
      self(s, me);
      const way = shot ?? sent;
      s.ballRoll(ball.x, ball.y, 0, ball.a, s.heading(way ? Math.atan2(way.to.x - way.from.x, way.to.y - way.from.y) : me.a), BALL);
      const near = clamp((t - start) / time, 0, 1);
      if (!sent && endAt < 0 && near > 0.55) s.ring(me.x, me.y, mix(520, 240, (near - 0.55) / 0.45), INK.bad, 3);
      // Slides past the ball when it is over.
      if (endAt >= 0) me.v = toward(me.v, 0, 30);
    },
  };
  function goal() {
    const soon = sent && sent.at - start < opens + 1.2;
    fx.sound("goal");
    fx.burst("goal", ball.x, ball.y);
    fx.shake(5);
    end(soon ? D.pts.goal : D.pts.slow, w.goal, "gold", { x: ball.x, y: FIELD.end - 700 });
  }
  return game;
};
