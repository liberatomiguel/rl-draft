/** The training centre, beside the home: a private room, a full centre, an elite one. Its corner is at (0, 0), it grows to +x and +z. */

import { box, cushion, cyl, rrect, shape, slab } from "./geo.js";
import { chair, monitor, tower } from "./setup.js";
import { gameBall, leafy, strip, text } from "./props.js";
import { canvas, neon, picture, shade, soft } from "./skin.js";

export const CENTERS = [null, { w: 2.5, d: 2.3, h: 2.1 }, { w: 3.7, d: 2.8, h: 2.25 }, { w: 4.6, d: 3.3, h: 2.4 }];

function station(b, lv, cx) {
  // A desk with a screen and a machine, back edge at z = 0, faces +z.
  b.add(box(1.1, 0.035, 0.62, 0.008), "satin", "#20242e", [0, 0.7, 0.33]);
  for (const s of [-1, 1]) b.add(box(0.04, 0.7, 0.56, 0.008), "satin", "#2a2e39", [s * 0.51, 0, 0.33]);
  b.add(box(1.04, 0.01, 0.008, 0.002, 1), "glow", cx.neon, [0, 0.7, 0.645]);
  b.in([-0.1, 0.735, 0.2], 0, () => monitor(b, lv + 1, cx, { light: false }));
  b.in([0.4, 0.735, 0.27], -0.15, () => tower(b, lv === 3 ? 4 : 2, cx), 0.8);
  b.add(box(0.36, 0.018, 0.13, 0.005), "satin", "#3a3f4c", [-0.12, 0.735, 0.5]);
  b.in([-0.1, 0, 1.0], Math.PI - 0.25, () => chair(b, 2, cx), 0.92);
}
function board(b, w, h) {
  const c = canvas(512, Math.round((512 * h) / w));
  const x = c.getContext("2d");
  x.fillStyle = "#fbfbf9";
  x.fillRect(0, 0, 512, c.height);
  x.strokeStyle = "#2f6bff";
  x.lineWidth = 6;
  x.strokeRect(36, 40, 270, c.height - 84);
  x.beginPath();
  x.arc(171, c.height / 2, 38, 0, 7);
  x.moveTo(171, 40);
  x.lineTo(171, c.height - 44);
  x.stroke();
  x.strokeStyle = "#e4483f";
  x.beginPath();
  x.moveTo(70, c.height - 70);
  x.bezierCurveTo(120, 90, 200, 220, 280, 76);
  x.stroke();
  x.fillStyle = "#3b4150";
  for (let i = 0; i < 6; i++) x.fillRect(336, 56 + i * 34, 90 + ((i * 53) % 60), 9);
  b.add(box(w + 0.05, h + 0.05, 0.025, 0.006), "metal", "#aab0bd", [0, -h / 2 - 0.025, 0.012]);
  b.pic(w, h, c, [0, 0, 0.027]);
}
export function center(b, lv, cx) {
  const { w, d, h } = CENTERS[lv];
  const T = 0.12;
  const dark = lv === 3 ? "#1b2030" : lv === 2 ? "#2a3148" : "#e6e2d8";
  b.add(box(w + 0.16, 0.18, d + 0.16, 0.012), "satin", "#2a2e39", [w / 2 - 0.06, -0.2, d / 2 - 0.06]);
  b.add(box(w + 0.13, 0.022, d + 0.13, 0.002, 1), lv === 1 ? "pile" : "rubber", lv === 1 ? soft(cx.accent, 0.35, 0.4) : "#3a4052", [w / 2 - 0.06, -0.022, d / 2 - 0.06]);
  b.add(box(w + T, h, T, 0.004), "plaster", dark, [w / 2 - T / 2, 0, -T / 2]);
  b.add(box(T, h, d, 0.004), "plaster", shade(dark, -0.03), [-T / 2, 0, d / 2]);
  b.add(box(w + T + 0.02, 0.03, T + 0.02, 0.005), "satin", "#ffffff", [w / 2 - T / 2, h, -T / 2]);
  b.add(box(T + 0.02, 0.03, d, 0.005), "satin", "#ffffff", [-T / 2, h, d / 2]);
  // A band in his colour, and light along the top.
  b.add(box(w, 0.32, 0.012, 0.002), "satin", cx.accent, [w / 2, 0.86, 0.006]);
  b.in([w / 2, h - 0.1, 0.02], 0, () => strip(b, w - 0.15, cx.accent, { wash: 0.9 }));
  b.in([0.02, h - 0.1, d / 2], Math.PI / 2, () => strip(b, d - 0.15, cx.accent, { wash: 0.7 }));
  const n = lv;
  for (let i = 0; i < n; i++) b.in([lv === 1 ? 1.5 : lv === 2 ? 1.05 + i * 1.5 : 0.95 + i * 1.32, 0, 0.06], 0, () => station(b, lv, cx));
  b.light("#e9f0ff", 1.6 + lv * 0.5, 4, [w / 2, h * 0.8, d * 0.5]);
  if (lv === 1) {
    b.in([0.03, 1.5, 1.3], Math.PI / 2, () => board(b, 1.0, 0.62));
    b.in([0.4, 0, 2.0], 0, () => leafy(b, { h: 0.8, r: 0.12, seed: 4, big: 0.25 }));
    return;
  }
  // The sign: his crest, or the words.
  const c = canvas(1024, 200);
  const x = c.getContext("2d");
  text(x, lv === 3 ? "ELITE CENTER" : "TRAINING CENTER", 512, 106, 118, "#ffffff", { max: 1000 });
  b.pic(w * 0.62, w * 0.62 * (200 / 1024), picture(c, { cut: true, lit: 1.5 }), [w * 0.55, h - 0.38, 0.02]);
  if (cx.img.crest) b.pic(0.42, 0.42, cx.img.crest, [w * 0.55 - w * 0.31 - 0.28, h - 0.38, 0.02], 0, { cut: true });
  b.in([0.03, 1.5, d - 0.75], Math.PI / 2, () => board(b, 1.05, 0.66));
  if (lv === 2) {
    b.in([0.42, 0, 2.3], Math.PI / 2, () => b.add(cushion(0.9, 0.32, 0.5, 0.15), "cloth", cx.accent, [0, 0.05, 0]));
    b.in([3.35, 0, 2.4], 0, () => leafy(b, { h: 0.9, r: 0.14, seed: 6, big: 0.28 }));
    return;
  }
  // The elite one: a wall of video and a table with the arena in small.
  b.in([0.03, 1.55, 0.95], Math.PI / 2, () => {
    b.add(box(1.5, 0.9, 0.05, 0.01), "satin", "#0e1018", [0, -0.45, 0.025]);
    if (cx.img.screen) b.pic(1.44, 0.84, picture(cx.img.screenAt(1.71), { lit: 1.15 }), [0, 0, 0.053]);
    b.halo([2.2, 1.6], cx.neon, 0.35, [0, 0, 0.004]);
  });
  b.in([2.75, 0, 2.45], 0, () => {
    b.add(slab(shape(rrect(1.5, 0.95, 0.3, 10)), 0.07, 0.015, 3), "satin", "#f1f2f5", [0, 0.66, 0], [-Math.PI / 2, 0, 0]);
    b.add(cyl(0.3, 0.64, 0.22, 0.01), "satin", "#20242e");
    b.add(slab(shape(rrect(1.2, 0.68, 0.18, 10)), 0.02, 0.005), "matte", "#3f9a4f", [0, 0.705, 0], [-Math.PI / 2, 0, 0]);
    b.add(box(0.012, 0.004, 0.66, 0.001, 1), "matte", "#ffffff", [0, 0.715, 0]);
    for (const s of [-1, 1]) b.add(box(0.03, 0.12, 0.26, 0.006), "glow", s > 0 ? "#ff9a3d" : neon(cx.accent), [s * 0.58, 0.715, 0]);
    b.in([0.1, 0.77, 0.05], 0, () => gameBall(b, 0.05, "#eef2f8"));
  });
  b.in([4.25, 0, 2.9], 0, () => leafy(b, { h: 1.0, r: 0.15, seed: 6, big: 0.3 }));
}
