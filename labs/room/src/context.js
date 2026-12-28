/* eslint-disable @typescript-eslint/no-unused-expressions -- short forms: `a && b()`, `x ? a() : b()` */
/** What a room needs before it is built: his colours and the pictures (the game on a screen, a crest, a rank). */

import { SRGBColorSpace, Texture } from "three";
import { canvas, neon } from "./skin.js";

const images = new Map();
function image(src) {
  if (!src) return Promise.resolve(null);
  let p = images.get(src);
  if (!p) {
    p = new Promise((ok) => {
      const i = new Image();
      i.crossOrigin = "anonymous";
      i.onload = () => ok(i);
      i.onerror = () => ok(null);
      i.src = src;
    });
    images.set(src, p);
  }
  return p;
}
/** On a square canvas, kept whole. */
function square(i) {
  if (!i) return null;
  const c = canvas(256);
  const [w, h] = [i.naturalWidth || 256, i.naturalHeight || 256];
  const k = 246 / Math.max(w, h);
  c.getContext("2d").drawImage(i, 128 - (w * k) / 2, 128 - (h * k) / 2, w * k, h * k);
  return c;
}

export async function context(s) {
  const [screen, crest, emblem] = await Promise.all([image(s.screen), image(s.crest), image(s.emblem)]);
  const cuts = new Map();
  return {
    accent: s.color,
    ink: s.ink,
    neon: neon(s.color),
    img: {
      screen,
      crest: square(crest),
      emblem: square(emblem),
      /** The game's picture, cut to a shape. */
      screenAt(aspect) {
        const key = aspect.toFixed(2);
        if (cuts.has(key)) return cuts.get(key);
        const t = new Texture(screen);
        t.colorSpace = SRGBColorSpace;
        t.anisotropy = 8;
        const own = screen.naturalWidth / screen.naturalHeight;
        if (own > aspect) t.repeat.set(aspect / own, 1), t.offset.set((1 - aspect / own) / 2, 0);
        else t.repeat.set(1, own / aspect), t.offset.set(0, (1 - own / aspect) / 2);
        t.needsUpdate = true;
        cuts.set(key, t);
        return t;
      },
    },
    drop() {
      for (const t of cuts.values()) t.dispose();
      cuts.clear();
    },
  };
}
