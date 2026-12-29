/** Shapes: bevelled boxes, turned profiles, tubes, cushions, leaves, and smooth solids from a distance function. Metres; most stand on y = 0. */

import { BoxGeometry, BufferAttribute, BufferGeometry, CatmullRomCurve3, ExtrudeGeometry, Matrix4, Path, Shape, SphereGeometry, TubeGeometry, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const cache = new Map();
const kept = (key, make) => {
  let g = cache.get(key);
  if (!g) cache.set(key, (g = make()));
  return g;
};
export const dropShapes = () => {
  for (const g of cache.values()) g.dispose();
  cache.clear();
};

/**
 * How many sides a round of radius `r` needs: enough that a flat side is never more than a fifth of a millimetre off the
 * circle, which is under half a pixel in the closest view. `most` is what the model asks for.
 */
let EPS = 0.0002;
/** What is made inside is never seen from near: up to `by` times less exact. */
export function far(by, fn) {
  const was = EPS;
  EPS *= by;
  try {
    return fn();
  } finally {
    EPS = was;
  }
}
const turns = (r, most) => Math.min(most, Math.max(6, Math.ceil(Math.PI / Math.acos(1 - EPS / Math.max(r, EPS * 2)))));

/** The same number for points that share a place (`by` steps to the metre) and, with `n`, a direction. */
function same(p, n, by = 2e4) {
  const size = p.length / 3;
  let cap = 16;
  while (cap < size * 2) cap *= 2;
  const slot = new Int32Array(cap).fill(-1);
  const id = new Int32Array(size);
  const q = new Int32Array(size * (n ? 6 : 3));
  const w = n ? 6 : 3;
  for (let i = 0; i < size; i++) {
    const at = i * w;
    let h = 0;
    for (let k = 0; k < w; k++) h = Math.imul(h ^ (q[at + k] = Math.round(k < 3 ? p[i * 3 + k] * by : n[i * 3 + k - 3] * 250)), 0x9e3779b1) ^ (h >>> 13);
    for (h = (h ^ (h >>> 15)) & (cap - 1); ; h = (h + 1) & (cap - 1)) {
      const o = slot[h];
      if (o < 0) {
        slot[h] = id[i] = i;
        break;
      }
      let k = 0;
      while (k < w && q[o * w + k] === q[at + k]) k++;
      if (k === w) {
        id[i] = o;
        break;
      }
    }
  }
  return id;
}
/** Each corner once, and no triangle without a surface. */
function weld(g) {
  const [p, n, t] = ["position", "normal", "uv"].map((a) => g.getAttribute(a)?.array);
  const [spot, id] = [same(p), same(p, n)];
  const old = g.index?.array;
  const count = old ? old.length : p.length / 3;
  const to = new Int32Array(p.length / 3).fill(-1);
  const [from, idx] = [[], []];
  const put = (i) => {
    const o = id[i];
    if (to[o] < 0) (to[o] = from.length), from.push(o);
    idx.push(to[o]);
  };
  for (let i = 0; i < count; i += 3) {
    const [a, b, c] = old ? [old[i], old[i + 1], old[i + 2]] : [i, i + 1, i + 2];
    if (spot[a] === spot[b] || spot[b] === spot[c] || spot[a] === spot[c]) continue;
    put(a), put(b), put(c);
  }
  const pick = (src, w) => {
    const out = new Float32Array(from.length * w);
    for (let i = 0; i < from.length; i++) for (let k = 0; k < w; k++) out[i * w + k] = src[from[i] * w + k];
    return new BufferAttribute(out, w);
  };
  const out = new BufferGeometry();
  out.setAttribute("position", pick(p, 3));
  out.setAttribute("normal", pick(n, 3));
  if (t) out.setAttribute("uv", pick(t, 2));
  out.setIndex(idx);
  return out;
}

/** Seeded, so a room is the same room every time. */
export function dice(seed) {
  let a = seed >>> 0 || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.in = (lo, hi) => lo + (hi - lo) * next();
  next.of = (list) => list[Math.floor(next() * list.length)];
  return next;
}

/** A box standing on the ground, its edges rounded by `r`. */
export function box(w, h, d, r = 0.008, seg = 2) {
  r = Math.min(r, w / 2.02, h / 2.02, d / 2.02);
  seg = r < 0.004 ? 1 : Math.min(seg, Math.max(1, Math.round(turns(r, 64) / 8)));
  return kept(`b${w},${h},${d},${r},${seg}`, () => weld(new RoundedBoxGeometry(w, h, d, seg, r).translate(0, h / 2, 0)));
}

/** A thin box standing on the ground, bent around whoever sits in front of it (+z), its edges `depth` closer than its middle. */
export const bendAt = (x, w, depth) => {
  const R = depth / 2 + (w * w) / (8 * depth);
  return [R * Math.sin(x / R), R * (1 - Math.cos(x / R)), x / R];
};
export function bent(w, h, t, depth) {
  return kept(`v${w},${h},${t},${depth}`, () => {
    const g = new BoxGeometry(w, h, t, 28, 1, 1).toNonIndexed().translate(0, h / 2, 0);
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) {
      const [x, z, a] = bendAt(p.getX(i), w, depth);
      p.setX(i, x - Math.sin(a) * p.getZ(i));
      p.setZ(i, z + Math.cos(a) * p.getZ(i));
    }
    return creased(g, 0.5);
  });
}

/** Points of an arc: centre, radius, from one angle to another. */
export const arc = (cx, cy, r, a0, a1, n = 6) => Array.from({ length: n + 1 }, (_, i) => [cx + r * Math.cos(a0 + ((a1 - a0) * i) / n), cy + r * Math.sin(a0 + ((a1 - a0) * i) / n)]);

/** A profile turned around y: [radius, height] from the bottom up. Corners sharper than `crease` stay sharp. */
export function lathe(pts, seg = 28, crease = 0.7, arc = Math.PI * 2) {
  // Six and eight sides are a shape, not a circle.
  if (seg > 8) seg = turns(Math.max(...pts.map((p) => p[0])), seg);
  return kept(`l${pts.join(";")},${seg},${crease},${arc}`, () => {
    const p = [];
    for (const [i, a] of pts.entries()) if (!i || Math.hypot(a[0] - pts[i - 1][0], a[1] - pts[i - 1][1]) > 1e-6) p.push(a);
    const nor = [];
    for (let i = 0; i < p.length - 1; i++) {
      const [dx, dy] = [p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]];
      const l = Math.hypot(dx, dy);
      nor.push([dy / l, -dx / l]);
    }
    const pos = [], nrm = [], uv = [], idx = [];
    const soft = (a, b) => a && b && a[0] * b[0] + a[1] * b[1] > Math.cos(crease);
    const mix = (a, b) => {
      const v = [a[0] + b[0], a[1] + b[1]];
      const l = Math.hypot(...v);
      return [v[0] / l, v[1] / l];
    };
    for (let i = 0; i < p.length - 1; i++) {
      const n = nor[i];
      const ends = [
        [p[i], soft(nor[i - 1], n) ? mix(nor[i - 1], n) : n],
        [p[i + 1], soft(n, nor[i + 1]) ? mix(n, nor[i + 1]) : n],
      ];
      const at = pos.length / 3;
      for (const [[r, y], m] of ends)
        for (let k = 0; k <= seg; k++) {
          const t = (k / seg) * arc;
          const [c, s] = [Math.cos(t), Math.sin(t)];
          pos.push(r * c, y, -r * s);
          nrm.push(m[0] * c, m[1], -m[0] * s);
          uv.push(k / seg, y);
        }
      for (let k = 0; k < seg; k++) {
        const [a, b] = [at + k, at + seg + 1 + k];
        if (p[i][0] > 1e-6) idx.push(a, a + 1, b + 1);
        if (p[i + 1][0] > 1e-6) idx.push(a, b + 1, b);
      }
    }
    return build(pos, nrm, uv, idx);
  });
}

export function build(pos, nrm, uv, idx) {
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  if (uv) g.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(idx);
  if (nrm) g.setAttribute("normal", new BufferAttribute(new Float32Array(nrm), 3));
  else g.computeVertexNormals();
  return g;
}

/** A cylinder or cone standing on the ground, its two edges rounded. */
export function cyl(r, h, top = r, bevel = 0.004, seg = 28) {
  const b = Math.min(bevel, h / 2.2, Math.max(r, top) / 1.5);
  const [b0, b1] = [Math.min(b, r), Math.min(b, top)];
  const k = 0.3;
  return lathe([[0, 0], [r - b0, 0], [r - b0 * k, b0 * k], [r, b0], [top, h - b1], [top - b1 * k, h - b1 * k], [top - b1, h], [0, h]], seg, 0.9);
}
/** The same, lying along x, centred. */
export const rod = (r, l, seg = 14) => kept(`r${r},${l},${seg}`, () => cyl(r, l, r, 0.002, seg).clone().rotateZ(Math.PI / 2).translate(l / 2, 0, 0));
export const ball = (r, most = 20, seg = turns(r, most)) => kept(`s${r},${seg}`, () => new SphereGeometry(r, seg, Math.ceil(seg * 0.7)));
/** A ring lying flat: radius to the middle of the tube. */
export const ring = (r, t, seg = 40, side = 10) =>
  lathe(Array.from({ length: side + 1 }, (_, i) => [r + Math.sin((i / side) * Math.PI * 2) * t, -Math.cos((i / side) * Math.PI * 2) * t]), seg, 1.2);

/** A round pipe through points; `soft`: a curve, else straight with small bends. */
export function tube(points, r = 0.01, { soft = true, seg = 8, steps, closed = false } = {}) {
  seg = turns(r, seg);
  return kept(`t${points.join(";")},${r},${soft},${seg},${steps},${closed}`, () => {
    let pts = points.map((p) => new Vector3(...p));
    if (!soft) {
      const out = [pts[0]];
      for (let i = 1; i < pts.length - 1; i++) {
        const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
        const d = Math.min(r * 3.5, a.distanceTo(b) / 2.2, b.distanceTo(c) / 2.2);
        const from = b.clone().add(a.clone().sub(b).setLength(d));
        const to = b.clone().add(c.clone().sub(b).setLength(d));
        const mid = from.clone().add(to).multiplyScalar(0.25).add(b.clone().multiplyScalar(0.5));
        out.push(a.clone().lerp(from, 0.5), from, mid, to);
      }
      out.push(pts.at(-1));
      pts = out;
    }
    const curve = new CatmullRomCurve3(pts, closed, "centripetal");
    const n = steps ?? Math.min(90, Math.max(6, pts.length * 7));
    const g = new TubeGeometry(curve, n, r, seg, closed);
    if (closed) return g;
    // Rounded ends.
    const caps = [0, 1].map((t) => new SphereGeometry(r, seg, 5).translate(...curve.getPoint(t).toArray()));
    return join([g, ...caps]);
  });
}

export function shape(points, holes = []) {
  const s = Array.isArray(points) ? new Shape(points.map(([x, y]) => ({ x, y }))) : points;
  for (const h of holes) s.holes.push(new Path(h.map(([x, y]) => ({ x, y }))));
  return s;
}
/** A rounded rectangle as a list of points, centred. */
export function rrect(w, h, r, n = 5, cx = 0, cy = 0) {
  const out = [];
  r = Math.min(r, w / 2.001, h / 2.001);
  for (const [sx, sy, a] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]])
    for (let i = 0; i <= n; i++) {
      const t = ((a + i / n) * Math.PI) / 2;
      out.push([cx + sx * (w / 2 - r) + Math.cos(t) * r, cy + sy * (h / 2 - r) + Math.sin(t) * r]);
    }
  return out;
}
export const circle = (r, n = 32, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2), cy + r * Math.sin((i / n) * Math.PI * 2)]);

/** A flat shape (x, y) given a thickness along z, centred on it; its edges rounded. */
export function slab(s, depth, bevel = 0.004, steps = 2) {
  const b = Math.min(bevel, depth / 2.1);
  steps = Math.min(steps, Math.max(1, Math.round(turns(b, 64) / 4)));
  const line = (c) => c.getPoints(14).map((p) => `${p.x},${p.y}`).join(" ");
  return kept(`x${line(s)};${s.holes.map(line).join(";")};${depth},${b},${steps}`, () => {
    const g = new ExtrudeGeometry(s, { depth: Math.max(1e-4, depth - 2 * b), bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: steps, curveSegments: 14 });
    return weld(creased(g.translate(0, 0, -depth / 2 + b), 0.65));
  });
}

/** Smooth normals, except over an edge sharper than `crease`. For soups of triangles. */
export function creased(g, crease = 0.6) {
  const p = g.getAttribute("position").array;
  const n = p.length / 3;
  const id = same(p);
  const [face, unit] = [new Float32Array(n), new Float32Array(n)];
  for (let i = 0; i < n * 3; i += 9) {
    const [ux, uy, uz] = [p[i + 3] - p[i], p[i + 4] - p[i + 1], p[i + 5] - p[i + 2]];
    const [vx, vy, vz] = [p[i + 6] - p[i], p[i + 7] - p[i + 1], p[i + 8] - p[i + 2]];
    const m = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    const l = Math.hypot(m[0], m[1], m[2]) || 1;
    for (let k = 0; k < 3; k++) (face[i / 3 + k] = m[k]), (unit[i / 3 + k] = m[k] / l);
  }
  // The faces round each point, as a chain.
  const [head, next] = [new Int32Array(n).fill(-1), new Int32Array(n)];
  for (let i = n - 1; i >= 0; i--) (next[i] = head[id[i]]), (head[id[i]] = i);
  const cos = Math.cos(crease);
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const f = i - (i % 3);
    let [x, y, z] = [0, 0, 0];
    for (let c = head[id[i]]; c >= 0; c = next[c]) {
      const o = c - (c % 3);
      if (unit[f] * unit[o] + unit[f + 1] * unit[o + 1] + unit[f + 2] * unit[o + 2] > cos) (x += face[o]), (y += face[o + 1]), (z += face[o + 2]);
    }
    const l = Math.hypot(x, y, z) || 1;
    (out[i * 3] = x / l), (out[i * 3 + 1] = y / l), (out[i * 3 + 2] = z / l);
  }
  g.setAttribute("normal", new BufferAttribute(out, 3));
  return g;
}

/** A stuffed cushion lying flat: soft corners, fuller in the middle. */
export function cushion(w, h, d, puff = 0.35, seg = 9) {
  const r = Math.min(w, h, d) * 0.42;
  seg = Math.min(seg, Math.max(3, Math.round(turns(r, 99) / 8)));
  return kept(`c${w},${h},${d},${puff},${seg}`, () => {
    const g = new RoundedBoxGeometry(w, h, d, seg, r);
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [(p.getX(i) / w) * 2, p.getY(i), (p.getZ(i) / d) * 2];
      const full = (1 - x * x) * (1 - z * z);
      p.setY(i, y * (1 + puff * full));
      const pinch = 1 - 0.05 * Math.pow(Math.abs(x * z), 2);
      p.setX(i, p.getX(i) * pinch);
      p.setZ(i, p.getZ(i) * pinch);
    }
    return smoothed(g).translate(0, h / 2, 0);
  });
}

/** Normals averaged over every corner that shares a point. */
export function smoothed(g) {
  const id = same(g.getAttribute("position").array, null, 1e4);
  g.setIndex(Array.from(g.index ? g.index.array : id.keys(), (i) => id[i]));
  g.deleteAttribute("normal");
  g.computeVertexNormals();
  return weld(g);
}

/** A sheet over (u, v) in 0..1: `at(u, v)` gives a point. */
export function sheet(at, nu = 12, nv = 12, metres = 1) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nv; j++)
    for (let i = 0; i <= nu; i++) {
      pos.push(...at(i / nu, j / nv));
      uv.push((i / nu) * metres, (j / nv) * metres);
    }
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i;
      idx.push(a, a + 1, a + nu + 2, a, a + nu + 2, a + nu + 1);
    }
  return build(pos, null, uv, idx);
}

/** A leaf growing along +z from the origin, arching over and folded along its middle. */
export function leaf(len, wide, bend = 0.6, fold = 0.25, cuts = 0) {
  return kept(`f${len},${wide},${bend},${fold},${cuts}`, () =>
    sheet((u, v) => {
      const t = v;
      let half = wide * 0.5 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + t * 0.94)), 0.8) * (1 - t * 0.25);
      if (cuts) half *= 1 - 0.32 * Math.max(0, Math.sin(t * Math.PI * 2 * cuts)) * (t > 0.2 ? 1 : 0);
      const s = (u - 0.5) * 2;
      const a = t * bend;
      return [s * half, Math.sin(Math.max(1e-4, a)) * -len * 0.55 * t + Math.abs(s) * half * fold, (len * Math.sin(a + 1e-4)) / (bend + 1e-4)];
    }, 6, cuts ? 20 : 10),
  );
}

/** Put shapes together (each with a matrix baked in already). */
export function join(list) {
  let nv = 0, ni = 0;
  for (const g of list) {
    nv += g.getAttribute("position").count;
    ni += g.index ? g.index.count : g.getAttribute("position").count;
  }
  const pos = new Float32Array(nv * 3), nrm = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni);
  let [v, k] = [0, 0];
  for (const g of list) {
    const p = g.getAttribute("position");
    pos.set(p.array, v * 3);
    nrm.set(g.getAttribute("normal").array, v * 3);
    if (g.getAttribute("uv")) uv.set(g.getAttribute("uv").array, v * 2);
    if (g.index) for (const i of g.index.array) idx[k++] = i + v;
    else for (let i = 0; i < p.count; i++) idx[k++] = i + v;
    v += p.count;
  }
  return build(pos, nrm, uv, new BufferAttribute(idx, 1));
}

// ---- smooth solids -------------------------------------------------------------

/** Distances: a box, a capsule, an ellipsoid, and the smooth ways to put them together. */
export const sd = {
  box(x, y, z, w, h, d, r = 0) {
    const [qx, qy, qz] = [Math.abs(x) - w / 2 + r, Math.abs(y) - h / 2 + r, Math.abs(z) - d / 2 + r];
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
  },
  cap(x, y, z, a, b, r, r2 = r) {
    const [bx, by, bz] = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const [px, py, pz] = [x - a[0], y - a[1], z - a[2]];
    const t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)));
    return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (r + (r2 - r) * t);
  },
  egg(x, y, z, a, b, c) {
    const k = Math.hypot(x / a, y / b, z / c);
    const q = Math.hypot(x / (a * a), y / (b * b), z / (c * c));
    return q < 1e-9 ? -Math.min(a, b, c) : (k * (k - 1)) / q;
  },
  /** A disc along x. */
  wheel: (x, y, z, r, w) => Math.max(Math.hypot(y, z) - r, Math.abs(x) - w / 2),
  or(a, b, k = 0.02) {
    const h = Math.max(k - Math.abs(a - b), 0) / k;
    return Math.min(a, b) - h * h * k * 0.25;
  },
  not(a, b, k = 0.01) {
    const h = Math.max(k - Math.abs(a + b), 0) / k;
    return Math.max(a, -b) + h * h * k * 0.25;
  },
  and(a, b, k = 0.01) {
    const h = Math.max(k - Math.abs(a - b), 0) / k;
    return Math.max(a, b) + h * h * k * 0.25;
  },
};

const baked = new Map();
/** A solid that comes ready made (`packs.js`). */
export const bake = (key, g) => baked.set(key, g);
/** The solids worked out so far, for the build. */
export const solids = () => [...cache].filter(([k]) => k[0] === "d").map(([k, g]) => [k.slice(1), g]);
/** The skin of a solid (surface nets), with its true normals. `paint(x, y, z)` may give each point a colour. */
export function solid(key, fn, lo, hi, cell, paint) {
  return kept(`d${key}`, () => {
    if (baked.has(key)) return baked.get(key);
    const n = [0, 1, 2].map((k) => Math.ceil((hi[k] - lo[k]) / cell) + 1);
    const [nx, ny] = n;
    const f = new Float32Array(n[0] * n[1] * n[2]);
    // Block by block: one far from the surface at its middle is all inside or all outside. `REACH` allows for the
    // functions that are not true distances.
    const [B, REACH] = [4, 2.2];
    const far = cell * (B / 2) * Math.sqrt(3) * REACH;
    for (let k0 = 0; k0 < n[2]; k0 += B)
      for (let j0 = 0; j0 < ny; j0 += B)
        for (let i0 = 0; i0 < nx; i0 += B) {
          const d = fn(lo[0] + (i0 + B / 2) * cell, lo[1] + (j0 + B / 2) * cell, lo[2] + (k0 + B / 2) * cell);
          const skip = Math.abs(d) > far;
          for (let k = k0; k < Math.min(k0 + B, n[2]); k++)
            for (let j = j0; j < Math.min(j0 + B, ny); j++)
              for (let i = i0; i < Math.min(i0 + B, nx); i++) f[i + j * nx + k * nx * ny] = skip ? d : fn(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
        }
    const id = new Int32Array(f.length).fill(-1);
    const pos = [], nrm = [], col = [], idx = [];
    const step = [1, nx, nx * ny];
    const e = cell * 0.35;
    for (let k = 0; k < n[2] - 1; k++)
      for (let j = 0; j < ny - 1; j++)
        for (let i = 0; i < nx - 1; i++) {
          const at = i + j * nx + k * nx * ny;
          let mask = 0;
          for (let c = 0; c < 8; c++) if (f[at + (c & 1) + ((c >> 1) & 1) * nx + (c >> 2) * nx * ny] < 0) mask |= 1 << c;
          if (mask === 0 || mask === 255) continue;
          let [sx, sy, sz, m] = [0, 0, 0, 0];
          for (let c = 0; c < 8; c++)
            for (let ax = 0; ax < 3; ax++) {
              if (c & (1 << ax)) continue;
              const d = c | (1 << ax);
              const inA = (mask >> c) & 1;
              if (inA === ((mask >> d) & 1)) continue;
              const fa = f[at + (c & 1) + ((c >> 1) & 1) * nx + (c >> 2) * nx * ny];
              const fb = f[at + (d & 1) + ((d >> 1) & 1) * nx + (d >> 2) * nx * ny];
              const t = fa / (fa - fb);
              sx += (c & 1) + (ax === 0 ? t : 0);
              sy += ((c >> 1) & 1) + (ax === 1 ? t : 0);
              sz += (c >> 2) + (ax === 2 ? t : 0);
              m++;
            }
          let [x, y, z] = [lo[0] + (i + sx / m) * cell, lo[1] + (j + sy / m) * cell, lo[2] + (k + sz / m) * cell];
          let [gx, gy, gz] = [0, 0, 0];
          for (let r = 0; r < 2; r++) {
            gx = fn(x + e, y, z) - fn(x - e, y, z);
            gy = fn(x, y + e, z) - fn(x, y - e, z);
            gz = fn(x, y, z + e) - fn(x, y, z - e);
            const l = Math.hypot(gx, gy, gz) || 1;
            gx /= l; gy /= l; gz /= l;
            if (r) break;
            const d = Math.max(-cell * 0.4, Math.min(cell * 0.4, fn(x, y, z)));
            x -= gx * d; y -= gy * d; z -= gz * d;
          }
          id[at] = pos.length / 3;
          pos.push(x, y, z);
          nrm.push(gx, gy, gz);
          if (paint) col.push(...paint(x, y, z, gx, gy, gz));
        }
    for (let k = 1; k < n[2] - 1; k++)
      for (let j = 1; j < ny - 1; j++)
        for (let i = 1; i < nx - 1; i++) {
          const at = i + j * nx + k * nx * ny;
          const a = f[at] < 0;
          for (let ax = 0; ax < 3; ax++) {
            if (a === f[at + step[ax]] < 0) continue;
            const [u, v] = [step[(ax + 1) % 3], step[(ax + 2) % 3]];
            const quad = [id[at], id[at - u], id[at - u - v], id[at - v]];
            if (quad.some((x) => x < 0)) continue;
            if (a) idx.push(quad[0], quad[1], quad[2], quad[0], quad[2], quad[3]);
            else idx.push(quad[0], quad[2], quad[1], quad[0], quad[3], quad[2]);
          }
        }
    const g = build(pos, nrm, null, idx);
    if (paint) g.setAttribute("color", new BufferAttribute(new Float32Array(col), 3));
    return g;
  });
}

export const M = (p = [0, 0, 0], r = [0, 0, 0], s = 1) => {
  const m = new Matrix4().makeRotationY(r[1] || 0);
  if (r[0]) m.multiply(new Matrix4().makeRotationX(r[0]));
  if (r[2]) m.multiply(new Matrix4().makeRotationZ(r[2]));
  const k = typeof s === "number" ? [s, s, s] : s;
  m.scale(new Vector3(...k));
  return m.setPosition(...p);
};
