/** Shooting, from behind the car: the ball rolls across, he lines up, goes, and flips into it. Where the car meets the ball is where the shot goes. */

import { DRILLS, byLevel } from "@/config/playerDrills";
import type { Game, Input, Make } from "../game";
import { STEP, clamp, loft, mix, toward } from "../physics";
import { share } from "../score";
import { INK, track, type Stage } from "../stage";

const D = DRILLS.aim;
const LINE = 650;
const GOAL = 3400;
const EYE = -1500;
const TOUCH = 153;
/** Seconds from the start of the run to the ball. */
const RUN = 0.43;
const G = 650;

export const aim: Make = ({ rng, level, fx, w }): Game => {
  const guide = byLevel(D.guide, level);
  const pace = byLevel(D.keeper, level);
  const marks: number[] = [];
  const ball = { x: 0, y: 93, z: LINE, vx: 0, vy: 0, vz: 0, roll: 0 };
  const car = { x: 0, z: 0, v: 0, flipAt: -1 };
  const keep = { x: 0, way: 1, y: 0, to: 0 };
  const past: { x: number; y: number; z: number }[] = [];
  let t = 0;
  let from = 0;
  let phase: "line" | "run" | "fly" | "end" = "line";
  let strong = false;
  let shotAt = 0;
  let endAt = 0;

  const set = () => {
    const side = marks.length % 2 ? 1 : -1;
    Object.assign(ball, { x: side * 640, y: 93, z: LINE, vx: -side * byLevel(D.ball, level) * rng.range(0.88, 1.12), vy: 0, vz: 0, roll: 0 });
    Object.assign(car, { z: 0, v: 0, flipAt: -1 });
    keep.x = rng.range(-420, 420);
    keep.way = rng.chance(0.5) ? 1 : -1;
    keep.y = 0;
    past.length = 0;
    strong = false;
    phase = "line";
    from = t;
  };
  set();
  const end = (v: number, text: string, tone: "gold" | "good" | "bad" | "ink", x: number, y: number, z: number) => {
    marks.push(v);
    fx.say(text, x, y, tone, z);
    phase = "end";
    endAt = t;
  };

  const game: Game = {
    hud: { marks, of: D.shots, clock: null, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      if (phase === "end" && t - endAt > 0.95) {
        if (marks.length >= D.shots) game.done = share(marks, D.shots);
        else set();
        return;
      }
      if (phase === "line" || phase === "run") {
        ball.x += ball.vx * STEP;
        ball.roll += (ball.vx / 93) * STEP;
        keep.x += keep.way * pace * STEP;
        if (Math.abs(keep.x) > 560) keep.way = -Math.sign(keep.x);
      }
      if (phase === "line") {
        const want = i.x ? car.x + i.x * 400 : i.at ? i.at.x : car.x;
        car.x = clamp(toward(car.x, want, (i.x ? 540 : 1300) * STEP), -560, 560);
        if (i.goHit) {
          phase = "run";
          fx.sound("jump");
          fx.burst("dust", car.x, 0, -60);
        } else if (t - from > D.late || Math.abs(ball.x) > 700) {
          fx.sound("miss");
          end(0, w.gone, "bad", 0, 420, LINE);
        }
      } else if (phase === "run") {
        car.v = Math.min(D.dash, car.v + 6000 * STEP);
        car.z += car.v * STEP;
        fx.flame(car.x + 26, 40, 0, 0, car.z - 70);
        fx.flame(car.x - 26, 40, 0, 0, car.z - 70);
        if (i.goHit && car.flipAt < 0) {
          car.flipAt = t;
          fx.sound("jump");
        }
        if (car.z + TOUCH >= LINE) {
          const off = ball.x - car.x;
          if (Math.abs(off) > 135) {
            if (car.z > LINE + 200) {
              fx.sound("miss");
              end(0, w.whiff, "bad", car.x, 420, LINE);
            }
          } else {
            strong = car.flipAt > 0 && t - car.flipAt < D.flip * 2;
            const v = strong ? D.power : D.speed;
            const time = (GOAL - LINE) / v;
            ball.vz = v;
            ball.vx = (off / 330) * v + ball.vx * 0.2;
            ball.vy = loft(93, strong ? 330 : 140, time, G);
            shotAt = t;
            keep.to = clamp(ball.x + ball.vx * time, -760, 760);
            phase = "fly";
            fx.sound("touch", strong ? 1 : 0.6);
            fx.burst("hit", ball.x, 93, LINE);
            fx.shake(strong ? 8 : 3);
            if (strong) fx.say(w.power, ball.x, 330, "gold", LINE);
          }
        }
      } else if (phase === "fly" || phase === "end") {
        car.v = toward(car.v, 0, 2600 * STEP);
        car.z = Math.min(car.z + car.v * STEP, 1500);
        ball.x += ball.vx * STEP;
        ball.z += ball.vz * STEP;
        ball.vy -= G * STEP;
        ball.y += ball.vy * STEP;
        if (ball.y < 93) [ball.y, ball.vy] = [93, -ball.vy * 0.55];
        ball.roll -= (Math.abs(ball.vz) / 93) * STEP * 0.5;
        track(past, { x: ball.x, y: ball.y, z: ball.z }, 14);
        // He sees the shot, then goes for it.
        if (phase === "fly" && t - shotAt > 0.22) {
          keep.x = toward(keep.x, keep.to, pace * 1.6 * STEP);
          keep.y = toward(keep.y, clamp(ball.y - 60, 0, 230), 700 * STEP);
        } else keep.y = toward(keep.y, 0, 500 * STEP);
        if (phase === "fly" && ball.z >= GOAL - 60) {
          const in_ = Math.abs(ball.x) < D.goal - 60 && ball.y < 600;
          if (in_ && Math.abs(ball.x - keep.x) < D.reach) {
            ball.vz = -900;
            ball.vx = (ball.x - keep.x) * 3;
            fx.sound("save");
            fx.burst("hit", ball.x, ball.y, GOAL - 60);
            end(D.pts.saved, w.saved, "ink", keep.x, 560, GOAL);
          } else if (in_) {
            const best = strong || Math.abs(ball.x) > 600;
            ball.vz = 500;
            ball.vx *= 0.2;
            fx.sound("goal");
            fx.burst("goal", ball.x, ball.y, GOAL);
            fx.shake(6);
            end(best ? D.pts.best : D.pts.goal, best && !strong ? w.corner : w.goal, "gold", ball.x, 640, GOAL);
          } else {
            const post = Math.abs(ball.x) < D.goal + 90 && ball.y < 680;
            ball.vz = post ? -1300 : -300;
            fx.sound("miss");
            end(D.pts.wide, post ? w.post : w.wide, "bad", clamp(ball.x, -1300, 1300), 560, GOAL);
          }
        }
        if (phase === "end" && ball.z > GOAL + 300) ball.z = GOAL + 300;
      }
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
      const far = ball.z > GOAL - 200;
      const keeper = () => {
        s.shadow(keep.x, 0, GOAL - 60, 110);
        // Across the goal he is seen from the side.
        s.carBack(keep.x, 70 + keep.y, GOAL - 60, s.rival, 330, 0, (keep.to - keep.x) * (keep.y > 20 ? 0.0012 : 0), true);
      };
      if (far && ball.vz >= 0) s.ballRoll(ball.x, ball.y, ball.z, ball.roll, 0);
      keeper();
      // Where the shot would go if he left now.
      if (phase === "line" && guide > 0) {
        const off = ball.x + ball.vx * RUN - car.x;
        if (Math.abs(off) < 135) {
          const x0 = ball.x + ball.vx * RUN;
          const tan = off / 330 + (ball.vx * 0.2) / D.speed;
          const z1 = mix(LINE, GOAL, guide);
          const in_ = Math.abs(x0 + tan * (GOAL - LINE)) < D.goal - 60;
          const c = in_ ? INK.good : INK.bad;
          s.path([[x0, 0, LINE], [x0 + tan * (z1 - LINE), 0, z1]], c, 4, undefined, [2, 12]);
          if (guide === 1 && in_) {
            const x1 = x0 + tan * (GOAL - LINE);
            s.path([[x1 - 93, 40, GOAL], [x1 + 93, 40, GOAL], [x1 + 93, 226, GOAL], [x1 - 93, 226, GOAL]], c, 2, `${c}33`);
          }
        }
      }
      s.trail(past, strong ? INK.gold : s.tone, 130);
      if (!far || ball.vz < 0) {
        s.shadow(ball.x, 0, ball.z, 95, mix(0.55, 0.2, ball.y / 600));
        s.ballRoll(ball.x, ball.y, ball.z, ball.roll, phase === "fly" || phase === "end" ? 0 : Math.PI / 2);
      }
      s.shadow(car.x, 0, car.z, 80);
      const flip = car.flipAt > 0 ? clamp((t - car.flipAt) / 0.3, 0, 1) : 0;
      s.carBack(car.x, 40 + Math.sin(flip * Math.PI) * 60, car.z, s.tone, 172, phase === "line" ? clamp((ball.x - car.x) / 9, -20, 20) : 0, 0, false, flip > 0 && flip < 1 ? 0.95 : 1);
    },
  };
  return game;
};
