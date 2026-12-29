import { describe, expect, it } from "vitest";
import { GAME_STYLES, PLAYS } from "@/engine/career/styles";
import type { GameStyleId, StylePick } from "@/engine/types";
import { FIELD_H, FIELD_W, floorHalf, project, TacticPlay } from "./tacticPlay";

/** The nine plans the board can be asked to draw. */
const all: StylePick[] = GAME_STYLES.flatMap((game) => PLAYS.map((plays) => ({ game, plays })));
const far = (a: readonly [number, number], b: readonly [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe("the tactics board's play (R470, R472)", () => {
  it.each(all)("$game + $plays: on the field, at a car's speed, with room, and it ends in the goal", (pick) => {
    const play = new TacticPlay(pick);
    expect(play.goalAt).toBeGreaterThan(2);
    expect(play.length).toBeLessThan(6);
    const step = 1 / 60;
    let before = play.at(0);
    for (let t = 0; t <= play.length; t += step) {
      const now = play.at(t);
      expect(now.cars).toHaveLength(6);
      now.cars.forEach((c, i) => {
        const what = `car ${i} at ${t.toFixed(2)}`;
        expect([c.p[0], c.p[1], c.yaw].every(Number.isFinite), what).toBe(true);
        expect(Math.abs(c.p[0]), what).toBeLessThan(5120);
        expect(Math.abs(c.p[1]), what).toBeLessThan(floorHalf(c.p[0]));
        // Nobody jumps, or spins on the spot.
        expect(far(c.p, before.cars[i].p) / step, what).toBeLessThan(3600);
        expect(Math.abs(Math.atan2(Math.sin(c.yaw - before.cars[i].yaw), Math.cos(c.yaw - before.cars[i].yaw))), what).toBeLessThan(0.12);
      });
      now.cars.forEach((a, i) => now.cars.forEach((b, j) => {
        if (j <= i || play.hit?.car === j) return;
        expect(far(a.p, b.p), `cars ${i} and ${j} at ${t.toFixed(2)}`).toBeGreaterThan(620);
      }));
      if (t < play.goalAt) expect(far(now.ball.p, before.ball.p), `ball at ${t.toFixed(2)}`).toBeLessThan(200);
      const at = project(now.ball.p[0], now.ball.p[1], now.ball.z);
      expect(at.x > 0 && at.x < FIELD_W && at.y > 0 && at.y < FIELD_H).toBe(true);
      before = now;
    }
    const { ball } = play.at(play.goalAt);
    expect(ball.p[0]).toBeGreaterThan(5120);
    expect(Math.abs(ball.p[1])).toBeLessThan(893);
  });

  it.each(GAME_STYLES)("one against one, $0: two cars on the field with room, and his goal", (game) => {
    const play = new TacticPlay({ game, plays: "solo" }, true);
    expect(play.ours).toBe(1);
    let before = play.at(0);
    for (let t = 0; t <= play.length; t += 1 / 60) {
      const now = play.at(t);
      expect(now.cars).toHaveLength(2);
      now.cars.forEach((c, i) => {
        expect(Math.abs(c.p[1])).toBeLessThan(floorHalf(c.p[0]));
        expect(far(c.p, before.cars[i].p) * 60).toBeLessThan(3600);
      });
      expect(far(now.cars[0].p, now.cars[1].p), t.toFixed(2)).toBeGreaterThan(620);
      before = now;
    }
    expect(play.at(play.goalAt).ball.p[0]).toBeGreaterThan(5120);
    expect(play.routes.some((r) => r.kind === "pass")).toBe(false);
  });

  it("starts high when pressing, around the halfway line when balanced, back when on the counter", () => {
    const band: Record<GameStyleId, readonly [number, number]> = { pressure: [200, 2600], balanced: [-2000, 600], counter: [-5120, -3500] };
    for (const pick of all) for (const c of new TacticPlay(pick).at(0).cars.slice(0, 3)) {
      expect(c.p[0], `${pick.game} + ${pick.plays}`).toBeGreaterThanOrEqual(band[pick.game][0]);
      expect(c.p[0], `${pick.game} + ${pick.plays}`).toBeLessThanOrEqual(band[pick.game][1]);
    }
  });

  it("each plays its own way: a man taken out, balls between two men, or one man alone", () => {
    for (const pick of all) {
      const play = new TacticPlay(pick);
      expect(play.hit !== null).toBe(pick.plays === "demos");
      expect(play.routes.filter((r) => r.kind === "pass").length > 0).toBe(pick.plays === "passing");
      expect(play.routes.filter((r) => r.kind === "shot")).toHaveLength(1);
      if (!play.hit) continue;
      // The second man is on him when he goes.
      const now = play.at(play.hit.at);
      expect(far(now.cars[1].p, play.hit.p)).toBeLessThan(500);
      expect(now.cars[play.hit.car].gone).toBe(0);
    }
  });

  it("every line starts where its man or ball is and ends where they get to, no more than three at a time", () => {
    for (const pick of all) {
      const play = new TacticPlay(pick);
      const what = `${pick.game} + ${pick.plays}`;
      for (const r of play.routes) {
        const reach = (t: number, end: readonly [number, number]) => { const now = play.at(t); return Math.min(...(r.kind === "run" ? now.cars.slice(0, 3).map((c) => far(c.p, end)) : [far(now.ball.p, end)])); };
        expect(reach(r.from, r.way[0]), what).toBeLessThan(60);
        expect(reach(r.to, r.way[r.way.length - 1]), what).toBeLessThan(60);
        // Long enough to read as an arrow.
        expect(r.gone(r.to), what).toBeGreaterThan(1100);
        expect(r.gone(r.from)).toBe(0);
      }
      for (let t = 0; t < play.length; t += 0.05) expect(play.routes.filter((r) => t >= r.show && t < r.to).length, `${what} at ${t.toFixed(2)}`).toBeLessThanOrEqual(3);
    }
  });
});
