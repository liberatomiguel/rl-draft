/** Free play, from the side: the ball rides on the roof, a flick takes it over each man, the last one into the goal. */

import { DRILLS, byLevel } from "@/config/playerDrills";
import type { Game, Input, Make } from "../game";
import { STEP, ballAt, clamp, floorBounce, flyBall, mix, toward } from "../physics";
import { share } from "../score";
import { INK, track, type Stage } from "../stage";

const D = DRILLS.combo;
const ROOF = 66;
const RIDE = ROOF + 93;
/** Half of the roof the ball can stand on. */
const EDGE = 78;
const FLIP = 0.62;

export const combo: Make = ({ rng, level, fx, w }): Game => {
  const slip = byLevel(D.slip, level);
  const feel = byLevel(D.feel, level);
  const [near, far] = byLevel(D.window, level);
  const ball = ballAt(0, RIDE);
  const car = { x: 0, vx: D.cruise as number, y: 0, vy: 0, turn: 0 };
  /** The ball on the roof: how far from its middle, and how fast it slides. */
  const ride = { d: 0, v: 0, on: true };
  const man = { x: 0, y: 0, vy: 0, on: false, beat: false, jumped: false };
  const past: { x: number; y: number }[] = [];
  const marks: number[] = [];
  let tries = 0;
  let t = 0;
  let wait = 0.6;
  let over = -1;
  let from = 0;
  let puff = 0;
  let bump = 1.4;
  let goalX = Infinity;
  let next = () => {};

  const send = () => {
    const goal = marks.length === D.men;
    from = car.x;
    man.beat = man.jumped = false;
    man.on = true;
    man.y = man.vy = 0;
    man.x = car.x + rng.range(2700, 3300);
    if (goal) goalX = man.x + 420;
  };
  const reset = () => {
    car.x = from;
    car.vx = D.cruise;
    car.y = car.vy = car.turn = 0;
    ride.d = rng.range(-14, 14);
    ride.v = 0;
    ride.on = true;
    past.length = 0;
    man.on = false;
    goalX = Infinity;
    wait = 0.55;
  };
  const book = (v: number) => {
    marks.push(v);
    tries = 0;
  };
  const lose = (why: string) => {
    fx.sound("miss");
    fx.say(why, ball.x, Math.max(260, ball.y + 130), "bad");
    tries += 1;
    wait = 0.9;
    next = () => {
      if (tries >= D.tries.length) book(0);
      if (marks.length > D.men) over = t;
      else reset();
    };
  };
  send();
  man.on = false;

  const game: Game = {
    hud: { marks, of: D.men + 1, clock: null, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      if (over >= 0) {
        past.shift();
        flyBall(ball, D.gravity);
        floorBounce(ball);
        if (ball.x > goalX + 190) [ball.x, ball.vx] = [goalX + 190, 0];
        car.vx = toward(car.vx, 0, 900 * STEP);
        car.x += car.vx * STEP;
        if (t - over > 1.2) game.done = share(marks, D.men + 1);
        return;
      }
      if (wait > 0) {
        wait -= STEP;
        if (wait <= 0) {
          const go = next;
          next = () => {};
          go();
          if (over < 0 && !man.on && wait <= 0) send();
        }
      }
      const lost = wait > 0 && !ride.on;

      const was = car.vx;
      const push = i.x > 0 ? D.push : i.x < 0 ? -D.push * 1.25 : 0;
      car.vx = clamp(car.vx + (lost ? -900 : push) * STEP, lost ? 0 : D.speed[0], D.speed[1]);
      const pull = (car.vx - was) / STEP;
      car.x += car.vx * STEP;
      if (i.x > 0 && !lost) {
        fx.flame(car.x - 74, 30 + car.y, car.vx - 700, 10);
        puff -= STEP;
        if (puff <= 0) {
          fx.sound("boost");
          puff = 0.1;
        }
      }
      if (car.y > 0 || car.vy > 0) {
        car.vy -= D.gravity * 1.6 * STEP;
        car.y = Math.max(0, car.y + car.vy * STEP);
        if (car.y === 0) {
          car.vy = 0;
          fx.burst("dust", car.x, 0);
        }
      }
      if (car.turn > 0) car.turn = Math.max(0, car.turn - STEP / FLIP);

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
        ball.a += (ride.v / 93) * STEP;
        if (i.goHit && wait <= 0) {
          ride.on = false;
          ball.vy = D.pop;
          ball.vx = car.vx + ride.d * 1.2;
          ball.w = 5;
          car.vy = 260;
          car.turn = 1;
          fx.sound("touch", 0.8);
          fx.burst("hit", ball.x, ball.y - 93);
        } else if (Math.abs(ride.d) > EDGE) {
          ride.on = false;
          ball.w = ride.v / 93;
          lose(w.dropped);
        }
      } else {
        flyBall(ball, D.gravity);
        floorBounce(ball);
        // Back on the roof.
        if (!lost && ball.vy < 0 && ball.y <= RIDE + 4 && ball.y > ROOF && Math.abs(ball.x - car.x) < EDGE + 34 && car.y < 30) {
          ride.on = true;
          ride.d = clamp(ball.x - car.x, -EDGE + 12, EDGE - 12);
          ride.v = clamp((ball.vx - car.vx) * 0.25, -60, 60);
          fx.sound("touch", 0.35);
          fx.burst("dust", car.x, ROOF);
          if (man.beat && man.x < car.x) {
            book(D.tries[tries]);
            fx.sound("note", marks.length * 2);
            fx.say(w.beaten, car.x, 420, "good");
            man.on = false;
            if (wait <= 0) send();
          }
        } else if (!lost && ball.y <= 94 && ball.x < goalX) lose(w.ground);
      }
      if (!ride.on) track(past, { x: ball.x, y: ball.y });
      else if (past.length) past.shift();

      if (man.on) {
        const keeper = goalX < Infinity;
        const gap = man.x - car.x;
        man.x -= (keeper ? (gap < 1500 ? 160 : 0) : byLevel(D.man, level)) * STEP;
        // He goes up for a flick that comes too soon.
        if (!man.jumped && !ride.on && ball.vy > -200 && man.x - ball.x > far && man.x - ball.x < far * 1.9) {
          man.jumped = true;
          man.vy = 760;
        }
        if (man.y > 0 || man.vy > 0) {
          man.vy -= D.gravity * 1.3 * STEP;
          man.y = Math.max(0, man.y + man.vy * STEP);
        }
        if (!man.beat && wait <= 0) {
          const [dx, dy] = [ball.x - man.x, ball.y - (man.y + 36)];
          if (Math.abs(dx) < 62 + 80 && Math.abs(dy) < 160) {
            if (ride.on) ride.on = false;
            ball.vx = -650;
            ball.vy = 420;
            fx.sound("touch", 1);
            fx.burst("hit", man.x - 60, ball.y);
            fx.shake(5);
            lose(w.stolen);
          } else if (dx > 150) man.beat = true;
        }
        if (keeper && ball.x > goalX + 60 && wait <= 0) {
          if (ball.y < 640) {
            book(D.tries[tries]);
            fx.sound("goal");
            fx.burst("goal", goalX + 60, ball.y);
            fx.say(w.goal, goalX - 200, 720, "gold");
            fx.shake(9);
            over = t;
          } else lose(w.over);
        }
        if (keeper && car.x > goalX - 170) car.vx = Math.min(car.vx, 0);
      }
    },
    draw(s: Stage) {
      const z = Math.max(Math.min(s.w / 1500, s.free / 760), 0.32);
      const see = s.w / z;
      const cx = Math.min(car.x + see * 0.26, goalX + 420 - see / 2);
      s.side(cx, -(s.free / z) * s.low, z, 0.5);
      s.sideArena(cx, z, cx - see, cx + see, 8000);
      if (goalX < Infinity) s.sideGoal(goalX, 643, s.rival);
      // The ground where a flick beats him: it lights up when he is on it.
      if (man.on && !man.beat && ride.on && man.x - car.x < far * 2) {
        const gap = man.x - car.x;
        const good = gap > near && gap < far;
        const [ax, ay] = s.at(car.x + near, 0);
        const [bx] = s.at(car.x + far, 0);
        const { g } = s;
        g.fillStyle = good ? INK.good : "rgba(214,226,255,0.32)";
        g.fillRect(ax, ay + 12, bx - ax, good ? 7 : 4);
      }
      if (man.on) {
        s.shadow(man.x, 0, 0, 74);
        s.carSide(man.x, 40 + man.y, man.y > 0 ? 0.32 : 0, s.rival, true);
      }
      s.shadow(car.x, 0, 0, 74, mix(0.5, 0.2, car.y / 200));
      if (!ride.on) {
        s.shadow(ball.x, 0, 0, 80, mix(0.55, 0.25, ball.y / 600));
        s.trail(past, s.tone, 120);
      }
      s.ball(ball.x, ball.y, ball.a);
      const lean = ride.on ? 0 : car.turn > 0 ? -(1 - car.turn) * Math.PI * 2 : 0;
      s.carSide(car.x, 40 + car.y, lean, s.tone);
      // Which way the ball is leaving.
      if (ride.on && Math.abs(ride.d) > 26) {
        const [sx, sy, k] = s.at(ball.x, ball.y + 135);
        const way = Math.sign(ride.d);
        const { g } = s;
        g.fillStyle = Math.abs(ride.d) > 52 ? INK.bad : INK.gold;
        g.beginPath();
        g.moveTo(sx + way * 30 * k, sy);
        g.lineTo(sx - way * 10 * k, sy - 24 * k);
        g.lineTo(sx - way * 10 * k, sy + 24 * k);
        g.fill();
      }
    },
  };
  return game;
};
