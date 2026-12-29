/** The shop's pictures: each thing by itself, on nothing. `still(id, level)` draws one; the build asks for all of them. */

import { Bench } from "./kit.js";
import { context } from "./context.js";
import { rim, Stage, boxOf } from "./stage.js";
import { ART } from "./art.js";
import { dropShapes, solids as made } from "./geo.js";
import { partsOf, Room } from "./room.js";

const MOOD = {
  sun: { from: [0.75, 1.15, 0.55], color: "#fff1dd", power: 2.1, size: 0.16 },
  key: { from: [-0.35, 0.9, 1], color: "#dfe9ff", power: 0.9 },
  sky: { color: "#cbd7f5", power: 1.15 },
  bounce: { top: "#dfe6ff", floor: "#e6cfb8", power: 0.4 },
  env: 0.8, exposure: 0.84, bloom: 0.4,
};
export const STATE = { color: "#2f6bff", ink: "#ffffff", crest: null, emblem: null };

export async function still(id, level, { w = 384, h = 384, samples = 96, state = {}, scale = 2 } = {}) {
  const def = ART[id];
  const cx = await context({ ...STATE, ...state });
  const c = document.createElement("canvas");
  const stage = new Stage(c, { samples, keep: true });
  const b = new Bench();
  const o = def(b, level, cx) ?? {};
  const g = b.done();
  stage.scene.add(g);
  stage.setMood({ ...MOOD, ...o.mood });
  if (o.roof) stage.setRoof(...o.roof);
  stage.setBounds(boxOf([g]));
  stage.size(w, h, scale);
  stage.setView(stage.fit(rim(g), o.az ?? 0.6, o.el ?? 0.36, o.room ?? 0.95));
  while (stage.look());
  stage.show();
  const out = document.createElement("canvas");
  [out.width, out.height] = [w, h];
  const x = out.getContext("2d");
  x.imageSmoothingQuality = "high";
  x.drawImage(c, 0, 0, w, h);
  stage.dispose();
  cx.drop();
  return out.toDataURL("image/png");
}

const OWN = ["dog", "car", "sports", "jet"];
/** Every smooth solid of the live rooms, and the part of the room it comes with. Plain arrays, for `pack.mjs`. */
export async function solids(screen) {
  const out = new Map();
  const cx = await context({ ...STATE, screen });
  for (let home = 0; home < 6; home++) {
    const m = (k) => Math.min(k, home);
    const gear = { home, controller: home, monitor: home, pc: home, net: m(3), screen2: m(2), chair: m(4), studio: m(3), center: m(3) };
    for (const [id, p] of Object.entries(partsOf({ ...STATE, screen, gear, lux: home < 5 ? [] : [...OWN, "trophies", "sofa", "arcade", "gym", "spa", "yacht"], chapter: home + 3 }).parts)) {
      dropShapes();
      p.fn(new Bench(), cx);
      for (const [key, g] of made()) {
        const of = (a) => (g.getAttribute(a) ? Array.from(g.getAttribute(a).array) : null);
        const part = OWN.includes(id) ? id : id === "dress" || id === "shell" ? `home${home}` : "base";
        // In more than one home: for all of them.
        if (out.has(key)) out.get(key).part = out.get(key).part === part ? part : "base";
        else out.set(key, { key, part, pos: of("position"), nrm: of("normal"), col: of("color"), idx: Array.from(g.index.array) });
      }
    }
  }
  dropShapes();
  cx.drop();
  return [...out.values()];
}

/** A whole room, at rest. `focus` as in the game. */
export async function scene(state, { w = 900, h = 560, samples = 48, scale = 1, focus = null, mood } = {}) {
  const c = document.createElement("canvas");
  const stage = new Stage(c, { samples, keep: true });
  const room = new Room(stage);
  await room.set({ ...STATE, gear: {}, lux: [], titles: {}, chapter: 1, ...state });
  if (mood) stage.setMood({ ...room.home.mood, ...mood });
  stage.size(w, h, scale);
  stage.setView(room.view(focus));
  while (stage.look());
  stage.show();
  const url = c.toDataURL("image/png");
  room.dispose();
  stage.dispose();
  return url;
}
