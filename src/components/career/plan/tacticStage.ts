/**
 * R470 / R472: draws the tactics board's play (tacticPlay.ts) over the picture
 * of the field, and as little as it takes to follow it: the six cars, the ball
 * and what happens next. An arrow is a man's run, a dotted one a ball between
 * two men, a white arrow the shot. Each lies on the floor from
 * where it starts to where it really ends, stays there while the man or the
 * ball goes along it, pale behind them, and leaves when they arrive. One
 * canvas, drawn only while it is on screen; with motion off it is one still
 * picture with the whole play marked.
 */

import type { StylePick } from "@/engine/types";
import { BALL_UU, CAR_UU, FIELD_H, FIELD_W, project, seenYaw, SQUASH, TacticPlay, type CarNow, type PlayNow, type Point, type Route } from "./tacticPlay";

/** The cars' sheets: every heading, a turn split in HEADINGS, the car CAR_SHARE of its cell long. */
const HEADINGS = 48;
const COLS = 8;
const CELL = 128;
const CAR_SHARE = 0.75;
/** The ball's sheet: one roll towards the goal, the ball BALL_SHARE of its cell wide, never turning faster than the game's limit (rad/s). */
const ROLLS = 24;
const BALL_SHARE = 1 / 1.06;
const SPIN_MAX = 6;
/** Seconds: moving over to a new plan, fading out and in between two goes. */
const MOVE_S = 0.55;
const FADE_S = 0.3;
/** Seconds a line takes to show and to leave, and how pale the part already used is. */
const SHOW_S = 0.25;
const LEAVE_S = 0.3;
const USED = 0.28;
/** The arrows on the floor (uu): how wide at the head's end of the shaft, how long and wide the head; the dots of a pass and their step. */
const ARROW = { shaft: 74, tail: 0.25, head: 400, half: 165, dot: 42, step: 250 };
/** How far from where it starts a line begins (uu): clear of the car and its ball. */
const CLEAR = { run: 420, pass: 330, shot: 330 } as const;

export interface TacticArt {
  paint: HTMLImageElement;
  trim: HTMLImageElement;
  ball: HTMLImageElement;
}

type Rgb = readonly [number, number, number];
const css = ([r, g, b]: Rgb, a = 1) => `rgba(${r},${g},${b},${a})`;
const INK: Rgb = [244, 246, 252];
const FLAME: Rgb = [255, 170, 60];
/** The other side: light steel, unless the club's own colour is close to it. */
const RIVALS: readonly Rgb[] = [[206, 214, 234], [226, 84, 70]];

function rgbOf(color: string): Rgb {
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const x = c.getContext("2d")!;
  x.fillStyle = color || "#7ea6ff";
  x.fillRect(0, 0, 1, 1);
  const [r, g, b] = x.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
}

/** The sheet with its paint in one colour. */
function painted(art: TacticArt, color: Rgb): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = art.paint.naturalWidth;
  c.height = art.paint.naturalHeight;
  const x = c.getContext("2d")!;
  x.drawImage(art.paint, 0, 0);
  x.globalCompositeOperation = "multiply";
  x.fillStyle = css(color);
  x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = "destination-in";
  x.drawImage(art.paint, 0, 0);
  x.globalCompositeOperation = "source-over";
  x.drawImage(art.trim, 0, 0);
  return c;
}

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (t: number, a: number, b: number) => Math.max(a, Math.min(b, t));
const clamp01 = (t: number) => clamp(t, 0, 1);
const ease = (t: number) => t * t * (3 - 2 * t);

export class TacticStage {
  private readonly x: CanvasRenderingContext2D;
  private readonly ours: HTMLCanvasElement;
  private readonly theirs: HTMLCanvasElement;
  private readonly club: Rgb;
  private play: TacticPlay;
  /** How far the ball has turned (radians), and where it was. */
  private spin = 0;
  private ballWas: Point | null = null;
  private names: readonly string[] = [];
  private font = "sans-serif";
  private scale = 1;
  /** Seconds into the play; under 0 the cars are still on their way to its first places. */
  private t = 0;
  private from: PlayNow | null = null;
  private last = 0;
  private raf = 0;
  private seen = true;
  private still = false;
  /** The first go after a change of plan: the men are already on the field. */
  private fresh = true;

  constructor(private readonly canvas: HTMLCanvasElement, private readonly art: TacticArt, pick: StylePick, private readonly duel = false) {
    this.x = canvas.getContext("2d")!;
    const style = getComputedStyle(canvas);
    this.font = style.fontFamily;
    this.club = rgbOf(style.getPropertyValue("--club-accent").trim());
    const far = (c: Rgb) => Math.hypot(c[0] - this.club[0], c[1] - this.club[1], c[2] - this.club[2]);
    this.ours = painted(art, this.club);
    this.theirs = painted(art, far(RIVALS[0]) > 150 ? RIVALS[0] : RIVALS[1]);
    this.play = new TacticPlay(pick, duel);
  }

  /** A new plan: everybody drives over to their new places, then plays it. */
  setPlay(pick: StylePick): void {
    this.from = this.now();
    this.play = new TacticPlay(pick, this.duel);
    this.t = -MOVE_S;
    this.fresh = true;
    this.kick();
  }

  setNames(names: readonly string[]): void {
    this.names = names;
    this.kick();
  }

  setStill(still: boolean): void {
    this.still = still;
    this.kick();
  }

  setSeen(seen: boolean): void {
    this.seen = seen;
    this.kick();
  }

  /** The canvas's size in CSS pixels. */
  resize(width: number): void {
    if (width <= 0) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.scale = width / FIELD_W;
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round((width * FIELD_H * dpr) / FIELD_W);
    this.kick();
  }

  destroy(): void {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.seen = false;
  }

  private kick(): void {
    if (this.still) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
      this.t = 0;
      this.from = null;
      this.draw();
      return;
    }
    if (!this.seen || this.raf) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private readonly tick = (at: number): void => {
    this.raf = 0;
    if (!this.seen || this.still) return;
    // A tab that was away does not jump ahead.
    const dt = Math.min(0.05, Math.max(0, (at - this.last) / 1000));
    this.t += dt;
    this.last = at;
    if (this.t >= 0) this.from = null;
    if (this.t > this.play.length + FADE_S) { this.t = 0; this.fresh = false; }
    const { p } = this.now().ball;
    if (this.ballWas) {
      const way = Math.hypot(p[0] - this.ballWas[0], p[1] - this.ballWas[1]) / (BALL_UU / 2);
      this.spin += Math.sign(p[0] - this.ballWas[0] || 1) * Math.min(way, SPIN_MAX * dt);
    }
    this.ballWas = p;
    this.draw();
    this.raf = requestAnimationFrame(this.tick);
  };

  private now(): PlayNow {
    const now = this.play.at(Math.max(0, this.t));
    if (this.t >= 0 || !this.from) return now;
    const k = ease(clamp01(1 + this.t / MOVE_S));
    const was = this.from;
    const go = (a: Point, b: Point): Point => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
    return {
      cars: now.cars.map((c, i) => {
        const w = was.cars[i];
        const turn = Math.atan2(Math.sin(c.yaw - w.yaw), Math.cos(c.yaw - w.yaw));
        return { p: go(w.p, c.p), yaw: w.yaw + turn * k, boost: 0 };
      }),
      ball: { p: go(was.ball.p, now.ball.p), z: mix(was.ball.z, now.ball.z, k) },
    };
  }

  private draw(): void {
    const { x, canvas, play, t } = this;
    const now = this.now();
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, canvas.width, canvas.height);
    const px = canvas.width / FIELD_W;
    x.setTransform(px, 0, 0, px, 0, 0);
    x.imageSmoothingQuality = "high";

    // Between two goes only the men and the ball fade: the field and the plan stay.
    const fade = this.still || t < 0 ? 1 : Math.min(this.fresh ? 1 : clamp01(t / FADE_S), clamp01((play.length + FADE_S - t) / FADE_S));
    for (const r of play.routes) {
      if (this.still) { this.arrow(r, 0); continue; }
      if (t < r.show || t > r.to + LEAVE_S) continue;
      x.globalAlpha = fade * clamp01((t - r.show) / SHOW_S + (r.show === 0 ? 1 : 0)) * clamp01((r.to + LEAVE_S - t) / LEAVE_S);
      this.arrow(r, r.gone(t));
    }
    x.globalAlpha = fade;
    if (play.hit && !this.still && t >= play.hit.at) this.boom(play.hit.p, t - play.hit.at);
    if (!this.still) this.goal(t - play.goalAt);

    const ballIn = !this.still && t > play.goalAt + 0.12;
    const men = now.cars.map((c, i) => ({ c, i })).sort((a, b) => a.c.p[1] - b.c.p[1]);
    for (const { c } of men) if (c.gone === undefined) this.carShadow(c);
    if (!ballIn) this.ballShadow(now.ball);
    for (const { c, i } of men) if (c.gone === undefined) this.car(c, i < this.play.ours ? this.ours : this.theirs);
    if (!ballIn) this.ball(now.ball);
    x.globalAlpha = fade;
    for (const { c, i } of men) if (i < this.play.ours && this.names[i]) this.tag(c.p, this.names[i]);
    x.globalAlpha = 1;
  }

  /** A line, whoever goes along it `gone` uu from its start: a shaft that widens to its head, or the dots of a pass. */
  private arrow(route: Route, gone: number): void {
    const { x } = this;
    const { way } = route;
    const at = [0];
    for (let i = 1; i < way.length; i++) at.push(at[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]));
    const total = at[at.length - 1];
    // On a small board everything on the floor is drawn a little larger.
    const big = Math.max(1, 0.5 / this.scale);
    const head = ARROW.head * Math.min(big, 1.5);
    const half = ARROW.half * Math.min(big, 1.5);
    const start = CLEAR[route.kind];
    // A pass ends just short of the man it is for.
    const end = total - (route.kind === "pass" ? 200 : 0);
    const neck = end - head;
    if (neck <= start) return;
    const spot = (d: number): { p: Point; n: Point } => {
      let i = 1;
      while (i < at.length - 1 && at[i] < d) i++;
      const [a, b] = [way[i - 1], way[i]];
      const len = at[i] - at[i - 1] || 1;
      const k = (d - at[i - 1]) / len;
      return { p: [mix(a[0], b[0], k), mix(a[1], b[1], k)], n: [-(b[1] - a[1]) / len, (b[0] - a[0]) / len] };
    };
    const keep = x.globalAlpha;
    x.fillStyle = css(route.kind === "run" ? this.club : INK);
    const tip = spot(end).p;
    const base = spot(neck);
    // The head points along its own last stretch, so a bend never twists it.
    const dir = Math.hypot(tip[0] - base.p[0], tip[1] - base.p[1]) || 1;
    const n: Point = [-(tip[1] - base.p[1]) / dir, (tip[0] - base.p[0]) / dir];
    const off = (p: Point, m: Point, w: number): Point => [p[0] + m[0] * w, p[1] + m[1] * w];
    const wing = off(base.p, [(tip[0] - base.p[0]) / dir, (tip[1] - base.p[1]) / dir], -head * 0.12);
    if (route.kind === "pass") {
      for (let d = neck - ARROW.step * 0.55; d >= start; d -= ARROW.step) {
        const { p } = spot(d);
        const c = project(p[0], p[1], 0);
        const r = ARROW.dot * big * c.k;
        x.globalAlpha = keep * (d < gone ? USED : 0.95);
        x.beginPath();
        x.ellipse(c.x, c.y, r, r * SQUASH, 0, 0, Math.PI * 2);
        x.fill();
      }
      x.globalAlpha = keep * 0.95;
      this.floor([off(wing, n, half), tip, off(wing, n, -half), base.p]);
    } else {
      const width = (d: number) => (ARROW.shaft * big * mix(ARROW.tail, 1, (d - start) / (neck - start))) / 2;
      /** The shaft between two places, as its two sides. */
      const shaft = (a: number, b: number): [Point[], Point[]] => {
        const left: Point[] = [];
        const right: Point[] = [];
        const steps = Math.max(1, Math.ceil((b - a) / 90));
        for (let i = 0; i <= steps; i++) {
          const d = mix(a, b, i / steps);
          const s = spot(d);
          left.push(off(s.p, s.n, width(d)));
          right.push(off(s.p, s.n, -width(d)));
        }
        return [left, right.reverse()];
      };
      const now = clamp(gone, start, neck);
      if (now > start + 1) {
        x.globalAlpha = keep * USED;
        this.floor(shaft(start, now).flat());
      }
      x.globalAlpha = keep * 0.95;
      const [left, right] = shaft(now, neck);
      this.floor([...left, off(wing, n, half), tip, off(wing, n, -half), ...right]);
    }
    x.globalAlpha = keep;
  }

  /** A shape on the floor, in the fill that is set. */
  private floor(points: readonly Point[]): void {
    const { x } = this;
    x.beginPath();
    points.forEach(([u, v], i) => { const p = project(u, v, 0); if (i) x.lineTo(p.x, p.y); else x.moveTo(p.x, p.y); });
    x.closePath();
    x.fill();
  }

  /** Under a car: its own shape on the floor, soft at the edge. */
  private carShadow(c: CarNow): void {
    const { x } = this;
    const at = project(c.p[0], c.p[1] + 40, 0);
    const turn = seenYaw(c.p, c.yaw);
    x.save();
    x.translate(at.x, at.y);
    x.scale(1, SQUASH);
    x.rotate(turn);
    for (const [grow, a] of [[1.16, 0.16], [1.06, 0.2], [0.96, 0.28]]) {
      const l = CAR_UU * grow * at.k;
      const w = l * 0.68;
      x.fillStyle = `rgba(3,7,20,${a})`;
      x.beginPath();
      x.roundRect(-l / 2, -w / 2, l, w, w * 0.35);
      x.fill();
    }
    x.restore();
  }

  /** Under the ball: smaller and paler the higher it is. */
  private ballShadow({ p, z }: PlayNow["ball"]): void {
    const { x } = this;
    const c = project(p[0], p[1], 0);
    const high = clamp01((z - BALL_UU / 2) / 1400);
    const r = (BALL_UU / 2) * c.k;
    x.fillStyle = `rgba(3,7,20,${mix(0.5, 0.25, high)})`;
    x.beginPath();
    x.ellipse(c.x, c.y, r * mix(0.95, 0.6, high), r * mix(0.95, 0.6, high) * SQUASH, 0, 0, Math.PI * 2);
    x.fill();
  }

  private car(c: CarNow, sheet: HTMLCanvasElement): void {
    const { x } = this;
    if (c.boost > 0) this.flame(c);
    const at = project(c.p[0], c.p[1], 60);
    const turn = (seenYaw(c.p, c.yaw) / (Math.PI * 2)) * HEADINGS;
    const near = Math.round(turn);
    const i = ((near % HEADINGS) + HEADINGS) % HEADINGS;
    const size = (CAR_UU * at.k) / CAR_SHARE;
    // The sheet has a picture every 7.5 degrees: the rest of the turn is the picture's own.
    x.save();
    x.translate(at.x, at.y);
    x.rotate(((turn - near) / HEADINGS) * Math.PI * 2);
    x.drawImage(sheet, (i % COLS) * CELL, Math.floor(i / COLS) * CELL, CELL, CELL, -size / 2, -size / 2, size, size);
    x.restore();
  }

  /** The boost behind a car at speed. */
  private flame(c: CarNow): void {
    const { x } = this;
    const at = project(c.p[0], c.p[1], 60);
    const flick = 0.9 + 0.1 * Math.sin(this.t * 48);
    const l = CAR_UU * at.k;
    x.save();
    x.translate(at.x, at.y);
    x.scale(1, SQUASH);
    x.rotate(seenYaw(c.p, c.yaw));
    for (const [long, wide, color] of [[0.95, 0.17, css(FLAME, 0.55)], [0.62, 0.12, css(FLAME, 0.9)], [0.34, 0.07, "rgba(255,244,214,0.95)"]] as const) {
      const tail = -l * (0.4 + long * c.boost * flick);
      const w = l * wide;
      x.fillStyle = color;
      x.beginPath();
      x.moveTo(-l * 0.36, -w);
      x.quadraticCurveTo(-l * 0.62, -w, tail, 0);
      x.quadraticCurveTo(-l * 0.62, w, -l * 0.36, w);
      x.closePath();
      x.fill();
    }
    x.restore();
  }

  private ball({ p, z }: PlayNow["ball"]): void {
    const at = project(p[0], p[1], z);
    const size = (BALL_UU * at.k) / BALL_SHARE;
    const i = ((Math.round((this.spin / (Math.PI * 2)) * ROLLS) % ROLLS) + ROLLS) % ROLLS;
    this.x.drawImage(this.art.ball, (i % COLS) * CELL, Math.floor(i / COLS) * CELL, CELL, CELL, at.x - size / 2, at.y - size / 2, size, size);
  }

  /** The demolition: a flash, a ring and pieces flying off. */
  private boom(p: Point, since: number): void {
    const { x } = this;
    const c = project(p[0], p[1], 40);
    const k = since / 0.75;
    if (k >= 1) return;
    const out = 1 - (1 - k) ** 3;
    const keep = x.globalAlpha;
    x.globalAlpha = keep * (1 - k);
    x.fillStyle = "rgba(255,214,150,0.9)";
    x.beginPath();
    x.arc(c.x, c.y, (180 + 420 * out) * c.k * (1 - k * 0.6), 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = css(FLAME);
    x.lineWidth = 5 * (1 - k) + 1;
    x.beginPath();
    x.ellipse(c.x, c.y, (300 + 900 * out) * c.k, (300 + 900 * out) * 0.83 * c.k, 0, 0, Math.PI * 2);
    x.stroke();
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4;
      const d = (500 + (i % 4) * 260) * out;
      const q = project(p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d, 60 + (300 + (i % 3) * 260) * 4 * k * (1 - k));
      const s = (70 + (i % 3) * 30) * q.k;
      x.fillStyle = i % 3 === 0 ? css(INK) : css(FLAME);
      x.fillRect(q.x - s / 2, q.y - s / 2, s, s);
    }
    x.globalAlpha = keep;
  }

  /** The ball over the line: a ring out of the goal in the club's colour. */
  private goal(since: number): void {
    if (since < 0 || since > 1.1) return;
    const { x } = this;
    const keep = x.globalAlpha;
    const c = project(5120, 0, 250);
    const k = since / 0.85;
    if (k > 0 && k < 1) {
      const r = (350 + 850 * (1 - (1 - k) ** 2)) * c.k;
      x.globalAlpha = keep * (1 - k);
      x.strokeStyle = css(this.club);
      x.lineWidth = 7 * (1 - k) + 1.5;
      x.beginPath();
      x.ellipse(c.x, c.y, r * 0.75, r, 0, 0, Math.PI * 2);
      x.stroke();
    }
    x.globalAlpha = keep;
  }

  /** His name under the car, at the size of the page's small text whatever the board's. */
  private tag(p: Point, name: string): void {
    const { x } = this;
    const at = project(p[0], p[1] + CAR_UU * 0.46, 0);
    const u = 1 / this.scale;
    const text = name.length > 12 ? `${name.slice(0, 11)}…` : name;
    x.font = `600 ${13 * u}px ${this.font}`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    const w = x.measureText(text).width;
    const h = 16 * u;
    const cx = Math.max(w / 2 + 2, Math.min(FIELD_W - w / 2 - 2, at.x));
    const cy = Math.min(FIELD_H - h / 2, at.y + h / 2);
    x.lineJoin = "round";
    x.strokeStyle = "rgba(10,18,44,0.85)";
    x.lineWidth = 3.5 * u;
    x.strokeText(text, cx, cy);
    x.fillStyle = css(INK);
    x.fillText(text, cx, cy);
  }
}
