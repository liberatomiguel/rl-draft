/** The setup, by level: controller, monitor, PC, internet, second screen, chair and desk, studio. */

import { arc, ball, bendAt, bent, box, circle, cushion, cyl, dice, lathe, ring, rod, rrect, sd, shape, sheet, slab, solid, tube } from "./geo.js";
import { cable, can, headset, mug, stack, text, WOODS } from "./props.js";
import { canvas, mix, neon, picture, shade, turned } from "./skin.js";

const DARK = "#23262f";
const INK = "#14161c";
const TAU = Math.PI * 2;
const GOLD = "#d8a94a";
const RED = "#ff4b43";
/**
 * One look a level, the same in every piece of the setup, so a desk tells its worth from afar: 0 old and beige,
 * 1 plain, 2 black and red, 3 white with his colour, 4 dark glass and light, 5 walnut and gold.
 */
const SCREENS = [
  { w: 0.52, y: 0, h: 0.42 },
  { w: 0.44, h: 0.31, y: 0.12, e: 0.02, c: "#454852" },
  { w: 0.55, h: 0.32, y: 0.14, e: 0.01, c: "#1d2029" },
  { w: 0.62, h: 0.36, y: 0.145, e: 0.007, c: "#eceef2" },
  { w: 0.72, h: 0.35, y: 0.16, e: 0.006, c: "#1a1d25", bow: 0.055 },
  { w: 0.84, h: 0.38, y: 0.15, e: 0.006, c: "#23262f", bow: 0.085 },
];

// ---- controller: lies on its back, face up, grips toward +z ---------------------------

function shell(cell) {
  const f = (x0, y, z) => {
    const x = Math.abs(x0);
    let d = sd.box(x, y - 0.004 + z * 0.1, z + 0.004, 0.118, 0.034, 0.062, 0.015);
    d = sd.or(d, sd.cap(x, y, z, [0.054, 0.003, 0.004], [0.073, -0.012, 0.074], 0.0225, 0.0165), 0.03);
    d = sd.or(d, sd.egg(x - 0.05, y - 0.004, z + 0.012, 0.031, 0.0205, 0.029), 0.016);
    // Dishes of the sticks, and the valley between the grips.
    d = sd.not(d, sd.egg(x - 0.027, y - 0.028, z - 0.021, 0.0165, 0.014, 0.0165), 0.004);
    d = sd.not(d, sd.egg(x0, y + 0.004, z - 0.062, 0.03, 0.05, 0.026), 0.02);
    return d;
  };
  return solid(`pad${cell}`, f, [-0.105, -0.04, -0.045], [0.105, 0.035, 0.1], cell);
}
const PADS = [
  { shell: "#6d717c", face: "#4d515b", stick: "#33363e", s: "matte" },
  { shell: "#f2f3f6", face: "#23262f", stick: "#2b2e37", s: "satin" },
  { shell: "#262a35", face: "#11131a", stick: "#e9ebf0", s: "satin", paddles: "#c9ced8" },
  { shell: "#1a1d26", face: "#0e1016", stick: "accent", s: "gloss", rings: true, paddles: "accent" },
  { shell: "accent", face: "#f4f5f8", stick: "#f4f5f8", s: "paint", grips: "#1b1e27", rings: true, paddles: "#f4f5f8" },
  { shell: "#d9a441", face: "#15171d", stick: "#15171d", s: "gold", grips: "#15171d", rings: true, paddles: "#15171d", sign: true },
];
export function pad(b, lv, cx, fine = false) {
  const P = PADS[lv];
  const c = (v) => (v === "accent" ? cx.accent : v);
  b.add(shell(fine ? 0.0021 : 0.0042), P.s, c(P.shell));
  // Front face: touch pad and buttons.
  b.add(slab(shape(rrect(0.046, 0.026, 0.006)), 0.006, 0.002), "satin", c(P.face), [0, 0.0225, -0.017], [-Math.PI / 2 + 0.1, 0, 0]);
  if (P.rings) b.add(slab(shape(rrect(0.05, 0.03, 0.007), [rrect(0.0475, 0.0275, 0.0065)]), 0.004, 0.0005, 1), "glow", cx.neon, [0, 0.0226, -0.017], [-Math.PI / 2 + 0.1, 0, 0]);
  for (const s of [-1, 1]) {
    b.in([s * 0.027, 0.0165, 0.021], [0.06, 0, s * -0.05], () => {
      b.add(ring(0.0145, 0.0016, 26, 6), P.rings ? "glow" : "satin", P.rings ? cx.neon : INK, [0, 0.0035, 0]);
      b.add(cyl(0.0055, 0.014), "satin", INK);
      const worn = lv === 0 && s > 0;
      b.add(lathe([[0, 0.012], [0.0085, 0.012], [0.0112, 0.0155], [0.0112, 0.019], [0.0098, 0.0215], [0.006, 0.0195], [0, 0.019]], 24, 0.9), worn ? "matte" : "rubber", worn ? "#a5a8ae" : c(P.stick));
    });
    // Shoulder and trigger.
    b.add(box(0.034, 0.011, 0.016, 0.005), "satin", c(P.face), [s * 0.05, 0.004, -0.043], [0.25, s * -0.12, 0]);
    b.add(cushion(0.03, 0.014, 0.024, 0.2, 4), lv === 5 ? "gold" : "satin", lv === 5 ? "#e3b04e" : c(P.face), [s * 0.05, -0.015, -0.044], [0.5, s * -0.12, 0]);
    if (P.grips) b.add(solid(`grip${fine}`, (x, y, z) => sd.and(sd.cap(x, y, z, [0.0545, 0.003, 0.004], [0.073, -0.012, 0.074], 0.0238, 0.0178), sd.box(x - 0.071, y, z - 0.062, 0.09, 0.1, 0.066, 0.006), 0.003), [0.03, -0.045, 0.018], [0.105, 0.035, 0.1], fine ? 0.0022 : 0.0044), "rubber", P.grips, undefined, undefined, [s, 1, 1]);
    if (P.paddles) for (const k of [0, 1]) b.add(box(0.011, 0.005, 0.042, 0.0024), c(P.paddles).startsWith("#c") ? "metal" : "satin", c(P.paddles), [s * (0.0845 + k * 0.001), 0.004 - k * 0.015, 0.03 + k * 0.006], [0.2, s * 0.24, 0]);
  }
  // D-pad, four buttons.
  const y = 0.0262;
  for (const t of [0, Math.PI / 2]) b.add(box(0.0215, 0.0055, 0.007, 0.0018), "satin", INK, [-0.0505, y - 0.0015, -0.013], t);
  const four = lv === 5 ? Array(4).fill("#e8b75a") : ["#f2c53d", "#e8504a", "#4bbf73", "#4a90f0"];
  for (const [i, [x, z]] of [[0, -1], [1, 0], [0, 1], [-1, 0]].entries()) b.add(cyl(0.0042, 0.005, 0.0038, 0.0014, 14), "gloss", four[i], [0.0505 + x * 0.0088, y - 0.001, -0.013 + z * 0.0088]);
  for (const s of [-1, 1]) b.add(box(0.007, 0.003, 0.003, 0.001, 1), "satin", INK, [s * 0.0295, 0.0218, -0.024]);
  if (lv === 0) {
    // Tape on a grip, scratches, a frayed cable.
    b.add(solid(`tape${fine}`, (x, y2, z) => sd.and(sd.cap(x, y2, z, [0.0545, 0.003, 0.004], [0.073, -0.012, 0.074], 0.0236, 0.0178), sd.box(x - 0.068, y2, z - 0.05, 0.09, 0.1, 0.026, 0.002), 0.002), [0.03, -0.045, 0.02], [0.105, 0.035, 0.08], fine ? 0.0022 : 0.0044), "cloth", "#e8e2d2", undefined, undefined, [1, 1, 1]);
    const d = dice(3);
    for (let i = 0; i < 9; i++) b.add(rod(0.0004, d.in(0.006, 0.016), 4), "matte", "#a3a7b0", [d.in(-0.05, 0.05), 0.0218, d.in(-0.03, 0.004)], d.in(-0.6, 0.6));
    cable(b, [[0, 0.002, -0.03], [0.004, -0.008, -0.07], [-0.03, -0.014, -0.1], [-0.08, -0.014, -0.09]], INK, 0.0022);
  }
  if (P.sign) {
    b.add(tube([[-0.017, 0.0275, -0.012], [-0.012, 0.0278, -0.024], [-0.007, 0.0275, -0.012], [-0.001, 0.0278, -0.02], [0.004, 0.0275, -0.013], [0.009, 0.0278, -0.021], [0.018, 0.0276, -0.014]], 0.0007, { seg: 5, steps: 40 }), "gold", "#ffd983");
  }
}
/** On its stand, facing +z. */
export function padStand(b, lv, cx, fine) {
  const gold = lv === 5;
  b.add(cyl(0.062, 0.014, 0.056, 0.004), gold ? "wood" : "satin", gold ? WOODS.dark : DARK);
  if (lv >= 3) b.add(ring(0.058, 0.0018, 40, 6), "glow", gold ? "#ffcf70" : cx.neon, [0, 0.013, 0]);
  b.add(slab(shape([[-0.028, 0], [0.028, 0], [0.018, 0.075], [-0.018, 0.075]]), 0.01, 0.003), gold ? "wood" : "gloss", gold ? WOODS.dark : DARK, [0, 0.01, -0.014], [-0.28, 0, 0]);
  b.add(box(0.06, 0.012, 0.04, 0.004), gold ? "wood" : "gloss", gold ? WOODS.dark : DARK, [0, 0.026, 0.012], [0.25, 0, 0]);
  if (gold && cx.img.emblem) b.pic(0.036, 0.036, cx.img.emblem, [0, 0.021, 0.0605], [-0.5, 0, 0], { cut: true });
  b.in([0, 0.092, 0.024], [1.13, 0, 0], () => pad(b, lv, cx, fine));
}

// ---- monitor: stands on the desk, faces +z ------------------------------------------------

/** The game on a screen of w x h. */
function game(b, w, h, cx, at, lit = 1) {
  if (cx.img.screen) {
    const t = cx.img.screenAt(w / h);
    b.pic(w, h, picture(t, { lit: 1.05 * lit }), at);
  } else b.add(box(w, h, 0.002, 0.0005, 1), "dim", "#1f4f7a", [at[0], at[1] - h / 2, at[2]]);
}
export function monitor(b, lv, cx, { light = true } = {}) {
  if (lv === 0) {
    // A set-top television.
    const c = "#3d3a3f";
    b.add(box(0.52, 0.42, 0.2, 0.03, 4), "satin", c, [0, 0.03, 0.05]);
    b.add(slab(shape(rrect(0.4, 0.32, 0.04)), 0.24, 0.05, 4), "satin", shade(c, -0.05), [0, 0.24, -0.13]);
    b.add(slab(shape(rrect(0.4, 0.33, 0.03), [rrect(0.34, 0.27, 0.035)]), 0.03, 0.008, 3), "satin", INK, [-0.045, 0.245, 0.15]);
    b.add(sheet((u, v) => {
      const [p, q] = [(u - 0.5) * 2, (v - 0.5) * 2];
      return [p * 0.171, q * 0.136, 0.018 * (1 - p * p * 0.5 - q * q * 0.5)];
    }, 10, 8), cx.img.screen ? picture(cx.img.screenAt(1.26), { lit: 0.8 }) : "dim", "#ffffff", [-0.045, 0.245, 0.146], undefined, 1, { keep: true });
    for (const [y, r] of [[0.36, 0.019], [0.3, 0.019]]) b.add(cyl(r, 0.016, r * 0.8, 0.003, 18), "satin", "#cfc8bb", [0.2, y, 0.148], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 6; i++) b.add(box(0.05, 0.004, 0.006, 0.001, 1), "matte", INK, [0.2, 0.13 + i * 0.016, 0.151]);
    b.add(ball(0.004, 8), "glow", "#ff5a4a", [0.2, 0.25, 0.152]);
    for (const s of [-1, 1]) {
      b.add(tube([[s * 0.02, 0.45, 0.02], [s * 0.16, 0.7, 0.0]], 0.0025, { seg: 6 }), "chrome", "#d5d8de");
      b.add(ball(0.006, 8), "chrome", "#d5d8de", [s * 0.16, 0.7, 0]);
      b.add(box(0.05, 0.03, 0.12, 0.006), "matte", INK, [s * 0.17, 0, 0.04]);
    }
    b.add(lathe([[0, 0.45], [0.05, 0.45], [0.035, 0.47], [0, 0.476]], 20), "satin", INK, [0, 0, 0.02]);
    return 0.52;
  }
  const S = SCREENS[lv];
  const { w, h, y, e, c, bow } = S;
  const mid = y + h / 2;
  const top = y + h;
  if (lv === 1) {
    // Second hand: small, thick, a wide chin, a note stuck to it.
    b.add(box(w, h, 0.032, 0.008, 3), "satin", c, [0, y, 0.004]);
    b.add(cushion(w * 0.8, 0.09, h * 0.78, 0.15), "satin", shade(c, -0.03), [0, mid, -0.008], [-Math.PI / 2, 0, 0]);
    b.add(box(w - e * 1.3, h - 0.058, 0.002, 0.001, 1), "gloss", INK, [0, y + 0.041, 0.0202]);
    game(b, w - e * 2, h - 0.07, cx, [0, y + 0.047 + (h - 0.07) / 2, 0.0217], 0.86);
    b.add(ball(0.0032, 8), "glow", "#59ff9c", [w * 0.42, y + 0.02, 0.0205]);
    for (let i = 0; i < 4; i++) b.add(box(0.012, 0.005, 0.004, 0.001, 1), "matte", INK, [w * 0.2 + i * 0.02, y + 0.018, 0.02]);
    b.add(box(0.045, 0.045, 0.001, 0.0004, 1), "matte", "#ffe169", [-w * 0.4, y + 0.004, 0.0225], [0, 0, 0.09]);
    b.add(box(0.07, y + 0.06, 0.03, 0.01), "satin", c, [0, 0.008, -0.04]);
    b.add(cyl(0.105, 0.016, 0.095, 0.006), "satin", c, [0, 0, -0.015]);
  } else {
    if (bow) {
      b.add(bent(w, h, 0.016, bow), lv === 5 ? "metal" : "satin", c, [0, y, -0.008]);
      if (lv === 5) b.add(bent(w + 0.008, h + 0.008, 0.007, bow), "gold", GOLD, [0, y - 0.004, -0.006]);
      b.add(bent(w - 0.004, h - 0.004, 0.002, bow), "gloss", INK, [0, y + 0.002, 0.0008]);
      b.add(bent(w * 0.5, h * 0.55, 0.03, bow * 0.25), "satin", shade(c, 0.02), [0, y + h * 0.22, -0.026]);
      const [pw, ph] = [w - e * 2, h - e * 2];
      const at = (u, v) => {
        const [x, zz] = bendAt((u - 0.5) * pw, w, bow);
        return [x, v * ph, zz];
      };
      if (cx.img.screen) b.add(sheet(at, 30, 1), picture(cx.img.screenAt(pw / ph), { lit: 1.08 }), "#ffffff", [0, y + e, 0.0032], undefined, 1, { keep: true, quiet: true });
      else b.add(sheet(at, 30, 1), "dim", "#1f4f7a", [0, y + e, 0.0032]);
    } else {
      b.add(box(w, h, 0.018, 0.005), "satin", c, [0, y, -0.009]);
      b.add(slab(shape(rrect(w * 0.55, h * 0.5, 0.03)), 0.03, 0.01), "satin", c, [0, mid, -0.026]);
      b.add(box(w - e, h - e, 0.002, 0.001, 1), "gloss", INK, [0, y + e / 2, 0.0003]);
      game(b, w - e * 2, h - e * 2 - 0.008, cx, [0, mid + 0.004, 0.0022]);
    }
    if (lv === 2) {
      // The first one made for games: sharp feet, red at the seams.
      b.add(slab(shape([[-0.03, 0], [0.03, 0], [0.02, mid], [-0.02, mid]]), 0.02, 0.005), "satin", c, [0, 0.008, -0.05]);
      for (const s of [-1, 1]) {
        b.add(slab(shape([[0, -0.018], [0.2, 0.1], [0.215, 0.082], [0.03, -0.035]]), 0.014, 0.004), "satin", "#2a2e39", [0, 0.008, -0.035], [Math.PI / 2, 0, 0], [s, 1, 1]);
        b.add(slab(shape([[0, 0], [0.075, 0], [0.066, 0.006], [0, 0.006]]), 0.004, 0.001), "glow", RED, [s * w * 0.5, y - 0.001, 0.002], undefined, [-s, 1, 1]);
      }
      b.add(box(0.008, mid * 0.6, 0.004, 0.001, 1), "glow", RED, [0, 0.05, -0.0385]);
      b.halo([w * 1.3, h * 1.2], RED, 0.2, [0, mid, -0.06]);
    } else if (lv === 3) {
      b.add(box(0.05, mid, 0.024, 0.01), "satin", c, [0, 0.01, -0.05]);
      b.add(slab(shape(rrect(0.27, 0.19, 0.05)), 0.012, 0.005, 3), "satin", c, [0, 0.006, -0.02], [-Math.PI / 2, 0, 0]);
      b.add(ring(0.036, 0.0045, 30, 7), "glow", cx.neon, [0, mid * 0.52, -0.045], [Math.PI / 2, 0, 0]);
      b.add(box(w * 0.98, 0.004, 0.005, 0.001, 1), "glow", cx.neon, [0, y - 0.0025, 0]);
      b.halo([w * 1.5, h * 1.5], cx.neon, 0.26, [0, mid, -0.08]);
    } else if (lv === 4) {
      // Around him, on an arm, light behind it.
      b.add(cyl(0.036, 0.024), "metal", "#50545f", [0, 0, -0.13]);
      b.add(tube([[0, 0.02, -0.13], [0, mid - 0.03, -0.13], [0, mid, -0.1], [0, mid, -0.04]], 0.015, { soft: false, seg: 10 }), "metal", "#6b7180");
      for (const s of [-1, 1]) b.add(slab(shape([[0, 0], [w * 0.3, -0.035], [w * 0.3, -0.028], [0, 0.012]]), 0.004, 0.001), "glow", cx.neon, [0, mid, -0.044], undefined, [s, 1, 1]);
      b.halo([w * 1.8, h * 2.2], cx.neon, 0.55, [0, mid, -0.16]);
    } else {
      // The best there is: a walnut foot, gold, a small display for the rate.
      b.add(slab(shape(rrect(0.34, 0.2, 0.05, 8)), 0.024, 0.008, 3), "wood", WOODS.walnut, [0, 0.012, -0.05], [-Math.PI / 2, 0, 0], 1, { along: 0 });
      b.add(slab(shape(rrect(0.346, 0.206, 0.053, 8)), 0.006, 0.002), "gold", GOLD, [0, 0.004, -0.05], [-Math.PI / 2, 0, 0]);
      for (const s of [-1, 1]) b.add(tube([[s * 0.05, 0.02, -0.06], [s * 0.03, mid * 0.6, -0.075], [s * 0.012, mid, -0.05]], 0.0085, { seg: 9 }), "gold", GOLD);
      for (const s of [-1, 1]) b.add(bent(w * 0.4, 0.004, 0.004, bow * 0.16), "glow", cx.neon, [s * w * 0.28, y - 0.006, 0.01], s * -0.16);
      const k = canvas(192, 64);
      const x = k.getContext("2d");
      x.fillStyle = "#07090e";
      x.fillRect(0, 0, 192, 64);
      text(x, "540", 66, 35, 46, cx.neon);
      text(x, "Hz", 144, 38, 30, "#ffd983");
      b.add(box(0.098, 0.036, 0.012, 0.004), "gold", GOLD, [0, y - 0.044, 0.004]);
      b.pic(0.09, 0.03, k, [0, y - 0.026, 0.0104], 0, { lit: 1.4 });
      b.halo([w * 1.8, h * 2.3], cx.neon, 0.6, [0, mid, -0.12]);
    }
    if (lv > 3) {
      const m = lv === 5 ? ["gold", GOLD] : ["metal", "#3a3e48"];
      b.add(rod(0.011, w * 0.62, 14), ...m, [0, top + 0.022, 0.03]);
      b.add(box(w * 0.58, 0.004, 0.01, 0.001, 1), "glow", "#ffe6c4", [0, top + 0.0095, 0.033]);
      b.add(box(0.034, 0.034, 0.045, 0.008), ...m, [0, top - 0.004, 0.0]);
    }
  }
  if (light) b.light("#9fc4ff", 0.55, 1.6, [0, mid, 0.35]);
  return w;
}

// ---- PC: stands, front toward +z, its glass side toward -x ----------------------------------

function fan(b, size, color, at, turn, lit = true) {
  const r = 0.056; // drawn at one size, so a small one keeps its form
  b.in(at, turn, () => {
    b.add(slab(shape(rrect(r * 2.1, r * 2.1, r * 0.25), [circle(r * 0.93, 30)]), 0.02, 0.003), "satin", INK);
    b.add(ring(r * 0.88, r * 0.055, 34, 6), lit ? "glow" : "satin", lit ? neon(color) : "#3a3e48", [0, 0, 0.006], [Math.PI / 2, 0, 0]);
    b.add(cyl(r * 0.28, 0.014, r * 0.26, 0.003, 18), "satin", "#2a2e38", [0, 0, 0], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 7; i++) {
      const g = sheet((u, v) => [(u - 0.5) * r * (0.3 + 0.3 * v), r * (0.24 + 0.58 * v), (u - 0.5) * 0.014 + 0.004], 2, 2);
      b.add(g, "leaf", lit ? mix("#2b2f3a", neon(color), 0.4) : "#2b2f3a", undefined, [0, 0, (i / 7) * Math.PI * 2]);
    }
  }, size / r);
}
/** What is inside, seen through the glass at -x. Box of w x h x d, its floor at y0. `lv` 1 to 3. */
function guts(b, w, h, d, lv, cx, color) {
  const x = w / 2 - 0.02;
  const lit = neon(color);
  const pale = lv === 3;
  const part = pale ? "#eef0f4" : lv === 1 ? "#3a3f4b" : "#343a49";
  const face = (at, turn, fn) => b.in(at, [0, -Math.PI / 2, turn ?? 0], fn); // local +z looks out of the glass
  const [mh, md, my, mz] = [h * 0.6, d * 0.6, h * 0.28, -d * 0.13];
  // The board: its plate, chips, coolers of its own.
  b.add(box(0.005, mh, md, 0.002, 1), "satin", pale ? "#dfe3ea" : lv === 1 ? "#1d5a3c" : "#10151f", [x, my, mz]);
  b.add(box(0.03, mh * 0.3, 0.032, 0.005), "metal", part, [x - 0.016, my + mh * 0.6, mz - md * 0.37]);
  b.add(box(0.026, 0.026, md * 0.36, 0.005), "metal", part, [x - 0.014, my + mh * 0.9, mz - md * 0.05]);
  for (let i = 0; i < 6; i++) b.add(box(0.032, mh * 0.3, 0.002, 0.0005, 1), "metal", shade(part, 0.08), [x - 0.017, my + mh * 0.6, mz - md * 0.37 - 0.013 + i * 0.0052]);
  face([x - 0.004, my + mh * 0.18, mz + md * 0.28], 0, () => {
    b.add(slab(shape(rrect(0.062, 0.062, 0.008)), 0.012, 0.003), "metal", part);
    if (lv > 1) b.add(slab(shape([[-0.02, -0.02], [-0.012, -0.02], [0.02, 0.02], [0.012, 0.02]]), 0.002, 0), "glow", lit, [0, 0, 0.0075]);
  });
  for (let i = 0; i < 3; i++) b.add(box(0.006, 0.008, 0.05, 0.001, 1), "satin", lv === 1 ? "#e8e2d0" : "#2b303c", [x - 0.005, my + mh * (0.08 + i * 0.13), mz - md * 0.2]);
  // Memory.
  const sticks = lv === 1 ? 2 : 4;
  for (let i = 0; i < sticks; i++) {
    const zz = mz + md * 0.26 + i * 0.0125;
    b.add(box(0.032, mh * 0.36, 0.007, 0.0015, 1), "satin", lv === 1 ? "#24703f" : part, [x - 0.018, my + mh * 0.52, zz]);
    if (lv > 1) b.add(box(0.007, mh * 0.35, 0.0078, 0.002, 1), "glow", lit, [x - 0.036, my + mh * 0.525, zz]);
  }
  // What keeps the chip cool.
  const cpu = [x - 0.006, my + mh * 0.7, mz + md * 0.02];
  if (lv === 1) face([cpu[0] - 0.014, cpu[1], cpu[2]], 0, () => fan(b, 0.036, "#888", [0, 0, 0.008], 0, false));
  else if (lv === 2) {
    // A tower of fins with its own fan.
    for (let i = 0; i < 11; i++) b.add(box(0.0022, 0.098, 0.05, 0.0005, 1), "metal", "#aeb5c2", [cpu[0] - 0.02 - i * 0.0085, cpu[1] - 0.05, cpu[2] - 0.012]);
    for (const k of [-0.03, 0, 0.03]) b.add(rod(0.004, 0.12, 8), "metal", "#c98052", [cpu[0] - 0.12, cpu[1] + k, cpu[2] - 0.012]);
    b.add(box(0.008, 0.102, 0.056, 0.002), "satin", INK, [cpu[0] - 0.116, cpu[1] - 0.051, cpu[2] - 0.012]);
    b.add(box(0.004, 0.05, 0.005, 0.001, 1), "glow", lit, [cpu[0] - 0.121, cpu[1] - 0.025, cpu[2] - 0.012]);
    b.in([cpu[0] - 0.066, cpu[1], cpu[2] + 0.026], 0, () => fan(b, 0.044, color, [0, 0, 0], 0));
  } else {
    // A water block with a lit face.
    face([cpu[0] - 0.012, cpu[1], cpu[2]], 0, () => {
      b.add(cyl(0.036, 0.034, 0.034, 0.004, 36), "gloss", part, [0, 0, -0.014], [Math.PI / 2, 0, 0]);
      b.add(ring(0.03, 0.0026, 36, 7), "glow", lit, [0, 0, 0.021], [Math.PI / 2, 0, 0]);
      b.add(cyl(0.026, 0.002, 0.026, 0.0005, 30), "dim", mix(lit, "#05070c", 0.72), [0, 0, 0.0195], [Math.PI / 2, 0, 0]);
      b.add(ball(0.007, 12), "glow", lit, [0, 0, 0.02]);
    });
  }
  // A radiator under the roof, its fans looking down.
  if (lv >= 3) {
    b.add(box(w * 0.5, 0.026, d * 0.72, 0.004), "satin", part, [0.0, h * 0.94, 0]);
    for (let i = 0; i < 3; i++) b.add(box(0.004, 0.006, d * 0.2, 0.001, 1), "glow", lit, [-w * 0.25, h * 0.932, (i - 1) * d * 0.235]);
  }
  if (lv === 3) for (const k of [-0.012, 0.012]) b.add(tube([[cpu[0] - 0.03, cpu[1], cpu[2] + k + 0.02], [cpu[0] - 0.075, cpu[1] + 0.02, cpu[2] + 0.05 + k], [cpu[0] - 0.075, h * 0.88, cpu[2] + 0.075 + k * 1.6], [cpu[0] - 0.06, h * 0.94, cpu[2] + 0.08 + k * 1.6]], 0.0062, { seg: 9 }), "rubber", "#eef0f4");
  // The graphics card.
  const gl = d * [, 0.44, 0.58, 0.62][lv];
  {
    const gc = [, "#c2412d", "#2b303d", "#f4f5f8"][lv];
    const [gw, gy, gz] = [w * 0.5, h * 0.37, mz + md / 2 - gl / 2 + (lv > 1 ? d * 0.05 : 0)];
    b.add(box(gw, 0.034, gl, 0.006), "satin", gc, [x - gw / 2, gy, gz]);
    b.add(box(gw * 1.02, 0.004, gl * 1.01, 0.001, 1), "metal", lv === 3 ? "#c9ced8" : "#4a505e", [x - gw / 2, gy + 0.034, gz]);
    const e = x - gw - 0.001;
    if (lv === 1) {
      b.add(box(0.002, 0.02, gl * 0.4, 0.0005, 1), "satin", "#f3ead2", [e, gy + 0.007, gz]);
      // Still with the tag it was sold with.
      b.add(box(0.002, 0.04, 0.03, 0.0005, 1), "matte", "#ffd34d", [e - 0.003, gy - 0.032, gz + gl * 0.3], [0.12, 0, 0]);
    } else {
      b.add(box(0.003, 0.006, gl * 0.62, 0.001, 1), "glow", lit, [e, gy + 0.018, gz - gl * 0.12]);
      b.add(box(0.004, 0.026, gl * 0.16, 0.001, 1), "gloss", INK, [e, gy + 0.004, gz + gl * 0.36]);
    }
    for (let i = 0; i < 3; i++) b.add(tube([[e + 0.006, gy + 0.03, gz + gl * 0.1 + i * 0.009], [e - 0.004, gy + 0.05, gz + gl * 0.14 + i * 0.009], [e + 0.03, gy + 0.02, gz + gl * 0.5 + 0.02 + i * 0.006], [e + 0.05, h * 0.14, gz + gl * 0.5 + 0.026 + i * 0.006]], 0.0032, { seg: 6 }), "rubber", lv === 1 ? ["#e8c23c", "#1b1d23", "#c9402f"][i] : lv === 3 ? "#ffffff" : i === 1 ? RED : "#15171d");
  }
  if (lv > 1) b.light(mix(lit, "#ffffff", 0.35), 0.35, 0.8, [-w * 0.2, h * 0.72, d * 0.2]);
  // The shroud over the power supply: slots, and its plate.
  const sx = -w / 2 + 0.009;
  for (let i = 0; i < 7; i++) b.add(box(0.002, h * 0.06, 0.006, 0.0005, 1), "matte", pale ? "#b9bfca" : "#0c0e13", [sx, h * 0.055, -d * 0.36 + i * 0.013]);
}
/**
 * The two dream machines: a glass tank seen from two sides, lit fans on every wall, the card standing up, water in his
 * colour. 4 is black glass and light; 5 is taller, walnut and gold, with two cards, two tanks and a screen of its own.
 */
export const TANKS = { 4: { w: 0.31, h: 0.52, d: 0.47 }, 5: { w: 0.35, h: 0.63, d: 0.5 } };
function tank(b, lv, cx, flat) {
  const { w, h, d } = TANKS[lv];
  const best = lv === 5;
  const [lit, two] = [neon(cx.accent), best ? "#ffcf70" : turned(cx.accent, 0.16)];
  const [body, trim, trimS] = [best ? "#191b22" : "#14161d", best ? GOLD : "#6b7180", best ? "gold" : "metal"];
  const wall = w / 2 - 0.014;
  const look = (at, fn) => b.in(at, [0, -Math.PI / 2, 0], fn); // local +z looks out of the side glass
  const foot = best ? 0.05 : 0.03;
  // Feet, plinth, roof.
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add(cyl(0.014, foot, 0.018, 0.003, 20), trimS, trim, [x * (w / 2 - 0.035), 0, z * (d / 2 - 0.04)]);
  b.add(box(w * 0.86, 0.004, d * 0.88, 0.001, 1), "glow", lit, [0, foot - 0.003, 0]);
  b.in([0, foot, 0], 0, () => {
    const [ws, wc] = best ? ["wood", WOODS.walnut] : ["satin", body];
    b.add(box(w + 0.012, 0.03, d + 0.012, 0.008, 3), ws, wc, undefined, undefined, 1, { along: 2 });
    b.add(box(w + 0.012, 0.03, d + 0.012, 0.008, 3), ws, wc, [0, h - 0.03, 0], undefined, 1, { along: 2 });
    for (const y of [0.03, h - 0.034]) b.add(box(w + 0.006, 0.004, d + 0.006, 0.001, 1), best ? "gold" : "glow", best ? GOLD : lit, [0, y, 0]);
    b.add(box(0.014, h - 0.05, d, 0.003), "satin", body, [w / 2 - 0.007, 0.025, 0]);
    b.add(box(w, h - 0.05, 0.014, 0.003), "satin", body, [0, 0.025, -d / 2 + 0.007]);
    // Fans: three on the floor, a column by the front, one or two at the back; the fourth wall is the board.
    for (let i = 0; i < 3; i++) fan(b, 0.066, i % 2 ? two : lit, [-0.012, 0.045, (i - 1) * d * 0.302], [-Math.PI / 2, 0, 0]);
    const col = best ? 4 : 3;
    for (let i = 0; i < col; i++) look([wall - 0.012, 0.115 + i * 0.136, d / 2 - 0.08], () => fan(b, 0.062, i % 2 ? two : lit, [0, 0, 0], 0));
    for (let i = 0; i < (best ? 2 : 1); i++) fan(b, 0.06, i ? lit : two, [-0.03, h - 0.115 - i * 0.135, -d / 2 + 0.026], 0);
    // The board: armour, chips, memory.
    const [bz, by] = [-0.07, h - 0.17];
    b.add(box(0.006, h * 0.66, d * 0.62, 0.002, 1), "satin", "#0c0f16", [wall - 0.002, h * 0.27, bz]);
    b.add(box(0.034, 0.12, 0.04, 0.006), "metal", "#8d96a8", [wall - 0.018, by - 0.06, bz - 0.105]);
    b.add(box(0.03, 0.034, 0.13, 0.006), "metal", "#8d96a8", [wall - 0.016, h - 0.075, bz - 0.01]);
    b.add(box(0.005, 0.1, 0.006, 0.001, 1), "glow", two, [wall - 0.036, by - 0.05, bz - 0.105]);
    for (let i = 0; i < 4; i++) {
      b.add(box(0.036, 0.125, 0.0085, 0.002), "satin", best ? "#e9ebf0" : "#2a2f3b", [wall - 0.02, by - 0.062, bz + 0.074 + i * 0.0145]);
      b.add(box(0.011, 0.123, 0.0092, 0.003, 1), "glow", i % 2 ? two : lit, [wall - 0.041, by - 0.061, bz + 0.074 + i * 0.0145]);
    }
    // The water block, with a small screen.
    const cpu = [wall - 0.03, by, bz + 0.005];
    look(cpu, () => {
      b.add(slab(shape(rrect(0.09, 0.09, 0.02)), 0.036, 0.006, 3), best ? "gold" : "metal", best ? GOLD : "#8d96a8");
      b.add(slab(shape(rrect(0.074, 0.074, 0.014)), 0.004, 0.001), "gloss", INK, [0, 0, 0.0185]);
      b.add(ring(0.029, 0.0032, 40, 8), "glow", lit, [0, 0, 0.022], [Math.PI / 2, 0, 0]);
      b.add(ball(0.011, 14), "glow", two, [0, 0, 0.02], undefined, [1, 1, 0.5]);
    });
    // The cards, standing: three fans each.
    const [gl, gh] = [0.33, 0.135];
    const gx = wall - 0.115;
    const cards = best ? [0.145, 0.298] : [0.165];
    cards.forEach((y, k) => look([gx, y, -0.055], () => {
      b.add(slab(shape([[-gl / 2, -gh / 2], [gl / 2 - 0.025, -gh / 2], [gl / 2, -gh / 2 + 0.025], [gl / 2, gh / 2], [-gl / 2 + 0.025, gh / 2], [-gl / 2, gh / 2 - 0.025]]), 0.05, 0.008, 3), "satin", best ? "#efece4" : "#2b303d");
      for (let i = 0; i < 3; i++) fan(b, 0.05, (i + k) % 2 ? two : lit, [(i - 1) * 0.105, -0.004, 0.021], 0);
      b.add(box(gl * 0.86, 0.006, 0.006, 0.002, 1), "glow", k ? two : lit, [0.006, gh / 2 - 0.007, 0.024]);
      b.add(box(gl * 0.96, 0.006, 0.052, 0.002, 1), best ? "gold" : "metal", best ? GOLD : "#8d96a8", [0.004, gh / 2 - 0.001, 0]);
    }));
    // Tanks of water by the front, and bent pipes as thick as a finger.
    const tx = -w / 2 + 0.075;
    const tz = d / 2 - 0.07;
    const water = (pts, c) => b.add(tube(pts, 0.0095, { soft: false, seg: 12 }), "lamp", c);
    const joint = (at, turn) => b.add(cyl(0.0145, 0.018, 0.0145, 0.003, 20), best ? "gold" : "chrome", best ? GOLD : "#dfe3ea", at, turn);
    const lines = best ? [[tx, lit], [tx + 0.085, two]] : [[tx + 0.03, lit]];
    const [t0, t1] = [0.06, best ? 0.36 : 0.3];
    for (const [x, c] of lines) {
      b.add(cyl(0.032, t1 - t0, 0.032, 0.004, 32), "lamp", mix(c, "#ffffff", 0.08), [x, t0, tz]);
      for (const y of [t0 - 0.012, t1 - 0.006]) b.add(cyl(0.037, 0.026, 0.037, 0.005, 32), best ? "gold" : "chrome", best ? GOLD : "#aab2c0", [x, y, tz]);
      b.halo(0.3, c, 0.5, [x, (t0 + t1) / 2, tz + 0.035]);
    }
    const cx0 = cpu[0] - 0.075;
    const [front, back] = [lines[0], lines.at(-1)];
    water([[cpu[0] - 0.015, by + 0.026, cpu[2] + 0.02], [cx0, by + 0.026, cpu[2] + 0.02], [cx0, by + 0.026, tz], [back[0], by + 0.026, tz], [back[0], t1, tz]], back[1]);
    water([[cpu[0] - 0.015, by - 0.026, cpu[2] - 0.02], [cx0 - 0.03, by - 0.026, cpu[2] - 0.02], [cx0 - 0.03, h - 0.035, cpu[2] - 0.02]], lit);
    water([[cx0 - 0.03, h - 0.035, 0.05], [cx0 - 0.03, h - 0.075, 0.05], [front[0], h - 0.075, 0.05], [front[0], h - 0.075, tz], [front[0], t1, tz]], front[1]);
    for (const y of [0.026, -0.026]) joint([cpu[0] - 0.02, by + y, cpu[2] + (y > 0 ? 0.02 : -0.02)], [0, 0, Math.PI / 2]);
    for (const [x] of lines) joint([x, t1 + 0.012, tz]);
    // Light along the roof; a real lamp, so the metal inside is seen.
    for (const z of [-0.5, 0, 0.5]) b.add(box(w * 0.7, 0.006, 0.014, 0.002, 1), "glow", z ? lit : two, [-0.01, h - 0.042, z * d * 0.7]);
    b.light(mix(lit, "#ffffff", 0.5), best ? 1.1 : 0.9, 1.1, [-w * 0.25, h * 0.62, d * 0.18]);
    b.halo([d * 0.9, h * 0.9], lit, 0.22, [wall - 0.008, h * 0.55, 0], [0, -Math.PI / 2, 0]);
    // Dark glass on two sides: it keeps the light in, and takes no veil from the room.
    b.add(box(0.003, h - 0.06, d - 0.008, 0.001, 1), "smoke", "#10141f", [-w / 2 + 0.002, 0.03, 0], undefined, 1, { quiet: true });
    b.add(box(w - 0.008, h - 0.06, 0.003, 0.001, 1), "smoke", "#10141f", [0, 0.03, d / 2 - 0.002], undefined, 1, { quiet: true });
    for (const [x, z] of best ? [[-1, 1], [1, 1], [-1, -1]] : [[1, 1], [-1, -1]]) b.add(box(0.012, h - 0.05, 0.012, 0.003), trimS, trim, [x * (w / 2 - 0.006), 0.025, z * (d / 2 - 0.006)]);
    if (best) {
      // Its own screen under the glass, and a handle.
      const c = canvas(384, 96);
      const x = c.getContext("2d");
      x.fillStyle = "#06080d";
      x.fillRect(0, 0, 384, 96);
      text(x, "999", 78, 52, 62, lit);
      text(x, "FPS", 182, 60, 32, "#ffd983");
      for (let i = 0; i < 11; i++) {
        x.fillStyle = i > 7 ? "#ffcf70" : lit;
        x.fillRect(232 + i * 13, 78 - (18 + ((i * 29) % 42)), 8, 18 + ((i * 29) % 42));
      }
      b.add(box(0.226, 0.064, 0.014, 0.004), "gold", GOLD, [0, 0.032, d / 2 - 0.002]);
      b.in([0, 0.064, d / 2 + 0.0055], 0, () => b.pic(0.214, 0.0535, c, undefined, 0, { lit: 1.5 }), flat ? [-1, 1, 1] : 1);
      b.add(tube([[-0.08, h - 0.004, 0], [-0.08, h + 0.04, 0], [0.08, h + 0.04, 0], [0.08, h - 0.004, 0]], 0.01, { soft: false, seg: 10 }), "gold", GOLD);
    }
    b.halo(h * 1.7, lit, best ? 0.2 : 0.16, [0, h * 0.5, -d / 2 - 0.03]);
  });
}
/** `flip`: its glass on the other side, for a desk seen from the right. */
export function tower(b, lv, cx, flip = false) {
  if (flip) return b.in([0, 0, 0], 0, () => tower(b, lv, cx, null), [-1, 1, 1]);
  if (lv > 3) return tank(b, lv, cx, flip === null);
  if (lv === 0) {
    const c = "#d8cfba";
    const [w, h, d] = [0.19, 0.4, 0.4];
    b.add(box(w, h, d, 0.008), "satin", c, [0, 0.008, 0]);
    b.add(box(w * 0.98, h * 0.98, 0.02, 0.008), "satin", shade(c, 0.04), [0, 0.012, d / 2]);
    for (const [y, k] of [[0.34, 0.04], [0.292, 0.04]]) {
      b.add(box(w * 0.82, k, 0.012, 0.003), "satin", shade(c, -0.06), [0, y, d / 2 + 0.007]);
      b.add(box(w * 0.7, 0.003, 0.004, 0.001, 1), "matte", "#5b5444", [0, y + k * 0.5, d / 2 + 0.013]);
    }
    b.add(box(0.07, 0.022, 0.01, 0.002), "matte", "#2b2822", [0.02, 0.252, d / 2 + 0.008]);
    b.add(cyl(0.014, 0.01, 0.012, 0.002, 18), "satin", "#efe8d8", [0.05, 0.2, d / 2 + 0.008], [Math.PI / 2, 0, 0]);
    b.add(ball(0.004, 8), "glow", "#6dff8b", [0.02, 0.2, d / 2 + 0.012]);
    b.add(ball(0.004, 8), "lamp", "#ffb13d", [0.005, 0.2, d / 2 + 0.012]);
    for (let i = 0; i < 8; i++) b.add(box(w * 0.66, 0.004, 0.004, 0.001, 1), "matte", "#8d8571", [0, 0.05 + i * 0.013, d / 2 + 0.009]);
    // A sticker from school.
    b.add(cyl(0.02, 0.002, 0.02, 0.0005, 20), "satin", "#e8584a", [-0.055, 0.21, d / 2 + 0.01], [Math.PI / 2, 0, 0]);
    b.add(box(0.034, 0.024, 0.003, 0.001, 1), "satin", "#4aa3df", [-0.055, 0.15, d / 2 + 0.01], [0, 0, 0.2]);
    return;
  }
  const P = [,
    { w: 0.19, h: 0.39, d: 0.39, c: "#4a4d57", glow: "#8a8f9a", fans: 1, small: true },
    { w: 0.21, h: 0.43, d: 0.42, c: "#1b1e27", glow: "#ff4b43", fans: 3 },
    { w: 0.22, h: 0.45, d: 0.43, c: "#f0f1f4", glow: "accent", fans: 3, read: "240" },
  ][lv];
  const { w, h, d } = P;
  const glow = P.glow === "accent" ? cx.accent : P.glow;
  const t = 0.012;
  const y0 = 0.018;
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add(cyl(0.013, y0, 0.012, 0.002, 12), "rubber", INK, [x * (w / 2 - 0.03), 0, z * (d / 2 - 0.04)]);
  b.in([0, y0, 0], 0, () => {
    b.add(box(w, t, d, 0.004), "satin", P.c);
    b.add(box(w, t, d, 0.004), "satin", P.c, [0, h - t, 0]);
    b.add(box(t, h - t, d, 0.004), "satin", P.c, [w / 2 - t / 2, t / 2, 0]);
    b.add(box(w, h - t, t, 0.004), "satin", P.c, [0, t / 2, -d / 2 + t / 2]);
    b.add(box(w - t, h * 0.13, d - t, 0.004), "satin", shade(P.c, P.c > "#8" ? -0.05 : 0.03), [0, t * 0.8, 0]);
    guts(b, w, h, d, lv, cx, glow);
      b.add(box(w, h - t, 0.02, 0.006), "satin", P.c, [0, t / 2, d / 2 - 0.01]);
      const r = P.small ? 0.055 : 0.058;
      for (let i = 0; i < P.fans; i++) fan(b, r, glow, [0, h * (P.fans === 1 ? 0.29 : 0.19 + i * 0.275), d / 2 + 0.006], 0, !P.small);
      if (P.small) {
        // An office case with its side left open: two bays, a badge, no light but the button.
        for (const k of [0.8, 0.68]) {
          b.add(box(w * 0.82, 0.04, 0.01, 0.003), "satin", shade(P.c, 0.05), [0, h * k, d / 2 + 0.003]);
          b.add(box(w * 0.6, 0.003, 0.003, 0.0005, 1), "matte", INK, [0, h * k + 0.02, d / 2 + 0.0085]);
        }
        b.add(cyl(0.011, 0.008, 0.01, 0.002, 18), "satin", "#cfd4de", [w * 0.28, h * 0.57, d / 2 + 0.002], [Math.PI / 2, 0, 0]);
        b.add(ball(0.0035, 8), "glow", "#59ff9c", [w * 0.12, h * 0.57, d / 2 + 0.002]);
        b.add(box(0.034, 0.022, 0.003, 0.001, 1), "satin", "#4aa3df", [-w * 0.26, h * 0.55, d / 2 + 0.002], [0, 0, 0.1]);
      }
      if (lv === 2) for (const s of [-1, 1]) b.add(slab(shape([[0, 0], [0.012, 0.02], [0.012, h * 0.86], [0, h * 0.9]]), 0.01, 0.003), "glow", RED, [s * w * 0.485, h * 0.04, d / 2 + 0.002], undefined, [-s * 0.55, 1, 1]);
      // The glass side.
      if (!P.small) b.add(box(0.004, h * 0.84, d * 0.94, 0.001, 1), "smoke", lv === 3 ? "#cfe0f5" : "#4a5468", [-w / 2 + 0.002, h * 0.13, 0], undefined, 1, { quiet: true });
      b.add(box(0.006, h * 0.13, d, 0.002, 1), "satin", P.c, [-w / 2 + 0.003, 0, 0]);
    if (P.read) {
      const c = canvas(128, 64);
      const x = c.getContext("2d");
      x.fillStyle = "#06080d";
      x.fillRect(0, 0, 128, 64);
      text(x, P.read, 64, 35, 48, neon(glow));
      const at = [0, h * 0.93, d / 2 + 0.0015];
      b.in(at, 0, () => b.pic(0.085, 0.0425, c, undefined, 0, { lit: 1.4 }), flip === null ? [-1, 1, 1] : 1);
    }
    if (!P.small) b.halo(h * 1.5, neon(glow), 0.16, [-w * 0.1, h * 0.55, d / 2 + 0.03]);
  });
}

// ---- internet --------------------------------------------------------------------------------

export function net(b, lv, cx) {
  if (lv === 0) {
    const c = "#e9e4d6";
    b.add(box(0.2, 0.034, 0.14, 0.01, 3), "satin", c, [0, 0.004, 0]);
    b.in([0.075, 0.02, -0.06], [-0.1, 0, -0.18], () => {
      b.add(cyl(0.008, 0.03), "satin", shade(c, -0.1));
      b.add(cyl(0.0065, 0.16, 0.005, 0.002, 12), "satin", shade(c, -0.04), [0, 0.025, 0]);
    });
    for (let i = 0; i < 4; i++) b.add(ball(0.0035, 8), i === 1 ? "lamp" : "glow", i === 1 ? "#ffa53a" : "#58e27d", [-0.07 + i * 0.018, 0.021, 0.0705]);
    for (let i = 0; i < 7; i++) b.add(box(0.05, 0.002, 0.004, 0.0005, 1), "matte", "#aaa391", [0.045, 0.0375, -0.035 + i * 0.011]);
    // Shared by the whole house: a note with the password.
    const n = canvas(128);
    const x = n.getContext("2d");
    x.fillStyle = "#ffe169";
    x.fillRect(0, 0, 128, 128);
    text(x, "Wi-Fi", 64, 38, 34, "#5a4a12", { font: "Comic Sans MS, cursive" });
    text(x, "goal123", 64, 82, 26, "#5a4a12", { font: "Comic Sans MS, cursive" });
    b.pic(0.055, 0.055, n, [-0.03, 0.039, 0.005], [-Math.PI / 2, 0.2, 0]);
    return;
  }
  if (lv === 1) {
    b.add(box(0.22, 0.03, 0.14, 0.006), "satin", "#22262f", [0, 0.006, 0]);
    b.add(box(0.16, 0.003, 0.1, 0.001, 1), "gloss", "#0f1218", [0, 0.0355, 0.0]);
    for (const s of [-1, 1]) b.add(box(0.014, 0.15, 0.006, 0.003), "satin", "#22262f", [s * 0.098, 0.028, -0.06], [-0.12, 0, s * -0.12]);
    for (let i = 0; i < 6; i++) b.add(box(0.008, 0.003, 0.003, 0.001, 1), "glow", "#58b9ff", [-0.06 + i * 0.016, 0.02, 0.0705]);
    // The cable, and what is left of it in a coil.
    const y = "#f4c531";
    b.add(box(0.014, 0.011, 0.02, 0.002), "satin", "#d9dce2", [0.07, 0.013, 0.078]);
    cable(b, [[0.07, 0.018, 0.085], [0.09, 0.008, 0.12], [0.15, 0.006, 0.11], [0.17, 0.006, 0.05]], y, 0.0045);
    for (let i = 0; i < 3; i++) b.add(ring(0.045 + i * 0.002, 0.0045, 30, 6), "rubber", shade(y, i * 0.02), [0.17, 0.006 + i * 0.008, 0.005], [0.02 * i, 0, 0.03 * i]);
    return;
  }
  if (lv === 2) {
    b.add(lathe([[0, 0], [0.058, 0], [0.062, 0.005], [0.06, 0.012], [0.05, 0.014], [0.053, 0.03], [0.05, 0.165], ...arc(0.026, 0.165, 0.024, 0, Math.PI / 2, 7), [0, 0.189]], 36, 0.9), "satin", "#f3f4f6");
    b.add(ring(0.052, 0.0022, 40, 6), "glow", "#7fe0ff", [0, 0.022, 0]);
    b.halo(0.2, "#7fe0ff", 0.4, [0, 0.02, 0.056]);
    b.add(box(0.11, 0.085, 0.024, 0.006), "satin", "#e8eaee", [0.14, 0.002, -0.02]);
    for (let i = 0; i < 4; i++) b.add(ball(0.003, 8), "glow", "#5df08f", [0.105 + i * 0.014, 0.068, -0.0075]);
    cable(b, [[0.14, 0.01, -0.008], [0.15, 0.006, 0.05], [0.08, 0.005, 0.085], [0.0, 0.006, 0.06]], "#3fd0b0", 0.0028);
    return;
  }
  // His own line: a small rack.
  const [w, h, d] = [0.42, 0.52, 0.36];
  b.add(box(w, 0.02, d, 0.005), "satin", INK, [0, 0.02, 0]);
  b.add(box(w, 0.02, d, 0.005), "satin", INK, [0, h, 0]);
  for (const s of [-1, 1]) {
    b.add(box(0.014, h - 0.03, d, 0.003), "satin", "#1b1e27", [s * (w / 2 - 0.007), 0.03, 0]);
    for (const z of [-1, 1]) b.add(cyl(0.02, 0.022, 0.018, 0.003, 12), "rubber", "#0c0d11", [s * (w / 2 - 0.04), 0, z * (d / 2 - 0.05)]);
  }
  b.add(box(w, h - 0.03, 0.012, 0.003), "satin", "#1b1e27", [0, 0.03, -d / 2 + 0.006]);
  const r = dice(4);
  const rows = [["#2a2f3b", 24], ["#e6e8ec", 12], ["#2a2f3b", 24], ["#363c4a", 0], ["#2a2f3b", 8]];
  rows.forEach(([c, n], i) => {
    const y = 0.07 + i * 0.086;
    b.add(box(w - 0.05, 0.066, d * 0.8, 0.004), "metal", c, [0, y, 0.01]);
    for (let k = 0; k < n; k++) {
      const x = -w / 2 + 0.05 + (k % (n / (n > 12 ? 2 : 1))) * ((w - 0.12) / (n > 12 ? n / 2 : n));
      b.add(box(0.012, 0.012, 0.004, 0.001, 1), "matte", "#0b0d12", [x, y + (k >= 12 ? 0.012 : 0.036), d * 0.4 + 0.011]);
      b.add(ball(0.0028, 6), "glow", r() > 0.25 ? "#5df08f" : "#ffb03a", [x, y + (k >= 12 ? 0.029 : 0.053), d * 0.4 + 0.013]);
    }
    if (!n) for (let k = 0; k < 4; k++) fan(b, 0.027, cx.accent, [-0.12 + k * 0.08, y + 0.033, d * 0.4 + 0.008], 0);
  });
  for (let i = 0; i < 6; i++) {
    const x = -0.15 + i * 0.045;
    b.add(tube([[x, 0.09, d * 0.4 + 0.015], [x + 0.01, 0.12, d * 0.4 + 0.05], [x + 0.005, 0.19, d * 0.4 + 0.05], [x, 0.2, d * 0.4 + 0.015]], 0.004, { seg: 6 }), "rubber", i % 2 ? cx.accent : "#f4c531");
  }
  b.add(box(w * 0.9, 0.006, 0.008, 0.002, 1), "glow", cx.neon, [0, h + 0.006, d / 2]);
}

// ---- second screen ------------------------------------------------------------------------------

const boards = new WeakMap();
function board(kind, cx) {
  const by = boards.get(cx) ?? new Map();
  boards.set(cx, by);
  if (by.has(kind)) return by.get(kind);
  const tall = kind === "list";
  const c = canvas(tall ? 256 : 512, tall ? 512 : 300);
  const x = c.getContext("2d");
  const [w, h] = [c.width, c.height];
  x.fillStyle = "#0b1220";
  x.fillRect(0, 0, w, h);
  if (tall) {
    x.fillStyle = cx.accent;
    x.fillRect(0, 0, w, 44);
    text(x, "REPLAYS", 20, 24, 24, "#fff", { align: "left" });
    for (let i = 0; i < 11; i++) {
      x.fillStyle = i === 2 ? "#1d3566" : i % 2 ? "#101a2d" : "#0d1626";
      x.fillRect(0, 50 + i * 42, w, 40);
      x.fillStyle = i % 3 ? "#58d68d" : "#ef6351";
      x.fillRect(12, 62 + i * 42, 8, 16);
      x.fillStyle = "#c9d6ee";
      x.fillRect(32, 62 + i * 42, 90 + ((i * 37) % 50), 7);
      x.fillStyle = "#5f7397";
      x.fillRect(32, 76 + i * 42, 60 + ((i * 53) % 70), 5);
      x.fillStyle = "#c9d6ee";
      x.fillRect(210, 64 + i * 42, 30, 12);
    }
  } else {
    // The pitch from above, with a play drawn on it.
    x.strokeStyle = "#3f6fb5";
    x.lineWidth = 4;
    x.strokeRect(24, 24, 330, 190);
    x.beginPath();
    x.moveTo(189, 24);
    x.lineTo(189, 214);
    x.stroke();
    x.beginPath();
    x.arc(189, 119, 34, 0, 7);
    x.stroke();
    x.strokeRect(24, 84, 26, 70);
    x.strokeRect(328, 84, 26, 70);
    for (const [px, py, k] of [[80, 70, 0], [120, 160, 0], [150, 100, 0], [230, 80, 1], [270, 150, 1], [310, 110, 1]]) {
      x.fillStyle = k ? "#ff8a3c" : "#4aa3ff";
      x.beginPath();
      x.arc(px, py, 10, 0, 7);
      x.fill();
    }
    x.setLineDash([10, 8]);
    x.strokeStyle = "#ffd34d";
    x.beginPath();
    x.moveTo(120, 160);
    x.bezierCurveTo(170, 210, 230, 190, 338, 118);
    x.stroke();
    x.setLineDash([]);
    for (let i = 0; i < 7; i++) {
      x.fillStyle = i % 2 ? "#ff8a3c" : "#4aa3ff";
      x.fillRect(374 + i * 18, 210 - (40 + ((i * 47) % 120)), 11, 40 + ((i * 47) % 120));
    }
    x.fillStyle = "#1b2a45";
    x.fillRect(24, 240, 464, 14);
    x.fillStyle = "#fff";
    x.fillRect(24, 240, 210, 14);
    x.fillStyle = "#ffd34d";
    for (const k of [80, 170, 300, 402]) x.fillRect(24 + k, 234, 4, 26);
  }
  const m = picture(c, { lit: 1.05 });
  by.set(kind, m);
  return m;
}
export function second(b, lv, cx) {
  if (lv === 1) {
    b.add(box(0.36, 0.3, 0.05, 0.01), "satin", "#8d9099", [0, 0.1, 0]);
    b.add(box(0.26, 0.2, 0.06, 0.02), "satin", "#7d808a", [0, 0.15, -0.04]);
    b.pic(0.315, 0.245, board("play", cx), [0, 0.257, 0.0262]);
    b.add(box(0.06, 0.11, 0.03, 0.006), "satin", "#7d808a", [0, 0.01, -0.03]);
    b.add(box(0.2, 0.016, 0.16, 0.007), "satin", "#8d9099", [0, 0, -0.01]);
    for (let i = 0; i < 4; i++) b.add(ball(0.004, 6), "satin", "#55585f", [0.08 + i * 0.018, 0.114, 0.026]);
    return;
  }
  // A list standing up and the wide play above it, both on arms.
  b.add(cyl(0.034, 0.02), "metal", "#50545f");
  b.add(cyl(0.013, 0.86), "metal", "#50545f", [0, 0.01, 0]);
  b.in([-0.02, 0.09, 0.055], 0.16, () => {
    b.add(box(0.25, 0.44, 0.014, 0.005), "satin", INK, [0, 0, 0]);
    b.pic(0.238, 0.428, board("list", cx), [0, 0.22, 0.0076]);
    b.add(rod(0.008, 0.05), "metal", "#50545f", [0, 0.22, -0.025], Math.PI / 2);
  });
  b.in([0.16, 0.65, 0.05], 0.06, () => {
    b.add(box(0.66, 0.27, 0.016, 0.005), "satin", INK);
    b.pic(0.645, 0.255, board("play", cx), [0, 0.135, 0.0086]);
    b.add(tube([[-0.16, 0.14, -0.055], [-0.05, 0.14, -0.05], [0, 0.14, -0.01]], 0.009, { seg: 7 }), "metal", "#50545f");
    b.add(box(0.6, 0.005, 0.006, 0.001, 1), "glow", cx.neon, [0, -0.004, 0]);
  });
}

// ---- the desk, and the chair ------------------------------------------------------------------------

export const DESKS = [
  { w: 1.15, d: 0.6, h: 0.73 }, { w: 1.35, d: 0.64, h: 0.74 }, { w: 1.5, d: 0.7, h: 0.74 }, { w: 1.6, d: 0.74, h: 0.8 }, { w: 1.86, d: 0.78, h: 0.76 },
];
/** Along x, centred, its back edge at z = 0. */
export function desk(b, lv, cx) {
  const { w, d, h } = DESKS[lv];
  b.in([0, 0, d / 2], 0, () => {
    if (lv === 0) {
      b.add(box(w, 0.026, d, 0.006), "wood", WOODS.pine, [0, h - 0.026, 0]);
      b.add(box(w - 0.12, 0.07, 0.018, 0.003), "wood", shade(WOODS.pine, -0.05), [0, h - 0.096, d / 2 - 0.05]);
      b.add(box(w - 0.12, 0.07, 0.018, 0.003), "wood", shade(WOODS.pine, -0.05), [0, h - 0.096, -d / 2 + 0.05]);
      for (const x of [-1, 1]) for (const z of [-1, 1]) b.add(cyl(0.017, h - 0.026, 0.027, 0.003, 14), "wood", WOODS.pine, [x * (w / 2 - 0.06), 0, z * (d / 2 - 0.05)], [z * 0.03, 0, x * -0.03]);
      b.add(box(0.12, 0.012, 0.09, 0.003), "matte", "#c9a26d", [-w / 2 + 0.06, 0, -d / 2 + 0.05]);
    } else if (lv === 1) {
      const c = "#f1efea";
      b.add(box(w, 0.028, d, 0.005), "satin", c, [0, h - 0.028, 0]);
      b.add(box(0.36, h - 0.03, d * 0.9, 0.005), "wood", WOODS.birch, [w / 2 - 0.2, 0, 0]);
      for (let i = 0; i < 3; i++) {
        b.add(box(0.335, 0.215, 0.018, 0.005), "satin", c, [w / 2 - 0.2, 0.022 + i * 0.226, d * 0.45 + 0.004]);
        b.add(box(0.1, 0.012, 0.016, 0.004), "metal", "#8a8f9a", [w / 2 - 0.2, 0.155 + i * 0.226, d * 0.45 + 0.02]);
      }
      for (const z of [-1, 1]) b.add(box(0.04, h - 0.028, 0.04, 0.004), "wood", WOODS.birch, [-w / 2 + 0.05, 0, z * (d / 2 - 0.05)]);
      b.add(box(w - 0.45, 0.3, 0.014, 0.003), "satin", shade(c, -0.05), [-0.16, h - 0.34, -d / 2 + 0.04]);
    } else if (lv === 2) {
      // A gaming desk: carbon top, raked legs, a lit edge.
      b.add(slab(shape(rrect(w, d, 0.05)), 0.03, 0.006), "satin", "#20232c", [0, h - 0.015, 0], [-Math.PI / 2, 0, 0]);
      b.add(box(w * 0.62, 0.003, 0.36, 0.001, 1), "cloth", "#171a22", [0, h, 0.12]);
      for (const s of [-1, 1]) {
        b.add(slab(shape([[-0.27, 0], [-0.2, 0], [0.13, h - 0.03], [0.05, h - 0.03]]), 0.05, 0.006), "satin", "#2a2e39", [s * (w / 2 - 0.17), 0, 0.03], [0, -Math.PI / 2, 0]);
        b.add(box(0.06, 0.035, d * 0.94, 0.012), "satin", "#2a2e39", [s * (w / 2 - 0.17), 0, 0]);
      }
      b.add(box(w - 0.4, 0.06, 0.03, 0.006), "satin", "#2a2e39", [0, h - 0.12, -d / 2 + 0.12]);
      b.add(box(w * 0.9, 0.007, 0.006, 0.002, 1), "glow", cx.neon, [0, h - 0.02, d / 2 + 0.001]);
    } else if (lv === 3) {
      // Standing: two columns that go up, a keypad.
      b.add(slab(shape(rrect(w, d, 0.045)), 0.03, 0.006), "wood", "#d29a5c", [0, h - 0.015, 0], [-Math.PI / 2, 0, 0], 1, { along: 0 });
      for (const s of [-1, 1]) {
        b.add(box(0.075, 0.03, d * 0.96, 0.012), "satin", "#f1f2f4", [s * (w / 2 - 0.22), 0, 0]);
        b.add(box(0.085, h * 0.55, 0.06, 0.008), "satin", "#f1f2f4", [s * (w / 2 - 0.22), 0.02, -0.02]);
        b.add(box(0.066, h * 0.45, 0.044, 0.006), "metal", "#c9ced8", [s * (w / 2 - 0.22), h * 0.52, -0.02]);
      }
      b.add(box(w - 0.4, 0.05, 0.08, 0.008), "satin", "#f1f2f4", [0, h - 0.085, -0.02]);
      b.add(box(0.12, 0.022, 0.03, 0.006), "satin", INK, [w / 2 - 0.2, h - 0.053, d / 2 - 0.018]);
      b.add(box(0.03, 0.01, 0.002, 0.001, 1), "glow", cx.neon, [w / 2 - 0.23, h - 0.047, d / 2 - 0.002]);
      b.add(box(w * 0.8, 0.09, 0.14, 0.01), "satin", "#d9dce2", [0, h - 0.19, -d / 2 + 0.12]);
    } else {
      // Made for him: a walnut wave, drawers, a brass line and light under it.
      const top = shape([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2 - 0.02], [w * 0.36, d / 2], [w * 0.2, d / 2 - 0.1], [-w * 0.2, d / 2 - 0.1], [-w * 0.36, d / 2], [-w / 2, d / 2 - 0.02]]);
      b.add(slab(top, 0.045, 0.01, 3), "wood", WOODS.walnut, [0, h - 0.0225, 0], [Math.PI / 2, 0, 0], 1, { along: 0 });
      b.add(slab(shape(rrect(w * 0.52, 0.34, 0.03)), 0.004, 0.001), "leather", "#1e222c", [0, h + 0.001, 0.02], [-Math.PI / 2, 0, 0]);
      b.add(slab(shape(rrect(w * 0.53, 0.35, 0.033), [rrect(w * 0.52, 0.34, 0.03)]), 0.004, 0.001), "gold", "#d8a94a", [0, h + 0.001, 0.02], [-Math.PI / 2, 0, 0]);
      for (const s of [-1, 1]) {
        b.add(box(0.4, h - 0.11, d * 0.84, 0.012), "wood", shade(WOODS.walnut, -0.04), [s * (w / 2 - 0.23), 0.065, -0.02]);
        for (let i = 0; i < 3; i++) {
          b.add(box(0.37, 0.185, 0.016, 0.005), "wood", WOODS.walnut, [s * (w / 2 - 0.23), 0.08 + i * 0.196, d * 0.42 - 0.018]);
          b.add(box(0.15, 0.008, 0.014, 0.003), "gold", "#d8a94a", [s * (w / 2 - 0.23), 0.236 + i * 0.196, d * 0.42 - 0.006]);
        }
        b.add(box(0.36, 0.065, d * 0.76, 0.004), "satin", INK, [s * (w / 2 - 0.23), 0, -0.02]);
      }
      b.add(box(w * 0.98, 0.006, 0.01, 0.002, 1), "glow", cx.neon, [0, h - 0.052, -d / 2 + 0.05]);
      b.add(box(w * 0.5, 0.006, 0.006, 0.002, 1), "glow", cx.neon, [0, h - 0.05, d / 2 - 0.115]);
      b.halo([w * 0.75, 0.7], cx.neon, 0.42, [0, h * 0.55, -d / 2 + 0.03]);
    }
  });
}

/** Faces +z. */
export function chair(b, lv, cx) {
  if (lv === 0) {
    const c = WOODS.honey;
    b.add(slab(shape(rrect(0.4, 0.4, 0.05)), 0.026, 0.008), "wood", c, [0, 0.445, 0], [-Math.PI / 2, 0, 0]);
    b.add(cushion(0.37, 0.05, 0.37, 0.5), "cloth", "#c9493c", [0, 0.452, 0.005]);
    for (const x of [-1, 1]) {
      b.add(cyl(0.013, 0.44, 0.018, 0.002, 12), "wood", c, [x * 0.17, 0, 0.17], [0.03, 0, x * -0.03]);
      b.add(tube([[x * 0.175, 0, -0.2], [x * 0.17, 0.45, -0.17], [x * 0.165, 0.7, -0.19], [x * 0.16, 0.92, -0.24]], 0.0155, { seg: 9 }), "wood", c);
      b.add(rod(0.009, 0.34, 8), "wood", c, [x * 0.17, 0.2, -0.01], Math.PI / 2);
    }
    b.add(rod(0.009, 0.33, 8), "wood", c, [0, 0.2, 0]);
    for (const [y, z] of [[0.62, -0.18], [0.75, -0.2], [0.87, -0.225]]) b.add(box(0.33, 0.055, 0.016, 0.007), "wood", c, [0, y, z], [-0.16, 0, 0]);
    return;
  }
  const accent = cx.accent;
  // The foot of all the others: a star on wheels and a gas column.
  const leg = lv === 4 ? "#dfe3ea" : lv === 3 ? "#cfd4de" : "#2b2f3a";
  for (let i = 0; i < 5; i++)
    b.in([0, 0, 0], (i / 5) * Math.PI * 2 + 0.3, () => {
      b.add(tube([[0.03, 0.1, 0], [0.17, 0.085, 0], [0.29, 0.068, 0]], 0.0155, { seg: 8 }), lv > 2 ? "chrome" : "satin", leg);
      for (const s of [-1, 1]) b.add(cyl(0.028, 0.02, 0.028, 0.005, 18), "rubber", INK, [0.292, 0.028, s * 0.013 - 0.01], [Math.PI / 2, 0, 0]);
      b.add(box(0.03, 0.03, 0.04, 0.01), "satin", INK, [0.292, 0.04, 0]);
    });
  b.add(cyl(0.032, 0.17, 0.03, 0.004, 20), "satin", INK, [0, 0.08, 0]);
  b.add(cyl(0.017, 0.2, 0.017, 0.002, 16), "chrome", "#dfe3ea", [0, 0.22, 0]);
  b.add(box(0.2, 0.05, 0.24, 0.014), "satin", INK, [0, 0.385, 0]);
  const arms = (color, y = 0.66, x = 0.275, pad_ = INK) => {
    for (const s of [-1, 1]) {
      b.add(tube([[s * 0.13, 0.41, 0], [s * x, 0.43, 0], [s * x, y, -0.01]], 0.0145, { soft: false, seg: 8 }), "satin", color);
      b.add(box(0.075, 0.03, 0.25, 0.013, 3), "rubber", pad_, [s * x, y - 0.005, 0.02]);
    }
  };
  if (lv === 1) {
    const c = "#4a5f86";
    b.add(cushion(0.48, 0.09, 0.46, 0.35), "cloth", c, [0, 0.43, 0.01]);
    b.add(cushion(0.42, 0.085, 0.4, 0.35), "cloth", c, [0, 0.89, -0.2], [Math.PI / 2 - 0.12, 0, 0]);
    b.add(tube([[0, 0.4, -0.1], [0, 0.42, -0.25], [0, 0.62, -0.275], [0, 0.85, -0.265]], 0.02, { seg: 8 }), "satin", INK);
    arms(INK, 0.645);
  } else if (lv === 2) {
    // A racing seat, two colours.
    b.add(solid("race1", (x, y, z) => {
      let d = sd.box(x, y - 0.475, z - 0.02, 0.4, 0.085, 0.46, 0.04);
      d = sd.or(d, sd.cap(Math.abs(x), y, z, [0.215, 0.505, -0.12], [0.225, 0.5, 0.2], 0.045), 0.03);
      return d;
    }, [-0.32, 0.38, -0.28], [0.32, 0.62, 0.32], 0.016), "leather", "#1c1f28");
    b.add(solid("race2", (x, y, z) => {
      const t = z + 0.215 + (y - 0.5) * 0.16;
      const wide = y > 0.98 ? 0.4 - (y - 0.98) * 0.35 : 0.44 - Math.abs(y - 0.75) * 0.1;
      let d = sd.box(x, y - 0.88, t, wide, 0.84, 0.085, 0.045);
      d = sd.or(d, sd.cap(Math.abs(x), y, t, [0.21, 0.56, 0.03], [0.215, 0.88, 0.035], 0.042, 0.036), 0.035);
      d = sd.or(d, sd.cap(Math.abs(x), y, t, [0.17, 1.14, 0.015], [0.2, 0.98, 0.02], 0.035, 0.03), 0.03);
      for (const s of [0.085]) d = sd.not(d, sd.box(Math.abs(x) - s, y - 1.09, t, 0.07, 0.035, 0.3, 0.016), 0.01);
      return d;
    }, [-0.3, 0.42, -0.48], [0.3, 1.36, 0.02], 0.017), "leather", "#1c1f28");
    b.add(box(0.2, 0.42, 0.02, 0.008), "leather", accent, [0, 0.58, -0.163], [-0.16, 0, 0]);
    b.add(box(0.3, 0.012, 0.36, 0.005), "leather", accent, [0, 0.512, 0.03]);
    b.add(cushion(0.24, 0.07, 0.13, 0.3), "leather", accent, [0, 1.16, -0.265], [Math.PI / 2 - 0.16, 0, 0]);
    b.add(cushion(0.28, 0.08, 0.17, 0.3), "leather", "#262a35", [0, 0.66, -0.15], [Math.PI / 2 - 0.16, 0, 0]);
    arms("#2b2f3a", 0.67);
  } else if (lv === 3) {
    // Ergonomic: mesh in a frame, a head rest.
    b.add(cushion(0.5, 0.075, 0.47, 0.3), "cloth", "#363c4b", [0, 0.44, 0.02]);
    const back = rrect(0.44, 0.54, 0.12, 8);
    b.in([0, 0.86, -0.235], [-0.13, 0, 0], () => {
      b.add(slab(shape(back, [rrect(0.395, 0.495, 0.1, 8)]), 0.026, 0.01, 3), "satin", "#e9ebf0");
      b.add(slab(shape(rrect(0.4, 0.5, 0.1, 8)), 0.006, 0.002), "cloth", "#4b5468", [0, 0, 0]);
      b.add(box(0.3, 0.075, 0.022, 0.01), "satin", "#e9ebf0", [0, -0.21, 0.012]);
      b.add(cushion(0.28, 0.055, 0.14, 0.3), "cloth", "#363c4b", [0, 0.34, 0.0], [Math.PI / 2 - 0.1, 0, 0]);
      b.add(cyl(0.012, 0.12), "metal", "#cfd4de", [0, 0.24, -0.02]);
    });
    b.add(tube([[0, 0.4, -0.1], [0, 0.42, -0.27], [0, 0.62, -0.3], [0, 0.82, -0.27]], 0.024, { seg: 9 }), "satin", "#e9ebf0");
    arms("#e9ebf0", 0.67, 0.29, "#2a2e38");
  } else {
    // Made to measure: quilted leather in his colour, wood shell, his initials.
    b.add(cushion(0.54, 0.11, 0.5, 0.35), "leather", accent, [0, 0.44, 0.02]);
    b.in([0, 0.52, -0.23], [-0.14, 0, 0], () => {
      b.add(slab(shape([[-0.24, 0], [0.24, 0], [0.27, 0.42], [0.2, 0.82], [0.08, 0.88], [-0.08, 0.88], [-0.2, 0.82], [-0.27, 0.42]]), 0.022, 0.008, 3), "wood", WOODS.walnut, [0, 0, -0.045], undefined, 1, { along: 1 });
      for (let i = 0; i < 4; i++) b.add(cushion(0.46 - Math.abs(i - 1.2) * 0.02, 0.085, 0.17, 0.28), "leather", accent, [0, 0.1 + i * 0.158, -0.012], [Math.PI / 2, 0, 0]);
      b.add(cushion(0.32, 0.085, 0.17, 0.35), "leather", "#f1ede4", [0, 0.76, 0.0], [Math.PI / 2, 0, 0]);
      for (const s of [-1, 1]) b.add(cushion(0.075, 0.1, 0.62, 0.2), "leather", shade(accent, -0.07), [s * 0.232, 0.38, 0.03], [Math.PI / 2, 0, 0]);
    });
    arms("#dfe3ea", 0.68, 0.3, "#f1ede4");
  }
}

// ---- keyboard, mouse, and the rest of the top --------------------------------------------------------

export function keyboard(b, cx, lv) {
  const body = lv >= 4 ? "#f0f1f4" : lv ? "#20232c" : "#d6cfbf";
  b.add(box(0.36, 0.016, 0.125, 0.005), "satin", body, undefined, [0.05, 0, 0]);
  if (lv >= 2) b.add(box(0.35, 0.004, 0.115, 0.001, 1), "glow", mix(cx.neon, "#000000", 0.35), [0, 0.0145, 0], [0.05, 0, 0]);
  const cap = lv >= 4 ? "#ffffff" : lv ? "#363b48" : "#efe9dc";
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 15; i++) {
      if (j === 4 && i > 3 && i < 9) continue;
      const c = lv >= 1 && ((j === 1 && i === 2) || (j === 2 && i > 0 && i < 4)) ? cx.accent : cap;
      b.add(box(0.0195, 0.009, 0.019, 0.002, 1), "satin", c, [-0.161 + i * 0.023, 0.0165 + (2 - j) * -0.0011, -0.046 + j * 0.023]);
    }
  b.add(box(0.11, 0.009, 0.019, 0.002, 1), "satin", cap, [-0.023, 0.0143, 0.046]);
}
export function mouse(b, cx, lv) {
  b.add(solid("mouse", (x, y, z) => sd.or(sd.egg(x, y - 0.006, z - 0.008, 0.031, 0.031, 0.052), sd.egg(x, y - 0.002, z + 0.02, 0.03, 0.022, 0.044), 0.02) > sd.box(x, y - 0.03, z, 0.2, 0.06, 0.3) ? sd.or(sd.egg(x, y - 0.006, z - 0.008, 0.031, 0.031, 0.052), sd.egg(x, y - 0.002, z + 0.02, 0.03, 0.022, 0.044), 0.02) : sd.box(x, y - 0.03, z, 0.2, 0.06, 0.3), [-0.045, -0.006, -0.08], [0.045, 0.05, 0.08], 0.0065), "satin", lv >= 4 ? "#f3f4f6" : lv ? "#20232c" : "#ddd6c6");
  b.add(cyl(0.006, 0.007, 0.006, 0.002, 12), "rubber", lv ? cx.accent : "#8b8472", [-0.0035, 0.03, -0.03], [0, 0, -Math.PI / 2]);
}
/** All that stands on the desk. The bench is at the desk's middle, back edge at z = 0, on its top. */
export function spots(g) {
  const D = DESKS[g.chair];
  const k = g.monitor ? 1.12 : 0.95;
  const px = D.w / 2 - (g.pc > 3 ? TANKS[g.pc].w * 0.48 + 0.02 : 0.13);
  const half = (SCREENS[g.monitor].w * k) / 2;
  const mx = Math.min(g.screen2 ? 0.13 : g.pc ? -0.08 : -0.1, px - (g.pc > 3 ? TANKS[g.pc].w * 0.48 : 0.11) - half);
  return { k, px, half, mx, top: (SCREENS[g.monitor].y + SCREENS[g.monitor].h) * k + (g.monitor > 3 ? 0.035 : 0) };
}
export function desktop(b, g, cx) {
  const D = DESKS[g.chair];
  const { k: S, px, half, mx } = spots(g);
  b.tag("monitor", () => b.in([mx, 0, 0.23], 0, () => monitor(b, g.monitor, cx), S));
  b.tag("pc", () => b.in([px, 0, 0.27], 0.06, () => tower(b, g.pc, cx, true), 0.96));
  if (g.screen2 === 1) b.tag("screen2", () => b.in([mx - half - 0.19, 0, 0.25], 0.42, () => second(b, 1, cx)));
  if (g.screen2 === 2) b.tag("screen2", () => b.in([mx - half - 0.14, 0, 0.16], 0.12, () => second(b, 2, cx)));
  const z = D.d - 0.17;
  if (g.pc > 1 || g.monitor > 1) b.add(slab(shape(rrect(0.72, 0.29, 0.015)), 0.004, 0.0015), "cloth", mix("#161922", cx.accent, 0.16), [mx + 0.07, 0.002, z + 0.005], [-Math.PI / 2, 0, 0]);
  b.in([mx - 0.03, 0.004, z], 0, () => keyboard(b, cx, g.pc));
  b.in([mx + 0.25, 0.003, z + 0.01], 0.1, () => mouse(b, cx, g.pc), 1.1);
  // The pad, a little larger than life so it can be told.
  const cxp = -D.w / 2 + (g.controller >= 3 ? 0.13 : 0.15);
  b.tag("controller", () => {
    if (g.controller >= 3) b.in([cxp, 0, z - 0.04], 0.35, () => padStand(b, g.controller, cx, false), 1.25);
    else b.in([cxp, 0.032, z], 0.4, () => pad(b, g.controller, cx, false), 1.25);
  });
  mug(b, g.pc > 2 ? cx.accent : "#e6b04a", [px - 0.2, 0, z - 0.03], 0.4);
  // Wires down the back.
  cable(b, [[mx, 0.02, 0.12], [mx + 0.05, 0.004, 0.04], [mx + 0.08, -0.12, -0.01], [mx + 0.16, -0.5, 0.0], [mx + 0.3, -D.h + 0.01, 0.03]], INK, 0.0045);
  cable(b, [[px, 0.03, 0.04], [px - 0.04, -0.1, -0.012], [px - 0.09, -0.55, 0.005], [px - 0.2, -D.h + 0.01, 0.05]], "#2c303b", 0.0045);
  if (g.pc >= 2)
    b.in([-D.w / 2 + 0.1, 0, 0.14], 0.5, () => {
      if (g.screen2 === 2) return;
      b.add(cyl(0.06, 0.012, 0.055, 0.004), "satin", DARK);
      b.add(cyl(0.008, 0.25), "metal", "#5a5f6b", [0, 0.01, 0]);
      b.add(rod(0.012, 0.07), "satin", DARK, [0, 0.262, 0], Math.PI / 2);
      b.in([0, 0.105, 0], 0, () => headset(b, g.pc > 3 ? cx.accent : "#2a2e39", g.pc > 2 ? cx.accent : null));
    });
  if (g.pc === 0) b.in([-D.w / 2 + 0.14, 0, 0.12], 0.3, () => stack(b, 3, 4, 0.2));
  if (g.pc === 1) can(b, "#d63a3a", [-0.42, 0, 0.2]);
}

// ---- studio: around the desk ----------------------------------------------------------------------------

export function mic(b, cx, color = "#2a2e38") {
  b.add(lathe([[0, 0], [0.024, 0], [0.026, 0.006], [0.026, 0.09], [0.027, 0.1], [0.027, 0.15], [0.02, 0.172], [0, 0.18]], 24, 0.9), "satin", color);
  b.add(lathe([[0.0275, 0.1], [0.0285, 0.15], ...arc(0, 0.152, 0.0285, 0, Math.PI / 2, 8)], 26, 1.2), "metal", "#aab0bd");
  b.add(ring(0.0275, 0.003, 26, 6), "gold", "#d8a94a", [0, 0.097, 0]);
  b.add(ball(0.004, 8), "glow", cx.neon, [0, 0.05, 0.026]);
}
export function webcam(b, cx) {
  b.add(box(0.1, 0.034, 0.034, 0.016, 4), "satin", "#22252e");
  b.add(cyl(0.013, 0.012, 0.012, 0.003, 20), "gloss", "#0a0c12", [0, 0.017, 0.013], [Math.PI / 2, 0, 0]);
  b.add(ring(0.0125, 0.0016, 22, 6), "glow", cx.neon, [0, 0.017, 0.0245], [Math.PI / 2, 0, 0]);
  b.add(ball(0.003, 6), "glow", "#6dff8b", [0.034, 0.018, 0.017]);
}
export function tripod(b, h = 1.25, color = "#1f222b") {
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    b.add(tube([[0, h * 0.72, 0], [Math.cos(a) * h * 0.13, h * 0.36, Math.sin(a) * h * 0.13], [Math.cos(a) * h * 0.27, 0.01, Math.sin(a) * h * 0.27]], 0.011, { seg: 7 }), "satin", color);
    b.add(ball(0.017, 8), "rubber", INK, [Math.cos(a) * h * 0.27, 0.012, Math.sin(a) * h * 0.27]);
  }
  b.add(cyl(0.013, h * 0.42), "metal", "#5a5f6b", [0, h * 0.6, 0]);
  b.add(cyl(0.035, 0.04, 0.03, 0.006), "satin", color, [0, h * 0.7, 0]);
}
export function camera(b, cx, big = false) {
  b.add(box(0.15, 0.1, 0.075, 0.014, 3), "satin", "#262a34");
  b.add(box(0.152, 0.052, 0.077, 0.012, 3), "rubber", "#15171d", [0, 0.018, 0]);
  b.add(box(0.152, 0.018, 0.078, 0.006), "metal", "#aab0bd", [0, 0.078, 0]);
  // The hump with its finder, the grip, the dials.
  b.add(slab(shape([[-0.034, 0], [0.034, 0], [0.024, 0.032], [-0.024, 0.032]]), 0.062, 0.006), "satin", "#262a34", [0.006, 0.096, 0]);
  b.add(box(0.026, 0.005, 0.03, 0.001), "metal", "#aab0bd", [0.006, 0.128, 0]);
  b.add(cushion(0.042, 0.098, 0.1, 0.12, 5), "rubber", "#15171d", [-0.062, 0, 0.018]);
  b.add(cyl(0.011, 0.008, 0.01, 0.002, 20), "metal", "#c9ced8", [-0.062, 0.097, 0.04]);
  for (const [x, r] of [[-0.05, 0.011], [0.057, 0.013]]) {
    b.add(cyl(r, 0.013, r, 0.002, 24), "satin", INK, [x, 0.097, -0.012]);
    b.add(cyl(r * 0.8, 0.002, r * 0.8, 0.0006, 20), "metal", "#aab0bd", [x, 0.11, -0.012]);
  }
  b.in([0.012, 0.05, 0.045], [Math.PI / 2, 0, 0], () => {
    b.add(lathe([[0, 0], [0.038, 0], [0.04, 0.01], [0.04, 0.05], [0.044, 0.054], [0.044, big ? 0.15 : 0.1], [0.036, big ? 0.15 : 0.1], [0.032, 0.085], [0, 0.08]], 30), "satin", "#15171d");
    // Rings to turn, and the coated glass, deep in it.
    const l = big ? 0.15 : 0.1;
    for (let i = 0; i < 34; i++) b.add(box(0.003, big ? 0.03 : 0.018, 0.003, 0.0006, 1), "rubber", "#2b2f3a", [Math.cos((i / 34) * TAU) * 0.0445, l - (big ? 0.06 : 0.034), Math.sin((i / 34) * TAU) * 0.0445], [0, -(i / 34) * TAU, 0]);
    b.add(ring(0.04, 0.0028, 40, 8), "metal", "#8e95a3", [0, l, 0]);
    b.add(ball(0.034, 28), "gloss", "#10142e", [0, l - 0.016, 0], undefined, [1, 0.3, 1]);
    b.add(ring(0.024, 0.0016, 36, 6), "gloss", "#7a4bd6", [0, l - 0.0085, 0]);
    b.add(ring(0.014, 0.0016, 30, 6), "gloss", "#2f8fd6", [0, l - 0.0068, 0]);
    b.add(ball(0.005, 12), "lamp", "#ffffff", [-0.013, l - 0.008, -0.014], undefined, [1.4, 0.3, 0.9]);
    b.add(ring(0.0425, 0.002, 34, 6), "satin", cx.accent, [0, 0.06, 0]);
  });
  b.add(ball(0.006, 8), "glow", "#ff4b43", [0.03, 0.09, 0.041]);
  if (big) {
    b.add(tube([[0, 0.14, 0.05], [0, 0.18, 0.04], [0, 0.18, -0.03], [0, 0.14, -0.04]], 0.009, { soft: false, seg: 7 }), "metal", "#50545f");
    b.add(box(0.13, 0.085, 0.012, 0.004), "satin", INK, [-0.13, 0.1, 0.0], [0, 0.5, 0]);
    b.pic(0.12, 0.072, cx.img.screen ? picture(cx.img.screenAt(1.66), { lit: 1 }) : canvas(4), [-0.127, 0.142, 0.0062], [0, 0.5, 0]);
  }
}
export function softbox(b, h = 1.75, w = 0.6) {
  tripod(b, h * 0.9);
  b.in([0, h, 0.02], [0.32, 0, 0], () => {
    const f = sheet((u, v) => {
      const a = u * Math.PI * 2;
      const [c, s] = [Math.cos(a), Math.sin(a)];
      const m = Math.max(Math.abs(c), Math.abs(s));
      const k = 0.05 + (w / 2 - 0.05) * v;
      return [(c / m) * k, (s / m) * k, v * 0.26];
    }, 48, 2);
    b.add(f, "leaf", "#14161c");
    // The cloth sits back in a black lip, with a grid of straps over it.
    b.add(slab(shape(rrect(w * 1.02, w * 1.02, 0.02), [rrect(w * 0.92, w * 0.92, 0.012)]), 0.05, 0.006), "satin", INK, [0, 0, 0.262]);
    b.add(sheet((u, v) => [(u - 0.5) * w * 0.94, (v - 0.5) * w * 0.94, 0.03 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI)], 12, 12), "dim", "#fff1dc", [0, 0, 0.232]);
    b.halo(w * 0.8, "#ffffff", 0.35, [0, 0, 0.268]);
    for (const k of [-0.17, 0.17]) for (const t of [0, Math.PI / 2]) b.add(box(w * 0.94, 0.008, 0.012, 0.002, 1), "satin", INK, t ? [k * w + 0.004, 0, 0.27] : [0, k * w - 0.004, 0.27], [0, 0, t]);
    b.add(box(0.09, 0.11, 0.12, 0.012), "satin", "#262a34", [0, -0.055, -0.05]);
    b.light("#ffeeda", 1.6, 3.4, [0, 0, 0.5]);
  });
}
export function ringLight(b, h = 1.45) {
  tripod(b, h * 0.75);
  b.add(cyl(0.01, h * 0.35), "metal", "#5a5f6b", [0, h * 0.66, 0]);
  b.in([0, h, 0.02], [Math.PI / 2, 0, 0], () => {
    b.add(ring(0.2, 0.026, 46, 10), "satin", "#1f222b", [0, -0.012, 0]);
    b.add(ring(0.2, 0.024, 46, 10), "glow", "#ffe9cf");
  });
  b.light("#ffeeda", 1.2, 2.8, [0, h, 0.4]);
}
export function foam(b, cols, rows, cx, s = 0.3) {
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const c = (i + j) % 2 ? mix(cx.accent, "#10131b", 0.25) : "#20242e";
      b.in([(i - (cols - 1) / 2) * s, (j - (rows - 1) / 2) * s, 0], [0, 0, (i + j) % 2 ? Math.PI / 2 : 0], () => {
        b.add(box(s * 0.98, s * 0.98, 0.02, 0.003, 1), "matte", c, [0, -s * 0.49, 0.01]);
        for (let k = 0; k < 4; k++) b.add(slab(shape([[-0.034, 0], [0.034, 0], [0, 0.034]]), s * 0.96, 0), "matte", c, [-s * 0.375 + k * s * 0.25, 0, 0.018], [Math.PI / 2, 0, 0]);
      });
    }
}
export function onAir(b) {
  const c = canvas(256, 100);
  const x = c.getContext("2d");
  x.fillStyle = "#d9251d";
  x.fillRect(0, 0, 256, 100);
  text(x, "ON AIR", 128, 54, 58, "#fff");
  b.add(box(0.36, 0.15, 0.05, 0.01), "satin", INK, [0, -0.075, 0.025]);
  b.pic(0.335, 0.128, c, [0, 0, 0.0515], 0, { lit: 1.5 });
  b.halo([0.75, 0.55], "#ff3a2e", 0.4, [0, 0, 0.005]);
}
/** Mic on an arm, clamped to the desk's edge: from (0, 0, 0) to about (0.3, 0.32, 0.12). */
export function boom(b, cx) {
  b.add(cyl(0.022, 0.05), "metal", "#3b404b");
  b.add(tube([[0, 0.04, 0], [-0.02, 0.4, 0.02], [0.24, 0.43, 0.13]], 0.008, { soft: false, seg: 8 }), "metal", "#3b404b");
  b.add(ball(0.016, 10), "satin", INK, [-0.018, 0.395, 0.02]);
  b.in([0.25, 0.43, 0.135], [Math.PI - 0.25, 0, 0.1], () => mic(b, cx));
}
