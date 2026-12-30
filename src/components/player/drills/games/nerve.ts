/** Pressure, from the side: 0:00 on the clock, one man to beat, and the ball must not touch the ground. From the ground he keeps it up, with a jump it goes over the other car, and the flip is the shot. */

import { byLevel, varied } from "@/config/playerDrills";
import { arrow, type Game, type Input, type Make } from "../game";
import { STEP, ballAt, clamp, flyBall, hypot, mix, strike, toward, touch } from "../physics";
import { share } from "../score";
import { INK, track, type Stage } from "../stage";

const GROUND = 40;
const LEN = 150;
/** The box that meets the ball is a little longer than the car he sees. */
const REACH = 190;

export const nerve: Make = ({ rng, level, fx, w, v }): Game => {
  const D = varied("nerve", v);
  let G = 0;
  const ball = ballAt(0, 0);
  const car = { x: 0, y: GROUND, vx: 0, vy: 0, a: 0, jumps: 0, spin: 0 };
  const man = { x: 0, y: GROUND, vx: 0, vy: 0, a: 0, rest: 0 };
  const past: { x: number; y: number }[] = [];
  const marks: number[] = [];
  let t = 0;
  let live = 0;
  let over = -1;
  let far = 0;
  let calm = 0;
  let thump = 0;

  const set = () => {
    Object.assign(car, { x: 0, y: GROUND, vx: 0, vy: 0, a: 0, jumps: 0, spin: 0 });
    Object.assign(man, { x: D.long - 350, y: GROUND, vx: 0, vy: 0, a: 0, rest: 0 });
    Object.assign(ball, { x: rng.range(170, 330), y: 880, vx: rng.range(40, 110), vy: 0, w: 1 });
    past.length = 0;
    far = 0;
    calm = 0;
    over = -1;
    live = t;
    G = byLevel(D.gravity, level);
  };
  set();
  const end = (v: number, text: string, good: boolean) => {
    marks.push(v);
    over = t;
    fx.say(text, clamp(ball.x, 0, D.long), 560, good ? "gold" : "bad");
    fx.sound(good ? "goal" : "whistle");
    if (good) {
      fx.burst("goal", D.long + 60, ball.y);
      fx.shake(9);
    } else fx.burst("dust", ball.x, 0);
  };
  /** One car against the ball. */
  const meet = (c: typeof car | typeof man, mine: boolean) => {
    if (calm > 0) return;
    const hit = touch(ball, c, mine ? REACH : LEN, 74);
    if (!hit) return;
    const push = strike(ball, hit, c, 0.3, 420);
    if (push <= 0) return;
    calm = 0.1;
    if (mine) {
      const ahead = clamp((ball.x - c.x) * D.carry + c.vx * 0.15, 40, D.fastest);
      if (car.spin > 0) {
        // The flip: the whole car behind it, low and hard.
        [ball.vx, ball.vy] = [Math.max(ahead, 0) * 0.35 + D.shot, D.shotUp];
        fx.shake(4);
      } else [ball.vx, ball.vy] = [ahead, car.jumps ? D.lift : D.bump];
    } else {
      ball.vx = -Math.abs(ball.vx) * 0.3 - 260;
      ball.vy = Math.max(ball.vy, 620);
      man.rest = Math.max(man.rest, byLevel(D.rest, level));
      fx.shake(4);
    }
    fx.sound("touch", clamp(push / 1500, 0.35, 1));
    fx.burst("hit", ball.x - hit.nx * 93, ball.y - hit.ny * 93);
  };

  /** Seconds until the ball is down at a height. */
  const falls = (y: number) => (ball.vy + Math.sqrt(Math.max(0, ball.vy * ball.vy + 2 * G * (ball.y - y)))) / G;

  const game: Game = {
    hud: { marks, of: D.rounds, clock: 0, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      if (over >= 0) {
        past.shift();
        flyBall(ball, G);
        if (ball.y < 93) [ball.y, ball.vy, ball.vx] = [93, -ball.vy * 0.5, ball.vx * 0.9];
        if (ball.x > D.long + 190) [ball.x, ball.vx] = [D.long + 190, 0];
        car.vx = toward(car.vx, 0, 1600 * STEP);
        car.x += car.vx * STEP;
        car.vy -= 900 * STEP;
        car.y = Math.max(GROUND, car.y + car.vy * STEP);
        if (t - over > 1.1) {
          if (marks.length >= D.rounds) game.done = share(marks, D.rounds);
          else set();
        }
        return;
      }
      // It gets heavier the longer he waits: nobody juggles for a minute.
      G = byLevel(D.gravity, level) * (1 + Math.max(0, t - live - D.heavy.from) * D.heavy.rate);
      calm -= STEP;
      thump -= STEP;
      if (thump <= 0) {
        fx.sound("beat");
        thump = ball.y < 420 && ball.vy < 0 ? 0.42 : 0.8;
      }

      const want = i.x ? i.x * D.drive : i.at ? clamp((i.at.x - car.x) * 11, -D.drive, D.drive) : 0;
      const down = car.y <= GROUND + 0.5 && car.vy <= 0;
      if (down) car.jumps = car.spin = 0;
      // In the air he turns little of it round.
      if (car.spin <= 0) car.vx = toward(car.vx, want, (want ? D.push : D.brake) * (down ? 1 : D.air) * STEP);
      if (i.goHit && car.jumps < 2) {
        car.jumps += 1;
        fx.sound("jump");
        if (car.jumps === 1) {
          car.vy = D.jump;
          fx.burst("dust", car.x, 0);
        } else {
          car.spin = D.spin;
          car.vx = clamp(car.vx + (i.x < 0 ? -1 : 1) * D.flip, -1500, 1700);
          car.vy = Math.max(car.vy, 120);
        }
      }
      car.spin = Math.max(0, car.spin - STEP);
      car.x = clamp(car.x + car.vx * STEP, -500, D.long + 60);
      car.vy -= 1050 * STEP;
      car.y += car.vy * STEP;
      if (car.y < GROUND) [car.y, car.vy] = [GROUND, 0];
      car.a = car.spin > 0 ? 0 : clamp(car.vy / 1500, -0.28, 0.42);

      // He waits, then comes for the ball and goes up when it is near.
      const top = byLevel(D.man, level);
      man.rest -= STEP;
      const to = t - live < 0.9 || man.rest > 0 ? man.x : clamp(ball.x + ball.vx * 0.45 + 90, D.long * 0.34, D.long - 130);
      const low = man.y <= GROUND + 0.5;
      if (low) man.vx = toward(man.vx, clamp((to - man.x) * 3, -top, top), 1900 * STEP);
      if (low && man.rest <= 0 && Math.abs(ball.x - man.x) < 260 && ball.y < D.challenge && ball.y > 200) {
        man.vy = 480;
        man.rest = byLevel(D.rest, level);
      }
      man.vy -= 1050 * STEP;
      man.x += man.vx * STEP;
      man.y += man.vy * STEP;
      if (man.y < GROUND) [man.y, man.vy] = [GROUND, 0];
      man.a = clamp(man.vy / 1500, -0.25, 0.4);

      flyBall(ball, G);
      meet(car, true);
      meet(man, false);
      if (ball.x < -420) [ball.x, ball.vx] = [-420, Math.abs(ball.vx) * 0.6];
      if (ball.y > 1420) ball.vy = Math.min(ball.vy, 0);
      track(past, { x: ball.x, y: ball.y });
      far = Math.max(far, clamp(ball.x / D.long, 0, 1));
      if (ball.x > D.long - 60 && ball.y > 640) {
        // The wall over the bar: it stays alive.
        [ball.x, ball.vx] = [D.long - 60, -Math.abs(ball.vx) * 0.55];
        fx.sound("touch", 0.3);
      } else if (ball.x > D.long + 60) end(1, w.goal, true);
      else if (ball.y <= 93) end(far * D.way, w.ground, false);
    },
    ideal(finger) {
      const land = ball.x + ball.vx * falls(190);
      const down = car.y <= GROUND + 0.5;
      const close = Math.abs(ball.x - car.x) < 200 && ball.vy < 0;
      // The shot: in the air, under the ball, with the goal near enough.
      if (car.jumps === 1 && close && ball.x > D.long - D.range && hypot(ball.x - car.x, ball.y - car.y) < 235) return { x: 1, goHit: true };
      const up = down && car.jumps === 0 && close && ball.y < 440 && ball.y > 250;
      // Far forward, unless the other car waits where that would come down.
      const next = land + D.fastest * 1.6;
      const short = Math.abs(next - man.x) < 330 && man.rest <= 0.4;
      const to = land - (short ? 45 : 104);
      // On the arrows he lets go in time to stop there.
      const by = to - car.x - (car.vx * Math.abs(car.vx)) / (2 * D.brake);
      return { ...(finger ? { at: { x: to, y: 0 } } : { x: arrow(by, 14) }), ...(up ? { goHit: true } : {}) };
    },
    pointer(s: Stage, x: number) {
      const [x0, , k] = s.at(0, 0);
      return { x: (x - x0) / k, y: 0 };
    },
    draw(s: Stage) {
      const z = Math.max(Math.min(s.w / 1800, s.free / 1130), 0.25);
      const see = s.w / z;
      const eye = car.x * 0.55 + ball.x * 0.45;
      const cx = Math.min(Math.max(eye + see * 0.2, -480 + see / 2), D.long + 380 - see / 2);
      s.side(see > D.long + 900 ? D.long / 2 : cx, -(s.free / z) * s.low, z, 0.5);
      s.sideArena(cx, z, cx - see, cx + see, D.long / 2);
      s.sideGoal(D.long, 643, s.rival);
      // Where it comes down.
      const drop = falls(93);
      if (over < 0) {
        const x = clamp(ball.x + ball.vx * drop, -420, D.long + 100);
        const [sx, sy, k] = s.at(x, 0);
        const { g } = s;
        g.strokeStyle = drop < 0.7 ? INK.bad : INK.ink;
        g.lineWidth = 3;
        g.beginPath();
        g.ellipse(sx, sy, 96 * k, 20 * k, 0, 0, 7);
        g.stroke();
      }
      s.shadow(ball.x, 0, 0, 88, mix(0.6, 0.18, ball.y / 1000));
      s.shadow(man.x, 0, 0, 80);
      s.carSide(man.x, man.y, man.a, s.rival, true, LEN);
      s.shadow(car.x, 0, 0, 80, mix(0.5, 0.2, car.y / 500));
      s.trail(past, s.tone, 120);
      s.ball(ball.x, ball.y, ball.a);
      s.carSide(car.x, car.y, car.spin > 0 ? -(1 - car.spin / D.spin) * Math.PI * 2 : car.a, s.tone, false, LEN);
    },
  };
  return game;
};
