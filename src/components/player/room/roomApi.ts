/**
 * Player Career: the door to the room's 3D engine (`public/room`, built from the rocket-draft-room lab) and to the
 * shop's pictures. three.js stays out of the game's chunks: the engine is fetched the first time a room is on screen.
 */

import manifest from "../../../../public/room/manifest.json";

const BASE = "/room/";
const ART: Record<string, string | undefined> = manifest.art;

/** What the camera can rest on, and what a click in the room gives. `desk` is the whole setup. */
export type RoomThing =
  | "home" | "desk" | "chair" | "monitor" | "pc" | "controller" | "net" | "screen2" | "studio" | "center"
  | "poster" | "lights" | "sofa" | "dog" | "arcade" | "gym" | "car" | "trophies" | "sports" | "spa" | "jet" | "yacht";

export interface RoomState {
  gear: Record<string, number>;
  lux: readonly string[];
  color: string;
  ink: string;
  crest: string | null;
  emblem: string | null;
  screen: string;
  titles: { worlds: number; majors: number; regionals: number; others: number };
}

export interface RoomHandle {
  setState(s: RoomState): Promise<void>;
  focus(id: RoomThing | null): void;
  dispose(): void;
}

interface RoomModule {
  createRoom(
    host: HTMLElement,
    o: { state: RoomState; quality: "full" | "lite"; reducedMotion: boolean; interactive: boolean; onPick?: (id: RoomThing) => void; onReady?: () => void },
  ): RoomHandle;
  still(s: RoomState, w: number, h: number): Promise<Blob | null>;
}

export const SCREEN_SRC = BASE + manifest.screen;

/** The picture of a thing by itself: a level of it, or the thing when it has none. */
export function artSrc(id: string, level?: number): string | null {
  const file = ART[level === undefined ? id : `${id}-${level}`] ?? ART[id];
  return file ? BASE + file : null;
}

let pending: Promise<RoomModule> | null = null;
export function loadRoom(): Promise<RoomModule> {
  pending ??= (import(/* webpackIgnore: true */ /* turbopackIgnore: true */ BASE + manifest.engine) as Promise<RoomModule>).catch((err: unknown) => {
    pending = null;
    throw err;
  });
  return pending;
}

let supported: boolean | null = null;
export function roomSupported(): boolean {
  if (supported === null) {
    const gl = document.createElement("canvas").getContext("webgl2");
    supported = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return supported;
}

export const isPhone = (): boolean => window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;

// ---- his room in one picture ----------------------------------------------------

const STORE = "rocket-draft-room";
const KEEP = 4;
const made = new Map<string, Promise<string | null>>();

async function draw(state: RoomState, key: string): Promise<string | null> {
  const url = `${BASE}still/${key}`;
  const box = await caches?.open(STORE).catch(() => null);
  const had = await box?.match(url);
  if (had) return URL.createObjectURL(await had.blob());
  if (!roomSupported()) return null;
  const blob = await (await loadRoom()).still(state, 1040, 600);
  if (!blob) return null;
  if (box) {
    await box.put(url, new Response(blob));
    const old = await box.keys();
    for (const q of old.slice(0, Math.max(0, old.length - KEEP))) await box.delete(q);
  }
  return URL.createObjectURL(blob);
}

function hash(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/** Drawn once for each look of the room and kept on the device. */
export function roomPicture(state: RoomState): Promise<string | null> {
  const key = hash(manifest.engine + JSON.stringify(state));
  let p = made.get(key);
  if (!p) made.set(key, (p = draw(state, key).catch(() => null)));
  return p;
}
