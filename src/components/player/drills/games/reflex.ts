/** Defending, from inside the goal: read the shot, go to where it will be, and dive. */

import { DRILLS, byLevel } from "@/config/playerDrills";
import type { Game, Input, Make } from "../game";
import { STEP, clamp, hypot, lerp, loft, mix, toward } from "../physics";
import { share } from "../score";
import { INK, track, type Stage } from "../stage";

const D = DRILLS.reflex;
const EYE = -1250;
const FROM = 2500;
const FALL = 2600;
const G = 650;
/** He strikes it this long after the round starts. */
const WAIT = 0.8;

export const reflex: Make = ({ rng, level, fx, w }): Game => {
  const marks: number[] = [];
  const car = { x: 0, y: 0, vx: 0, vy: 0, to: null as number | null, up: 0 };
  const ball = { x: 0, y: 93, z: FROM, vx: 0, vy: 0, vz: 0, roll: 0 };
  const past: { x: number; y: number; z: number }[] = [];
  let t = 0;
  let from = 0;
  let endAt = -1;
  let saved = false;
  let shot = plan();

  function target(): { x: number; y: number } {
    const low = rng.chance(0.45);
    return { x: rng.range(-1, 1) * (D.hw - 100), y: low ? 93 : rng.range(190, D.top - 90) };
  }
  function plan() {
    const time = byLevel(D.flight, level) * rng.range(0.94, 1.08);
    const x0 = rng.range(-700, 700);
    const to = target();
    // Never straight at him.
    if (Math.abs(to.x) < 130) to.x = (to.x < 0 ? -1 : 1) * rng.range(170, 330);
    const turned = rng.chance(byLevel(D.turned, level));
    const bend = byLevel(D.bend, level) * rng.range(-1, 1);
    const fake = turned ? { x: clamp(-to.x + rng.range(-80, 80), -400, 400), y: 160 } : to;
    return { x0, time, to, fake, turned, bend, cut: 0.42 };
  }
  /** The ball `k` of the way. */
  const at = (k: number) => {
    const { x0, time, to, fake, turned, bend, cut } = shot;
    const line = (a: { x: number; y: number }, b: { x: number; y: number }, u: number, sec: number) => {
      const s = u * sec;
      return { x: lerp(a.x, b.x, u), y: Math.max(93, a.y + loft(a.y, b.y, sec, G) * s - (G * s * s) / 2) };
    };
    const free = line({ x: x0, y: 93 }, fake, k, time);
    if (!turned || k < cut) return { x: free.x + (turned ? 0 : Math.sin(k * Math.PI) * bend), y: free.y };
    return line(line({ x: x0, y: 93 }, fake, cut, time), to, (k - cut) / (1 - cut), time * (1 - cut));
  };
  const jump = (h: number) => {
    if (car.y > 0) return;
    car.vy = Math.sqrt(2 * FALL * clamp(h, 60, 330));
    fx.sound("jump");
    fx.burst("dust", car.x, 0);
  };

  const game: Game = {
    hud: { marks, of: D.shots, clock: null, fuel: null, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      const k = (t - from - WAIT) / shot.time;
      // The car: the keys drive it, a click sends it.
      if (i.tap) {
        car.to = clamp(i.tap.x, -D.hw + 60, D.hw - 60);
        if (i.tap.y > 190) jump(i.tap.y - 60);
      }
      if (i.x) car.to = null;
      if (i.goHit) jump(270);
      const top = D.speed * (car.y > 0 ? 1.15 : 1);
      const want = i.x ? i.x * top : car.to !== null ? clamp((car.to - car.x) * 9, -top, top) : 0;
      car.vx = toward(car.vx, want, (car.y > 0 ? 5200 : 7200) * STEP);
      car.x = clamp(car.x + car.vx * STEP, -D.hw + 50, D.hw - 50);
      if (car.y > 0 || car.vy > 0) {
        car.vy -= FALL * STEP;
        car.y = Math.max(0, car.y + car.vy * STEP);
        if (car.y === 0) car.vy = 0;
      }

      if (endAt >= 0) {
        ball.x += ball.vx * STEP;
        ball.vy -= G * STEP;
        ball.y += ball.vy * STEP;
        ball.z = Math.max(-300, ball.z + ball.vz * STEP);
        if (ball.y < 93) [ball.y, ball.vy] = [93, -ball.vy * 0.5];
        if (t - endAt > 0.8) {
          if (marks.length >= D.shots) {
            game.done = share(marks, D.shots);
            return;
          }
          shot = plan();
          past.length = 0;
          from = t;
          endAt = -1;
          car.to = car.y > 0 ? null : 0;
        }
        return;
      }
      if (k < 0) {
        Object.assign(ball, { x: shot.x0, y: 93, z: FROM, roll: 0 });
        return;
      }
      if (ball.z === FROM) {
        fx.sound("touch", 0.8);
        fx.burst("hit", shot.x0, 93, FROM);
      }
      if (shot.turned && k >= shot.cut && k - STEP / shot.time < shot.cut) {
        fx.sound("touch", 1);
        fx.burst("hit", ball.x, ball.y, ball.z);
      }
      const p = at(Math.min(1, k));
      ball.x = p.x;
      ball.y = p.y;
      ball.z = lerp(FROM, 0, k);
      ball.roll += 9 * STEP;
      track(past, { x: ball.x, y: ball.y, z: ball.z }, 16);
      if (ball.z <= 40) {
        const d = hypot(ball.x - car.x, (ball.y - car.y - 45) * 0.92);
        saved = d < D.reach.tip;
        endAt = t;
        if (saved) {
          const clean = d < D.reach.clean;
          marks.push(clean ? D.pts.clean : D.pts.tip);
          ball.vz = 1500;
          ball.vx = (ball.x - car.x) * 5;
          ball.vy = 420;
          past.length = 0;
          fx.sound("save");
          fx.burst("hit", ball.x, ball.y);
          fx.shake(5);
          fx.say(clean ? w.save : w.tip, car.x, 330, clean ? "good" : "ink");
        } else {
          marks.push(0);
          ball.vz = -1500;
          ball.vx *= 0.2;
          ball.vy = 0;
          fx.sound("miss");
          fx.say(w.conceded, ball.x, 330, "bad");
        }
      }
    },
    pointer(s: Stage, x: number, y: number) {
      const [x0, y0, k] = s.at(0, 0, 0);
      return { x: (x - x0) / k, y: (y0 - y) / k };
    },
    draw(s: Stage) {
      const k0 = Math.min((s.w * (s.tall ? 0.92 : 0.84)) / (D.hw * 2), (s.free * 0.66) / D.top);
      const f = k0 * -EYE;
      const cy = 330;
      s.behind(0, cy, EYE, f, (s.tall ? 0.76 : 0.9) * s.free - cy * k0);
      s.goalEnd(4600, 640, 470, s.rival, EYE + 300, 2.6);
      s.path([[-D.hw * 1.5, 0, 0], [-D.hw * 1.5, 0, 900], [D.hw * 1.5, 0, 900], [D.hw * 1.5, 0, 0]], INK.line, 2);
      const k = (t - from - WAIT) / shot.time;
      // Whoever strikes it, and whoever turns it.
      const run = clamp((t - from) / WAIT, 0, 1);
      const sz = FROM + 160 + (1 - run) * 900;
      s.shadow(shot.x0, 0, sz, 80);
      s.carBack(shot.x0, 40, sz, s.rival, 230, 0, 0, true);
      if (shot.turned) {
        const c = at(shot.cut);
        const z = lerp(FROM, 0, shot.cut);
        const u = clamp(k / shot.cut, 0, 1);
        const mx = c.x + (c.x > 0 ? 1 : -1) * (1 - u) * 900;
        s.shadow(mx, 0, z + 60, 80);
        s.carBack(mx, Math.max(40, lerp(40, c.y - 60, clamp((u - 0.6) / 0.4, 0, 1))), z + 60, s.rival, 230, c.x > 0 ? 30 : -30, 0, true);
      }
      const inside = ball.z < 0;
      const theBall = () => {
        s.shadow(ball.x, 0, ball.z, 95, mix(0.6, 0.2, ball.y / 500));
        s.trail(past, s.rival, 130);
        s.ballRoll(ball.x, ball.y, ball.z, -ball.roll, 0);
      };
      const show = [0.9, 0.45, 0, 0, 0][level - 1] ?? 0;
      if (show && endAt < 0 && k > 0.2) {
        const c = at(1);
        const { g } = s;
        g.globalAlpha = show * clamp((k - 0.2) * 3, 0, 1);
        s.ring(c.x, c.y, 93, INK.ink, 2.5, undefined, [6, 8]);
        g.globalAlpha = 1;
      }
      if (!inside) theBall();
      const color = endAt >= 0 && !saved ? INK.bad : s.tone;
      s.path([[-D.hw, 0, 0], [-D.hw, D.top, 0], [D.hw, D.top, 0], [D.hw, 0, 0]], color, Math.max(5, 20 * k0));
      s.path([[-D.hw, D.top, 0], [-D.hw, D.top, EYE + 500]], "rgba(214,226,255,0.25)", 2);
      s.path([[D.hw, D.top, 0], [D.hw, D.top, EYE + 500]], "rgba(214,226,255,0.25)", 2);
      s.shadow(car.x, 0, 0, 90, mix(0.55, 0.2, car.y / 300));
      const lean = car.y > 0 ? clamp(car.vx / 1900, -0.75, 0.75) : 0;
      s.carBack(car.x, 45 + car.y, 0, s.tone, D.size * 1.25, clamp(car.vx / 18, -60, 60), lean);
      if (inside) theBall();
    },
  };
  return game;
};
