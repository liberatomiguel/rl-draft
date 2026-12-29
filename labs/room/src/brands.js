/** Pictures for people, sponsors, businesses and places: small still lifes. */

import { arc, ball, box, cushion, cyl, lathe, rrect, ring, rod, sd, shape, sheet, slab, solid, tube } from "./geo.js";
import { headset, text, tree, vase, WOODS } from "./props.js";
import { camera, chair, keyboard, mic, mouse, pad } from "./setup.js";
import { canvas, mix, neon, picture, shade } from "./skin.js";
import { cup } from "./lux.js";

const INK = "#14161c";
const TAU = Math.PI * 2;
const draw = (w, h, fn) => {
  const c = canvas(w, h);
  fn(c.getContext("2d"), w, h);
  return c;
};
const star = (r, q) => Array.from({ length: 10 }, (_, i) => [Math.sin((i / 5) * Math.PI) * (i % 2 ? q : r), Math.cos((i / 5) * Math.PI) * (i % 2 ? q : r)]);
/** Corners cut round, twice over: a sharp point pinches when its edge is bevelled. */
const eased = (pts, times = 2) => {
  for (let t = 0; t < times; t++) pts = pts.flatMap(([x, y], i) => {
    const [u, v] = pts[(i + 1) % pts.length];
    return [[x * 0.75 + u * 0.25, y * 0.75 + v * 0.25], [x * 0.25 + u * 0.75, y * 0.25 + v * 0.75]];
  });
  return pts;
};
// The curve crowds its points at the tip; one is enough there.
const heart = (s) => eased(heartPts(s).filter((_, i) => i === 20 || Math.abs(i - 20) > 4), 2);
const heartPts = (s) => Array.from({ length: 40 }, (_, i) => {
  const t = (i / 40) * TAU;
  return [(s * 16 * Math.sin(t) ** 3) / 16, (s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 16];
});
const dumbbell = (b, c) => {
  b.add(rod(0.014, 0.2, 12), "chrome", "#d8dce4");
  for (const s of [-1, 1]) b.add(cyl(0.06, 0.075, 0.06, 0.012, 6), "rubber", c, [s * 0.11 - 0.0375, 0, 0], [0, 0, -Math.PI / 2]);
};
const bottle = (b, c, cap = INK) => {
  b.add(lathe([[0, 0], [0.05, 0], [0.056, 0.012], [0.056, 0.1], [0.049, 0.13], [0.056, 0.16], [0.056, 0.21], ...arc(0.034, 0.215, 0.022, 0, Math.PI / 2, 5), [0, 0.238]], 32, 0.9), "gloss", c);
  b.add(cyl(0.032, 0.03, 0.028, 0.005), "satin", cap, [0, 0.237, 0]);
  b.add(cyl(0.012, 0.03, 0.01, 0.004), "satin", "#ffffff", [0, 0.266, 0]);
};
const cap = (b, a, c) => {
  b.add(solid("cap", (x, y, z) => Math.max(sd.egg(x, y, z, 0.115, 0.115, 0.125), -y), [-0.13, -0.01, -0.14], [0.13, 0.13, 0.14], 0.008), "cloth", a);
  b.add(sheet((u, v) => {
    const t = (u - 0.5) * 2.1;
    const r = 0.112 + v * 0.095 * Math.cos(t * 1.48);
    return [Math.sin(t) * r * 1.0, 0.012 - v * v * 0.012 - Math.abs(t) ** 2 * 0.012 * v, Math.cos(t) * (r + 0.012)];
  }, 26, 6), "leaf", c);
  b.add(ball(0.011, 12), "cloth", c, [0, 0.115, 0]);
  for (let i = 0; i < 3; i++) b.add(tube(Array.from({ length: 9 }, (_, k) => {
    const t = (k / 8) * Math.PI;
    const a2 = (i / 3) * Math.PI;
    return [Math.cos(t) * 0.1155 * Math.cos(a2), Math.sin(t) * 0.1155, Math.cos(t) * 0.1255 * Math.sin(a2)];
  }), 0.0016, { seg: 5 }), "matte", shade(c, -0.05));
};
const battery = (b) => {
  b.add(box(0.24, 0.34, 0.12, 0.03, 5), "gloss", "#2f7bff");
  b.add(box(0.246, 0.06, 0.126, 0.03, 4), "satin", "#12203e", [0, 0.0, 0]);
  b.add(box(0.246, 0.05, 0.126, 0.024, 4), "satin", "#12203e", [0, 0.3, 0]);
  for (const s of [-1, 1]) b.add(cyl(0.026, 0.026, 0.024, 0.005), "chrome", "#dfe3ea", [s * 0.06, 0.348, 0]);
  b.add(slab(shape([[0.022, 0.1], [-0.056, -0.012], [-0.008, -0.012], [-0.024, -0.1], [0.056, 0.02], [0.008, 0.02]]), 0.012, 0.003), "glow", "#ffe14d", [0, 0.175, 0.064]);
  b.halo(0.36, "#ffe14d", 0.35, [0, 0.175, 0.075]);
  for (let i = 0; i < 4; i++) b.add(box(0.022, 0.008, 0.004, 0.001, 1), "glow", "#7dffb0", [-0.048 + i * 0.032, 0.066, 0.063]);
  b.add(tube([[0.12, 0.05, 0], [0.19, 0.02, 0.02], [0.2, 0.012, 0.14], [0.06, 0.012, 0.2], [-0.1, 0.012, 0.17]], 0.009, { seg: 8 }), "rubber", INK);
  b.add(box(0.055, 0.02, 0.032, 0.006), "satin", "#ffffff", [-0.13, 0.004, 0.17], -0.25);
};
const player = (b, w, cx, play = true) => {
  // A window with a play button.
  const h = w * 0.62;
  b.add(slab(shape(rrect(w, h, 0.03, 8)), 0.03, 0.008, 3), "gloss", "#171b28", [0, h / 2, 0]);
  if (cx.img.screen) b.pic(w - 0.034, h - 0.034, picture(cx.img.screenAt((w - 0.034) / (h - 0.034)), { lit: 0.85 }), [0, h / 2, 0.0162]);
  if (play) {
    b.add(cyl(w * 0.13, 0.014, w * 0.125, 0.005, 40), "gloss", "#ff3b30", [0, h / 2, 0.017], [Math.PI / 2, 0, 0]);
    b.add(slab(shape([[-0.032, 0.046], [0.05, 0], [-0.032, -0.046]].map(([x, y]) => [x * w * 2, y * w * 2])), 0.01, 0.003), "satin", "#ffffff", [-0.003, h / 2, 0.036]);
  }
  b.add(box(w * 0.86, 0.012, 0.006, 0.002), "satin", "#ffffff", [0, 0.032, 0.018]);
  b.add(box(w * 0.4, 0.013, 0.008, 0.002), "glow", "#ff3b30", [-w * 0.23, 0.0315, 0.018]);
};

const THINGS = {
  agent(b, cx) {
    b.add(box(0.44, 0.31, 0.13, 0.03, 5), "leather", "#8a5230");
    for (const s of [-1, 1]) b.add(box(0.045, 0.314, 0.136, 0.03, 4), "leather", "#5b3420", [s * 0.13, -0.002, 0]);
    b.add(box(0.444, 0.012, 0.134, 0.004), "leather", "#5b3420", [0, 0.19, 0]);
    for (const s of [-1, 1]) b.add(box(0.036, 0.03, 0.012, 0.004), "gold", "#e3b04e", [s * 0.13, 0.18, 0.07]);
    b.add(tube([[-0.07, 0.31, 0], [-0.065, 0.355, 0], [0.065, 0.355, 0], [0.07, 0.31, 0]], 0.012, { seg: 9 }), "leather", "#5b3420");
    b.in([0.2, 0.14, 0.13], [-0.32, -0.25, -0.14], () => {
      b.add(box(0.2, 0.27, 0.006, 0.002, 1), "matte", "#ffffff", [0, -0.135, 0]);
      b.pic(0.19, 0.26, draw(190, 260, (x) => {
        x.fillStyle = "#fff";
        x.fillRect(0, 0, 190, 260);
        x.fillStyle = cx.accent;
        x.fillRect(0, 0, 190, 34);
        x.fillStyle = "#aab0bd";
        for (let i = 0; i < 7; i++) x.fillRect(22, 58 + i * 17, i % 3 === 2 ? 90 : 146, 7);
        x.strokeStyle = "#26428a";
        x.lineWidth = 6;
        x.beginPath();
        x.moveTo(26, 220);
        x.bezierCurveTo(60, 170, 60, 250, 96, 206);
        x.bezierCurveTo(116, 190, 116, 236, 164, 204);
        x.stroke();
      }), [0, 0, 0.0036]);
      b.in([0.05, -0.075, 0.018], [0, 0, 0.8], () => (b.add(rod(0.009, 0.15, 12), "gloss", cx.accent), b.add(rod(0.0092, 0.03, 12), "gold", "#e3b04e", [0.03, 0, 0])));
    });
    return { az: 0.3, el: 0.2 };
  },
  mechCoach(b, cx) {
    b.in([0, 0.27, 0], [-0.12, 0, 0], () => {
      b.add(slab(shape(rrect(0.6, 0.46, 0.025)), 0.022, 0.006), "metal", "#cfd4de");
      b.pic(0.56, 0.42, draw(560, 420, (x, w, h) => {
        x.fillStyle = "#2f8a4d";
        x.fillRect(0, 0, w, h);
        x.strokeStyle = "#ffffff";
        x.lineWidth = 8;
        x.strokeRect(24, 24, w - 48, h - 48);
        x.beginPath();
        x.moveTo(w / 2, 24);
        x.lineTo(w / 2, h - 24);
        x.stroke();
        x.beginPath();
        x.arc(w / 2, h / 2, 62, 0, 7);
        x.stroke();
        x.strokeStyle = "#ffd34d";
        x.lineWidth = 13;
        x.setLineDash([26, 17]);
        x.beginPath();
        x.moveTo(110, 320);
        x.bezierCurveTo(200, 120, 330, 330, 440, 130);
        x.stroke();
        x.setLineDash([]);
        x.beginPath();
        x.moveTo(396, 128);
        x.lineTo(462, 96);
        x.lineTo(464, 168);
        x.fillStyle = "#ffd34d";
        x.fill();
      }), [0, 0, 0.012]);
      for (const [x, y, c] of [[-0.17, -0.12, cx.accent], [0.02, -0.03, cx.accent], [0.13, 0.12, "#ff7a3a"]]) b.add(cyl(0.03, 0.014, 0.027, 0.004), "gloss", c, [x, y, 0.012], [Math.PI / 2, 0, 0]);
    });
    b.in([0.17, 0.03, 0.17], [0.9, -0.25, 0], () => pad(b, 2, cx, true), 1.45);
    return { az: 0.3, el: 0.24 };
  },
  analyst(b, cx) {
    b.in([0, 0, 0], 0, () => player(b, 0.56, cx));
    b.in([0.2, -0.0, 0.14], -0.4, () => headset(b, cx.accent, cx.accent), 1.05);
    return { az: 0.3, el: 0.14 };
  },
  creator(b, cx) {
    b.in([-0.06, 0, 0], 0.15, () => camera(b, cx), 1.9);
    b.in([0.2, 0.15, 0.09], [-0.12, -0.2, -0.1], () => {
      b.add(slab(shape(rrect(0.14, 0.28, 0.024, 7)), 0.014, 0.005, 3), "gloss", "#171b28");
      b.pic(0.124, 0.264, draw(124, 264, (x) => {
        const g = x.createLinearGradient(0, 0, 124, 264);
        g.addColorStop(0, "#ff5f8f");
        g.addColorStop(1, cx.accent);
        x.fillStyle = g;
        x.fillRect(0, 0, 124, 264);
        x.fillStyle = "rgba(255,255,255,.85)";
        for (let i = 0; i < 3; i++) x.fillRect(16, 196 + i * 18, 92 - i * 26, 8);
      }), [0, 0, 0.0085], 0, { lit: 1 });
      b.add(slab(shape(heart(0.05)), 0.02, 0.006, 3), "gloss", "#ff3b57", [0.0, 0.03, 0.026]);
    });
    b.add(slab(shape(heart(0.045)), 0.022, 0.007, 3), "gloss", "#ff3b57", [-0.2, 0.27, 0.05], [0, 0.2, 0.2]);
    return { az: 0.25, el: 0.14 };
  },
  performance(b, cx) {
    b.in([-0.06, 0.2, 0], [-0.14, 0, 0.03], () => {
      b.add(slab(shape(rrect(0.31, 0.42, 0.025)), 0.018, 0.005), "wood", WOODS.honey);
      b.pic(0.265, 0.36, draw(265, 360, (x) => {
        x.fillStyle = "#fff";
        x.fillRect(0, 0, 265, 360);
        x.lineWidth = 9;
        for (let i = 0; i < 4; i++) {
          x.strokeStyle = "#2fa862";
          x.beginPath();
          x.moveTo(26, 76 + i * 46);
          x.lineTo(40, 92 + i * 46);
          x.lineTo(64, 58 + i * 46);
          x.stroke();
          x.fillStyle = "#aab0bd";
          x.fillRect(86, 70 + i * 46, 144 - (i % 2) * 40, 10);
        }
        x.strokeStyle = "#e4483f";
        x.beginPath();
        [[20, 300], [80, 300], [104, 262], [132, 336], [156, 286], [176, 300], [244, 300]].forEach(([a, c], i) => x[i ? "lineTo" : "moveTo"](a, c));
        x.stroke();
      }), [0, -0.012, 0.0095]);
      b.add(box(0.12, 0.045, 0.024, 0.008), "metal", "#aab0bd", [0, 0.178, 0.01]);
    });
    b.in([0.18, 0, 0.09], 0, () => bottle(b, cx.accent));
    b.in([-0.08, 0.055, 0.2], 0.25, () => dumbbell(b, "#2b2f3a"));
    return { az: 0.25, el: 0.18 };
  },
  channel(b, cx) {
    player(b, 0.56, cx);
    b.in([0.23, 0, 0.13], 0.1, () => (b.add(cyl(0.06, 0.014, 0.055, 0.005), "satin", "#22252e"), b.add(cyl(0.008, 0.06), "metal", "#5a5f6b"), b.in([0, 0.055, 0], 0, () => mic(b, cx), 1.35)));
    return { az: 0.3, el: 0.14 };
  },
  brand(b, cx) {
    // A shirt with a body to it: a soft sheet front, sleeves, a ribbed collar, and folds where it hangs.
    const half = (y) => 0.142 - 0.012 * Math.sin((y + 0.25) * 6) + 0.012 * Math.max(0, -y - 0.12);
    const c = cx.accent;
    b.in([0, 0.28, 0], [-0.08, 0, 0], () => {
      const front = (s) => sheet((u, v) => {
        const x = (u - 0.5) * 2;
        const top = 0.262 - 0.05 * Math.pow(Math.abs(x), 1.6) - (s > 0 ? 0.05 : 0.02) * Math.max(0, 1 - (x / 0.42) ** 2);
        const y = -0.25 + (top + 0.25) * v;
        const fold = 0.006 * Math.sin(x * 9 + v * 3) * (1 - v) + 0.005 * Math.sin((v - x * x * 0.4) * 21) * Math.exp(-((v - 0.72) ** 2) * 30) * Math.abs(x);
        return [x * half(y) * s, y, s * (0.052 * Math.sqrt(Math.max(0, 1 - x * x * 0.985)) + fold)];
      }, 40, 40);
      for (const s of [1, -1]) b.add(front(s), "cloth", s > 0 ? c : shade(c, -0.12));
      for (const s of [-1, 1]) b.in([s * 0.108, 0.158, 0], [0, 0, s * -0.78], () => {
        // The sleeve, a flat tube, and its hem.
        const at = (r0, r1, l0, l1, grow = 0) => sheet((u, v) => {
          const a = -s * u * TAU;
          const k = r0 + (r1 - r0) * v;
          return [s * (l0 + (l1 - l0) * v), Math.cos(a) * (k + grow) - 0.012 * v, Math.sin(a) * (k * 0.56 + grow) + 0.003 * Math.sin(v * 16 + a)];
        }, 28, 10);
        b.add(at(0.07, 0.062, -0.03, 0.125), "cloth", c);
        b.add(at(0.062, 0.061, 0.113, 0.13, 0.003), "cloth", "#ffffff");
        b.add(ball(0.06, 20), "matte", shade(c, -0.3), [s * 0.122, -0.012, 0], undefined, [0.08, 1, 0.54]);
      });
      b.add(tube(Array.from({ length: 20 }, (_, i) => {
        const a = (i / 20) * TAU;
        const z = Math.sin(a);
        return [Math.cos(a) * 0.058, 0.236 - 0.026 * z, z * 0.047];
      }), 0.0085, { closed: true }), "cloth", "#ffffff");
      b.add(tube(Array.from({ length: 21 }, (_, i) => [((i - 10) / 10) * half(-0.235) * 0.985, -0.238, 0.055 * Math.sqrt(Math.max(0, 1 - ((i - 10) / 10) ** 2 * 0.985)) + 0.001]), 0.003), "cloth", shade(c, -0.12));
      b.add(slab(shape(star(0.066, 0.031)), 0.008, 0.003), "satin", "#ffffff", [0, 0.03, 0.058]);
      // The tag at the hem says it is sold.
      b.add(slab(shape(rrect(0.045, 0.07, 0.006), [rrect(0.008, 0.008, 0.004, 4, 0, 0.026)]), 0.004, 0.001), "satin", "#f4f1ea", [-0.128, -0.02, 0.05], [0, -0.3, 0.16]);
      b.add(tube([[-0.13, 0.13, 0.03], [-0.139, 0.06, 0.05], [-0.133, 0.008, 0.052]], 0.0016), "satin", "#d1a65a");
    });
    b.in([0.2, 0, 0.17], -0.35, () => cap(b, "#f4f1ea", cx.accent), 1.05);
    return { az: 0.25, el: 0.18 };
  },
  arena(b, cx) {
    const oval = (r, k = 0.74) => Array.from({ length: 56 }, (_, i) => [Math.cos((i / 56) * TAU) * r, Math.sin((i / 56) * TAU) * r * k]);
    b.add(slab(shape(oval(0.62)), 0.03, 0.008), "concrete", "#c9ccd6", [0, 0.015, 0], [-Math.PI / 2, 0, 0]);
    b.add(slab(shape(oval(0.36, 0.7)), 0.02, 0.004), "matte", "#3f9a4f", [0, 0.045, 0], [-Math.PI / 2, 0, 0]);
    b.pic(0.6, 0.4, picture(draw(300, 200, (x) => {
      x.strokeStyle = "#fff";
      x.lineWidth = 6;
      x.strokeRect(30, 30, 240, 140);
      x.beginPath();
      x.moveTo(150, 30);
      x.lineTo(150, 170);
      x.stroke();
      x.beginPath();
      x.arc(150, 100, 28, 0, 7);
      x.stroke();
    }), { cut: true }), [0, 0.057, 0], [-Math.PI / 2, 0, 0]);
    for (let i = 0; i < 5; i++) b.add(slab(shape(oval(0.4 + i * 0.04), [oval(0.365 + i * 0.04)]), 0.05 + i * 0.045, 0.004), "satin", i % 2 ? shade(cx.accent, 0.04) : "#eef0f5", [0, 0.03 + (0.05 + i * 0.045) / 2, 0], [-Math.PI / 2, 0, 0]);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TAU;
      b.add(tube([[Math.cos(a) * 0.6, 0.02, Math.sin(a) * 0.444], [Math.cos(a) * 0.63, 0.22, Math.sin(a) * 0.466], [Math.cos(a) * 0.5, 0.35, Math.sin(a) * 0.37], [Math.cos(a) * 0.4, 0.36, Math.sin(a) * 0.296]], 0.011, { seg: 7 }), "satin", "#ffffff");
    }
    const edge = (r, y, t, c, s) => b.add(tube(oval(r).map(([x, z]) => [x, y, z]), t, { closed: true, seg: 7, steps: 90 }), s, c);
    edge(0.4, 0.36, 0.016, "#ffffff", "satin");
    edge(0.632, 0.21, 0.013, neon(cx.accent), "glow");
    for (const s of [-1, 1]) b.add(box(0.02, 0.09, 0.16, 0.004), "glow", s > 0 ? "#ff9a3d" : neon(cx.accent), [s * 0.31, 0.05, 0]);
    return { az: 0.5, el: 0.56 };
  },
  academy(b, cx) {
    b.add(box(1.2, 0.04, 0.72, 0.02), "grass", "#79b84f", [0, -0.04, 0.05]);
    b.add(box(0.95, 0.4, 0.36, 0.01), "brick", "#ffffff", [0, 0, -0.08]);
    b.add(box(1.0, 0.035, 0.42, 0.01), "satin", "#f7f3ea", [0, 0.4, -0.08]);
    b.add(box(0.32, 0.52, 0.42, 0.01), "plaster", "#f7f3ea", [0, 0, -0.05]);
    b.add(slab(shape([[-0.2, 0], [0.2, 0], [0, 0.15]]), 0.46, 0.008), "satin", cx.accent, [0, 0.52, -0.05]);
    b.add(cyl(0.062, 0.02, 0.058, 0.005), "gold", "#e3b04e", [0, 0.41, 0.16], [Math.PI / 2, 0, 0]);
    b.add(slab(shape(star(0.04, 0.018)), 0.012, 0.003), "satin", "#ffffff", [0, 0.41, 0.187]);
    for (const s of [-1, 1]) {
      b.add(box(0.055, 0.17, 0.02, 0.004), "wood", "#7a4a2c", [s * 0.03, 0, 0.162]);
      for (const x of [0.24, 0.36]) for (const y of [0.06, 0.24]) {
        b.add(box(0.085, 0.11, 0.02, 0.004), "satin", "#ffffff", [s * x, y, 0.1]);
        b.add(box(0.068, 0.093, 0.022, 0.003), "lamp", "#ffe2a0", [s * x, y + 0.008, 0.102]);
      }
      b.in([s * 0.5, 0, 0.27], s, () => tree(b, { h: 0.42, seed: 5 + s }));
    }
    b.add(box(0.2, 0.012, 0.24, 0.004), "concrete", "#e3dac8", [0, -0.004, 0.28]);
    b.add(cyl(0.007, 0.3), "chrome", "#dfe3ea", [0.0, 0.64, -0.05]);
    b.add(sheet((u, v) => [0.005 + u * 0.19, 0.83 + v * 0.1, -0.05 + Math.sin(u * 6) * 0.012], 12, 3), "leaf", cx.accent);
    return { az: 0.45, el: 0.26 };
  },
  circuit(b, cx) {
    b.in([0, 0.27, -0.02], [-0.06, 0, 0], () => {
      b.add(slab(shape(rrect(0.74, 0.5, 0.025)), 0.026, 0.007), "satin", "#1a2138");
      b.pic(0.7, 0.46, draw(700, 460, (x, w, h) => {
        x.fillStyle = "#202a4a";
        x.fillRect(0, 0, w, h);
        x.lineWidth = 9;
        x.strokeStyle = "#8fa0cc";
        const f = [[30, 40], [30, 140], [30, 260], [30, 360]];
        for (const s of [1, -1]) {
          const X = (v) => (s > 0 ? v : w - v);
          for (const [i, k] of [[0, 1], [2, 3]]) {
            x.beginPath();
            x.moveTo(X(150), f[i][1] + 28);
            x.lineTo(X(186), f[i][1] + 28);
            x.lineTo(X(186), f[k][1] + 28);
            x.lineTo(X(150), f[k][1] + 28);
            x.moveTo(X(186), (f[i][1] + f[k][1]) / 2 + 28);
            x.lineTo(X(230), (f[i][1] + f[k][1]) / 2 + 28);
            x.lineTo(X(230), h / 2);
            x.stroke();
          }
          f.forEach(([px, py], i) => {
            x.fillStyle = i % 2 ? "#e9edf8" : s > 0 ? cx.accent : "#ff8a3c";
            x.fillRect(s > 0 ? px : w - px - 124, py, 124, 56);
          });
        }
      }), [0, 0, 0.0135]);
    });
    b.in([0, 0, 0.14], 0, () => cup(b, "regionals", cx, true), 1.25);
    return { az: 0.25, el: 0.14 };
  },
  family(b, cx) {
    b.add(cyl(0.46, 0.035, 0.46, 0.012, 56), "wood", WOODS.honey, [0, 0.62, 0]);
    b.add(lathe([[0, 0], [0.24, 0], [0.24, 0.02], [0.05, 0.07], [0.045, 0.3], [0.07, 0.62], [0, 0.62]], 36, 1), "wood", WOODS.walnut);
    b.add(cyl(0.3, 0.003, 0.3, 0.001, 50), "cloth", mix(cx.accent, "#ffffff", 0.65), [0, 0.655, 0]);
    b.in([0, 0.658, 0], 0, () => vase(b, 0.22, "#ffffff"));
    for (const [a, c] of [[0.2, "#ff8fb0"], [1.5, "#ffd34d"], [2.9, "#ff6a5a"], [4.2, "#ffffff"], [5.4, "#ff8fb0"]]) b.add(cushion(0.085, 0.055, 0.085, 0.3, 5), "matte", c, [Math.sin(a) * 0.075, 0.93 + (a % 0.7) * 0.07, Math.cos(a) * 0.075], a);
    for (const a of [0.7, 2.6, 4.5]) {
      b.in([Math.sin(a) * 0.66, 0, Math.cos(a) * 0.62], a, () => {
        b.add(cyl(0.16, 0.045, 0.16, 0.015, 36), "cloth", a > 4 ? "#ffd34d" : a > 2 ? "#e9584a" : cx.accent, [0, 0.4, 0]);
        for (let i = 0; i < 4; i++) b.add(tube([[Math.cos(i * 1.57 + 0.78) * 0.09, 0.4, Math.sin(i * 1.57 + 0.78) * 0.09], [Math.cos(i * 1.57 + 0.78) * 0.15, 0.005, Math.sin(i * 1.57 + 0.78) * 0.15]], 0.014, { seg: 8 }), "wood", WOODS.oak);
      });
      b.add(cyl(0.085, 0.01, 0.09, 0.004), "gloss", "#ffffff", [Math.sin(a) * 0.32, 0.657, Math.cos(a) * 0.32]);
    }
    return { az: 0.3, el: 0.36 };
  },
  beach(b, cx) {
    b.add(cyl(1.0, 0.12, 0.93, 0.05, 60), "pile", "#efd49a", [0, -0.12, 0]);
    b.in([-0.22, 0, -0.12], 0.0, () => {
      b.add(cyl(0.022, 1.3), "wood", WOODS.honey);
      for (let i = 0; i < 10; i++) {
        const [p, q] = [(i / 10) * TAU, ((i + 1) / 10) * TAU];
        b.add(sheet((u, v) => [Math.cos(p + (q - p) * u) * v * 0.72, 1.42 - v * v * 0.3 - Math.sin(u * Math.PI) * 0.03 * v, Math.sin(p + (q - p) * u) * v * 0.72], 6, 6), "leaf", i % 2 ? "#ffffff" : cx.accent);
      }
      b.add(ball(0.035, 12), "wood", WOODS.honey, [0, 1.43, 0]);
    });
    b.in([0.28, 0, 0.1], 0.35, () => {
      for (const s of [-1, 1]) b.add(box(0.04, 0.04, 1.05, 0.01), "wood", WOODS.honey, [s * 0.2, 0.16, 0]);
      for (const s of [-1, 1]) for (const z of [-0.36, 0.42]) b.add(box(0.04, 0.17, 0.04, 0.008), "wood", WOODS.honey, [s * 0.2, 0, z]);
      b.add(cushion(0.4, 0.07, 0.68, 0.1), "cloth", "#ffffff", [0, 0.19, 0.17]);
      b.in([0, 0.21, -0.15], [0.75, 0, 0], () => b.add(cushion(0.4, 0.07, 0.44, 0.1), "cloth", "#ffffff", [0, 0, -0.2]));
      b.add(cushion(0.41, 0.02, 0.2, 0.1), "pile", "#ff8a4a", [0, 0.265, 0.33]);
    });
    b.add(ball(0.12, 24), "satin", "#ff6a5a", [-0.48, 0.12, 0.45]);
    b.add(ring(0.12, 0.012, 34, 6), "satin", "#ffffff", [-0.48, 0.12, 0.45], [0.5, 0, 0.4]);
    return { az: 0.3, el: 0.3 };
  },
  voltway: (b) => (battery(b), { az: 0.42, el: 0.2 }),
  driftcola(b) {
    const one = (s) => {
      b.add(lathe([[0, 0], [0.05, 0], [0.066, 0.016], [0.066, 0.2], [0.054, 0.222], [0.054, 0.228], [0.048, 0.222], [0, 0.22]], 44, 0.8), "chrome", "#e3e7ee");
      const c = draw(512, 220, (x) => {
        x.fillStyle = "#e02b30";
        x.fillRect(0, 0, 512, 220);
        x.strokeStyle = "#fff";
        x.lineWidth = 20;
        x.beginPath();
        for (let i = 0; i <= 512; i += 8) x[i ? "lineTo" : "moveTo"](i, 176 + Math.sin((i / 512) * TAU * 2) * 14);
        x.stroke();
        for (const k of [128, 384]) text(x, "DRIFT", k, 90, 54, "#fff", { max: 150 });
      });
      b.add(sheet((u, v) => [Math.sin(u * TAU) * 0.0665, 0.018 + v * 0.18, Math.cos(u * TAU) * 0.0665], 48, 1), picture(c, { gloss: true }), "#fff", undefined, s, 1, { keep: true });
      b.add(ring(0.014, 0.003, 20, 6), "metal", "#aab0bd", [0, 0.223, 0.014], undefined, [1, 1, 1.3]);
    };
    b.in([0, 0, 0.06], 0, () => one(-Math.PI / 2 + 0.5));
    b.in([-0.13, 0, -0.06], 0, () => one(-Math.PI / 2 + 0.75));
    b.in([0.14, 0, -0.05], 0, () => one(-Math.PI / 2 + 0.2));
    return { az: 0.2, el: 0.24 };
  },
  keystroke(b, cx) {
    keyboard(b, cx, 4);
    b.in([0.24, 0, 0.03], -0.12, () => mouse(b, cx, 4), 1.2);
    return { az: 0.42, el: 0.62 };
  },
  halcyon(b) {
    b.add(cyl(0.085, 0.016, 0.078, 0.006), "satin", "#22252e");
    b.add(cyl(0.009, 0.25), "metal", "#8a92a3", [0, 0.01, 0]);
    b.in([0, 0.1, 0], 0, () => headset(b, "#22b8a6", "#22b8a6"), 1.1);
    return { az: 0.5, el: 0.14 };
  },
  loopwear: (b) => (cap(b, "#f8f6f1", "#ff7a2e"), b.add(ring(0.032, 0.009, 34, 9), "satin", "#ff7a2e", [0, 0.062, 0.108], [Math.PI / 2 - 0.45, 0, 0]), { az: 0.45, el: 0.3 }),
  orbitel(b) {
    b.add(cyl(0.16, 0.05, 0.13, 0.015), "satin", "#2a3352");
    b.add(cyl(0.03, 0.2), "metal", "#cfd4de", [0, 0.04, 0]);
    b.in([0, 0.3, 0], [0.95, 0.35, 0], () => {
      b.add(lathe([[0, 0], [0.09, 0.014], [0.17, 0.05], [0.235, 0.11], [0.245, 0.11], [0.18, 0.038], [0.09, -0.004], [0, -0.018]], 56, 1), "satin", "#f4f6fa");
      b.add(ring(0.24, 0.008, 60, 8), "satin", "#8b6cf0", [0, 0.11, 0]);
      for (let i = 0; i < 3; i++) b.add(tube([[Math.cos(i * 2.094) * 0.17, 0.05, Math.sin(i * 2.094) * 0.17], [0, 0.24, 0]], 0.005, { seg: 6 }), "metal", "#aab0bd");
      b.add(ball(0.026, 18), "gloss", "#8b6cf0", [0, 0.24, 0]);
    });
    for (let i = 0; i < 3; i++) b.add(tube(Array.from({ length: 9 }, (_, k) => {
      const a = -0.75 + (k / 8) * 1.5;
      const r = 0.07 + i * 0.06;
      return [0.19 + Math.cos(a + 0.7) * r, 0.5 + Math.sin(a + 0.7) * r, 0.16];
    }), 0.009, { seg: 8 }), "glow", "#a58bff");
    return { az: 0.15, el: 0.14 };
  },
  peakfuel(b) {
    b.in([-0.05, 0, 0], 0, () => {
      bottle(b, "#35c46a", "#12331f");
      b.add(slab(shape([[-0.034, -0.022], [0, 0.034], [0.034, -0.022], [0.016, -0.022], [0, 0.004], [-0.016, -0.022]]), 0.006, 0.002), "satin", "#ffffff", [0, 0.066, 0.056]);
    });
    b.in([0.09, 0.02, 0.06], [0, 0.35, 0.0], () => {
      b.add(cushion(0.2, 0.042, 0.075, 0.2), "gloss", "#12331f", [0, -0.02, 0]);
      b.add(cushion(0.1, 0.045, 0.078, 0.2), "gloss", "#ffd34d", [0, -0.0215, 0]);
      for (const s of [-1, 1]) b.add(box(0.012, 0.03, 0.072, 0.002, 1), "metal", "#cfd4de", [s * 0.1, -0.014, 0]);
    });
    return { az: 0.3, el: 0.24 };
  },
  northseat(b, cx) {
    chair(b, 2, { ...cx, accent: "#e9584a", neon: "#e9584a" });
    return { az: 0.55, el: 0.22 };
  },
};
export const BRANDS = Object.fromEntries(Object.entries(THINGS).map(([k, fn]) => [k, (b, _, cx) => fn(b, cx)]));
