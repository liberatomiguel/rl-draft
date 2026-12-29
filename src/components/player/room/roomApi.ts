/**
 * Player Career: the door to the room's 3D engine (`public/room`, built from `labs/room`) and to the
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
  /** 1 to 8: what his years leave on the walls, whatever he buys. */
  chapter: number;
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
}

export const SCREEN_SRC = BASE + manifest.screen;

/** The picture of a thing by itself: a level of it, or the thing when it has none. */
export function artSrc(id: string, level?: number): string | null {
  const file = ART[level === undefined ? id : `${id}-${level}`] ?? ART[id];
  return file ? BASE + file : null;
}

let pending: Promise<RoomModule> | null = null;
export function loadRoom(): Promise<RoomModule> {
  // The engine asks for it once it runs: by then it is here.
  if (!pending) Object.assign(new Image(), { crossOrigin: "anonymous", src: SCREEN_SRC });
  pending ??= (import(/* webpackIgnore: true */ /* turbopackIgnore: true */ BASE + manifest.engine) as Promise<RoomModule>).catch((err: unknown) => {
    pending = null;
    throw err;
  });
  return pending;
}

let prepared = false;
/** On the screens that lead to the room: its files go to the browser's cache while nothing else is asked for. */
export function prepareRoom(home: number): () => void {
  const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (prepared || pending || saving) return () => {};
  const packs: Record<string, string | undefined> = manifest.packs;
  const t = setTimeout(() => {
    prepared = true;
    for (const file of [manifest.engine, manifest.screen, packs.base, packs[`home${home}`]])
      if (file) fetch(BASE + file, { priority: "low" }).then((r) => r.arrayBuffer()).catch(() => {});
  }, 2500);
  return () => clearTimeout(t);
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
