/* eslint-disable @typescript-eslint/no-unused-expressions -- short forms: `a && b()`, `x ? a() : b()` */
/**
 * The picture. While something moves: one frame, with a sun and a soft lamp. Once it rests: many frames of the same
 * view, each with the sun and the sky seen from another point, added up. That gives soft shadows, the shade in the
 * corners and smooth edges without a heavy effect; then nothing is drawn until something changes.
 */

import {
  BackSide, Box3, BoxGeometry, Color, CustomBlending, DirectionalLight, FloatType, HalfFloatType, HemisphereLight, LinearFilter, Mesh, MeshBasicMaterial,
  NoBlending, OneFactor, OrthographicCamera, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget,
} from "three";
import { setAniso } from "./skin.js";

const FOV = 21;
const quadVert = "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const ADD = { blending: CustomBlending, blendSrc: OneFactor, blendDst: OneFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneFactor };

const pass = (frag, uniforms, blend = { blending: NoBlending }) =>
  new ShaderMaterial({ vertexShader: quadVert, fragmentShader: `varying vec2 v;\n${frag}`, uniforms, depthTest: false, depthWrite: false, transparent: true, ...blend });

/** Low-discrepancy points: the first few already cover the sky. */
const halton = (i, b) => {
  let [f, r] = [1, 0];
  for (let k = i; k > 0; k = Math.floor(k / b)) r += (f /= b) * (k % b);
  return r;
};

/** What the surfaces reflect: a dark room with soft boxes in it. */
function studio(renderer, mood) {
  const s = new Scene();
  const put = (w, h, d, at, color, power) => {
    const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: BackSide }));
    if (power !== undefined && at) m.position.set(...at);
    m.material.side = at ? 0 : BackSide;
    s.add(m);
  };
  put(20, 12, 20, null, mood.air ?? "#8b8f9c", 0.55);
  put(9, 0.2, 5, [2, 5.8, 1], "#ffffff", 5);
  put(0.2, 5, 5, [9.8, 1, 3], mood.warm ?? "#ffe2bd", 5);
  put(6, 4, 0.2, [-3, 1.5, 9.8], "#dfe8ff", 3.6);
  put(1.4, 7, 0.2, [4.5, 0.5, 9.8], "#ffffff", 4.5);
  put(8, 0.5, 0.2, [0, -2.4, 9.8], "#ffffff", 1.6);
  put(0.2, 4, 7, [-9.8, 1, 0], mood.cool ?? "#a9c4ff", 4);
  put(20, 0.2, 20, [0, -5.9, 0], mood.floor ?? "#6b5a4c", 0.6);
  const gen = new PMREMGenerator(renderer);
  const rt = gen.fromScene(s, 0.03);
  gen.dispose();
  s.traverse((o) => (o.geometry?.dispose(), o.material?.dispose()));
  return rt;
}

export class Stage {
  constructor(canvas, { lite = false, samples, keep = false } = {}) {
    this.lite = lite;
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: keep, powerPreference: "high-performance" });
    const gl = this.renderer;
    gl.setClearColor(0, 0);
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = PCFShadowMap;
    gl.shadowMap.autoUpdate = true;
    gl.autoClear = false;
    setAniso(Math.min(lite ? 4 : 8, gl.capabilities.getMaxAnisotropy()));
    this.samples = samples ?? (lite ? 20 : 48);
    this.scene = new Scene();
    this.camera = new PerspectiveCamera(FOV, 1, 1, 90);
    const size = lite ? 1024 : 2048;
    [this.sun, this.sky] = [0, 1].map(() => {
      const l = new DirectionalLight("#fff", 1);
      l.castShadow = true;
      l.shadow.mapSize.set(size, size);
      l.shadow.bias = -0.0006;
      l.shadow.normalBias = 0.016;
      this.scene.add(l, l.target);
      return l;
    });
    this.fill = new HemisphereLight("#fff", "#fff", 0);
    this.scene.add(this.fill);
    this.bounce = new HemisphereLight("#fff", "#fff", 0);
    this.scene.add(this.bounce);
    // The roof nobody sees: the sun comes in by the windows alone.
    this.roof = new Mesh(new BoxGeometry(1, 0.1, 1), new MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
    this.roof.castShadow = true;
    this.roof.visible = false;
    const all = this.roof.geometry.index.count;
    this.roof.onBeforeShadow = (_r, _o, _c, cam, g) => g.setDrawRange(0, cam === this.sun.shadow.camera ? all : 0);
    this.scene.add(this.roof);

    const full = gl.extensions.has("EXT_color_buffer_float") && gl.extensions.has("EXT_float_blend") && gl.extensions.has("OES_texture_float_linear");
    const rt = (type, samples, depth) => new WebGLRenderTarget(4, 4, { type, samples, depthBuffer: depth, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false });
    this.shot = rt(HalfFloatType, 0, true);
    this.live = rt(HalfFloatType, lite ? 2 : 4, true);
    this.sum = rt(full ? FloatType : HalfFloatType, 0, false);
    this.blur = [0, 1, 2, 3].map(() => rt(HalfFloatType, 0, false));
    this.quad = new Mesh(new PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.passes = {
      add: pass(
        // A lone pixel far brighter than all four around it (or not a number) is an error of the drawing: take theirs.
        `uniform sampler2D t; uniform vec2 px; float top(vec4 c){ return max(c.r, max(c.g, c.b)); } bool bad(vec4 c){ return isnan(c.r + c.g + c.b) || isinf(c.r + c.g + c.b); }
        void main(){ vec4 c = texture2D(t, v); vec4 s = vec4(0.); float m = 0.; float n = 0.;
          for (int i = 0; i < 4; i++) { vec2 d = i < 2 ? vec2(float(i) * 2. - 1., 0.) : vec2(0., float(i) * 2. - 5.); vec4 q = texture2D(t, v + d * px); if (bad(q)) continue; s += q; n += 1.; m = max(m, top(q)); }
          if (bad(c) || top(c) > m * 3. + .25) c = s / max(n, 1.);
          gl_FragColor = vec4(min(c.rgb, vec3(14.)), min(c.a, 1.)); }`,
        { t: { value: null }, px: { value: new Vector2() } },
        ADD,
      ),
      bright: pass(
        "uniform sampler2D t; uniform sampler2D o; uniform float n; uniform float k; uniform vec2 px; void main(){ vec3 s = vec3(0.); for (int i = 0; i < 4; i++) { vec2 d = vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.) * px; vec3 c = mix(texture2D(o, v + d).rgb, texture2D(t, v + d).rgb / n, k); float l = max(c.r, max(c.g, c.b)); s += min(c, vec3(6.)) * smoothstep(1.1, 2.4, l); } gl_FragColor = vec4(s / 4., 1.); }",
        { t: { value: null }, o: { value: null }, n: { value: 1 }, k: { value: 1 }, px: { value: new Vector2() } },
      ),
      blur: pass(
        "uniform sampler2D t; uniform vec2 d; void main(){ vec3 s = texture2D(t, v).rgb * .227; s += (texture2D(t, v + d * 1.385).rgb + texture2D(t, v - d * 1.385).rgb) * .316; s += (texture2D(t, v + d * 3.231).rgb + texture2D(t, v - d * 3.231).rgb) * .0703; gl_FragColor = vec4(s, 1.); }",
        { t: { value: null }, d: { value: new Vector2() } },
      ),
      out: pass(
        `uniform sampler2D t; uniform sampler2D o; uniform sampler2D b0; uniform sampler2D b1; uniform float n; uniform float k; uniform float e; uniform float g;
        vec3 tone(vec3 c){ // Khronos PBR neutral, with a softer shoulder
          float x = min(c.r, min(c.g, c.b)); float off = x < .08 ? x - 6.25 * x * x : .04; c -= off;
          float p = max(c.r, max(c.g, c.b)); const float s = .72; if (p < s) return c;
          float d = 1. - s; float q = 1. - d * d / (p + d - s); c *= q / p; return mix(c, vec3(q), 1. - 1. / (.18 * (p - q) + 1.)); }
        vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
        void main(){ vec4 c = mix(texture2D(o, v), texture2D(t, v) / n, k); float a = clamp(c.a, 0., 1.);
          vec3 glow = (texture2D(b0, v).rgb * .55 + texture2D(b1, v).rgb * .75) * g;
          vec3 h = c.rgb / max(a, 1e-3) * e + glow; h = tone(h);
          float l = dot(h, vec3(.2126, .7152, .0722)); h = max(vec3(0.), mix(vec3(l), h, 1.1));
          float ga = clamp(max(glow.r, max(glow.g, glow.b)) * .9, 0., .6); float oa = max(a, ga * (1. - a) + a);
          gl_FragColor = vec4(srgb(h) * oa, oa); }`,
        { t: { value: null }, o: { value: null }, b0: { value: null }, b1: { value: null }, n: { value: 1 }, k: { value: 1 }, e: { value: 1 }, g: { value: 1 } },
      ),
    };
    this.n = 0;
    this.bounds = { c: new Vector3(), r: 5 };
  }

  setMood(m) {
    this.mood = m;
    this.env?.dispose();
    this.env = studio(this.renderer, m);
    this.scene.environment = this.env.texture;
    this.scene.environmentIntensity = m.env ?? 0.5;
    this.sun.color.set(m.sun.color);
    this.bounce.color.set(m.bounce?.top ?? "#ffffff");
    this.bounce.groundColor.set(m.bounce?.floor ?? "#d8b48f");
    this.bounce.intensity = m.bounce?.power ?? 0.35;
    this.n = 0;
  }
  setBounds(box) {
    box.getCenter(this.bounds.c);
    this.bounds.r = box.getSize(new Vector3()).length() / 2 + 0.3;
    this.n = 0;
  }
  /** The room under the hidden roof: its width, depth and height. */
  setRoof(w, d, h) {
    this.roof.visible = w > 0;
    if (w > 0) {
      this.roof.scale.set(w + 0.6, 1, d + 0.2);
      this.roof.position.set(w / 2 - 0.3, h + 0.06, d / 2 - 0.3);
    }
  }
  size(w, h, dpr) {
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    const [x, y] = [Math.max(2, Math.floor(w * dpr)), Math.max(2, Math.floor(h * dpr))];
    this.px = [x, y];
    for (const t of [this.shot, this.live, this.sum]) t.setSize(x, y);
    this.blur.forEach((t, i) => t.setSize(Math.max(2, x >> (i < 2 ? 2 : 4)), Math.max(2, y >> (i < 2 ? 2 : 4))));
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.n = 0;
  }

  aim(light, dir, power) {
    const { c, r } = this.bounds;
    light.position.copy(c).addScaledVector(dir, r * 2);
    light.target.position.copy(c);
    light.target.updateMatrixWorld();
    light.updateMatrixWorld();
    light.intensity = power;
    const cam = light.shadow.camera;
    if (cam.right !== r) {
      Object.assign(cam, { left: -r, right: r, top: r, bottom: -r, near: r * 0.5, far: r * 3.4 });
      cam.updateProjectionMatrix();
    }
  }
  spread(dir, angle, a, b) {
    const t = Math.abs(dir.y) > 0.9 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0);
    const u = new Vector3().crossVectors(dir, t).normalize();
    const w = new Vector3().crossVectors(dir, u);
    const [r, f] = [Math.sqrt(a) * Math.tan(angle), b * Math.PI * 2];
    return dir.clone().addScaledVector(u, r * Math.cos(f)).addScaledVector(w, r * Math.sin(f)).normalize();
  }
  draw(mat, target) {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quad, this.flat);
  }
  /** The surfaces' programs, made by the driver on its own time: the first frame then has nothing to wait for. */
  async warm() {
    this.renderer.setRenderTarget(this.live);
    const done = this.renderer.compileAsync(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    await done.catch(() => {});
  }
  /** One frame of the moving picture. */
  move() {
    const m = this.mood;
    const key = new Vector3(...m.key.from).normalize();
    this.aim(this.sun, new Vector3(...m.sun.from).normalize(), m.sun.power);
    this.sky.color.set(m.key.color);
    this.aim(this.sky, key, m.key.power);
    for (const l of [this.sun, this.sky]) l.shadow.radius = 4;
    this.fill.color.set(m.sky.color);
    this.fill.groundColor.set(m.bounce?.floor ?? "#d8b48f");
    this.fill.intensity = m.sky.power * 0.62;
    this.camera.clearViewOffset();
    this.renderer.setRenderTarget(this.live);
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    this.n = 0;
    this.show();
  }
  /** One more look at the resting picture. False once it is done. */
  look() {
    if (this.n >= this.samples) return false;
    const m = this.mood;
    const i = this.n + 1;
    if (this.n === 0) {
      this.renderer.setRenderTarget(this.sum);
      this.renderer.clear();
    }
    this.aim(this.sun, this.spread(new Vector3(...m.sun.from).normalize(), m.sun.size ?? 0.035, halton(i, 2), halton(i, 3)), m.sun.power);
    const [a, b] = [halton(i, 5), halton(i, 7)];
    // Every third look is the lamp's, the others the sky's.
    if (i % 3 === 0) {
      this.sky.color.set(m.key.color);
      this.aim(this.sky, this.spread(new Vector3(...m.key.from).normalize(), 0.42, a, b), m.key.power * 3);
    } else {
      const y = 0.06 + 0.94 * a;
      const r = Math.sqrt(1 - y * y);
      this.sky.color.set(m.sky.color);
      this.aim(this.sky, new Vector3(r * Math.cos(b * 6.2832), y, r * Math.sin(b * 6.2832)), m.sky.power * 1.5);
    }
    for (const l of [this.sun, this.sky]) l.shadow.radius = 1.2;
    this.fill.intensity = 0;
    this.camera.setViewOffset(this.px[0], this.px[1], halton(i, 11) - 0.5, halton(i, 13) - 0.5, this.px[0], this.px[1]);
    this.renderer.setRenderTarget(this.shot);
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    this.camera.clearViewOffset();
    this.passes.add.uniforms.t.value = this.shot.texture;
    this.passes.add.uniforms.px.value.set(1 / this.px[0], 1 / this.px[1]);
    this.draw(this.passes.add, this.sum);
    this.n = i;
    return i < this.samples;
  }
  show() {
    const t = Math.min(1, this.n / Math.min(18, this.samples));
    const k = this.n ? t * t * (3 - 2 * t) : 0;
    const n = Math.max(1, this.n);
    const { bright, blur, out } = this.passes;
    const [w, h] = this.px;
    Object.assign(bright.uniforms, { t: { value: this.sum.texture }, o: { value: this.live.texture }, n: { value: n }, k: { value: k } });
    bright.uniforms.px.value.set(1 / w, 1 / h);
    this.draw(bright, this.blur[0]);
    const go = (from, to, x, y) => {
      blur.uniforms.t.value = from.texture;
      blur.uniforms.d.value.set(x, y);
      this.draw(blur, to);
    };
    const [a, b, c, d] = this.blur;
    go(a, b, 1 / a.width, 0);
    go(b, a, 0, 1 / a.height);
    go(a, d, 1.2 / a.width, 0);
    go(d, c, 0, 1.2 / c.height);
    go(c, d, 1.6 / c.width, 0);
    go(d, c, 0, 1.6 / c.height);
    Object.assign(out.uniforms, { t: { value: this.sum.texture }, o: { value: this.live.texture }, b0: { value: a.texture }, b1: { value: c.texture }, n: { value: n }, k: { value: k }, e: { value: this.mood.exposure ?? 1 }, g: { value: this.mood.bloom ?? 0.5 } });
    this.draw(out, null);
  }

  // ---- the camera ----------------------------------------------------------------

  /** Where to stand to have all the points in the frame. */
  fit(points, az, el, room = 0.92, shift = [0, 0]) {
    const cam = this.camera.clone();
    cam.clearViewOffset();
    const at = new Vector3();
    for (const p of points) at.addScaledVector(p, 1 / points.length);
    const view = { at, dist: 20, az, el };
    const q = new Vector3();
    for (let k = 0; k < 14; k++) {
      place(cam, view);
      let [x0, x1, y0, y1] = [9, -9, 9, -9];
      for (const p of points) {
        q.copy(p).project(cam);
        [x0, x1, y0, y1] = [Math.min(x0, q.x), Math.max(x1, q.x), Math.min(y0, q.y), Math.max(y1, q.y)];
      }
      const half = Math.tan((FOV * Math.PI) / 360) * view.dist;
      const [r, u] = [new Vector3().setFromMatrixColumn(cam.matrixWorld, 0), new Vector3().setFromMatrixColumn(cam.matrixWorld, 1)];
      at.addScaledVector(r, ((x0 + x1) / 2 - shift[0]) * half * cam.aspect).addScaledVector(u, ((y0 + y1) / 2 - shift[1]) * half);
      view.dist = Math.max(0.6, view.dist * Math.max((x1 - x0) / 2, (y1 - y0) / 2) / room);
    }
    return view;
  }
  setView(v) {
    place(this.camera, v);
    this.camera.near = Math.max(0.1, v.dist - this.bounds.r * 2.4);
    this.camera.far = v.dist + this.bounds.r * 2.6;
    this.camera.updateProjectionMatrix();
  }
  dispose() {
    for (const t of [this.shot, this.live, this.sum, ...this.blur, this.env]) t?.dispose();
    for (const p of Object.values(this.passes)) p.dispose();
    this.sun.shadow.dispose();
    this.sky.shadow.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}

function place(cam, { at, dist, az, el }) {
  cam.position.set(at.x + dist * Math.cos(el) * Math.sin(az), at.y + dist * Math.sin(el), at.z + dist * Math.cos(el) * Math.cos(az));
  cam.lookAt(at);
  cam.updateMatrixWorld();
  cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
}

const DIRS = [];
for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) if (x || y || z) DIRS.push(new Vector3(x, y, z).normalize());
/** The outermost points of what is in a group. */
export function rim(group) {
  const best = DIRS.map(() => ({ d: -Infinity, p: new Vector3() }));
  const q = new Vector3();
  group.updateMatrixWorld(true);
  group.traverse((o) => {
    if (!o.isMesh || o.material.name === "halo") return;
    const p = o.geometry.getAttribute("position");
    const step = Math.max(1, Math.floor(p.count / 60000));
    for (let i = 0; i < p.count; i += step) {
      q.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      DIRS.forEach((d, k) => {
        const v = q.dot(d);
        if (v > best[k].d) (best[k].d = v), best[k].p.copy(q);
      });
    }
  });
  return best.filter((b) => b.d > -Infinity).map((b) => b.p);
}
export const boxOf = (groups) => {
  const b = new Box3();
  for (const g of groups) b.expandByObject(g);
  return b;
};

