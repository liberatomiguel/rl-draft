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

  /** A piece of the stand, its seats empty: nobody watches a training. It repeats along its width. */
  stand(): HTMLCanvasElement {
    return this.keep("stand", () => {
      const [W, H] = [STAND.w, STAND.h];
      const [c, g] = canvas(W, H);
      g.fillStyle = "#0a1230";
      g.fillRect(0, 0, W, H);
      const row = 24;
      for (let r = 0; r * row < H; r++) {
        const y = r * row;
        // The step, its edge in the light, and the seats' backs over the row in front.
        g.fillStyle = "#0d1738";
        g.fillRect(0, y + 17, W, 7);
        g.fillStyle = "rgba(158,182,255,0.12)";
        g.fillRect(0, y + 17, W, 1);
        for (let i = 0; i * 15 < W; i++) {
          // Every eleventh place is an aisle.
          if ((i + 3) % 11 === 0) continue;
          const x = i * 15 + 2;
          g.fillStyle = "#1c2c66";
          g.beginPath();
          g.roundRect(x, y + 4, 11, 12, 3);
          g.fill();
          g.fillStyle = "#293f8c";
          g.fillRect(x + 1, y + 13, 9, 3);
        }
      }
      return c;
    });
  }
}
export const STAND = { w: 990, h: 240 } as const;
