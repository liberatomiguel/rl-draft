/* eslint-disable @typescript-eslint/no-unused-expressions -- short forms: `a && b()`, `x ? a() : b()` */
/** The bench: pieces are placed with a shape, a surface and a colour, and come out as one mesh for each surface. */

import { BufferAttribute, BufferGeometry, Color, Group, Matrix3, Matrix4, Mesh, PlaneGeometry, PointLight, Vector3 } from "three";
import { M } from "./geo.js";
import { CLEAR, GLOWS, halo, picture, skin } from "./skin.js";

const [V, N, K] = [new Vector3(), new Matrix3(), new Color()];

/** Metres on the surface, picked from the way it faces. The texture's u runs along the longest side unless told (`along`). */
function lay(g, along) {
  const [p, n] = [g.getAttribute("position").array, g.getAttribute("normal").array];
  if (!g.boundingBox) g.computeBoundingBox();
  const s = g.boundingBox.getSize(V).toArray();
  const ax = along ?? s.indexOf(Math.max(...s));
  const uv = new Float32Array((p.length / 3) * 2);
  for (let i = 0, q = 0; i < p.length; i += 3, q += 2) {
    const [x, y, z] = [Math.abs(n[i]), Math.abs(n[i + 1]), Math.abs(n[i + 2])];
    const top = x > y && x > z ? 0 : y >= z ? 1 : 2;
    const [a, b] = [top === 0 ? 1 : 0, top === 2 ? 1 : 2];
    const u = b === ax ? b : a;
    uv[q] = p[i + u] + p[i + top] * 0.37;
    uv[q + 1] = p[i + (u === a ? b : a)];
  }
  return uv;
}

export class Bench {
  constructor() {
    this.stack = [new Matrix4()];
    this.piles = new Map();
    this.lights = [];
    this.id = "";
  }
  /** What is placed inside belongs to a thing he can point at. */
  tag(id, fn) {
    const was = this.id;
    this.id = id;
    fn(this);
    this.id = was;
    return this;
  }
  get top() {
    return this.stack.at(-1);
  }
  /** Work inside a place: a point, a turn (a number is around y) and a scale. */
  in(at, turn, fn, scale = 1) {
    this.stack.push(this.top.clone().multiply(M(at, typeof turn === "number" ? [0, turn, 0] : (turn ?? undefined), scale)));
    fn(this);
    this.stack.pop();
    return this;
  }
  /** A piece: `surface` is a name of `skin.js` or a material. `o.keep`: the shape's own uv. `o.along`: the grain's axis. `o.shift`: slide the texture. */
  add(shape, surface, color = "#ffffff", at, turn, scale, o = {}) {
    const mat = typeof surface === "string" ? skin(surface) : surface;
    const m = at || turn || scale ? this.top.clone().multiply(M(at, typeof turn === "number" ? [0, turn, 0] : turn, scale)) : this.top;
    const key = this.id + "|" + mat.uuid + (o.quiet ? "q" : "") + (o.sky ? "s" : "");
    let pile = this.piles.get(key);
    if (!pile) this.piles.set(key, (pile = { id: this.id, mat, list: [], quiet: o.quiet, sky: o.sky }));
    const uv = o.lay ? lay(shape, o.along) : o.keep || mat.name === "picture" || mat.name === "screen" || mat.name === "halo" ? null : lay(shape, o.along);
    pile.list.push({ shape, m: m.clone(), color, uv, shift: o.shift ?? 0 });
    return this;
  }
  /** A flat picture facing +z, centred. */
  pic(w, h, c, at, turn, o = {}) {
    return this.add(new PlaneGeometry(w, h), c.isMaterial ? c : picture(c, o), "#ffffff", at, turn, 1, { keep: true, quiet: true });
  }
  /** A soft light on a surface or in the air (no light of its own). */
  halo(size, color, power, at, turn) {
    const [w, h] = Array.isArray(size) ? size : [size, size];
    const g = new PlaneGeometry(w, h);
    return this.add(g, haloSkin(), new Color(color).multiplyScalar(power), at, turn, 1, { keep: true, quiet: true });
  }
  /** A real light, without a shadow. */
  light(color, power, reach, at) {
    const p = new Vector3(...at).applyMatrix4(this.top);
    this.lights.push({ id: this.id, color, power, reach, p });
    return this;
  }
  done() {
    const out = new Group();
    const things = new Map();
    const of = (id) => {
      if (!things.has(id)) {
        const g = new Group();
        g.name = id;
        things.set(id, g);
        out.add(g);
      }
      return things.get(id);
    };
    for (const { id, mat, list, quiet, sky } of this.piles.values()) {
      const mesh = new Mesh(merge(list, mat), mat);
      const lit = GLOWS.has(mat.name) || CLEAR.has(mat.name) || mat.name === "screen" || mat.name === "picture";
      mesh.castShadow = !lit && !quiet;
      mesh.receiveShadow = !GLOWS.has(mat.name) && !CLEAR.has(mat.name) && mat.name !== "screen";
      if (mat.name === "halo") mesh.renderOrder = 3;
      if (mat.name === "glass" || mat.name === "smoke") mesh.renderOrder = 2;
      if (sky) mesh.userData.sky = true;
      of(id).add(mesh);
    }
    for (const l of this.lights) {
      const p = new PointLight(l.color, l.power, l.reach, 1.7);
      p.position.copy(l.p);
      of(l.id).add(p);
    }
    return out;
  }
}

let haloMat = null;
function haloSkin() {
  if (!haloMat) {
    haloMat = picture(halo(), { add: 1 });
    haloMat.vertexColors = true;
  }
  return haloMat;
}
export const dropKit = () => {
  haloMat?.dispose();
  haloMat = null;
};

const RANGE = 65535;
/** One mesh of many pieces, with only what its surface reads: a uv for a picture, a normal for light, a colour in 16 bits (a halo's goes over 1). */
function merge(list, mat) {
  const wide = mat.name === "halo";
  let [nv, ni] = [0, 0];
  for (const { shape } of list) {
    const c = shape.getAttribute("position").count;
    nv += c;
    ni += shape.index ? shape.index.count : c;
  }
  const [pos, uv] = [new Float32Array(nv * 3), mat.map ? new Float32Array(nv * 2) : null];
  const [nrm, col] = [mat.isMeshBasicMaterial ? null : new Int16Array(nv * 4), wide ? new Float32Array(nv * 3) : new Uint16Array(nv * 4)];
  const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  const white = [1, 1, 1];
  let [v, k] = [0, 0];
  for (const { shape, m, color, uv: own, shift } of list) {
    const [p, n, t, c] = ["position", "normal", "uv", "color"].map((a) => shape.getAttribute(a)?.array);
    const count = p.length / 3;
    const e = m.elements;
    const w = N.getNormalMatrix(m).elements;
    K.set(color);
    const s0 = v * 3;
    for (let i = 0; i < count; i++) {
      const [s, o, q] = [i * 3, (v + i) * 3, (v + i) * 4];
      const [x, y, z] = [p[s], p[s + 1], p[s + 2]];
      pos[o] = e[0] * x + e[4] * y + e[8] * z + e[12];
      pos[o + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
      pos[o + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      if (nrm) {
        const [a, b, d] = [n[s], n[s + 1], n[s + 2]];
        const [nx, ny, nz] = [w[0] * a + w[3] * b + w[6] * d, w[1] * a + w[4] * b + w[7] * d, w[2] * a + w[5] * b + w[8] * d];
        const l = 32767 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
        nrm[q] = Math.round(nx * l);
        nrm[q + 1] = Math.round(ny * l);
        nrm[q + 2] = Math.round(nz * l);
      }
      const [r, g, h] = c ? [c[s], c[s + 1], c[s + 2]] : white;
      if (wide) (col[s0 + s] = K.r * r), (col[s0 + s + 1] = K.g * g), (col[s0 + s + 2] = K.b * h);
      else {
        col[q] = Math.min(RANGE, Math.round(K.r * r * RANGE));
        col[q + 1] = Math.min(RANGE, Math.round(K.g * g * RANGE));
        col[q + 2] = Math.min(RANGE, Math.round(K.b * h * RANGE));
        col[q + 3] = RANGE;
      }
      if (!uv) continue;
      const at = (v + i) * 2;
      if (own) (uv[at] = own[i * 2] + shift), (uv[at + 1] = own[i * 2 + 1] + shift * 0.7);
      else if (t) (uv[at] = t[i * 2]), (uv[at + 1] = t[i * 2 + 1]);
    }
    const flip = m.determinant() < 0;
    const from = shape.index?.array;
    const cnt = from ? from.length : count;
    for (let i = 0; i < cnt; i += 3) {
      idx[k++] = (from ? from[i] : i) + v;
      const [b, d] = from ? [from[i + 1], from[i + 2]] : [i + 1, i + 2];
      idx[k++] = (flip ? d : b) + v;
      idx[k++] = (flip ? b : d) + v;
    }
    v += count;
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(pos, 3));
  if (nrm) g.setAttribute("normal", new BufferAttribute(nrm, 4, true));
  if (uv) g.setAttribute("uv", new BufferAttribute(uv, 2));
  g.setAttribute("color", wide ? new BufferAttribute(col, 3) : new BufferAttribute(col, 4, true));
  g.setIndex(new BufferAttribute(idx, 1));
  return g;
}
