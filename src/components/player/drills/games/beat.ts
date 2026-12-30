/** Consistency, from the side: the ball comes back off the wall on the beat, and every touch leaves its mark on the target. */

import { byLevel, varied } from "@/config/playerDrills";
import type { Game, Input, Make } from "../game";
import { RL, STEP, ballAt, clamp, flyBall, loft } from "../physics";
import { share } from "../score";
import { INK, track, type Stage } from "../stage";

const G = 900;
/** Where the car meets the ball, and the wall; the target's middle on it. */
const MEET = { x: 0, y: 128 };
const WALL = 1500;
const MARK = 760;
const FACE = WALL - RL.ballR;

export const beat: Make = ({ level, fx, w, v }): Game => {
  const D = varied("beat", v);
  const guide = byLevel(D.guide, level);
  const touches = byLevel(D.touches, level);
  let pace = byLevel(D.pace, level);
  const ball = ballAt(FACE, MARK);
  const past: { x: number; y: number }[] = [];
  const holes: { y: number; v: number }[] = [];
  const marks: number[] = [];
  let t = 0;
  /** When the ball is on the nose again, and whether it is on its way back. */
  let due = pace / 2 + 0.7;
  let back = false;
  let aim = MARK;
  let run = 0;
  let lunge = 0;
  let over = -1;
  /** The ball left the car at this time towards the wall. */
  let left = -1;

  const home = (time: number) => {
    back = true;
    ball.vx = (MEET.x + 62 + RL.ballR - ball.x) / time;
    ball.vy = loft(ball.y, MEET.y, time, G);
    ball.w = -6;
  };
  const book = (v: number) => {
    marks.push(v);
    run = v >= D.pts[1] ? run + 1 : 0;
    if (marks.length === touches) over = t;
  };
  const away = (off: number, v: number) => {
    pace *= D.faster;
    due = t + pace;
    left = t;
    back = false;
    // Early goes over the target, late under it.
    aim = MARK - clamp(off / D.window[2], -1, 1) * 330;
    ball.x = MEET.x + 62 + RL.ballR;
    ball.y = MEET.y;
    ball.vx = (FACE - ball.x) / (pace / 2);
    ball.vy = loft(ball.y, aim, pace / 2, G);
    ball.w = 7;
    past.length = 0;
    book(v);
  };

  const game: Game = {
    hud: { marks, of: touches, clock: null, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      lunge = Math.max(0, lunge - STEP * 4.5);
      if (over >= 0) {
        flyBall(ball, G);
        if (ball.x > FACE) [ball.x, ball.vx] = [FACE, -ball.vx * 0.5];
        if (ball.y < 93) [ball.y, ball.vy] = [93, -ball.vy * 0.6];
        if (t - over > 1.1) game.done = share(marks, touches);
        return;
      }
      // The first ball drops off the wall; the rest come back from his touch.
      if (left < 0 && !back && t > due - pace / 2) home(due - t);
      if (left >= 0 || back) flyBall(ball, G);
      if (!back && left >= 0 && ball.x >= FACE) {
        ball.x = FACE;
        const v = marks[marks.length - 1];
        holes.push({ y: ball.y, v });
        fx.sound("note", clamp(run, 1, 14));
        fx.burst(v >= 1 ? "ring" : "hit", WALL - 6, ball.y);
        home(due - t);
      }
      track(past, { x: ball.x, y: ball.y }, 16);

      const off = t - due;
      if (i.goHit) {
        const by = Math.abs(off);
        const k = back ? D.window.findIndex((x) => by <= x) : -1;
        lunge = 1;
        if (k >= 0) {
          fx.sound("touch", k === 0 ? 1 : 0.6);
          fx.burst("hit", MEET.x + 70, MEET.y);
          fx.say(k === 0 ? w.perfect : off < 0 ? w.early : w.late, MEET.x, 380, k === 0 ? "good" : k === 1 ? "ink" : "bad");
          if (k === 0) fx.shake(2);
          away(off, D.pts[k]);
          return;
        }
        fx.sound("jump");
      }
      // Gone past him: it comes off the wall behind and the next one is on the way.
      if (off > D.window[2]) {
        fx.sound("miss");
        fx.say(w.missed, MEET.x, 380, "bad");
        ball.x = FACE;
        ball.y = MARK;
        ball.vx = ball.vy = 0;
        past.length = 0;
        back = false;
        left = -1;
        due = t + pace * 1.1;
        book(0);
      }
    },
    ideal: () => ({ goHit: back && Math.abs(t + STEP - due) < STEP }),
    draw(s: Stage) {
      const z = Math.min(s.w / (s.tall ? 1960 : 2150), s.free / 1230);
      const wide = s.w / z;
      const cx = WALL + 190 - wide / 2;
      s.side(cx, -(s.free / z) * s.low, z, 0.5);
      s.sideArena(cx, z, -2600, 2600, -900);
      const { g } = s;
      // The wall, with the target on it.
      const [wx, wy, k] = s.at(WALL, 0);
      g.fillStyle = "#16245a";
      g.fillRect(wx, 0, s.w - wx, wy + 10 * k);
      g.fillStyle = s.rival;
      g.fillRect(wx, 0, 5, wy + 10 * k);
      for (const [r, c] of [[330, "rgba(214,226,255,0.14)"], [200, "rgba(214,226,255,0.24)"], [84, INK.good]] as const) {
        const [, a] = s.at(0, MARK + r);
        g.fillStyle = c;
        g.fillRect(wx + 5, a, 46 * k + 8, r * 2 * k);
      }
      for (const h of holes) {
        const [, y] = s.at(0, h.y);
        g.fillStyle = h.v >= 1 ? INK.ink : h.v > 0.5 ? INK.gold : INK.bad;
        g.beginPath();
        g.arc(wx + 14 * k + 8, y, Math.max(3.5, 13 * k), 0, 7);
        g.fill();
      }
      s.shadow(ball.x, 0, 0, 84, 0.4);
      s.shadow(MEET.x + lunge * 26, 0, 0, 74);
      s.trail(past, s.tone, 110);
      s.ball(ball.x, ball.y, ball.a);
      const jump = Math.sin(lunge * Math.PI);
      s.carSide(MEET.x - 4 + lunge * 22, 40 + jump * 26, jump * 0.34, s.tone, false, 160);
      // The ring that closes when the ball is on the nose.
      const to = (due - t) / (pace / 2);
      if (guide > 0 && back && to > -0.1 && to < 1 && over < 0) {
        g.globalAlpha = guide * (1 - Math.max(0, to) * 0.75);
        const x = MEET.x + 62 + RL.ballR;
        s.ring(x, MEET.y, RL.ballR + 8, "rgba(244,246,252,0.35)", 2);
        s.ring(x, MEET.y, RL.ballR + 8 + Math.max(0, to) * 330, Math.abs(due - t) < D.window[1] ? INK.good : INK.ink, 3);
        g.globalAlpha = 1;
      }
      if (run >= 4) {
        const [sx, sy] = s.at(MEET.x, 0);
        s.text(w.run(run), sx, sy + 40, s.w < 600 ? 17 : 21, INK.gold);
      }
    },
  };
  return game;
};
