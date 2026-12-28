 
/** Two cars, a jet and a yacht. Cars and the jet point along +z. */

import { arc, ball, box, cushion, cyl, lathe, ring, rod, rrect, sd, shape, sheet, slab, solid, tube } from "./geo.js";
import { text, WOODS } from "./props.js";
import { canvas, picture, shade } from "./skin.js";

const INK = "#14161c";
const TAU = Math.PI * 2;

function wheel(b, r, w, { rim = "#d6dae2", spokes = 5, gold = false } = {}) {
  // Lies along x, centred, its face toward +x.
  b.in([0, 0, 0], [0, 0, -Math.PI / 2], () => {
    b.add(lathe([[r * 0.66, -w / 2], [r * 0.9, -w / 2], ...arc(r - 0.03, -w / 2 + 0.03, 0.03, -Math.PI / 2, 0, 4), ...arc(r - 0.03, w / 2 - 0.03, 0.03, 0, Math.PI / 2, 4), [r * 0.68, w / 2], [r * 0.66, w / 2 - 0.015]], 40, 0.8), "rubber", "#1b1d23");
    b.add(lathe([[0, w * 0.1], [r * 0.6, w * 0.1], [r * 0.64, w / 2 - 0.02], [r * 0.68, w / 2 + 0.002], [r * 0.7, w / 2 - 0.004]], 40, 0.6), "metal", shade(rim, -0.28));
    for (let i = 0; i < spokes; i++)
      b.in([0, 0, 0], (i / spokes) * TAU, () => {
        b.add(slab(shape([[0.02, -r * 0.1], [r * 0.65, -r * 0.055], [r * 0.65, r * 0.055], [0.02, r * 0.1]]), 0.024, 0.006), gold ? "gold" : "metal", rim, [0, w * 0.36, 0], [Math.PI / 2, 0, 0]);
      });
    b.add(cyl(r * 0.16, 0.03, r * 0.13, 0.006, 20), "metal", rim, [0, w * 0.34, 0]);
    b.add(ring(r * 0.67, 0.008, 44, 6), gold ? "gold" : "metal", rim, [0, w / 2 - 0.002, 0]);
  });
}

// ---- his first car: a little hatchback ------------------------------------------------------------------

const top1 = (x, y, z) => {
  // The glasshouse: five planes and a roof, rounded together.
  const n = (a, b) => 1 / Math.hypot(a, b);
  const front = (z - 0.86 + (y - 0.86) * 1.05) * n(1, 1.05);
  const back = (-z - 1.66 + (y - 0.86) * 0.42) * n(1, 0.42);
  const side = (Math.abs(x) - 0.765 + (y - 0.86) * 0.3) * n(1, 0.3);
  let d = sd.and(front, back, 0.1);
  d = sd.and(d, side, 0.14);
  d = sd.and(d, y - 1.47 + z * z * 0.028 + x * x * 0.06, 0.16);
  return Math.max(d, 0.6 - y);
};
const body1 = (x0, y, z) => {
  const x = Math.abs(x0);
  const nose = 1 + 0.05 * Math.pow(Math.max(0, Math.abs(z) - 0.9), 2);
  let d = sd.box(x * nose, y - 0.6 - (z > 0.8 ? -(z - 0.8) * 0.06 : 0), z, 1.6, 0.66, 3.56, 0.2);
  d = sd.or(d, top1(x, y, z), 0.09);
  // Fenders that stand out, arches cut in them.
  for (const c of [1.12, -1.13]) d = sd.or(d, Math.max(Math.hypot(y - 0.33, z - c) - 0.43, Math.abs(x - 0.73) - 0.1) , 0.05);
  for (const c of [1.12, -1.13]) d = sd.not(d, Math.max(Math.hypot(y - 0.33, z - c) - 0.36, 0.52 - x), 0.02);
  return sd.not(d, y - 0.2, 0.02);
};
export function car(b, cx, cell = 0.032) {
  const paint = "#f2b632";
  b.add(solid(`car${cell}`, body1, [-0.92, 0.12, -1.88], [0.92, 1.56, 1.88], cell), "paint", paint);
  // Windows, a skin over the glasshouse.
  const pane = (x0, y, z) => {
    const x = Math.abs(x0);
    const inY = sd.box(0, y - 1.155, 0, 1, 0.42, 1, 0.03);
    const slant = (z - 0.62 + (y - 0.95) * 1.05) / 1.45;
    const sides = Math.max(inY, slant, -z - 1.32 + (y - 0.95) * 0.3, -Math.abs(z + 0.42) + 0.035, 0.5 - x, Math.abs(z + 1.06) < 0.0 ? 1 : -1);
    const front = Math.max(sd.box(0, y - 1.16, 0, 1, 0.46, 1, 0.05), x - 0.585 + (y - 0.95) * 0.27, 0.1 - z);
    const back = Math.max(sd.box(0, y - 1.18, 0, 1, 0.36, 1, 0.05), x - 0.56 + (y - 0.95) * 0.27, z + 1.25);
    return Math.max(top1(x, y, z) - 0.007, Math.min(sides, front, back));
  };
  b.add(solid(`carg${cell}`, pane, [-0.86, 0.9, -1.8], [0.86, 1.46, 0.95], cell * 0.62), "gloss", "#1b2532");
  for (const s of [-1, 1]) {
    for (const z of [1.12, -1.13]) b.in([s * 0.7, 0.33, z], s < 0 ? Math.PI : 0, () => wheel(b, 0.33, 0.19, { rim: "#e6e8ec", spokes: 8 }));
    // Lamps, mirror, handle, door lines, sill.
    b.in([s * 0.56, 0.66, 1.735], [Math.PI / 2 - 0.05, 0, 0], () => {
      b.add(cyl(0.13, 0.05, 0.12, 0.012, 34), "chrome", "#e6e8ec", [0, -0.01, 0]);
      b.add(cyl(0.108, 0.012, 0.1, 0.005, 32), "lamp", "#fff4d6", [0, 0.036, 0]);
    });
    b.add(cyl(0.045, 0.03, 0.04, 0.008, 20), "lamp", "#ffa53a", [s * 0.62, 0.46, 1.75], [Math.PI / 2, 0, 0]);
    b.add(box(0.13, 0.26, 0.05, 0.02, 3), "gloss", "#c9281f", [s * 0.64, 0.6, -1.76]);
    b.add(box(0.12, 0.07, 0.03, 0.01), "lamp", "#ff6a5a", [s * 0.64, 0.72, -1.782]);
    b.add(box(0.05, 0.12, 0.17, 0.03, 4), "paint", paint, [s * 0.9, 0.93, 0.52]);
    b.add(rod(0.012, 0.14, 8), "satin", INK, [s * 0.83, 0.97, 0.52]);
    b.add(box(0.022, 0.024, 0.15, 0.008), "chrome", "#e6e8ec", [s * 0.806, 0.79, -0.22]);
    for (const z of [0.6, -0.42]) b.add(box(0.008, 0.56, 0.01, 0.002, 1), "matte", shade(paint, -0.28), [s * 0.799, 0.33, z]);
    b.add(box(0.03, 0.05, 1.5, 0.012), "satin", "#23262f", [s * 0.788, 0.31, 0]);
    b.add(box(0.012, 0.03, 2.4, 0.004), "chrome", "#e6e8ec", [s * 0.795, 0.86, -0.3]);
  }
  for (const [z, s] of [[1.8, 1], [-1.8, -1]]) {
    b.add(box(1.5, 0.15, 0.13, 0.055, 4), "satin", "#2a2d36", [0, 0.28, z - s * 0.02]);
    const c = canvas(256, 80);
    const x = c.getContext("2d");
    x.fillStyle = "#f3f3f0";
    x.fillRect(0, 0, 256, 80);
    text(x, "1ST CAR", 128, 43, 50, "#26324f");
    b.pic(0.4, 0.125, c, [0, 0.36, z + s * 0.048], s < 0 ? Math.PI : 0);
  }
  b.add(slab(shape(rrect(0.72, 0.13, 0.06)), 0.03, 0.01), "satin", "#23262f", [0, 0.63, 1.775]);
  for (let i = 0; i < 3; i++) b.add(box(0.66, 0.008, 0.02, 0.003), "chrome", "#e6e8ec", [0, 0.59 + i * 0.035, 1.785]);
  for (const s of [-1, 1]) b.add(tube([[s * 0.3, 0.98, 0.76], [s * 0.05, 1.0, 0.76]], 0.007, { seg: 5 }), "satin", INK);
  // A rack on the roof with what he takes on the road.
  for (const z of [-0.2, -1.0]) b.add(rod(0.015, 1.06, 8), "chrome", "#e6e8ec", [0, 1.52, z]);
  for (const s of [-1, 1]) b.add(tube([[s * 0.5, 1.45, 0.0], [s * 0.5, 1.53, -0.05], [s * 0.5, 1.53, -1.15], [s * 0.5, 1.43, -1.2]], 0.014, { seg: 7 }), "chrome", "#e6e8ec");
  b.add(box(0.72, 0.2, 0.46, 0.03, 3), "leather", "#8a5230", [-0.05, 1.535, -0.45]);
  for (const x of [-0.27, 0.17]) b.add(box(0.045, 0.206, 0.468, 0.03, 3), "leather", "#5b3420", [x, 1.533, -0.45]);
  b.add(cushion(0.8, 0.2, 0.24, 0.1), "cloth", cx.accent, [0.02, 1.53, -0.86]);
}

// ---- the sports car ------------------------------------------------------------------------------------------

const cab2 = (x, y, z) => {
  const n = Math.hypot;
  const front = (z - 0.78 + (y - 0.6) * 2.05) / n(1, 2.05);
  const back = (-z - 1.5 + (y - 0.6) * 1.75) / n(1, 1.75);
  const side = (Math.abs(x) - 0.74 + (y - 0.6) * 0.5) / n(1, 0.5);
  let d = sd.and(front, back, 0.24);
  d = sd.and(d, side, 0.16);
  return Math.max(sd.and(d, y - 1.12 + (z + 0.3) * (z + 0.3) * 0.05 + x * x * 0.1, 0.14), 0.4 - y);
};
const body2 = (x0, y, z) => {
  const x = Math.abs(x0);
  const taper = 1 + 0.07 * Math.pow(Math.max(0, z - 0.9), 2) + 0.03 * Math.pow(Math.max(0, -z - 1.4), 2);
  const roofline = z > 0 ? 0.74 - z * 0.115 : 0.74 + Math.min(0.08, -z * 0.05);
  let d = sd.box(x * taper, y - 0.42, z, 1.84, 0.8, 4.36, 0.16);
  d = sd.and(d, (y - roofline) * 0.98, 0.1);
  // Hips over the wheels.
  d = sd.or(d, sd.egg(x - 0.69, y - 0.55, z - 1.33, 0.26, 0.24, 0.62), 0.1);
  d = sd.or(d, sd.egg(x - 0.73, y - 0.6, z + 1.33, 0.27, 0.29, 0.75), 0.12);
  d = sd.or(d, cab2(x, y, z), 0.05);
  // Air: at the sides, in the nose, over the bonnet.
  d = sd.not(d, sd.box(x - 0.98, y - 0.5, z + 0.62, 0.2, 0.2, 0.62, 0.06), 0.05);
  d = sd.not(d, sd.box(x - 0.52, y - 0.3, z - 2.2, 0.46, 0.15, 0.3, 0.05), 0.03);
  d = sd.not(d, sd.egg(x - 0.25, y - 0.68, z - 1.2, 0.09, 0.05, 0.28), 0.03);
  for (const [c, r] of [[1.33, 0.375], [-1.33, 0.39]]) d = sd.not(d, Math.max(Math.hypot(y - 0.345, z - c) - r, 0.56 - x), 0.015);
  return Math.max(d, 0.14 - y);
};
export function sports(b, cx, cell = 0.034) {
  const paint = cx.accent;
  b.add(solid(`sports${cell}`, body2, [-1.06, 0.1, -2.26], [1.06, 1.2, 2.26], cell), "paint", paint);
  const pane = (x0, y, z) => {
    const x = Math.abs(x0);
    const band = Math.max(0.715 - y, y - 1.045);
    const front = Math.max(band, x - 0.6 + (y - 0.7) * 0.42, 0.2 - z);
    const sides = Math.max(band - 0.0, (z - 0.42 + (y - 0.72) * 2.05) / 2.2, -z - 0.98 + (y - 0.72) * 1.3, 0.4 - x, -Math.abs(z + 0.52) + 0.025);
    const back = Math.max(band, x - 0.42 + (y - 0.7) * 0.4, z + 0.62);
    return Math.max(cab2(x, y, z) - 0.007, Math.min(front, sides, back));
  };
  b.add(solid(`sportsg${cell}`, pane, [-0.8, 0.68, -1.7], [0.8, 1.1, 0.8], cell * 0.55), "gloss", "#121824");
  for (const s of [-1, 1]) {
    for (const [z, r] of [[1.33, 0.345], [-1.33, 0.36]]) b.in([s * 0.8, r, z], s < 0 ? Math.PI : 0, () => wheel(b, r, 0.27, { rim: "#e0b04e", spokes: 10, gold: true }));
    b.in([s * 0.62, 0.565, 1.99], [0.32, s * 0.35, s * -0.1], () => {
      b.add(box(0.34, 0.05, 0.1, 0.016), "gloss", INK, [0, -0.02, 0]);
      b.add(box(0.3, 0.016, 0.03, 0.005), "glow", "#eaf3ff", [0, 0.004, 0.046]);
    });
    b.add(box(0.52, 0.026, 0.03, 0.008), "glow", "#ff3a30", [s * 0.48, 0.66, -2.165], [0, s * -0.05, 0]);
    b.in([s * 0.9, 0.86, 0.42], [0, s * 0.1, 0], () => {
      b.add(cushion(0.2, 0.09, 0.12, 0.1, 5), "paint", paint);
      b.add(box(0.12, 0.02, 0.04, 0.006), "satin", INK, [s * -0.12, 0.0, 0]);
    });
    b.add(box(0.05, 0.05, 1.7, 0.012), "satin", INK, [s * 0.92, 0.12, 0]);
    // The wing.
    b.add(slab(shape([[0, 0], [0.12, 0], [0.2, 0.26], [0.1, 0.26]]), 0.018, 0.004), "satin", INK, [s * 0.52, 0.78, -1.8], [0, Math.PI / 2, 0]);
    b.add(box(0.016, 0.16, 0.34, 0.006), "satin", INK, [s * 0.88, 0.98, -1.98]);
    b.add(cyl(0.05, 0.08, 0.05, 0.008, 22), "chrome", "#cfd4de", [s * 0.16, 0.36, -2.2], [Math.PI / 2, 0, 0]);
    b.add(box(0.09, 0.01, 1.1, 0.003), "satin", "#f4f5f8", [s * 0.13, 0.63, 1.42], [0.115, 0, 0]);
  }
  b.add(sheet((u, v) => [(u - 0.5) * 1.76, 1.055 + 0.03 * Math.sin(v * Math.PI) - v * 0.03, -2.13 + v * 0.3], 2, 8), "leaf", INK);
  b.add(box(1.76, 0.024, 0.3, 0.01), "satin", INK, [0, 1.035, -1.98], [-0.09, 0, 0]);
  b.add(box(1.7, 0.03, 0.36, 0.012), "satin", INK, [0, 0.12, 2.04]);
  b.add(box(1.4, 0.16, 0.2, 0.03), "satin", INK, [0, 0.15, -2.08]);
  for (let i = -2; i < 3; i++) b.add(box(0.014, 0.12, 0.24, 0.003), "satin", "#2a2e39", [i * 0.22, 0.13, -2.12]);
}

// ---- the jet: 7.4 long, nose toward +z ------------------------------------------------------------------------------

function wing(root, tip, span, sweepBack, thick, up = 0) {
  // An aerofoil from the root to the tip along +x.
  return sheet((u, v) => {
    const c = root + (tip - root) * v;
    const a = u * TAU;
    const z = Math.cos(a) * 0.5;
    const y = Math.sin(a) * thick * (1 - v * 0.6) * (0.55 + 0.45 * Math.max(-1, z * 2 + 0.2));
    return [v * span, y + up * v * v, z * c - sweepBack * v];
  }, 22, 6);
}
export function jet(b, cx) {
  const white = "#f6f7f9";
  const accent = cx.accent;
  const R = 0.52;
  b.in([0, 1.12, 0], 0, () => {
    const prof = [[0, -3.7], [0.07, -3.64], [0.18, -3.2], [0.34, -2.4], [0.47, -1.6], [R, -0.8], [R, 1.5], [0.5, 2.1], [0.43, 2.65], [0.31, 3.1], [0.17, 3.42], [0.08, 3.54], [0, 3.58]];
    b.add(lathe(prof, 44, 1.2), "gloss", white, undefined, [Math.PI / 2, 0, 0]);
    // A belly in his colour and a line along the side.
    b.add(lathe(prof.map(([r, z]) => [r * 1.004, z * 1.0005]), 30, 1.2, Math.PI * 0.62), "paint", accent, undefined, [Math.PI / 2, -0, 0].map((v, i) => (i === 2 ? 0 : v)), 1);
    for (const s of [-1, 1]) {
      b.add(tube([[s * (R + 0.002), 0.02, -1.6 + 0.4], [s * (R + 0.003), 0.02, 1.4], [s * 0.505, 0.03, 2.05], [s * 0.42, 0.05, 2.62]], 0.012, { seg: 6 }), "gold", "#d8a94a");
      for (let i = 0; i < 7; i++) b.add(slab(shape(rrect(0.17, 0.23, 0.07)), 0.02, 0.005), "gloss", "#1b2a44", [s * (R - 0.017), 0.19, -0.95 + i * 0.36], [0, (s * Math.PI) / 2, 0], [1, 1, 1]);
      // Wings with winglets.
      b.add(wing(1.5, 0.62, 2.75, 0.95, 0.075, 0.12), "gloss", white, [s * 0.32, -0.3, -0.25], undefined, [s, 1, 1]);
      b.add(slab(shape([[0, 0], [0.62, 0], [0.3, 0.52], [0.06, 0.52]]), 0.035, 0.012), "paint", accent, [s * 3.08, -0.2, -0.9], [0, Math.PI / 2, 0]);
      b.add(box(1.7, 0.014, 0.018, 0.003, 1), "satin", "#b7bdc8", [s * 1.75, -0.2, -1.28], [0, s * 0.18, 0]);
      // Engines.
      b.in([s * 0.82, 0.26, -1.75], 0, () => {
        b.add(lathe([[0.17, -0.62], [0.24, -0.3], [0.27, 0.2], [0.255, 0.5], [0.225, 0.56], [0.2, 0.5], [0.19, 0.1]], 34, 1.1), "gloss", white, undefined, [Math.PI / 2, 0, 0]);
        b.add(ring(0.238, 0.024, 36, 8), "chrome", "#dfe3ea", [0, 0, 0.52], [Math.PI / 2, 0, 0]);
        b.add(cyl(0.2, 0.02, 0.2, 0.004, 30), "satin", "#23262f", [0, 0, 0.36], [Math.PI / 2, 0, 0]);
        for (let i = 0; i < 12; i++) b.add(box(0.03, 0.17, 0.012, 0.002, 1), "metal", "#8a92a3", [0, 0.02, 0.39], [0, 0, (i / 12) * TAU]);
        b.add(ball(0.05, 14), "metal", "#cfd4de", [0, 0, 0.4]);
        b.add(lathe([[0.17, -0.6], [0.1, -0.78], [0, -0.86]], 26, 1), "metal", "#6b7180", undefined, [Math.PI / 2, 0, 0]);
        b.add(box(0.36, 0.07, 0.62, 0.03), "gloss", white, [s * -0.28, -0.03, -0.02]);
        b.add(ring(0.262, 0.008, 36, 6), "paint", accent, [0, 0, 0.0], [Math.PI / 2, 0, 0], [1.03, 1, 1.03]);
      });
      // Tail plane, on top of the fin.
      b.add(wing(0.72, 0.38, 1.15, 0.36, 0.035), "gloss", white, [0, 1.52, -3.72], undefined, [s, 1, 1]);
      b.add(tube([[s * 0.22, -0.3, -0.4], [s * 0.55, -0.72, -0.42], [s * 0.55, -0.94, -0.42]], 0.032, { seg: 8 }), "metal", "#aab0bd");
      for (const k of [-0.055, 0.055]) b.add(cyl(0.15, 0.075, 0.15, 0.02, 26), "rubber", "#1b1d23", [s * 0.55 + k + 0.037, -0.97, -0.42], [0, 0, Math.PI / 2]);
    }
    b.add(slab(shape([[0, 0], [1.25, 0], [0.95, 0.3], [0.42, 1.22], [-0.28, 1.22], [-0.05, 0.6]]), 0.09, 0.035, 4), "paint", accent, [0, 0.28, -3.72], [0, -Math.PI / 2, 0]);
    if (cx.img.crest) for (const s of [-1, 1]) b.pic(0.52, 0.52, cx.img.crest, [s * 0.048, 0.95, -3.32], (s * Math.PI) / 2, { cut: true });
    // The cockpit.
    b.add(solid("jetglass", (x, y, z) => {
      const r = z < 2.1 ? R : 0.5 - Math.pow((z - 2.05) / 1.53, 2.1) * 0.5;
      const skin = Math.hypot(x, y) - r - 0.006;
      return Math.max(skin, 0.13 - y + (z - 2.5) * -0.12, y - 0.36 + (z - 2.5) * 0.18, 2.28 - z, -Math.abs(x) + 0.014, z - 3.02 , -Math.abs(z - 2.5 - Math.abs(x) * 0.1) + 0.014);
    }, [-0.55, 0.05, 2.2], [0.55, 0.45, 3.1], 0.017), "gloss", "#141c2c");
    b.add(cyl(0.035, 0.5), "metal", "#aab0bd", [0, -0.98, 2.35]);
    for (const k of [-0.05, 0.05]) b.add(cyl(0.12, 0.06, 0.12, 0.018, 24), "rubber", "#1b1d23", [k + 0.03, -1.0, 2.35], [0, 0, Math.PI / 2]);
    // The door, down, with its steps.
    b.add(slab(shape(rrect(0.42, 0.72, 0.1)), 0.03, 0.006), "satin", "#23262f", [R - 0.018, 0.02, 1.62], [0, Math.PI / 2, 0]);
    b.add(ball(0.03, 8), "glow", "#ff4b43", [0, 0.53, 0.2]);
  });
  for (let i = 0; i < 5; i++) b.add(box(0.3, 0.035, 0.44, 0.01), "satin", "#e9ebf0", [0.68 + i * 0.17, 0.72 - i * 0.165, 1.62]);
  for (const z of [1.38, 1.86]) {
    b.add(tube([[0.55, 0.72, z], [1.45, -0.02 + 0.02, z]], 0.018, { seg: 7 }), "metal", "#cfd4de");
    b.add(tube([[0.58, 1.25, z], [1.42, 0.62, z], [1.42, 0.02, z]], 0.012, { soft: false, seg: 7 }), "chrome", "#dfe3ea");
  }
}

// ---- the yacht: 7.2 long, bow toward +x, waterline at y = 0 ------------------------------------------------------------------

export function yacht(b, cx) {
  const white = "#f8f8f6";
  const L = 7.2;
  // Half width and height of the deck along the hull; t from stern (0) to bow (1).
  const beam = (t) => 0.98 * Math.pow(1 - Math.pow(Math.max(0, t - 0.32) / 0.68, 2.3), 0.72) * (0.92 + 0.08 * Math.min(1, t * 5));
  const deck = (t) => 0.62 + 0.28 * t * t;
  const X = (t) => (t - 0.5) * L;
  for (const s of [-1, 1]) {
    const hull = (from, to) =>
      sheet((u, v) => {
        const k = from + (to - from) * v;
        const flare = 0.72 + 0.28 * Math.pow(k, 0.7);
        const rake = u * u * u * (k - 1) * 0.75;
        return [X(u) + rake, -0.16 + (deck(u) + 0.16) * k, s * Math.max(0.004, beam(u) * flare)];
      }, 48, 8);
    b.add(hull(0, 0.2), "leaf", cx.accent);
    b.add(hull(0.2, 0.235), "leaf", "#d8a94a");
    b.add(hull(0.235, 1), "leaf", white);
    // A bulwark and a rail.
    const edge = Array.from({ length: 26 }, (_, i) => {
      const t = i / 25;
      return [X(t), deck(t), s * Math.max(0, beam(t))];
    });
    b.add(tube(edge, 0.032, { seg: 8, steps: 90 }), "gloss", white);
    b.add(tube(edge.slice(9).map(([x, y, z]) => [x - 0.03, y + 0.24, z * 0.965]), 0.011, { seg: 6, steps: 70 }), "chrome", "#dfe3ea");
    for (let i = 9; i < 26; i += 2) b.add(cyl(0.008, 0.24, 0.008, 0.001, 8), "chrome", "#dfe3ea", [edge[i][0] - 0.02, edge[i][1], edge[i][2] * 0.97]);
    // Portholes.
    for (let i = 0; i < 6; i++) {
      const t = 0.3 + i * 0.075;
      b.add(slab(shape(rrect(0.26, 0.1, 0.045)), 0.02, 0.004), "gloss", "#16233a", [X(t), 0.36, s * (beam(t) * 0.93 + 0.004)], [s * -0.22, s > 0 ? 0 : Math.PI, 0]);
    }
  }
  b.add(sheet((u, v) => [-L / 2, -0.16 + v * (deck(0) + 0.16), (u - 0.5) * 2 * beam(0) * (0.72 + 0.28 * v)], 4, 4), "leaf", white);
  // The deck: teak.
  const plan = [];
  for (let i = 0; i <= 30; i++) plan.push([X(i / 30), beam(i / 30)]);
  for (let i = 30; i >= 0; i--) plan.push([X(i / 30), -beam(i / 30)]);
  b.add(sheet((u, v) => [X(u), deck(u) - 0.02, (v - 0.5) * 2 * beam(u)], 40, 6), "leaf", "#ffffff");
  b.add(sheet((u, v) => [X(u), deck(u) - 0.012, (0.5 - v) * 2 * beam(u) * 0.96], 40, 6), "boards", "#d9a566", undefined, undefined, 1, { along: 0 });
  b.add(box(0.5, 0.1, 1.6, 0.03), "boards", "#d9a566", [-L / 2 - 0.22, 0.06, 0]);
  // Two storeys: rounded slabs around dark glass.
  const storey = (x0, x1, y, h, w, roofX0, roofX1) => {
    const p = (a, z, c, k = 0) => [[a + k, -z], [c - 0.95 - k, -z], [c - 0.32 - k, -z * 0.72], [c - k, -z * 0.26], [c - k, z * 0.26], [c - 0.32 - k, z * 0.72], [c - 0.95 - k, z], [a + k, z]];
    b.add(slab(shape(p(x0, w, x1)), 0.16, 0.03, 3), "gloss", white, [0, y + 0.08, 0], [-Math.PI / 2, 0, 0]);
    b.add(slab(shape(p(x0, w - 0.04, x1 - 0.1)), h - 0.2, 0.01), "gloss", "#14203a", [0, y + 0.1 + (h - 0.16) / 2, 0], [-Math.PI / 2, 0, 0]);
    for (const s of [-1, 1]) for (let x = x0 + 0.5; x < x1 - 1; x += 0.62) b.add(box(0.05, h - 0.18, 0.03, 0.006), "gloss", white, [x, y + 0.12, s * (w - 0.035)], [0, 0, 0.12]);
    b.add(slab(shape(p(roofX0, w + 0.1, roofX1)), 0.1, 0.035, 3), "gloss", white, [0, y + h, 0], [-Math.PI / 2, 0, 0]);
  };
  storey(-2.1, 1.75, 0.62, 0.72, 0.74, -2.75, 1.6);
  storey(-1.35, 0.75, 1.36, 0.6, 0.56, -1.9, 0.6);
  // On top: a mast with a radar, a light in his colour.
  b.add(slab(shape([[-0.2, 0], [0.22, 0], [0.02, 0.5], [-0.16, 0.5]]), 0.09, 0.03), "gloss", white, [-0.9, 1.99, 0]);
  b.add(rod(0.02, 0.62, 8), "gloss", white, [-1.0, 2.36, 0], Math.PI / 2);
  b.add(ball(0.13, 20), "gloss", white, [-1.35, 2.09, 0.24]);
  b.add(cyl(0.006, 0.5, 0.004, 0.001, 8), "chrome", "#dfe3ea", [-1.0, 2.45, 0]);
  for (const s of [-1, 1]) b.add(box(3.4, 0.012, 0.012, 0.003, 1), "glow", cx.neon, [-0.5, 1.262, s * 0.835]);
  // The stern: a sofa, a table; the bow: a sun bed.
  b.add(cushion(0.3, 0.16, 1.3, 0.1), "cloth", white, [-3.2, 0.6, 0]);
  b.add(cushion(0.12, 0.3, 1.3, 0.05), "cloth", white, [-3.38, 0.6, 0]);
  for (const z of [-0.45, 0.1, 0.5]) b.add(cushion(0.1, 0.2, 0.2, 0.3, 4), "cloth", cx.accent, [-3.27, 0.72, z], [0, 0, 0.25]);
  b.add(cyl(0.2, 0.025, 0.2, 0.008, 26), "wood", WOODS.honey, [-2.75, 0.86, 0]);
  b.add(cyl(0.02, 0.26), "chrome", "#dfe3ea", [-2.75, 0.6, 0]);
  b.add(cushion(0.95, 0.1, 0.95, 0.1), "cloth", "#f3eee3", [2.15, 0.76, 0]);
  for (const z of [-0.24, 0.24]) b.add(cushion(0.22, 0.09, 0.38, 0.4, 5), "cloth", cx.accent, [1.8, 0.84, z]);
  b.add(cyl(0.006, 0.55), "chrome", "#dfe3ea", [-3.5, 0.62, 0], [0, 0, 0.2]);
  b.add(sheet((u, v) => [-3.62 - u * 0.42, 0.98 + v * 0.24, Math.sin(u * 5) * 0.04], 10, 3), "leaf", cx.accent);
  const c = canvas(512, 96);
  text(c.getContext("2d"), "GOLDEN GOAL", 256, 50, 62, "#26324f");
  b.pic(1.05, 0.2, picture(c, { cut: true }), [-1.95, 0.42, 0.955], [-0.22, 0, 0]);
}
