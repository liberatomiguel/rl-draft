/** Small things every room uses: plants, books, lamps, cushions, frames, cables. Each stands on y = 0 unless it hangs. */

import { SphereGeometry } from "three";
import { ball, box, cushion, cyl, dice, lathe, leaf, ring, rod, rrect, shape, sheet, slab, tube } from "./geo.js";
import { canvas, mix, neon, shade, picture } from "./skin.js";

export const TAU = Math.PI * 2;
export const WOODS = { pine: "#e2b277", oak: "#c08a52", honey: "#b8763a", walnut: "#7a4a2c", dark: "#4a2c1d", white: "#efece6", birch: "#ecd3a4" };

export function text(x, s, px, py, size, color, { font = "Arial, sans-serif", weight = 800, align = "center", max } = {}) {
  x.font = `${weight} ${size}px ${font}`;
  x.textAlign = align;
  x.textBaseline = "middle";
  x.fillStyle = color;
  x.fillText(s, px, py, max);
}

// ---- plants ---------------------------------------------------------------------

export function pot(b, r = 0.13, h = 0.22, color = "#e9e4da", surface = "satin") {
  b.add(lathe([[0, 0], [r * 0.74, 0], [r * 0.78, 0.01], [r, h - 0.012], [r, h], [r - 0.014, h], [r - 0.022, h - 0.03], [0, h - 0.03]], 30), surface, color);
  b.add(cyl(r - 0.02, 0.01), "matte", "#4a3426", [0, h - 0.036, 0]);
  return h - 0.03;
}
export function leafy(b, { h = 0.9, r = 0.13, seed = 1, color = "#3f8a4e", potc, n = 9, big = 0.34, cuts = 4 } = {}) {
  const d = dice(seed);
  const y = pot(b, r, r * 1.5, potc);
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + d.in(-0.3, 0.3);
    const t = i / (n - 1);
    const top = h * (0.42 + 0.58 * t);
    const out = (1 - t * 0.62) * h * 0.34;
    const p = [Math.cos(a) * out, y + top - r, Math.sin(a) * out];
    b.add(tube([[0, y, 0], [p[0] * 0.25, y + (p[1] - y) * 0.6, p[2] * 0.25], p], 0.0065, { seg: 5, steps: 8 }), "satin", shade(color, -0.04));
    b.add(leaf(big * d.in(0.85, 1.15), big * 0.78, 1.15, 0.22, cuts), "leaf", mix(color, "#8cc56a", d.in(0, 0.45)), p, [-0.25, Math.PI / 2 - a, 0]);
  }
}
export function blades(b, { h = 0.6, r = 0.1, n = 9, seed = 2, potc } = {}) {
  const d = dice(seed);
  const y = pot(b, r, r * 1.7, potc);
  for (let i = 0; i < n; i++) {
    const a = i * 2.4;
    const k = d.in(0.62, 1) * h;
    const w = d.in(0.045, 0.06);
    const lean = 0.1 + 0.22 * (i / n);
    const g = sheet((u, v) => {
      const half = w * 0.5 * (v < 0.7 ? 0.75 + 0.35 * v : (1 - v) * 3.32);
      return [(u - 0.5) * 2 * half, v * k, Math.abs(u - 0.5) * 0.03 + Math.sin(v * 2.2) * lean * 0.16];
    }, 4, 9);
    b.add(g, "leaf", mix("#3b7d4a", "#a9c667", d.in(0, 0.4)), [Math.cos(a) * r * 0.35, y, Math.sin(a) * r * 0.35], [lean * 0.4, -a + Math.PI / 2, 0]);
  }
}
export function trailing(b, { seed = 3, drop = 0.4, r = 0.07, potc = "#d8d2c4" } = {}) {
  const d = dice(seed);
  const y = pot(b, r, r * 1.5, potc);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU + d.in(-0.3, 0.3);
    const L = drop * d.in(0.5, 1);
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const pts = [[0, y, 0], [c * r, y + 0.05, s * r], [c * r * 1.7, y - L * 0.4, s * r * 1.7], [c * r * 1.8, y - L, s * r * 1.8]];
    b.add(tube(pts, 0.003, { seg: 4, steps: 10 }), "satin", "#4e7d3e");
    for (let k = 0; k < 7; k++) {
      const t = k / 6;
      const p = t < 0.3 ? [c * r * t * 3.4, y + 0.05, s * r * t * 3.4] : [c * r * 1.75, y + 0.03 - (t - 0.3) * 1.42 * L, s * r * 1.75];
      b.add(leaf(0.055, 0.05, 0.8, 0.2), "leaf", mix("#4f9a50", "#a7d077", d()), p, [0.5, d.in(0, TAU), 0]);
    }
  }
}
export function cactus(b, seed = 1) {
  const y = pot(b, 0.05, 0.075, "#c9683f", "matte");
  const k = [];
  for (let i = 0; i <= 10; i++) k.push([0.034 * Math.sin(Math.min(1, 0.35 + i / 13) * Math.PI * 0.94), (i / 10) * 0.11]);
  k.push([0, 0.114]);
  b.add(lathe(k, 14, 1.2), "matte", "#5b9a5a", [0, y, 0]);
  b.add(ball(0.014, 10), "matte", seed % 2 ? "#f08aa8" : "#ffd35c", [0, y + 0.115, 0]);
}
export function palm(b, { h = 3, seed = 4, lean = 0.35 } = {}) {
  const d = dice(seed);
  const pts = [[0, 0, 0], [lean * 0.15, h * 0.35, 0], [lean * 0.5, h * 0.7, 0.04], [lean, h, 0.05]];
  b.add(tube(pts, 0.085, { seg: 9, steps: 24 }), "wood", "#9a7650");
  for (let i = 0; i < 15; i++) {
    const t = i / 15;
    b.add(ring(0.088, 0.012, 14, 5), "matte", "#7c5b3b", [lean * t * t, h * t + 0.05, 0.04 * t], [0, 0, -lean * 0.5 * t]);
  }
  for (let i = 0; i < 15; i++) {
    const a = (i / 15) * TAU + d.in(-0.15, 0.15);
    const L = h * d.in(0.4, 0.52);
    const up = d.in(0.15, 0.75);
    const g = sheet((u, v) => {
      const s = (u - 0.5) * 2;
      const teeth = 0.55 + 0.45 * Math.abs(Math.sin(v * 30));
      const half = 0.17 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + v * 0.92)), 0.6) * teeth;
      const drop = v * v * L * 0.75;
      return [s * half, v * L * up - drop - Math.abs(s) * half * 0.6, v * L * 0.92];
    }, 4, 34);
    b.add(g, "leaf", mix("#2f8a4c", "#8fc35a", d.in(0, 0.5)), [lean, h, 0.05], a);
  }
  for (let i = 0; i < 4; i++) b.add(ball(0.07, 12), "matte", "#8a5a34", [lean + Math.cos(i * 1.6) * 0.1, h - 0.08, 0.05 + Math.sin(i * 1.6) * 0.1]);
}
export function tree(b, { h = 2.6, seed = 5, color = "#4f9a4a", trunk = "#7d5b40" } = {}) {
  const d = dice(seed);
  b.add(tube([[0, 0, 0], [0.04, h * 0.25, 0.02], [-0.02, h * 0.55, 0]], h * 0.035, { seg: 9 }), "wood", trunk);
  for (const s of [-1, 1]) b.add(tube([[0, h * 0.38, 0], [s * h * 0.09, h * 0.5, 0.05], [s * h * 0.17, h * 0.6, 0.02]], h * 0.018, { seg: 7 }), "wood", trunk);
  for (let i = 0; i < 26; i++) {
    const y = d.in(-0.75, 1);
    const a = i * 2.4;
    const q = Math.sqrt(1 - y * y) * d.in(0.5, 0.95);
    const r = h * d.in(0.1, 0.16);
    const g = new SphereGeometry(r, 12, 9);
    const p = g.getAttribute("position");
    for (let k = 0; k < p.count; k++) {
      const [x, z, w] = [p.getX(k), p.getZ(k), p.getY(k)];
      const n = 1 + 0.09 * Math.sin(x * 40 + i) * Math.sin(w * 37) * Math.sin(z * 43 + 1);
      p.setXYZ(k, x * n, w * n, z * n);
    }
    g.computeVertexNormals();
    b.add(g, "grass", mix(color, y > 0.2 ? "#a8d068" : "#2f6b3a", Math.abs(y) * 0.45), [Math.cos(a) * q * h * 0.24, h * 0.72 + y * h * 0.2, Math.sin(a) * q * h * 0.24]);
  }
}
export function bush(b, r = 0.3, seed = 1, color = "#4c9148") {
  const d = dice(seed);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4;
    b.add(ball(r * d.in(0.4, 0.58), 10), "grass", mix(color, "#a5cf6b", d.in(0, 0.35)), [Math.cos(a) * r * 0.55 * (i / 9 + 0.3), r * d.in(0.35, 0.75), Math.sin(a) * r * 0.55 * (i / 9 + 0.3)]);
  }
}

// ---- books, boxes, cloth ----------------------------------------------------------

const COVERS = ["#c84b3c", "#2f5fa8", "#e0a63a", "#3a7d5d", "#7c4a8a", "#e9e2d2", "#23324d", "#d97a48", "#5aa0b8", "#8a2f45"];
/** A row of books along x from 0, `w` long, on a shelf `h` high. */
export function books(b, w, seed = 1, { h = 0.24, d = 0.16, lean = true } = {}) {
  const r = dice(seed);
  let x = 0;
  while (x < w - 0.02) {
    const t = Math.min(w - x, r.in(0.016, 0.042));
    const k = h * r.in(0.68, 0.96);
    const tip = lean && x > w * 0.7 && w - x < 0.1;
    b.add(box(t, k, d * r.in(0.8, 1), 0.003, 1), "matte", r.of(COVERS), [x + t / 2, 0, 0], [0, 0, tip ? -0.13 : 0]);
    if (r() > 0.5) b.add(box(t * 1.02, 0.012, 0.004, 0.001, 1), "gold", "#d8b25c", [x + t / 2, k * 0.75, d * 0.46]);
    x += t + 0.0015;
  }
}
export function stack(b, n = 3, seed = 1, w = 0.2) {
  const r = dice(seed);
  let y = 0;
  for (let i = 0; i < n; i++) {
    const t = r.in(0.018, 0.035);
    const c = r.of(COVERS);
    b.in([0, y, 0], r.in(-0.25, 0.25), () => {
      b.add(box(w, t, w * 0.72, 0.003, 1), "matte", c);
      b.add(box(w * 0.97, t * 0.72, w * 0.7, 0.001, 1), "matte", "#f3ecdc", [0.006, t * 0.14, 0.006]);
    });
    y += t;
  }
  return y;
}
export function carton(b, w = 0.42, h = 0.32, d = 0.34, open = false, mark) {
  const c = "#c79a65";
  if (!open) {
    b.add(box(w, h, d, 0.006), "matte", c);
    b.add(box(w * 1.003, h * 1.004, 0.05, 0.001, 1), "satin", "#e3c89a", [0, 0, 0]);
  } else {
    for (const s of [-1, 1]) {
      b.add(box(0.008, h, d, 0.002, 1), "matte", c, [(s * w) / 2, 0, 0]);
      b.add(box(w, h, 0.008, 0.002, 1), "matte", c, [0, 0, (s * d) / 2]);
      b.add(box(w * 0.5, 0.007, d * 0.98, 0.002, 1), "matte", shade(c, 0.04), [s * (w / 2 + w * 0.2), h - 0.06, 0], [0, 0, s * -0.65]);
      b.add(box(w * 0.98, 0.007, d * 0.45, 0.002, 1), "matte", shade(c, 0.03), [0, h - 0.035, s * (d / 2 + d * 0.19)], [s * 0.5, 0, 0]);
    }
    b.add(box(w * 0.98, h * 0.75, d * 0.98, 0.002, 1), "matte", "#6e5233", [0, 0.01, 0]);
  }
  if (mark) {
    const k = canvas(128, 64);
    text(k.getContext("2d"), mark, 64, 34, 34, "#3a2a1c", { font: "Comic Sans MS, cursive" });
    b.pic(w * 0.6, w * 0.3, k, [0, h * 0.5, d / 2 + 0.006], 0, { cut: true });
  }
}
export function pillow(b, w = 0.42, color = "#ffffff", at, turn, surface = "cloth") {
  b.add(cushion(w, w * 0.26, w, 0.5), surface, color, at, turn);
}
/** A rug lying flat; `draw(x, w, h)` paints it. */
export function rug(b, w, d, draw, { round = false, fringe } = {}) {
  const px = 512;
  const c = canvas(px, Math.max(16, Math.round((px * d) / w)));
  const x = c.getContext("2d");
  draw(x, c.width, c.height);
  // The pile, over the drawing.
  const r = dice(7);
  for (let i = 0; i < 9000; i++) {
    x.fillStyle = r() > 0.5 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.06)";
    x.fillRect(r() * c.width, r() * c.height, 2, 2);
  }
  const s = round ? slab(shape(Array.from({ length: 64 }, (_, i) => [(Math.cos((i / 64) * TAU) * w) / 2, (Math.sin((i / 64) * TAU) * d) / 2])), 0.018, 0.007) : slab(shape(rrect(w, d, 0.03)), 0.018, 0.007);
  b.in([0, 0.009, 0], [-Math.PI / 2, 0, 0], () => {
    b.add(s, "pile", mix(avg(c), "#ffffff", 0.1));
    const face = sheet((u, v) => [(u - 0.5) * (w - 0.02), (v - 0.5) * (d - 0.02), 0.0095], 1, 1);
    const g = round ? disc(w / 2 - 0.01, d / 2 - 0.01) : face;
    b.add(g, rugSkin(c), "#ffffff", undefined, undefined, 1, { keep: true, quiet: true });
  });
  if (fringe) for (const s2 of [-1, 1]) for (let i = 0; i < Math.floor(d / 0.045); i++) b.add(rod(0.004, 0.05, 5), "cloth", fringe, [s2 * (w / 2 + 0.02), 0.007, -d / 2 + 0.03 + i * 0.045]);
}
function disc(a, b) {
  const g = sheet((u, v) => {
    const t = -u * TAU;
    return [Math.cos(t) * a * v, Math.sin(t) * b * v, 0.0095];
  }, 48, 4);
  // The drawing lies flat on it.
  const [p, t] = [g.getAttribute("position"), g.getAttribute("uv")];
  for (let i = 0; i < p.count; i++) t.setXY(i, 0.5 + p.getX(i) / a / 2, 0.5 + p.getY(i) / b / 2);
  return g;
}
const rugSkin = (c) => picture(c, { rough: 1 });
function avg(c) {
  const k = canvas(1);
  const x = k.getContext("2d");
  x.drawImage(c, 0, 0, 1, 1);
  const [r, g, b] = x.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** A curtain hanging from `y = 0` down, along x, gathered in folds. */
export function curtain(b, w, h, color, { folds = 7, depth = 0.05, surface = "sheet" } = {}) {
  b.add(
    sheet((u, v) => {
      const a = u * folds * TAU;
      const open = 0.7 + 0.3 * v;
      return [(u - 0.5) * w, -v * h, Math.sin(a + Math.sin(v * 3) * 0.25) * depth * open + Math.sin(a * 0.5) * depth * 0.25];
    }, folds * 10, 10),
    surface, color,
  );
}

// ---- light -------------------------------------------------------------------------

export function tableLamp(b, { h = 0.42, shade: s = "#f7e3bb", base = "#c96f4a", on = 1, color = "#ffc98a" } = {}) {
  b.add(lathe([[0, 0], [0.06, 0], [0.066, 0.008], [0.05, 0.02], [0.075, 0.07], [0.07, 0.13], [0.022, 0.18], [0.012, 0.2], [0.012, h * 0.62], [0, h * 0.62]], 26, 1), "gloss", base);
  b.add(lathe([[0.115, h * 0.55], [0.085, h], [0.082, h], [0.112, h * 0.55]], 30), "lamp", mix(s, "#ffb765", 0.25));
  if (on) {
    b.halo(0.75, color, 0.16 * on, [0, h * 0.8, -0.1]);
    b.light(color, 1.1 * on, 3, [0, h * 0.9, 0.08]);
  }
}
export function floorLamp(b, { h = 1.55, color = "#ffc98a", cloth = "#f6e2be", metal = "#2c2f36" } = {}) {
  b.add(cyl(0.14, 0.022, 0.13, 0.008), "metal", metal);
  b.add(cyl(0.011, h - 0.1), "metal", metal, [0, 0.02, 0]);
  b.add(lathe([[0.2, h - 0.12], [0.14, h + 0.14], [0.137, h + 0.14], [0.197, h - 0.12]], 34), "lamp", mix(cloth, "#ffb765", 0.22));
  b.light(color, 2.2, 4, [0, h - 0.05, 0.12]);
}
export function arcLamp(b, { w = 1.35, h = 1.95, color = "#ffcf94", metal = "#c8a257" } = {}) {
  b.add(box(0.34, 0.07, 0.34, 0.02), "marble", "#f1efec");
  b.add(tube([[0, 0.05, 0], [0, h * 0.62, 0], [w * 0.28, h * 0.98, 0], [w * 0.72, h * 0.96, 0], [w, h * 0.72, 0]], 0.012, { steps: 40 }), "gold", metal);
  b.in([w, h * 0.72, 0], 0, () => {
    b.add(lathe([[0.17, -0.12], [0.165, -0.06], [0.11, 0.02], [0.03, 0.055], [0, 0.056]], 34, 1), "gold", metal);
    b.add(lathe([[0, -0.115], [0.155, -0.115], [0.16, -0.11]], 30), "glow", "#ffd9a0");
    b.light(color, 3, 4.4, [0, -0.25, 0]);
  });
}
/** A strip of light along x, on the wall behind it. */
export function strip(b, w, color, { power = 1, wash = 0.5, down = true } = {}) {
  b.add(box(w, 0.014, 0.014, 0.003, 1), "glow", neon(color), [0, 0, 0]);
  if (wash) b.halo([w * 1.06, wash], neon(color), 0.42 * power, [0, down ? -wash * 0.22 : wash * 0.12, -0.004]);
}
/** A sign of glass tubes on a wall. */
export function neonSign(b, paths, color, r = 0.009) {
  for (const p of paths) b.add(tube(p.pts, r, { closed: p.closed, seg: 7 }), "glow", neon(p.color ?? color));
}

// ---- on the wall ---------------------------------------------------------------------

/** A framed picture on a wall, centred, facing +z. */
export function frame(b, w, h, c, { color = "#2b2622", mat = 0.03, deep = 0.024, surface = "satin", border = 0.016, glass = true, o } = {}) {
  const outer = shape(rrect(w, h, 0.004, 1), [rrect(w - border * 2, h - border * 2, 0.002, 1)]);
  b.add(slab(outer, deep, 0.003), surface, color, [0, 0, deep / 2]);
  b.add(box(w - border, h - border, 0.004, 0.001, 1), "matte", mat ? "#f6f2ea" : color, [0, -(h - border) / 2, deep * 0.3]);
  if (c) b.pic(w - border * 2 - mat * 2, h - border * 2 - mat * 2, c, [0, 0, deep * 0.3 + 0.0045], 0, { gloss: glass, ...o });
}
export function pin(b, w, h, c, at, tilt = 0) {
  b.in(at, [0, 0, tilt], () => {
    b.pic(w, h, c, [0, 0, 0.003]);
    b.add(ball(0.008, 8), "gloss", "#e8433a", [0, h * 0.44, 0.01]);
  });
}
export function shelf(b, w, { d = 0.2, t = 0.026, color = WOODS.oak, metal = "#2a2d34", surface = "wood", brackets = true } = {}) {
  b.add(box(w, t, d, 0.005), surface, color, [0, -t, d / 2]);
  if (brackets) for (const s of [-1, 1]) b.add(tube([[s * w * 0.36, -t - 0.11, 0.008], [s * w * 0.36, -t - 0.005, 0.008], [s * w * 0.36, -t - 0.005, d * 0.75]], 0.006, { soft: false, seg: 6 }), "metal", metal);
}
export function clock(b, r = 0.14, rim = "#23262d") {
  b.add(lathe([[r, 0], [r, 0.02], [r - 0.004, 0.026], [r - 0.012, 0.026], [r - 0.014, 0.018], [0, 0.018]], 40), "satin", rim, [0, 0, 0], [Math.PI / 2, 0, 0]);
  const c = canvas(256);
  const x = c.getContext("2d");
  x.fillStyle = "#faf7f0";
  x.fillRect(0, 0, 256, 256);
  x.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    x.lineWidth = i % 3 ? 4 : 8;
    x.strokeStyle = "#333";
    x.beginPath();
    x.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100);
    x.lineTo(128 + Math.cos(a) * 114, 128 + Math.sin(a) * 114);
    x.stroke();
  }
  for (const [a, l, w] of [[-0.9, 60, 9], [0.7, 88, 6]]) {
    x.lineWidth = w;
    x.beginPath();
    x.moveTo(128, 128);
    x.lineTo(128 + Math.cos(a) * l, 128 + Math.sin(a) * l);
    x.stroke();
  }
  b.pic((r - 0.014) * 1.41, (r - 0.014) * 1.41, c, [0, 0, 0.0195]);
}

// ---- on a table -------------------------------------------------------------------------

export function mug(b, color = "#e8e3d8", at = [0, 0, 0], turn = 0.6) {
  b.in(at, turn, () => {
    b.add(lathe([[0, 0], [0.036, 0], [0.04, 0.006], [0.04, 0.09], [0.037, 0.09], [0.036, 0.012], [0, 0.012]], 22), "gloss", color);
    b.add(cyl(0.036, 0.002), "satin", "#4a2a18", [0, 0.074, 0]);
    b.add(tube([[0.038, 0.072, 0], [0.064, 0.066, 0], [0.066, 0.036, 0], [0.038, 0.022, 0]], 0.0055, { seg: 6 }), "gloss", color);
  });
}
export function headset(b, color, glow) {
  const c = shade(color, -0.02);
  b.add(tube([[-0.082, 0.02, 0], [-0.086, 0.09, 0], [-0.05, 0.15, 0], [0, 0.168, 0], [0.05, 0.15, 0], [0.086, 0.09, 0], [0.082, 0.02, 0]], 0.0095, { steps: 34, seg: 8 }), "satin", c);
  b.add(tube([[-0.052, 0.136, 0], [0, 0.156, 0], [0.052, 0.136, 0]], 0.013, { seg: 8 }), "leather", "#24272f");
  for (const s of [-1, 1])
    b.in([s * 0.082, 0.012, 0], [0, 0, (s * Math.PI) / 2], () => {
      b.add(cyl(0.041, 0.022, 0.036, 0.008), "gloss", color, [0, -0.028, 0]);
      b.add(ring(0.028, 0.013, 26, 8), "leather", "#1f222a", [0, 0.003, 0]);
      if (glow) b.add(ring(0.024, 0.0022, 26, 6), "glow", neon(glow), [0, -0.0285, 0]);
    });
  b.add(tube([[-0.086, -0.01, 0.02], [-0.08, -0.04, 0.06], [-0.05, -0.052, 0.085]], 0.0035, { seg: 6 }), "satin", "#1f222a");
  b.add(ball(0.009, 10), "matte", "#1f222a", [-0.048, -0.053, 0.087]);
}
export function can(b, color = "#d63a3a", at = [0, 0, 0]) {
  b.add(lathe([[0, 0], [0.024, 0], [0.032, 0.01], [0.032, 0.105], [0.027, 0.118], [0.025, 0.118], [0.024, 0.113], [0, 0.113]], 24, 0.9), "metal", mix(color, "#ffffff", 0.1), at);
}
export function bowl(b, r = 0.13, color = "#e6dccb", fruit = true) {
  b.add(lathe([[0, 0], [r * 0.4, 0], [r * 0.45, 0.01], [r * 0.85, r * 0.35], [r, r * 0.62], [r * 0.96, r * 0.62], [r * 0.8, r * 0.36], [0, 0.03]], 32, 1), "gloss", color);
  if (fruit) for (const [x, z, c] of [[-0.4, 0.1, "#f08a24"], [0.25, 0.35, "#d8392f"], [0.3, -0.3, "#8fbf3f"], [-0.1, -0.4, "#f2b632"]]) b.add(ball(r * 0.32, 14), "satin", c, [x * r, r * 0.5, z * r]);
}
export function cable(b, pts, color = "#22252c", r = 0.004) {
  b.add(tube(pts, r, { seg: 5 }), "rubber", color);
}
export function vase(b, h = 0.24, color = "#d9cdbb", stems = "#c9a35e") {
  b.add(lathe([[0, 0], [h * 0.22, 0], [h * 0.34, h * 0.28], [h * 0.3, h * 0.6], [h * 0.12, h * 0.86], [h * 0.16, h], [h * 0.13, h], [h * 0.09, h * 0.86], [0, h * 0.5]], 30, 1.1), "satin", color);
  const d = dice(8);
  if (stems) for (let i = 0; i < 8; i++) {
    const a = i * 2.4;
    const q = [Math.cos(a) * h * 0.4, h * d.in(1.8, 2.3), Math.sin(a) * h * 0.4];
    b.add(tube([[0, h * 0.8, 0], [q[0] * 0.4, h * 1.4, q[2] * 0.4], q], 0.0025, { seg: 4 }), "matte", stems);
    b.add(cushion(0.028, 0.03, 0.09, 0.2, 3), "fur", mix(stems, "#f3e2bd", 0.55), [q[0], q[1] - 0.02, q[2]], [1.2, Math.PI / 2 - a, 0]);
  }
}
/** The ball of the game. */
export function gameBall(b, r = 0.1, color = "#d9dee8", glow) {
  b.add(ball(r, 28), "metal", color, [0, r, 0]);
  const g = tube(Array.from({ length: 24 }, (_, i) => [Math.cos((i / 24) * TAU) * r, 0, Math.sin((i / 24) * TAU) * r]), r * 0.045, { closed: true, seg: 6 });
  for (const t of [[0, 0, 0], [Math.PI / 2, 0, 0], [Math.PI / 2, Math.PI / 2, 0], [0.8, 0.8, 0], [-0.8, 0.8, 0]]) b.add(g, glow ? "lamp" : "satin", glow ?? shade(color, -0.35), [0, r, 0], t);
}
