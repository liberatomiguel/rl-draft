/**
 * The ten training games and what draws each one.
 *
 * Today they are all `canvas`: a small game of our own (`games/*.ts`) on the
 * engine of `CanvasDrill`. When the 3D viewer brings a drill, its line here
 * becomes `viewer("name in the bundle", <the canvas one>)` and nothing else
 * changes: `ViewerDrill` mounts it, and plays the canvas one where the bundle
 * does not have it or the browser cannot draw it.
 *
 * Whatever draws it, a drill is a component with `DrillProps`: it shows its
 * first frame and says so (`onReady`), starts when `live` turns true, and calls
 * `onDone` once with 0 to 1. The countdown, the grade and the block are the host's.
 *
 * The first six are what he does alone, before he has a team: no other car is
 * on the pitch, not even in the picture. The last four have his mates and opponents.
 */

import type { DrillId } from "@/config/playerCareer";
import type { Make, Pad } from "./game";

export interface DrillProps {
  drill: DrillId;
  /** 1 to 5: the programme's level. */
  level: number;
  /** The variation (PC136). */
  v?: number;
  /** The same seed is the same run. */
  seed: number;
  /** His colour, `#rrggbb`. */
  tone: string;
  /** False during the countdown: the first frame, still. */
  live: boolean;
  /** The first frame is there: the countdown may run. */
  onReady: () => void;
  onDone: (perf: number) => void;
  /** It could not load: the host offers to try again or to train without it. */
  onFail: () => void;
}

export interface CanvasEntry {
  kind: "canvas";
  pad: Pad;
  load: () => Promise<Make>;
}
export interface ViewerEntry {
  kind: "viewer";
  /** The drill's name in the viewer's bundle. */
  name: string;
  /** Played when the bundle has no such drill, or WebGL is missing. */
  fallback: CanvasEntry;
}
export type DrillEntry = CanvasEntry | ViewerEntry;

const canvas = (pad: Pad, load: () => Promise<Make>): CanvasEntry => ({ kind: "canvas", pad, load });
/** The slot for the viewer's own drills. Unused until its bundle exports `createDrill` (see `ViewerDrill`). */
export const viewer = (name: string, fallback: CanvasEntry): ViewerEntry => ({ kind: "viewer", name, fallback });

export const REGISTRY: Record<DrillId, DrillEntry> = {
  combo: canvas("drive", () => import("./games/combo").then((m) => m.combo)),
  aim: canvas("aim", () => import("./games/aim").then((m) => m.aim)),
  reflex: canvas("field", () => import("./games/reflex").then((m) => m.reflex)),
  rings: canvas("one", () => import("./games/rings").then((m) => m.rings)),
  beat: canvas("one", () => import("./games/beat").then((m) => m.beat)),
  dash: canvas("one", () => import("./games/dash").then((m) => m.dash)),
  cover: canvas("field", () => import("./games/cover").then((m) => m.cover)),
  pass: canvas("field", () => import("./games/pass").then((m) => m.pass)),
  nerve: canvas("drive", () => import("./games/nerve").then((m) => m.nerve)),
  spot: canvas("field", () => import("./games/spot").then((m) => m.spot)),
};
/** Seen from above: the field turns on a wide screen, and the arrows with it. */
export const FROM_ABOVE: readonly DrillId[] = ["cover", "pass", "spot"];
