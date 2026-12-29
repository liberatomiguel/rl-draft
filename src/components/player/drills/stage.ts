/** The drills' canvas: three cameras (from the side, from above, from behind), the pictures, the sparks and the words. */

import { clamp, hypot } from "./physics";
import type { Tone } from "./game";
import { STAND, type Sprites } from "./sprites";

export const INK = {
  sky: "#060a18",
  floor: "#0f1c46",
  stripe: "#122152",
  line: "rgba(214,226,255,0.55)",
  faint: "rgba(158,182,255,0.16)",
  ink: "#f4f6fc",
  sub: "#aab6d6",
  orange: "#ff6a1a",
  blue: "#2a63ff",
  good: "#34d399",
  bad: "#f87171",
  gold: "#ffd166",
} as const;
const TONES: Record<Tone, string> = { good: INK.good, bad: INK.bad, ink: INK.ink, gold: INK.gold };

/** Hue apart, so the other side never wears his colour. */
function warm(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16);
  const [r, b] = [(n >> 16) & 255, n & 255];
  return r >= b;
}
export const rivalTone = (tone: string): string => (warm(tone) ? INK.blue : INK.orange);

interface Bit {
  k: "flame" | "spark" | "ring" | "dust";
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  t: number;
  life: number;
  size: number;
  color: string;
}
interface Say {
  text: string;
  x: number;
  y: number;
  z: number;
  t: number;
  color: string;
}
/** A point of the field on the screen, and pixels per unit there. */
type Spot = readonly [number, number, number];

export class Stage {
  w = 0;
  h = 0;
  /** Bottom of the field that the thumb controls cover, in pixels. */
  pad = 0;
  time = 0;
  private view: "side" | "top" | "rear" = "side";
  /** Units to pixels: set by one of the three cameras at the start of a drawing. */
  at: (x: number, y: number, z?: number) => Spot = () => [0, 0, 1];
  private bits: Bit[] = [];
  private says: Say[] = [];
  private jolt = 0;
  readonly rival: string;

  constructor(
    readonly g: CanvasRenderingContext2D,
    readonly art: Sprites,
    readonly tone: string,
    readonly font: string,
    readonly still: boolean,
  ) {
    this.rival = rivalTone(tone);
  }

  get tall(): boolean {
    return this.h > this.w * 1.05;
  }
  /** Where the ground lies from the side, as a share of the free height from its bottom. */
  get low(): number {
    return this.tall ? 0.28 : 0.17;
  }
  /** Height that is free of controls. */
  get free(): number {
    return this.h - this.pad;
  }

  begin(): void {
    const { g, w, h } = this;
    g.setTransform(1, 0, 0, 1, 0, 0);
    const k = g.canvas.width / w;
    g.scale(k, k);
    if (this.jolt > 0.3 && !this.still) g.translate(Math.sin(this.time * 91) * this.jolt, Math.cos(this.time * 77) * this.jolt);
    g.fillStyle = INK.sky;
    g.fillRect(-20, -20, w + 40, h + 40);
    g.lineCap = g.lineJoin = "round";
  }

  // ---- cameras ----------------------------------------------------------------

  /** From the side: `x` in the middle of `ax` of the width, the floor `base` pixels over the bottom. */
  side(cx: number, cy: number, zoom: number, ax: number): void {
    this.view = "side";
    const x0 = this.w * ax;
    const y0 = this.free;
    this.at = (x, y) => [x0 + (x - cx) * zoom, y0 - (y - cy) * zoom, zoom];
  }

  /** From above. On a wide screen the attack goes right, on a phone it goes up. */
  top(cx: number, cy: number, wide: number, long: number): void {
    this.view = "top";
    const { w, tall } = this;
    const h = this.free;
    const z = tall ? Math.min(w / wide, h / long) : Math.min(w / long, h / wide);
    this.at = tall ? (x, y) => [w / 2 + (x - cx) * z, h / 2 - (y - cy) * z, z] : (x, y) => [w / 2 + (y - cy) * z, h / 2 + (x - cx) * z, z];
    this.zoomTop = [cx, cy, z];
  }
  private zoomTop: readonly [number, number, number] = [0, 0, 1];
  /** The other way: a tap on the pitch seen from above. */
  fromTop(sx: number, sy: number): { x: number; y: number } {
    const [cx, cy, z] = this.zoomTop;
    const [dx, dy] = [(sx - this.w / 2) / z, (sy - this.free / 2) / z];
    return this.tall ? { x: cx + dx, y: cy - dy } : { x: cx + dy, y: cy + dx };
  }
  /** Nose up on the picture, turned by this to point along the field's `a` (0 is the attack, clockwise). */
  heading(a: number): number {
    return this.tall ? a : a + Math.PI / 2;
  }

  /** From behind: the eye at (x, y, z) looking into the field, `f` pixels long, the horizon at `hy`. */
  behind(x0: number, y0: number, z0: number, f: number, hy: number): void {
    this.view = "rear";
    const mid = this.w / 2;
    this.at = (x, y, z = 0) => {
      const k = f / Math.max(60, z - z0);
      return [mid + (x - x0) * k, hy - (y - y0) * k, k];
    };
  }

  // ---- lines ------------------------------------------------------------------

  path(pts: readonly (readonly [number, number, number?])[], stroke: string | null, width = 2, fill?: string, dash?: number[]): void {
    const { g } = this;
    g.beginPath();
    pts.forEach(([x, y, z], i) => {
      const [sx, sy] = this.at(x, y, z);
      if (i) g.lineTo(sx, sy);
      else g.moveTo(sx, sy);
    });
    if (fill) {
      g.closePath();
      g.fillStyle = fill;
      g.fill();
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = width;
      if (dash) g.setLineDash(dash);
      g.stroke();
      if (dash) g.setLineDash([]);
    }
  }
  /** A circle on a field seen from the side or from above. */
  ring(x: number, y: number, r: number, stroke: string | null, width = 2, fill?: string, dash?: number[], z = 0): void {
    const { g } = this;
    const [sx, sy, k] = this.at(x, y, z);
    g.beginPath();
    g.arc(sx, sy, Math.max(0.5, r * k), 0, 7);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = width;
      if (dash) g.setLineDash(dash);
      g.stroke();
      if (dash) g.setLineDash([]);
    }
  }
  text(t: string, sx: number, sy: number, size: number, color: string, align: CanvasTextAlign = "center"): void {
    const { g } = this;
    g.font = `600 ${size}px ${this.font}`;
    g.textAlign = align;
    g.textBaseline = "middle";
    g.lineWidth = size / 5;
    g.strokeStyle = "rgba(4,7,20,0.7)";
    g.strokeText(t, sx, sy);
    g.fillStyle = color;
    g.fillText(t, sx, sy);
  }

  // ---- the car and the ball ----------------------------------------------------

  /** A picture centred on a screen point. */
  private put(img: HTMLCanvasElement, sx: number, sy: number, w: number, turn = 0, flip = false, alpha = 1): void {
    const { g } = this;
    const h = (w * img.height) / img.width;
    g.save();
    g.translate(sx, sy);
    if (flip) g.scale(-1, 1);
    if (turn) g.rotate(flip ? -turn : turn);
    g.globalAlpha = alpha;
    g.imageSmoothingQuality = "high";
    g.drawImage(img, -w / 2, -h / 2, w, h);
    g.restore();
  }
  shadow(x: number, y: number, z: number, r: number, k = 0.45): void {
    const [sx, sy, s] = this.at(x, y, z);
    const { g } = this;
    g.globalAlpha = k;
    g.drawImage(this.art.spot("#02040c"), sx - r * s * 1.35, sy - r * s * 0.32, r * s * 2.7, r * s * 0.64);
    g.globalAlpha = 1;
  }

  /** From the side, `a` nose up; `len`: how long to draw it. */
  carSide(x: number, y: number, a: number, tone: string, flip = false, len = 124, z = 0): void {
    const [sx, sy, k] = this.at(x, y, z);
    // The picture's middle is a little over the box's (the wing).
    this.put(this.art.car("side", tone), sx, sy, len * 1.17 * k, flip ? a : -a, flip);
  }
  carTop(x: number, y: number, a: number, tone: string, len: number): void {
    const [sx, sy, k] = this.at(x, y);
    const { g } = this;
    const w = len * 1.16 * 0.8 * k;
    g.globalAlpha = 0.4;
    g.drawImage(this.art.spot("#02040c"), sx - w * 0.72, sy - w * 0.66, w * 1.6, w * 1.6);
    g.globalAlpha = 1;
    this.put(this.art.car("top", tone), sx, sy, w, this.heading(a));
  }
  /** From behind, turned `yaw` degrees to the right, rolled by `roll`. */
  carBack(x: number, y: number, z: number, tone: string, size: number, yaw = 0, roll = 0): void {
    const [sx, sy, k] = this.at(x, y, z);
    this.put(this.art.car(`back${clamp(Math.round(yaw / 20), -3, 3) * 20}`, tone), sx, sy, size * k, roll);
  }

  /** From the side: the picture turns with the ball. */
  ball(x: number, y: number, a: number, r = 93, z = 0): void {
    const [sx, sy, k] = this.at(x, y, z);
    this.put(this.art.ball(null), sx, sy, r * 2 * k, a);
    this.put(this.art.light(), sx, sy, r * 2 * k);
  }
  /** Rolling away from the eye: `roll` in radians, `turn` the way it goes on the screen. */
  ballRoll(x: number, y: number, z: number, roll: number, turn: number, r = 93): void {
    const [sx, sy, k] = this.at(x, y, z);
    this.put(this.art.ball((roll / Math.PI) * 12), sx, sy, r * 2 * k, turn);
    this.put(this.art.light(), sx, sy, r * 2 * k);
  }
  /** Where the ball has been: one shape that thins out behind it. */
  trail(pts: readonly { x: number; y: number; z?: number }[], color: string, width: number): void {
    if (pts.length < 3) return;
    const { g } = this;
    const on = pts.map((p) => this.at(p.x, p.y, p.z));
    const edge = (side: 1 | -1) =>
      on.map(([x, y, k], i) => {
        const [ax, ay] = on[Math.max(0, i - 1)];
        const [bx, by] = on[Math.min(on.length - 1, i + 1)];
        const d = hypot(bx - ax, by - ay) || 1;
        const r = (width * k * i) / on.length / 2;
        return [x - ((by - ay) / d) * r * side, y + ((bx - ax) / d) * r * side] as const;
      });
    const [hx, hy] = on[on.length - 1];
    const fade = g.createLinearGradient(on[0][0], on[0][1], hx, hy);
    fade.addColorStop(0, "transparent");
    fade.addColorStop(1, color);
    g.globalAlpha = 0.5;
    g.fillStyle = fade;
    g.beginPath();
    [...edge(1), ...edge(-1).reverse()].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.fill();
    g.globalAlpha = 1;
  }

  // ---- what is said and what flies ------------------------------------------------

  say(text: string, x: number, y: number, tone: Tone = "ink", z = 0): void {
    this.says.push({ text, x, y, z, t: 0, color: TONES[tone] });
  }
  shake(v: number): void {
    this.jolt = Math.max(this.jolt, v);
  }
  private add(b: Omit<Bit, "t">): void {
    if (this.bits.length < 260) this.bits.push({ t: 0, ...b });
  }
  /** From behind, the exhaust points at the eye and shows small. */
  flame(x: number, y: number, vx: number, vy: number, z = 0): void {
    const j = (Math.sin(this.time * 311 + x) + Math.cos(this.time * 197 + y)) * 0.5;
    this.add({ k: "flame", x, y, z, vx: vx + j * 60, vy: vy - j * 60, life: this.view === "rear" ? 0.12 : 0.26, size: this.view === "rear" ? 17 : 40, color: this.tone });
  }
  burst(kind: "hit" | "goal" | "dust" | "ring", x: number, y: number, z = 0): void {
    if (kind === "ring" || kind === "hit") this.add({ k: "ring", x, y, z, vx: 0, vy: 0, life: 0.34, size: kind === "ring" ? 150 : 120, color: kind === "ring" ? INK.good : INK.ink });
    if (kind === "ring") return;
    const n = kind === "goal" ? (this.still ? 14 : 46) : kind === "dust" ? 7 : 9;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + i * 1.7;
      const v = (kind === "goal" ? 500 : kind === "dust" ? 160 : 380) * (0.4 + ((i * 37) % 10) / 14);
      this.add({ k: kind === "dust" ? "dust" : "spark", x, y, z, vx: Math.cos(a) * v, vy: Math.abs(Math.sin(a)) * v * (kind === "goal" ? 1.4 : 0.8), life: kind === "goal" ? 0.95 : 0.4, size: kind === "dust" ? 46 : 13, color: kind === "dust" ? "#9fb2e8" : i % 3 ? this.tone : INK.ink });
    }
  }

  /** Moves the sparks and draws them over everything, then the words. */
  end(dt: number): void {
    const { g } = this;
    this.time += dt;
    this.jolt *= Math.exp(-dt * 9);
    for (const b of this.bits) {
      b.t += dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.k === "spark") b.vy -= 700 * dt;
      const f = b.t / b.life;
      if (f >= 1) continue;
      const [sx, sy, k] = this.at(b.x, b.y, b.z);
      if (b.k === "ring") {
        g.globalAlpha = (1 - f) * 0.8;
        g.strokeStyle = b.color;
        g.lineWidth = 3 * (1 - f) + 0.5;
        g.beginPath();
        g.arc(sx, sy, b.size * k * (0.5 + f), 0, 7);
        g.stroke();
      } else {
        const r = Math.max(1, b.size * k * (b.k === "flame" ? 1.1 - f * 0.8 : b.k === "dust" ? 0.6 + f : 1 - f * 0.6));
        g.globalCompositeOperation = b.k === "dust" ? "source-over" : "lighter";
        g.globalAlpha = b.k === "dust" ? (1 - f) * 0.16 : 1 - f;
        g.drawImage(this.art.spot(b.k === "flame" && f < 0.25 ? "#fff3dc" : b.color), sx - r, sy - r, r * 2, r * 2);
        g.globalCompositeOperation = "source-over";
      }
    }
    g.globalAlpha = 1;
    this.bits = this.bits.filter((b) => b.t < b.life);
    for (const s of this.says) {
      s.t += dt;
      const [sx, at] = this.at(s.x, s.y, s.z);
      const sy = this.view === "top" ? at - 44 : at;
      const f = clamp(s.t / 0.9, 0, 1);
      g.globalAlpha = f < 0.7 ? 1 : (1 - f) / 0.3;
      this.text(s.text, clamp(sx, 70, this.w - 70), clamp(sy - f * 34, 84, this.h - 40), this.w < 600 ? 19 : 24, s.color);
    }
    g.globalAlpha = 1;
    this.says = this.says.filter((s) => s.t < 0.9);
  }

  // ---- the places ------------------------------------------------------------------

  /** The stand and its board of light along the top of a wall: from `y` up to the roof, moved by `slide`. */
  private stand(y: number, k: number, slide: number, half: number): void {
    const { g, w } = this;
    const tile = this.art.stand();
    const [tw, th] = [STAND.w * k, STAND.h * k];
    const from = -(((slide % tw) + tw) % tw);
    for (let r = 0; y - r * th > -th; r++) for (let x = from - ((r * 263 * k) % tw); x < w; x += tw) g.drawImage(tile, x, y - (r + 1) * th, tw + 0.5, th + 0.5);
    // Darker the higher it goes.
    const night = g.createLinearGradient(0, 0, 0, y);
    night.addColorStop(0, INK.sky);
    night.addColorStop(0.25, "rgba(6,10,24,0.86)");
    night.addColorStop(1, "rgba(6,10,24,0.24)");
    g.fillStyle = night;
    g.fillRect(-20, -20, w + 40, y + 20);
    // The board: the site's name in each side's colour.
    const t = 26 * k;
    g.fillStyle = "#1a3fb8";
    g.fillRect(-20, y - t, half + 20, t);
    g.fillStyle = "#c04f12";
    g.fillRect(half, y - t, w - half + 20, t);
    g.font = `600 ${t * 0.6}px ${this.font}`;
    g.textAlign = "left";
    g.textBaseline = "middle";
    g.fillStyle = "rgba(255,255,255,0.62)";
    const every = 330 * k;
    for (let x = -((((slide * 1.5) % every) + every) % every); x < w; x += every) g.fillText("ROCKET DRAFT", x, y - t / 2 + 1);
  }

  /** The arena from the side: the stand and the glass behind, the pitch in depth, the car's line at y = 0. */
  sideArena(cx: number, zoom: number, x0: number, x1: number, mid: number): void {
    const { g, w, h } = this;
    const k = clamp(zoom * 1.55, 0.62, 1.35);
    const [, ground] = this.at(0, 0);
    const back = ground - 62 * k;
    const slide = (depth: number) => (x: number) => w * 0.5 + (this.at(x, 0)[0] - w * 0.5) * depth;
    const wall = slide(0.8);
    const top = back - 104 * k;
    this.stand(top, k, cx * zoom * 0.62, clamp(wall(mid), 0, w));
    // The glass, in panels.
    g.fillStyle = "#101c48";
    g.fillRect(-20, top, w + 40, back - top);
    g.fillStyle = "#14235a";
    for (let i = Math.floor((x0 - 1400) / 760); i * 760 < x1 + 1400; i++) {
      const [a, b] = [wall(i * 760), wall(i * 760 + 700)];
      if (b < 0 || a > w) continue;
      g.fillRect(a, top + 5 * k, b - a, back - top - 5 * k);
    }
    // The pitch: mown stripes that lean with the camera.
    const farX = slide(0.86);
    const nearX = slide(1 + (h - ground) / (400 * k));
    g.fillStyle = INK.floor;
    g.fillRect(-20, back, w + 40, h - back + 20);
    g.fillStyle = INK.stripe;
    for (let i = Math.floor((x0 - 2400) / 460); i * 460 < x1 + 2400; i++) {
      if (i % 2) continue;
      const [a, b] = [i * 460, (i + 1) * 460];
      if ((farX(b) < -40 && nearX(b) < -40) || (farX(a) > w + 40 && nearX(a) > w + 40)) continue;
      g.beginPath();
      g.moveTo(farX(a), back);
      g.lineTo(farX(b), back);
      g.lineTo(nearX(b), h + 20);
      g.lineTo(nearX(a), h + 20);
      g.fill();
    }
    g.strokeStyle = INK.line;
    g.lineWidth = 2.5 * k;
    g.beginPath();
    g.moveTo(-20, back + 12 * k);
    g.lineTo(w + 20, back + 12 * k);
    g.moveTo(farX(mid), back + 12 * k);
    g.lineTo(nearX(mid), h + 20);
    g.stroke();
    // Boost pads on the near side: they say how fast he goes.
    const lane = slide(1.1);
    for (let i = Math.floor((x0 - 1400) / 900); i * 900 < x1 + 1400; i++) {
      const x = lane(i * 900);
      if (x < -60 || x > w + 60) continue;
      g.fillStyle = "#0a1434";
      g.beginPath();
      g.ellipse(x, ground + 46 * k, 27 * k, 7.5 * k, 0, 0, 7);
      g.fill();
      g.fillStyle = "#ffb648";
      g.beginPath();
      g.ellipse(x, ground + 44 * k, 17 * k, 4.4 * k, 0, 0, 7);
      g.fill();
    }
  }

  /** A goal seen from the side, open to the left, at `x`: its far post is up and to the right of the near one. */
  sideGoal(x: number, tall: number, color: string, deep = 300): void {
    const { g } = this;
    const [sx, sy, z] = this.at(x, 0);
    const k = clamp(z * 1.55, 0.62, 1.35);
    const [H, D] = [tall * z, deep * z];
    const [a, b] = [30 * k, 44 * k];
    // The four feet: near and far, at the mouth and at the back.
    const y0 = sy + 20 * k;
    const near = [sx - a, y0] as const;
    const far = [sx + a, y0 - b] as const;
    const quad = (p: readonly (readonly [number, number])[], fill: string) => {
      g.beginPath();
      p.forEach(([qx, qy], i) => (i ? g.lineTo(qx, qy) : g.moveTo(qx, qy)));
      g.closePath();
      g.fillStyle = fill;
      g.fill();
    };
    quad([far, [far[0] + D, far[1]], [far[0] + D, far[1] - H], [far[0], far[1] - H]], "#0a1230");
    quad([near, far, [far[0] + D, far[1]], [near[0] + D, near[1]]], `${color}40`);
    g.strokeStyle = "rgba(214,226,255,0.26)";
    g.lineWidth = 1;
    g.beginPath();
    for (let i = 0; i <= 8; i++) {
      const [u, v] = [(D * i) / 8, (H * i) / 8];
      for (const [px, py] of [far, near]) {
        g.moveTo(px + u, py - H);
        g.lineTo(px + u, py);
        g.moveTo(px, py - v);
        g.lineTo(px + D, py - v);
      }
      g.moveTo(near[0] + u, near[1] - H);
      g.lineTo(far[0] + u, far[1] - H);
      g.moveTo(near[0] + D, near[1] - v);
      g.lineTo(far[0] + D, far[1] - v);
    }
    g.stroke();
    g.strokeStyle = color;
    g.lineWidth = Math.max(4, 11 * k);
    g.beginPath();
    g.moveTo(...far);
    g.lineTo(far[0], far[1] - H);
    g.lineTo(near[0], near[1] - H);
    g.lineTo(...near);
    g.stroke();
  }

  /** The pitch from above, 2 x `hw` wide and `from`..`to` long, its goals at the ends it has. */
  topPitch(hw: number, from: number, to: number, goal: number, ends: { own?: boolean; theirs?: boolean }, own: string, theirs: string): void {
    const cut = hw * 0.24;
    const edge: [number, number][] = [
      [-hw, from + (ends.own ? cut : 0)],
      [-hw, to - (ends.theirs ? cut : 0)],
      [-hw + (ends.theirs ? cut : 0), to],
      [hw - (ends.theirs ? cut : 0), to],
      [hw, to - (ends.theirs ? cut : 0)],
      [hw, from + (ends.own ? cut : 0)],
      [hw - (ends.own ? cut : 0), from],
      [-hw + (ends.own ? cut : 0), from],
      [-hw, from + (ends.own ? cut : 0)],
    ];
    const { g } = this;
    this.path(edge, null, 0, INK.floor);
    g.save();
    g.beginPath();
    edge.forEach(([x, y], i) => {
      const [sx, sy] = this.at(x, y);
      if (i) g.lineTo(sx, sy);
      else g.moveTo(sx, sy);
    });
    g.clip();
    const step = 500;
    for (let y = Math.floor(from / step) * step; y < to; y += step * 2) this.path([[-hw, y], [hw, y], [hw, y + step], [-hw, y + step]], null, 0, INK.stripe);
    if (from <= 0 && to >= 0) {
      this.path([[-hw, 0], [hw, 0]], INK.line, 2);
      this.ring(0, 0, hw * 0.24, INK.line, 2);
    }
    for (const [on, y, way] of [[ends.theirs, to, -1], [ends.own, from, 1]] as const) {
      if (!on) continue;
      const box = goal * 1.55;
      this.path([[-box, y], [-box, y + way * goal * 0.95], [box, y + way * goal * 0.95], [box, y]], INK.line, 2);
    }
    // The six big boosts, where they are.
    if (ends.own && ends.theirs) for (const [x, y] of [[0.875, 0], [0.75, 0.8], [0.75, -0.8]] as const) for (const side of [-1, 1]) this.ring(side * x * hw, y * to, hw * 0.032, "rgba(255,190,92,0.55)", 2, "rgba(255,190,92,0.28)");
    g.restore();
    this.path(edge, "rgba(142,168,255,0.5)", 3);
    for (const [on, y, way, color] of [[ends.theirs, to, 1, theirs], [ends.own, from, -1, own]] as const) {
      if (!on) continue;
      const deep = goal * 0.42;
      this.path([[-goal, y], [-goal, y + way * deep], [goal, y + way * deep], [goal, y]], color, 4, `${color}30`);
    }
  }

  /** The end of the pitch from behind the car: the wall, the stand, the goal at `z`, `hw` to each post. */
  goalEnd(z: number, hw: number, top: number, color: string, near: number, roof = 2.1): void {
    const { g, w, h } = this;
    const wide = hw * 3.4;
    const high = top * roof;
    const [, floorY] = this.at(0, 0, z);
    const [lx] = this.at(-wide, 0, z);
    const [rx, wallY] = this.at(wide, high, z);
    this.stand(wallY + 2, clamp(w / 1500, 0.5, 1.1), 400, color === INK.orange ? 0 : w);
    // The end wall and the sides that come at the eye.
    const [nlx, nly] = this.at(-wide, 0, near);
    const [nrx, nry] = this.at(wide, 0, near);
    const [, nty] = this.at(wide, high, near);
    g.fillStyle = "#101c44";
    g.fillRect(lx, wallY, rx - lx, floorY - wallY);
    g.fillStyle = "#0c1636";
    for (const [fx, nx, ny] of [[lx, nlx, nly], [rx, nrx, nry]] as const) {
      g.beginPath();
      g.moveTo(fx, wallY);
      g.lineTo(nx, nty);
      g.lineTo(nx, ny);
      g.lineTo(fx, floorY);
      g.fill();
    }
    g.strokeStyle = INK.faint;
    g.lineWidth = 1.5;
    g.beginPath();
    for (let i = -6; i <= 6; i++) {
      const [x] = this.at((wide * i) / 6, 0, z);
      g.moveTo(x, wallY);
      g.lineTo(x, floorY);
    }
    g.stroke();
    this.path([[-wide, high, near], [-wide, high, z]], color, 4);
    this.path([[wide, high, near], [wide, high, z]], color, 4);
    // The pitch.
    g.fillStyle = INK.floor;
    g.fillRect(0, floorY, w, h - floorY);
    const step = 420;
    for (let d = Math.floor(near / step) * step; d < z; d += step * 2) {
      const [a, b] = [Math.max(near, d), Math.min(z, d + step)];
      if (b > a) this.path([[-wide * 3, 0, a], [wide * 3, 0, a], [wide * 3, 0, b], [-wide * 3, 0, b]], null, 0, INK.stripe);
    }
    this.path([[-wide, 0, near], [-wide, 0, z], [wide, 0, z], [wide, 0, near]], INK.line, 2);
    this.path([[-hw * 1.6, 0, z], [-hw * 1.6, 0, z - hw * 1.2], [hw * 1.6, 0, z - hw * 1.2], [hw * 1.6, 0, z]], INK.line, 2);
    this.goalFrame(z, hw, top, color, 380);
  }
  /** Posts, bar and net, `deep` behind the line. */
  goalFrame(z: number, hw: number, top: number, color: string, deep: number): void {
    const { g } = this;
    const zb = z + deep;
    this.path([[-hw, 0, zb], [hw, 0, zb], [hw, top, zb], [-hw, top, zb]], null, 0, "rgba(6,10,26,0.72)");
    g.strokeStyle = "rgba(214,226,255,0.22)";
    g.lineWidth = 1;
    g.beginPath();
    const seg = (a: readonly [number, number, number], b: readonly [number, number, number]) => {
      const [ax, ay] = this.at(...a);
      const [bx, by] = this.at(...b);
      g.moveTo(ax, ay);
      g.lineTo(bx, by);
    };
    for (let i = 0; i <= 14; i++) {
      const x = -hw + (2 * hw * i) / 14;
      seg([x, 0, zb], [x, top, zb]);
      seg([x, top, z], [x, top, zb]);
    }
    for (let i = 0; i <= 6; i++) {
      const y = (top * i) / 6;
      seg([-hw, y, zb], [hw, y, zb]);
      seg([-hw, y, z], [-hw, y, zb]);
      seg([hw, y, z], [hw, y, zb]);
    }
    g.stroke();
    const [, , k] = this.at(0, 0, z);
    this.path([[-hw, 0, z], [-hw, top, z], [hw, top, z], [hw, 0, z]], color, Math.max(4, 26 * k));
  }
}

/** The last places of something that moves. */
export function track<T extends { x: number; y: number }>(list: T[], p: T, max = 22): void {
  const last = list[list.length - 1];
  if (!last || hypot(p.x - last.x, p.y - last.y) > 24) list.push(p);
  if (list.length > max) list.shift();
}
