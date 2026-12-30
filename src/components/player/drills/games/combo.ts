/**
 * Free play, from the side: the ball rides on the roof, the car goes under each board and a
 * flick takes the ball over it, back onto the roof on the other side. The last flick is a goal.
 */

import { byLevel, varied } from "@/config/playerDrills";
import type { Game, Input, Make } from "../game";
import { RL, STEP, ballAt, clamp, flyBall, floorBounce, mix, toward } from "../physics";
import { share } from "../score";
import { INK, track, type Stage } from "../stage";

const ROOF = 66;
const RIDE = ROOF + RL.ballR;
/** Half of the roof the ball can stand on. */
const EDGE = 78;
const FLIP = 0.62;
/** The gap under a board: the car goes through, the ball on its roof does not. */
const UNDER = 132;
/** From the last board to the goal. */
const LAST = 520;

interface Board {
  x: number;
  top: number;
  phase: number;
  /** What the ball did there; -1 before. */
  got: number;
  /** Seconds since it was hit. */
  hit: number;
}

export const combo: Make = ({ rng, level, fx, w, v }): Game => {
  const D = varied("combo", v);
  const slip = byLevel(D.slip, level);
  const feel = byLevel(D.feel, level);
  const guide = byLevel(D.guide, level);
  let x = 0;
  const boards: Board[] = Array.from({ length: D.boards + 1 }, (_, i) => {
    x += i ? rng.range(D.gap[0], D.gap[1]) : 2500;
    return { x, top: byLevel(D.top, level) + rng.range(-1, 1) * byLevel(D.uneven, level), phase: rng.range(0, 6), got: -1, hit: -1 };
  });
  const goalX = x + LAST;
  const ball = ballAt(0, RIDE);
  const car = { x: 0, vx: D.cruise as number, y: 0, vy: 0, turn: 0 };
  /** The ball on the roof: how far from its middle, and how fast it slides. `gone`: seconds until a new one, 0 with one. */
  const ride = { d: 0, v: 0, on: true, gone: 0 };
  const past: { x: number; y: number }[] = [];
  const marks: number[] = [];
  let at = 0;
  let t = 0;
  let over = -1;
  let puff = 0;
  let bump = 1.3;
  let run = 0;
  let scored = false;

  const topOf = (b: Board) => b.top + Math.sin(t * 1.7 + b.phase) * byLevel(D.slide, level);
  /** From when to when after a flick the ball is over a board: seconds. */
  const clears = (top: number): readonly [number, number] => {
    const up = top + RL.ballR - RIDE;
    const half = Math.sqrt(Math.max(0, D.pop * D.pop - 2 * D.gravity * up));
    return [(D.pop - half) / D.gravity, (D.pop + half) / D.gravity];
  };
  const lose = (why: string, y = 330) => {
    ride.on = false;
    ride.gone = D.lost;
    run = 0;
    fx.sound("miss");
    fx.say(why, ball.x, Math.max(y, ball.y + 140), "bad");
  };
  const book = (b: Board, v: number) => {
    b.got = v;
    marks.push(v);
    at += 1;
  };

  const game: Game = {
    hud: { marks, of: boards.length, clock: null, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      for (const b of boards) if (b.hit >= 0) b.hit += STEP;
      const next = boards[at];
      const ended = over >= 0;
      if (ended && t - over > 1.5) {
        game.done = share(marks, boards.length);
        return;
      }

      // The car. Hands off, it goes back to its pace without shaking the ball.
      const was = car.vx;
      if (ended) car.vx = toward(car.vx, 0, 1700 * STEP);
      else if (i.x) car.vx = clamp(car.vx + (i.x > 0 ? D.push : -D.push) * STEP, D.speed[0], D.speed[1]);
      else car.vx = toward(car.vx, D.cruise, 260 * STEP);
      const pull = i.x ? (car.vx - was) / STEP : 0;
      car.x += car.vx * STEP;
      if (i.x > 0 && !ended) {
        fx.flame(car.x - 74, 30 + car.y, car.vx - 700, 10);
        puff -= STEP;
        if (puff <= 0) {
          fx.sound("boost");
          puff = 0.1;
        }
      }
      if (car.y > 0 || car.vy > 0) {
        car.vy -= 1050 * STEP;
        car.y = Math.max(0, car.y + car.vy * STEP);
        if (car.y === 0) {
          car.vy = 0;
          fx.burst("dust", car.x, 0);
        }
      }
      car.turn = Math.max(0, car.turn - STEP / FLIP);

      if (ride.on) {
        // On a rounded roof the ball wants off; the car has to get back under it.
        ride.v += (ride.d * slip - pull * feel) * STEP;
        ride.v *= 1 - 0.5 * STEP;
        bump -= STEP;
        if (bump <= 0) {
          bump = rng.range(0.8, 1.5);
          ride.v += (rng.chance(0.5) ? 1 : -1) * rng.range(0.6, 1) * byLevel(D.bump, level);
          fx.burst("dust", car.x, 0);
        }
        ride.d += ride.v * STEP;
        ball.x = car.x + ride.d;
        ball.y = RIDE - (ride.d * ride.d) / 900;
        ball.vx = car.vx + ride.v;
        ball.vy = 0;
        ball.a += (ride.v / RL.ballR) * STEP;
        if (i.goHit && !ended) {
          ride.on = false;
          ball.vy = D.pop;
          ball.vx = car.vx + ride.d * byLevel(D.stray, level);
          ball.w = 5;
          car.vy = 260;
          car.turn = 1;
          fx.sound("touch", 0.8);
          fx.burst("hit", ball.x, ball.y - RL.ballR);
        } else if (Math.abs(ride.d) > EDGE) {
          ball.w = ride.v / RL.ballR;
          lose(w.dropped);
        }
      } else {
        flyBall(ball, D.gravity);
        floorBounce(ball);
        if (ended) {
          if (ball.x > goalX && !scored && marks[marks.length - 1] > 0) {
            scored = true;
            fx.sound("goal");
            fx.burst("goal", goalX + 60, ball.y);
            fx.say(w.goal, goalX - 200, 760, "gold");
            fx.shake(8);
          }
          if (ball.x > goalX + 190) [ball.x, ball.vx] = [goalX + 190, 0];
        } else if (ride.gone > 0) {
          ride.gone -= STEP;
          // The next ball waits until the board ahead is behind him.
          const near = next && next.x > car.x && next.x - car.x < car.vx * 1.15;
          if (ride.gone <= 0 && near) ride.gone = STEP;
          else if (ride.gone <= 0) {
            Object.assign(ride, { on: true, gone: 0, d: 0, v: 0 });
            past.length = 0;
            fx.burst("ring", car.x, RIDE);
            fx.sound("touch", 0.3);
          }
        } else if (ball.vy < 0 && ball.y <= RIDE + 4 && ball.y > ROOF && Math.abs(ball.x - car.x) < EDGE + 40 && car.y < 30) {
          ride.on = true;
          ride.d = clamp(ball.x - car.x, -EDGE + 14, EDGE - 14);
          ride.v = clamp((ball.vx - car.vx) * 0.2, -40, 40);
          fx.sound("touch", 0.35);
          fx.burst("dust", car.x, ROOF);
        } else if (ball.y <= 94) lose(w.ground);
      }
      if (!ride.on) track(past, { x: ball.x, y: ball.y });
      else if (past.length) past.shift();
      if (!next || ended) return;

      const flying = !ride.on && ride.gone <= 0;
      const has = ride.on || flying;
      if (has && ball.x + (ride.on ? RL.ballR : 0) >= next.x) {
        const low = topOf(next) + RL.ballR - ball.y;
        if (low <= D.clip) {
          const clean = low <= 0;
          book(next, clean ? D.pts.clean : D.pts.clip);
          run = clean ? run + 1 : 0;
          if (!clean) {
            next.hit = 0;
            ball.vy = Math.max(ball.vy, 60);
          }
          fx.sound(clean ? "note" : "touch", clean ? run : 0.9);
          fx.burst(clean ? "ring" : "hit", next.x, clean ? ball.y : topOf(next));
          fx.say(clean ? w.over : w.clipped, next.x, ball.y + 170, clean ? "good" : "ink");
        } else {
          book(next, 0);
          next.hit = 0;
          ball.x = next.x - RL.ballR - 14;
          ball.vx = car.vx * 0.2 - 260;
          ball.vy = Math.max(120, ball.vy * 0.4);
          fx.sound("touch", 1);
          fx.shake(5);
          lose(w.board, 520);
          if (at === boards.length) over = t;
        }
      } else if (!has && car.x > next.x) {
        book(next, 0);
        if (at === boards.length) over = t;
      }
      if (at === boards.length && over < 0) {
        // Over the last one there is only the goal.
        car.vx = toward(car.vx, 0, 1700 * STEP);
        over = t;
      }
    },
    ideal() {
      const next = boards[at];
      const lead = ride.d + ride.v * 0.55;
      if (!next || !ride.on) {
        // In the air he keeps pace with it.
        const miss = ball.x - car.x + (ball.vx - car.vx) * 0.5;
        return { x: ride.gone > 0 || Math.abs(miss) < 16 ? 0 : Math.sign(miss) };
      }
      const [a, b] = clears(topOf(next));
      return { x: Math.abs(lead) > 9 ? Math.sign(lead) : 0, goHit: (next.x - ball.x) / car.vx < (a + b) / 2 };
    },
    draw(s: Stage) {
      const z = Math.max(Math.min(s.w / 1650, s.free / 830), 0.24);
      const see = s.w / z;
      const cx = Math.min(car.x + see * 0.28, goalX + 420 - see / 2);
      s.side(cx, -(s.free / z) * s.low, z, 0.5);
      s.sideArena(cx, z, cx - see, cx + see, goalX - 5200);
      s.sideGoal(goalX, RL.goalH, s.rival);
      const { g } = s;
      const seen = boards.filter((b) => Math.abs(b.x - cx) < see);
      // Where a flick clears the next board, painted on the ground.
      const next = boards[at];
      if (guide > 0 && next && over < 0) {
        const [a, b] = clears(topOf(next));
        const [x0, x1] = [next.x - car.vx * b, next.x - car.vx * a];
        const on = ride.on && car.x > x0 && car.x < x1;
        const [ax, ay, k] = s.at(x0, 0);
        const [bx] = s.at(x1, 0);
        g.globalAlpha = guide * (on ? 1 : 0.55);
        g.fillStyle = on ? INK.good : INK.ink;
        g.fillRect(ax, ay + 12 * k, bx - ax, Math.max(5, 20 * k));
        g.globalAlpha = 1;
      }
      for (const b of seen) board(s, b, topOf(b), false);
      s.shadow(car.x, 0, 0, 74, mix(0.5, 0.2, car.y / 200));
      const has = ride.on || ride.gone <= 0 || ball.y > 94 || over >= 0;
      if (!ride.on && has) {
        s.shadow(ball.x, 0, 0, 80, mix(0.55, 0.25, ball.y / 600));
        s.trail(past, s.tone, 120);
      }
      if (has) s.ball(ball.x, ball.y, ball.a);
      s.carSide(car.x, 40 + car.y, car.turn > 0 ? -(1 - car.turn) * Math.PI * 2 : 0, s.tone);
      for (const b of seen) board(s, b, topOf(b), true);
      // Which way the ball is leaving.
      if (ride.on && Math.abs(ride.d) > 24) {
        const [sx, sy, k] = s.at(ball.x, ball.y + 145);
        const way = Math.sign(ride.d);
        g.fillStyle = Math.abs(ride.d) > 50 ? INK.bad : INK.gold;
        g.beginPath();
        g.moveTo(sx + way * 40 * k, sy);
        g.lineTo(sx - way * 14 * k, sy - 32 * k);
        g.lineTo(sx - way * 14 * k, sy + 32 * k);
        g.fill();
      }
    },
  };
  return game;
};

/** A board across the way, from the ground's far side to its near side: the half behind the car, then the half in front of it. */
function board(s: Stage, b: Board, top: number, front: boolean): void {
  const { g } = s;
  const [sx, sy, z] = s.at(b.x, 0);
  const k = clamp(z * 1.55, 0.62, 1.35);
  const [half, up] = [26 * k, 20 * k];
  const y0 = sy + 12 * k;
  // Hit, it swings back and settles.
  const swing = b.hit >= 0 ? Math.sin(b.hit * 15) * Math.exp(-b.hit * 3.4) * 26 * z : 0;
  const [ax, ay] = front ? [sx, y0 - up * 0.5] : [sx + half, y0 - up * 1.5];
  const [bx, by] = front ? [sx - half, y0 + up * 0.5] : [sx, y0 - up * 0.5];
  const color = b.got < 0 ? INK.ink : b.got >= 1 ? INK.good : b.got > 0 ? INK.gold : INK.bad;
  const [hi, lo] = [top * z, UNDER * z];
  g.fillStyle = front ? "#3d66f0" : "#2c4fc8";
  g.beginPath();
  g.moveTo(ax, ay - hi);
  g.lineTo(bx, by - hi);
  g.lineTo(bx + swing, by - lo);
  g.lineTo(ax + swing, ay - lo);
  g.fill();
  g.lineWidth = Math.max(2.5, 11 * z);
  g.strokeStyle = "rgba(214,226,255,0.7)";
  g.beginPath();
  if (front) {
    g.moveTo(bx, by);
    g.lineTo(bx, by - hi);
  } else {
    g.moveTo(ax, ay);
    g.lineTo(ax, ay - hi);
  }
  g.stroke();
  g.lineWidth = Math.max(4, 18 * z);
  g.strokeStyle = color;
  g.beginPath();
  g.moveTo(ax, ay - hi);
  g.lineTo(bx, by - hi);
  g.stroke();
}
