/** Defending, from inside the goal, like a training pack: the ball waits somewhere on the pitch and comes, sometimes off the side wall. He reads it, goes there and dives. */

import { byLevel, varied } from "@/config/playerDrills";
import { arrow, type Game, type Input, type Make } from "../game";
import { STEP, clamp, hypot, lerp, loft, mix, toward } from "../physics";
import { share } from "../score";
import { INK, track, type Stage } from "../stage";

const EYE = -1250;
const FROM = 2500;
/** The side wall, as near as the picture shows it. */
const WALL = 1080;
const FALL = 2600;
const G = 650;
/** How high the jump on the key goes. */
const JUMP = 285;
/** The ring closes on the ball for this long before it comes. */
const WAIT = 0.75;

export const reflex: Make = ({ rng, level, fx, w, v }): Game => {
  const D = varied("reflex", v);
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
    // From the ground, or already in the air as a pass would leave it.
    const start = { x: rng.range(-760, 760), y: rng.chance(0.4) ? rng.range(230, 420) : 93 };
    const to = target();
    // Never straight at him: he has to move.
    if (Math.abs(to.x) < 230) to.x = (to.x < 0 ? -1 : 1) * rng.range(250, 380);
    const turned = rng.chance(byLevel(D.turned, level));
    const bend = byLevel(D.bend, level) * rng.range(-1, 1);
    // Off the wall it comes to the other side of the goal.
    const wall = { x: -Math.sign(to.x) * (WALL - 93), y: rng.range(150, 330) };
    return { start, time, to, wall, turned, bend, cut: 0.42 };
  }
  /** The ball `k` of the way. */
  const at = (k: number) => {
    const { start, time, to, wall, turned, bend, cut } = shot;
    const line = (a: { x: number; y: number }, b: { x: number; y: number }, u: number, sec: number) => {
      const s = u * sec;
      return { x: lerp(a.x, b.x, u), y: Math.max(93, a.y + loft(a.y, b.y, sec, G) * s - (G * s * s) / 2) };
    };
    if (turned) return k < cut ? line(start, wall, k / cut, time * cut) : line(wall, to, (k - cut) / (1 - cut), time * (1 - cut));
    const free = line(start, to, k, time);
    return { x: free.x + Math.sin(k * Math.PI) * bend, y: free.y };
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
      // The car: the keys drive it, a tap sends it.
      if (i.tap) {
        car.to = clamp(i.tap.x, -D.hw + 60, D.hw - 60);
        if (i.tap.y > 190) jump(i.tap.y - 60);
      }
      if (i.x) car.to = null;
      if (i.goHit) jump(JUMP);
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
        if (t - endAt > 0.7) {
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
        Object.assign(ball, { ...shot.start, z: FROM, roll: 0 });
        return;
      }
      if (ball.z === FROM) {
        fx.sound("touch", 0.8);
        fx.burst("hit", shot.start.x, shot.start.y, FROM);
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
          fx.say(clean ? w.save : w.tip, car.x, 360, clean ? "good" : "ink");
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
    ideal(finger) {
      const k = (t - from - WAIT) / shot.time;
      const c = at(1);
      // He goes up so that he is there with the ball.
      if (endAt >= 0 || k < 0.2) return {};
      const h = c.y - 45;
      const rise = Math.sqrt((2 * clamp(h, 60, 330)) / FALL);
      const left = (1 - k) * shot.time;
      if (!finger) {
        // One height of jump: he goes when it has him there on the way up.
        const v = Math.sqrt(2 * FALL * JUMP);
        const up = (v - Math.sqrt(Math.max(0, v * v - 2 * FALL * h))) / FALL;
        return { x: arrow(c.x - car.x, 26), goHit: h > 120 && left < up };
      }
      return { tap: h > 145 && left < rise ? { x: c.x, y: h + 60 } : { x: c.x, y: 60 } };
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
      // The side walls: a shot may come off one.
      for (const x of [-WALL, WALL]) {
        s.path([[x, 0, 500], [x, 0, 4600], [x, 520, 4600], [x, 520, 500]], null, 0, "rgba(58,95,214,0.16)");
        s.path([[x, 0, 500], [x, 0, 4600]], INK.line, 2);
        s.path([[x, 520, 500], [x, 520, 4600]], "rgba(214,226,255,0.2)", 2);
      }
      // The ball waits, and the ring says when it comes.
      if (endAt < 0 && k < 0) s.ring(ball.x, ball.y, mix(330, 105, (t - from) / WAIT), INK.gold, 2.5, undefined, undefined, FROM);
      const inside = ball.z < 0;
      const theBall = () => {
        s.shadow(ball.x, 0, ball.z, 95, mix(0.6, 0.2, ball.y / 500));
        s.trail(past, INK.ink, 130);
        s.ballRoll(ball.x, ball.y, ball.z, -ball.roll, 0);
      };
      const show = byLevel(D.guide, level);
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
