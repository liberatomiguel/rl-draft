/** The car and the ball of the drills: pictures of the garage's 3D models (`scripts/build-drill-sprites.mjs`), painted in a team's colour. */

import manifest from "../../../../public/drills/manifest.json";

const AT = manifest.at as Record<string, number[]>;
let atlas: Promise<HTMLImageElement> | null = null;

export function loadAtlas(): Promise<HTMLImageElement> {
  atlas ??= new Promise((ok, no) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => {
      atlas = null; // may be tried again
      no(new Error("drill sprites"));
    };
    img.src = `/drills/${manifest.file}`;
  });
  return atlas;
}

const canvas = (w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!];
};

export class Sprites {
  private readonly made = new Map<string, HTMLCanvasElement>();
  constructor(private readonly img: HTMLImageElement) {}

  private keep(key: string, make: () => HTMLCanvasElement): HTMLCanvasElement {
    let c = this.made.get(key);
    if (!c) this.made.set(key, (c = make()));
    return c;
  }

  /** A view of the car ("side", "top", "back20"...) with its paint in `tone`. */
  car(view: string, tone: string): HTMLCanvasElement {
    return this.keep(`${view}|${tone}`, () => {
      const [x, y, w, h] = AT[view];
      const [px, py] = AT[`${view}-paint`];
      const [paint, p] = canvas(w, h);
      p.drawImage(this.img, px, py, w, h, 0, 0, w, h);
      p.globalCompositeOperation = "multiply";
      p.fillStyle = tone;
      p.fillRect(0, 0, w, h);
      p.globalCompositeOperation = "destination-in";
      p.drawImage(this.img, px, py, w, h, 0, 0, w, h);
      const [c, g] = canvas(w, h);
      g.drawImage(this.img, x, y, w, h, 0, 0, w, h);
      g.drawImage(paint, 0, 0);
      return c;
    });
  }

  /** The ball turned `k` twelfths of half a turn forward, or from the side (null). */
  ball(k: number | null): HTMLCanvasElement {
    const id = k === null ? "ball" : `ball${((Math.round(k) % 12) + 12) % 12}`;
    return this.keep(id, () => {
      const [x, y, w, h] = AT[id];
      const [c, g] = canvas(w, h);
      g.drawImage(this.img, x, y, w, h, 0, 0, w, h);
      return c;
    });
  }

  /** The light on the ball: it stays where it is while the ball turns under it. */
  light(): HTMLCanvasElement {
    return this.keep("light", () => {
      const n = 160;
      const [c, g] = canvas(n, n);
      g.beginPath();
      g.arc(n / 2, n / 2, n / 2 - 2, 0, 7);
      g.clip();
      const dark = g.createRadialGradient(n * 0.4, n * 0.34, n * 0.12, n * 0.46, n * 0.42, n * 0.6);
      dark.addColorStop(0, "rgba(6,10,30,0)");
      dark.addColorStop(0.55, "rgba(6,10,30,0.18)");
      dark.addColorStop(1, "rgba(4,7,24,0.78)");
      g.fillStyle = dark;
      g.fillRect(0, 0, n, n);
      const shine = g.createRadialGradient(n * 0.36, n * 0.26, 0, n * 0.36, n * 0.26, n * 0.3);
      shine.addColorStop(0, "rgba(255,255,255,0.5)");
      shine.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = shine;
      g.fillRect(0, 0, n, n);
      return c;
    });
  }

  /** A soft round spot of one colour: flames, sparks, shadows. */
  spot(color: string): HTMLCanvasElement {
    return this.keep(`spot|${color}`, () => {
      const [c, g] = canvas(64, 64);
      const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      r.addColorStop(0, color);
      r.addColorStop(0.35, color);
      r.addColorStop(1, "transparent");
      g.globalAlpha = 0.999;
      g.fillStyle = r;
      g.fillRect(0, 0, 64, 64);
      return c;
    });
  }

  /** A piece of the stand, full of people, that repeats along its width. */
  crowd(): HTMLCanvasElement {
    return this.keep("crowd", () => {
      const [W, H] = [CROWD.w, CROWD.h];
      const [c, g] = canvas(W, H);
      g.fillStyle = "#0a1230";
      g.fillRect(0, 0, W, H);
      const shirts = ["#16224c", "#1c2b5e", "#243673", "#1a2449", "#2c3f80", "#141d40", "#22305f"];
      let n = 7;
      const next = () => (n = (n * 16807) % 2147483647) / 2147483647;
      for (let row = 0; row * 24 < H; row++) {
        const y = row * 24;
        g.fillStyle = "#070d24";
        g.fillRect(0, y + 20, W, 4);
        for (let x = 4 + (row % 2) * 5; x < W; x += 11) {
          if (next() < 0.14) continue;
          const [px, py, who] = [x + next() * 3, y + 7 + next() * 3, next()];
          g.fillStyle = who < 0.04 ? "#2f5fe0" : who < 0.08 ? "#d8611f" : shirts[Math.floor(next() * shirts.length)];
          g.beginPath();
          g.roundRect(px - 4, py + 3, 8, 12, 3);
          g.fill();
          g.beginPath();
          g.arc(px, py, 2.9, 0, 7);
          g.fill();
          if (who > 0.985) {
            g.fillStyle = "#dfe8ff";
            g.fillRect(px + 3, py + 2, 2, 3);
          }
        }
      }
      return c;
    });
  }
}
export const CROWD = { w: 990, h: 240 } as const;
