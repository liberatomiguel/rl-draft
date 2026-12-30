/** Aerials, from the side, on one button: hold to climb, let go to drop. Ring to ring, and the ball into the goal at the end. */

import { byLevel, varied } from "@/config/playerDrills";
import type { Game, Input, Make } from "../game";
import { RL, STEP, ballAt, clamp, floorBounce, flyBall, mix, strike, toward, touch } from "../physics";
import { INK, track, type Stage } from "../stage";

const GROUND = 42;

export const rings: Make = ({ rng, level, fx, w, v }): Game => {
  const D = varied("rings", v);
  const r = byLevel(D.radius, level);
  const drift = byLevel(D.drift, level);
  let y = 330;
  const hoops = Array.from({ length: D.rings }, (_, i) => {
    const way = y > 980 ? -1 : y < 460 ? 1 : rng.chance(0.5) ? 1 : -1;
    y = clamp(y + way * rng.range(0.45, 1) * byLevel(D.step, level), 330, 1130);
    return { x: 1250 + i * D.gap, y, phase: rng.range(0, 6), got: -1 };
  });
  const last = hoops[hoops.length - 1];
  const goalX = last.x + 2150;
  const ball = ballAt(last.x + 1050, clamp(last.y, 400, 620));
  const car = { x: 0, y: GROUND, vx: 600, vy: 0, a: 0, fuel: D.fuel as number };
  const past: { x: number; y: number }[] = [];
  let t = 0;
  let puff = 0;
  let hit = -1;
  let scored = false;
  let over = -1;
  const marks: number[] = [];
  const high = (h: (typeof hoops)[number]) => h.y + Math.sin(t * 1.4 + h.phase) * drift;

  const game: Game = {
    hud: { marks, of: D.rings + 1, clock: null, fuel: car.fuel, ask: null },
    done: null,
    step(i: Input) {
      t += STEP;
      const down = car.y <= GROUND + 0.5;
      const on = i.go && car.fuel > 0;
      if (i.goHit && down && on) {
        car.vy = 330;
        fx.sound("jump");
        fx.burst("dust", car.x, 0);
      }
      // The nose goes with the button: up on the boost, down as he drops.
      const want = down && !on ? 0 : on ? D.nose[0] : Math.max(D.nose[1], Math.atan2(car.vy, car.vx) * 0.8);
      car.a += clamp((want - car.a) * 9, -7, 7) * STEP;
      if (on) {
        car.vy += D.lift * STEP;
        car.fuel = Math.max(0, car.fuel - D.burn * STEP);
        const [bx, by] = [car.x - Math.cos(car.a) * 66, car.y - Math.sin(car.a) * 66];
        fx.flame(bx, by, car.vx - Math.cos(car.a) * 900, car.vy - Math.sin(car.a) * 900);
        puff -= STEP;
        if (puff <= 0) {
          fx.sound("boost");
          puff = 0.09;
        }
      }
      car.vy -= D.gravity * STEP;
      car.vx = toward(car.vx, D.cruise * (down ? D.floor : 1), D.pull * STEP);
      car.vy *= 1 - D.drag * STEP;
      car.x += car.vx * STEP;
      car.y += car.vy * STEP;
      if (down && !on) car.fuel = Math.min(1, car.fuel + D.pads * STEP);
      if (car.y < GROUND) {
        if (car.vy < -200) fx.burst("dust", car.x, 0);
        car.y = GROUND;
        car.vy = 0;
        if (!on) car.a = toward(car.a, 0, 8 * STEP);
        car.a = Math.max(0, car.a);
      }
      if (car.y > 1500) {
        car.y = 1500;
        car.vy = Math.min(0, car.vy);
      }

      for (const h of hoops) {
        if (h.got >= 0 || car.x < h.x) continue;
        const off = Math.abs(car.y - high(h));
        h.got = off < r * 0.42 ? 1 : off < r ? 0.8 : 0;
        marks.push(h.got);
        if (h.got) {
          car.fuel = Math.min(1, car.fuel + D.refill);
          fx.sound("note", marks.filter(Boolean).length);
          fx.burst("ring", h.x, high(h));
          if (h.got === 1) fx.say(w.centre, h.x, high(h) + r + 70, "good");
        } else fx.sound("miss");
      }

      if (hit < 0) ball.a += STEP * 0.4;
      else {
        flyBall(ball, 560);
        floorBounce(ball);
      }
      const at = touch(ball, car, 150, 74);
      if (at && over < 0) {
        const v = strike(ball, at, car, 0.35, 900);
        if (v > 0) {
          // Struck low it climbs, struck on top it drops: flat is the goal.
          ball.vx = Math.max(ball.vx, 1900);
          ball.vy = clamp(at.ny * 520 - 200, -420, 420);
          fx.sound("touch", clamp(v / 2600, 0.3, 1));
          fx.burst("hit", ball.x - at.nx * RL.ballR, ball.y - at.ny * RL.ballR);
          fx.shake(4);
          hit = t;
        }
      }
      if (over >= 0) past.shift();
      else if (hit >= 0) track(past, { x: ball.x, y: ball.y });
      if (over < 0) {
        const cross = ball.x > goalX + 40;
        if (cross && ball.y < 640) {
          scored = true;
          over = t;
          fx.sound("goal");
          fx.burst("goal", goalX + 60, ball.y);
          fx.say(w.goal, goalX - 160, 820, "gold");
          fx.shake(9);
        } else if (cross || (hit >= 0 && t - hit > 2.6) || (hit < 0 && car.x > ball.x + 700)) {
          over = t;
          fx.sound("miss");
          fx.say(w.wide, Math.min(ball.x, goalX), 760, "bad");
        }
        if (over >= 0) marks.push(scored ? 1 : hit >= 0 ? 0.35 : 0);
      }
      if (scored && ball.x > goalX + 200) [ball.x, ball.vx] = [goalX + 200, 0];
      if (over >= 0 && t - over > 1.3) {
        const flown = hoops.reduce((a, h) => a + Math.max(0, h.got), 0) / hoops.length;
        game.done = flown * D.share + (scored ? 1 - D.share : hit >= 0 ? D.touched : 0);
      }
      game.hud.fuel = car.fuel;
    },
    ideal() {
      const next = hoops.find((h) => h.got < 0);
      const at = next ? { x: next.x, y: high(next) } : hit < 0 ? { x: ball.x - 140, y: ball.y + 10 } : { x: car.x + 900, y: 300 };
      const sec = clamp((at.x - car.x) / D.cruise, 0.12, 0.6);
      const go = car.y + car.vy * sec - 0.5 * D.gravity * sec * sec * 0.35 < at.y;
      return { go, goHit: go && car.y <= GROUND + 0.5 };
    },
    draw(s: Stage) {
      const z = Math.max(Math.min(s.w / 1650, s.free / 1180), 0.24);
      const see = s.w / z;
      const cx = Math.min(car.x + see * 0.3, goalX + 420 - see / 2);
      const cy = clamp(car.y - s.free / z / 2, -230, Math.max(-230, 1560 - s.free / z));
      s.side(cx, cy, z, 0.5);
      s.sideArena(cx, z, cx - see, cx + see, goalX / 2);
      s.sideGoal(goalX, RL.goalH, s.rival);
      const next = hoops.find((h) => h.got < 0);
      const hoop = (h: (typeof hoops)[number], front: boolean) => {
        const [sx, sy, k] = s.at(h.x, high(h));
        const { g } = s;
        g.beginPath();
        g.ellipse(sx, sy, r * 0.27 * k, r * k, 0, front ? -Math.PI / 2 : Math.PI / 2, front ? Math.PI / 2 : Math.PI * 1.5);
        g.strokeStyle = h.got > 0 ? INK.good : h.got === 0 ? "rgba(170,182,214,0.25)" : h === next ? INK.ink : "rgba(214,226,255,0.55)";
        g.lineWidth = Math.max(3, 17 * k) * (h === next ? 1.15 : 1);
        g.stroke();
      };
      for (const h of hoops) hoop(h, false);
      s.shadow(car.x, 0, 0, 80, mix(0.5, 0.12, car.y / 1200));
      s.shadow(ball.x, 0, 0, 93, mix(0.5, 0.15, ball.y / 1200));
      s.trail(past, s.tone, 120);
      s.ball(ball.x, ball.y, ball.a);
      s.carSide(car.x, car.y, car.a, s.tone, false, 150);
      for (const h of hoops) hoop(h, true);
      // Off the screen, the next ring still shows its height.
      if (next) {
        const [sx, sy] = s.at(next.x, high(next));
        if (sx > s.w - 6) {
          const { g } = s;
          g.fillStyle = INK.ink;
          g.beginPath();
          g.moveTo(s.w - 10, sy);
          g.lineTo(s.w - 24, sy - 9);
          g.lineTo(s.w - 24, sy + 9);
          g.fill();
        }
      }
    },
  };
  return game;
};
