/* eslint-disable @typescript-eslint/no-unused-expressions -- short forms: `a && b()`, `x ? a() : b()` */
/** What the years leave on his walls, whatever he buys. Every chapter adds, and the poorest things go. */

import { arc, box, cyl, lathe, ring, rod, shape, slab, sheet, tube } from "./geo.js";
import { carton, clock, frame, gameBall, leafy, text, WOODS } from "./props.js";
import { canvas, mix, picture, shade } from "./skin.js";

const paint = (w, h, fn) => {
  const c = canvas(w, h);
  fn(c.getContext("2d"), w, h);
  return c;
};
const PAPER = "#f8f3e6";

/** His first poster: a car in felt pen, held by tape. */
const drawing = (cx) => paint(300, 390, (x, w, h) => {
  x.fillStyle = PAPER;
  x.fillRect(0, 0, w, h);
  x.lineCap = x.lineJoin = "round";
  x.strokeStyle = cx.accent;
  x.lineWidth = 9;
  x.beginPath();
  x.moveTo(40, 220);
  x.lineTo(56, 176);
  x.lineTo(104, 168);
  x.lineTo(136, 124);
  x.lineTo(206, 126);
  x.lineTo(228, 172);
  x.lineTo(262, 188);
  x.lineTo(262, 222);
  x.closePath();
  x.stroke();
  x.strokeStyle = "#ff8a2a";
  for (const y of [180, 200, 218]) {
    x.beginPath();
    x.moveTo(30, y);
    x.lineTo(6, y + 8);
    x.stroke();
  }
  x.strokeStyle = "#2a2e39";
  for (const k of [92, 214]) {
    x.beginPath();
    x.arc(k, 224, 25, 0, 7);
    x.stroke();
  }
  x.strokeStyle = "#f1b72f";
  x.beginPath();
  x.arc(236, 70, 32, 0, 7);
  x.stroke();
  x.save();
  x.translate(150, 326);
  x.rotate(-0.05);
  text(x, "PRO ONE DAY!", 0, 0, 40, "#e4483f", { max: 260 });
  x.restore();
});
/** Three players and a cup, in his colour. */
const photo = (cx, w, h, n = 3, gold = false) => paint(w, h, (x) => {
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, gold ? "#2a2145" : "#33507e");
  g.addColorStop(1, gold ? "#8a4a2f" : "#8fb0d6");
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) {
    x.fillStyle = ["#ffd34d", "#ffffff", cx.accent, "#ff8a4a"][i % 4];
    if (gold) x.fillRect((i * 97) % w, (i * 53) % (h * 0.7), 5, 8);
  }
  for (let i = 0; i < n; i++) {
    const px = w * ((i + 0.5) / n) * 0.86 + w * 0.07;
    const u = h * 0.115;
    x.fillStyle = i === (n >> 1) ? cx.accent : shade(cx.accent, -0.1);
    x.beginPath();
    x.moveTo(px - u * 1.7, h);
    x.quadraticCurveTo(px - u * 1.8, h * 0.55, px, h * 0.53);
    x.quadraticCurveTo(px + u * 1.8, h * 0.55, px + u * 1.7, h);
    x.fill();
    x.fillStyle = ["#c98d64", "#e6b590", "#8a5a3c"][i % 3];
    x.beginPath();
    x.arc(px, h * 0.4, u, 0, 7);
    x.fill();
    x.fillStyle = ["#2a1a12", "#5a3a22", "#17110d"][i % 3];
    x.beginPath();
    x.arc(px, h * 0.37, u * 1.03, Math.PI, 0);
    x.fill();
  }
  if (gold) {
    x.fillStyle = "#ffd34d";
    x.beginPath();
    x.arc(w / 2, h * 0.17, h * 0.085, 0, 7);
    x.fill();
    x.fillRect(w / 2 - h * 0.02, h * 0.2, h * 0.04, h * 0.12);
  }
});
const press = (cx, title, w = 300, h = 380) => paint(w, h, (x) => {
  x.fillStyle = "#f3eddd";
  x.fillRect(0, 0, w, h);
  text(x, title, w / 2, 44, 50, "#1c1e25", { max: w - 40 });
  x.fillStyle = "#1c1e25";
  x.fillRect(20, 74, w - 40, 4);
  x.drawImage(photo(cx, 260, 150, 1), 20, 90);
  x.fillStyle = "#8a8578";
  for (let c = 0; c < 2; c++) for (let i = 0; i < 9; i++) x.fillRect(20 + c * 136, 258 + i * 12, i === 8 ? 70 : 122, 5);
});
const board = (cx) => paint(480, 330, (x, w, h) => {
  x.fillStyle = "#c79660";
  x.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) (x.fillStyle = i % 2 ? "rgba(90,55,25,.25)" : "rgba(255,230,190,.25)"), x.fillRect((i * 131) % w, (i * 71) % h, 3, 3);
  x.fillStyle = PAPER;
  x.fillRect(26, 34, 250, 210);
  x.strokeStyle = "#2a2e39";
  x.lineWidth = 5;
  for (let i = 0; i < 4; i++) x.strokeRect(42, 54 + i * 45, 62, 22);
  for (let i = 0; i < 2; i++) x.strokeRect(132, 76 + i * 90, 62, 22);
  x.strokeStyle = "#e4483f";
  x.strokeRect(214, 121, 48, 24);
  x.fillStyle = "#ffe07a";
  x.fillRect(306, 40, 80, 78);
  x.fillStyle = mix(cx.accent, "#ffffff", 0.55);
  x.fillRect(396, 66, 66, 66);
  x.fillStyle = "#ffffff";
  x.fillRect(310, 156, 140, 132);
  x.fillStyle = cx.accent;
  x.fillRect(310, 156, 140, 26);
  x.fillStyle = "#9aa0ad";
  for (let i = 0; i < 20; i++) x.fillRect(320 + (i % 5) * 26, 194 + Math.floor(i / 5) * 23, 14, 12);
  x.strokeStyle = "#e4483f";
  x.beginPath();
  x.arc(379, 223, 15, 0, 7);
  x.stroke();
});
const contract = (cx) => paint(260, 340, (x, w, h) => {
  x.fillStyle = "#ffffff";
  x.fillRect(0, 0, w, h);
  x.fillStyle = cx.accent;
  x.fillRect(0, 0, w, 14);
  text(x, "CONTRACT", w / 2, 56, 36, "#1c1e25");
  x.fillStyle = "#b7bbc4";
  for (let i = 0; i < 10; i++) x.fillRect(32, 92 + i * 16, i % 4 === 3 ? 120 : 196, 5);
  x.strokeStyle = "#26428a";
  x.lineWidth = 5;
  x.beginPath();
  x.moveTo(40, 300);
  x.bezierCurveTo(70, 240, 80, 330, 110, 285);
  x.bezierCurveTo(130, 262, 130, 320, 190, 282);
  x.stroke();
});
const world = () => paint(640, 320, (x, w, h) => {
  x.fillStyle = "#1f3352";
  x.fillRect(0, 0, w, h);
  x.strokeStyle = "rgba(255,255,255,.1)";
  x.lineWidth = 2;
  for (let i = 1; i < 8; i++) x.strokeRect((w / 8) * i, -5, 0.1, h + 10), x.strokeRect(-5, (h / 5) * (i % 5), w + 10, 0.1);
  x.fillStyle = "#e6cf9f";
  const land = [
    [[52, 66], [104, 40], [176, 40], [206, 72], [170, 104], [148, 142], [120, 138], [96, 112], [64, 98]],
    [[150, 150], [196, 160], [216, 192], [192, 236], [174, 286], [160, 270], [156, 214], [142, 176]],
    [[292, 60], [330, 42], [372, 52], [366, 86], [330, 104], [296, 98]],
    [[286, 118], [346, 112], [388, 142], [376, 190], [350, 244], [330, 246], [318, 190], [284, 156]],
    [[378, 48], [470, 34], [572, 52], [586, 84], [540, 112], [520, 150], [488, 132], [456, 160], [430, 126], [386, 106]],
    [[506, 208], [558, 200], [586, 228], [560, 256], [510, 246]],
    [[224, 22], [262, 20], [254, 50], [232, 52]],
  ];
  for (const p of land) {
    x.beginPath();
    p.forEach(([a, b], i) => {
      const [c, d] = p[(i + 1) % p.length];
      if (!i) x.moveTo((a + c) / 2, (b + d) / 2);
      const [e, f] = p[(i + 2) % p.length];
      x.quadraticCurveTo(c, d, (c + e) / 2, (d + f) / 2);
    });
    x.fill();
  }
});
function jersey(b, cx, gold) {
  // In a deep frame, 0.56 x 0.68.
  const [w, h] = [0.56, 0.68];
  frame(b, w, h, null, { color: gold ? "#d8a94a" : "#1c1f27", surface: gold ? "gold" : "satin", deep: 0.05, border: 0.024, mat: 0.03 });
  const s = [[-0.115, 0.2], [-0.05, 0.225], [0, 0.2], [0.05, 0.225], [0.115, 0.2], [0.215, 0.105], [0.155, 0.045], [0.12, 0.08], [0.12, -0.24], [-0.12, -0.24], [-0.12, 0.08], [-0.155, 0.045], [-0.215, 0.105]];
  b.add(slab(shape(s), 0.014, 0.006, 3), "cloth", cx.accent, [0, 0, 0.026]);
  const c = paint(128, 256, (x) => {
    if (cx.img.crest) x.drawImage(cx.img.crest, 32, 4, 64, 64);
    text(x, gold ? "1" : "10", 64, 150, 120, cx.ink);
  });
  b.pic(0.2, 0.4, picture(c, { cut: true }), [0, -0.03, 0.0345]);
  for (const k of [-1, 1]) b.add(slab(shape([[k * 0.215, 0.105], [k * 0.155, 0.045], [k * 0.165, 0.038], [k * 0.225, 0.095]]), 0.017, 0.002), "cloth", cx.ink, [0, 0, 0.026]);
}
function medals(b, n, w) {
  b.add(box(w, 0.045, 0.025, 0.006), "wood", WOODS.walnut, [0, 0, 0.013]);
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * (w / n);
    const c = ["#e4483f", "#3f86d8", "#4bb36b", "#f1b72f"][i % 4];
    const l = 0.2 + (i % 2) * 0.05;
    for (const s of [-1, 1]) b.add(sheet((u, v) => [x + s * 0.02 * (1 - v) + (u - 0.5) * 0.02, -v * l, 0.034 + s * 0.001], 2, 2), "leaf", c);
    b.add(cyl(0.034, 0.008, 0.034, 0.002, 26), "gold", ["#f1c04e", "#d5dae4", "#d08a52"][i % 3], [x, -l - 0.028, 0.03], [Math.PI / 2, 0, 0]);
  }
}
function sconce(b) {
  b.add(box(0.05, 0.14, 0.02, 0.006), "gold", "#d1a65a", [0, -0.07, 0.01]);
  b.add(cyl(0.045, 0.14, 0.062, 0.003, 26), "lamp", "#ffe3b4", [0, 0, 0.075]);
  b.halo([0.65, 0.95], "#ffcf8a", 0.5, [0, 0.16, 0.004]);
}
function spots(b, w, n) {
  b.add(rod(0.01, w, 8), "satin", "#1c1f27", [0, 0, 0.3]);
  for (const s of [-1, 1]) b.add(rod(0.007, 0.3, 6), "satin", "#1c1f27", [s * w * 0.42, 0, 0.15], Math.PI / 2);
  for (let i = 0; i < n; i++)
    b.in([(i - (n - 1) / 2) * (w / n), -0.05, 0.3], [0.65, 0, 0], () => {
      b.add(cyl(0.032, 0.09, 0.026, 0.004, 20), "satin", "#1c1f27", [0, -0.045, 0]);
      b.add(cyl(0.026, 0.004, 0.026, 0.001, 20), "glow", "#ffe6bd", [0, -0.05, 0]);
    });
  b.halo([w * 1.3, 1.5], "#ffd9a0", 0.34, [0, -0.6, 0.0035]);
}
function plaque(b, cx, s1, s2) {
  b.add(slab(shape([[-0.17, -0.14], [0.17, -0.14], [0.17, 0.1], ...arc(0, 0.1, 0.17, 0, Math.PI, 14).slice(1)]), 0.026, 0.008, 3), "wood", WOODS.dark, [0, 0, 0.014]);
  b.add(slab(shape([[-0.145, -0.118], [0.145, -0.118], [0.145, 0.1], ...arc(0, 0.1, 0.145, 0, Math.PI, 14).slice(1)]), 0.012, 0.003), "gold", "#eebb4a", [0, 0, 0.028]);
  const c = paint(256, 256, (x) => {
    text(x, s1, 128, 150, 48, "#4a2f0a", { max: 230 });
    text(x, s2, 128, 200, 34, "#4a2f0a", { max: 230 });
    x.fillStyle = "#4a2f0a";
    x.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 5) * Math.PI;
      const r = i % 2 ? 19 : 46;
      x.lineTo(128 + Math.sin(a) * r, 74 - Math.cos(a) * r);
    }
    x.fill();
  });
  b.pic(0.28, 0.28, picture(c, { cut: true }), [0, 0.03, 0.036]);
}
function tape(b, w, h) {
  for (const x of [-1, 1]) b.add(box(0.075, 0.026, 0.0015, 0.0004, 1), "satin", "#ffe9a8", [x * (w / 2 - 0.015), h / 2 - 0.018, 0.005], [0, 0, x * 0.7]);
}
function notes(b, list) {
  for (const [x, y, c, t] of list) b.pic(0.075, 0.075, paint(64, 64, (q) => ((q.fillStyle = c), q.fillRect(0, 0, 64, 64), (q.fillStyle = "rgba(40,40,60,.6)"), [16, 28, 40].forEach((k, i) => q.fillRect(10, k, 42 - i * 8, 4)))), [x, y, 0.005], [0, 0, t]);
}

/**
 * `home` gives the place: the middle and the width of the gallery, over a low chest. Things rest from y = 1 up to the ceiling.
 */
export function decor(b, home, ch, cx, { free, index }) {
  const [x0, x1] = home.slots.deco;
  const [gx, w] = [(x0 + x1) / 2, x1 - x0];
  const top = home.h - (index === 4 ? 0.3 : 0.1);
  const mid = 1.0 + (top - 1.0) / 2;
  b.in([gx, 0, 0.004], 0, () => {
    if (ch <= 2) {
      b.in([ch === 1 ? 0 : -0.08, mid - (ch === 2 ? 0.16 : 0), 0], [0, 0, -0.03], () => (b.pic(0.5, 0.65, drawing(cx), [0, 0, 0.003]), tape(b, 0.5, 0.65)));
      notes(b, [[0.36, mid + 0.05, "#ffe07a", 0.1], [0.38, mid - 0.08, "#ffb0c4", -0.12]]);
    }
    if (ch === 2 || ch === 3) {
      // Photos on a string.
      const y = top - 0.12;
      b.add(tube([[-w / 2 + 0.02, y + 0.03, 0.012], [0, y - 0.03, 0.02], [w / 2 - 0.02, y + 0.03, 0.012]], 0.002, { seg: 4 }), "matte", "#e6dccb");
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * (w / 4.4);
        b.in([x, y - 0.1, 0.02], [0, 0, (i % 2 ? 1 : -1) * 0.06], () => {
          b.pic(0.14, 0.17, paint(140, 170, (q) => ((q.fillStyle = "#fff"), q.fillRect(0, 0, 140, 170), q.drawImage(photo(cx, 116, 112, 1 + (i % 3)), 12, 12))), [0, 0, 0.002]);
          b.add(box(0.012, 0.03, 0.01, 0.002), "wood", WOODS.pine, [0, 0.075, 0.006]);
        });
      }
    }
    if (ch === 3) {
      b.in([-0.1, mid - 0.02, 0], 0, () => frame(b, 0.62, 0.44, board(cx), { color: WOODS.pine, surface: "wood", mat: 0, glass: false }));
      b.in([0, mid - 0.36, 0], 0, () => medals(b, 3, 0.42), 0.9);
    }
    if (ch >= 4) {
      const wide = w > 1.15;
      const jx = wide ? -w / 2 + 0.36 : -w / 2 + 0.3;
      const rx = wide ? w / 2 - 0.3 : w / 2 - 0.16;
      const y = ch >= 6 ? mid - 0.2 : mid + 0.02;
      b.in([jx, y, 0], 0, () => jersey(b, cx, ch >= 8), wide ? 1.05 : 0.96);
      if (ch === 4) {
        b.in([rx, y + 0.17, 0], 0, () => frame(b, 0.27, 0.34, contract(cx), { color: WOODS.honey, surface: "wood", mat: 0.014 }));
        b.in([rx, y - 0.1, 0], 0, () => medals(b, 3, 0.27), 0.95);
      } else if (ch <= 6) {
        b.in([rx, y + 0.17, 0], 0, () => frame(b, 0.29, 0.36, press(cx, "RISING STAR"), { mat: 0.012 }));
        b.in([rx, y - 0.19, 0], 0, () => frame(b, 0.29, 0.3, photo(cx, 260, 270, 3), { color: WOODS.honey, surface: "wood", mat: 0.012 }));
      } else {
        b.in([rx, y + 0.13, 0], 0, () => plaque(b, cx, ch >= 8 ? "LEGEND" : "WORLD", ch >= 8 ? "HALL OF FAME" : "CHAMPION"), 0.95);
        b.in([rx, y - 0.2, 0], 0, () => frame(b, 0.29, 0.28, press(cx, ch >= 8 ? "THE GREAT" : "CHAMPIONS", 300, 290), { mat: 0.01 }));
      }
      if (ch >= 6) {
        const mw = Math.min(w * 0.98, 1.2);
        const my = top - mw * 0.24 - 0.03;
        if (ch >= 7) b.in([0, my, 0], 0, () => frame(b, mw, mw * 0.46, photo(cx, 640, 290, 5, true), { color: "#d8a94a", surface: "gold", mat: 0 }));
        else
          b.in([0, my, 0], 0, () => {
            frame(b, mw, mw * 0.48, world(), { color: WOODS.dark, surface: "wood", mat: 0, glass: false });
            for (const [px, py, c] of [[-0.3, 0.12, "#e4483f"], [-0.2, -0.12, "#ffd34d"], [0.03, 0.12, "#e4483f"], [0.18, 0.08, "#ffd34d"], [0.32, 0.06, "#e4483f"], [0.34, -0.14, "#4bd0c0"]]) b.add(lathe([[0, -0.016], [0.012, 0], [0, 0.012]], 12, 1), "gloss", c, [px * mw, py * mw, 0.024]);
          });
      }
      if (ch >= 7) b.in([0, top + 0.02, 0], 0, () => spots(b, w * 0.9, 3));
    }
  });
  // Light at the sides of the gallery, from the world stage on.
  if (ch >= 6) for (const s of [-1, 1]) b.in([gx + s * (w / 2 + 0.07), 1.55, 0.004], 0, () => sconce(b), 0.8);
  // The rank he reached, on a flag in the corner.
  if (ch >= 2 && cx.img.emblem)
    b.in([0.62, home.h - 0.62, 0.012], 0, () => {
      b.add(rod(0.009, 0.46, 8), "wood", WOODS.walnut, [0, 0.31, 0.02]);
      b.add(slab(shape([[-0.2, 0.3], [0.2, 0.3], [0.2, -0.2], [0, -0.32], [-0.2, -0.2]]), 0.006, 0.002), "cloth", shade(cx.accent, -0.08), [0, 0, 0.018]);
      b.pic(0.32, 0.32, cx.img.emblem, [0, 0.06, 0.0225], 0, { cut: true });
    });
  if (ch >= 3 && index < 2) b.in([home.slots.desk + 0.78, home.h - 0.42, 0.004], 0, () => clock(b, 0.13));
  if (ch === 1) {
    // Still in their boxes.
    const [bx, bz] = [home.w - 0.42, free];
    b.in([bx, 0, bz], 0.12, () => carton(b, 0.52, 0.36, 0.42, false, "GAMES"));
    b.in([bx - 0.02, 0.37, bz], -0.15, () => carton(b, 0.42, 0.28, 0.34, false, "STUFF"));
    b.in([bx - 0.55, 0, bz + 0.18], 0.4, () => carton(b, 0.4, 0.28, 0.34, true));
  }
  if (ch >= 5) b.in([home.w - 0.36, 0, free], 0, () => leafy(b, { h: 1.15 + (ch - 5) * 0.12, r: 0.16, seed: 21, n: 11, big: 0.32, potc: ch >= 7 ? "#d1a65a" : "#e9e4da" }));
  if (ch >= 8)
    // The ball of his last final, under glass.
    b.in([home.w - 0.42, 0, free + 0.62], 0, () => {
      b.add(box(0.34, 0.8, 0.34, 0.01), "wood", WOODS.dark);
      b.add(box(0.2, 0.06, 0.006, 0.002), "gold", "#eebb4a", [0, 0.5, 0.172]);
      b.in([0, 0.93, 0], 0, () => gameBall(b, 0.1, "#f3f5f9", cx.neon));
      b.add(ring(0.07, 0.01, 30, 8), "gold", "#eebb4a", [0, 0.815, 0]);
      b.add(box(0.3, 0.3, 0.3, 0.004), "glass", "#dff0ff", [0, 0.8, 0], undefined, 1, { quiet: true });
    });
}
