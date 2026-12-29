/* eslint-disable @typescript-eslint/no-unused-expressions -- short forms: `a && b()`, `x ? a() : b()` */
/**
 * The six homes. Each gives its walls, its light, its furniture, and the places where his own things go; what he does
 * not have yet leaves its place to something ordinary, so a home is never a bare floor.
 *
 * The back wall runs along +x at z = 0, the left wall along +z at x = 0; the camera looks from (+, +, +).
 */

import { arc, ball, box, cushion, cyl, dice, far, lathe, ring, rod, rrect, sd, shape, sheet, slab, solid, tube } from "./geo.js";
import {
  arcLamp, blades, books, bowl, bush, cactus, carton, clock, curtain, floorLamp, frame, gameBall, leafy, mug, palm, pillow, rug, shelf, stack, tableLamp, trailing, tree, vase, WOODS,
} from "./props.js";
import { canvas, mix, picture, shade, soft, tex } from "./skin.js";
import { view } from "./views.js";

const TAU = Math.PI * 2;
const INK = "#14161c";
/** On the left wall, facing the room: x runs toward the corner. */
export const left = (b, z, y, fn) => b.in([0, y, z], Math.PI / 2, fn);

// ---- the shell -----------------------------------------------------------------------------

/** A wall with its holes: [centre x, bottom, width, height]. Local x from 0 to `w`, facing +z. */
function wall(b, w, h, holes, { surface = "plaster", color = "#fff", cap, lay } = {}) {
  const T = 0.14;
  const s = shape([[0, 0], [w, 0], [w, h], [0, h]], holes.map(([x, y, hw, hh]) => [[x - hw / 2, y], [x - hw / 2, y + hh], [x + hw / 2, y + hh], [x + hw / 2, y]]));
  b.add(slab(s, T, 0), surface, color, [0, 0, -T / 2], undefined, 1, { lay });
  b.add(box(w + 0.02, 0.035, T + 0.03, 0.006), "satin", cap ?? "#f3efe7", [w / 2, h, -T / 2]);
}
function skirting(b, w, color = "#f4f1ea", h = 0.09, gaps = []) {
  let x = 0;
  for (const [a, z] of [...gaps, [w, w]]) {
    if (a - x > 0.02) b.add(box(a - x, h, 0.018, 0.005), "satin", color, [(a + x) / 2, 0, 0.009]);
    x = z;
  }
}
/** The floor is a grid, not one great square: the camera stands inside the room, and a triangle cut there leaves stray dots. */
function floor(b, w, d, surface, color, { edge = "#8a5a36", along = 0, t = 0.16 } = {}) {
  const [fw, fd] = [w + 0.14, d + 0.14];
  const [cx, cz] = [w / 2 - 0.07, d / 2 - 0.07];
  b.add(sheet((u, v) => [(u - 0.5) * fw, 0, (0.5 - v) * fd], Math.ceil(fw * 1.5), Math.ceil(fd * 1.5)), surface, color, [cx, 0, cz], undefined, 1, { along });
  const y = -0.02 - t;
  for (const s of [-1, 1]) {
    b.add(box(fw + 0.03, t + 0.017, 0.2, 0.012), "wood", edge, [cx, y, cz + s * (fd / 2 - 0.085)]);
    b.add(box(0.2, t + 0.017, fd + 0.03, 0.012), "wood", edge, [cx + s * (fw / 2 - 0.085), y, cz], undefined, 1, { along: 2 });
  }
}

/** A window in a wall, centred at the hole's middle, facing +z. `bars`: [columns, rows]. */
function windowIn(b, w, h, kind, { frameColor = "#f7f5ef", bars = [2, 2], sill = true, t = 0.05, surface = "satin", bright = 1.25 } = {}) {
  const T = 0.14;
  const m = 0.12;
  // The view, a little behind; it throws no shadow, so the sun comes in.
  b.pic(w + m * 2, h + m * 2, picture(view(kind, (w + m * 2) / (h + m * 2)), { lit: bright }), [0, 0, -T - 0.05]);
  const rim = slab(shape(rrect(w, h, 0.004, 1), [rrect(w - t * 2, h - t * 2, 0.004, 1)]), T * 0.75, 0.006);
  b.add(rim, surface, frameColor, [0, 0, -T / 2]);
  for (let i = 1; i < bars[0]; i++) b.add(box(t * 0.62, h - t, 0.04, 0.005), surface, frameColor, [-w / 2 + (w * i) / bars[0], -h / 2 + t / 2, -T / 2]);
  for (let i = 1; i < bars[1]; i++) b.add(box(w - t, t * 0.55, 0.035, 0.005), surface, frameColor, [0, -h / 2 + (h * i) / bars[1] - t * 0.27, -T / 2]);
  b.add(box(w - t, h - t, 0.006, 0.001, 1), "glass", "#eaf5ff", [0, -h / 2 + t / 2, -T / 2 + 0.01], undefined, 1, { quiet: true });
  if (sill) b.add(box(w + 0.16, 0.035, 0.2, 0.008), "satin", frameColor, [0, -h / 2 - 0.035, 0.03]);
}
function drapes(b, w, h, color, { side = 0.3, rail = "#8a6a45", folds = 5, drop = h + 0.2 } = {}) {
  b.add(rod(0.012, w + side * 1.6 + 0.12, 10), "metal", rail, [0, h / 2 + 0.13, 0.09]);
  for (const s of [-1, 1]) {
    b.add(ball(0.024, 12), "metal", rail, [s * (w / 2 + side * 0.8 + 0.06), h / 2 + 0.13, 0.09]);
    b.in([s * (w / 2 + side * 0.22), h / 2 + 0.12, 0.09], 0, () => curtain(b, side, drop, color, { folds }));
  }
}
function radiator(b, w = 0.9) {
  const n = Math.round(w / 0.075);
  for (let i = 0; i < n; i++) b.add(box(0.058, 0.5, 0.07, 0.022, 3), "satin", "#f6f4ee", [(i - (n - 1) / 2) * 0.075, 0.1, 0.07]);
  b.add(rod(0.012, w + 0.08, 8), "satin", "#f6f4ee", [0, 0.15, 0.07]);
}
/** A wall painted by hand: a pattern of `size` metres. */
function paper(size, px, draw) {
  const c = canvas(px);
  draw(c.getContext("2d"), px);
  const m = picture(tex(c, { size }), { rough: 0.95 });
  m.userData.own = true;
  return m;
}

// ---- furniture ---------------------------------------------------------------------------------

/** Two beds, one over the other: along z, 0.98 wide and 2.02 long, from (0, 0). */
function bunk(b) {
  const [w, l] = [0.98, 2.02];
  const c = WOODS.pine;
  for (const x of [0.04, w - 0.04]) for (const z of [0.04, l - 0.04]) b.add(box(0.072, 1.72, 0.072, 0.012), "wood", c, [x, 0, z], undefined, 1, { along: 1 });
  for (const [y, quilt, base] of [[0.34, "#d5503f", "#f6f1e6"], [1.22, "#2f73c9", "#f6f1e6"]]) {
    for (const x of [0.04, w - 0.04]) b.add(box(0.03, 0.16, l - 0.1, 0.006), "wood", c, [x, y - 0.13, l / 2]);
    for (const z of [0.04, l - 0.04]) b.add(box(w - 0.1, 0.16, 0.03, 0.006), "wood", c, [w / 2, y - 0.13, z]);
    b.add(cushion(w - 0.11, 0.15, l - 0.12, 0.08), "cloth", base, [w / 2, y - 0.07, l / 2]);
    b.in([w / 2, y + 0.085, l / 2 + 0.24], 0, () => duvet(b, w - 0.1, l - 0.62, quilt, y > 1 ? "stars" : "check"));
    b.add(cushion(0.56, 0.13, 0.36, 0.5), "cloth", y > 1 ? "#ffe08a" : "#ffffff", [w / 2, y + 0.06, 0.27], 0.05);
    b.add(box(w - 0.12, 0.26, 0.024, 0.008), "wood", c, [w / 2, y + 0.1, 0.045]);
  }
  // The rail and the ladder.
  for (const y of [1.42, 1.56]) b.add(box(0.026, 0.05, l * 0.62, 0.008), "wood", c, [w - 0.04, y, l * 0.36]);
  for (const z of [0.48, 1.0, 1.34]) b.add(box(0.024, 0.32, 0.05, 0.006), "wood", c, [w - 0.04, 1.28, z], undefined, 1, { along: 1 });
  b.in([w + 0.015, 0, l - 0.36], [0, 0, 0.055], () => {
    for (const z of [-0.18, 0.18]) b.add(box(0.034, 1.62, 0.05, 0.008), "wood", WOODS.honey, [0, 0, z], undefined, 1, { along: 1 });
    for (let i = 0; i < 5; i++) b.add(rod(0.016, 0.36, 10), "wood", WOODS.honey, [0, 0.27 + i * 0.27, 0], Math.PI / 2);
  });
}
const quilts = new Map();
function quiltSkin(kind, color) {
  const key = kind + color;
  if (!quilts.has(key)) {
    const c = canvas(256);
    const x = c.getContext("2d");
    x.fillStyle = color;
    x.fillRect(0, 0, 256, 256);
    if (kind === "stars") {
      for (const [px, py, r] of [[50, 50, 20], [178, 114, 17], [92, 190, 14], [220, 220, 15], [220, 26, 11]]) {
        x.fillStyle = "#ffe08a";
        x.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = (i / 5) * Math.PI;
          x.lineTo(px + Math.sin(a) * (i % 2 ? r * 0.45 : r), py - Math.cos(a) * (i % 2 ? r * 0.45 : r));
        }
        x.fill();
      }
    } else if (kind === "check") {
      x.fillStyle = "rgba(255,255,255,.35)";
      for (let i = 0; i < 4; i++) x.fillRect(i * 64, 0, 30, 256), x.fillRect(0, i * 64, 256, 30);
    } else if (kind === "stripe") {
      x.fillStyle = "rgba(255,255,255,.85)";
      for (let i = 0; i < 4; i++) x.fillRect(0, i * 64, 256, 12);
    }
    quilts.set(key, picture(tex(c, { size: 0.55 }), { rough: 1 }));
  }
  return quilts.get(key);
}
export const dropQuilts = () => {
  for (const m of quilts.values()) m.map.dispose(), m.dispose();
  quilts.clear();
};
/** A quilt over a mattress: `w` across x, `l` along z, its sides falling a little, creased. */
function duvet(b, w, l, color, kind) {
  const fall = 0.13;
  b.add(
    sheet((u, v) => {
      const s = (0.5 - u) * 2;
      const [e, z] = [Math.max(0, Math.abs(s) - 0.82) / 0.18, (v - 0.5) * l];
      const end = Math.max(0, v - 0.93) / 0.07;
      const wave = 0.012 * Math.sin(u * 9 + v * 5) + 0.008 * Math.sin(v * 17 + u * 3) + 0.006 * Math.sin(u * 23 - v * 9);
      const y = 0.02 + 0.075 * (1 - s * s) * Math.sin(Math.PI * Math.min(1, 0.12 + v * 0.8)) + 0.055 * (1 - Math.pow(Math.abs(s), 6)) * (1 - end * 0.7) - fall * e * e - end * end * 0.1 + wave;
      return [s * (w / 2 + 0.012 + 0.012 * e), y, z];
    }, 34, 34),
    quiltSkin(kind, color), "#fff", undefined, undefined, 1, { lay: true },
  );
  b.add(cushion(w * 0.98, 0.05, 0.2, 0.3), "cloth", "#ffffff", [0, 0.02, -l / 2 + 0.05]);
}
/** A bed along z, its head at z = 0. */
function bed(b, w, l, { wood = WOODS.oak, quilt = "#26457e", kind = "stripe", head = 0.95, throwColor } = {}) {
  b.in([w / 2, 0, 0], 0, () => {
    b.add(slab(shape(rrect(w + 0.06, head, 0.04)), 0.05, 0.014, 3), "wood", wood, [0, head / 2, 0.025]);
    b.add(box(w, 0.2, l, 0.015), "wood", wood, [0, 0.12, l / 2 + 0.02]);
    for (const x of [-1, 1]) b.add(box(0.06, 0.13, 0.06, 0.008), "wood", shade(wood, -0.08), [x * (w / 2 - 0.06), 0, l - 0.06]);
    b.add(cushion(w - 0.03, 0.2, l - 0.05, 0.05), "cloth", "#f7f3ea", [0, 0.27, l / 2 + 0.03]);
    b.in([0, 0.46, l / 2 + 0.27], 0, () => duvet(b, w - 0.01, l - 0.6, quilt, kind));
    const n = w > 1.3 ? 2 : 1;
    for (let i = 0; i < n; i++) b.add(cushion(0.6, 0.15, 0.4, 0.5), "cloth", "#ffffff", [n > 1 ? (i - 0.5) * 0.68 : 0, 0.44, 0.32], [-0.25, 0.03 - i * 0.08, 0]);
    if (throwColor) b.add(cushion(w + 0.03, 0.035, 0.42, 0.1), "pile", throwColor, [0, 0.5, l - 0.42]);
  });
}
function nightstand(b, wood = WOODS.oak) {
  b.add(box(0.42, 0.42, 0.36, 0.01), "wood", wood, [0, 0.08, 0.19]);
  for (const x of [-1, 1]) for (const z of [0.05, 0.33]) b.add(cyl(0.012, 0.08), "metal", "#2a2d34", [x * 0.18, 0, z]);
  for (const y of [0.1, 0.3]) {
    b.add(box(0.39, 0.18, 0.014, 0.005), "wood", shade(wood, 0.04), [0, y, 0.372]);
    b.add(ball(0.012, 10), "gold", "#d8a94a", [0, y + 0.09, 0.386]);
  }
  return 0.5;
}
/** A low chest of drawers, back at z = 0. */
function dresser(b, w = 0.9, h = 0.8, { body = "#f4f1ea", front = WOODS.birch, rows = 3, cols = 2, knob = "#7a4a2c" } = {}) {
  b.add(box(w, h - 0.08, 0.42, 0.01), "satin", body, [0, 0.08, 0.21]);
  b.add(box(w + 0.03, 0.028, 0.45, 0.008), "wood", front, [0, h - 0.014, 0.22]);
  for (const x of [-1, 1]) for (const z of [0.05, 0.37]) b.add(cyl(0.014, 0.08, 0.02), "wood", front, [x * (w / 2 - 0.05), 0, z]);
  const [cw, rh] = [(w - 0.05) / cols, (h - 0.13) / rows];
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const x = -w / 2 + 0.025 + cw * (i + 0.5);
      b.add(box(cw - 0.02, rh - 0.02, 0.016, 0.006), "wood", front, [x, 0.105 + j * rh, 0.424], undefined, 1, { shift: i + j * 0.3 });
      b.add(ball(0.014, 10), "wood", knob, [x, 0.105 + (j + 0.5) * rh, 0.44]);
    }
  return h + 0.014;
}
/** Tall shelves, back at z = 0; `fill(i, w, h)` puts things on each. */
function bookcase(b, w, h, rows, { wood = WOODS.oak, d = 0.3, back, seed = 1, things = true } = {}) {
  for (const s of [-1, 1]) b.add(box(0.026, h, d, 0.004), "wood", wood, [s * (w / 2 - 0.013), 0, d / 2], undefined, 1, { along: 1 });
  b.add(box(w - 0.04, h, 0.012, 0.002), "wood", back ?? shade(wood, -0.1), [0, 0, 0.008], undefined, 1, { along: 1 });
  const step = (h - 0.09) / rows;
  const r = dice(seed);
  for (let i = 0; i <= rows; i++) b.add(box(w - 0.03, 0.026, d, 0.004), "wood", wood, [0, 0.05 + i * step, d / 2]);
  b.add(box(w - 0.03, 0.05, 0.02, 0.003), "wood", wood, [0, 0, d - 0.03]);
  if (!things) return;
  for (let i = 0; i < rows; i++) {
    const y = 0.076 + i * step;
    const kind = (i + seed) % 4;
    const iw = w - 0.07;
    const books_ = (x, bw) => b.in([x, y, 0.13], 0, () => books(b, bw, seed * 7 + i, { h: step * 0.82, d: 0.17 }));
    if (kind === 0) books_(-iw / 2, iw * 0.92);
    else if (kind === 1) {
      books_(-iw / 2, iw * 0.45);
      b.in([iw * 0.28, y, 0.16], 0, () => (seed % 2 ? vase(b, Math.min(0.2, step * 0.7), "#c96f4a", null) : gameBall(b, Math.min(0.075, step * 0.3), "#dfe5ee")));
    } else if (kind === 2) {
      b.in([-iw * 0.26, y, 0.16], 0, () => stack(b, 4, seed + i, Math.min(0.22, iw * 0.4)));
      books_(iw * 0.08, iw * 0.4);
    } else {
      b.in([-iw * 0.24, y, 0.15], 0, () => trailing(b, { seed: seed + i, drop: step * 0.8, r: 0.055 }));
      b.add(box(iw * 0.4, step * 0.6, 0.2, 0.012), "cloth", r.of(["#c9b28c", "#8b9db5", "#b5745a"]), [iw * 0.24, y, 0.16]);
    }
  }
}
function wardrobe(b, w, h, { color = "#f4f1ea", wood = WOODS.birch } = {}) {
  b.add(box(w, h - 0.06, 0.52, 0.01), "satin", color, [0, 0.06, 0.27]);
  b.add(box(w - 0.06, 0.07, 0.46, 0.004), "wood", wood, [0, 0, 0.26]);
  b.add(box(w + 0.03, 0.03, 0.55, 0.008), "wood", wood, [0, h - 0.015, 0.275]);
  for (const s of [-1, 1]) {
    b.add(box(w / 2 - 0.022, h - 0.15, 0.018, 0.006), "wood", wood, [(s * w) / 4, 0.09, 0.535], undefined, 1, { along: 1, shift: s });
    b.add(box(0.014, 0.16, 0.024, 0.006), "metal", "#3a3e48", [s * 0.035, h * 0.46, 0.556]);
  }
  return h + 0.015;
}
/** Drum of cloth to sit on. */
const pouf = (b, r, color, at) => {
  b.in(at, 0, () => {
    b.add(lathe([[0, 0], [r * 0.88, 0], [r, r * 0.25], [r * 1.02, r * 0.5], [r * 0.94, r * 0.85], [r * 0.7, r], [0, r * 1.04]], 36, 1.3), "pile", color);
  });
};
function beanbag(b, color, at, turn) {
  b.in(at, turn, () =>
    b.add(solid("bean", (x, y, z) => {
      const base = sd.egg(x, y - 0.2, z, 0.44, 0.235, 0.42);
      const back = sd.egg(x, y - 0.38, z + 0.17, 0.33, 0.33, 0.21);
      let d = sd.or(base, back, 0.16);
      d = sd.not(d, sd.egg(x, y - 0.56, z - 0.12, 0.25, 0.22, 0.27), 0.12);
      return Math.max(d, -y) + 0.005 * Math.sin(x * 22 + y * 9) * Math.sin(z * 19);
    }, [-0.5, -0.02, -0.48], [0.5, 0.78, 0.48], 0.036), "cloth", color),
  );
}
export function sneakers(b, color = "#e8483c") {
  for (const s of [-1, 1])
    b.in([s * 0.065, 0, s * 0.02], s * 0.14, () => {
      b.add(slab(shape([[-0.034, -0.12], [0.034, -0.12], [0.036, 0], [0.044, 0.09], [0.026, 0.145], [-0.02, 0.145], [-0.042, 0.09], [-0.03, 0]]), 0.026, 0.01, 3), "satin", "#ffffff", [0, 0.013, 0], [-Math.PI / 2, 0, 0], [1, -1, 1]);
      b.add(solid("shoe", (x, y, z) => {
        let d = sd.cap(x, y, z, [0, 0.036, 0.095], [0, 0.052, -0.02], 0.034, 0.038);
        d = sd.or(d, sd.cap(x, y, z, [0, 0.05, -0.07], [0, 0.1, -0.08], 0.036, 0.034), 0.03);
        d = sd.not(d, sd.cap(x, y, z, [0, 0.08, -0.06], [0, 0.16, -0.085], 0.024, 0.03), 0.006);
        return Math.max(d, 0.018 - y);
      }, [-0.06, 0.01, -0.13], [0.06, 0.15, 0.15], 0.0105), "cloth", color);
      for (let i = 0; i < 3; i++) b.add(rod(0.0035, 0.045, 6), "satin", "#fff", [0, 0.09 - i * 0.004, -0.018 + i * 0.022]);
    });
}
function backpack(b, color) {
  b.add(box(0.3, 0.4, 0.17, 0.07, 5), "cloth", color);
  b.add(box(0.24, 0.17, 0.07, 0.035, 4), "cloth", shade(color, -0.06), [0, 0.05, 0.09]);
  b.add(tube([[-0.11, 0.22, 0.115], [0, 0.235, 0.128], [0.11, 0.22, 0.115]], 0.004, { seg: 5 }), "metal", "#d8dce4");
  b.add(tube([[-0.13, 0.28, 0.07], [0, 0.4, 0.09], [0.13, 0.28, 0.07]], 0.005, { seg: 5 }), "metal", "#d8dce4");
  b.add(tube([[-0.04, 0.39, -0.03], [0, 0.44, -0.03], [0.04, 0.39, -0.03]], 0.009, { seg: 6 }), "cloth", shade(color, -0.12));
}
export function skateboard(b, color) {
  b.add(slab(shape(rrect(0.2, 0.78, 0.1, 8)), 0.014, 0.004), "wood", WOODS.birch);
  b.add(slab(shape(rrect(0.19, 0.77, 0.095, 8)), 0.003, 0.001), "satin", color, [0, 0, 0.0085]);
  b.add(slab(shape(rrect(0.045, 0.5, 0.02)), 0.004, 0.001), "satin", "#ffffff", [0, 0, 0.0095]);
  for (const y of [-0.25, 0.25]) {
    b.add(rod(0.012, 0.15, 8), "metal", "#aab0bd", [0, y, 0.04]);
    for (const s of [-1, 1]) b.add(cyl(0.026, 0.034, 0.026, 0.006, 18), "gloss", "#ffd34d", [s * 0.078 + 0.017, y, 0.045], [0, 0, Math.PI / 2]);
  }
}
function guitar(b, color) {
  const body = [];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * TAU;
    const y = Math.sin(a) * 0.23;
    body.push([Math.cos(a) * (0.165 - 0.035 * Math.cos(y * 12 + 0.6) - (y > 0 ? y * 0.16 : 0)), y]);
  }
  b.add(slab(shape(body), 0.085, 0.012, 3), "gloss", color, [0, 0.25, 0]);
  b.add(cyl(0.045, 0.002, 0.045, 0.0005), "matte", "#2a1a12", [0, 0.31, 0.0435], [Math.PI / 2, 0, 0]);
  b.add(box(0.1, 0.02, 0.012, 0.003), "wood", WOODS.dark, [0, 0.14, 0.045]);
  b.add(box(0.046, 0.5, 0.026, 0.006), "wood", WOODS.walnut, [0, 0.42, 0.04], undefined, 1, { along: 1 });
  b.add(box(0.07, 0.14, 0.018, 0.006), "wood", WOODS.dark, [0, 0.91, 0.032]);
  for (let i = 0; i < 6; i++) {
    b.add(cyl(0.0007, 0.78, 0.0007, 0.0001, 4), "chrome", "#eef1f6", [-0.0165 + i * 0.0066, 0.15, 0.056]);
    b.add(ball(0.0075, 8), "chrome", "#eef1f6", [(i < 3 ? -1 : 1) * 0.042, 0.935 + (i % 3) * 0.04, 0.032]);
  }
}
function bike(b, color) {
  const w = (z) => {
    b.add(ring(0.31, 0.016, 50, 8), "rubber", INK, [z, 0.33, 0], [Math.PI / 2, 0, 0]);
    b.add(ring(0.29, 0.007, 50, 6), "chrome", "#d8dce4", [z, 0.33, 0], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 10; i++) b.add(rod(0.0014, 0.58, 4), "chrome", "#c3c9d4", [z, 0.33, 0], [0, 0, (i / 10) * Math.PI]);
    b.add(cyl(0.022, 0.06), "metal", "#5a5f6b", [z, 0.33, -0.03], [Math.PI / 2, 0, 0]);
  };
  w(-0.5);
  w(0.5);
  const t = (pts, r = 0.015, c = color) => b.add(tube(pts, r, { soft: false, seg: 8 }), "paint", c);
  t([[-0.5, 0.33, 0], [-0.06, 0.31, 0], [-0.2, 0.78, 0], [-0.5, 0.33, 0]]);
  t([[-0.06, 0.31, 0], [0.34, 0.74, 0]], 0.019);
  t([[-0.18, 0.72, 0], [0.32, 0.79, 0]]);
  t([[0.3, 0.9, 0], [0.38, 0.62, 0], [0.5, 0.33, 0]], 0.014);
  b.add(tube([[0.3, 0.9, 0], [0.32, 0.94, 0], [0.38, 0.95, 0.2], [0.34, 0.9, 0.24]], 0.011, { seg: 7 }), "satin", INK);
  b.add(tube([[0.3, 0.9, 0], [0.32, 0.94, 0], [0.38, 0.95, -0.2], [0.34, 0.9, -0.24]], 0.011, { seg: 7 }), "satin", INK);
  b.add(cyl(0.012, 0.12), "chrome", "#d8dce4", [-0.215, 0.77, 0], [0, 0, 0.28]);
  b.add(cushion(0.24, 0.055, 0.12, 0.3, 5), "leather", "#6b3f24", [-0.24, 0.88, 0]);
  b.add(ring(0.085, 0.009, 30, 6), "metal", "#5a5f6b", [-0.06, 0.31, 0.03], [Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) b.add(box(0.016, 0.16, 0.012, 0.004), "metal", "#aab0bd", [-0.06 + s * 0.05, s > 0 ? 0.18 : 0.3, s * 0.055], [0, 0, s * 0.6]);
}
function chairWood(b, color, seat = "#e8dcc2") {
  // A round-backed dining chair, facing +z.
  b.add(slab(shape(rrect(0.44, 0.42, 0.12, 8)), 0.03, 0.01, 3), "wood", color, [0, 0.45, 0], [-Math.PI / 2, 0, 0]);
  b.add(cushion(0.38, 0.045, 0.36, 0.3), "cloth", seat, [0, 0.46, 0]);
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.add(cyl(0.012, 0.45, 0.018, 0.002, 12), "wood", color, [x * 0.2, 0, z * 0.18], [z * 0.09, 0, x * -0.09]);
  b.add(tube([[-0.2, 0.46, -0.1], [-0.22, 0.72, -0.17], [-0.12, 0.82, -0.23], [0, 0.835, -0.245], [0.12, 0.82, -0.23], [0.22, 0.72, -0.17], [0.2, 0.46, -0.1]], 0.015, { seg: 9 }), "wood", color);
  for (const x of [-0.1, 0, 0.1]) b.add(tube([[x, 0.46, -0.16], [x, 0.815, -0.235]], 0.008, { seg: 6 }), "wood", color);
}
function roundTable(b, r, h, wood, leg = "wood") {
  b.add(cyl(r, 0.032, r, 0.01, 48), "wood", wood, [0, h - 0.032, 0]);
  if (leg === "wood") for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2) + 0.78;
    b.add(tube([[Math.cos(a) * r * 0.42, h - 0.04, Math.sin(a) * r * 0.42], [Math.cos(a) * r * 0.72, 0, Math.sin(a) * r * 0.72]], 0.018, { seg: 8 }), "wood", shade(wood, -0.05));
  } else {
    b.add(lathe([[0, 0], [r * 0.5, 0], [r * 0.5, 0.012], [0.05, 0.05], [0.035, 0.1], [0.035, h - 0.04], [0, h - 0.04]], 34, 1), "satin", leg);
  }
}
function counter(b, w, { door = "#2f5a55", top = "#f1ede4", topS = "marble", knob = "#d8a94a", sink = 0.28, hob = 0.72 } = {}) {
  const [h, d] = [0.9, 0.6];
  b.add(box(w, h - 0.13, d - 0.04, 0.006), "satin", door, [0, 0.09, d / 2 - 0.02]);
  b.add(box(w - 0.04, 0.09, d - 0.12, 0.004), "satin", INK, [0, 0, d / 2 - 0.06]);
  b.add(box(w + 0.02, 0.04, d + 0.02, 0.008), topS, top, [0, h - 0.04, d / 2]);
  const n = Math.round(w / 0.45);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + (w / n) * (i + 0.5);
    const cw = w / n - 0.014;
    b.add(box(cw, 0.13, 0.018, 0.005), "satin", door, [x, h - 0.19, d - 0.034]);
    b.add(box(cw, h - 0.31, 0.018, 0.005), "satin", door, [x, 0.1, d - 0.034]);
    b.add(box(0.12, 0.01, 0.02, 0.004), "gold", knob, [x, h - 0.125, d - 0.018]);
    b.add(box(0.12, 0.01, 0.02, 0.004), "gold", knob, [x, h - 0.26, d - 0.018]);
  }
  if (sink) {
    const x = -w / 2 + w * sink;
    b.add(slab(shape(rrect(0.42, 0.34, 0.05), [rrect(0.4, 0.32, 0.045)]), 0.012, 0.003), "metal", "#cfd4de", [x, h + 0.002, d / 2 + 0.02], [-Math.PI / 2, 0, 0]);
    b.add(slab(shape(rrect(0.4, 0.32, 0.045)), 0.004, 0.001), "metal", "#6d7480", [x, h + 0.001, d / 2 + 0.02], [-Math.PI / 2, 0, 0]);
    b.add(tube([[x, h, 0.09], [x, h + 0.24, 0.09], [x, h + 0.3, 0.14], [x, h + 0.26, 0.21], [x, h + 0.2, 0.21]], 0.011, { seg: 8 }), "gold", knob);
  }
  if (hob) {
    const x = -w / 2 + w * hob;
    b.add(box(0.52, 0.008, 0.42, 0.003), "gloss", "#14161c", [x, h, d / 2 + 0.02]);
    for (const [px, pz, r] of [[-0.13, -0.09, 0.07], [0.13, -0.09, 0.055], [-0.13, 0.1, 0.055], [0.13, 0.1, 0.07]]) b.add(ring(r, 0.0025, 30, 6), "satin", "#5a5f6b", [x + px, h + 0.009, d / 2 + 0.02 + pz]);
    // A pot of something.
    b.in([x - 0.13, h + 0.009, d / 2 - 0.07], 0, () => {
      b.add(lathe([[0, 0], [0.085, 0], [0.092, 0.008], [0.092, 0.11], [0.098, 0.115], [0.06, 0.135], [0, 0.142]], 30, 0.8), "gloss", "#d5503f");
      b.add(ball(0.013, 10), "satin", INK, [0, 0.153, 0]);
      for (const s of [-1, 1]) b.add(tube([[s * 0.09, 0.09, -0.025], [s * 0.125, 0.09, 0], [s * 0.09, 0.09, 0.025]], 0.007, { seg: 6 }), "satin", INK);
    });
  }
  return h;
}
function fridge(b, color, h = 1.62) {
  b.add(box(0.62, h, 0.6, 0.05, 5), "gloss", color, [0, 0.02, 0.32]);
  b.add(box(0.626, 0.008, 0.6, 0.003), "satin", shade(color, -0.25), [0, h * 0.7, 0.324]);
  for (const [y, l] of [[h * 0.74, 0.22], [h * 0.42, 0.34]]) b.add(tube([[-0.24, y, 0.62], [-0.24, y, 0.66], [-0.24, y + l, 0.66], [-0.24, y + l, 0.62]], 0.009, { soft: false, seg: 8 }), "chrome", "#e3e7ee");
  for (const [x, y, c] of [[0.1, h * 0.52, "#ffd34d"], [0.19, h * 0.58, "#e8584a"], [0.02, h * 0.6, "#4aa3df"]]) b.add(box(0.045, 0.045, 0.006, 0.002), "satin", c, [x, y, 0.622], [0, 0, x]);
}
/** There is no ceiling to hang a lamp from: only its light. */
const overhead = (b, y, power, color = "#ffd09a", reach = 3.4) => b.light(color, power, reach, [0, y, 0]);
const picOf = (w, h, draw) => {
  const c = canvas(Math.round(w), Math.round(h));
  draw(c.getContext("2d"), c.width, c.height);
  return c;
};
/** Paintings for the better homes. */
export const ART = {
  shapes: (palette) => picOf(420, 560, (x, w, h) => {
    x.fillStyle = palette[0];
    x.fillRect(0, 0, w, h);
    const blob = (c, px, py, rx, ry, r) => {
      x.fillStyle = c;
      x.beginPath();
      x.ellipse(px, py, rx, ry, r, 0, 7);
      x.fill();
    };
    blob(palette[1], w * 0.36, h * 0.36, w * 0.26, h * 0.24, 0.5);
    blob(palette[2], w * 0.64, h * 0.62, w * 0.28, h * 0.17, -0.4);
    blob(palette[3], w * 0.55, h * 0.3, w * 0.1, w * 0.1, 0);
    x.strokeStyle = palette[4];
    x.lineWidth = 5;
    x.beginPath();
    x.moveTo(w * 0.14, h * 0.86);
    x.bezierCurveTo(w * 0.3, h * 0.4, w * 0.62, h * 0.96, w * 0.86, h * 0.3);
    x.stroke();
  }),
  land: () => picOf(720, 420, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#f2c08a");
    g.addColorStop(0.5, "#f5dcb6");
    g.addColorStop(1, "#d99a76");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    x.fillStyle = "#fff4da";
    x.beginPath();
    x.arc(w * 0.68, h * 0.34, 44, 0, 7);
    x.fill();
    for (const [y, c, a] of [[0.52, "#b7786a", 40], [0.66, "#7d5667", 34], [0.8, "#3f3a5c", 28]]) {
      x.fillStyle = c;
      x.beginPath();
      x.moveTo(0, h);
      for (let i = 0; i <= w; i += 10) x.lineTo(i, h * y - Math.sin(i / 90 + y * 20) * a - Math.sin(i / 37 + y * 9) * a * 0.3);
      x.lineTo(w, h);
      x.fill();
    }
  }),
};
function slats(b, w, h, color, { gap = 0.075, back = "#2a1f18" } = {}) {
  b.add(box(w, h, 0.012, 0.002), "matte", back, [0, 0, 0.006]);
  const n = Math.floor(w / gap);
  for (let i = 0; i < n; i++) b.add(box(gap * 0.58, h, 0.034, 0.006), "wood", mix(color, "#000000", (i * 7 % 5) * 0.02), [-w / 2 + gap * (i + 0.5) + (w - n * gap) / 2, 0, 0.027], undefined, 1, { along: 1, shift: i * 0.21 });
}

// ---- the garden and the terrace ------------------------------------------------------------------------

function grill(b) {
  b.add(solid("bbq", (x, y, z) => sd.egg(x, (y - 0.86) * 1.12, z, 0.27, 0.27, 0.27), [-0.32, 0.55, -0.32], [0.32, 1.16, 0.32], 0.028), "gloss", "#d8392f");
  b.add(ring(0.272, 0.009, 44, 7), "satin", INK, [0, 0.86, 0]);
  b.add(cyl(0.03, 0.022), "satin", INK, [0, 1.095, 0]);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.4;
    b.add(tube([[Math.cos(a) * 0.16, 0.66, Math.sin(a) * 0.16], [Math.cos(a) * 0.32, 0.02, Math.sin(a) * 0.32]], 0.013, { seg: 7 }), "satin", INK);
  }
  b.add(box(0.36, 0.02, 0.26, 0.006), "wood", WOODS.honey, [0.46, 0.82, 0]);
}
function lounger(b, cloth) {
  // Along z, head at -z.
  for (const s of [-1, 1]) b.add(box(0.05, 0.05, 1.9, 0.012), "wood", WOODS.honey, [s * 0.32, 0.24, 0]);
  for (const s of [-1, 1]) for (const z of [-0.6, 0.75]) b.add(box(0.05, 0.26, 0.05, 0.01), "wood", WOODS.honey, [s * 0.32, 0, z]);
  b.add(cushion(0.62, 0.09, 1.2, 0.1), "cloth", cloth, [0, 0.28, 0.32]);
  b.in([0, 0.3, -0.26], [0.72, 0, 0], () => b.add(cushion(0.62, 0.09, 0.76, 0.1), "cloth", cloth, [0, 0, -0.36]));
  b.add(cushion(0.42, 0.1, 0.24, 0.5), "cloth", "#ffffff", [0, 0.79, -0.72], [0.72, 0, 0]);
}
function parasol(b, a, c, r = 1.05, h = 2.2) {
  b.add(cyl(0.2, 0.07, 0.18, 0.02), "concrete", "#c9c5bc");
  b.add(cyl(0.022, h), "wood", WOODS.honey, [0, 0.05, 0]);
  const n = 8;
  for (let i = 0; i < n; i++) {
    const [p, q] = [(i / n) * TAU, ((i + 1) / n) * TAU];
    b.add(sheet((u, v) => {
      const t = p + (q - p) * u;
      const k = v * r;
      const sag = Math.sin(u * Math.PI) * 0.035 * v;
      return [Math.cos(t) * k * (1 - sag), h + 0.12 - v * v * 0.36 - sag, Math.sin(t) * k * (1 - sag)];
    }, 6, 6), "leaf", i % 2 ? a : c);
  }
  b.add(ball(0.035, 12), "wood", WOODS.honey, [0, h + 0.15, 0]);
}

// ---- the floor above, and the ground around ----------------------------------------------------------------------

/**
 * A second floor, set back over the wall of the first: from x0 to x1, `d` deep behind it, seen open like the rest. Under
 * it the house is a closed block, of which the camera sees the end (`side`). `fn` furnishes it, from its back left corner.
 */
function above(b, home, { x0, x1, d, h, color, cap, surface, floorS, floorC, side, sideC, edge }, fn) {
  const w = x1 - x0;
  const y = home.h + 0.16;
  // The block under it, wider than the room above when there is a roof beside it.
  b.add(box(home.w, home.h + 0.02, d - 0.02, 0.01), side, sideC, [home.w / 2, 0, -0.14 - d / 2], undefined, 1, { along: 2 });
  b.add(box(home.w + 0.04, 0.2, d, 0.01), "concrete", "#cfc7b8", [home.w / 2, -0.19, -0.13 - d / 2]);
  b.in([home.w + 0.004, 1.5, -0.14 - d / 2], Math.PI / 2, () => {
    b.add(slab(shape(rrect(1.1, 1.3, 0.01, 1), [rrect(0.98, 1.18, 0.01, 1)]), 0.06, 0.008), "satin", cap, [0, 0, 0.02]);
    b.add(box(0.98, 1.18, 0.02, 0.002, 1), "lamp", "#ffd9a0", [0, -0.59, 0]);
    for (const t of [0, 1]) b.add(box(t ? 0.98 : 0.035, t ? 0.035 : 1.18, 0.03, 0.004), "satin", cap, [0, t ? -0.02 : -0.59, 0.022]);
    b.add(box(1.24, 0.05, 0.16, 0.01), "satin", cap, [0, -0.7, 0.06]);
  });
  b.in([x0, y, -0.12 - d], 0, () => {
    b.add(box(w + 0.16, 0.16, d + 0.16, 0.012), "satin", edge ?? cap, [w / 2, -0.165, d / 2]);
    floor(b, w - 0.02, d - 0.02, floorS, floorC, { edge: edge ?? cap, t: 0.1 });
    wall(b, w, h, [], { color, cap, surface });
    left(b, d, 0, () => wall(b, d, h, [], { color, cap, surface }));
    skirting(b, w, "#ffffff", 0.1);
    left(b, d, 0, () => skirting(b, d, "#ffffff", 0.1));
    far(4, () => fn(w, d, h));
  });
}
/** Glass to lean on, along x. */
function balustrade(b, w, metal = "#dfe3ea", surface = "chrome") {
  const n = Math.max(1, Math.round(w / 1.2));
  for (let i = 0; i < n; i++) b.add(box(w / n - 0.05, 0.62, 0.012, 0.003, 1), "glass", "#dff0ff", [(i + 0.5) * (w / n), 0.05, 0], undefined, 1, { quiet: true });
  for (let i = 0; i <= n; i++) b.add(box(0.03, 0.7, 0.03, 0.006), surface, metal, [i * (w / n), 0, 0]);
  b.add(rod(0.02, w + 0.05, 12), surface, metal, [-0.025 + w / 2, 0.71, 0]);
}
/** A roof of clay tiles, w along x, rising by `up` while it goes `d` back; its low edge at the origin. */
function tiled(b, w, d, up, color) {
  const len = Math.hypot(d, up);
  const a = Math.atan2(up, d);
  b.in([0, 0, 0], [a, 0, 0], () => {
    b.add(box(w, 0.06, len, 0.01), "wood", "#6e4a2f", [w / 2, -0.05, -len / 2]);
    const r = dice(31);
    const [cols, rows] = [Math.round(w / 0.19), Math.round(len / 0.27)];
    const g = cyl(0.098, len / rows + 0.05, 0.086, 0.01, 12);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) b.add(g, "matte", shade(color, r.in(-0.055, 0.045)), [(i + 0.5) * (w / cols), 0.0 + j * 0.0015, -j * (len / rows) + 0.03], [-Math.PI / 2, 0, 0]);
    b.add(rod(0.075, w + 0.04, 14), "matte", shade(color, -0.05), [-0.02 + w / 2, 0.06, -len]);
  });
  b.add(box(w + 0.06, 0.07, 0.09, 0.02), "satin", "#fbf6ea", [w / 2, -0.09, 0.07]);
}
/**
 * The plot the last two homes stand on: one piece of ground under the house, the drive, the runway and the centre, so they
 * read as one property. `o`: what stands there. Its top is just under the garden's.
 */
export function plot(b, home, o) {
  const front = home.d + home.front + 0.09;
  const back = -(home.over ?? 0) - 0.75;
  const [lx, rx] = [o.cars ? -0.95 - o.cars * 2.35 : -0.75, home.w + 0.75];
  const y = -0.15;
  const piece = (x0, x1, z0, z1, h = 0) => {
    b.add(box(x1 - x0, 0.12, z1 - z0, 0.012), "grass", home.lawn, [(x0 + x1) / 2, y - 0.12 - h, (z0 + z1) / 2]);
    b.add(box(x1 - x0, 0.2, z1 - z0, 0.012), "matte", home.soil, [(x0 + x1) / 2, y - 0.31 - h, (z0 + z1) / 2]);
  };
  if (home.palms) {
    // Open under the terrace: the pool is sunk in it.
    piece(-0.75, rx, back, home.d);
    piece(-0.75, 0, home.d, front);
    piece(home.w, rx, home.d, front);
  } else piece(-0.75, rx, back, front);
  const carEnd = home.d + 3.3;
  if (o.cars) piece(lx, -0.75, back + 1.2, carEnd);
  const right = o.center ? home.w + 1.55 + o.center + 0.45 : home.w + 5.9;
  if (o.center || o.jet) piece(rx, o.jet ? Math.max(right, home.w + 5.9) : right, o.center ? -2.0 : 3.1, o.jet ? 9.85 : 3.1);
  const d = dice(17);
  // A path of slabs to the drive, and to the centre.
  if (o.center) for (let i = 0; i < 4; i++) b.add(box(0.36, 0.03, 0.8, 0.012), "concrete", "#d9d1c1", [home.w + 0.36 + i * 0.44, y - 0.005, 1.7]);
  if (o.cars) for (const [x, z] of [[lx + 0.4, back + 1.7], [lx + 1.3, back + 1.6]]) b.in([x, y, z], 0, () => bush(b, 0.42, 3 + x));
  // Hedges and trees behind the house and at the ends.
  if (home.palms) {
    b.in([rx - 0.2, y, back + 0.5], 0.4, () => palm(b, { h: 3.3, seed: 12, lean: 0.4 }));
    if (o.center) b.in([right - 0.3, y, -1.4], 2.2, () => palm(b, { h: 2.1, seed: 15, lean: 0.25 }));
  } else {
    b.in([rx - 0.05, y, back + 0.55], 0.4, () => tree(b, { h: 2.3, seed: 8 }));
    if (o.center) b.in([right - 0.5, y, 2.7], 0, () => tree(b, { h: 1.5, seed: 9 }));
  }
  for (let i = 0; i < 4; i++) b.in([rx - 0.32, y, 2.5 + i * 0.62], i, () => bush(b, 0.24, i + 4, home.palms ? "#3f8a4e" : "#4c9148"));
  for (let i = 0; i < 16; i++) b.add(cushion(0.05, 0.022, 0.05, 0.3, 3), "matte", d.of(["#ff8fb0", "#ffffff", "#ffd34d"]), [rx - 0.6 + d.in(0, 0.2), y + 0.02, 0.4 + d.in(0, 4.6)], d.in(0, 3));
  if (!home.palms) return;
  // The beach, and the sea he moors at.
  const [x0, x1] = [-0.75, rx];
  const deep = o.yacht ? 3.5 : 1.25;
  b.add(sheet((u, v) => [x0 + (x1 - x0) * u, y - 0.02 - 0.3 * v * v, front + v * 0.75 + 0.06 * Math.sin(u * 14) * v], 40, 8), "pile", "#ecd6a6", undefined, undefined, 1, { lay: true });
  b.add(box(x1 - x0, 0.22, 0.75, 0.01), "matte", "#cdb07c", [(x0 + x1) / 2, y - 0.52, front + 0.37]);
  b.add(box(x1 - x0, 0.28, deep, 0.03, 3), "water", "#1c86b8", [(x0 + x1) / 2, y - 0.52, front + 0.5 + deep / 2]);
  b.add(sheet((u, v) => [x0 + 0.03 + (x1 - x0 - 0.06) * u, y - 0.236, front + 0.5 + 0.16 * v + 0.05 * Math.sin(u * 23)], 60, 1), "leaf", "#f4fdff", undefined, undefined, 1, { quiet: true });
  b.add(sheet((u, v) => [x0 + 0.03 + (x1 - x0 - 0.06) * u, y - 0.238, front + 0.62 + 0.34 * v + 0.07 * Math.sin(u * 17 + 1)], 60, 1), "leaf", "#63c9dc", undefined, undefined, 1, { quiet: true });
}
/** A grand piano, its keys toward +z, about 1.45 wide and 1.7 deep. */
function piano(b) {
  const c = "#14151b";
  const plan = [[-0.72, 0.72], [0.72, 0.72], [0.72, 0.3], [0.66, 0.02], [0.44, -0.2], [0.3, -0.42], [0.2, -0.72], [0.0, -0.92], [-0.3, -0.98], [-0.6, -0.9], [-0.72, -0.7]];
  const flat = plan.map(([x, z]) => [x, -z]);
  b.add(slab(shape(flat), 0.27, 0.012, 3), "gloss", c, [0, 0.78, 0], [-Math.PI / 2, 0, 0]);
  b.add(slab(shape(flat.map(([x, z]) => [x * 0.93, z * 0.93 + 0.05])), 0.01, 0.002), "gold", "#c99a45", [0, 0.914, 0], [-Math.PI / 2, 0, 0]);
  for (let i = 0; i < 18; i++) b.add(box(0.004, 0.004, 1.0 + 0.3 * (1 - i / 18), 0.001, 1), "metal", "#e8ddc4", [-0.6 + i * 0.05, 0.924, -0.12 - 0.12 * (1 - i / 18)]);
  // The lid, open.
  b.in([-0.72, 0.93, 0], [0, 0, 0.72], () => b.add(slab(shape(flat.filter(([, z]) => z > -0.45).concat([[-0.72, -0.3], [0.72, -0.3]].reverse()).map(([x, z]) => [x + 0.72, z])), 0.022, 0.006), "gloss", c, undefined, [-Math.PI / 2, 0, 0]));
  b.add(rod(0.01, 0.62, 8), "gold", "#d1a65a", [0.02, 1.2, -0.35], [0, 0, Math.PI / 2 + 0.12]);
  // Keys, a music stand.
  b.add(box(1.36, 0.02, 0.2, 0.004), "satin", "#fbfaf5", [0, 0.8, 0.8]);
  b.add(box(1.44, 0.1, 0.24, 0.012), "gloss", c, [0, 0.7, 0.8]);
  for (const s of [-1, 1]) b.add(box(0.05, 0.16, 0.24, 0.012), "gloss", c, [s * 0.7, 0.7, 0.8]);
  for (let i = 0; i < 26; i++) if (![2, 6].includes(i % 7)) b.add(box(0.024, 0.02, 0.12, 0.003, 1), "gloss", "#0c0d11", [-0.64 + i * 0.0515, 0.816, 0.765]);
  b.add(box(0.6, 0.24, 0.016, 0.006), "gloss", c, [0, 0.93, 0.5], [-0.25, 0, 0]);
  b.pic(0.36, 0.2, picOf(180, 100, (x) => ((x.fillStyle = "#fbf8ee"), x.fillRect(0, 0, 180, 100), (x.fillStyle = "#6b6f7a"), [18, 24, 30, 36, 60, 66, 72, 78].forEach((y) => x.fillRect(12, y, 156, 1.6)))), [0, 1.05, 0.485], [-0.25, 0, 0]);
  for (const [x, z] of [[-0.58, 0.55], [0.58, 0.55], [-0.28, -0.7]]) {
    b.add(cyl(0.035, 0.6, 0.055, 0.008, 20), "gloss", c, [x, 0.05, z]);
    b.add(cyl(0.032, 0.045, 0.028, 0.008, 16), "gold", "#d1a65a", [x, 0, z]);
  }
  b.in([0, 0, 1.3], 0, () => {
    b.add(cushion(0.7, 0.09, 0.34, 0.2), "leather", "#1e2029", [0, 0.44, 0]);
    for (const x of [-1, 1]) for (const z of [-1, 1]) b.add(cyl(0.014, 0.45, 0.02, 0.003, 12), "gloss", c, [x * 0.3, 0, z * 0.12]);
  });
}

// ---- the homes -------------------------------------------------------------------------------------------------

const DAY = { sky: { color: "#cfe0ff", power: 1.25 }, key: { from: [0.55, 1, 0.9], color: "#fff3e2", power: 0.95 }, bounce: { floor: "#e8c49c", top: "#eaf0ff", power: 0.42 }, env: 0.5, bloom: 0.45 };

/** Slots: where his things stand; `proud` is how far the panels behind the desk come out of the wall. `desk`/`deco`/`cabinet`/`arcade` are middles on the back wall (x), the others points on the floor. */
export const HOMES = [
  // 0. The bedroom he shares: a clear morning.
  {
    w: 5.7, d: 4.5, h: 2.75,
    mood: { ...DAY, sun: { from: [-1, 0.72, 0.34], color: "#ffe9c4", power: 4.6, size: 0.02 }, exposure: 0.86 },
    lampPower: 0.5,
    slots: { desk: 2.1, deco: [3.12, 4.05], cabinet: 4.55, arcade: 5.3, sofa: { at: [0.5, 0, 3.12], turn: Math.PI / 2, w: 1.5 }, dog: [1.75, 0, 3.85], gym: { at: [4.55, 0, 3.55], turn: 0 }, posters: [4.02, 1.7, 0.8], strip: [], rug: [2.6, 0, 2.55] },
    shell(b) {
      const wallp = paper(0.9, 512, (x, n) => {
        x.fillStyle = "#8fbfe0";
        x.fillRect(0, 0, n, n);
        const r = dice(6);
        for (const [px, py] of [[80, 90], [330, 60], [210, 250], [440, 330], [90, 400], [330, 460]]) {
          x.fillStyle = r() > 0.5 ? "#dff0fb" : "#ffe9a8";
          x.beginPath();
          for (let i = 0; i < 10; i++) {
            const a = (i / 5) * Math.PI + px;
            const q = i % 2 ? 9 : 21;
            x.lineTo(px + Math.sin(a) * q, py - Math.cos(a) * q);
          }
          x.fill();
        }
      });
      floor(b, this.w, this.d, "boards", "#e6b67c", { edge: "#b98452" });
      wall(b, this.w, this.h, [], { surface: wallp, lay: true });
      left(b, this.d, 0, () => wall(b, this.d, this.h, [[1.78, 0.95, 1.25, 1.2]], { surface: wallp, lay: true }));
      // White boards half way up, as in a child's room.
      const wains = (w, gaps = []) => {
        let x = 0;
        for (const [a, z] of [...gaps, [w, w]]) {
          if (a > x) b.add(box(a - x, 0.86, 0.016, 0.002), "satin", "#f8f6f0", [(a + x) / 2, 0, 0.008]);
          x = z;
        }
        for (let i = 0; i * 0.12 < w; i++) b.add(box(0.004, 0.84, 0.004, 0.001, 1), "matte", "#d5d0c4", [i * 0.12, 0, 0.017]);
        b.add(box(w, 0.035, 0.034, 0.01), "satin", "#ffffff", [w / 2, 0.86, 0.017]);
        skirting(b, w, "#ffffff", 0.1);
      };
      b.in([0, 0, 0], 0, () => wains(this.w));
      left(b, this.d, 0, () => wains(this.d));
      left(b, this.d - 1.78, 1.55, () => {
        windowIn(b, 1.25, 1.2, "street");
        drapes(b, 1.25, 1.2, "#ffc94d", { side: 0.34 });
      });
    },
    dress(b, cx, own) {
      b.in([0.06, 0, 0.06], 0, () => bunk(b));
      b.in([0.52, 1.36, 0.85], 0.7, () => teddy(b));
      b.in(this.slots.rug, 0, () => rug(b, 1.9, 1.9, (x, w) => {
        ["#e8584a", "#fdf3e0", "#3f86d8", "#fdf3e0", "#ffc94d"].forEach((c, i) => {
          x.fillStyle = c;
          x.beginPath();
          x.arc(w / 2, w / 2, (w / 2) * (1 - i * 0.19), 0, 7);
          x.fill();
        });
      }, { round: true }));
      // Planets over the beds, a height chart by the corner.
      b.in([2.0, 2.72, 0.75], 0, () => mobile(b));
      b.in([1.13, 0.9, 0.012], 0, () => b.pic(0.17, 1.35, picOf(68, 540, (x, w, h) => {
        x.fillStyle = "#fff3d6";
        x.fillRect(0, 0, w, h);
        x.fillStyle = "#e8584a";
        for (let i = 0; i < 27; i++) x.fillRect(0, i * 20, i % 5 ? 14 : 28, 3);
        [["#3f86d8", 150], ["#4bbf73", 230], ["#3f86d8", 300]].forEach(([c, y]) => ((x.fillStyle = c), x.fillRect(30, y, 34, 6)));
      }), [0, 0.68, 0.006]));
      b.in([(this.slots.deco[0] + this.slots.deco[1]) / 2, 0, 0.02], 0, () => {
        const y = dresser(b, 0.92, 0.82);
        b.in([-0.24, y, 0.2], 0, () => fishTank(b));
        b.in([0.33, y, 0.2], 0, () => cactus(b, 1), 1.4);
      });
      if (!own("trophies")) b.in([this.slots.cabinet, 0, 0.02], 0, () => {
        wardrobe(b, 0.88, 1.92);
        b.in([-0.14, 1.94, 0.26], 0.2, () => carton(b, 0.42, 0.24, 0.32));
        b.in([0.25, 1.94, 0.26], 0, () => gameBall(b, 0.11, "#f2f4f8"));
      });
      if (!own("arcade")) b.in([this.slots.arcade, 0, 0.02], 0, () => toyShelf(b));
      if (!own("sofa")) {
        b.in([0.42, 0, 2.75], Math.PI / 2, () => toyBox(b));
        beanbag(b, "#4bb39a", [0.65, 0, 3.72], 1.9);
      }
      if (!own("gym")) {
        b.in([4.35, 0, 3.3], 0.3, () => track(b));
        b.in([3.4, 0, 3.95], 0.4, () => blocks(b));
        b.in([4.95, 0, 1.55], -0.5, () => scooter(b));
      }
      if (!own("dog")) b.in([1.6, 0, 3.7], 0.9, () => sneakers(b));
      b.in([2.98, 0, 1.35], 0, () => (b.add(ball(0.115, 24), "satin", "#f7f7f5", [0, 0.115, 0]), footballSpots(b, 0.115)));
    },
  },
  // 1. A room of his own: the end of the afternoon.
  {
    w: 6.0, d: 4.7, h: 2.8,
    mood: { sun: { from: [-1, 0.44, 0.24], color: "#ffb870", power: 5.4, size: 0.02 }, sky: { color: "#c4cdf5", power: 1.05 }, key: { from: [0.55, 1, 0.9], color: "#ffe9d2", power: 0.95 }, bounce: { floor: "#d79a72", top: "#cfd5ff", power: 0.42 }, env: 0.45, exposure: 0.94, bloom: 0.55 },
    lampPower: 0.8,
    slots: { desk: 2.62, deco: [3.7, 4.55], cabinet: 5.02, arcade: 5.62, sofa: { at: [0.52, 0, 3.2], turn: Math.PI / 2, w: 1.55 }, dog: [1.8, 0, 4.0], gym: { at: [4.8, 0, 3.7], turn: 0 }, posters: [4.15, 1.75, 0.82], rug: [2.7, 0, 2.55] },
    shell(b, cx) {
      const deep = soft(cx.accent, 0.29, 0.42);
      floor(b, this.w, this.d, "boards", "#c98d56", { edge: "#8a5a36" });
      wall(b, this.w, this.h, [], { color: deep });
      left(b, this.d, 0, () => wall(b, this.d, this.h, [[1.74, 0.95, 1.4, 1.25]], { color: "#ece6da" }));
      // The second colour, a slanted band behind the desk.
      b.add(slab(shape([[1.5, 0], [2.0, 0], [3.35, this.h], [2.85, this.h]]), 0.002, 0), "plaster", soft(cx.accent, 0.42, 0.55), [0, 0, 0.0025]);
      b.add(slab(shape([[2.12, 0], [2.24, 0], [3.59, this.h], [3.47, this.h]]), 0.002, 0), "plaster", "#f2ede2", [0, 0, 0.0025]);
      skirting(b, this.w, "#f4f1ea");
      left(b, this.d, 0, () => skirting(b, this.d, "#f4f1ea"));
      left(b, this.d - 1.74, 1.575, () => {
        windowIn(b, 1.4, 1.25, "evening", { bars: [2, 1] });
        // A blind, half up.
        b.add(box(1.36, 0.06, 0.06, 0.012), "satin", "#f7f3ea", [0, 0.6, 0.03]);
        for (let i = 0; i < 9; i++) b.add(box(1.32, 0.005, 0.045, 0.002), "satin", "#fbf7ee", [0, 0.565 - i * 0.034, 0.03], [0.5, 0, 0]);
        b.add(box(1.32, 0.018, 0.03, 0.006), "satin", "#f7f3ea", [0, 0.25, 0.03]);
      });
    },
    dress(b, cx, own) {
      b.in([0.06, 0, 0.05], 0, () => bed(b, 1.05, 2.05, { quilt: soft(cx.accent, 0.33, 0.55), kind: "stripe", throwColor: "#f1c34f" }));
      b.add(cushion(0.34, 0.13, 0.34, 0.6), "cloth", cx.accent, [0.62, 0.62, 0.5], [Math.PI / 2 - 0.75, 0.2, 0.3]);
      b.in([1.4, 0, 0.03], 0, () => {
        const y = nightstand(b);
        b.in([-0.06, y, 0.2], 0, () => tableLamp(b, { h: 0.4, base: "#e9e4da" }));
        b.in([0.13, y, 0.26], 0.4, () => stack(b, 2, 3, 0.14));
      });
      b.in(this.slots.rug, 0, () => rug(b, 2.1, 1.5, (x, w, h) => {
        x.fillStyle = "#efe7d6";
        x.fillRect(0, 0, w, h);
        const c = soft(cx.accent, 0.38, 0.55);
        for (const [k, t, col] of [[0.12, 0.1, c], [0.27, 0.03, "#e0a63a"], [0.7, 0.03, "#e0a63a"], [0.78, 0.1, c]]) (x.fillStyle = col), x.fillRect(w * k, 0, w * t, h);
      }, { fringe: "#efe7d6" }));
      b.in([(this.slots.deco[0] + this.slots.deco[1]) / 2, 0, 0.02], 0, () => {
        const y = dresser(b, 0.86, 0.78, { body: "#e9dcc4", front: WOODS.oak, cols: 1 });
        b.in([-0.26, y, 0.2], 0, () => leafy(b, { h: 0.34, r: 0.07, n: 7, big: 0.15, cuts: 0, seed: 9 }));
        b.in([0.27, y, 0.2], 0.3, () => stack(b, 3, 5, 0.19));
      });
      if (!own("trophies")) b.in([this.slots.cabinet, 0, 0.02], 0, () => bookcase(b, 0.78, 1.78, 5, { seed: 2 }));
      if (!own("arcade")) b.in([this.slots.arcade, 0, 0.03], 0, () => {
        b.in([-0.05, 0.03, 0.14], [-0.16, 0, 0.05], () => guitar(b, "#c9702f"));
        b.in([0.24, 0.4, 0.09], [-0.12, 0, -0.06], () => skateboard(b, cx.accent));
      });
      if (!own("sofa")) {
        left(b, 3.1, 0, () => radiator(b, 1.05));
        beanbag(b, soft(cx.accent, 0.4, 0.5), [0.75, 0, 3.85], 1.8);
        b.in([0.5, 0, 2.55], 0.9, () => backpack(b, "#d5503f"));
      }
      if (!own("gym")) {
        b.in([5.35, 0, 1.9], -0.2, () => hoop(b));
        b.in([4.9, 0, 3.55], 0.5, () => {
          rug(b, 1.3, 1.3, (x, w) => {
            x.fillStyle = "#33466f";
            x.fillRect(0, 0, w, w);
            x.strokeStyle = "#f2ede2";
            x.lineWidth = 12;
            x.beginPath();
            x.arc(w / 2, w / 2, w * 0.3, 0, 7);
            x.moveTo(w / 2, 0);
            x.lineTo(w / 2, w);
            x.stroke();
          }, { round: true });
          b.in([0.1, 0.018, 0.1], 0.3, () => boardGame(b));
        });
        pouf(b, 0.24, "#e0a63a", [4.2, 0, 4.1]);
      }
      if (!own("dog")) b.in([1.7, 0, 3.75], 0.7, () => sneakers(b, "#f4f5f7"));
    },
  },
  // 2. A small flat over the roofs: a bright grey day.
  {
    w: 6.8, d: 5.0, h: 2.95,
    mood: { sun: { from: [-1, 0.62, 0.3], color: "#ffe2bd", power: 3.6, size: 0.03 }, sky: { color: "#d6e2f7", power: 1.35 }, key: { from: [0.55, 1, 0.9], color: "#fff0dd", power: 0.95 }, bounce: { floor: "#dba87c", top: "#eef2fb", power: 0.4 }, env: 0.5, exposure: 0.88, bloom: 0.5 },
    lampPower: 0.7,
    slots: { desk: 3.35, deco: [4.42, 5.35], cabinet: 5.82, arcade: 6.45, sofa: { at: [0.55, 0, 3.15], turn: Math.PI / 2, w: 1.75 }, dog: [1.9, 0, 4.3], gym: { at: [5.5, 0, 3.95], turn: 0 }, posters: [4.4, 1.8, 0.84], rug: [2.35, 0, 2.95] },
    shell(b) {
      floor(b, this.w, this.d, "boards", "#b7793f", { edge: "#6e4326" });
      wall(b, this.w, this.h, [], { surface: "brick", cap: "#2c2f36" });
      left(b, this.d, 0, () => wall(b, this.d, this.h, [[2.2, 0.85, 2.3, 1.55]], { color: "#ebe6dc", cap: "#2c2f36" }));
      skirting(b, this.w, "#33302e", 0.08);
      left(b, this.d, 0, () => skirting(b, this.d, "#33302e", 0.08));
      left(b, this.d - 2.2, 1.625, () => windowIn(b, 2.3, 1.55, "roofs", { frameColor: "#262a31", bars: [4, 3], t: 0.045 }));
      // Pipes along the bricks.
      b.add(tube([[0, 2.72, 0.07], [4.1, 2.72, 0.07], [4.1, 2.95, 0.07]], 0.024, { soft: false, seg: 10 }), "metal", "#b0683a");
      for (const x of [0.6, 2.2, 3.7]) b.add(box(0.05, 0.075, 0.09, 0.008), "metal", "#5a5f6b", [x, 2.68, 0.045]);
    },
    dress(b, cx, own) {
      // The kitchen in the corner.
      b.in([0.36, 0, 0.02], 0, () => fridge(b, "#e9b44c"));
      b.in([1.5, 0, 0.02], 0, () => {
        const h = counter(b, 1.6);
        b.in([-0.02, h, 0.16], 0.2, () => kettle(b));
        b.in([0.66, h, 0.18], 0, () => bowl(b, 0.11));
        b.add(box(0.26, 0.018, 0.17, 0.006), "wood", WOODS.honey, [0.05, h, 0.42], 0.3);
      });
      b.in([1.5, 1.62, 0.02], 0, () => {
        shelf(b, 1.6, { d: 0.24, color: WOODS.walnut });
        for (let i = 0; i < 4; i++) b.add(lathe([[0, 0], [0.045, 0], [0.048, 0.006], [0.048, 0.11], [0.04, 0.12], [0.04, 0.14], [0, 0.14]], 22, 0.7), "gloss", ["#f4efe4", "#c96f4a", "#f4efe4", "#8fae9d"][i], [-0.66 + i * 0.13, 0, 0.12]);
        for (let i = 0; i < 4; i++) b.add(cyl(0.11, 0.012, 0.115, 0.004), "gloss", "#f7f3ea", [0.0, i * 0.013, 0.12]);
        b.in([0.6, 0, 0.12], 0, () => trailing(b, { drop: 0.42, seed: 5 }));
        for (let i = 0; i < 3; i++) b.in([0.18 + i * 0.09, 0, 0.12], 0.3, () => mug(b, ["#d5503f", "#3f86d8", "#f1c34f"][i]));
        b.add(rod(0.007, 1.4, 8), "metal", "#d8a94a", [0, -0.16, 0.05]);
        [[-0.55, 0.085], [-0.3, 0.07], [-0.08, 0.06]].forEach(([x, r]) => {
          b.add(cyl(r, 0.03, r * 0.95, 0.006), "metal", "#b8703c", [x, -0.35, 0.06], [Math.PI / 2, 0, 0]);
          b.add(box(0.016, 0.13, 0.008, 0.003), "metal", "#b8703c", [x, -0.29, 0.065]);
        });
      });
      b.in(this.slots.rug, 0, () => rug(b, 2.0, 1.75, (x, w, h) => {
        x.fillStyle = "#f3ebda";
        x.fillRect(0, 0, w, h);
        x.strokeStyle = "#3d4a5c";
        x.lineWidth = 5;
        for (let i = -6; i < 12; i++) {
          x.beginPath();
          x.moveTo(i * 64, 0);
          x.lineTo(i * 64 + h, h);
          x.moveTo(i * 64 + h, 0);
          x.lineTo(i * 64, h);
          x.stroke();
        }
      }, { fringe: "#f3ebda" }));
      b.in([2.3, 0.018, 2.95], 0, () => {
        roundTable(b, 0.4, 0.4, WOODS.walnut);
        b.in([-0.1, 0.4, 0.05], 0.4, () => stack(b, 2, 8, 0.22));
        mug(b, "#f1c34f", [0.17, 0.4, 0.12]);
      });
      b.in([(this.slots.deco[0] + this.slots.deco[1]) / 2, 0, 0.02], 0, () => {
        const y = dresser(b, 0.94, 0.74, { body: "#3b4654", front: "#46525f", rows: 2, knob: "#d8a94a" });
        b.in([-0.3, y, 0.2], 0, () => tableLamp(b, { h: 0.36, base: "#d8a94a", on: 0.8 }));
        b.in([0.32, y, 0.2], 0, () => vase(b, 0.17, "#efe6d6"));
      });
      if (!own("trophies")) b.in([this.slots.cabinet, 0, 0.02], 0, () => bookcase(b, 0.8, 1.98, 5, { wood: WOODS.walnut, seed: 5 }));
      if (!own("arcade")) b.in([this.slots.arcade - 0.05, 0, 0.12], 0, () => {
        b.in([0, 0, 0], 0, () => leafy(b, { h: 1.25, r: 0.17, seed: 3, n: 11, big: 0.36, potc: "#c96f4a" }));
      });
      if (!own("sofa")) {
        // A mattress on pallets.
        b.in([0.55, 0, 2.95], Math.PI / 2, () => {
          for (const x of [-0.5, 0.5]) for (let i = 0; i < 5; i++) b.add(box(0.96, 0.02, 0.13, 0.003, 1), "wood", "#caa06a", [x, 0.12, -0.36 + i * 0.18]);
          for (const z of [-0.36, 0, 0.36]) b.add(box(1.96, 0.1, 0.08, 0.004), "wood", "#b88d58", [0, 0.02, z]);
          b.add(cushion(1.95, 0.17, 0.86, 0.1), "cloth", "#8795a8", [0, 0.14, 0]);
          for (const [x, c] of [[-0.7, "#f1c34f"], [-0.25, "#efe6d6"], [0.25, "#c96f4a"], [0.7, "#efe6d6"]]) pillow(b, 0.42, c, [x, 0.36, -0.3], [Math.PI / 2 - 0.45, 0, 0.05]);
        });
      }
      if (!own("gym")) b.in([5.35, 0, 3.55], 0, () => {
        rug(b, 2.0, 2.0, (x, w) => {
          x.fillStyle = "#c26a48";
          x.fillRect(0, 0, w, w);
          x.strokeStyle = "#f3e2c6";
          x.lineWidth = 12;
          for (const k of [0.46, 0.34]) x.beginPath(), x.arc(w / 2, w / 2, w * k, 0, 7), x.stroke();
        }, { round: true });
        roundTable(b, 0.5, 0.74, WOODS.oak);
        b.in([0.05, 0.74, 0], 0, () => bowl(b, 0.14, "#8fae9d"));
        for (const [a, c] of [[0.5, "#d5503f"], [2.7, "#3b6c8c"], [4.5, "#efe6d6"]]) b.in([Math.sin(a) * 0.68, 0.018, Math.cos(a) * 0.68], a + Math.PI, () => chairWood(b, WOODS.honey, c));
        overhead(b, 1.8, 1.6);
      });
      // Plants on the sill, the bike by the door.
      left(b, 1.95, 0.85, () => (b.in([0, 0, 0.06], 0, () => cactus(b, 1), 1.3), b.in([-0.35, 0, 0.06], 0, () => cactus(b, 2), 1.1)));
      b.in([0.32, 0, 4.62], 0, () => blades(b, { h: 0.75, r: 0.13, potc: "#efe6d6" }));
      if (!own("dog")) b.in([1.85, 0, 4.35], 0.05, () => bike(b, cx.accent));
    },
  },
  // 3. The city from high up, at dusk.
  {
    w: 7.6, d: 5.4, h: 3.05,
    mood: { sun: { from: [-1, 0.34, 0.2], color: "#ff9d6a", power: 3.4, size: 0.03 }, sky: { color: "#b3bdf2", power: 1.0 }, key: { from: [0.55, 1, 0.9], color: "#ffe2c4", power: 1.05 }, bounce: { floor: "#b9774f", top: "#bfc6f5", power: 0.42 }, env: 0.5, exposure: 1.0, bloom: 0.7, air: "#6b6f92" },
    lampPower: 1.2,
    slots: { proud: 0.046, desk: 3.1, deco: [4.45, 5.7], cabinet: 6.28, arcade: 7.16, sofa: { at: [0.75, 0, 3.0], turn: Math.PI / 2, w: 2.3 }, dog: [2.3, 0, 4.72], gym: { at: [6.2, 0, 4.2], turn: 0 }, posters: [4.92, 1.75, 0.8], rug: [2.15, 0, 3.0] },
    shell(b) {
      floor(b, this.w, this.d, "bones", "#a86a3c", { edge: "#4e2f1d" });
      const green = "#2f4f47";
      wall(b, this.w, this.h, [], { color: green, cap: "#d1a65a" });
      left(b, this.d, 0, () => wall(b, this.d, this.h, [[3.05, 0.12, 3.8, 2.66]], { color: green, cap: "#d1a65a" }));
      skirting(b, this.w, shade(green, -0.05), 0.12);
      left(b, this.d - 3.05, 1.45, () => {
        windowIn(b, 3.8, 2.66, "city", { frameColor: "#1b1d23", bars: [4, 1], sill: false, t: 0.05, bright: 1.35 });
        b.add(rod(0.012, 4.2, 8), "gold", "#d1a65a", [0, 1.42, 0.1]);
        for (const s of [-1, 1]) b.in([s * 1.83, 1.41, 0.1], 0, () => curtain(b, 0.44, 2.78, "#e9dfcd", { folds: 6 }));
      });
      b.in([3.1, 0, 0], 0, () => slats(b, 2.35, this.h - 0.01, "#a5683a"));
    },
    dress(b, cx, own) {
      b.in(this.slots.rug, 0, () => rug(b, 2.8, 2.5, (x, w, h) => {
        x.fillStyle = "#e6dccb";
        x.fillRect(0, 0, w, h);
        x.strokeStyle = "#c9b99e";
        x.lineWidth = 7;
        for (let i = 0; i < 5; i++) {
          x.beginPath();
          x.ellipse(w * 0.42, h * 0.55, 40 + i * 52, 30 + i * 44, 0.4, 0, 7);
          x.stroke();
        }
      }));
      b.in([2.3, 0.018, 3.0], 0, () => {
        b.add(slab(shape(rrect(0.75, 1.15, 0.37, 12)), 0.045, 0.014, 3), "marble", "#f6f3ee", [0, 0.34, 0], [-Math.PI / 2, 0, 0]);
        for (const z of [-0.3, 0.3]) b.add(cyl(0.13, 0.32, 0.13, 0.01, 34), "wood", WOODS.walnut, [0, 0, z]);
        b.in([0, 0.362, 0.22], 0.4, () => stack(b, 3, 12, 0.26));
        b.in([-0.05, 0.362, -0.24], 0, () => bowl(b, 0.12, "#23262f"));
      });
      if (!own("sofa")) {
        // One good armchair.
        b.in([0.9, 0, 2.6], 1.2, () => armchair(b, "#c9733f"));
        pouf(b, 0.27, "#e6dccb", [1.5, 0.0, 4.05]);
      }
      b.in([0.62, 0, 0.62], 0, () => leafy(b, { h: 1.9, r: 0.24, seed: 7, n: 13, big: 0.5, potc: "#23262f" }));
      b.in([1.6, 0, 1.45], 0.55, () => arcLamp(b, { w: 1.0, h: 1.95 }));
      b.in([(this.slots.deco[0] + this.slots.deco[1]) / 2, 0, 0.02], 0, () => {
        const y = sideboard(b, 1.3, WOODS.walnut);
        b.in([0.34, y, 0.21], 0, () => recordPlayer(b));
        b.in([-0.48, y, 0.2], 0, () => tableLamp(b, { h: 0.42, base: "#23262f", on: 1 }));
      });
      if (!own("trophies")) b.in([this.slots.cabinet, 0, 0.02], 0, () => bookcase(b, 0.92, 2.1, 5, { wood: WOODS.walnut, seed: 11 }));
      if (!own("arcade")) b.in([this.slots.arcade, 0, 0.05], 0, () => barCart(b));
      if (!own("gym")) b.in([6.05, 0, 3.75], 0, () => {
        b.add(slab(shape(rrect(1.7, 0.86, 0.43, 14)), 0.045, 0.014, 3), "wood", WOODS.walnut, [0, 0.735, 0], [-Math.PI / 2, 0, 0]);
        for (const x of [-0.45, 0.45]) b.add(lathe([[0, 0], [0.2, 0], [0.2, 0.012], [0.05, 0.05], [0.04, 0.3], [0.07, 0.72], [0, 0.72]], 34, 1), "satin", "#23262f", [x, 0, 0]);
        b.in([0, 0.757, 0], 0, () => vase(b, 0.22, "#e6dccb"));
        for (const [x, z, a] of [[-0.42, 0.62, Math.PI], [0.42, 0.62, Math.PI], [-0.42, -0.62, 0], [0.42, -0.62, 0]]) b.in([x, 0, z], a, () => chairWood(b, WOODS.dark, "#d9a26b"));
        overhead(b, 1.8, 2.4);
      });
      b.in([7.28, 0, 1.85], 0, () => blades(b, { h: 0.85, r: 0.15, potc: "#e9e4da" }));
    },
  },
  // 4. A house with a garden, at noon.
  {
    w: 8.0, d: 5.6, h: 3.15, front: 3.0, over: 2.7, lawn: "#79b84f", soil: "#7a5236",
    mood: { ...DAY, sun: { from: [-0.86, 0.95, 0.5], color: "#fff0d2", power: 4.4, size: 0.02 }, exposure: 0.84 },
    lampPower: 0.8,
    slots: { desk: 2.6, deco: [5.05, 6.05], cabinet: 6.6, arcade: 7.5, sofa: { at: [0.85, 0, 3.55], turn: Math.PI / 2, w: 2.35 }, dog: [2.55, 0, 4.9], gym: { at: [6.6, 0, 4.4], turn: 0 }, posters: [5.12, 1.8, 0.8], rug: [2.4, 0, 3.5], spa: [6.7, -0.12, 7.25] },
    shell(b) {
      floor(b, this.w, this.d, "boards", "#d8a468", { edge: "#8f6440" });
      wall(b, this.w, this.h, [], { color: "#f1e8d8" });
      left(b, this.d, 0, () => wall(b, this.d, this.h, [[2.85, 0.02, 3.3, 2.5]], { color: "#f1e8d8" }));
      skirting(b, this.w, "#ffffff", 0.14);
      left(b, this.d - 2.85, 1.27, () => {
        windowIn(b, 3.3, 2.5, "garden", { bars: [4, 1], sill: false, t: 0.075 });
        for (const x of [-0.09, 0.09]) b.add(box(0.014, 0.16, 0.03, 0.005), "metal", "#3a3e48", [x, -0.18, -0.02]);
        b.add(box(3.24, 0.035, 0.04, 0.005), "satin", "#f7f5ef", [0, 0.62, -0.07]);
        drapes(b, 3.3, 2.5, "#7fa08c", { side: 0.42, drop: 2.66, rail: "#3a3e48" });
      });
      // Panels low on the wall, beams high.
      for (let i = 0; i < 8; i++) b.add(slab(shape(rrect(0.84, 0.62, 0.01, 1), [rrect(0.78, 0.56, 0.01, 1)]), 0.02, 0.006), "satin", "#fbf6ea", [0.5 + i * 1.0, 0.55, 0.01]);
      b.add(box(this.w, 0.05, 0.04, 0.01), "satin", "#fbf6ea", [this.w / 2, 0.94, 0.02]);
      b.add(box(this.w, 0.16, 0.13, 0.02), "wood", "#9a6a42", [this.w / 2, this.h - 0.17, 0.065]);
      this.garden(b);
      // Upstairs: his bedroom; beside it the roof, with the fire's chimney.
      const x0 = 3.5;
      above(b, this, { x0, x1: this.w, d: 2.7, h: 2.15, color: "#a9bfae", cap: "#fbf6ea", floorS: "boards", floorC: "#c9935a", side: "brick", sideC: "#ffffff", edge: "#f1e8d8" }, (w, d, h) => {
        b.in([1.05, 0, 0.03], 0, () => bed(b, 1.6, 2.02, { wood: WOODS.honey, quilt: "#f3e6cd", kind: "plain", head: 1.1, throwColor: "#c65b46" }));
        for (const [x, s] of [[0.72, 1], [2.98, 3]]) b.in([x, 0, 0.03], 0, () => {
          const y = nightstand(b, WOODS.honey);
          b.in([0, y, 0.2], 0, () => tableLamp(b, { h: 0.38, base: "#7fa08c", on: 0.7 }));
          if (s > 1) b.in([0.13, y, 0.3], 0.4, () => stack(b, 2, s, 0.14));
        });
        b.in([1.85, 1.62, 0], 0, () => frame(b, 1.05, 0.6, ART.shapes(["#f3e6cd", "#c65b46", "#33506e", "#e0a63a", "#23262f"]), { color: WOODS.honey, surface: "wood" }));
        b.in([w - 0.62, 0, 0.02], 0, () => bookcase(b, 0.86, 1.5, 4, { wood: "#f7f3ea", back: "#8fae9d", seed: 23 }));
        b.in([1.85, 0, 1.95], 0, () => rug(b, 2.7, 1.1, (x, rw, rh) => ((x.fillStyle = "#f3e6cd"), x.fillRect(0, 0, rw, rh), (x.strokeStyle = "#7fa08c"), (x.lineWidth = 12), x.strokeRect(26, 26, rw - 52, rh - 52)), { fringe: "#f3e6cd" }));
        b.in([w - 0.55, 0, 1.75], -0.5, () => armchair(b, "#c65b46"), 0.85);
        b.in([0.32, 0, 1.55], 0, () => leafy(b, { h: 1.0, r: 0.15, seed: 13, n: 9, big: 0.3, potc: "#c96f4a" }));
        for (let i = 0; i <= 38; i++) b.add(cyl(0.011, 0.56, 0.011, 0.002, 8), "satin", "#fbf6ea", [0.03 + i * ((w - 0.06) / 38), 0, d - 0.03]);
        b.add(box(w, 0.05, 0.07, 0.014), "wood", WOODS.honey, [w / 2, 0.56, d - 0.03], undefined, 1, { along: 0 });
        b.add(box(w + 0.3, 0.09, 0.32, 0.014), "wood", "#9a6a42", [w / 2, h + 0.03, 0.02], undefined, 1, { along: 0 });
        b.light("#ffd9a8", 1.6, 4, [w / 2, h - 0.3, 1.2]);
      });
      b.in([-0.1, this.h + 0.1, 0.0], 0, () => tiled(b, x0 - 0.02, 2.75, 1.5, "#b9573a"));
      b.in([1.4, this.h + 0.35, -1.75], 0, () => {
        b.add(box(0.62, 1.55, 0.5, 0.01), "brick", "#ffffff");
        b.add(box(0.74, 0.09, 0.62, 0.014), "concrete", "#d6ccb8", [0, 1.55, 0]);
        for (const x of [-0.15, 0.15]) b.add(cyl(0.085, 0.2, 0.075, 0.012, 20), "matte", "#b9573a", [x, 1.64, 0]);
      });
    },
    garden(b) {
      const [w, z0, dz] = [this.w, this.d + 0.09, this.front];
      const y = -0.12;
      b.add(box(w + 0.17, 0.12, dz, 0.012), "grass", "#79b84f", [w / 2 - 0.07, y - 0.12, z0 + dz / 2]);
      b.add(box(w + 0.17, 0.16, dz, 0.012), "matte", "#7a5236", [w / 2 - 0.07, y - 0.26, z0 + dz / 2]);
      // A terrace by the room, then a path.
      b.add(box(w + 0.1, 0.05, 0.75, 0.01), "concrete", "#e3dac8", [w / 2 - 0.07, y - 0.01, z0 + 0.38]);
      const r = dice(8);
      for (let i = 0; i < 6; i++) b.add(slab(shape(Array.from({ length: 9 }, (_, k) => [Math.cos((k / 9) * TAU) * r.in(0.21, 0.28), Math.sin((k / 9) * TAU) * r.in(0.17, 0.23)])), 0.05, 0.014, 3), "concrete", "#d6ccb8", [3.6 + Math.sin(i * 0.9) * 0.22, y + 0.008, z0 + 0.98 + i * 0.38], [-Math.PI / 2, 0, i]);
      // A white fence at the end, a hedge at the side.
      for (let i = 0; i < Math.floor(w / 0.17); i++) {
        const x = 0.05 + i * 0.17;
        if (x > 3.0 && x < 4.2) continue;
        b.add(slab(shape([[-0.045, 0], [0.045, 0], [0.045, 0.42], [0, 0.49], [-0.045, 0.42]]), 0.022, 0.005), "satin", "#fbf9f3", [x, y, z0 + dz - 0.08]);
      }
      for (const [a, c] of [[0, 3.0], [4.2, w]]) for (const h of [0.12, 0.3]) b.add(box(c - a, 0.045, 0.02, 0.005), "satin", "#fbf9f3", [(a + c) / 2, y + h, z0 + dz - 0.105]);
      for (let i = 0; i < 6; i++) b.in([0.18, y, z0 + 0.95 + i * 0.34], i, () => bush(b, 0.33, i + 2));
    },
    dress(b, cx, own) {
      const g = this.d + 0.09;
      b.in([1.35, -0.12, g + 1.55], 0.4, () => tree(b, { h: 2.5 }));
      // The swing on it, flowers, the grill.
      const d = dice(12);
      for (let i = 0; i < 46; i++) {
        const [x, z] = [d.in(0.6, 3.0), g + d.in(2.35, 2.82)];
        b.add(cyl(0.003, 0.1, 0.002, 0.0005, 5), "matte", "#4e8a3a", [x, -0.12, z]);
        b.add(cushion(0.045, 0.02, 0.045, 0.3, 3), "matte", d.of(["#ff8fb0", "#ffffff", "#ffd34d", "#b48cf0", "#ff6a5a"]), [x, -0.03 + d.in(-0.02, 0.03), z], d.in(0, 3));
      }
      if (!own("spa")) {
        b.in([5.35, -0.12, g + 1.55], 0.3, () => grill(b));
        b.in([6.9, -0.12, g + 1.65], 0, () => picnic(b));
      } else b.in([4.75, -0.12, g + 1.9], 0.3, () => grill(b));
      b.in([4.95, -0.12, g + 2.25], 0, () => (b.add(ball(0.12, 24), "satin", "#f7f7f5", [0, 0.12, 0]), footballSpots(b, 0.12)));

      b.in(this.slots.rug, 0, () => rug(b, 3.1, 2.6, (x, w, h) => {
        x.fillStyle = "#c65b46";
        x.fillRect(0, 0, w, h);
        x.fillStyle = "#f3e6cd";
        x.fillRect(26, 26, w - 52, h - 52);
        x.fillStyle = "#33506e";
        x.fillRect(40, 40, w - 80, h - 80);
        x.fillStyle = "#c65b46";
        x.fillRect(74, 74, w - 148, h - 148);
        x.fillStyle = "#f3e6cd";
        for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
          x.save();
          x.translate(110 + (i * (w - 220)) / 4, 106 + (j * (h - 212)) / 3);
          x.rotate(Math.PI / 4);
          x.fillRect(-15, -15, 30, 30);
          x.fillStyle = "#33506e";
          x.fillRect(-7, -7, 14, 14);
          x.fillStyle = "#f3e6cd";
          x.restore();
        }
      }, { fringe: "#f3e6cd" }));
      b.in([2.5, 0.018, 3.5], 0, () => {
        b.add(box(0.75, 0.045, 1.2, 0.012), "wood", WOODS.honey, [0, 0.38, 0]);
        b.add(box(0.66, 0.025, 1.08, 0.008), "wood", WOODS.honey, [0, 0.13, 0]);
        for (const x of [-1, 1]) for (const z of [-1, 1]) b.add(box(0.06, 0.38, 0.06, 0.008), "wood", WOODS.honey, [x * 0.33, 0, z * 0.55], undefined, 1, { along: 1 });
        b.in([0, 0.425, -0.25], 0, () => vase(b, 0.17, "#ffffff"));
        b.in([0.04, 0.425, 0.28], 0.3, () => stack(b, 3, 6, 0.26));
        b.in([-0.02, 0.155, 0.1], 0.1, () => stack(b, 4, 16, 0.3));
      });
      if (!own("sofa")) {
        b.in([0.95, 0, 2.95], 1.25, () => armchair(b, "#7fa08c"));
        b.in([0.95, 0, 4.25], 1.85, () => armchair(b, "#7fa08c"));
      }
      b.in([0.5, 0, 0.55], 0, () => leafy(b, { h: 1.7, r: 0.22, seed: 7, n: 12, big: 0.46, potc: "#c96f4a" }));
      b.in([1.15, 0, 0.5], 0, () => floorLamp(b, { h: 1.6 }));
      // The fireplace between the desk and the gallery.
      b.in([4.42, 0, 0], 0, () => fireplace(b));
      b.in([(this.slots.deco[0] + this.slots.deco[1]) / 2 + 0.08, 0, 0.02], 0, () => {
        const y = sideboard(b, 0.95, WOODS.honey);
        b.in([-0.28, y, 0.2], 0, () => leafy(b, { h: 0.34, r: 0.07, n: 7, big: 0.16, cuts: 0, seed: 4 }));
        b.in([0.26, y, 0.2], 0, () => stack(b, 3, 5, 0.2));
      });
      if (!own("trophies")) b.in([this.slots.cabinet + 0.02, 0, 0.02], 0, () => bookcase(b, 0.92, 2.2, 6, { wood: "#f7f3ea", back: "#8fae9d", seed: 14 }));
      if (!own("arcade")) b.in([this.slots.arcade, 0, 0.05], 0, () => {
        b.in([0, 0, 0.35], -0.35, () => armchair(b, "#c65b46"), 0.92);
        b.in([0.02, 1.95, 0], 0, () => frame(b, 0.62, 0.82, ART.shapes(["#f3e6cd", "#c65b46", "#33506e", "#e0a63a", "#23262f"]), { color: WOODS.honey, surface: "wood" }));
      });
      if (!own("gym")) b.in([6.5, 0, 4.15], 0, () => {
        b.add(box(1.85, 0.05, 0.92, 0.014), "wood", WOODS.honey, [0, 0.7, 0]);
        for (const x of [-1, 1]) for (const z of [-1, 1]) b.add(cyl(0.028, 0.7, 0.04, 0.004), "wood", "#f7f3ea", [x * 0.8, 0, z * 0.36]);
        b.in([0, 0.75, 0], 0, () => vase(b, 0.24, "#7fa08c"));
        b.in([-0.5, 0.75, 0.1], 0, () => bowl(b, 0.15));
        for (const [x, z, a] of [[-0.48, 0.68, Math.PI], [0.48, 0.68, Math.PI], [-0.48, -0.68, 0], [0.48, -0.68, 0]]) b.in([x, 0, z], a, () => chairWood(b, "#f7f3ea", "#c65b46"));
        overhead(b, 1.85, 1.6);
      });
      b.in([7.72, 0, 2.2], 0, () => blades(b, { h: 0.9, r: 0.16, potc: "#ffffff" }));
    },
  },
  // 5. By the sea, as the sun goes down.
  {
    w: 8.8, d: 5.9, h: 3.3, front: 3.6, over: 3.1, lawn: "#5f9f52", soil: "#cbb890", palms: true,
    mood: { sun: { from: [-1, 0.4, 0.3], color: "#ffb27a", power: 5.0, size: 0.025 }, sky: { color: "#cfcdf5", power: 1.2 }, key: { from: [0.55, 1, 0.9], color: "#fff0df", power: 1.05 }, bounce: { floor: "#e8bf9c", top: "#dcdcff", power: 0.42 }, env: 0.55, exposure: 0.76, bloom: 0.6, warm: "#ffd2a0" },
    lampPower: 1,
    slots: { proud: 0.04, desk: 3.5, deco: [5.1, 6.45], cabinet: 7.12, arcade: 8.2, sofa: { at: [1.0, 0, 3.35], turn: Math.PI / 2, w: 2.5 }, dog: [2.9, 0, 5.2], gym: { at: [7.3, 0, 4.6], turn: 0 }, posters: [5.42, 1.75, 0.76], rug: [2.7, 0, 3.4], spa: [7.55, -0.14, 7.85] },
    shell(b) {
      floor(b, this.w, this.d, "marble", "#cdbb9f", { edge: "#b59c78" });
      // Large tiles.
      for (let i = 1; i * 1.1 < this.w; i++) b.add(box(0.008, 0.002, this.d, 0.0005, 1), "matte", "#a89474", [i * 1.1, -0.0005, this.d / 2], undefined, 1, { quiet: true });
      for (let i = 1; i * 1.1 < this.d; i++) b.add(box(this.w, 0.002, 0.008, 0.0005, 1), "matte", "#a89474", [this.w / 2, -0.0005, i * 1.1], undefined, 1, { quiet: true });
      wall(b, this.w, this.h, [], { color: "#d9cbb4", cap: "#ffffff" });
      left(b, this.d, 0, () => wall(b, this.d, this.h, [[3.25, 0.03, 4.3, 2.95]], { color: "#d9cbb4", cap: "#ffffff" }));
      left(b, this.d - 3.25, 1.505, () => {
        windowIn(b, 4.3, 2.95, "sea", { frameColor: "#e9e2d4", bars: [4, 1], sill: false, t: 0.05, bright: 1.4, surface: "metal" });
        for (const s of [-1, 1]) b.in([s * 2.1, 1.55, 0.12], 0, () => curtain(b, 0.5, 3.0, "#ffffff", { folds: 6 }));
      });
      // Walnut behind the desk, with light at its edges.
      b.in([3.5, 0, 0], 0, () => {
        for (let i = 0; i < 4; i++) b.add(box(0.635, this.h - 0.01, 0.035, 0.008), "wood", mix(WOODS.walnut, "#a5683a", (i % 2) * 0.25), [-0.96 + i * 0.64, 0, 0.018], undefined, 1, { along: 1, shift: i * 0.7 });
        for (let i = 0; i < 3; i++) b.add(box(0.008, this.h - 0.01, 0.04, 0.002), "gold", "#d1a65a", [-0.64 + i * 0.64, 0, 0.02]);
        for (const s of [-1, 1]) {
          b.add(box(0.012, this.h - 0.02, 0.012, 0.003, 1), "glow", "#ffd9a6", [s * 1.29, 0, 0.012]);
          b.halo([0.8, this.h], "#ffcf98", 0.3, [s * 1.36, this.h / 2, 0.006]);
        }
      });
      this.terrace(b);
      // Upstairs: the suite, and a terrace on the roof beside it.
      const x0 = 3.7;
      above(b, this, { x0, x1: this.w, d: 3.1, h: 2.5, color: "#e6dac5", cap: "#ffffff", floorS: "bones", floorC: "#a5683a", side: "plaster", sideC: "#f1ebe0", edge: "#ffffff" }, (w, d, h) => {
        // Walnut to the ceiling behind the bed, light at its edges.
        for (let i = 0; i < 5; i++) b.add(box(0.575, h - 0.02, 0.035, 0.008), "wood", mix(WOODS.walnut, "#a5683a", (i % 2) * 0.25), [0.86 + i * 0.58, 0, 0.018], undefined, 1, { along: 1, shift: i * 0.7 });
        for (const x of [0.56, 3.48]) b.add(box(0.014, h - 0.03, 0.02, 0.003, 1), "glow", "#ffd9a6", [x, 0, 0.016]);
        b.in([1.02, 0, 0.04], 0, () => bed(b, 2.0, 2.1, { wood: "#d9cbb4", quilt: "#fbf8f1", kind: "plain", head: 1.15, throwColor: "#c98f62" }));
        for (const x of [0.76, 3.3]) b.in([x, 0, 0.04], 0, () => {
          const y = nightstand(b, WOODS.walnut);
          b.in([0, y, 0.2], 0, () => tableLamp(b, { h: 0.44, base: "#d1a65a", on: 0.8 }));
        });
        b.in([2.02, 1.78, 0.037], 0, () => frame(b, 1.5, 0.62, ART.shapes(["#efe6d8", "#c98f62", "#23262f", "#d1a65a", "#7a4a2c"]), { color: "#d1a65a", surface: "gold", mat: 0 }));
        b.in([w - 0.82, 0, 0.02], 0, () => {
          // A wall of clothes behind glass, lit.
          b.add(box(1.3, 2.05, 0.08, 0.01), "wood", WOODS.walnut, [0, 0, 0.04], undefined, 1, { along: 1 });
          for (const x of [-0.64, 0, 0.64]) b.add(box(0.03, 2.05, 0.46, 0.006), "wood", WOODS.walnut, [x, 0, 0.25], undefined, 1, { along: 1 });
          for (const y of [0, 0.42, 2.02]) b.add(box(1.3, 0.03, 0.46, 0.006), "wood", WOODS.walnut, [0, y, 0.25]);
          const cl = dice(41);
          for (const x of [-0.32, 0.32]) {
            b.add(rod(0.01, 0.6, 8), "gold", "#d1a65a", [x, 1.86, 0.26]);
            b.add(box(0.58, 0.012, 0.02, 0.003, 1), "glow", "#ffe1b5", [x, 2.0, 0.42]);
            for (let i = 0; i < 9; i++) b.add(cushion(0.045, 0.78, 0.34, 0.05, 4), "cloth", cl.of(["#23262f", "#f4f1ea", "#33506e", "#c98f62", "#7a8794", "#2f5fa8"]), [x - 0.24 + i * 0.06, 1.04, 0.25], cl.in(-0.05, 0.05));
          }
          for (let i = 0; i < 4; i++) b.in([-0.48 + i * 0.32, 0.03, 0.3], 0, () => sneakers(b, ["#e8483c", "#f4f5f7", "#2f5fa8", "#d1a65a"][i]), 0.9);
        });
        b.in([2.02, 0, 2.2], 0, () => rug(b, 3.2, 1.25, (x, rw, rh) => ((x.fillStyle = "#efe6d8"), x.fillRect(0, 0, rw, rh), (x.fillStyle = "#e0cfb4"), x.beginPath(), x.ellipse(rw * 0.4, rh * 0.5, rw * 0.3, rh * 0.3, 0.2, 0, 7), x.fill())));
        b.in([w - 0.62, 0, 2.15], -0.6, () => armchair(b, "#c98f62"), 0.9);
        b.in([0.35, 0, 1.2], 0, () => leafy(b, { h: 1.3, r: 0.18, seed: 17, n: 10, big: 0.36, potc: "#ffffff" }));
        b.in([0.03, 0, d - 0.04], 0, () => balustrade(b, w - 0.06, "#d1a65a", "gold"));
        b.add(box(w + 0.5, 0.14, 0.5, 0.012), "satin", "#ffffff", [w / 2, h + 0.03, 0.06]);
        b.add(box(w + 0.44, 0.012, 0.02, 0.003, 1), "glow", "#ffdca8", [w / 2, h + 0.03, 0.3]);
        b.light("#ffd9a8", 2.2, 4.5, [w / 2, h - 0.3, 1.4]);
      });
      b.in([0, this.h + 0.05, -3.2], 0, () => {
        const w = x0 - 0.2;
        b.add(box(w + 0.1, 0.1, 3.2, 0.012), "boards", "#c98f5e", [w / 2, 0, 1.55], undefined, 1, { along: 0 });
        b.in([0.05, 0.1, 3.08], 0, () => balustrade(b, w - 0.05, "#d1a65a", "gold"));
        b.in([0.03, 0.1, 3.08], Math.PI / 2, () => balustrade(b, 2.95, "#d1a65a", "gold"));
        // Low sofas round a bowl of fire.
        b.in([1.75, 0.1, 1.7], 0, () => {
          b.add(cyl(0.36, 0.3, 0.42, 0.02, 40), "concrete", "#8d8a86");
          b.add(cyl(0.34, 0.02, 0.34, 0.004, 36), "matte", "#2a211c", [0, 0.295, 0]);
          const f = dice(6);
          for (let i = 0; i < 9; i++) b.add(cyl(0.05, f.in(0.12, 0.3), 0.004, 0.002, 10), "glow", f.of(["#ff8a2e", "#ffb347", "#ffd98a"]), [f.in(-0.17, 0.17), 0.3, f.in(-0.17, 0.17)]);
          b.halo(1.1, "#ff9a4a", 0.5, [0, 0.45, 0.2]);
          b.light("#ff9a4a", 1.4, 3, [0, 0.7, 0]);
        });
        const couch = (len) => {
          b.add(box(len, 0.16, 0.7, 0.02), "wood", WOODS.walnut, [0, 0.03, 0]);
          b.add(cushion(len - 0.04, 0.17, 0.66, 0.08), "cloth", "#fbf8f1", [0, 0.18, 0.02]);
          b.add(cushion(len - 0.04, 0.34, 0.16, 0.06), "cloth", "#fbf8f1", [0, 0.3, -0.28]);
          for (const x of [-0.32, 0.34]) pillow(b, 0.34, x < 0 ? "#c98f62" : "#33506e", [x * len, 0.46, -0.12], [Math.PI / 2 - 0.4, 0, 0]);
        };
        b.in([1.75, 0.1, 0.5], 0, () => couch(1.9));
        b.in([0.5, 0.1, 1.75], Math.PI / 2, () => couch(1.4));
        b.in([3.05, 0.1, 0.4], 0, () => leafy(b, { h: 1.2, r: 0.18, seed: 19, n: 11, big: 0.36, potc: "#ffffff" }));
        b.in([0.42, 0.1, 0.42], 0, () => blades(b, { h: 0.9, r: 0.17, potc: "#ffffff" }));
      });
    },
    terrace(b) {
      const [w, z0, dz] = [this.w, this.d + 0.09, this.front];
      const y = -0.14;
      const [px, pz, pw, pd] = [2.9, z0 + 2.0, 4.3, 1.9];
      // Boards around the pool.
      const deck = (x0, x1, a, c) => b.add(box(x1 - x0, 0.1, c - a, 0.006), "boards", "#d9a873", [(x0 + x1) / 2, y - 0.1, (a + c) / 2], undefined, 1, { along: 0 });
      deck(-0.15, w + 0.02, z0, pz - pd / 2);
      deck(-0.15, w + 0.02, pz + pd / 2, z0 + dz);
      deck(-0.15, px - pw / 2, pz - pd / 2, pz + pd / 2);
      deck(px + pw / 2, w + 0.02, pz - pd / 2, pz + pd / 2);
      b.add(box(w + 0.17, 0.3, dz, 0.012), "concrete", "#e8dfcf", [w / 2 - 0.07, y - 0.4, z0 + dz / 2]);
      b.add(slab(shape(rrect(pw + 0.16, pd + 0.16, 0.06), [rrect(pw, pd, 0.04)]), 0.06, 0.012), "marble", "#ffffff", [px, y - 0.012, pz], [-Math.PI / 2, 0, 0]);
      const tiles = paper(0.5, 256, (x, n) => {
        x.fillStyle = "#35b9cf";
        x.fillRect(0, 0, n, n);
        const r = dice(3);
        for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) (x.fillStyle = `hsl(${187 + r() * 9} 62% ${50 + r() * 14}%)`), x.fillRect(i * 32 + 1, j * 32 + 1, 30, 30);
      });
      b.add(box(pw, 0.01, pd, 0.001, 1), tiles, "#fff", [px, y - 0.09, pz], undefined, 1, { lay: true });
      // The light the water draws on the bottom.
      const c = canvas(512, 256);
      const x = c.getContext("2d");
      x.strokeStyle = "#ffffff";
      const r = dice(9);
      for (let i = 0; i < 70; i++) {
        x.lineWidth = r.in(1.5, 4);
        x.globalAlpha = r.in(0.25, 0.8);
        x.beginPath();
        const [qx, qy] = [r() * 512, r() * 256];
        x.moveTo(qx, qy);
        x.bezierCurveTo(qx + r.in(-40, 40), qy + r.in(-24, 24), qx + r.in(-60, 60), qy + r.in(-34, 34), qx + r.in(-80, 80), qy + r.in(-44, 44));
        x.stroke();
      }
      b.pic(pw, pd, picture(c, { add: 0.42 }), [px, y - 0.083, pz], [-Math.PI / 2, 0, 0]);
      b.add(box(pw - 0.01, 0.004, pd - 0.01, 0.001, 1), "smoke", "#8ff0ff", [px, y - 0.035, pz], undefined, 1, { quiet: true });
      for (const k of [-1.4, 0, 1.4]) b.halo(0.9, "#7ff5ff", 0.4, [px + k, y - 0.03, pz - pd / 2 + 0.3], [-Math.PI / 2, 0, 0]);
      for (const s of [-1, 1]) b.add(tube([[px + pw / 2 - 0.12, y - 0.1, pz + s * 0.2], [px + pw / 2 - 0.12, y + 0.42, pz + s * 0.2], [px + pw / 2 + 0.25, y + 0.42, pz + s * 0.2], [px + pw / 2 + 0.25, y - 0.02, pz + s * 0.2]], 0.017, { soft: false, seg: 8 }), "chrome", "#e3e7ee");
      // Lamps set in the boards.
      for (let i = 0; i < 9; i++) b.add(cyl(0.035, 0.006, 0.035, 0.002, 18), "glow", "#ffdca8", [0.4 + i * 1.0, y, z0 + dz - 0.16]);
    },
    dress(b, cx, own) {
      const g = this.d + 0.09;
      const y = -0.14;
      b.in([0.35, y, g + 0.55], 0.3, () => palm(b, { h: 3.0, seed: 4, lean: 0.35 }));
      b.in([0.3, y, g + 3.2], 2.4, () => palm(b, { h: 2.2, seed: 9, lean: 0.3 }));
      if (!own("spa")) for (const [x, a] of [[6.1, 0], [7.0, 0]]) b.in([x, y, g + 1.75], a, () => lounger(b, "#fbf8f1"));
      else b.in([5.75, y, g + 1.75], 0, () => lounger(b, "#fbf8f1"));
      if (!own("spa")) b.in([8.05, y, g + 1.4], 0, () => parasol(b, "#fbf8f1", cx.accent));
      b.in([3.6, y - 0.03, g + 2.25], 0, () => {
        b.add(ring(0.3, 0.095, 46, 12), "gloss", "#ff7a5a", [0, 0.05, 0]);
        for (let i = 0; i < 4; i++) b.add(lathe(Array.from({ length: 13 }, (_, k) => [0.3 + Math.sin((k / 12) * TAU) * 0.0975, -Math.cos((k / 12) * TAU) * 0.0975]), 8, 1.2, 0.5), "gloss", "#ffffff", [0, 0.05, 0], i * (Math.PI / 2));
      });

      b.in(this.slots.rug, 0, () => rug(b, 3.3, 3.0, (x, w, h) => {
        x.fillStyle = "#efe6d8";
        x.fillRect(0, 0, w, h);
        x.fillStyle = "#e0cfb4";
        x.beginPath();
        x.ellipse(w * 0.35, h * 0.4, w * 0.3, h * 0.26, 0.5, 0, 7);
        x.fill();
        x.fillStyle = "#cfa57c";
        x.beginPath();
        x.ellipse(w * 0.68, h * 0.66, w * 0.22, h * 0.2, -0.4, 0, 7);
        x.fill();
      }));
      b.in([2.75, 0.018, 3.35], 0, () => {
        b.add(slab(shape(rrect(0.95, 1.3, 0.3, 12)), 0.07, 0.02, 3), "marble", "#ffffff", [0, 0.36, 0], [-Math.PI / 2, 0, 0]);
        b.add(slab(shape(rrect(0.6, 0.95, 0.2, 10)), 0.32, 0.012, 3), "marble", "#efe6d8", [0, 0.165, 0], [-Math.PI / 2, 0, 0]);
        b.in([0.1, 0.395, 0.3], 0.3, () => stack(b, 3, 9, 0.28));
        b.in([-0.05, 0.395, -0.3], 0, () => vase(b, 0.2, "#c98f62", "#e6cf9f"));
      });
      if (!own("sofa")) {
        b.in([1.05, 0, 2.6], 1.2, () => armchair(b, "#f6f1e8"));
        b.in([1.05, 0, 4.15], 1.9, () => armchair(b, "#f6f1e8"));
      }
      b.in([0.75, 0, 0.75], 0, () => leafy(b, { h: 2.2, r: 0.28, seed: 7, n: 14, big: 0.56, potc: "#ffffff" }));
      b.in([2.75, 0, 3.35], 0, () => overhead(b, 2.15, 2.6, "#ffdcae", 4.6));
      b.in([(this.slots.deco[0] + this.slots.deco[1]) / 2, 0, 0.02], 0, () => {
        const h = sideboard(b, 1.4, "#f6f1e8", true);
        b.in([-0.52, h, 0.21], 0, () => tableLamp(b, { h: 0.44, base: "#d1a65a", on: 0.8 }));
        b.in([0.5, h, 0.21], 0, () => vase(b, 0.2, "#c98f62"));
      });
      if (!own("trophies")) b.in([this.slots.cabinet, 0, 0.02], 0, () => {
        // A piece on a plinth, under its own light.
        b.add(box(0.46, 1.0, 0.4, 0.01), "marble", "#ffffff", [0, 0, 0.22]);
        b.in([0, 1.0, 0.22], 0.5, () => sculpture(b));
        b.halo([0.9, 1.6], "#ffdcae", 0.3, [0, 1.6, 0.004]);
      });
      b.in([5.7, 0, 2.75], -0.55, () => piano(b));
      if (!own("arcade")) b.in([this.slots.arcade, 0, 0.05], 0, () => barCart(b));
      if (!own("gym")) b.in([7.1, 0, 4.2], 0, () => {
        b.add(slab(shape(rrect(2.0, 0.95, 0.47, 14)), 0.06, 0.02, 3), "marble", "#ffffff", [0, 0.72, 0], [-Math.PI / 2, 0, 0]);
        for (const x of [-0.5, 0.5]) b.add(cyl(0.2, 0.69, 0.14, 0.012, 34), "gold", "#d1a65a", [x, 0, 0]);
        b.in([0, 0.75, 0], 0, () => vase(b, 0.26, "#ffffff", "#e6cf9f"));
        for (const [x, z, a] of [[-0.5, 0.72, Math.PI], [0.5, 0.72, Math.PI], [-0.5, -0.72, 0], [0.5, -0.72, 0]]) b.in([x, 0, z], a, () => chairWood(b, "#d9b48a", "#ffffff"));
      });
      b.in([8.45, 0, 2.3], 0, () => blades(b, { h: 1.0, r: 0.18, potc: "#d1a65a" }));
    },
  },
];

// ---- the smaller things --------------------------------------------------------------------------------------------

function teddy(b) {
  const f = (x0, y, z) => {
    const x = Math.abs(x0);
    let d = sd.egg(x, y - 0.09, z, 0.075, 0.09, 0.066);
    d = sd.or(d, sd.egg(x, y - 0.215, z - 0.012, 0.066, 0.06, 0.06), 0.018);
    d = sd.or(d, sd.egg(x, y - 0.198, z - 0.062, 0.03, 0.024, 0.024), 0.012);
    d = sd.or(d, sd.egg(x - 0.048, y - 0.268, z - 0.005, 0.024, 0.024, 0.014), 0.008);
    d = sd.or(d, sd.cap(x, y, z, [0.055, 0.14, 0.012], [0.1, 0.075, 0.045], 0.026, 0.024), 0.012);
    return sd.or(d, sd.cap(x, y, z, [0.045, 0.03, 0.03], [0.066, 0.026, 0.1], 0.03, 0.029), 0.012);
  };
  b.add(solid("teddy", f, [-0.14, -0.01, -0.08], [0.14, 0.3, 0.14], 0.0125), "fur", "#b9804a");
  for (const s of [-1, 1]) b.add(ball(0.0075, 10), "gloss", INK, [s * 0.024, 0.228, 0.068]);
  b.add(ball(0.009, 10), "gloss", INK, [0, 0.206, 0.086]);
  b.add(ring(0.055, 0.009, 26, 6), "cloth", "#d5503f", [0, 0.163, 0.006]);
}
function mobile(b) {
  b.add(rod(0.005, 0.7, 6), "wood", WOODS.pine, [0, -0.2, 0]);
  b.add(rod(0.005, 0.7, 6), "wood", WOODS.pine, [0, -0.2, 0], Math.PI / 2);
  b.add(cyl(0.002, 0.2), "matte", "#fff", [0, -0.2, 0]);
  const p = (x, z, drop, r, c, rings) => {
    b.add(cyl(0.0014, drop, 0.0014, 0.0002, 4), "matte", "#ffffff", [x, -0.2 - drop, z]);
    b.add(ball(r, 20), "matte", c, [x, -0.2 - drop - r, z]);
    if (rings) b.add(ring(r * 1.5, r * 0.13, 34, 6), "matte", rings, [x, -0.2 - drop - r, z], [0.35, 0, 0.25], [1, 0.3, 1]);
  };
  p(0.33, 0, 0.16, 0.055, "#e8b04a", "#f6dba0");
  p(-0.33, 0, 0.24, 0.045, "#d5603f");
  p(0, 0.33, 0.12, 0.042, "#4a90d8");
  p(0, -0.33, 0.2, 0.034, "#8fce8a");
  p(0, 0, 0.3, 0.07, "#ffd34d");
}
function fishTank(b) {
  b.add(box(0.36, 0.02, 0.22, 0.004), "satin", INK);
  b.add(box(0.35, 0.03, 0.21, 0.003), "pile", "#e9c98a", [0, 0.02, 0]);
  b.add(box(0.345, 0.17, 0.205, 0.002, 1), "smoke", "#6fd3f0", [0, 0.03, 0], undefined, 1, { quiet: true });
  b.add(box(0.36, 0.23, 0.22, 0.002, 1), "glass", "#dff4ff", [0, 0.02, 0], undefined, 1, { quiet: true });
  b.add(box(0.36, 0.024, 0.22, 0.005), "satin", INK, [0, 0.245, 0]);
  b.add(box(0.3, 0.004, 0.14, 0.001, 1), "glow", "#dff4ff", [0, 0.242, 0]);
  for (const [x, y, z, c, s] of [[-0.08, 0.13, 0.03, "#ff8a3c", 1], [0.06, 0.1, 0.05, "#ffc13d", -1], [0.1, 0.16, -0.02, "#ff8a3c", -1]]) {
    b.add(ball(0.02, 12), "satin", c, [x, y, z], undefined, [1.4, 0.9, 0.55]);
    b.add(slab(shape([[0, 0], [0.024, 0.018], [0.024, -0.018]]), 0.004, 0.001), "satin", c, [x - s * 0.022, y, z], undefined, [-s, 1, 1]);
  }
  for (const x of [-0.13, -0.11, 0.0, 0.13]) b.add(leaf_(0.1), "leaf", "#4fae5f", [x, 0.045, -0.05], [-1.35, x * 9, 0]);
}
const leaf_ = (l) => sheet((u, v) => [(u - 0.5) * 0.02 * Math.sin(Math.PI * Math.min(1, v + 0.1)), Math.sin(v * 5) * 0.006, v * l], 2, 8);
function toyShelf(b) {
  const w = 0.68;
  const c = "#f8f6f0";
  for (const x of [-1, 0, 1]) b.add(box(0.022, 1.08, 0.32, 0.004), "satin", c, [x * (w / 2 - 0.011), 0, 0.17]);
  for (let i = 0; i < 4; i++) b.add(box(w, 0.022, 0.32, 0.004), "satin", c, [0, 0.03 + i * 0.345, 0.17]);
  b.add(box(w, 1.08, 0.01, 0.002), "satin", "#dfeaf2", [0, 0, 0.012]);
  ["#ffc94d", "#e8584a", null, "#4bb39a", "#3f86d8", null].forEach((col, i) => {
    const [x, y] = [i % 2 ? 0.165 : -0.165, 0.052 + Math.floor(i / 2) * 0.345];
    if (col) {
      b.add(box(0.29, 0.25, 0.27, 0.014), "cloth", col, [x, y, 0.185]);
      b.add(box(0.09, 0.02, 0.008, 0.003), "leather", "#8a5a34", [x, y + 0.17, 0.322]);
    } else if (i === 2) b.in([x - 0.12, y, 0.15], 0, () => books(b, 0.24, 9, { h: 0.27, d: 0.18 }));
    else b.in([x, y, 0.19], 0.4, () => toyCar(b, "#e8584a"), 1.5);
  });
  b.in([-0.17, 1.087, 0.17], 0.3, () => robot(b));
  b.in([0.17, 1.087, 0.17], -0.4, () => toyCar(b, "#3f86d8"), 1.5);
}
function toyCar(b, c) {
  b.add(box(0.07, 0.026, 0.13, 0.011, 3), "gloss", c, [0, 0.012, 0]);
  b.add(box(0.058, 0.026, 0.06, 0.012, 3), "gloss", "#23324d", [0, 0.034, -0.008]);
  b.add(box(0.05, 0.006, 0.045, 0.002), "gloss", c, [0, 0.057, -0.008]);
  for (const x of [-1, 1]) for (const z of [-0.04, 0.042]) b.add(cyl(0.017, 0.014, 0.017, 0.004, 16), "rubber", INK, [x * 0.034 + 0.007, 0.017, z], [0, 0, Math.PI / 2]);
}
function robot(b) {
  b.add(box(0.12, 0.12, 0.08, 0.012), "satin", "#4aa3df", [0, 0.06, 0]);
  b.add(box(0.1, 0.08, 0.08, 0.014), "satin", "#dfe5ee", [0, 0.19, 0]);
  for (const s of [-1, 1]) {
    b.add(cyl(0.012, 0.006), "glow", "#ffd34d", [s * 0.024, 0.234, 0.04], [Math.PI / 2, 0, 0]);
    b.add(box(0.03, 0.06, 0.05, 0.008), "satin", "#33506e", [s * 0.034, 0, 0]);
    b.add(box(0.026, 0.09, 0.03, 0.01), "satin", "#dfe5ee", [s * 0.077, 0.085, 0]);
  }
  b.add(cyl(0.003, 0.05), "metal", "#aab0bd", [0, 0.27, 0]);
  b.add(ball(0.01, 10), "gloss", "#e8584a", [0, 0.325, 0]);
}
function toyBox(b) {
  b.add(box(0.8, 0.36, 0.42, 0.014), "wood", WOODS.birch, [0, 0.03, 0]);
  b.add(box(0.83, 0.03, 0.45, 0.01), "satin", "#e8584a", [0, 0.38, -0.2], [-1.05, 0, 0]);
  ["#ffc94d", "#3f86d8", "#4bb39a"].forEach((c, i) => b.add(cyl(0.07, 0.006, 0.07, 0.002), "satin", c, [-0.22 + i * 0.22, 0.21, 0.212], [Math.PI / 2, 0, 0]));
  b.in([-0.2, 0.36, 0.02], 0.5, () => teddy(b), 0.8);
  b.add(ball(0.11, 20), "satin", "#ff8a3c", [0.1, 0.42, 0.0]);
  b.in([0.28, 0.33, 0], 0.4, () => robot(b), 0.9);
}
function blocks(b) {
  const at = [["#e8584a", 0, 0, 0], ["#ffc94d", 0.11, 0, 0.02], ["#3f86d8", 0.05, 0.1, 0.01], ["#4bb39a", -0.16, 0, 0.13], ["#ffc94d", 0.02, 0, 0.2]];
  at.forEach(([c, x, y, z], i) => b.add(box(0.1, 0.1, 0.1, 0.01), "wood", c, [x, y, z], i * 0.4));
}
/** A loop of toy road with two cars. */
function track(b) {
  const pts = Array.from({ length: 30 }, (_, i) => {
    const a = (i / 30) * TAU;
    return [Math.cos(a) * 0.62 * (1 + 0.16 * Math.sin(a * 2)), Math.sin(a) * 0.42 * (1 + 0.22 * Math.cos(a * 3))];
  });
  const off = (k) => pts.map(([x, z], i) => {
    const [p, n] = [pts[(i + 29) % 30], pts[(i + 1) % 30]];
    const [dx, dz] = [n[0] - p[0], n[1] - p[1]];
    const l = Math.hypot(dx, dz);
    return [x + (dz / l) * k, z - (dx / l) * k];
  });
  b.add(slab(shape(off(0.095), [off(-0.095).reverse()]), 0.016, 0.004), "satin", "#3a4152", [0, 0.008, 0], [-Math.PI / 2, 0, 0]);
  for (const k of [0.085, -0.085]) b.add(tube(off(k).map(([x, z]) => [x, 0.018, -z]), 0.006, { closed: true, seg: 5, steps: 80 }), "satin", k > 0 ? "#e8584a" : "#ffffff");
  b.in([0.55, 0.016, 0.24], 2.6, () => toyCar(b, "#ff8a3c"), 1.15);
  b.in([-0.5, 0.016, -0.2], 0.5, () => toyCar(b, "#3f86d8"), 1.15);
  b.in([0.02, 0, 0], 0.4, () => b.add(box(0.2, 0.1, 0.14, 0.01), "wood", "#ffc94d"));
}
function scooter(b) {
  b.add(box(0.11, 0.022, 0.5, 0.01), "satin", "#e8584a", [0, 0.075, 0]);
  for (const z of [-0.29, 0.31]) b.add(cyl(0.06, 0.03, 0.06, 0.01, 24), "rubber", "#23262f", [0.015, 0.06, z], [0, 0, Math.PI / 2]);
  b.add(tube([[0, 0.08, 0.27], [0, 0.16, 0.3], [0, 0.78, 0.24]], 0.014, { seg: 8 }), "metal", "#cfd4de");
  b.add(rod(0.012, 0.36, 8), "metal", "#cfd4de", [0, 0.78, 0.24]);
  for (const s of [-1, 1]) b.add(rod(0.018, 0.09, 10), "rubber", "#3f86d8", [s * 0.16, 0.78, 0.24]);
}
function footballSpots(b, r) {
  for (const [a, e] of [[0.6, 0.5], [1.9, 0.2], [-0.6, 0.1], [0.7, -0.5], [2.2, 1.0], [-0.7, 1.05]])
    b.add(ball(r * 0.36, 12), "satin", INK, [Math.sin(a) * Math.cos(e) * r * 0.72, r + Math.sin(e) * r * 0.72, Math.cos(a) * Math.cos(e) * r * 0.72], undefined, 0.98);
}
function hoop(b) {
  // A paper-bin and a small hoop on a stand.
  b.add(cyl(0.17, 0.05, 0.15, 0.015), "satin", INK);
  b.add(cyl(0.018, 1.5), "satin", INK, [0, 0.04, 0]);
  b.add(box(0.58, 0.4, 0.02, 0.008), "satin", "#f7f7f5", [0, 1.42, 0.03]);
  b.add(slab(shape(rrect(0.2, 0.15, 0.004, 1), [rrect(0.18, 0.13, 0.004, 1)]), 0.004, 0.001), "satin", "#e8584a", [0, 1.56, 0.043]);
  b.add(ring(0.12, 0.008, 34, 7), "satin", "#ff7a3a", [0, 1.48, 0.17]);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    b.add(tube([[Math.cos(a) * 0.12, 1.48, 0.17 + Math.sin(a) * 0.12], [Math.cos(a + 0.4) * 0.085, 1.36, 0.17 + Math.sin(a + 0.4) * 0.085], [Math.cos(a) * 0.07, 1.27, 0.17 + Math.sin(a) * 0.07]], 0.0022, { seg: 4 }), "matte", "#ffffff");
  }
  b.add(ball(0.115, 22), "matte", "#e07a35", [0.3, 0.115, 0.22]);
}
function boardGame(b) {
  const c = canvas(128);
  const x = c.getContext("2d");
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) (x.fillStyle = (i + j) % 2 ? "#7a4a2c" : "#f0dcb6"), x.fillRect(i * 16, j * 16, 16, 16);
  b.add(box(0.42, 0.025, 0.42, 0.005), "wood", WOODS.dark);
  b.pic(0.38, 0.38, c, [0, 0.0265, 0], [-Math.PI / 2, 0, 0]);
  const d = dice(4);
  for (let i = 0; i < 12; i++) b.add(lathe([[0, 0], [0.014, 0], [0.007, 0.015], [0.006, 0.03], [0, 0.03]], 12, 1), "satin", i % 2 ? "#f7f1e2" : "#2a1a12", [d.in(-3.5, 3.5) * 0.0475, 0.027, d.in(-3.5, 3.5) * 0.0475]);
}
function kettle(b) {
  b.add(lathe([[0, 0], [0.085, 0], [0.09, 0.01], [0.075, 0.12], [0.05, 0.15], [0, 0.155]], 30, 1), "chrome", "#dfe3ea");
  b.add(ball(0.013, 10), "satin", INK, [0, 0.165, 0]);
  b.add(tube([[0.07, 0.05, 0], [0.12, 0.09, 0], [0.135, 0.125, 0]], 0.012, { seg: 7 }), "chrome", "#dfe3ea");
  b.add(tube([[-0.06, 0.14, 0], [-0.05, 0.22, 0], [0.04, 0.23, 0], [0.055, 0.145, 0]], 0.009, { seg: 7 }), "satin", INK);
}
function armchair(b, color) {
  // Faces +z.
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.add(cyl(0.016, 0.17, 0.024, 0.003, 14), "wood", WOODS.walnut, [x * 0.27, 0, z * 0.25], [z * 0.14, 0, x * -0.14]);
  b.add(solid("armch", (x0, y, z) => {
    const x = Math.abs(x0);
    let d = sd.box(x, y - 0.27, z, 0.7, 0.2, 0.68, 0.07);
    const a = Math.max(Math.abs(Math.hypot(x, z * 0.96) - 0.36) - 0.055, z - 0.2, y - 0.62 - Math.max(0, -z) * 0.62 , 0.2 - y);
    d = sd.or(d, a, 0.05);
    return d;
  }, [-0.46, 0.14, -0.46], [0.46, 0.92, 0.4], 0.024), "cloth", color);
  b.add(cushion(0.56, 0.14, 0.56, 0.3), "cloth", shade(color, 0.03), [0, 0.35, 0.05]);
  b.add(cushion(0.38, 0.13, 0.36, 0.5), "cloth", "#fbf4e6", [0, 0.48, -0.17], [Math.PI / 2 - 0.35, 0, 0.1]);
}
function sideboard(b, w, color, pale = false) {
  const h = 0.72;
  const s = pale ? "gloss" : "wood";
  b.add(box(w, h - 0.17, 0.42, 0.014), s, color, [0, 0.16, 0.21]);
  const n = 3;
  for (let i = 0; i < n; i++) {
    b.add(box(w / n - 0.02, h - 0.22, 0.016, 0.005), s, shade(color, pale ? -0.02 : 0.03), [(i - 1) * (w / n) * 0.985, 0.185, 0.424], undefined, 1, { shift: i * 0.4 });
    b.add(box(0.09, 0.009, 0.014, 0.004), "gold", "#d1a65a", [(i - 1) * (w / n), h - 0.085, 0.438]);
  }
  for (const x of [-1, 1]) for (const z of [0.06, 0.36]) b.add(cyl(0.011, 0.165, 0.016), "gold", "#d1a65a", [x * (w / 2 - 0.1), 0, z], [0, 0, x * -0.06]);
  return h - 0.01;
}
function recordPlayer(b) {
  b.add(box(0.42, 0.09, 0.32, 0.01), "wood", WOODS.honey);
  b.add(cyl(0.135, 0.012, 0.135, 0.003, 44), "gloss", "#17181d", [-0.05, 0.09, 0]);
  for (const r of [0.06, 0.085, 0.11]) b.add(ring(r, 0.001, 44, 5), "satin", "#3a3e48", [-0.05, 0.1025, 0]);
  b.add(cyl(0.042, 0.002), "satin", "#e8584a", [-0.05, 0.102, 0]);
  b.add(tube([[0.15, 0.13, -0.1], [0.14, 0.125, 0.02], [0.06, 0.112, 0.06]], 0.005, { seg: 6 }), "chrome", "#dfe3ea");
  b.add(cyl(0.022, 0.04), "chrome", "#dfe3ea", [0.15, 0.09, -0.1]);
  for (const z of [0.06, 0.11]) b.add(cyl(0.012, 0.012), "gold", "#d1a65a", [0.17, 0.09, z]);
}
function barCart(b) {
  const g = "#d1a65a";
  for (const y of [0.24, 0.76]) {
    b.add(box(0.6, 0.012, 0.36, 0.004), y > 0.5 ? "marble" : "wood", y > 0.5 ? "#ffffff" : WOODS.walnut, [0, y, 0.22]);
    b.add(tube([[-0.31, y + 0.05, 0.03], [0.31, y + 0.05, 0.03], [0.31, y + 0.05, 0.41], [-0.31, y + 0.05, 0.41], [-0.31, y + 0.05, 0.03]], 0.006, { soft: false, seg: 6 }), "gold", g);
  }
  for (const x of [-1, 1]) for (const z of [0.03, 0.41]) {
    b.add(cyl(0.009, 0.84), "gold", g, [x * 0.31, 0.05, z]);
    b.add(cyl(0.032, 0.018, 0.032, 0.005, 18), "rubber", INK, [x * 0.31 + 0.009, 0.032, z], [0, 0, Math.PI / 2]);
  }
  const bottle = (x, z, y, c, h = 0.24) => {
    b.add(lathe([[0, 0], [0.033, 0], [0.036, 0.006], [0.036, h * 0.58], ...arc(0.016, h * 0.62, 0.02, 0, Math.PI / 2, 4), [0.012, h * 0.75], [0.012, h], [0, h]], 22, 0.9), "gloss", c, [x, y, z]);
    b.add(cyl(0.014, 0.022), "gold", g, [x, y + h - 0.004, z]);
    b.add(cyl(0.0368, h * 0.26, 0.0368, 0.001), "matte", "#f5ecd8", [x, y + h * 0.18, z]);
  };
  bottle(-0.2, 0.14, 0.772, "#2f6b4a", 0.28);
  bottle(-0.1, 0.12, 0.772, "#b8642f");
  bottle(0.02, 0.15, 0.772, "#d8dfe8", 0.26);
  for (let i = 0; i < 3; i++) b.add(lathe([[0, 0], [0.028, 0], [0.032, 0.075], [0.029, 0.075], [0.026, 0.008], [0, 0.008]], 20, 0.8), "gloss", "#e9f3fa", [0.12 + (i % 2) * 0.08, 0.772, 0.24 + Math.floor(i / 2) * 0.08]);
  bottle(-0.15, 0.22, 0.252, "#7a2f3c");
  bottle(-0.05, 0.22, 0.252, "#2a3a6b");
  b.in([0.16, 0.252, 0.22], 0.2, () => stack(b, 3, 21, 0.18));
}
function fireplace(b) {
  const w = 1.1;
  b.add(box(w, 1.12, 0.34, 0.008), "brick", "#fff", [0, 0, 0.17]);
  b.add(box(0.72, 3.0, 0.24, 0.008), "brick", "#fff", [0, 0.02, 0.12]);
  b.add(box(w + 0.24, 0.1, 0.44, 0.014), "wood", WOODS.dark, [0, 1.12, 0.22]);
  b.add(box(w + 0.12, 0.07, 0.62, 0.014), "concrete", "#8f8a84", [0, 0, 0.31]);
  // The mouth, dark, and the fire.
  b.add(slab(shape([[-0.31, 0], [0.31, 0], [0.31, 0.42], ...arc(0, 0.42, 0.31, 0, Math.PI, 12).slice(1)]), 0.012, 0), "matte", "#17110e", [0, 0.07, 0.342]);
  for (const [x, z, a] of [[-0.05, 0.37, 0.12], [0.08, 0.4, -0.18]]) b.add(rod(0.035, 0.4, 12), "wood", "#6e4326", [x, 0.12, z], [0, a, 0]);
  b.add(rod(0.032, 0.34, 12), "wood", "#5b3420", [0, 0.18, 0.375], [0, 0.4, 0]);
  const flame = (x, h, w2, c, z) => b.add(sheet((u, v) => [x + (u - 0.5) * w2 * Math.sin(Math.PI * Math.min(1, 0.18 + v * 0.82)) * (1 - v * 0.35) + Math.sin(v * 5 + x * 20) * 0.02 * v, 0.16 + v * h, z], 6, 12), "glow", c, undefined, undefined, 1, { quiet: true });
  flame(0, 0.34, 0.26, "#ff6a1f", 0.356);
  flame(-0.1, 0.22, 0.16, "#ff8a2a", 0.36);
  flame(0.11, 0.24, 0.16, "#ff8a2a", 0.36);
  flame(0.0, 0.2, 0.13, "#ffd36a", 0.366);
  b.halo([1.3, 1.1], "#ff8a3a", 0.42, [0, 0.36, 0.4]);
  b.light("#ff9a4a", 3.2, 3.2, [0, 0.42, 0.75]);
  // On the mantel.
  b.in([-0.42, 1.22, 0.2], 0, () => trailing(b, { drop: 0.3, seed: 6 }));
  b.in([0.42, 1.22, 0.2], 0, () => clockMantel(b));
  for (const x of [0.12, 0.2]) {
    b.add(cyl(0.018, 0.16 + x * 0.3), "matte", "#fbf4e6", [x, 1.22, 0.2]);
    b.add(ball(0.009, 8), "glow", "#ffd36a", [x, 1.395 + x * 0.3, 0.2], undefined, [0.8, 1.7, 0.8]);
  }
  b.in([0, 1.83, 0.24], 0, () => frame(b, 0.6, 0.6, ART.land(), { color: WOODS.dark, surface: "wood", mat: 0 }));
  // Logs in a basket.
  b.in([0.86, 0, 0.3], 0, () => {
    b.add(lathe([[0, 0], [0.16, 0], [0.19, 0.24], [0.178, 0.24], [0.15, 0.02], [0, 0.02]], 30, 0.9), "cloth", "#b98a52");
    for (const [x, z, a] of [[-0.06, 0, 0.1], [0.06, 0.03, -0.12], [0, -0.07, 0.05]]) b.add(cyl(0.045, 0.36, 0.043, 0.004, 14), "wood", "#8a5c38", [x, 0.04, z], [a, 0, a]);
  });
}
function clockMantel(b) {
  b.add(slab(shape([[-0.1, 0], [0.1, 0], [0.1, 0.13], ...arc(0, 0.13, 0.1, 0, Math.PI, 12).slice(1)]), 0.08, 0.008), "wood", WOODS.walnut);
  b.in([0, 0.125, 0.041], 0, () => clock(b, 0.072, "#d1a65a"));
}
function picnic(b) {
  b.add(box(1.5, 0.05, 0.78, 0.01), "boards", "#c89058", [0, 0.68, 0]);
  for (const z of [-1, 1]) b.add(box(1.5, 0.045, 0.28, 0.01), "boards", "#c89058", [0, 0.4, z * 0.62]);
  for (const x of [-1, 1]) {
    for (const z of [-1, 1]) b.add(box(0.07, 0.78, 0.07, 0.008), "wood", "#a9743f", [x * 0.55, 0, z * 0.46], [z * -0.5, 0, 0], 1, { along: 1 });
    b.add(box(0.07, 0.06, 1.4, 0.008), "wood", "#a9743f", [x * 0.55, 0.35, 0]);
  }
  b.in([0.25, 0.73, 0], 0, () => bowl(b, 0.13, "#ffffff"));
  b.add(lathe([[0, 0], [0.06, 0], [0.07, 0.12], [0.05, 0.2], [0.055, 0.23], [0, 0.23]], 24, 1), "gloss", "#ffd34d", [-0.15, 0.73, 0.05]);
  for (const [x, z] of [[-0.45, 0.2], [-0.4, -0.2], [0.55, 0.18]]) b.add(cyl(0.09, 0.01, 0.1, 0.004), "gloss", "#ffffff", [x, 0.73, z]);
}
function sculpture(b) {
  const p = Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * TAU;
    return [Math.cos(a) * (0.13 + 0.05 * Math.cos(3 * a)), 0.27 + Math.sin(2 * a) * 0.13, Math.sin(a) * (0.13 + 0.05 * Math.cos(3 * a))];
  });
  b.add(box(0.2, 0.05, 0.2, 0.01), "satin", INK);
  b.add(cyl(0.012, 0.12), "gold", "#d1a65a", [0, 0.04, 0]);
  b.add(tube(p, 0.034, { closed: true, seg: 12, steps: 120 }), "gold", "#e3b45c");
}
