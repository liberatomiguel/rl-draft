/** What is outside the windows, painted. Each home has its own place and hour. */

import { dice } from "./geo.js";
import { canvas } from "./skin.js";

function sky(x, w, h, stops) {
  const g = x.createLinearGradient(0, 0, 0, h);
  stops.forEach(([t, c]) => g.addColorStop(t, c));
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
}
function sun(x, px, py, r, color, glow) {
  const g = x.createRadialGradient(px, py, r * 0.4, px, py, r * 7);
  g.addColorStop(0, glow);
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(px - r * 7, py - r * 7, r * 14, r * 14);
  x.fillStyle = color;
  x.beginPath();
  x.arc(px, py, r, 0, 7);
  x.fill();
}
function clouds(x, r, w, y0, y1, n, color) {
  for (let i = 0; i < n; i++) {
    const [px, py, s] = [r() * w, r.in(y0, y1), r.in(0.6, 1.5)];
    for (let k = 0; k < 9; k++) {
      const a = r.in(10, 30) * s;
      const g = x.createRadialGradient(0, 0, 0, 0, 0, a);
      g.addColorStop(0, color);
      g.addColorStop(1, color.replace(/[\d.]+\)$/, "0)"));
      x.save();
      x.translate(px + (k - 4) * 17 * s, py + r.in(-7, 7) * s);
      x.scale(1.5, 0.75);
      x.fillStyle = g;
      x.beginPath();
      x.arc(0, 0, a, 0, 7);
      x.fill();
      x.restore();
    }
  }
}
function hills(x, r, w, h, y, amp, color) {
  x.fillStyle = color;
  x.beginPath();
  x.moveTo(0, h);
  const [a, b] = [r.in(0, 6), r.in(0, 6)];
  for (let i = 0; i <= w; i += 8) x.lineTo(i, y - Math.sin(i / 130 + a) * amp - Math.sin(i / 47 + b) * amp * 0.35);
  x.lineTo(w, h);
  x.fill();
}
function trees(x, r, w, y, size, colors, n) {
  for (let i = 0; i < n; i++) {
    const [px, s] = [r() * w, r.in(0.7, 1.35) * size];
    x.fillStyle = "#5b4635";
    x.fillRect(px - s * 0.05, y - s * 0.4, s * 0.1, s * 0.5);
    for (let k = 0; k < 14; k++) {
      x.fillStyle = r.of(colors);
      x.beginPath();
      x.arc(px + r.in(-0.32, 0.32) * s, y - s * 0.62 + r.in(-0.32, 0.26) * s, s * r.in(0.13, 0.22), 0, 7);
      x.fill();
    }
  }
}
function houses(x, r, w, y, palette, lit) {
  let px = -30;
  while (px < w) {
    const [bw, bh] = [r.in(110, 170), r.in(80, 115)];
    const c = r.of(palette);
    x.fillStyle = c[0];
    x.fillRect(px, y - bh, bw, bh + 40);
    x.fillStyle = c[1];
    x.beginPath();
    x.moveTo(px - 12, y - bh);
    x.lineTo(px + bw / 2, y - bh - r.in(48, 70));
    x.lineTo(px + bw + 12, y - bh);
    x.fill();
    for (const k of [0.2, 0.62]) {
      x.fillStyle = "#fff";
      x.fillRect(px + bw * k - 3, y - bh + 21, 30, 34);
      x.fillStyle = r() < lit ? "#ffd987" : "#7fa6c9";
      x.fillRect(px + bw * k, y - bh + 24, 24, 28);
    }
    px += bw + r.in(14, 50);
  }
}
function towers(x, r, w, h, base, tall, colors, lit, glow) {
  let px = -10;
  while (px < w) {
    const [bw, bh] = [r.in(34, 80), r.in(0.35, 1) * tall];
    const y = base - bh;
    x.fillStyle = r.of(colors);
    x.fillRect(px, y, bw, h - y);
    if (r() > 0.6) x.fillRect(px + bw * 0.4, y - 24, 3, 24);
    for (let j = y + 9; j < h; j += 12)
      for (let i = px + 6; i < px + bw - 8; i += 11) {
        if (r() > lit) continue;
        x.fillStyle = r.of(glow);
        x.globalAlpha = r.in(0.45, 1);
        x.fillRect(i, j, 6, 7);
        x.globalAlpha = 1;
      }
    px += bw + r.in(-4, 12);
  }
}

const PAINT = {
  /** A street of houses on a clear morning. */
  street(x, w, h, r) {
    sky(x, w, h, [[0, "#6fb7f2"], [0.6, "#c5e6fb"], [1, "#eaf6fb"]]);
    clouds(x, r, w, 50, h * 0.4, 6, "rgba(255,255,255,0.5)");
    hills(x, r, w, h, h * 0.66, 16, "#9cc6a2");
    houses(x, r, w, h * 0.86, [["#efe3cd", "#a8573f"], ["#dfe7ee", "#5b6c84"], ["#f3d9b3", "#7d4a3a"]], 0.05);
    trees(x, r, w, h * 0.93, 120, ["#5da35a", "#79bd66", "#4b8c50"], 6);
    x.fillStyle = "#86bb6a";
    x.fillRect(0, h * 0.92, w, h);
  },
  /** The same street, the sun going down. */
  evening(x, w, h, r) {
    sky(x, w, h, [[0, "#5b7ec4"], [0.45, "#f3a977"], [0.75, "#ffd59a"], [1, "#ffe3b5"]]);
    sun(x, w * 0.66, h * 0.52, 30, "#fff1cc", "rgba(255,214,140,.85)");
    clouds(x, r, w, 60, h * 0.42, 5, "rgba(255,196,160,0.42)");
    hills(x, r, w, h, h * 0.7, 20, "#a97b7c");
    houses(x, r, w, h * 0.9, [["#b98a78", "#6d3f3f"], ["#a08591", "#4d4a66"], ["#c79a75", "#6b4138"]], 0.6);
    trees(x, r, w, h * 0.97, 130, ["#6c7a4b", "#8d9253", "#54633f"], 5);
  },
  /** Roofs and chimneys under a bright, cloudy sky. */
  roofs(x, w, h, r) {
    sky(x, w, h, [[0, "#8fb4d8"], [0.7, "#dbe5ea"], [1, "#efe9dd"]]);
    clouds(x, r, w, 30, h * 0.5, 11, "rgba(255,255,255,0.5)");
    towers(x, r, w, h, h * 0.72, 240, ["#a9b8c8", "#b7c3cf", "#9cadc0"], 0.25, ["#d7e3ee", "#8fa3b8"]);
    for (const [y, c] of [[0.78, ["#b06a4e", "#a55c44", "#9a6350"]], [0.92, ["#8c4e3b", "#7d4737", "#965a42"]]]) {
      let px = -40;
      while (px < w) {
        const [bw, bh] = [r.in(120, 210), r.in(30, 64)];
        x.fillStyle = "#d9c6ad";
        x.fillRect(px, h * y - 8, bw, h);
        x.fillStyle = r.of(c);
        x.beginPath();
        x.moveTo(px - 10, h * y);
        x.lineTo(px + 24, h * y - bh);
        x.lineTo(px + bw - 24, h * y - bh);
        x.lineTo(px + bw + 10, h * y);
        x.fill();
        x.fillStyle = "#8a5442";
        x.fillRect(px + bw * 0.62, h * y - bh - 26, 20, 40);
        x.fillStyle = "#7e97ad";
        x.fillRect(px + bw * 0.2, h * y + 14, 20, 26);
        x.fillRect(px + bw * 0.55, h * y + 14, 20, 26);
        px += bw + r.in(-14, 10);
      }
    }
  },
  /** The city from high up, just after sunset. */
  city(x, w, h, r) {
    sky(x, w, h, [[0, "#1c2b63"], [0.4, "#4d4f9b"], [0.62, "#c0708f"], [0.76, "#ffb27a"], [1, "#ffc98f"]]);
    clouds(x, r, w, h * 0.3, h * 0.55, 6, "rgba(255,170,160,0.3)");
    towers(x, r, w, h, h * 0.8, 230, ["#5c5a8f", "#6a5f92", "#57568a"], 0.25, ["#ffdca4"]);
    towers(x, r, w, h, h * 0.92, 330, ["#2f3565", "#343a6e", "#2a3059"], 0.42, ["#ffd48a", "#ffe9c0", "#9fc4ff"]);
    towers(x, r, w, h, h * 1.04, 280, ["#171d40", "#1c2247", "#141a39"], 0.5, ["#ffcf80", "#fff0cf", "#ff9d6b", "#8fb8ff"]);
  },
  /** Trees and hills at noon. */
  garden(x, w, h, r) {
    sky(x, w, h, [[0, "#5fb0f0"], [0.6, "#c0e4fb"], [1, "#e9f7f7"]]);
    clouds(x, r, w, 40, h * 0.34, 6, "rgba(255,255,255,0.55)");
    hills(x, r, w, h, h * 0.55, 26, "#9ac9b0");
    hills(x, r, w, h, h * 0.65, 18, "#7dba84");
    trees(x, r, w, h * 0.8, 150, ["#5aa455", "#79bf62", "#468c4c"], 9);
    x.fillStyle = "#8cc765";
    x.fillRect(0, h * 0.78, w, h);
    trees(x, r, w, h * 0.92, 210, ["#4f9a4d", "#6cb558", "#3d8046"], 5);
    x.fillStyle = "#f4f1ea";
    for (let i = 0; i < w; i += 26) x.fillRect(i, h * 0.86, 15, 70);
    x.fillRect(0, h * 0.885, w, 9);
  },
  /** The sun into the sea. */
  sea(x, w, h, r) {
    sky(x, w, h, [[0, "#3f6fc0"], [0.3, "#8a86c8"], [0.48, "#ff9f86"], [0.6, "#ffd08a"], [0.62, "#ffe0a6"], [1, "#ffe0a6"]]);
    sun(x, w * 0.52, h * 0.5, 40, "#fff6d8", "rgba(255,226,150,.9)");
    clouds(x, r, w, h * 0.14, h * 0.4, 8, "rgba(255,190,170,0.42)");
    const g = x.createLinearGradient(0, h * 0.62, 0, h);
    g.addColorStop(0, "#f2b089");
    g.addColorStop(0.25, "#6e8fbd");
    g.addColorStop(1, "#1f5f94");
    x.fillStyle = g;
    x.fillRect(0, h * 0.62, w, h);
    for (let i = 0; i < 260; i++) {
      const y = h * 0.625 + Math.pow(r(), 1.5) * h * 0.37;
      const near = (y - h * 0.62) / (h * 0.38);
      const px = w * 0.52 + r.in(-1, 1) * (30 + near * 160);
      x.fillStyle = `rgba(255,236,190,${r.in(0.25, 0.8)})`;
      x.fillRect(px, y, 14 + near * 40 * r(), 1.5 + near * 3);
    }
    x.fillStyle = "#4a4f7a";
    x.beginPath();
    x.moveTo(0, h * 0.62);
    x.quadraticCurveTo(w * 0.08, h * 0.53, w * 0.2, h * 0.575);
    x.quadraticCurveTo(w * 0.28, h * 0.6, w * 0.33, h * 0.62);
    x.fill();
  },
};
export function view(kind, aspect) {
  const h = 640;
  const w = Math.min(2048, Math.round(h * aspect));
  const c = canvas(w, h);
  PAINT[kind](c.getContext("2d"), w, h, dice(kind.length * 31 + 7));
  return c;
}
