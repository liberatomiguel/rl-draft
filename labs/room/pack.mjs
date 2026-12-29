/**
 * Packs the smooth solids for `src/packs.js`: fewer triangles where the surface is calm (never more than `ERROR` metres off),
 * whole numbers instead of floats, differences instead of values, then gzip.
 */

import { gzipSync } from "node:zlib";
import { MeshoptSimplifier } from "three/examples/jsm/libs/meshopt_simplifier.module.js";

const ERROR = 0.0006;
/** A place to a twentieth of a millimetre, a direction to a tenth of a degree. */
const STEP = 0.00005;
const DIRS = 2047;
const zig = (d) => (d << 1) ^ (d >> 31);

function numbers(v, w) {
  const out = Buffer.alloc(v.length * 2);
  const n = v.length;
  for (let k = 0; k < w; k++)
    for (let i = k, q = (k * n) / w, was = 0; i < n; i += w, q++) {
      const z = zig(((v[i] - was) << 16) >> 16) & 65535;
      was = v[i];
      out[q] = z & 255;
      out[q + n] = z >> 8;
    }
  return out;
}

/** `solids`: { key, pos, nrm, col, idx, part }, plain arrays from the lab. Gives { name: { file, tris, was } }. */
export async function pack(solids) {
  await MeshoptSimplifier.ready;
  const groups = {};
  for (const s of solids) (groups[s.part] ??= []).push(s);
  const out = {};
  for (const [name, list] of Object.entries(groups)) {
    const [head, body] = [[], []];
    let [tris, was] = [0, 0];
    for (const { key, pos, nrm, col, idx } of list) {
      const [p, n, c] = [Float32Array.from(pos), Float32Array.from(nrm), col && Float32Array.from(col)];
      const nv0 = p.length / 3;
      const ext = [0, 1, 2].map((k) => p.reduce((m, v, i) => (i % 3 === k ? [Math.min(m[0], v), Math.max(m[1], v)] : m), [9e9, -9e9]));
      const small = Math.max(...ext.map(([a, b]) => b - a));
      // The way it faces counts too (light shows a change before the outline does), and so does paint.
      const w = c ? 6 : 3;
      const attr = new Float32Array(nv0 * w);
      for (let i = 0; i < nv0; i++) for (let k = 0; k < w; k++) attr[i * w + k] = k < 3 ? n[i * 3 + k] : c[i * 3 + k - 3];
      const weight = [...Array(3).fill(0.012), ...Array(w - 3).fill(0.03)];
      const [less] = MeshoptSimplifier.simplifyWithAttributes(Uint32Array.from(idx), p, 3, attr, w, weight, null, 0, Math.min(ERROR, small * 0.001), ["ErrorAbsolute"]);
      const [to, from] = [new Map(), []];
      const ix = Array.from(less, (i) => {
        if (!to.has(i)) to.set(i, from.length), from.push(i);
        return to.get(i);
      });
      if (from.length > 65535) throw new Error(`${key}: too many points`);
      const lo = ext.map(([a]) => a);
      const size = ext.map(([a, b]) => Math.max(b - a, STEP * 65535));
      const q = from.flatMap((i) => [0, 1, 2].map((k) => Math.round(((p[i * 3 + k] - lo[k]) / size[k]) * 65535)));
      const o = from.flatMap((i) => {
        const [x, y, z] = [n[i * 3], n[i * 3 + 1], n[i * 3 + 2]];
        const s = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1;
        let [u, v] = [x / s, y / s];
        if (z < 0) [u, v] = [(1 - Math.abs(v)) * (u < 0 ? -1 : 1), (1 - Math.abs(u)) * (v < 0 ? -1 : 1)];
        return [u, v].map((t) => Math.round((t * 0.5 + 0.5) * DIRS));
      });
      head.push({ key, nv: from.length, ni: ix.length, lo, size, paint: Boolean(c) });
      body.push(numbers(q, 3), numbers(o, 2));
      if (c) body.push(numbers(from.flatMap((i) => [0, 1, 2].map((k) => Math.round(Math.min(1, c[i * 3 + k]) * 65535))), 3));
      body.push(numbers(ix, 1));
      tris += ix.length / 3;
      was += idx.length / 3;
    }
    const json = Buffer.from(JSON.stringify(head));
    const long = Buffer.alloc(4);
    long.writeUInt32LE(json.length);
    out[name] = { file: gzipSync(Buffer.concat([long, json, ...body]), { level: 9 }), tris, was };
  }
  return out;
}
