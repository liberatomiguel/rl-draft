/* eslint-disable @typescript-eslint/no-unused-expressions -- short forms: `a && b()`, `x ? a() : b()` */
/** The bench: pieces are placed with a shape, a surface and a colour, and come out as one mesh for each surface. */

import { BufferAttribute, BufferGeometry, Color, Group, Matrix3, Matrix4, Mesh, PlaneGeometry, PointLight, Vector3 } from "three";
import { M } from "./geo.js";
import { CLEAR, GLOWS, halo, picture, skin } from "./skin.js";

const [V, N, K] = [new Vector3(), new Matrix3(), new Color()];

/** Metres on the surface, picked from the way it faces. The texture's u runs along the longest side unless told (`along`). */
function lay(g, along) {
  const [p, n] = [g.getAttribute("position"), g.getAttribute("normal")];
  g.computeBoundingBox();
  const s = g.boundingBox.getSize(V).toArray();
  const ax = along ?? s.indexOf(Math.max(...s));
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const a = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))];
    const top = a[0] > a[1] && a[0] > a[2] ? 0 : a[1] >= a[2] ? 1 : 2;
    const rest = [0, 1, 2].filter((k) => k !== top);
    const at = [p.getX(i), p.getY(i), p.getZ(i)];
    const u = rest.includes(ax) ? ax : rest[0];
    const v = rest.find((k) => k !== u);
    uv[i * 2] = at[u] + at[top] * 0.37;
    uv[i * 2 + 1] = at[v];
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
      const mesh = new Mesh(merge(list), mat);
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

function merge(list) {
  let [nv, ni] = [0, 0];
  for (const { shape } of list) {
    const c = shape.getAttribute("position").count;
    nv += c;
    ni += shape.index ? shape.index.count : c;
  }
  const [pos, nrm, uv, col] = [new Float32Array(nv * 3), new Float32Array(nv * 3), new Float32Array(nv * 2), new Float32Array(nv * 3)];
  const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  let [v, k] = [0, 0];
  for (const { shape, m, color, uv: own, shift } of list) {
    const [p, n, t, c] = ["position", "normal", "uv", "color"].map((a) => shape.getAttribute(a));
    N.getNormalMatrix(m);
    K.set(color);
    for (let i = 0; i < p.count; i++) {
      V.fromBufferAttribute(p, i).applyMatrix4(m).toArray(pos, (v + i) * 3);
      V.fromBufferAttribute(n, i).applyMatrix3(N).normalize().toArray(nrm, (v + i) * 3);
      const at = (v + i) * 2;
      if (own) (uv[at] = own[i * 2] + shift), (uv[at + 1] = own[i * 2 + 1] + shift * 0.7);
      else if (t) (uv[at] = t.getX(i)), (uv[at + 1] = t.getY(i));
      const q = (v + i) * 3;
      col[q] = K.r * (c ? c.getX(i) : 1);
      col[q + 1] = K.g * (c ? c.getY(i) : 1);
      col[q + 2] = K.b * (c ? c.getZ(i) : 1);
    }
    const flip = m.determinant() < 0;
    const cnt = shape.index ? shape.index.count : p.count;
    for (let i = 0; i < cnt; i += 3) {
      const [a, b, d] = shape.index ? [shape.index.getX(i), shape.index.getX(i + 1), shape.index.getX(i + 2)] : [i, i + 1, i + 2];
      idx[k++] = a + v;
      idx[k++] = (flip ? d : b) + v;
      idx[k++] = (flip ? b : d) + v;
    }
    v += p.count;
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(pos, 3));
  g.setAttribute("normal", new BufferAttribute(nrm, 3));
  g.setAttribute("uv", new BufferAttribute(uv, 2));
  g.setAttribute("color", new BufferAttribute(col, 3));
  g.setIndex(new BufferAttribute(idx, 1));
  return g;
}
