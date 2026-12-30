/**
 * The three divisions of every rank, as SVG, made from the emblems in the game:
 *   public/ranks/menu/<rankId>.png  ->  data-sources/ranks/<rankId>-<1|2|3>.svg
 * Supersonic Legend has no divisions and keeps its own art.
 *
 *   node scripts/build-rank-svgs.mjs            writes the SVGs
 *   node scripts/build-rank-svgs.mjs --preview  also writes preview.png
 *
 * The outlines below were measured on the originals. The paint is not chosen
 * here: each part (frame, facet, table, wing) takes its colours from the pixels
 * of the same part of the original, as a grid of patches blurred together and
 * cut by the vector outline. Only what a division has to change is drawn anew.
 *
 * Bronze to Diamond: one, two or three crystals in two facets, standing on
 * the frame, over the stone (leaning with its side in Diamond). The frame goes from
 * plain and thin to the one in the game.
 * Champion follows Rocket League's shapes (side blocks, then a star, then
 * wings), always with a gap round the diamond. Grand Champion: II is the emblem
 * in the game, I has only the wings, III has them broader, with the foot parted.
 *
 * Units: a 320 x 320 canvas, two units to a pixel of the original.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = join(ROOT, "public", "ranks", "menu");
const OUT = join(ROOT, "data-sources", "ranks");

/* ------------------------------------------------------------ geometry */

const n1 = (v) => String(Math.round(v * 10) / 10);
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const poly = (pts) => `M${pts.map((p) => `${n1(p[0])} ${n1(p[1])}`).join("L")}Z`;
const mirror = (pts, axis = 160) => pts.map(([x, y]) => [2 * axis - x, y]).reverse();
const curve = (a, c, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => lerp(lerp(a, c, i / n), lerp(c, b, i / n), i / n));
const arc = (r, from, to, n = 40, c = [160, 160]) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r];
  });
const ring = (r) => arc(r, 0, 360, 120).slice(0, -1);
/** The outer ring brought closer to the hole: a thinner frame. */
const thinner = (outer, hole, t) => outer.map((p, i) => lerp(p, hole[i], t));
/** A step cut into an edge (depth > 0) or raised from it (depth < 0), as in the frames of the originals. */
const step = (a, b, from, to, depth) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  const at = (t, d) => [lerp(a, b, t)[0] + n[0] * d, lerp(a, b, t)[1] + n[1] * d];
  const slant = Math.abs(depth) / l / 2;
  return [at(from, 0), at(from + slant, depth), at(to - slant, depth), at(to, 0)];
};
/** The same crystal leaning along the side of the stone, as thick as an upright one. x: where its axis crosses the middle. */
const leaning = (k) => ([x, y, half]) => crystal([x + (160 - y) * k, y, half * Math.hypot(1, k), x - 140 * k]);
/** A clockwise outline moved out by d. */
const outset = (pts, d) =>
  pts.map((p, i) => {
    const unit = (a, b) => [(b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1])];
    const [u, v] = [unit(pts[(i + pts.length - 1) % pts.length], p), unit(p, pts[(i + 1) % pts.length])];
    const k = d / (1 + u[0] * v[0] + u[1] * v[1]);
    return [p[0] + (u[1] + v[1]) * k, p[1] - (u[0] + v[0]) * k];
  });
/** A crystal standing on the frame: two facets from its tip down to its base, half its half-width. */
const crystal = ([x, y, half, baseX = x, baseY = 300]) => {
  const at = (dx, t) => [x + (baseX - x) * t + dx, y + (baseY - y) * t];
  const shoulder = Math.min(0.3, (half * 1.5) / (baseY - y));
  const base = [baseX, baseY];
  return {
    left: [[x, y], base, at(-half * 1.25, 1), at(-half, shoulder)],
    right: [[x, y], at(half, shoulder), at(half * 1.25, 1), base],
  };
};
const inside = ([x, y], pts) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [a, b] = [pts[i], pts[j]];
    if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
};
const distance = (p, pts) => {
  let best = Infinity;
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t));
  });
  return best;
};

/* ------------------------------------------------------------ paint from the original */

class Emblem {
  constructor(id, pixels, look) {
    Object.assign(this, { id, pixels, look, defs: [], body: [], halo: [], n: 0 });
  }
  key() {
    return `${this.id}-${this.n++}`;
  }
  /**
   * Fills `shape` with the colours the original has inside `from`.
   * edge: how far from the outline of `from` a pixel has to be, so that the
   * light lines on the outlines do not bleed into the part.
   */
  paint(shape, { hole = null, from = shape, fromHole = hole, cell = 8, edge = 3.2 } = {}) {
    const xs = shape.map((p) => p[0]);
    const ys = shape.map((p) => p[1]);
    const [x0, y0] = [Math.floor(Math.min(...xs) / cell) - 1, Math.floor(Math.min(...ys) / cell) - 1];
    const [w, h] = [Math.ceil(Math.max(...xs) / cell) + 1 - x0, Math.ceil(Math.max(...ys) / cell) + 1 - y0];
    let grid = [];
    for (let need = edge; ; need *= 0.6) {
      const sum = Array.from({ length: w * h }, () => [0, 0, 0, 0]);
      for (let py = 0; py < 160; py++) {
        for (let px = 0; px < 160; px++) {
          const p = [px * 2 + 1, py * 2 + 1];
          const [gx, gy] = [Math.floor(p[0] / cell) - x0, Math.floor(p[1] / cell) - y0];
          if (gx < 0 || gy < 0 || gx >= w || gy >= h || !inside(p, from) || distance(p, from) < need) continue;
          if (fromHole && (inside(p, fromHole) || distance(p, fromHole) < need)) continue;
          const o = (py * 160 + px) * 4;
          const s = sum[gy * w + gx];
          for (let k = 0; k < 3; k++) s[k] += this.pixels[o + k];
          s[3]++;
        }
      }
      grid = sum.map((s) => (s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : null));
      if (grid.some(Boolean) || need < 0.3) break;
    }
    // Patches the original has no pixel for take the mean of their neighbours, ring by ring.
    while (grid.some((g) => !g)) {
      grid = grid.map((g, i) => {
        if (g) return g;
        const near = [];
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const [x, y] = [(i % w) + dx, Math.floor(i / w) + dy];
          if (x >= 0 && y >= 0 && x < w && y < h && grid[y * w + x]) near.push(grid[y * w + x]);
        }
        return near.length ? [0, 1, 2].map((k) => near.reduce((s, c) => s + c[k], 0) / near.length) : null;
      });
    }
    const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
    const reach = grid.map((_, i) => {
      const p = [(x0 + (i % w) + 0.5) * cell, (y0 + Math.floor(i / w) + 0.5) * cell];
      return (inside(p, shape) && !(hole && inside(p, hole))) || distance(p, shape) < cell * 2.6 || (hole && distance(p, hole) < cell * 2.6);
    });
    let rects = "";
    for (let i = 0; i < grid.length; i++) {
      if (!reach[i]) continue;
      let run = 1;
      while ((i + run) % w && reach[i + run] && hex(grid[i + run]) === hex(grid[i])) run++;
      rects += `<path fill="${hex(grid[i])}" d="M${(x0 + (i % w)) * cell} ${(y0 + Math.floor(i / w)) * cell}h${run * cell + 1.5}v${cell + 1.5}h${-(run * cell + 1.5)}z"/>`;
      i += run - 1;
    }
    const clip = this.key();
    this.defs.push(`<clipPath id="${clip}"><path clip-rule="evenodd" d="${poly(shape)}${hole ? poly(hole) : ""}"/></clipPath>`);
    this.blurs ??= new Set();
    this.blurs.add(cell);
    this.body.push(`<g clip-path="url(#${clip})"><g filter="url(#${this.id}-b${cell})">${rects}</g></g>`);
  }
  /** A line of light. stops: opacity along it, from its first to its last point. */
  line(pts, { color = "#fff", width = 2, stops = null, close = false } = {}) {
    let stroke = color;
    if (stops) {
      stroke = `url(#${this.key()})`;
      const [a, b] = [pts[0], pts[pts.length - 1]];
      this.defs.push(
        `<linearGradient id="${stroke.slice(5, -1)}" gradientUnits="userSpaceOnUse" x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0] + (a[0] === b[0] ? 0.01 : 0))}" y2="${n1(b[1])}">${stops.map((o, i) => `<stop offset="${n1(i / (stops.length - 1))}" stop-color="${color}" stop-opacity="${o}"/>`).join("")}</linearGradient>`,
      );
    }
    this.body.push(`<path d="${close ? poly(pts) : poly(pts).slice(0, -1)}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`);
  }
  /** The outline of a part: its light fades from top to bottom, or the other way. */
  outline(pts, { color, width, top = 1, bottom = 1 }) {
    const id = this.key();
    const ys = pts.map((p) => p[1]);
    this.defs.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${n1(Math.min(...ys))}" x2="0" y2="${n1(Math.max(...ys))}"><stop offset="0" stop-color="${color}" stop-opacity="${top}"/><stop offset="1" stop-color="${color}" stop-opacity="${bottom}"/></linearGradient>`);
    this.body.push(`<path d="${poly(pts)}" stroke="url(#${id})" stroke-width="${width}" stroke-linejoin="round"/>`);
  }
  /** The stone goes dark behind the strokes of the division. */
  dim(hole) {
    this.body.push(`<path d="${poly(hole)}" fill="${this.look.dark}" fill-opacity="${this.look.dim ?? 0.4}"/>`);
  }
  /** The strokes of the division: crystals of the rank's metal growing out of the frame. */
  strokes(crystals, hole) {
    const metal = this.key();
    const [light, main, deep] = this.look.metal;
    const [y0, y1] = [n1(Math.min(...hole.map((p) => p[1]))), n1(Math.max(...hole.map((p) => p[1])))];
    const fill = (id, a, b) => `<linearGradient id="${metal}${id}" gradientUnits="userSpaceOnUse" x1="160" y1="${y0}" x2="160" y2="${y1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    this.defs.push(fill("l", light, main), fill("r", main, deep), `<clipPath id="${metal}c"><path d="${poly(outset(hole, 2))}"/></clipPath><clipPath id="${metal}h"><path d="${poly(hole)}"/></clipPath>`);
    const draw = (side) => crystals.map((c) => `<path d="${poly(c[side])}"/>`).join("");
    this.body.push(
      `<g clip-path="url(#${metal}h)"><g transform="translate(0 5)" fill="${this.look.dark}" fill-opacity=".85" filter="url(#${this.id}-g0)">${draw("left")}${draw("right")}</g></g>`,
      `<g clip-path="url(#${metal}c)"><g fill="url(#${metal}l)">${draw("left")}</g><g fill="url(#${metal}r)">${draw("right")}</g></g>`,
    );
  }
  frame(outer, hole, from = outer, fromHole = hole) {
    this.halo.push(poly(outer));
    this.paint(outer, { hole, from, fromHole });
    this.outline(outer, this.look.rim);
    this.outline(hole, this.look.lip);
  }
  piece(shape, from = shape) {
    this.halo.push(poly(shape));
    this.paint(shape, { from });
    this.outline(shape, this.look.rim);
  }
  svg({ scale, title, center = [160, 160], to = [160, 160] }) {
    const box = 'filterUnits="userSpaceOnUse" x="-60" y="-60" width="440" height="440"';
    const blur = (id, d) => `<filter id="${this.id}-${id}" ${box} color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${d}"/></filter>`;
    const { glow } = this.look;
    const halo = this.halo.map((d) => `<path d="${d}"/>`).join("");
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" fill="none" role="img" aria-label="${title}"><title>${title}</title>` +
      `<defs>${blur("g0", 3)}${blur("g1", 6)}${blur("g2", 11)}${[...this.blurs].map((c) => blur(`b${c}`, c * 0.55)).join("")}${this.defs.join("")}</defs>` +
      `<g transform="translate(${n1(to[0])} ${n1(to[1])}) scale(${scale}) translate(${-center[0]} ${-center[1]})">` +
      `<g fill="${glow[0]}" stroke="${glow[0]}" stroke-width="${glow[3] ?? 0}" stroke-linejoin="round"><g filter="url(#${this.id}-g2)" opacity="${glow[1]}">${halo}</g><g filter="url(#${this.id}-g1)" opacity="${glow[2]}">${halo}</g></g>` +
      `${this.body.join("")}</g></svg>\n`
    );
  }
}

/* ------------------------------------------------------------ the ranks */

const plain = { color: "#ffffff", width: 2 };

function bronze(e, div) {
  const hole = ring(91.5);
  const table = ring(52);
  e.paint(hole, { hole: table });
  e.paint(table);
  e.outline(table, { color: "#fff6dc", width: 2.2, top: 1, bottom: 0 });
  const game = [...arc(118, -128.5, -51.5, 30), [231, 78], [265, 139.5], [276.5, 140], ...arc(118, -9.5, 68.5, 34), [196, 261.5], [124, 261.5], ...arc(118, 111.5, 189.5, 34), [55, 139.5], [89, 78]];
  const outer = { 1: ring(107), 2: [...arc(117, -121, -59, 30), ...arc(109, -56, 236, 100)], 3: game }[div];
  const crystals = { 1: [[160, 90, 15]], 2: [[135, 98, 12.5], [185, 98, 12.5]], 3: [[113, 122, 10.5], [160, 88, 12], [207, 122, 10.5]] }[div].map(crystal);
  e.dim(hole);
  e.frame(outer, hole, game);
  e.strokes(crystals, hole);
}

function silver(e, div) {
  const hole = [[109, 73], [211, 73], [262, 160], [211, 248], [109, 248], [59, 160]];
  const table = [[131, 113], [187, 113], [214, 161], [188, 208], [133, 208], [105, 161]];
  hole.forEach((p, i) => e.paint([p, hole[(i + 1) % 6], table[(i + 1) % 6], table[i]], { cell: 6, edge: 2.6 }));
  e.paint(table);
  e.line([table[0], [113, 79]], { stops: [1, 0.8, 0] });
  e.line([table[1], [207, 80]], { stops: [1, 0.8, 0] });
  e.line([table[2], [240, 161]], { stops: [1, 0.6, 0] });
  e.line([table[3], [201, 228]], { stops: [0.8, 0.3, 0] });
  e.line([table[5], [66, 161]], { stops: [1, 0.9, 0] });
  e.line([table[5], table[0], table[1]], { width: 3 });
  e.line([table[1], table[2]], { width: 2.4 });
  e.line([table[2], table[3], table[4]], { color: "#ededed", width: 1.6 });
  const game = [[95, 48], [225, 48], [246, 84], [240, 91], [268, 141], [279, 141], [290, 160], [225, 273], [95, 273], [74, 236], [81, 229], [51, 179], [41, 179], [30, 160]];
  const bare = [[95, 48], [225, 48], [290, 160], [225, 273], [95, 273], [30, 160]];
  const mid = thinner(bare, hole, 0.14);
  const outer = {
    1: thinner(bare, hole, 0.36),
    2: [mid[0], mid[1], ...step(mid[1], mid[2], 0.4, 0.78, 5), mid[2], mid[3], mid[4], ...step(mid[4], mid[5], 0.4, 0.78, 5), mid[5]],
    3: game,
  }[div];
  const crystals = { 1: [[160, 90, 15]], 2: [[135, 98, 12.5], [185, 98, 12.5]], 3: [[113, 122, 10.5], [160, 88, 12], [207, 122, 10.5]] }[div].map(crystal);
  e.dim(hole);
  e.frame(outer, hole, game);
  e.strokes(crystals, hole);
}

function gold(e, div) {
  const hole = [[147, 68], [174, 68], [258, 210], [225, 251], [96, 251], [62, 210]];
  const [top, left, right, spine] = [[160, 125], [111, 207], [206, 207], [160, 89]];
  e.paint([hole[5], left, right, hole[2], hole[3], hole[4]], { edge: 2.6 });
  e.paint([hole[0], spine, top, left, hole[5]], { edge: 2.6 });
  e.paint([hole[1], hole[2], right, top, spine], { cell: 5, edge: 2.2 });
  e.paint([hole[0], hole[1], spine], { cell: 6, edge: 2 });
  e.paint([top, right, left]);
  e.line([spine, [149, 72]], { color: "#e08a1c", width: 1.6, stops: [0.9, 0.2] });
  e.line([spine, [173, 72]], { color: "#e08a1c", width: 1.6, stops: [0.9, 0.2] });
  e.line([spine, top], { color: "#ffe833", width: 2.2 });
  e.line([left, [72, 210]], { color: "#ffd21c", width: 2.4, stops: [1, 0.7, 0] });
  e.line([right, [235, 210]], { color: "#ffb000", width: 2.4, stops: [1, 0.6, 0] });
  e.line([right, [220, 236]], { color: "#b87414", width: 1.4, stops: [0.8, 0] });
  e.line([top, left], { color: "#fff02e", width: 2.8 });
  e.line([top, right], { color: "#fff02e", width: 1.8 });
  const game = [[131, 42], [189, 42], [212, 84], [207, 91], [250, 166], [259, 166], [286, 213], [236, 275], [213, 275], [205, 265], [116, 265], [109, 275], [86, 275], [34, 213], [61, 166], [71, 166], [113, 90], [108, 82]];
  const bare = [[131, 42], [189, 42], [286, 213], [236, 275], [86, 275], [34, 213]];
  const mid = thinner(bare, hole, 0.14);
  const outer = {
    1: thinner(bare, hole, 0.36),
    2: [mid[0], mid[1], ...step(mid[1], mid[2], 0.28, 0.7, 5.5), mid[2], mid[3], mid[4], mid[5], ...step(mid[5], mid[0], 0.3, 0.72, 5.5)],
    3: game,
  }[div];
  const crystals = { 1: [[160, 110, 15]], 2: [[135, 136, 12.5], [185, 136, 12.5]], 3: [[113, 164, 10.5], [160, 104, 12], [207, 164, 10.5]] }[div].map(crystal);
  e.dim(hole);
  e.frame(outer, hole, game);
  e.strokes(crystals, hole);
}

function platinum(e, div) {
  const hole = [[161, 53], [187, 130], [268, 130], [204, 180], [228, 256], [161, 211], [96, 257], [118, 180], [53, 130], [135, 130]];
  const peak = [160, 142];
  const [l, r] = [[139, 158], [182, 158]];
  const sweepL = curve(peak, [153, 162], l, 10);
  const sweepR = curve(peak, [167, 162], r, 10);
  e.paint([hole[8], ...[...sweepL].reverse(), ...sweepR.slice(1), hole[2], hole[3], hole[4], hole[5], hole[6], hole[7]], { cell: 4, edge: 2 });
  e.paint([hole[9], ...[...sweepL].reverse(), hole[0]], { cell: 5, edge: 2 });
  e.paint([hole[0], ...sweepR, hole[1]], { cell: 5, edge: 2 });
  e.paint([hole[8], hole[9], l], { cell: 5, edge: 2 });
  e.paint([hole[1], hole[2], r], { cell: 5, edge: 2 });
  e.line([peak, [160, 88]], { width: 1.8, stops: [0.9, 0.7, 0] });
  e.line([l, [80, 142]], { color: "#e6faff", width: 2.4, stops: [1, 0.55, 0] });
  e.line([r, [240, 142]], { color: "#e6faff", width: 2.4, stops: [1, 0.55, 0] });
  e.line(sweepL, { width: 2.8 });
  e.line(sweepR, { width: 2.8 });
  const game = [[147, 41], [177, 41], [192, 94], [213, 94], [219, 113], [275, 113], [284, 140], [239, 174], [245, 193], [230, 203], [247, 257], [223, 275], [175, 242], [162, 253], [147, 242], [100, 275], [77, 258], [94, 203], [79, 193], [84, 174], [39, 140], [48, 113], [104, 113], [110, 94], [131, 94]];
  const bare = [[147, 41], [177, 41], [197.5, 113], [275, 113], [284, 140], [224, 185], [247, 257], [223, 275], [161.5, 233], [100, 275], [77, 258], [99, 185], [39, 140], [48, 113], [126, 113]];
  const under = [hole[0], hole[0], hole[1], hole[2], hole[2], hole[3], hole[4], hole[4], hole[5], hole[6], hole[6], hole[7], hole[8], hole[8], hole[9]];
  const mid = thinner(bare, under, 0.1);
  const outer = {
    1: thinner(bare, under, 0.28),
    2: [mid[0], mid[1], [189, 99], [205, 99], [210, mid[3][1]], ...mid.slice(3, 14), [113, mid[13][1]], [118, 99], [134, 99]],
    3: game,
  }[div];
  const crystals = { 1: [[160.5, 94, 13, 160.5, 226]], 2: [[140, 130, 10, 104, 262], [181, 130, 10, 217, 262]], 3: [[128, 145, 8.5, 100, 266], [160.5, 82, 10, 160.5, 226], [193, 145, 8.5, 221, 266]] }[div].map(crystal);
  e.dim(hole);
  e.frame(outer, hole, game);
  e.strokes(crystals, hole);
}

function diamond(e, div) {
  const hole = [[100, 80], [220, 80], [253, 125], [160, 252], [67, 125]];
  const table = [[117, 115], [203, 115], [210, 126], [160, 196], [109, 126]];
  e.paint([hole[4], table[4], table[3], table[2], hole[2], hole[3]]);
  e.paint([hole[0], hole[1], table[1], table[0]], { cell: 6, edge: 2.6 });
  e.paint([hole[1], hole[2], table[2], table[1]], { cell: 6, edge: 2.6 });
  e.paint([hole[4], hole[0], table[0], table[4]], { cell: 6, edge: 2.6 });
  e.paint(table);
  e.line([table[0], [105, 88]], { color: "#7fe9ff", stops: [1, 0.9, 0] });
  e.line([table[1], [215, 89]], { color: "#7fe9ff", stops: [1, 0.9, 0] });
  e.line([table[4], [80, 126]], { color: "#7fe9ff", stops: [1, 0.9, 0] });
  e.line([table[2], [246, 126]], { color: "#7fe9ff", stops: [1, 0.9, 0] });
  e.line([table[4], table[0], table[1], table[2]], { color: "#f0fdff", width: 2.4 });
  const game = [[81, 63], [112, 63], [119, 55], [200, 55], [207, 63], [239, 63], [278, 118], [250, 157], [255, 164], [210, 225], [199, 225], [160, 277], [121, 225], [110, 225], [66, 164], [70, 156], [41, 117]];
  const bare = [[82, 60], [238, 60], [279, 118], [160, 279], [41, 118]];
  const mid = thinner(bare, hole, 0.16);
  const outer = {
    1: thinner(bare, hole, 0.34),
    2: [mid[0], mid[1], mid[2], ...step(mid[2], mid[3], 0.28, 0.62, -5.5), mid[3], ...step(mid[3], mid[4], 0.38, 0.72, -5.5), mid[4]],
    3: game,
  }[div];
  const crystals = { 1: [[157, 98, 15.5]], 2: [[131, 98, 12.5], [187, 110, 12.5]], 3: [[107, 98, 11.5], [157, 96, 11.5], [207, 126, 11.5]] }[div].map(leaning(0.73));
  e.dim(hole);
  e.frame(outer, hole, game);
  e.strokes(crystals, hole);
}

function champion(e, div) {
  const hole = [[160, 86], [211, 160], [160, 234], [110, 160]];
  const table = [[160, 137], [177, 160], [160, 192], [144, 160]];
  const left = [[98, 86], [111, 92], [67, 160], [111, 228], [98, 234], [45, 160]];
  const right = [[209, 92], [223, 86], [275, 160], [224, 234], [209, 228], [253, 160]];
  const flip = (pts) => pts.map(([x, y]) => [x, 320 - y]).reverse();
  // What stands round the diamond never touches it: the gap of the emblem in the game.
  const side = {
    1: [[108, 106], [72, 160], [108, 214], [81, 214], [45, 160], [81, 106]],
    2: [[84, 114], [93, 128], [71, 160], ...flip([[84, 114], [93, 128]]), [58, 206], [27, 160], [58, 114]],
    3: [...curve([14, 60], [54, 97], [114, 97]), [72, 160], [117, 228], [104, 243], [91, 207], [61, 190], [53, 146], [19, 114]],
  }[div];
  e.piece(side, left);
  e.piece(mirror(side), right);
  const game = [[160, 51], [233, 160], [160, 269], [88, 160]];
  // II: the diamond gains four points and becomes a star.
  const point = [[185, 88.5], [241, 82], [210, 125.5]];
  const down = ([x, y]) => [x, 320 - y];
  const star = [[160, 51], ...point, [233, 160], ...point.map(down).reverse(), [160, 269], ...mirror(point.map(down).reverse()), [87, 160], ...mirror(point)];
  const outer = div === 2 ? star : game;
  e.paint([hole[3], table[3], table[2], table[1], hole[1], hole[2]], { cell: 6, edge: 2.6 });
  e.paint([hole[0], table[0], table[3], hole[3]], { cell: 6, edge: 2.6 });
  e.paint([hole[0], hole[1], table[1], table[0]], { cell: 5, edge: 2.2 });
  e.paint(table, { cell: 6 });
  e.line([table[0], [160, 92]], { stops: [1, 0.7, 0] });
  e.line([table[3], [118, 160]], { stops: [1, 0.8, 0] });
  e.line([table[1], [196, 160]], { color: "#d9b0ff", stops: [1, 0.7, 0] });
  e.line([table[3], table[0], table[1]], { width: 2.6 });
  e.frame(outer, hole, game);
}

function grandChampion(e, div) {
  const hole = [[160, 98], [202, 163], [160, 227], [118, 163]];
  const wingL = [...curve([42, 84], [72, 112], [108, 115]), [76, 161], [99, 198], [76, 187], [67, 147], [41, 125]];
  const wingR = [[245, 162], ...curve([212, 114], [248, 111], [278, 84]), [279, 125], [253, 147], [245, 187], [222, 198]];
  if (div < 3) {
    e.piece(wingL);
    e.piece(wingR);
  } else {
    // The wing of II, broader, its foot parted from it.
    const feathers = [
      [...curve([24, 68], [62, 107], [109, 112]), [81, 154], [59, 146], [53, 134], [24, 112]],
      [[61, 159], [77, 166], [99, 201], [73, 190]],
    ];
    for (const f of feathers) {
      e.piece(f, wingL);
      e.piece(mirror(f), wingR);
    }
  }
  if (div > 1) {
    e.piece([[119, 57], [127, 86], [115, 104], [96, 99]]);
    e.piece([[201, 57], [223, 100], [205, 104], [192, 86]]);
    e.piece([[92, 208], [111, 215], [121, 229], [82, 238], [79, 229]]);
    e.piece([[228, 208], [240, 229], [238, 238], [199, 229], [209, 215]]);
  }
  const table = [[162, 128], [186, 163], [160, 200], [135, 163]];
  e.paint(hole, { hole: table, cell: 5, edge: 2.4 });
  e.paint(table, { cell: 5, edge: 1 });
  const outer = [[160, 66], [224, 162], [160, 259], [96, 162]];
  e.frame(outer, hole, outer);
}

/* ------------------------------------------------------------ output */

/** rim: the line round a part. lip: the line round the stone. glow: colour, strength far and near, and how far it spreads. */
const RANKS = {
  bronze: { name: "Bronze", draw: bronze, scale: [0.8, 0.9, 1], look: { metal: ["#fff1dc", "#ffc489", "#cf7a2a"], dark: "#220a00", dim: 0.6, rim: { color: "#ffe9bd", width: 1.8, top: 0.15, bottom: 1 }, lip: { color: "#ffeccb", width: 2 }, glow: ["#d5841f", 0.5, 0.3] } },
  silver: { name: "Silver", draw: silver, scale: [0.8, 0.9, 1], look: { metal: ["#ffffff", "#dfe1e8", "#8b8d98"], dark: "#07070a", rim: { ...plain, top: 0.9, bottom: 0.9 }, lip: { ...plain, width: 2.8 }, glow: ["#9a9aa6", 0.45, 0.35] } },
  gold: { name: "Gold", draw: gold, scale: [0.8, 0.9, 1], look: { metal: ["#fffbd6", "#ffe04a", "#d8930a"], dark: "#2a1200", rim: { color: "#ffe94a", width: 2, top: 0.2, bottom: 1 }, lip: { color: "#ffee4a", width: 2.4, top: 0, bottom: 1 }, glow: ["#e09a10", 0.5, 0.35] } },
  platinum: { name: "Platinum", draw: platinum, scale: [0.8, 0.9, 1], look: { metal: ["#ffffff", "#c4f2ff", "#4db3da"], dark: "#032a40", rim: { color: "#e9f8ff", width: 1.8 }, lip: { ...plain, width: 2.4 }, glow: ["#5f9fc0", 0.5, 0.35] } },
  diamond: { name: "Diamond", draw: diamond, scale: [0.8, 0.9, 1], look: { metal: ["#ffffff", "#a4e8ff", "#2f97ff"], dark: "#020b52", rim: { color: "#d6f2ff", width: 1.8 }, lip: { ...plain, width: 2.4 }, glow: ["#0a50f0", 0.75, 0.55] } },
  champion: { name: "Champion", draw: champion, scale: [0.82, 0.9, 0.95], look: { rim: { color: "#fff8ee", width: 1.8 }, lip: { ...plain, width: 2.4 }, glow: ["#6638b4", 0.45, 0.6, 14] } },
  "grand-champion": { name: "Grand Champion", draw: grandChampion, scale: [0.86, 0.94, 0.97], look: { rim: { ...plain, width: 2 }, lip: { color: "#3c0a08", width: 2 }, glow: ["#e25654", 0.45, 0.65, 14] } },
};

const files = {};
await Promise.all(
  Object.entries(RANKS).map(async ([rank, { name, draw, scale, look }]) => {
    const pixels = await sharp(join(SOURCE, `${rank}.png`)).ensureAlpha().raw().toBuffer();
    for (const div of [1, 2, 3]) {
      const e = new Emblem(`rk-${rank}-${div}`, pixels, look);
      draw(e, div);
      files[`${rank}-${div}`] = e.svg({ scale: scale[div - 1], title: `${name} ${"I".repeat(div)}` });
    }
  }),
);
mkdirSync(OUT, { recursive: true });
await Promise.all(
  Object.entries(files).map(async ([name, svg]) => {
    writeFileSync(join(OUT, `${name}.svg`), svg);
    // The game's copy: the SVGs carry blur filters, so it is never the vector that is served.
    await sharp(Buffer.from(svg), { density: 144 }).resize(320, 320).png({ compressionLevel: 9 }).toFile(join(SOURCE, `${name}.png`));
  }),
);
console.log(`build-rank-svgs: ${Object.keys(files).length} files, ${Math.round(Math.max(...Object.values(files).map((s) => s.length)) / 1024)} KB the largest`);

if (process.argv.includes("--preview")) {
  // Rows: the emblem in the game, then III, II and I; under them, the sizes of the interface.
  const cell = 260;
  const ranks = Object.keys(RANKS);
  const render = (name, px) => sharp(Buffer.from(files[name]), { density: Math.max(108, px * 0.45) }).resize(px, px).png({ compressionLevel: 1 }).toBuffer();
  const game = (rank, px) => sharp(join(SOURCE, `${rank}.png`)).resize(px, px).png({ compressionLevel: 1 }).toBuffer();
  const at = [...ranks, "supersonic-legend"].map((rank, col) => ({ input: game(rank, cell), left: col * cell, top: 0 }));
  ranks.forEach((rank, col) => [3, 2, 1].forEach((div, row) => at.push({ input: render(`${rank}-${div}`, cell), left: col * cell, top: (row + 1) * cell })));
  let y = cell * 4 + 12;
  for (const px of [36, 48, 80]) {
    ranks.forEach((rank, r) => [1, 2, 3].forEach((div, d) => at.push({ input: render(`${rank}-${div}`, px), left: 14 + (r * 3 + d) * 92, top: y })));
    y += px + 14;
  }
  for (const layer of at) layer.input = await layer.input;
  await sharp({ create: { width: cell * 8, height: y, channels: 4, background: "#0b1220" } }).composite(at).png().toFile(join(OUT, "preview.png"));
}
