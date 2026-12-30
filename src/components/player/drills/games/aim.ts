/**
 * Shooting, from behind the car: a target in the goal, and the ball rolling across. From the third level a keeper drives
 * along the line (PC97): what goes at him is saved, so he also picks the moment.
 * He lines the car up and goes: where the car meets the ball is where the shot goes.
 */

import { DRILLS, byLevel, varied } from "@/config/playerDrills";
import { arrow, type Game, type Input, type Make } from "../game";
import { STEP, clamp, loft, mix, toward } from "../physics";
import { share } from "../score";
import { INK, track, type Stage } from "../stage";

const D = DRILLS.aim;
const LINE = 650;
const GOAL = 3400;
const EYE = -1500;
const TOUCH = 153;
const G = 650;
/** Seconds from the start of the run to the ball, at this push. */
const RUSH = 6000;
const RUN = D.dash / RUSH + (LINE - TOUCH - (D.dash * D.dash) / (2 * RUSH)) / D.dash;
const FLIGHT = (GOAL - LINE) / D.speed;

export const aim: Make = ({ rng, level, fx, w, v }): Game => {
  const D = varied("aim", v);
  const guide = byLevel(D.guide, level);
  const half = byLevel(D.target, level);
  const pace = byLevel(D.keeper, level);
  const marks: number[] = [];
  const ball = { x: 0, y: 93, z: LINE, vx: 0, vy: 0, vz: 0, roll: 0 };
  const car = { x: 0, z: 0, v: 0, flipAt: -1, push: 0 };
  const target = { x: 0, y: 0, phase: 0, got: -1 };
  const past: { x: number; y: number; z: number }[] = [];
  let t = 0;
  let from = 0;
  let phase: "line" | "run" | "fly" | "end" = "line";
  let endAt = 0;

  const set = () => {
    const side = marks.length % 2 ? 1 : -1;
    const room = D.goal - half - 40;
    // Low, then high, never where the last one was.
    target.x = side * rng.range(pace ? 0.5 : 0.2, 1) * room;
    target.y = marks.length % 3 === 1 ? 643 - half - 30 : half + 14;
    target.phase = rng.range(0, 6);
    target.got = -1;
    // The ball comes across, always where a touch can reach the target.
    const way = rng.chance(0.5) ? 1 : -1;
    const v = byLevel(D.ball, level) * rng.range(0.9, 1.1);
    Object.assign(ball, { x: clamp(target.x * 0.45 + rng.range(-160, 160), -420, 420) - way * v * 1.4, y: 93, z: LINE, vx: way * v, vy: 0, vz: 0, roll: 0 });
    Object.assign(car, { z: 0, v: 0, flipAt: -1 });
    past.length = 0;
    phase = "line";
    from = t;
  };
  /** The keeper on his line, and whether he is in the way of a ball there. */
  const keeperX = (time: number) => Math.sin(time * pace + target.phase) * D.patrol;
  const saves = (time: number, x: number, y: number, more = 0) => pace > 0 && Math.abs(keeperX(time) - x) < D.saves[0] + more && y < D.saves[1];
  set();
  const end = (v: number, text: string, tone: "gold" | "good" | "bad" | "ink", x: number, y: number, z: number) => {
    marks.push(v);
    target.got = v;
    fx.say(text, x, y, tone, z);
    phase = "end";
    endAt = t;
  };
  /** Where a shot lands for the ball at `bx` and the car at `cx`. */
  const lands = (bx: number, cx: number) => bx + (bx - cx) * D.turn;

  const game: Game = {
    hud: { marks, of: D.shots, clock: null, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      if (phase === "end" && t - endAt > 0.85) {
        if (marks.length >= D.shots) game.done = share(marks, D.shots);
        else set();
        return;
      }
      if (phase === "line" || phase === "run") {
        ball.x += ball.vx * STEP;
        ball.roll += (ball.vx / 93) * STEP;
      }
      if (phase === "line") {
        // A tap moves him a little, holding it takes him across.
        car.push = i.x ? Math.min(D.steer[1], Math.max(D.steer[0], car.push + D.steer[2] * STEP)) : 0;
        const want = i.x ? car.x + i.x * 400 : i.at ? i.at.x : car.x;
        car.x = clamp(toward(car.x, want, (i.x ? car.push : 1500) * STEP), -620, 620);
        if (i.goHit && t - from > 0.2) {
          phase = "run";
          fx.sound("jump");
          fx.burst("dust", car.x, 0, -60);
        } else if (t - from > D.late) {
          fx.sound("miss");
          end(0, w.gone, "bad", 0, 420, LINE);
        }
      } else if (phase === "run") {
        car.v = Math.min(D.dash, car.v + RUSH * STEP);
        car.z += car.v * STEP;
        fx.flame(car.x + 26, 40, 0, 0, car.z - 70);
        fx.flame(car.x - 26, 40, 0, 0, car.z - 70);
        if (car.z + TOUCH >= LINE) {
          if (Math.abs(ball.x - car.x) > D.reach) {
            if (car.z > LINE + 200) {
              fx.sound("miss");
              end(0, w.whiff, "bad", car.x, 420, LINE);
            }
          } else {
            const x = lands(ball.x, car.x);
            ball.vz = D.speed;
            ball.vx = (x - ball.x) / FLIGHT;
            ball.vy = loft(93, target.y, FLIGHT, G);
            car.flipAt = t;
            phase = "fly";
            fx.sound("touch", 1);
            fx.burst("hit", ball.x, 93, LINE);
            fx.shake(5);
          }
        }
      } else {
        car.v = toward(car.v, 0, 2600 * STEP);
        car.z = Math.min(car.z + car.v * STEP, 1500);
        ball.x += ball.vx * STEP;
        ball.z += ball.vz * STEP;
        ball.vy -= G * STEP;
        ball.y += ball.vy * STEP;
        if (ball.y < 93) [ball.y, ball.vy] = [93, -ball.vy * 0.55];
        ball.roll -= (Math.abs(ball.vz) / 93) * STEP * 0.5;
        track(past, { x: ball.x, y: ball.y, z: ball.z }, 14);
        if (phase === "fly" && ball.z >= GOAL) {
          const off = Math.abs(ball.x - target.x);
          if (saves(t, ball.x, ball.y)) {
            ball.vz = -1500;
            ball.vx = (ball.x - keeperX(t)) * 4;
            ball.vy = 260;
            fx.sound("save");
            fx.burst("hit", ball.x, ball.y, GOAL);
            end(D.pts.saved, w.saved, "bad", ball.x, 520, GOAL);
          } else if (Math.abs(ball.x) < D.goal - 50) {
            const v = off < half * D.middle ? D.pts.best : off < half + 30 ? D.pts.target : D.pts.goal;
            ball.vz = 500;
            ball.vx *= 0.2;
            fx.sound(v > D.pts.goal ? "goal" : "touch", 0.6);
            if (v > D.pts.goal) fx.burst("goal", ball.x, ball.y, GOAL);
            if (v === D.pts.best) fx.shake(8);
            end(v, v === D.pts.best ? w.centre : v === D.pts.target ? w.target : w.off, v === D.pts.best ? "gold" : v === D.pts.target ? "good" : "ink", ball.x, 700, GOAL);
          } else {
            const post = Math.abs(ball.x) < D.goal + 90;
            ball.vz = post ? -1300 : -300;
            fx.sound("miss");
            end(0, post ? w.post : w.wide, "bad", clamp(ball.x, -1300, 1300), 560, GOAL);
          }
        }
        if (phase === "end" && ball.z > GOAL + 300) ball.z = GOAL + 300;
      }
    },
    ideal(finger) {
      const [bx, tx] = [ball.x + ball.vx * RUN, target.x];
      const x = bx - (tx - bx) / D.turn;
      return { ...(finger ? { at: { x, y: 0 } } : { x: arrow(x - car.x, half / 18) }), goHit: phase === "line" && t - from > 1.2 && Math.abs(car.x - x) < half / (t - from > 2.2 ? 9 : 14) && !saves(t + RUN + FLIGHT, target.x, target.y, 60) };
    },
    pointer(s: Stage, x: number) {
      const [x0, , k] = s.at(0, 0, 0);
      return { x: (x - x0) / k, y: 0 };
    },
    draw(s: Stage) {
      const f = Math.min(s.w * (s.tall ? 1.75 : 1.5), s.free * 2.7);
      const cy = (0.36 * s.free) / (f * (1 / -EYE - 1 / (GOAL - EYE)));
      s.behind(0, cy, EYE, f, (s.tall ? 0.82 : 0.87) * s.free - (cy * f) / -EYE);
      s.goalEnd(GOAL, D.goal, 643, s.rival, EYE + 500, 1.13);
      const { g } = s;

      // The target: a square on the net, with its middle.
      const tx = target.x;
      const c = target.got < 0 ? INK.ink : target.got >= D.pts.target ? INK.good : INK.bad;
      const square = (r: number, stroke: string | null, wide: number, fill?: string) =>
        s.path([[tx - r, target.y - r, GOAL], [tx + r, target.y - r, GOAL], [tx + r, target.y + r, GOAL], [tx - r, target.y + r, GOAL], [tx - r, target.y - r, GOAL]], stroke, wide, fill);
      square(half, c, Math.max(2.5, half * 0.02 * s.at(0, 0, GOAL)[2] + 2), `${c}30`);
      square(half * D.middle, null, 0, `${c}aa`);

      if (pace > 0) {
        const kx = keeperX(t);
        s.shadow(kx, 0, GOAL - 60, 130);
        s.carSide(kx, 62, 0, s.rival, Math.cos(t * pace + target.phase) < 0, 270, GOAL - 60);
      }
      const far = ball.z > GOAL - 200;
      const theBall = () => {
        s.shadow(ball.x, 0, ball.z, 95, mix(0.55, 0.2, ball.y / 600));
        s.ballRoll(ball.x, ball.y, ball.z, ball.roll, phase === "fly" || phase === "end" ? 0 : Math.PI / 2);
      };
      if (far && ball.vz >= 0) theBall();
      // Where the shot would go if he left now.
      if (phase === "line" && guide > 0) {
        const bx = ball.x + ball.vx * RUN;
        const x1 = lands(bx, car.x);
        if (Math.abs(bx - car.x) < D.reach) {
          const on = Math.abs(x1 - tx) < half;
          const color = on ? INK.good : INK.ink;
          const z1 = mix(LINE, GOAL, guide);
          s.path([[bx, 0, LINE], [mix(bx, x1, (z1 - LINE) / (GOAL - LINE)), 0, z1]], color, 4, undefined, [2, 12]);
          if (guide === 1) {
            const [sx, sy, k] = s.at(x1, target.y, GOAL);
            g.beginPath();
            g.arc(sx, sy, 93 * k, 0, 7);
            g.strokeStyle = color;
            g.lineWidth = 3;
            g.stroke();
          }
        }
      }
      s.trail(past, s.tone, 130);
      if (!far || ball.vz < 0) theBall();
      s.shadow(car.x, 0, car.z, 80);
      const flip = car.flipAt > 0 ? clamp((t - car.flipAt) / 0.3, 0, 1) : 0;
      s.carBack(car.x, 40 + Math.sin(flip * Math.PI) * 60, car.z, s.tone, 172, phase === "line" ? clamp((ball.x - car.x) / 9, -20, 20) : 0);
    },
  };
  return game;
};
