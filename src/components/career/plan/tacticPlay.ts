/**
 * R470 / R472: the game plan as a play, for the tactics board (TacticBoard).
 * One short attack for each of the nine plans, written out: six cars that
 * never stop driving, the ball that goes from one man to the next, a goal.
 *
 * The game style is where our three are when it starts: pressing, all three in
 * the rival half and the ball won in their corner; balanced, around the
 * halfway line; on the counter, back in front of our own goal, the ball won
 * there and the field open ahead. The plays are how it ends: the last man
 * taken out, the ball moved between two men, or one man past everybody. Within
 * a side the distances are the pros' (first man on the ball, the second inside
 * him, the last behind both), as measured on RLCS 2026 replays for the match
 * viewer (its docs/PRO-ANALYSIS.md, P1 and P7), and nobody drives faster than
 * the game allows once a goal's worth of play is told in four seconds.
 *
 * Pure geometry in Rocket League's units: `u` along the field (we attack +u),
 * `v` across it (+v is the side nearer the viewer), `z` up. No game rule reads
 * this: it only draws the plan.
 */

import type { GameStyleId, PlaysId, StylePick } from "@/engine/types";

export type Point = readonly [u: number, v: number];
/** Where a car is at a moment: seconds, then the place. */
type Knot = readonly [t: number, u: number, v: number];

/** The cars: ours (first man, second man, last man), then theirs (on the ball, in the middle, at home). */
const A = 0;
const B = 1;
const X = 3;
const Z = 5;

/** With a man until `until`, or in the air until then: to whoever has it next, or into the goal at `goal` (across). */
type Leg = { until: number; by: number } | { until: number; rise: number; goal?: number };

interface Scene {
  cars: readonly (readonly Knot[])[];
  ball: readonly Leg[];
  /** The runs worth a line: who, from when, until when. */
  runs: readonly (readonly [car: number, from: number, to: number])[];
  /** When the second man takes their last man out. */
  boom?: number;
}

const SCENES: Record<GameStyleId, Record<PlaysId, Scene>> = {
  pressure: {
    // The ball won in their corner, played inside to the second man at the box.
    passing: {
      cars: [
        [[0, 1700, -2500], [0.9, 2560, -2850], [1.5, 3000, -2150], [2.3, 3300, -1700], [3.4, 3350, -1500]],
        [[0, 500, 1500], [1.1, 1500, 1900], [2.2, 3000, 1150], [3.4, 3700, 800]],
        [[0, 300, -500], [1.5, 700, -200], [3.4, 1000, 0]],
        [[0, 4300, -1700], [0.9, 3780, -2700], [1.6, 3300, -3250], [2.6, 2600, -3100], [3.4, 2200, -2700]],
        [[0, 3700, 500], [1.5, 3950, -850], [2.3, 3850, -500], [3.4, 4000, -300]],
        [[0, 4800, 100], [1.5, 4800, -400], [2.6, 4820, -150], [3.4, 4820, 0]],
      ],
      ball: [{ until: 0.9, by: X }, { until: 1.5, by: A }, { until: 2.2, rise: 350 }, { until: 2.25, by: B }, { until: 2.7, rise: 250, goal: 600 }],
      runs: [[B, 0.15, 2.2]],
    },
    // The ball won in their corner while the second man runs through the man at home.
    demos: {
      cars: [
        [[0, 1700, -2500], [0.9, 2560, -2850], [1.7, 2850, -1900], [2.5, 3250, -800], [3.5, 3700, -200]],
        [[0, 1300, 900], [0.9, 1800, 1350], [1.5, 3000, 1150], [2.2, 4250, 420], [2.7, 4800, 300], [3.5, 4850, 400]],
        [[0, 300, -500], [1.5, 700, -200], [3.5, 1000, 0]],
        [[0, 4300, -1700], [0.9, 3780, -2700], [1.6, 3300, -3250], [2.6, 2600, -3100], [3.5, 2200, -2700]],
        [[0, 3700, 500], [1, 3800, -500], [1.7, 3950, -1300], [2.5, 3900, -2100], [3.5, 3700, -2300]],
        [[0, 4800, 100], [1.2, 4550, 250], [2.2, 4330, 330], [3.5, 4330, 330]],
      ],
      ball: [{ until: 0.9, by: X }, { until: 2.5, by: A }, { until: 2.95, rise: 200, goal: -650 }],
      runs: [[B, 0.15, 2.2]],
      boom: 2.15,
    },
    // The ball won in their corner, inside past one man, over the last.
    solo: {
      cars: [
        [[0, 1700, -2500], [0.9, 2560, -2850], [1.6, 2750, -2000], [2.3, 2950, -950], [2.9, 3350, -50], [3.8, 3900, 600]],
        [[0, 1300, 900], [1.5, 1500, 1300], [3.8, 2200, 1600]],
        [[0, 300, -500], [1.5, 700, -200], [3.8, 1000, 0]],
        [[0, 4300, -1700], [0.9, 3780, -2700], [1.6, 3300, -3250], [2.6, 2600, -3100], [3.8, 2200, -2700]],
        [[0, 3700, 500], [0.9, 3800, -300], [1.6, 3850, -1100], [2.3, 3800, -2000], [3.8, 3500, -2000]],
        [[0, 4800, 100], [1.6, 4800, -400], [2.9, 4800, 0], [3.8, 4820, 300]],
      ],
      ball: [{ until: 0.9, by: X }, { until: 2.9, by: A }, { until: 3.4, rise: 650, goal: 600 }],
      runs: [[A, 0.95, 2.9]],
    },
  },
  balanced: {
    // A one-two across the field: wide to wide, and back for the finish.
    passing: {
      cars: [
        [[0, 100, -2000], [0.9, 1000, -2400], [1.7, 2100, -2750], [2.4, 2800, -2100], [3.1, 3300, -1200], [4, 3800, -500]],
        [[0, -800, 1100], [0.9, 200, 1700], [1.7, 1500, 1850], [2.4, 2350, 1750], [4, 3000, 1500]],
        [[0, -1700, -400], [2, -900, 0], [4, -200, 0]],
        [[0, 1900, -1500], [0.9, 2250, -1850], [1.7, 1500, -1350], [2.8, 900, -900], [4, 1500, -600]],
        [[0, 2900, 800], [1.7, 3400, 900], [2.4, 3850, 1300], [3.1, 3800, 900], [4, 3700, 500]],
        [[0, 4750, -150], [1.6, 4780, 100], [2.4, 4780, 350], [3.1, 4790, 150], [4, 4800, -150]],
      ],
      ball: [{ until: 0.9, by: A }, { until: 1.7, rise: 450 }, { until: 2.4, by: B }, { until: 3.1, rise: 700 }, { until: 3.15, by: A }, { until: 3.55, rise: 200, goal: -550 }],
      runs: [[B, 0.1, 1.7], [A, 1.72, 3.1]],
    },
    // The first man takes the ball up the side, the second takes out the man at home.
    demos: {
      cars: [
        [[0, 100, -2000], [0.9, 1000, -2500], [2, 2300, -2600], [3, 3200, -1700], [4, 3700, -1000]],
        [[0, -800, 1100], [0.9, 300, 1600], [2, 2500, 1250], [2.9, 4250, 380], [3.3, 4750, 280], [4, 4850, 350]],
        [[0, -1700, -400], [2, -900, 0], [4, -200, 0]],
        [[0, 1900, -1500], [0.9, 2000, -1650], [1.7, 1400, -1300], [2.8, 900, -900], [4, 1500, -600]],
        [[0, 2900, 800], [0.9, 3000, 200], [2, 3400, -900], [3, 3900, -2300], [4, 3900, -2300]],
        [[0, 4750, -150], [1.5, 4550, 150], [2.9, 4320, 310], [4, 4320, 310]],
      ],
      ball: [{ until: 3, by: A }, { until: 3.45, rise: 200, goal: -650 }],
      runs: [[A, 0, 3], [B, 0.2, 2.9]],
      boom: 2.85,
    },
    // One man: outside the first, inside the second, over the last.
    solo: {
      cars: [
        [[0, 100, -2000], [0.9, 950, -2500], [1.6, 1800, -2450], [2.3, 2450, -1500], [2.9, 3150, -450], [3.9, 3800, 250]],
        [[0, -800, 1100], [2, 600, 1500], [3.9, 1500, 1500]],
        [[0, -1700, -400], [2, -900, 0], [3.9, -200, 0]],
        [[0, 1700, -1000], [0.9, 1650, -1350], [1.7, 1250, -1250], [2.8, 900, -900], [3.9, 1500, -600]],
        [[0, 3500, 600], [1.1, 3800, -900], [1.9, 3500, -1850], [2.6, 3250, -2500], [3.9, 2900, -2300]],
        [[0, 4750, -150], [1.9, 4760, -500], [2.9, 4780, -150], [3.9, 4800, 150]],
      ],
      ball: [{ until: 2.9, by: A }, { until: 3.4, rise: 700, goal: 500 }],
      runs: [[A, 0, 2.9]],
    },
  },
  counter: {
    // Won in front of our goal, out to the second man on the run, two against one.
    passing: {
      cars: [
        [[0, -4050, -1500], [0.8, -3950, -2150], [1.4, -3100, -1750], [2.2, -1500, -2000], [3.1, 900, -1900], [3.8, 2700, -900], [4.8, 3700, -300]],
        [[0, -3950, 1450], [0.8, -3300, 2000], [1.5, -2000, 2250], [2.2, -500, 2200], [3.1, 1500, 2000], [4.8, 3300, 1500]],
        [[0, -4800, -100], [1.5, -4500, 200], [4.8, -2700, 0]],
        [[0, -2000, -1700], [0.8, -2750, -2350], [1.5, -3400, -2950], [2.5, -2800, -3100], [4.8, -400, -2400]],
        [[0, -1600, 700], [0.8, -2600, 500], [1.5, -2900, -300], [2.5, -1800, -400], [4.8, 1500, 0]],
        [[0, 900, -200], [1.5, 2000, 300], [2.4, 3300, 700], [3.1, 3400, 1000], [3.8, 3700, 700], [4.8, 4500, 0]],
      ],
      ball: [{ until: 0.8, by: X }, { until: 1.4, by: A }, { until: 2.2, rise: 700 }, { until: 3.1, by: B }, { until: 3.8, rise: 450 }, { until: 3.85, by: A }, { until: 4.35, rise: 250, goal: -400 }],
      runs: [[B, 0.2, 2.2], [A, 2.2, 3.8]],
    },
    // Won in front of our goal; the second man goes ahead and clears the way.
    demos: {
      cars: [
        [[0, -4050, -1500], [0.8, -3950, -2150], [1.5, -2950, -1650], [2.4, -900, -2100], [3.3, 1400, -2100], [3.9, 2700, -1600], [4.9, 3700, -1000]],
        [[0, -3950, 1450], [0.8, -3300, 1850], [1.7, -1500, 1700], [2.6, 700, 850], [3.3, 2650, -30], [3.8, 3500, -350], [4.9, 4100, -500]],
        [[0, -4800, -100], [1.5, -4500, 200], [4.9, -2700, 0]],
        [[0, -2000, -1700], [0.8, -2750, -2350], [1.5, -3400, -2950], [2.5, -2800, -3100], [4.9, -400, -2400]],
        [[0, -1600, 700], [0.8, -2300, 200], [1.6, -2100, -400], [2.5, -1300, -500], [4.9, 1500, -400]],
        [[0, 900, -200], [1.6, 1500, -300], [3.3, 2750, -60], [4.9, 2750, -60]],
      ],
      ball: [{ until: 0.8, by: X }, { until: 3.9, by: A }, { until: 4.45, rise: 250, goal: -200 }],
      runs: [[B, 0.2, 3.3], [A, 1, 3.9]],
      boom: 3.25,
    },
    // Won in front of our goal and taken the whole field.
    solo: {
      cars: [
        [[0, -4050, -1500], [0.8, -3950, -2150], [1.5, -2950, -1650], [2.4, -900, -2050], [3.2, 1200, -1700], [3.8, 2350, -600], [4.2, 2950, -150], [5, 3900, 500]],
        [[0, -3950, 1450], [1.5, -2700, 1700], [5, 900, 1600]],
        [[0, -4800, -100], [1.5, -4500, 200], [5, -2700, 0]],
        [[0, -2000, -1700], [0.8, -2750, -2350], [1.5, -3400, -2950], [2.5, -2800, -3100], [5, -400, -2400]],
        [[0, -1600, 700], [0.8, -2300, 200], [1.6, -2100, -400], [2.5, -1300, -500], [5, 1500, 0]],
        [[0, 900, -200], [1.6, 1900, -500], [2.6, 2750, -1300], [3.3, 2900, -2100], [4.1, 2700, -2600], [5, 3200, -2300]],
      ],
      ball: [{ until: 0.8, by: X }, { until: 4.2, by: A }, { until: 4.65, rise: 250, goal: 500 }],
      runs: [[A, 0.9, 4.2]],
    },
  },
};

/** One against one (the player career's cups): his car, then theirs. The style is where he takes the ball. */
const DUELS: Record<GameStyleId, Scene> = {
  pressure: {
    cars: [
      [[0, 1700, -2500], [0.9, 2560, -2850], [1.6, 2750, -2000], [2.3, 2950, -950], [2.9, 3350, -50], [3.8, 3900, 600]],
      [[0, 4300, -1700], [0.9, 3780, -2700], [1.6, 3300, -3250], [2.6, 2600, -3100], [3.8, 2200, -2700]],
    ],
    ball: [{ until: 0.9, by: 1 }, { until: 2.9, by: 0 }, { until: 3.4, rise: 450, goal: 600 }],
    runs: [[0, 0.95, 2.9]],
  },
  balanced: {
    cars: [
      [[0, 100, -2000], [0.9, 950, -2500], [1.6, 1800, -2450], [2.3, 2450, -1500], [2.9, 3150, -450], [3.9, 3800, 250]],
      [[0, 3500, 600], [1.1, 3800, -900], [1.9, 3500, -1850], [2.6, 3250, -2500], [3.9, 2900, -2300]],
    ],
    ball: [{ until: 2.9, by: 0 }, { until: 3.4, rise: 500, goal: 500 }],
    runs: [[0, 0, 2.9]],
  },
  counter: {
    cars: [
      [[0, -4050, -1500], [0.8, -3950, -2150], [1.5, -2950, -1650], [2.4, -900, -2050], [3.2, 1200, -1700], [3.8, 2350, -600], [4.2, 2950, -150], [5, 3900, 500]],
      [[0, -2000, -1700], [0.8, -2750, -2350], [1.5, -3400, -2950], [2.5, -2800, -3100], [5, -400, -2400]],
    ],
    ball: [{ until: 0.8, by: 1 }, { until: 4.2, by: 0 }, { until: 4.65, rise: 250, goal: 500 }],
    runs: [[0, 0.9, 4.2]],
  },
};

const GOAL = 5330;
/** The cars and the ball are drawn larger than life, so the board reads; the ball a little less so, or it would hide the man behind it. */
export const CAR_UU = 780;
export const BALL_UU = 520;
const FLOOR_Z = BALL_UU / 2;
const NOSE = CAR_UU / 2 + BALL_UU * 0.45;
/** Between two men who fight for the ball it goes over in this long. */
const SWAP_S = 0.16;
/** The tracks are sampled this often a second; a car turns at most this fast (rad/s). */
const HZ = 60;
const TURN = 6;

const clamp = (t: number, a: number, b: number) => Math.max(a, Math.min(b, t));
const clamp01 = (t: number) => clamp(t, 0, 1);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const turnTo = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from));

/** One car's drive: a smooth way through its knots, in time, the car pointing where it goes (or backing up, when it is slow). */
class Track {
  private readonly u: number[] = [];
  private readonly v: number[] = [];
  private readonly yaw: number[] = [];
  private readonly speed: number[] = [];

  constructor(knots: readonly Knot[], length: number, faces: number) {
    const slope = knots.map((k, i) => {
      const a = knots[Math.max(0, i - 1)];
      const b = knots[Math.min(knots.length - 1, i + 1)];
      return [(b[1] - a[1]) / (b[0] - a[0]), (b[2] - a[2]) / (b[0] - a[0])] as const;
    });
    let yaw = faces;
    let seg = 0;
    for (let f = 0; f <= Math.ceil(length * HZ); f++) {
      const t = Math.min(f / HZ, knots[knots.length - 1][0]);
      while (seg < knots.length - 2 && t > knots[seg + 1][0]) seg++;
      const [a, b] = [knots[seg], knots[seg + 1]];
      const h = b[0] - a[0];
      const s = (t - a[0]) / h;
      const at = (j: 0 | 1) => (1 + 2 * s) * (1 - s) ** 2 * a[j + 1] + s * (1 - s) ** 2 * h * slope[seg][j] + s * s * (3 - 2 * s) * b[j + 1] + s * s * (s - 1) * h * slope[seg + 1][j];
      const go = (j: 0 | 1) => ((6 * s * s - 6 * s) * (a[j + 1] - b[j + 1])) / h + (1 - 4 * s + 3 * s * s) * slope[seg][j] + (3 * s * s - 2 * s) * slope[seg + 1][j];
      const [du, dv] = [go(0), go(1)];
      const speed = Math.hypot(du, dv);
      const off = turnTo(yaw, Math.atan2(dv, du));
      if (f === 0 && speed > 700) yaw += off;
      // Slow and the wrong way round: he backs up instead of turning on the spot.
      else if (Math.abs(off) < 2 || speed > 900) yaw += clamp(off, -1, 1) * Math.min(1, speed / 700) * Math.min(1, TURN / HZ / Math.max(Math.abs(clamp(off, -1, 1)), 1e-6)) ;
      this.u.push(at(0));
      this.v.push(at(1));
      this.yaw.push(yaw);
      this.speed.push(speed);
    }
  }

  at(t: number): { p: Point; yaw: number; speed: number } {
    const f = clamp(t * HZ, 0, this.u.length - 1);
    const i = Math.min(this.u.length - 2, Math.floor(f));
    const k = f - i;
    return {
      p: [mix(this.u[i], this.u[i + 1], k), mix(this.v[i], this.v[i + 1], k)],
      yaw: this.yaw[i] + turnTo(this.yaw[i], this.yaw[i + 1]) * k,
      speed: mix(this.speed[i], this.speed[i + 1], k),
    };
  }
}

/** A line of the board: a man's run, a ball between two men, the shot. It lies on the floor, from where it starts to where it really ends. */
export interface Route {
  kind: "run" | "pass" | "shot";
  way: readonly Point[];
  /** Seconds: when it shows, when it is used, when it is done. */
  show: number;
  from: number;
  to: number;
  /** How far along the way (uu) whoever goes there is at `t` seconds. */
  gone: (t: number) => number;
}

/** Seconds a ball's line is there before the ball goes. */
const EARLY_S = 0.75;

const lengths = (way: readonly Point[]): number[] => {
  const at = [0];
  for (let i = 1; i < way.length; i++) at.push(at[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]));
  return at;
};

export interface CarNow {
  p: Point;
  yaw: number;
  /** How much of the boost shows (0 to 1). */
  boost: number;
  /** Seconds since he was demolished (undefined: he was not). */
  gone?: number;
}

export interface PlayNow {
  /** Ours (first, second, last), then theirs. */
  cars: CarNow[];
  ball: { p: Point; z: number };
}

/** One attack of the plan: `length` seconds of play, the ball over the line at `goalAt`. */
export class TacticPlay {
  readonly routes: Route[];
  readonly goalAt: number;
  readonly length: number;
  /** The defender taken out, and when. */
  readonly hit: { car: number; at: number; p: Point } | null;
  /** How many of the cars, from the first, are ours. */
  readonly ours: number;
  private readonly scene: Scene;
  private readonly tracks: Track[];

  /** `duel`: one against one, where only the style counts. */
  constructor(pick: StylePick, duel = false) {
    const scene = duel ? DUELS[pick.game] : SCENES[pick.game][pick.plays];
    this.ours = scene.cars.length / 2;
    this.scene = scene;
    this.goalAt = scene.ball[scene.ball.length - 1].until;
    this.length = this.goalAt + 0.9;
    this.tracks = scene.cars.map((knots, i) => new Track(knots, this.length, i < this.ours ? 0 : Math.PI));
    this.hit = scene.boom === undefined ? null : { car: Z, at: scene.boom, p: this.tracks[Z].at(scene.boom).p };
    this.routes = scene.runs.map(([car, from, to]) => {
      const n = Math.ceil((to - from) * 30);
      const way = Array.from({ length: n + 1 }, (_, i) => this.tracks[car].at(mix(from, to, i / n)).p);
      const at = lengths(way);
      return { kind: "run" as const, way, show: from, from, to, gone: (t: number) => { const f = clamp01((t - from) / (to - from)) * n; const i = Math.min(n - 1, Math.floor(f)); return mix(at[i], at[i + 1], f - i); } };
    });
    scene.ball.forEach((leg, i) => {
      if ("by" in leg) return;
      const from = scene.ball[i - 1].until;
      const way = this.flight(i);
      const long = lengths(way)[1];
      this.routes.push({ kind: leg.goal === undefined ? "pass" : "shot", way, show: Math.max(0, from - EARLY_S, leg.goal === undefined ? 0 : (scene.boom ?? 0)), from, to: leg.until, gone: (t) => clamp01((t - from) / (leg.until - from)) * long });
    });
  }

  /** The ball at a man's nose. */
  private nose(car: number, t: number): Point {
    const { p, yaw } = this.tracks[car].at(t);
    return [p[0] + Math.cos(yaw) * NOSE, p[1] + Math.sin(yaw) * NOSE];
  }

  /** Where the ball of leg `i` flies from and to. */
  private flight(i: number): readonly [Point, Point] {
    const { ball } = this.scene;
    const [before, leg, after] = [ball[i - 1], ball[i], ball[i + 1]];
    const from = "by" in before ? this.nose(before.by, before.until) : ([0, 0] as const);
    if ("goal" in leg && leg.goal !== undefined) return [from, [GOAL, leg.goal]];
    return [from, after && "by" in after ? this.nose(after.by, leg.until) : from];
  }

  private ballAt(t: number): { p: Point; z: number } {
    const { ball } = this.scene;
    const last = ball.length - 1;
    let i = 0;
    while (i < last && t > ball[i].until) i++;
    const leg = ball[i];
    const from = i ? ball[i - 1].until : 0;
    if ("by" in leg) {
      const p = this.nose(leg.by, Math.min(t, leg.until));
      const before = ball[i - 1];
      if (!before || !("by" in before) || t - from >= SWAP_S) return { p, z: FLOOR_Z };
      const was = this.nose(before.by, from);
      const k = (t - from) / SWAP_S;
      return { p: [mix(was[0], p[0], k), mix(was[1], p[1], k)], z: FLOOR_Z };
    }
    const k = clamp01((t - from) / (leg.until - from));
    const [a, b] = this.flight(i);
    return { p: [mix(a[0], b[0], k), mix(a[1], b[1], k)], z: FLOOR_Z + leg.rise * 4 * k * (1 - k) };
  }

  /** Everybody at `t` seconds. */
  at(t: number): PlayNow {
    return {
      cars: this.tracks.map((track, i) => {
        const { p, yaw, speed } = track.at(t);
        const hit = this.hit?.car === i && t >= this.hit.at ? { gone: t - this.hit.at } : {};
        return { p, yaw, boost: i < this.ours ? clamp01((speed - 1900) / 500) : 0, ...hit };
      }),
      ball: this.ballAt(t),
    };
  }
}

// ---------------------------------------------------------------------------
// The picture's camera (field/field.webp was rendered with it)
// ---------------------------------------------------------------------------

/** The picture's size in its own units; everything drawn on it uses them. */
export const FIELD_W = 1056;
export const FIELD_H = 608;
const CAM = { x: 8947.0865, z: 13264.6012, sin: 0.8290375725550417, cos: 0.5591929034707468, focal: 1343.6706945634594, cx: 640 - 112, cy: 350 - 76 };
/** How much a floor's depth is squashed on the picture. */
export const SQUASH = CAM.sin;

/** A place in the arena on the picture: where, and how many picture units one uu takes there. */
export function project(u: number, v: number, z: number): { x: number; y: number; k: number } {
  const dx = CAM.x - v;
  const dz = z - CAM.z;
  const depth = dx * CAM.cos - dz * CAM.sin;
  const k = CAM.focal / depth;
  return { x: CAM.cx + u * k, y: CAM.cy - (dx * CAM.sin + dz * CAM.cos) * k, k };
}

/** The heading of a car's picture (seen straight on from the camera's height) that points where the car does on the field's. */
export function seenYaw(p: Point, yaw: number): number {
  const a = project(p[0], p[1], 0);
  const b = project(p[0] + Math.cos(yaw) * 200, p[1] + Math.sin(yaw) * 200, 0);
  return Math.atan2((b.y - a.y) / CAM.sin, b.x - a.x);
}

/** How far across the floor goes at `u` (its corners are cut). */
export function floorHalf(u: number): number {
  return Math.min(4096, 8064 - Math.abs(u)) - 230;
}
