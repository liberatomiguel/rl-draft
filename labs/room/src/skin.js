/* eslint-disable @typescript-eslint/no-unused-expressions -- short forms: `a && b()`, `x ? a() : b()` */
/** Surfaces: a small set of materials, each tinted piece by piece, with textures painted here. */

import {
  AdditiveBlending, CanvasTexture, Color, DoubleSide, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace,
} from "three";
import { dice } from "./geo.js";

const S = 512;
export function canvas(w, h = w) {
  const c = document.createElement("canvas");
  [c.width, c.height] = [w, h];
  return c;
}

/** Smooth noise that repeats over the tile. Read a quarter of a million times for a tile, so no lists in it. */
function noise(seed, cells) {
  const r = dice(seed);
  const g = Float32Array.from({ length: cells * cells }, () => r());
  return (u, v) => {
    const x = u * cells;
    const y = v * cells;
    const i = Math.floor(x);
    const j = Math.floor(y);
    const s = x - i;
    const t = y - j;
    const a = s * s * (3 - 2 * s);
    const b = t * t * (3 - 2 * t);
    const p = ((i % cells) + cells) % cells;
    const q = (((j % cells) + cells) % cells) * cells;
    const p1 = p + 1 === cells ? 0 : p + 1;
    const q1 = q + cells === cells * cells ? 0 : q + cells;
    return (g[q + p] * (1 - a) + g[q + p1] * a) * (1 - b) + (g[q1 + p] * (1 - a) + g[q1 + p1] * a) * b;
  };
}
/** A grey tile from a function of (u, v), in 0..1. */
function grey(fn, size = S, tint) {
  const c = canvas(size);
  const x = c.getContext("2d");
  const d = x.createImageData(size, size);
  for (let j = 0, q = 0; j < size; j++)
    for (let i = 0; i < size; i++, q += 4) {
      const v = fn(i / size, j / size);
      if (tint) {
        const [r, g, b] = tint(v, i / size, j / size);
        d.data[q] = r; d.data[q + 1] = g; d.data[q + 2] = b;
      } else d.data[q] = d.data[q + 1] = d.data[q + 2] = v * 255;
      d.data[q + 3] = 255;
    }
  x.putImageData(d, 0, 0);
  return c;
}

let maxAniso = 4;
export const setAniso = (n) => (maxAniso = n);
export function tex(c, { srgb = true, size = 1, flat = false } = {}) {
  const t = new CanvasTexture(c);
  if (srgb) t.colorSpace = SRGBColorSpace;
  t.anisotropy = maxAniso;
  if (!flat) {
    t.wrapS = t.wrapT = RepeatWrapping;
    t.repeat.set(1 / size, 1 / size);
  }
  return t;
}

const TILES = {
  /** Grain along u. */
  wood() {
    const [a, b, c] = [noise(3, 5), noise(4, 24), noise(5, 96)];
    return grey((u, v) => {
      const bend = a(u * 0.6, v) * 0.16;
      const line = Math.abs(Math.sin((v + bend) * Math.PI * 22));
      return 0.72 + 0.16 * line * (0.4 + 0.6 * b(u * 0.25, v)) + 0.12 * c(u * 0.1, v) + 0.06 * (b(u * 0.4, v) - 0.5);
    });
  },
  /** Floor boards, 8 to the tile, broken at uneven lengths. */
  boards() {
    const [a, c] = [noise(13, 5), noise(15, 110)];
    const r = dice(9);
    const rows = Array.from({ length: 8 }, () => ({ cuts: [r.in(0.02, 0.45), r.in(0.55, 0.97)], tone: [r.in(-1, 1), r.in(-1, 1)], off: r() }));
    return grey((u, v) => {
      const k = Math.floor(v * 8);
      const row = rows[k];
      const f = v * 8 - k;
      const mid = u > row.cuts[0] && u < row.cuts[1];
      const gap = Math.min(Math.abs(u - row.cuts[0]), Math.abs(u - row.cuts[1])) < 0.0022 || f < 0.022;
      const bend = a(u * 0.5 + row.off, v) * 0.13;
      const line = Math.abs(Math.sin((v + bend + row.off) * Math.PI * 30));
      return gap ? 0.34 : 0.74 + row.tone[mid ? 0 : 1] * 0.085 + 0.09 * line + 0.1 * (c(u * 0.12, v + row.off) - 0.5);
    }, 1024);
  },
  /** Herringbone blocks. */
  bones() {
    const c = canvas(1024);
    const x = c.getContext("2d");
    const r = dice(5);
    x.fillStyle = "#777";
    x.fillRect(0, 0, 1024, 1024);
    const [L, W] = [256, 64];
    const block = (px, py, up) => {
      const v = 175 + r() * 55;
      for (const ox of [-1024, 0, 1024]) for (const oy of [-1024, 0, 1024]) {
        const [w, h] = up ? [W, L] : [L, W];
        const [qx, qy] = [px + ox, py + oy];
        if (qx > 1024 || qy > 1024 || qx + w < 0 || qy + h < 0) continue;
        x.fillStyle = `rgb(${v},${v},${v})`;
        x.fillRect(qx + 1.5, qy + 1.5, w - 3, h - 3);
        x.strokeStyle = "rgba(70,70,70,.17)";
        const g = dice(px * 7 + py);
        for (let i = 0; i < 6; i++) {
          x.beginPath();
          const t = 6 + g() * (W - 12);
          if (up) x.moveTo(qx + t, qy + 4), x.lineTo(qx + t + g.in(-6, 6), qy + h - 4);
          else x.moveTo(qx + 4, qy + t), x.lineTo(qx + w - 4, qy + t + g.in(-6, 6));
          x.stroke();
        }
      }
    };
    for (let k = 0; k < 16; k++) for (let m = 0; m < 2; m++) {
      const [px, py] = [(k * W + m * L * 2) % 1024, (k * W) % 1024];
      block(px, py, false);
      block((px + L) % 1024, (py - L + W + 1024) % 1024, true);
    }
    return c;
  },
  cloth() {
    const n = noise(21, 40);
    return grey((u, v) => {
      const [a, b] = [Math.sin(u * Math.PI * 2 * 64), Math.sin(v * Math.PI * 2 * 64)];
      const over = (Math.floor(u * 64) + Math.floor(v * 64)) % 2;
      return 0.8 + 0.14 * (over ? Math.abs(a) : Math.abs(b)) + 0.1 * (n(u, v) - 0.5);
    });
  },
  pile() {
    const [a, b, c] = [noise(31, 180), noise(32, 60), noise(33, 7)];
    return grey((u, v) => 0.62 + 0.26 * a(u, v) + 0.13 * b(u, v) + 0.08 * c(u, v));
  },
  plaster() {
    const [a, b, c] = [noise(41, 4), noise(42, 40), noise(43, 150)];
    return grey((u, v) => 0.92 + 0.05 * (a(u, v) - 0.5) + 0.04 * (b(u, v) - 0.5) + 0.04 * (c(u, v) - 0.5));
  },
  concrete() {
    const [a, b, c] = [noise(51, 3), noise(52, 14), noise(53, 120)];
    return grey((u, v) => 0.8 + 0.17 * (a(u, v) - 0.5) + 0.12 * (b(u, v) - 0.5) + 0.08 * (c(u, v) - 0.5));
  },
  leather() {
    const [a, b] = [noise(61, 60), noise(62, 110)];
    return grey((u, v) => 0.93 + 0.07 * Math.min(1, 2.2 * Math.abs(a(u, v) - 0.5) + 0.7 * Math.abs(b(u, v) - 0.5)));
  },
  marble() {
    const [a, b, c] = [noise(71, 3), noise(72, 6), noise(73, 14)];
    return grey((u, v) => {
      const t = u * 1 + v * 2 + 1.1 * a(u, v) + 0.55 * b(u, v) + 0.2 * c(u, v);
      const vein = Math.pow(1 - Math.abs(Math.sin(t * Math.PI)), 9);
      return 0.97 - 0.33 * vein - 0.06 * b(u, v);
    });
  },
  grass() {
    const [a, b, c] = [noise(81, 170), noise(82, 50), noise(83, 6)];
    return grey((u, v) => 0.45 + 0.36 * a(u, v) + 0.18 * b(u, v) + 0.16 * c(u, v));
  },
  fur() {
    const [a, b] = [noise(91, 90), noise(92, 30)];
    return grey((u, v) => 0.8 + 0.16 * a(u, v * 0.4) + 0.08 * b(u, v));
  },
};

function brick() {
  const [w, h] = [1024, 1024];
  const [col, bump] = [canvas(w, h), canvas(w, h)];
  const [x, y] = [col.getContext("2d"), bump.getContext("2d")];
  x.fillStyle = "#b9a898";
  x.fillRect(0, 0, w, h);
  y.fillStyle = "#555";
  y.fillRect(0, 0, w, h);
  const r = dice(77);
  const [bw, bh] = [128, 64 * 0.75];
  for (let j = 0; j * bh < h + 1; j++)
    for (let i = -1; i < 9; i++) {
      const px = i * bw + (j % 2 ? bw / 2 : 0);
      const seed = dice(((i + 8) % 8) * 31 + j * 17 + (j % 2 && i === -1 ? 0 : 0));
      const hue = 10 + seed() * 10;
      x.fillStyle = `hsl(${hue} ${40 + seed() * 16}% ${36 + seed() * 13}%)`;
      x.beginPath();
      x.roundRect(px + 3, j * bh + 3, bw - 6, bh - 6, 4);
      x.fill();
      const v = 170 + seed() * 70;
      y.fillStyle = `rgb(${v},${v},${v})`;
      y.beginPath();
      y.roundRect(px + 3, j * bh + 3, bw - 6, bh - 6, 4);
      y.fill();
      for (let k = 0; k < 16; k++) {
        x.fillStyle = `rgba(${r() > 0.5 ? "255,220,190" : "40,10,5"},${0.04 + r() * 0.09})`;
        x.fillRect(px + 5 + r() * (bw - 16), j * bh + 5 + r() * (bh - 14), 2 + r() * 12, 1 + r() * 4);
      }
    }
  return [col, bump];
}

const held = new Map();
const once = (key, make) => {
  let v = held.get(key);
  if (!v) held.set(key, (v = make()));
  return v;
};
const tile = (name, size, srgb = true) => once(`t:${name},${size},${srgb}`, () => tex(once(`c:${name}`, TILES[name]), { srgb, size }));

const std = (o) => new MeshStandardMaterial({ vertexColors: true, ...o });
const phys = (o) => new MeshPhysicalMaterial({ vertexColors: true, ...o });
const MAKE = {
  matte: () => std({ roughness: 0.82 }),
  satin: () => std({ roughness: 0.48 }),
  gloss: () => phys({ roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.12 }),
  paint: () => phys({ roughness: 0.36, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 }),
  rubber: () => std({ roughness: 0.94 }),
  metal: () => std({ roughness: 0.34, metalness: 0.95 }),
  chrome: () => std({ roughness: 0.12, metalness: 1 }),
  gold: () => std({ roughness: 0.2, metalness: 1 }),
  wood: () => std({ roughness: 0.52, map: tile("wood", 0.8), bumpMap: tile("wood", 0.8, false), bumpScale: 0.6 }),
  boards: () => std({ roughness: 0.42, map: tile("boards", 1.36), bumpMap: tile("boards", 1.36, false), bumpScale: 1.2 }),
  bones: () => std({ roughness: 0.38, map: tile("bones", 1.7), bumpMap: tile("bones", 1.7, false), bumpScale: 0.8 }),
  cloth: () => std({ roughness: 0.95, map: tile("cloth", 0.32), bumpMap: tile("cloth", 0.32, false), bumpScale: 1.4 }),
  pile: () => std({ roughness: 1, map: tile("pile", 0.6), bumpMap: tile("pile", 0.6, false), bumpScale: 5 }),
  fur: () => std({ roughness: 1, map: tile("fur", 0.25), bumpMap: tile("fur", 0.25, false), bumpScale: 2 }),
  leather: () => phys({ roughness: 0.46, map: tile("leather", 0.35), bumpMap: tile("leather", 0.35, false), bumpScale: 0.7, clearcoat: 0.15, clearcoatRoughness: 0.5 }),
  plaster: () => std({ roughness: 0.93, map: tile("plaster", 1.6), bumpMap: tile("plaster", 1.6, false), bumpScale: 0.8 }),
  concrete: () => std({ roughness: 0.8, map: tile("concrete", 1.8), bumpMap: tile("concrete", 1.8, false), bumpScale: 0.8 }),
  marble: () => phys({ roughness: 0.2, map: tile("marble", 1.7), clearcoat: 0.3, clearcoatRoughness: 0.1 }),
  grass: () => std({ roughness: 1, map: tile("grass", 0.7), bumpMap: tile("grass", 0.7, false), bumpScale: 7 }),
  brick: () => {
    const [c, b] = once("c:brick", brick);
    return std({ roughness: 0.9, map: tex(c, { size: 1.8 }), bumpMap: tex(b, { size: 1.8, srgb: false }), bumpScale: 3 });
  },
  leaf: () => std({ roughness: 0.55, side: DoubleSide }),
  sheet: () => std({ roughness: 0.9, side: DoubleSide, map: tile("cloth", 0.32) }),
  glass: () => phys({ roughness: 0.05, metalness: 0, transparent: true, opacity: 0.16, depthWrite: false, clearcoat: 1 }),
  /** Smoked glass: the side of a case. */
  smoke: () => phys({ roughness: 0.08, transparent: true, opacity: 0.17, envMapIntensity: 0.6, depthWrite: false, clearcoat: 1 }),
  water: () => phys({ roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04, metalness: 0.1 }),
  /** Lit from inside: 1 is a white wall in the sun. */
  glow: () => new MeshBasicMaterial({ vertexColors: true, color: new Color(3.2, 3.2, 3.2) }),
  lamp: () => new MeshBasicMaterial({ vertexColors: true, color: new Color(1.7, 1.7, 1.7) }),
  dim: () => new MeshBasicMaterial({ vertexColors: true }),
};
export const GLOWS = new Set(["glow", "lamp", "dim"]);
/** Never throw a shadow. */
export const CLEAR = new Set(["glass", "smoke", "halo"]);

export const skin = (name) =>
  once(`m:${name}`, () => {
    const m = MAKE[name]();
    m.name = name;
    return m;
  });

/** A picture: on a screen (`lit`), on paper, or cut out along its alpha. */
export function picture(c, { lit = 0, cut = false, rough = 0.6, gloss = false, wrap = 0, add = false } = {}) {
  const map = c.isTexture ? c : tex(c, wrap ? { size: wrap } : { flat: true });
  const o = cut ? { alphaTest: 0.5, side: DoubleSide } : {};
  let m;
  if (add) m = new MeshBasicMaterial({ map, transparent: true, depthWrite: false, blending: AdditiveBlending, color: new Color(add, add, add), side: DoubleSide });
  else if (lit) m = new MeshBasicMaterial({ map, color: new Color(lit, lit, lit), ...o });
  else m = gloss ? new MeshPhysicalMaterial({ map, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.08, ...o }) : new MeshStandardMaterial({ map, roughness: rough, ...o });
  m.name = add ? "halo" : lit ? "screen" : "picture";
  m.userData.own = !c.isTexture;
  return m;
}

/** A soft round light on nothing, for `add` pictures. */
export const halo = () =>
  once("x:halo", () => {
    const c = canvas(128);
    const x = c.getContext("2d");
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, `rgba(255,255,255,${Math.pow(1 - i / 8, 2.4)})`);
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return tex(c, { flat: true });
  });

export function dropSkins() {
  for (const v of held.values()) v.dispose?.();
  held.clear();
}

// ---- colour --------------------------------------------------------------------

const C = new Color();
/** Lighter (+) or darker (-). */
export function shade(hex, by) {
  C.set(hex);
  const o = { h: 0, s: 0, l: 0 };
  C.getHSL(o, SRGBColorSpace);
  C.setHSL(o.h, o.s, Math.min(0.97, Math.max(0.02, o.l + by)), SRGBColorSpace);
  return `#${C.getHexString(SRGBColorSpace)}`;
}
export const mix = (a, b, t) => `#${new Color(a).lerpColors(new Color(a), new Color(b), t).getHexString(SRGBColorSpace)}`;
/** The colour as a light: never too dark to be seen. */
export function neon(hex) {
  C.set(hex);
  const o = { h: 0, s: 0, l: 0 };
  C.getHSL(o, SRGBColorSpace);
  C.setHSL(o.h, o.s < 0.12 ? o.s : Math.max(0.75, o.s), Math.min(0.72, Math.max(0.56, o.l)), SRGBColorSpace);
  return `#${C.getHexString(SRGBColorSpace)}`;
}
/** The light next to it on the wheel: a machine with two colours. */
export function turned(hex, by) {
  C.set(neon(hex));
  const o = { h: 0, s: 0, l: 0 };
  C.getHSL(o, SRGBColorSpace);
  C.setHSL((o.h + by) % 1, Math.max(0.8, o.s), 0.64, SRGBColorSpace);
  return `#${C.getHexString(SRGBColorSpace)}`;
}
/** A softer version of it for cloth and walls. */
export function soft(hex, l = 0.42, s = 0.55) {
  C.set(hex);
  const o = { h: 0, s: 0, l: 0 };
  C.getHSL(o, SRGBColorSpace);
  C.setHSL(o.h, Math.min(s, o.s), l, SRGBColorSpace);
  return `#${C.getHexString(SRGBColorSpace)}`;
}
