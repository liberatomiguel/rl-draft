/**
 * The smooth solids, worked out at build time (`labs/room/pack.mjs`) and fetched by who owns the thing. A solid that no
 * pack brings (the shop's pictures, a fetch that failed, an old browser) is worked out on the spot, as before.
 */

import { BufferAttribute, BufferGeometry } from "three";
import { bake } from "./geo.js";

/* global ROOM_PACKS */
/** Which file holds what: `base` for every room, `home0` to `home5` for one home, the others for a part of the room. Set by the build. */
const PACKS = typeof ROOM_PACKS === "undefined" ? {} : ROOM_PACKS;
const asked = new Map();

const back = (z) => (z >> 1) ^ -(z & 1);
/** Differences, a stream of low bytes and one of high bytes: what `pack.mjs` wrote. */
function numbers(b, at, n, w) {
  const out = new Uint16Array(n);
  for (let k = 0; k < w; k++) for (let i = k, q = at + (k * n) / w, v = 0; i < n; i += w, q++) out[i] = v = (v + back(b[q] | (b[q + n] << 8))) & 65535;
  return out;
}
function unpack(buffer) {
  const b = new Uint8Array(buffer);
  const long = new DataView(buffer).getUint32(0, true);
  const list = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + long)));
  let at = 4 + long;
  const take = (n, w) => {
    const v = numbers(b, at, n, w);
    at += n * 2;
    return v;
  };
  for (const { key, nv, ni, lo, size, paint } of list) {
    const [p, o, c, idx] = [take(nv * 3, 3), take(nv * 2, 2), paint ? take(nv * 3, 3) : null, take(ni, 1)];
    const [pos, nrm] = [new Float32Array(nv * 3), new Float32Array(nv * 3)];
    for (let i = 0; i < nv * 3; i++) pos[i] = lo[i % 3] + (p[i] / 65535) * size[i % 3];
    for (let i = 0; i < nv; i++) {
      let [x, y] = [(o[i * 2] / 2047) * 2 - 1, (o[i * 2 + 1] / 2047) * 2 - 1];
      const z = 1 - Math.abs(x) - Math.abs(y);
      if (z < 0) [x, y] = [(1 - Math.abs(y)) * (x < 0 ? -1 : 1), (1 - Math.abs(x)) * (y < 0 ? -1 : 1)];
      const l = Math.hypot(x, y, z);
      nrm.set([x / l, y / l, z / l], i * 3);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(pos, 3));
    g.setAttribute("normal", new BufferAttribute(nrm, 3));
    if (c) g.setAttribute("color", new BufferAttribute(Float32Array.from(c, (v) => v / 65535), 3));
    g.setIndex(new BufferAttribute(idx, 1));
    bake(key, g);
  }
}
function fetched(name) {
  let p = asked.get(name);
  if (!p) {
    p = (async () => {
      const r = await fetch(new URL(PACKS[name], import.meta.url));
      if (!r.ok) throw new Error(String(r.status));
      unpack(await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
    })().catch(() => {
      asked.delete(name);
    });
    asked.set(name, p);
  }
  return p;
}
/** Ready once the packs for these parts are in, or are not coming. */
export const packs = (parts) => Promise.all(["base", ...parts].filter((n) => PACKS[n]).map(fetched));
