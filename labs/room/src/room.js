/* eslint-disable @typescript-eslint/no-unused-expressions -- short forms: `a && b()`, `x ? a() : b()` */
/** The live room: his home with what he owns, a camera that rests on things, and a click on each. */

import { Box3, Group, Raycaster, Vector2, Vector3 } from "three";
import { packs } from "./packs.js";
import { center, CENTERS } from "./center.js";
import { context } from "./context.js";
import { decor } from "./decor.js";
import { box, cyl, dropShapes, far } from "./geo.js";
import { dropQuilts, HOMES, left, plot } from "./homes.js";
import { Bench, dropKit } from "./kit.js";
import { arcade, bowlAndBone, cabinet, comet, dog, gym, onShelf, posters, sofa, spa } from "./lux.js";
import { shelf, strip } from "./props.js";
import { boom, camera, chair, DESKS, desk, desktop, foam, net, onAir, ringLight, softbox, spots, tripod, webcam } from "./setup.js";
import { dropSkins, skin } from "./skin.js";
import { boxOf, rim, Stage } from "./stage.js";
import { car, jet, sports, yacht } from "./vehicles.js";

const DESK = ["chair", "monitor", "pc", "controller", "net", "screen2", "studio"];
const LUX = ["poster", "lights", "sofa", "dog", "arcade", "gym", "car", "trophies", "sports", "spa", "jet", "yacht"];
export const THINGS = new Set([...DESK, "center", ...LUX]);
const FREE = [2.35, 2.75, 2.55, 2.75, 3.1, 3.15];
const VIEW = { az: Math.PI / 4, el: 0.56 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const clean = (s) => {
  const g = { controller: 0, monitor: 0, pc: 0, net: 0, screen2: 0, chair: 0, studio: 0, center: 0, home: 0, ...s.gear };
  const max = { controller: 5, monitor: 5, pc: 5, net: 3, screen2: 2, chair: 4, studio: 3, center: 3, home: 5 };
  for (const k in max) g[k] = clamp(Math.round(g[k]) || 0, 0, max[k]);
  return { ...s, gear: g, lux: [...(s.lux ?? [])], titles: { worlds: 0, majors: 0, regionals: 0, others: 0, ...s.titles }, chapter: clamp(Math.round(s.chapter) || 1, 1, 8) };
};

/** What stands in the room, in parts: each has a key, so only what changed is built again. */
export function partsOf(s0) {
  const s = clean(s0);
  const { gear: g, lux, titles, chapter } = s;
  const H = HOMES[g.home];
  const own = (id) => lux.includes(id);
  const look = `${s.color}${s.ink}${s.crest}${s.emblem}`;
  const S = H.slots;
  const out = {};
  const part = (id, key, fn) => (out[id] = { key: `${g.home}|${look}|${key}`, fn });
  const place = ({ at, turn = 0 }, b, fn, k = 1) => b.in(at, turn, fn, k);

  part("shell", "", (b, cx) => H.shell(b, cx));
  if (H.over) {
    const o = { cars: ["car", "sports"].filter(own).length, center: g.center && CENTERS[g.center].w, jet: own("jet"), yacht: H.palms && own("yacht") };
    part("plot", Object.values(o).join(), (b) => far(4, () => plot(b, H, o)));
  }
  part("dress", lux.join(), (b, cx) => H.dress(b, cx, own));
  part("decor", String(chapter), (b, cx) => decor(b, H, chapter, cx, { free: FREE[g.home], index: g.home }));
  const cups = Object.values(titles).join();
  if (own("trophies")) part("trophies", cups, (b, cx) => b.tag("trophies", () => b.in([S.cabinet, 0, 0.02], 0, () => cabinet(b, cx, titles))));
  else if (Object.values(titles).some(Boolean))
    part("shelf", cups, (b, cx) => b.in([S.arcade - 0.02, g.home === 4 ? 2.5 : 2.02, 0.004], 0, () => (shelf(b, 0.74, { d: 0.2 }), b.in([0, 0, 0.11], 0, () => onShelf(b, 0.68, cx, titles, 4)))));
  part("setup", ["controller", "monitor", "pc", "net", "screen2", "chair", "studio"].map((k) => g[k]).join() + s.screen + own("lights"), (b, cx) => setup(b, g, S.desk, H, cx, own("lights")));
  if (g.center) part("center", String(g.center), (b, cx) => b.tag("center", () => b.in([H.w + 1.55, 0, -1.25], 0, () => far(4, () => center(b, g.center, cx)), g.home < 3 ? 0.86 : 1)));
  const thing = (id, fn, key = "") => own(id) && part(id, key, (b, cx) => b.tag(id, () => fn(b, cx)));
  thing("poster", (b, cx) => left(b, S.posters[0], S.posters[1], () => b.in([0, 0, 0.004], 0, () => posters(b, cx), S.posters[2])));
  thing("lights", (b, cx) => {
    b.in([S.desk + 0.08, H.h - 0.42, 0.045 + (S.proud ?? 0)], 0, () => comet(b, cx, 0.82));
    b.in([H.w / 2, H.h - 0.035, 0.03], 0, () => strip(b, H.w - 0.1, cx.accent, { wash: 0.8, power: 0.9 }));
    b.in([0.03, H.h - 0.035, H.d / 2], Math.PI / 2, () => strip(b, H.d - 0.1, cx.accent, { wash: 0.5, power: 0.7 }));
    b.in([S.desk, 0.05, 0.03], 0, () => strip(b, 1.7, cx.accent, { wash: 0.6, down: false }));
    b.light(cx.neon, 1.6, 3.4, [S.desk, H.h - 0.7, 0.7]);
  });
  thing("sofa", (b, cx) => place(S.sofa, b, () => sofa(b, S.sofa.w, cx, { level: g.home })));
  thing("dog", (b, cx) => b.in(S.dog, 0.75, () => (dog(b, cx), b.in([0.5, 0, 0.12], 0, () => bowlAndBone(b, cx)))));
  thing("arcade", (b, cx) => b.in([S.arcade, 0, 0.42], 0, () => arcade(b, cx)));
  thing("gym", (b, cx) => place(S.gym, b, () => gym(b, cx), 0.94));
  thing("spa", (b, cx) => S.spa && b.in(S.spa, 0.5, () => spa(b, cx), 0.9));
  // Outside.
  const front = H.d + (H.front ?? 0);
  const both = own("car") && own("sports");
  if (own("car") || own("sports"))
    part("drive", `${both}`, (b) => {
      const w = both ? 4.5 : 2.4;
      b.add(box(w, 0.14, 4.0, 0.03), "concrete", "#b9b4ab", [-0.35 - w / 2, -0.19, H.d + 1.0]);
      for (let i = 0; i < (both ? 2 : 1); i++) for (const x of [-0.46, -2.52]) b.add(box(0.05, 0.004, 3.5, 0.001, 1), "matte", "#ffffff", [x - i * 2.1, -0.051, H.d + 1.0]);
    });
  thing("car", (b, cx) => b.in([-1.5, -0.05, H.d + 1.0], 0.04, () => car(b, cx), 0.92));
  thing("sports", (b, cx) => b.in([both ? -3.65 : -1.5, -0.05, H.d + 1.0], 0.04, () => sports(b, cx), 0.85), `${both}`);
  thing("jet", (b, cx) => {
    if (g.home < 4) return;
    const x = H.w + 3.1;
    const z = 6.5;
    b.add(box(4.9, 0.14, 6.0, 0.03), "concrete", "#6f7480", [x, -0.21, z]);
    for (let i = 0; i < 5; i++) b.add(box(0.12, 0.004, 0.62, 0.001, 1), "matte", "#ffffff", [x, -0.07, z - 2.4 + i * 1.2]);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.add(cyl(0.05, 0.04, 0.04, 0.008, 16), "glow", "#ffd98a", [x + s * 2.3, -0.07, z - 2.6 + i * 1.3]);
    b.in([x, -0.07, z + 0.05], 0.1, () => far(3, () => jet(b, cx)), 0.72);
  });
  thing("yacht", (b, cx) => {
    if (g.home < 5) return;
    b.add(box(0.75, 0.06, 1.7, 0.01), "boards", "#d9a873", [1.5, -0.2, front + 0.86]);
    for (const x of [1.18, 1.82]) b.add(cyl(0.05, 0.62), "wood", "#8a5c38", [x, -0.62, front + 1.6]);
    b.in([4.5, -0.385, front + 2.45], 0, () => far(3, () => yacht(b, cx)), 0.98);
  });
  return { parts: out, home: H, state: s };
}

function setup(b, g, x, H, cx, lights) {
  const D = DESKS[g.chair];
  const at = spots(g);
  const wall = (H.slots.proud ?? 0) - 0.046;
  b.in([x, 0, 0.05], 0, () => {
    b.tag("chair", () => {
      desk(b, g.chair, cx);
      b.in([0, D.h, 0], 0, () => desktop(b, g, cx));
      b.in([-0.12, 0, D.d + 0.36], Math.PI - 0.35, () => chair(b, g.chair, cx));
    });
    b.tag("net", () => {
      if (g.net === 3) b.in([-D.w / 2 - 0.0 + (g.chair === 4 ? 0.62 : 0.3), 0, 0.24], 0, () => net(b, 3, cx), 0.62);
      else
        b.in([-0.62, 1.52, wall], 0, () => {
          shelf(b, 0.34, { d: 0.2, t: 0.018 });
          b.in([0, 0, 0.11], 0, () => net(b, g.net, cx), 0.72);
        });
    });
    if (g.studio)
      b.tag("studio", () => {
        const L = g.studio;
        b.in([D.w / 2 - 0.42, D.h, 0.06], 0.25, () => boom(b, cx), 1.05);
        b.in([at.mx, D.h + at.top, 0.24], 0, () => webcam(b, cx), 1.2);
        if (L >= 2) b.in([-D.w / 2 - 0.12, 0, D.d + 0.62], 1.9, () => softbox(b, 1.5, 0.46), 0.95);
        if (L === 2) b.in([D.w / 2 + 0.05, 0, D.d + 0.62], -2.2, () => ringLight(b, 1.3), 0.95);
        if (L >= 3) {
          b.in([0.12, lights ? 1.72 : 1.85, wall + 0.004], 0, () => foam(b, 5, 2, cx, 0.27));
          b.in([0.12, lights ? 2.08 : 2.24, wall + 0.002], 0, () => onAir(b));
          b.in([D.w / 2 + 0.12, 0, D.d + 0.72], -2.35, () => (tripod(b, 1.2), b.in([0, 0.88, 0], 0, () => camera(b, cx, true), 1.25)));
        }
      });
  });
}

const DROP = (g) =>
  g.traverse((o) => {
    o.geometry?.dispose();
    if (o.material?.userData?.own) o.material.map?.dispose(), o.material.dispose();
  });

/** The surfaces with a painted texture each home is sure to need: made one by one, before the pieces ask for them. */
const PAINTED = [
  "boards wood cloth fur pile leather",
  "boards wood plaster cloth pile",
  "boards wood brick plaster marble pile cloth fur leather",
  "bones wood plaster pile marble cloth fur",
  "boards wood plaster grass concrete brick cloth pile fur leather",
  "marble wood plaster boards concrete bones cloth pile grass fur leather",
].map((names) => names.split(" "));
/** Lets the page draw and answer before the next piece of work. */
const breath = () =>
  new Promise((ok) => {
    const c = new MessageChannel();
    c.port1.onmessage = () => (c.port1.close(), ok());
    c.port2.postMessage(0);
  });

/** Put the parts of a state on a stage; keeps what did not change. */
export class Room {
  constructor(stage) {
    this.stage = stage;
    this.made = new Map();
    this.seat = 0;
  }
  async set(state, { lamps = 6 } = {}) {
    const seat = ++this.seat;
    const { parts, home, state: s } = partsOf(state);
    const [cx] = await Promise.all([context(state), packs([`home${s.gear.home}`, ...Object.keys(parts)])]);
    // Built aside, a few milliseconds at a time so the page never stops, and put in the room together.
    const ready = [];
    const work = PAINTED[s.gear.home].map((name) => () => skin(name));
    for (const [id, p] of Object.entries(parts)) {
      if (this.made.get(id)?.key === p.key) continue;
      const b = new Bench();
      work.push(() => p.fn(b, cx), () => ready.push([id, p.key, b.done()]));
    }
    let since = performance.now();
    for (const step of work) {
      if (performance.now() - since > 8) {
        await breath();
        since = performance.now();
      }
      if (seat !== this.seat) break;
      step();
    }
    if (seat !== this.seat) {
      for (const [, , g] of ready) DROP(g);
      return cx.drop(), null;
    }
    const fresh = ready.map(([id]) => id);
    for (const [id, m] of this.made) if (parts[id]?.key !== m.key) this.stage.scene.remove(m.g), DROP(m.g), this.made.delete(id);
    for (const [id, key, g] of ready) this.made.set(id, { key, g }), this.stage.scene.add(g);
    this.crops?.push(cx) ?? (this.crops = [cx]);
    // Few lamps, the strongest: each costs on every pixel.
    const all = [];
    for (const { g } of this.made.values()) g.traverse((o) => {
        if (!o.isPointLight) return;
        o.userData.base ??= o.intensity;
        all.push(o);
      });
    all.sort((p, q) => q.userData.base - p.userData.base).forEach((l, i) => ((l.visible = i < lamps), (l.intensity = l.userData.base * (home.lampPower ?? 1) * 0.8)));
    if (this.home !== home) {
      this.home = home;
      this.stage.setMood(home.mood);
      this.stage.setRoof(home.w, home.d, home.h);
    }
    const groups = this.groups();
    this.stage.setBounds(boxOf(groups));
    this.points = rim(new Group().add(...groups.map((g) => g.clone())));
    return fresh;
  }
  groups() {
    return [...this.made.values()].map((m) => m.g);
  }
  things() {
    const out = [];
    for (const g of this.groups()) for (const c of g.children) if (THINGS.has(c.name)) out.push(c);
    return out;
  }
  /** Where to stand for a thing, or for all of it. */
  view(id, az = 0, el = 0) {
    const st = this.stage;
    const names = !id || id === "home" ? null : id === "desk" ? DESK : [id];
    const of = names && this.things().filter((g) => names.includes(g.name));
    if (!of?.length) return st.fit(this.points, VIEW.az + az, VIEW.el + el, 0.955);
    const b = boxOf(of);
    const [c, s] = [b.getCenter(new Vector3()), b.getSize(new Vector3())];
    const k = Math.max(1, 0.9 / Math.max(s.x, s.y, s.z));
    const pts = [];
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) pts.push(new Vector3(c.x + (x * s.x * k) / 2, c.y + (y * s.y * k) / 2, c.z + (z * s.z * k) / 2));
    const out = ["car", "sports", "jet", "yacht", "center", "spa"].includes(id);
    return st.fit(pts, (out ? 0.78 : 0.5) + az, 0.4 + el, id === "desk" ? 0.9 : 0.74);
  }
  dispose() {
    this.seat++;
    for (const { g } of this.made.values()) DROP(g);
    this.crops?.forEach((c) => c.drop());
    this.made.clear();
  }
}

let rooms = 0;
export function createRoom(host, { state, quality = "full", reducedMotion = false, interactive = true, onPick, onReady }) {
  const lite = quality === "lite";
  const canvas = document.createElement("canvas");
  Object.assign(canvas.style, { display: "block", width: "100%", height: "100%", touchAction: "pan-y" });
  host.append(canvas);
  const stage = new Stage(canvas, { lite });
  const room = new Room(stage);
  rooms++;
  let [dead, seen, ready, raf, focus] = [false, true, false, 0, null];
  let view = null;
  let go = null; // the camera's trip
  const turn = { az: 0, el: 0, x: 0, y: 0, tx: 0, ty: 0 };
  let pops = [];
  let dirty = true;
  let rest = 0;

  const size = () => {
    const [w, h] = [host.clientWidth, host.clientHeight];
    if (!w || !h) return false;
    stage.size(w, h, Math.min(window.devicePixelRatio || 1, lite ? 1.75 : 2));
    if (room.points) view = room.view(focus), (go = null);
    dirty = true;
    return true;
  };
  const wake = () => {
    if (!raf && !dead && seen && room.points) raf = requestAnimationFrame(tick);
  };
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const blend = (a, b, t) => ({ at: a.at.clone().lerp(b.at, t), dist: a.dist * Math.pow(b.dist / a.dist, t), az: a.az + (b.az - a.az) * t, el: a.el + (b.el - a.el) * t });

  function tick(now) {
    raf = 0;
    if (dead || !seen || !stage.px) return;
    let moving = dirty;
    dirty = false;
    if (go) {
      go.t0 ??= now;
      const t = clamp((now - go.t0) / 850, 0, 1);
      view = blend(go.from, go.to, ease(t));
      if (t === 1) go = null;
      moving = true;
    }
    const [dx, dy] = [turn.tx - turn.az, turn.ty - turn.el];
    if (Math.abs(dx) + Math.abs(dy) > 0.0006) {
      const k = reducedMotion ? 1 : 0.22;
      turn.az += dx * k;
      turn.el += dy * k;
      moving = true;
    }
    pops = pops.filter((p) => {
      p.t0 ??= now;
      const t = clamp((now - p.t0) / 520, 0, 1);
      const s = t === 1 ? 1 : 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
      p.g.scale.setScalar(Math.max(0.001, s));
      p.g.position.copy(p.at).multiplyScalar(1 - s);
      moving = true;
      return t < 1;
    });
    if (moving) {
      stage.setView({ ...view, az: view.az + turn.az, el: clamp(view.el + turn.el, 0.08, 1.2) });
      stage.move();
      rest = 0;
      raf = requestAnimationFrame(tick);
    } else {
      const more = stage.look();
      if (++rest % (lite ? 3 : 2) === 0 || !more) stage.show();
      if (more) raf = requestAnimationFrame(tick);
    }
    if (!ready) (ready = true), onReady?.();
  }

  async function setState(next, first = false) {
    const was = room.home;
    const fresh = await room.set(next, { lamps: lite ? 3 : 6 });
    if (dead || !fresh) return;
    if (!stage.px && !size()) return;
    if (first) {
      await stage.warm();
      if (dead) return;
    }
    const to = room.view(focus);
    if (first || reducedMotion || !view || was !== room.home) view = to;
    else go = { from: view, to };
    if (!first && !reducedMotion && was === room.home)
      for (const id of fresh) {
        if (["shell", "dress", "decor", "shelf", "setup"].includes(id)) continue;
        const g = room.made.get(id).g;
        const b = new Box3().setFromObject(g);
        const at = b.getCenter(new Vector3());
        at.y = b.min.y;
        pops.push({ g, at });
      }
    dirty = true;
    wake();
  }

  // ---- pointer ----
  const ray = new Raycaster();
  const pick = (e) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), stage.camera);
    const hit = ray.intersectObjects(room.groups(), true).find((h) => h.object.material.name !== "halo" && h.object.material.name !== "glass" && h.object.material.name !== "smoke");
    const id = hit?.object.parent?.name;
    return THINGS.has(id) ? id : null;
  };
  let down = null;
  let hover = 0;
  const on = {
    pointerdown(e) {
      if (e.button) return;
      down = { x: e.clientX, y: e.clientY, az: turn.tx, el: turn.ty, id: e.pointerId, far: false };
    },
    pointermove(e) {
      if (down) {
        const [dx, dy] = [e.clientX - down.x, e.clientY - down.y];
        if (!down.far && Math.hypot(dx, dy) < 5) return;
        if (!down.far) (down.far = true), canvas.setPointerCapture?.(down.id);
        turn.tx = 0.5 * Math.tanh((down.az - (dx / host.clientWidth) * 1.6) / 0.5);
        turn.ty = 0.2 * Math.tanh((down.el + (dy / host.clientHeight) * 0.7) / 0.2);
        wake();
      } else if (interactive && onPick && e.pointerType === "mouse" && e.timeStamp - hover > 70 && !go) {
        hover = e.timeStamp;
        canvas.style.cursor = pick(e) ? "pointer" : "grab";
      }
    },
    pointerup(e) {
      const d = down;
      down = null;
      if (!d || d.far || !interactive || !onPick) return;
      const id = pick(e);
      if (id) onPick(id);
    },
    pointercancel() {
      down = null;
    },
  };
  for (const k in on) canvas.addEventListener(k, on[k]);
  const ro = new ResizeObserver(() => {
    if (!dead && size()) wake();
  });
  ro.observe(host);
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen) wake();
    else if (raf) cancelAnimationFrame(raf), (raf = 0);
  });
  io.observe(host);
  setState(state, true);

  return {
    setState: (s) => setState(s),
    focus(id) {
      const next = !id || id === "home" ? null : id;
      if (next === focus) return;
      focus = next;
      if (!room.points || !stage.px) return;
      const to = room.view(focus);
      turn.tx = turn.ty = 0;
      if (reducedMotion || !view) view = to;
      else go = { from: view, to };
      dirty = true;
      wake();
    },
    dispose() {
      if (dead) return;
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      for (const k in on) canvas.removeEventListener(k, on[k]);
      room.dispose();
      stage.dispose();
      // Shapes and surfaces are shared by every room on the page.
      if (--rooms === 0) dropShapes(), dropSkins(), dropKit(), dropQuilts();
      canvas.remove();
    },
  };
}
