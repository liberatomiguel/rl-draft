/* eslint-disable @typescript-eslint/no-unused-expressions -- short forms: `a && b()`, `x ? a() : b()` */
/** What he buys for his life: posters, lights, a sofa, the dog, the arcade, the gym, the cabinet of trophies, the hot tub. And the cups. */

import { arc, ball, box, build, cushion, cyl, dice, lathe, ring, rod, rrect, sd, shape, sheet, slab, solid, tube } from "./geo.js";
import { frame, neonSign, text, WOODS } from "./props.js";
import { canvas, mix, neon, picture, shade, soft } from "./skin.js";

const INK = "#14161c";
const TAU = Math.PI * 2;

// ---- posters -------------------------------------------------------------------------------

function poster(kind, cx) {
  const c = canvas(256, 360);
  const x = c.getContext("2d");
  const fill = (a, b) => {
    const g = x.createLinearGradient(0, 0, 0, 360);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 360);
  };
  if (kind === 0) {
    // The crest, or a ball, on his colour.
    fill(shade(cx.accent, 0.06), shade(cx.accent, -0.2));
    x.strokeStyle = "rgba(255,255,255,.16)";
    x.lineWidth = 16;
    for (let i = 0; i < 9; i++) {
      x.beginPath();
      x.moveTo(-60 + i * 60, 380);
      x.lineTo(60 + i * 60, -20);
      x.stroke();
    }
    if (cx.img.crest) x.drawImage(cx.img.crest, 38, 70, 180, 180);
    else ballArt(x, 128, 160, 78, "#ffffff");
    text(x, "ALL IN", 128, 306, 46, "#fff");
  } else if (kind === 1) {
    // A car in the air against the sun.
    fill("#ffb45a", "#e4483f");
    x.fillStyle = "#ffe9b0";
    x.beginPath();
    x.arc(128, 150, 74, 0, 7);
    x.fill();
    x.fillStyle = "#2b1b36";
    x.save();
    x.translate(128, 158);
    x.rotate(-0.42);
    x.beginPath();
    x.moveTo(-74, 14);
    x.lineTo(-66, -12);
    x.lineTo(-34, -16);
    x.lineTo(-14, -38);
    x.lineTo(26, -38);
    x.lineTo(46, -14);
    x.lineTo(74, -6);
    x.lineTo(76, 16);
    x.fill();
    for (const k of [-44, 44]) {
      x.beginPath();
      x.arc(k, 18, 16, 0, 7);
      x.fill();
    }
    x.restore();
    x.beginPath();
    x.moveTo(0, 360);
    x.lineTo(0, 290);
    x.lineTo(70, 262);
    x.lineTo(150, 300);
    x.lineTo(256, 250);
    x.lineTo(256, 360);
    x.fill();
    text(x, "FLY", 128, 330, 44, "#ffb45a");
  } else if (kind === 2) {
    // The arena in lines.
    fill("#f3ecdd", "#e6dcc7");
    x.strokeStyle = "#26324f";
    x.lineWidth = 6;
    for (let i = 0; i < 5; i++) {
      x.beginPath();
      x.ellipse(128, 176, 104 - i * 20, 62 - i * 12, 0, 0, 7);
      x.stroke();
    }
    ballArt(x, 128, 82, 30, "#e4583f");
    text(x, "WORLDS", 128, 294, 40, "#26324f");
    x.fillStyle = "#e4583f";
    x.fillRect(48, 322, 160, 8);
  } else {
    fill("#1c2a4e", "#101a33");
    for (let i = 0; i < 6; i++) {
      x.fillStyle = ["#ff6a3a", "#ffa63d", "#ffd75c", "#5ad1c8", "#3f8fe8", "#8b6cf0"][i];
      x.fillRect(28, 70 + i * 24, 200, 13);
    }
    ballArt(x, 178, 142, 46, "#ffffff");
    text(x, "BOOST", 128, 288, 48, "#fff");
  }
  return c;
}
function ballArt(x, px, py, r, color) {
  x.save();
  x.strokeStyle = color;
  x.lineWidth = Math.max(3, r * 0.1);
  x.beginPath();
  x.arc(px, py, r, 0, 7);
  x.stroke();
  x.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.5;
    const [cx, cy] = [px + Math.cos(a) * r * 0.42, py + Math.sin(a) * r * 0.42];
    x[i ? "lineTo" : "moveTo"](cx, cy);
  }
  x.closePath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.5;
    x.moveTo(px + Math.cos(a) * r * 0.42, py + Math.sin(a) * r * 0.42);
    x.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r);
  }
  x.stroke();
  x.restore();
}
/** Four on a wall, centred, about 1.05 x 1.05. */
export function posters(b, cx) {
  const at = [[-0.27, 0.13, 0.5, 0.7], [0.26, 0.23, 0.4, 0.56], [0.24, -0.31, 0.32, 0.45], [-0.3, -0.42, 0.42, 0.3]];
  const col = ["#1c1f27", "#f2ede2", "#1c1f27", "#c79a4e"];
  at.forEach(([x, y, w, h], i) => {
    b.in([x, y, 0], 0, () => {
      let c = poster(i, cx);
      if (i === 3) {
        const k = canvas(420, 300);
        const q = k.getContext("2d");
        q.fillStyle = "#1c2a4e";
        q.fillRect(0, 0, 420, 300);
        for (let j = 0; j < 6; j++) (q.fillStyle = ["#ff6a3a", "#ffa63d", "#ffd75c", "#5ad1c8", "#3f8fe8", "#8b6cf0"][j]), q.fillRect(40, 48 + j * 24, 340, 13);
        ballArt(q, 290, 118, 62, "#fff");
        text(q, "BOOST", 150, 244, 56, "#fff");
        c = k;
      }
      frame(b, w, h, c, { color: col[i], mat: i === 1 ? 0.03 : 0, border: 0.018 });
    });
  });
}

// ---- lights -----------------------------------------------------------------------------------

/** A comet of glass tubes: the ball and its trail. Centred on a wall. */
export function comet(b, cx, s = 1) {
  const c = (r, n = 30, x = 0) => Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * TAU) * r, Math.sin((i / n) * TAU) * r, 0.03]);
  b.in([0, 0, 0], 0, () => {
    neonSign(b, [{ pts: c(0.17), closed: true }], cx.accent);
    const hex = Array.from({ length: 6 }, (_, i) => [Math.cos((i / 6) * TAU + 0.5) * 0.075, Math.sin((i / 6) * TAU + 0.5) * 0.075, 0.03]);
    neonSign(b, [{ pts: [...hex, hex[0]].map((p) => p) }], cx.accent, 0.006);
    for (const p of hex) neonSign(b, [{ pts: [p, [p[0] * 2.15, p[1] * 2.15, 0.03]] }], cx.accent, 0.006);
    for (const [y, l] of [[0.11, 0.34], [0, 0.5], [-0.11, 0.3]]) neonSign(b, [{ pts: [[-0.24, y, 0.03], [-0.24 - l * 0.5, y + 0.015, 0.03], [-0.24 - l, y - 0.01, 0.03]] }], "#ff8a4a");
    for (const [x, y] of [[-0.12, 0.13], [0.13, -0.12], [-0.5, 0]]) b.add(rod(0.004, 0.03, 6), "satin", "#cfd4de", [x, y, 0.014], Math.PI / 2);
    b.halo([1.5, 1.05], neon(cx.accent), 0.55, [0.02, 0, 0.004]);
    b.halo([1.05, 0.6], "#ff8a4a", 0.3, [-0.46, 0, 0.005]);
  }, s);
}

// ---- sofa: faces +z -------------------------------------------------------------------------------

export function sofa(b, w = 1.7, cx, { color, level = 0 } = {}) {
  const c = color ?? soft(cx.accent, 0.44, 0.5);
  const s = level > 2 ? "leather" : "cloth";
  const d = 0.88;
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.add(cyl(0.022, 0.12, 0.028, 0.003, 14), "wood", WOODS.walnut, [x * (w / 2 - 0.12), 0, z * (d / 2 - 0.1)], [z * 0.08, 0, x * -0.08]);
  b.add(box(w - 0.06, 0.16, d - 0.06, 0.03, 3), s, shade(c, -0.05), [0, 0.11, 0]);
  const n = w > 2 ? 3 : 2;
  const cw = (w - 0.34) / n;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.17 + cw * (i + 0.5);
    b.add(cushion(cw - 0.008, 0.19, d - 0.24, 0.24), s, c, [x, 0.245, 0.09]);
    b.add(cushion(cw - 0.012, 0.19, 0.46, 0.38), s, shade(c, 0.02), [x, 0.61, -0.25], [Math.PI / 2 - 0.22, 0, 0]);
    // Piping along the seat.
    b.add(rod(0.006, cw - 0.09, 6), s, shade(c, -0.1), [x, 0.35, 0.405]);
  }
  b.add(box(w - 0.1, 0.62, 0.16, 0.06, 5), s, shade(c, -0.02), [0, 0.17, -d / 2 + 0.09], [-0.06, 0, 0]);
  for (const x of [-1, 1]) {
    b.add(box(0.18, 0.46, d - 0.02, 0.07, 5), s, shade(c, -0.01), [x * (w / 2 - 0.09), 0.13, 0]);
  }
  b.add(cushion(0.4, 0.15, 0.4, 0.6), "cloth", "#f1c34f", [-w / 2 + 0.38, 0.47, -0.05], [Math.PI / 2 - 0.4, 0.3, 0.2]);
  b.add(cushion(0.36, 0.14, 0.36, 0.6), "cloth", "#f4eee2", [w / 2 - 0.36, 0.45, -0.02], [Math.PI / 2 - 0.45, -0.25, -0.15]);
  // A throw over the arm.
  const x0 = w / 2 - 0.09;
  b.add(
    sheet((u, v) => {
      const t = v * 2 - 1;
      const [px, py] = Math.abs(t) < 0.32 ? [t * 0.32, 0.607] : [Math.sign(t) * (0.104 + 0.004 * Math.sin(u * 20)), 0.6 - (Math.abs(t) - 0.32) * 0.5];
      return [x0 + px, py + 0.003 * Math.sin(u * 30), (u - 0.5) * 0.44 + 0.08 + 0.01 * Math.sin(v * 9)];
    }, 18, 24),
    "sheet", mix("#f3ead8", cx.accent, 0.12),
  );
}

// ---- the dog ----------------------------------------------------------------------------------------

const lin = (h) => {
  const n = parseInt(h.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.pow(v / 255, 2.2));
};
function shiba(cell) {
  const f = (x0, y, z) => {
    const x = Math.abs(x0);
    let d = sd.cap(x, y, z, [0, 0.13, -0.075], [0, 0.29, 0.02], 0.1, 0.084);
    d = sd.or(d, sd.egg(x - 0.068, y - 0.1, z + 0.045, 0.062, 0.092, 0.1), 0.03);
    d = sd.or(d, sd.egg(x, y - 0.24, z - 0.045, 0.072, 0.095, 0.07), 0.04);
    // Neck, head, cheeks, muzzle.
    d = sd.or(d, sd.cap(x, y, z, [0, 0.3, 0.03], [0, 0.4, 0.06], 0.07, 0.066), 0.03);
    let h = sd.egg(x, y - 0.44, z - 0.068, 0.087, 0.079, 0.082);
    h = sd.or(h, sd.egg(x - 0.045, y - 0.415, z - 0.085, 0.048, 0.044, 0.05), 0.03);
    h = sd.or(h, sd.cap(x, y, z, [0, 0.412, 0.13], [0, 0.406, 0.176], 0.038, 0.027), 0.028);
    h = sd.or(h, sd.cap(x, y, z, [0.049, 0.494, 0.055], [0.066, 0.568, 0.05], 0.031, 0.007), 0.012);
    d = sd.or(d, h, 0.025);
    // Legs and paws.
    d = sd.or(d, sd.cap(x, y, z, [0.047, 0.22, 0.06], [0.05, 0.035, 0.092], 0.035, 0.0255), 0.022);
    d = sd.or(d, sd.egg(x - 0.051, y - 0.02, z - 0.108, 0.031, 0.022, 0.04), 0.012);
    d = sd.or(d, sd.cap(x, y, z, [0.1, 0.028, -0.02], [0.105, 0.022, 0.065], 0.03, 0.026), 0.014);
    // The tail, rolled over his back.
    d = sd.or(d, sd.cap(x0, y, z, [0, 0.1, -0.16], [0.01, 0.2, -0.222], 0.034, 0.042), 0.02);
    d = sd.or(d, sd.cap(x0, y, z, [0.01, 0.2, -0.222], [0.02, 0.285, -0.19], 0.042, 0.043), 0.02);
    d = sd.or(d, sd.cap(x0, y, z, [0.02, 0.285, -0.19], [0.025, 0.285, -0.13], 0.043, 0.03), 0.02);
    return d;
  };
  const [tan, cream, dark] = [lin("#e39a4c"), lin("#fff3df"), lin("#c57a35")];
  const s = (a, b, t) => {
    const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return k * k * (3 - 2 * k);
  };
  const paint = (x0, y, z, nx, ny, nz) => {
    const x = Math.abs(x0);
    let w = 0;
    w = Math.max(w, s(0.03, 0.055, z - 0.02) * s(0.075, 0.035, x) * s(0.36, 0.31, y) * s(0.1, 0.16, y) * s(-0.1, 0.4, nz)); // chest
    w = Math.max(w, s(0.115, 0.15, z) * s(0.455, 0.43, y) * s(0.36, 0.37, y)); // muzzle
    w = Math.max(w, s(0.445, 0.41, y) * s(0.365, 0.385, y) * s(0.05, 0.1, z)); // cheeks
    w = Math.max(w, s(0.05, 0.03, y)); // paws
    w = Math.max(w, Math.max(0, 1 - Math.hypot((x - 0.034) / 0.014, (y - 0.482) / 0.011, (z - 0.13) / 0.03)) > 0.1 ? 1 : 0); // brows
    w = Math.max(w, s(-0.2, -0.7, ny) * 0.8 * s(0.06, 0.1, y));
    w = Math.max(w, s(-0.17, -0.13, z) * s(0.24, 0.27, y) * s(0.0, -0.05, z)); // tip of the tail
    const e = s(0.5, 0.53, y) * s(0.2, 0.7, nz); // inside the ears
    const base = tan.map((v, i) => v + (dark[i] - v) * (s(0.36, 0.25, y) * s(0.02, -0.12, z) * 0.7 + 0.1));
    return base.map((v, i) => (v + (cream[i] - v) * w) * (1 - e * 0.35));
  };
  return solid(`dog${cell}`, f, [-0.15, -0.01, -0.28], [0.15, 0.6, 0.22], cell, paint);
}
export function dog(b, cx, { cell = 0.0085, bed = true } = {}) {
  if (bed) {
    const c = soft(cx.accent, 0.4, 0.55);
    b.add(ring(0.36, 0.085, 46, 12), "pile", c, [0, 0.085, 0], undefined, [1, 1, 0.86]);
    b.add(cushion(0.66, 0.1, 0.56, 0.4), "pile", "#efe6d6", [0, 0.01, 0]);
  }
  b.in([0.0, bed ? 0.105 : 0, bed ? -0.02 : 0], 0, () => {
    b.add(shiba(cell), "fur");
    for (const s of [-1, 1]) {
      b.add(ball(0.0115, 14), "gloss", "#17110d", [s * 0.0365, 0.452, 0.1385]);
      b.add(ball(0.0032, 8), "dim", "#ffffff", [s * 0.0365 + 0.004, 0.4565, 0.1485]);
    }
    b.add(ball(0.0135, 12), "gloss", "#1a1412", [0, 0.417, 0.2], undefined, [1.15, 0.85, 0.8]);
    b.add(tube([[-0.018, 0.394, 0.186], [-0.008, 0.389, 0.198], [0, 0.394, 0.203], [0.008, 0.389, 0.198], [0.018, 0.394, 0.186]], 0.0022, { seg: 5 }), "matte", "#4a2a1c");
    b.add(cushion(0.02, 0.008, 0.028, 0.2, 3), "gloss", "#f0788a", [0, 0.376, 0.192], [0.9, 0, 0]);
    b.add(ring(0.079, 0.0095, 34, 8), "leather", cx.accent, [0, 0.338, 0.042], [0.42, 0, 0], [1, 1, 0.98]);
    b.add(cyl(0.014, 0.004, 0.014, 0.001, 18), "gold", "#e3b04e", [0, 0.29, 0.122], [Math.PI / 2 + 0.2, 0, 0]);
  });
}
export function bowlAndBone(b, cx) {
  b.add(lathe([[0, 0], [0.1, 0], [0.085, 0.055], [0.078, 0.055], [0.07, 0.03], [0, 0.026]], 30), "gloss", cx.accent);
  b.add(cyl(0.07, 0.014, 0.05), "matte", "#8a5a34", [0, 0.026, 0]);
  b.in([0.2, 0.02, 0.05], 0.5, () => {
    b.add(rod(0.011, 0.1, 10), "matte", "#f3ead8");
    for (const x of [-1, 1]) for (const z of [-1, 1]) b.add(ball(0.0165, 10), "matte", "#f3ead8", [x * 0.052, 0, z * 0.011]);
  });
}
export function toyBall(b, r, color, at) {
  b.add(ball(r, 18), "matte", color, [at[0], at[1] + r, at[2]]);
}

// ---- arcade: faces +z ---------------------------------------------------------------------------------

export function arcade(b, cx) {
  const w = 0.68;
  const side = [[-0.36, 0], [0.33, 0], [0.33, 0.88], [0.42, 0.96], [0.4, 1.02], [0.15, 1.1], [0.05, 1.5], [0.24, 1.56], [0.24, 1.78], [0.18, 1.82], [-0.36, 1.82]];
  // Side art: his colour with two bolts.
  const c = canvas(256, 512);
  const x = c.getContext("2d");
  x.fillStyle = cx.accent;
  x.fillRect(0, 0, 256, 512);
  x.fillStyle = "#ffd34d";
  x.beginPath();
  x.moveTo(256, 512);
  x.lineTo(256, 250);
  x.lineTo(0, 470);
  x.lineTo(0, 512);
  x.fill();
  x.fillStyle = "#ff6a3a";
  x.beginPath();
  x.moveTo(256, 250);
  x.lineTo(256, 200);
  x.lineTo(0, 420);
  x.lineTo(0, 470);
  x.fill();
  ballArt(x, 118, 150, 62, "#fff");
  const skin = picture(c, { gloss: true });
  for (const s of [-1, 1]) {
    b.add(slab(shape(side), 0.028, 0.008), "satin", shade(cx.accent, -0.16), [s * (w / 2 - 0.014), 0, 0], [0, -Math.PI / 2, 0]);
    const g = slab(shape(side.map(([p, q]) => [p * 0.965, 0.03 + q * 0.968])), 0.002, 0);
    const p = g.getAttribute("position");
    const uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) (uv[i * 2] = (p.getX(i) + 0.38) / 0.8), (uv[i * 2 + 1] = p.getY(i) / 1.84);
    const t = build(Array.from(p.array), Array.from(g.getAttribute("normal").array), Array.from(uv), Array.from({ length: p.count }, (_, i) => i));
    b.add(t, skin, "#fff", [s * (w / 2 + 0.0012), 0, 0], [0, -Math.PI / 2, 0], 1, { keep: true });
  }
  const iw = w - 0.056;
  const face = (y0, z0, y1, z1, color, surface = "satin") => {
    const l = Math.hypot(y1 - y0, z1 - z0);
    b.add(box(iw, 0.02, l, 0.003), surface, color, [0, (y0 + y1) / 2 - 0.01, (z0 + z1) / 2], [Math.atan2(-(y1 - y0), z1 - z0), 0, 0]);
  };
  b.add(box(iw, 1.8, 0.36, 0.004), "satin", "#171a22", [0, 0.01, -0.17]);
  b.add(box(iw, 0.86, 0.6, 0.004), "satin", "#171a22", [0, 0.01, -0.02]);
  b.add(box(iw, 0.86, 0.02, 0.004), "satin", "#1d212b", [0, 0.02, 0.3]);
  // Coin door.
  b.add(box(0.3, 0.36, 0.014, 0.006), "metal", "#5a5f6b", [0, 0.22, 0.312]);
  for (const s of [-1, 1]) {
    b.add(box(0.075, 0.1, 0.014, 0.004), "satin", INK, [s * 0.065, 0.42, 0.32]);
    b.add(box(0.03, 0.045, 0.006, 0.002, 1), "glow", "#ff5a3a", [s * 0.065, 0.445, 0.329]);
  }
  // Controls.
  face(0.9, 0.34, 1.0, 0.41, shade(cx.accent, -0.1));
  b.in([0, 1.045, 0.275], [0.31, 0, 0], () => {
    b.add(box(iw, 0.03, 0.27, 0.004), "gloss", "#262b38", [0, -0.03, 0]);
    for (const [px, col] of [[-0.2, "#ff4b43"], [0.09, "#ffd34d"]]) {
      b.add(cyl(0.024, 0.006, 0.02, 0.002, 20), "satin", INK, [px, 0, 0.01]);
      b.add(cyl(0.006, 0.075), "chrome", "#dfe3ea", [px, 0, 0.01], [0.1, 0, 0.1]);
      b.add(ball(0.021, 16), "gloss", col, [px - 0.008, 0.088, 0.02]);
      for (let i = 0; i < 4; i++) b.add(cyl(0.0135, 0.012, 0.0125, 0.004, 18), "gloss", i % 2 ? "#4bbf73" : cx.neon, [px + 0.07 + (i % 2) * 0.042, 0, -0.018 + Math.floor(i / 2) * 0.046]);
    }
  });
  // Screen, bezel and marquee.
  b.in([0, 1.3, 0.095], [-0.245, 0, 0], () => {
    b.add(box(iw, 0.44, 0.02, 0.003), "gloss", "#0c0e14", [0, -0.21, -0.012]);
    b.pic(0.47, 0.35, cx.img.screen ? picture(cx.img.screenAt(1.34), { lit: 1.05 }) : canvas(4), [0, 0.005, 0]);
    b.add(slab(shape(rrect(0.51, 0.39, 0.02), [rrect(0.468, 0.348, 0.012)]), 0.012, 0.003), "satin", "#23283a", [0, 0.005, 0.002]);
  });
  const m = canvas(512, 160);
  const q = m.getContext("2d");
  const g = q.createLinearGradient(0, 0, 512, 0);
  g.addColorStop(0, "#ff5a3a");
  g.addColorStop(0.5, "#ffc13d");
  g.addColorStop(1, "#ff5a3a");
  q.fillStyle = g;
  q.fillRect(0, 0, 512, 160);
  text(q, "TURBO GOAL", 256, 86, 74, "#1a1030", { max: 480 });
  b.pic(iw - 0.02, 0.19, m, [0, 1.67, 0.243], 0, { lit: 1.35 });
  b.add(box(iw, 0.02, 0.24, 0.003), "satin", "#171a22", [0, 1.79, 0.11]);
  b.add(box(iw, 0.02, 0.2, 0.003), "satin", "#171a22", [0, 1.535, 0.14]);
  b.add(box(iw * 0.8, 0.006, 0.02, 0.002, 1), "glow", "#ffe2b0", [0, 1.53, 0.16]);
  b.halo([1.1, 0.5], "#ffb54a", 0.28, [0, 1.68, 0.26]);
  b.light("#7fc0ff", 0.45, 1.4, [0, 1.25, 0.5]);
}

// ---- gym: a mat of about 1.8 x 1.5 ---------------------------------------------------------------------------

export function gym(b, cx) {
  b.add(box(1.8, 0.022, 1.5, 0.01), "rubber", "#23262f");
  b.add(box(1.7, 0.003, 0.03, 0.001, 1), "satin", cx.accent, [0, 0.022, 0.68]);
  b.add(box(1.7, 0.003, 0.03, 0.001, 1), "satin", cx.accent, [0, 0.022, -0.68]);
  const plate = (r, w, color) => {
    b.add(lathe([[0.026, -w / 2], [r - 0.008, -w / 2], [r, -w / 2 + 0.008], [r, w / 2 - 0.008], [r - 0.008, w / 2], [r * 0.8, w / 2], [r * 0.77, w / 2 - 0.007], [r * 0.4, w / 2 - 0.007], [r * 0.36, w / 2], [0.026, w / 2]], 34), "rubber", color, undefined, [0, 0, -Math.PI / 2]);
  };
  const y = 0.022;
  // The rack.
  for (const s of [-1, 1]) {
    b.add(box(0.06, 1.2, 0.06, 0.006), "satin", "#2c313d", [s * 0.52, y, -0.42]);
    b.add(box(0.06, 0.05, 0.62, 0.008), "satin", "#2c313d", [s * 0.52, y, -0.36]);
    for (let i = 0; i < 9; i++) b.add(cyl(0.007, 0.003, 0.007, 0.0005, 10), "matte", "#0c0d11", [s * 0.52, y + 0.35 + i * 0.09, -0.389], [Math.PI / 2, 0, 0]);
    b.add(tube([[s * 0.52, y + 1.0, -0.39], [s * 0.52, y + 0.98, -0.33], [s * 0.52, y + 1.03, -0.3]], 0.013, { seg: 7 }), "metal", cx.accent);
  }
  b.add(box(1.04, 0.05, 0.05, 0.008), "satin", "#2c313d", [0, y + 0.16, -0.44]);
  b.in([0, y + 1.025, -0.34], 0, () => {
    b.add(rod(0.0145, 1.72, 14), "chrome", "#d8dce4");
    for (const s of [-1, 1]) {
      b.in([s * 0.66, 0, 0], 0, () => plate(0.225, 0.045, "#d8392f"));
      b.in([s * 0.705, 0, 0], 0, () => plate(0.19, 0.035, "#2f6fd8"));
      b.in([s * 0.74, 0, 0], 0, () => plate(0.14, 0.03, "#f0b732"));
      b.add(cyl(0.026, 0.03, 0.026, 0.004, 18), "chrome", "#d8dce4", [s * 0.765, 0, 0], [0, 0, Math.PI / 2]);
    }
  });
  // The bench.
  b.add(cushion(0.3, 0.085, 1.0, 0.1), "leather", cx.accent, [0, y + 0.4, 0.1]);
  b.add(box(0.07, 0.05, 1.0, 0.008), "satin", "#2c313d", [0, y + 0.36, 0.1]);
  for (const z of [-0.3, 0.5]) {
    b.add(box(0.06, 0.36, 0.06, 0.006), "satin", "#2c313d", [0, y, z]);
    b.add(box(0.44, 0.045, 0.06, 0.008), "satin", "#2c313d", [0, y, z]);
  }
  // Kettlebells, dumbbells, a bottle.
  for (const [x, z, r, c] of [[0.66, 0.3, 0.085, "#f0b732"], [0.68, 0.55, 0.07, "#d8392f"]]) {
    b.add(lathe([[0, 0], [r * 0.6, 0], [r, r * 0.8], [r * 0.7, r * 1.55], [0, r * 1.75]], 26, 1.3), "satin", c, [x, y, z]);
    b.add(tube([[x - r * 0.62, y + r * 1.35, z], [x - r * 0.62, y + r * 2.25, z], [x + r * 0.62, y + r * 2.25, z], [x + r * 0.62, y + r * 1.35, z]], 0.012, { soft: false, seg: 8 }), "metal", "#40454f");
  }
  b.in([-0.62, y, 0.3], 1.2, () => {
    for (const k of [0, 1])
      b.in([0, 0.052, k * 0.17], 0, () => {
        b.add(rod(0.013, 0.2, 10), "chrome", "#d8dce4");
        for (const s of [-1, 1]) b.add(cyl(0.052, 0.07, 0.052, 0.01, 6), "rubber", "#2b2f3a", [s * 0.1 - 0.035, 0, 0], [0, 0, -Math.PI / 2]);
      });
  });
  b.add(lathe([[0, 0], [0.036, 0], [0.038, 0.01], [0.038, 0.15], [0.02, 0.18], [0.02, 0.2], [0, 0.2]], 20, 0.9), "gloss", cx.neon, [-0.72, y, -0.1]);
}

// ---- cups ------------------------------------------------------------------------------------------------------

/** kind: others, regionals, majors, worlds. Stands on the ground, about 0.3 high. */
export function cup(b, kind, cx, fine = false) {
  const s = fine ? 56 : 22;
  if (kind === "others") {
    // A shard of glass on a plinth.
    b.add(box(0.13, 0.03, 0.085, 0.006), "wood", WOODS.dark);
    b.add(box(0.105, 0.012, 0.012, 0.002), "gold", "#d8a94a", [0, 0.009, 0.0425]);
    b.add(slab(shape([[-0.045, 0], [0.045, 0], [0.056, 0.13], [0.018, 0.21], [-0.035, 0.16]]), 0.026, 0.006), "chrome", "#cd8f5e", [0, 0.03, 0]);
    b.add(slab(shape([[-0.03, 0.03], [0.03, 0.03], [0.038, 0.115], [0.012, 0.165], [-0.022, 0.132]]), 0.03, 0.003), "gold", "#f0b98a", [0, 0.032, 0]);
    return;
  }
  if (kind === "regionals") {
    b.add(cyl(0.06, 0.045, 0.054, 0.006, s), "satin", "#1a1d26");
    b.add(cyl(0.05, 0.012, 0.045, 0.004, s), "metal", "#d5dae4", [0, 0.045, 0]);
    b.add(lathe([[0, 0.055], [0.014, 0.055], [0.011, 0.085], [0.02, 0.1], [0.011, 0.112], [0.03, 0.135], [0.062, 0.17], [0.075, 0.215], [0.08, 0.255], [0.084, 0.262], [0.078, 0.262], [0.072, 0.215], [0.04, 0.155], [0, 0.14]], s, 0.9), "chrome", "#e4e8f0");
    for (const k of [-1, 1]) b.add(tube([[k * 0.076, 0.245, 0], [k * 0.112, 0.25, 0], [k * 0.12, 0.2, 0], [k * 0.09, 0.165, 0], [k * 0.056, 0.165, 0]], 0.0065, { seg: 8 }), "chrome", "#e4e8f0");
    b.add(slab(shape(starPts(0.022, 0.01)), 0.006, 0.002), "gold", "#f1c04e", [0, 0.205, 0.0745], [-0.18, 0, 0]);
    return;
  }
  if (kind === "majors") {
    // Three blades that hold a ball of gold.
    b.add(cyl(0.062, 0.04, 0.056, 0.006, s), "satin", "#12141b");
    b.add(cyl(0.048, 0.014, 0.04, 0.004, s), "chrome", cx.accent, [0, 0.04, 0]);
    for (let i = 0; i < 3; i++)
      b.in([0, 0.052, 0], (i / 3) * TAU + 0.5, () => {
        b.add(sweep([[0.028, 0], [0.018, 0.06], [0.05, 0.13], [0.074, 0.19], [0.05, 0.285]], [0.02, 0.022, 0.036, 0.034, 0.003], 0.01), "chrome", mix(cx.accent, "#dfe8ff", 0.45));
      });
    b.add(ball(0.045, fine ? 30 : 16), "gold", "#f3c04c", [0, 0.2, 0]);
    b.add(ring(0.046, 0.003, s, 6), "chrome", "#fff1c8", [0, 0.2, 0], [0.4, 0, 0.3]);
    return;
  }
  // The world's: two arms of gold around the ball.
  b.add(cyl(0.07, 0.022, 0.066, 0.005, s), "satin", "#12141b");
  b.add(cyl(0.058, 0.03, 0.05, 0.005, s), "satin", "#1c2030", [0, 0.022, 0]);
  b.add(ring(0.054, 0.004, s, 6), "gold", "#ffd36a", [0, 0.052, 0]);
  b.add(lathe([[0, 0.052], [0.032, 0.052], [0.018, 0.075], [0.014, 0.1], [0, 0.1]], s, 1), "gold", "#f5bf45");
  for (let i = 0; i < 4; i++)
    b.in([0, 0.07, 0], (i / 4) * TAU + 0.4, () => b.add(sweep([[0.012, 0], [0.032, 0.05], [0.074, 0.12], [0.086, 0.19], [0.06, 0.262]], [0.018, 0.018, 0.026, 0.028, 0.01], 0.011), "gold", i % 2 ? "#ffd062" : "#eeae33"));
  b.add(ball(0.066, fine ? 36 : 18), "gold", "#ffe0a0", [0, 0.265, 0]);
  const g = tube(Array.from({ length: 24 }, (_, i) => [Math.cos((i / 24) * TAU) * 0.0665, 0, Math.sin((i / 24) * TAU) * 0.0665]), 0.0028, { closed: true, seg: 6 });
  for (const t of [[0, 0, 0], [1.05, 0, 0], [-1.05, 0, 0], [0, 0, Math.PI / 2]]) b.add(g, "gold", "#a8741c", [0, 0.265, 0], t);
}
function starPts(r, q, n = 5) {
  return Array.from({ length: n * 2 }, (_, i) => [Math.sin((i / n) * Math.PI) * (i % 2 ? q : r), Math.cos((i / n) * Math.PI) * (i % 2 ? q : r)]);
}
/** A blade going up through [out, height] points, with a width at each. */
function sweep(pts, wide, thick) {
  const n = 16;
  const at = (list, t) => {
    const k = t * (list.length - 1);
    const i = Math.min(list.length - 2, Math.floor(k));
    const f = k - i;
    const g = (j) => list[Math.min(list.length - 1, Math.max(0, j))];
    const cr = (a, b, c, d) => 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f * f * f);
    return typeof list[0] === "number" ? cr(g(i - 1), g(i), g(i + 1), g(i + 2)) : [0, 1].map((q) => cr(g(i - 1)[q], g(i)[q], g(i + 1)[q], g(i + 2)[q]));
  };
  return sheet((u, v) => {
    const [r, y] = at(pts, v);
    const w = Math.max(0.001, at(wide, v));
    const a = u * TAU;
    const k = thick * (1 - v * 0.55);
    return [r + Math.cos(a) * k * 0.5, y, Math.sin(a) * w * 0.5];
  }, 14, n);
}
/** His titles as a list, the greatest first. */
export const cupsOf = (t, max) => {
  const out = [];
  for (const k of ["worlds", "majors", "regionals", "others"]) for (let i = 0; i < (t[k] ?? 0) && out.length < max; i++) out.push(k);
  return out;
};

/** A lit cabinet, 0.95 wide and 2.02 high; back at z = 0. */
export function cabinet(b, cx, titles) {
  const [w, h, d] = [0.95, 2.02, 0.38];
  const wood = WOODS.dark;
  b.in([0, 0, d / 2], 0, () => {
    b.add(box(w, 0.46, d, 0.008), "wood", wood);
    for (const s of [-1, 1]) {
      b.add(box(w / 2 - 0.02, 0.38, 0.016, 0.006), "wood", shade(wood, 0.04), [s * (w / 4), 0.05, d / 2 + 0.002]);
      b.add(box(0.012, 0.12, 0.016, 0.004), "gold", "#d8a94a", [s * 0.035, 0.2, d / 2 + 0.018]);
      b.add(box(0.03, h - 0.5, d, 0.004), "wood", wood, [s * (w / 2 - 0.015), 0.46, 0]);
    }
    b.add(box(w + 0.03, 0.05, d + 0.03, 0.01), "wood", wood, [0, h - 0.05, 0]);
    b.add(box(w - 0.04, h - 0.5, 0.012, 0.002), "satin", "#1a2036", [0, 0.46, -d / 2 + 0.008]);
    b.halo([w * 0.95, 1.5], "#ffcf8a", 0.4, [0, 1.25, -d / 2 + 0.018]);
    b.add(box(w - 0.07, 0.008, 0.012, 0.002, 1), "glow", "#ffdfae", [0, h - 0.062, d / 2 - 0.04]);
    const list = cupsOf(titles, 11);
    const rows = [[0.47, 3], [0.985, 4], [1.47, 4]];
    // The greatest at eye level, then up and down.
    const order = [1, 2, 0];
    let i = 0;
    for (const r of order) {
      const [y, n] = rows[r];
      if (r) b.add(box(w - 0.06, 0.01, d - 0.06, 0.002, 1), "glass", "#dff0ff", [0, y - 0.011, 0]);
      if (r) b.add(box(w - 0.06, 0.005, 0.005, 0.001, 1), "glow", "#ffdfae", [0, y - 0.018, d / 2 - 0.05]);
      const here = list.slice(i, i + n);
      i += n;
      const big = here[0] === "worlds" ? 1.45 : here[0] === "majors" ? 1.4 : 1.25;
      here.forEach((k, j) => b.in([(j - (here.length - 1) / 2) * ((w - 0.12) / Math.max(here.length, 3)), y, 0.02], 0, () => cup(b, k, cx), Math.min(big, here.length > 3 ? 1.1 : 1.45)));
      if (!here.length) for (const x of [-0.22, 0.22]) b.add(cyl(0.07, 0.03, 0.065, 0.004), "satin", "#2a3252", [x, y, 0]);
    }
    b.add(box(w - 0.06, h - 0.53, 0.006, 0.001, 1), "glass", "#dff0ff", [0, 0.47, d / 2 - 0.004], undefined, 1, { quiet: true });
    b.add(box(0.012, h - 0.53, 0.012, 0.002), "gold", "#d8a94a", [0, 0.47, d / 2 - 0.002]);
    b.light("#ffd9a0", 1.1, 2, [0, 1.3, 0.4]);
  });
}
/** On a shelf, before he has a cabinet. Along x from the middle. */
export function onShelf(b, w, cx, titles, max = 5) {
  const list = cupsOf(titles, max);
  list.forEach((k, i) => b.in([(i - (list.length - 1) / 2) * Math.min(0.24, w / list.length), 0, 0], 0, () => cup(b, k, cx), k === "worlds" ? 1.25 : 1.1));
  return list.length;
}

// ---- hot tub: about 1.9 across ------------------------------------------------------------------------------------

export function spa(b, cx) {
  const [r, h] = [0.88, 0.78];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * TAU;
    b.add(box(0.128, h - 0.06, 0.03, 0.006), "wood", mix(WOODS.honey, WOODS.walnut, (i * 7 % 5) / 8), [Math.sin(a) * r, 0.02, Math.cos(a) * r], a, 1, { along: 1, shift: i * 0.13 });
  }
  for (const y of [0.16, 0.56]) b.add(ring(r + 0.02, 0.011, 60, 7), "metal", "#40454f", [0, y, 0]);
  b.add(lathe([[r + 0.05, h - 0.03], ...arc(r - 0.03, h - 0.01, 0.085, 0, Math.PI, 9), [r - 0.12, h - 0.02], [r - 0.13, h - 0.14]], 64, 1), "gloss", "#f3f4f6");
  b.add(lathe([[0, 0.2], [r - 0.2, 0.2], [r - 0.12, h - 0.08]], 50, 1), "satin", "#dfe9ee");
  b.add(cyl(r - 0.12, 0.01, r - 0.12, 0.001, 60), "water", "#39c5cf", [0, h - 0.12, 0]);
  b.add(cyl(r - 0.13, 0.002, r - 0.13, 0.0005, 60), "dim", "#1f9aa8", [0, h - 0.109, 0], undefined, 1, { quiet: true });
  const d = dice(5);
  for (let i = 0; i < 90; i++) {
    const a = d.in(0, TAU);
    const q = Math.sqrt(d()) * (r - 0.18);
    const s = d.in(0.008, 0.026);
    b.add(ball(s, 8), "satin", "#f4feff", [Math.cos(a) * q, h - 0.107, Math.sin(a) * q], undefined, [1, 0.55, 1]);
  }
  for (let i = 0; i < 6; i++) b.halo(0.3, cx.neon, 0.7, [Math.cos(i) * 0.5, h - 0.1, Math.sin(i) * 0.5], [-Math.PI / 2, 0, 0]);
  // Steps, towels, two glasses.
  b.in([0.25, 0, r + 0.27], 0, () => {
    b.add(box(0.7, 0.2, 0.42, 0.012), "wood", WOODS.honey);
    b.add(box(0.7, 0.4, 0.21, 0.012), "wood", WOODS.honey, [0, 0, -0.105]);
    for (let i = 0; i < 3; i++) b.add(cushion(0.3, 0.055, 0.17, 0.1), "pile", i === 1 ? cx.accent : "#fbfaf6", [-0.12, 0.4 + i * 0.05, -0.1]);
  });
  for (const x of [-0.08, 0.05]) b.add(lathe([[0, 0], [0.026, 0], [0.024, 0.004], [0.004, 0.008], [0.004, 0.06], [0.026, 0.09], [0.03, 0.13], [0.028, 0.13], [0.022, 0.09], [0, 0.07]], 20, 1), "gloss", "#f2d9a0", [x - 0.55, h + 0.05, 0.64]);
}
