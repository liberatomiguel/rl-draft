/**
 * The garage's 3D engine as the game uses it: the bundle in `public/garage/`
 * (three.js, fetched the first time a car is shown), who may draw at the
 * moment (one WebGL context a page), and the pictures made with it.
 */

import manifest from "../../../public/garage/manifest.json";
import { orgLogoSrc } from "@/lib/assets";
import type { CarLook, CreateGarage, GarageHandle, GarageOptions, PaintSkin, Spin, Thumb } from "./config";

const BASE = "/garage/";

function once<T>(load: () => Promise<T>): () => Promise<T> {
  let pending: Promise<T> | null = null;
  return () =>
    (pending ??= load().catch((err: unknown) => {
      pending = null; // a failed fetch is tried again on the next call
      throw err;
    }));
}
const ENGINE_URL = `${BASE}${manifest.engine}`;
const SKIN_URL = `${BASE}${manifest.skin}`;
export const loadGarage = once(async () => ((await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ ENGINE_URL)) as { createGarage: CreateGarage }).createGarage);
const loadSkin = once(async () => ((await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ SKIN_URL)) as { paintSkin: PaintSkin }).paintSkin);

/** What every stage is made with. */
export function garageOptions(): Pick<GarageOptions, "modelUrl" | "logoUrl" | "lite"> {
  return { modelUrl: (name) => `${BASE}${manifest.models[name]}`, logoUrl, lite: small() };
}
const logoUrl = (org: string) => orgLogoSrc(org, 88);
const small = () => window.matchMedia("(pointer: coarse), (max-width: 767px)").matches || document.documentElement.classList.contains("lite-fx");

let supported: boolean | null = null;
/** Can this browser draw the car (WebGL 2)? Asked once. */
export function garageSupported(): boolean {
  if (supported === null) {
    const gl = document.createElement("canvas").getContext("webgl2");
    supported = gl !== null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return supported;
}

// ---- who draws ------------------------------------------------------------------

const listeners = new Set<() => void>();
export function watchGarage(cb: () => void): () => void {
  listeners.add(cb);
  return () => void listeners.delete(cb);
}
const changed = () => listeners.forEach((cb) => cb());

/** The stages on the page; the last one to come draws, the others show their picture. */
const stages: symbol[] = [];
export function enterStage(id: symbol): () => void {
  stages.push(id);
  changed();
  return () => {
    stages.splice(stages.indexOf(id), 1);
    changed();
    void makePictures();
  };
}
export const drawsNow = (id: symbol): boolean => stages[stages.length - 1] === id;

// ---- the one engine -----------------------------------------------------------------

/**
 * The bare car's engine is built once and moved to the screen that shows a car. Building one compiles its shaders and
 * reads its models on the page's own thread: up to a second and more, and every screen with a car used to pay it, so
 * the next press waited (v2.4.22). Out of a screen it sleeps out of sight, and goes away when no car comes for a while.
 */
interface Shared {
  host: HTMLDivElement;
  handle: GarageHandle;
}
let shared: Promise<Shared> | null = null;
let resting: ReturnType<typeof setTimeout> | undefined;
const REST_MS = { full: 300_000, lite: 20_000 };
const PARKED = (w: number, h: number) => `position:fixed;left:-9999px;top:0;width:${w}px;height:${h}px;pointer-events:none`;

function sharedEngine(look: CarLook): Promise<Shared> {
  clearTimeout(resting);
  return (shared ??= loadGarage()
    .then((create) => {
      const host = document.createElement("div");
      host.style.cssText = PARKED(WIDTH, Math.round(WIDTH / ASPECT));
      document.body.append(host);
      return { host, handle: create(host, { ...garageOptions(), look, bare: true, spin: "sway", wheelZoom: false }) };
    })
    .catch((err: unknown) => {
      shared = null;
      throw err;
    }));
}
/** Off the screen, asleep, until the next car or until it has waited too long. */
function rest(it: Shared): void {
  it.host.style.cssText = PARKED(WIDTH, Math.round(WIDTH / ASPECT));
  document.body.append(it.host);
  clearTimeout(resting);
  resting = setTimeout(dropEngine, small() ? REST_MS.lite : REST_MS.full);
}
/** The whole garage comes with an engine of its own: a small device has no memory for both. */
export function makeRoom(): void {
  if (small()) dropEngine();
}
/** Let the parked engine go. */
function dropEngine(): void {
  clearTimeout(resting);
  const it = shared;
  shared = null;
  void it?.then(({ host, handle }) => {
    handle.dispose();
    host.remove();
  }, () => {});
}

export interface Lent {
  handle: GarageHandle;
  giveBack: () => void;
}
/** The engine, in `el`, already showing this look. Null when the screen went away meanwhile (`gone`). */
export async function lendEngine(el: HTMLElement, o: { look: () => CarLook; spin: Spin; reducedMotion: boolean }, gone: () => boolean): Promise<Lent | null> {
  const it = await sharedEngine(o.look());
  if (gone()) {
    if (!stages.length) rest(it);
    return null;
  }
  const first = o.look();
  if (it.host.parentElement === document.body && !pictureOf(first)) {
    // While it is still parked at its full size: a small stage gives a small picture, blurred on a cover.
    const still = await it.handle.still(first);
    if (still.width >= SHARP) keep(first, still);
  }
  if (gone()) {
    if (!stages.length) rest(it);
    return null;
  }
  it.host.style.cssText = "position:absolute;inset:0";
  el.append(it.host);
  it.handle.setReducedMotion(o.reducedMotion);
  it.handle.setSpin(o.spin);
  // Another car may still be on it: this one is drawn before it is shown.
  let look = o.look();
  let drawn = await it.handle.still(look);
  while (!gone() && look !== o.look()) {
    look = o.look();
    drawn = await it.handle.still(look);
  }
  const giveBack = () => {
    // The next screen may have it already.
    if (it.host.parentElement === el) rest(it);
  };
  if (gone()) {
    giveBack();
    return null;
  }
  if (!pictureOf(look)) {
    if (drawn.width >= SHARP) keep(look, drawn);
    // Too small to keep: drawn once at its full size when the engine is free.
    else wanted.set(pictureKey(look), look);
  }
  return { handle: it.handle, giveBack };
}

// ---- pictures ---------------------------------------------------------------------

/** The bare car's own shape (`BARE_VIEW` of the engine): a picture this wide shows it exactly as the stage does. */
const ASPECT = 2.9 / 1.68;
const WIDTH = 960;
/** The narrowest picture worth keeping: the other places show it larger. */
const SHARP = 480;
const STORE = "rocket-draft:car-pictures";
/** Pictures kept for the next page load. */
const KEPT = 3;

/** What of a look the picture shows. */
const pictureKey = (l: CarLook): string => JSON.stringify([manifest.engine, l.car, l.primary, l.secondary, l.finish, l.decal, l.wheels, l.wheelColor, l.decal.startsWith("club:") ? l.club : null]);

let pictures: Map<string, string> | null = null;
function all(): Map<string, string> {
  if (!pictures) {
    try {
      pictures = new Map(JSON.parse(sessionStorage.getItem(STORE) ?? "[]") as [string, string][]);
    } catch {
      pictures = new Map();
    }
  }
  return pictures;
}
/** The car as a picture, if there is one yet. */
export const pictureOf = (look: CarLook): string | null => all().get(pictureKey(look)) ?? null;

function keep(look: CarLook, from: HTMLCanvasElement): void {
  // A stage has any shape: the car is in the middle of it.
  const w = Math.min(from.width, from.height * ASPECT);
  const out = document.createElement("canvas");
  out.width = Math.round(Math.min(WIDTH, w));
  out.height = Math.round(out.width / ASPECT);
  out.getContext("2d")!.drawImage(from, (from.width - w) / 2, (from.height - w / ASPECT) / 2, w, w / ASPECT, 0, 0, out.width, out.height);
  const url = out.toDataURL("image/webp", 0.9);
  all().set(pictureKey(look), url);
  void store(pictureKey(look), url);
  try {
    // Only what this tab drew: an address made from the device's copy dies with the page.
    sessionStorage.setItem(STORE, JSON.stringify([...all()].filter(([, u]) => u.startsWith("data:")).slice(-KEPT)));
  } catch {
    // Full or refused: it stays in memory.
  }
  changed();
}

// The next visits find the picture on the device: the home shows the car without starting the 3D.
const DISK = "rocket-draft-cars-2"; // 2: the first one kept small pictures (v2.4.22)
const diskUrl = (key: string) => `/garage/picture?look=${encodeURIComponent(key)}`;
async function store(key: string, url: string): Promise<void> {
  try {
    const disk = await caches.open(DISK);
    const blob = await (await fetch(url)).blob();
    await disk.delete(diskUrl(key)); // the last one drawn is the last in the list
    await disk.put(diskUrl(key), new Response(blob, { headers: { "content-type": blob.type } }));
    const kept = await disk.keys();
    for (const old of kept.slice(0, -KEPT)) await disk.delete(old);
  } catch {
    // Refused or full: the next visit draws it again.
  }
}
/** Bring a kept picture back; false when there is none. */
async function restore(key: string): Promise<boolean> {
  try {
    const found = await (await caches.open(DISK)).match(diskUrl(key));
    if (!found) return false;
    if (!all().has(key)) {
      all().set(key, URL.createObjectURL(await found.blob()));
      changed();
    }
    return true;
  } catch {
    return false;
  }
}

/** Looks somebody shows and nobody has drawn. */
const wanted = new Map<string, CarLook>();
/** How many places on the page show each: one of them going away does not drop it for the others. */
const askers = new Map<string, number>();
let making = false;
export function wantPicture(look: CarLook): () => void {
  const key = pictureKey(look);
  if (all().has(key)) return () => {};
  wanted.set(key, look);
  askers.set(key, (askers.get(key) ?? 0) + 1);
  // A stage that comes with the same screen draws it on its way.
  let t: ReturnType<typeof setTimeout> | undefined;
  let gone = false;
  void restore(key).then((found) => {
    if (found) wanted.delete(key);
    if (found || gone) return;
    t = setTimeout(() => {
      void makePictures();
      // Beside a stage that shows another car, once that one is up (PC91).
      t = setTimeout(() => void makePictures(true), 1600);
    }, 400);
  });
  return () => {
    gone = true;
    clearTimeout(t);
    const left = (askers.get(key) ?? 1) - 1;
    if (left > 0) return void askers.set(key, left);
    askers.delete(key);
    wanted.delete(key);
  };
}

/** Out of sight: on the one engine while no stage has it, else on one of its own that goes away at once. */
async function makePictures(beside = false): Promise<void> {
  if (making || !wanted.size || (stages.length && !beside) || !garageSupported()) return;
  making = true;
  const host = document.createElement("div");
  host.style.cssText = PARKED(WIDTH, Math.round(WIDTH / ASPECT));
  let handle: GarageHandle | null = null;
  try {
    const create = await loadGarage();
    for (const [key, look] of wanted) {
      if (stages.length && !beside) break;
      if (!all().has(key)) {
        if (stages.length) {
          if (!handle) document.body.append(host);
          handle ??= create(host, { ...garageOptions(), look, bare: true, reducedMotion: true, maxDpr: 1 });
          keep(look, await handle.still(look));
        } else {
          const it = await sharedEngine(look);
          const drawn = await it.handle.still(look);
          // A screen took it meanwhile, with a car of its own: this one waits.
          if (stages.length) break;
          if (it.host.parentElement === document.body) keep(look, drawn);
          rest(it);
        }
      }
      wanted.delete(key);
    }
  } catch {
    // No picture: the screen keeps its empty place.
    wanted.clear();
  } finally {
    handle?.dispose();
    host.remove();
    making = false;
  }
}

// ---- the shop's pictures --------------------------------------------------------------

const thumbs = new Map<string, HTMLCanvasElement>();
/** What of the car an item's picture shows. */
function thumbKey(look: CarLook, t: Thumb): string {
  const paint = [look.primary, look.secondary, look.finish];
  const shown =
    t.kind === "wheels" ? [look.wheelColor]
    : t.kind === "goal" ? [look.goalColor]
    : t.kind === "boost" ? [look.boostColor, look.car, look.decal, look.wheels, look.wheelColor, ...paint]
    : t.kind === "car" ? [look.decal, look.wheels, look.wheelColor, ...paint]
    : t.kind === "finish" ? [look.car, look.decal, look.primary, look.secondary]
    : [look.car, look.wheels, look.wheelColor, look.finish, ...(t.id.includes(":") ? [] : paint)];
  return JSON.stringify([t.kind, t.id, shown, look.club]);
}
/** An item's render on a canvas, from memory when it was drawn before. */
export function drawThumb(handle: GarageHandle, look: CarLook, t: Thumb, target: HTMLCanvasElement): void {
  const key = thumbKey(look, t);
  const kept = thumbs.get(key);
  const ctx = target.getContext("2d")!;
  if (kept) {
    ctx.clearRect(0, 0, target.width, target.height);
    ctx.drawImage(kept, 0, 0, target.width, target.height);
    return;
  }
  handle.thumb(target, t, () => {
    const copy = document.createElement("canvas");
    copy.width = target.width;
    copy.height = target.height;
    copy.getContext("2d")!.drawImage(target, 0, 0);
    if (thumbs.size > 160) thumbs.delete(thumbs.keys().next().value!);
    thumbs.set(key, copy);
  });
}

// ---- the match ------------------------------------------------------------------------

const painted = new Map<string, Promise<HTMLCanvasElement>>();
/** Six cars and the next game's few. */
const PAINTED = 9;
/** One after the other: a livery is a big canvas and the page is starting a match. */
let queue: Promise<unknown> = Promise.resolve();
/** A car's livery on the kit's atlas, which the match viewer's cars share. `mine`: seen from behind the whole game, so twice as sharp on a big screen. */
export function liveryCanvas(look: CarLook, mine = false): Promise<HTMLCanvasElement> {
  const key = `${mine}${pictureKey(look)}`;
  const kept = painted.get(key);
  if (kept) return kept;
  const canvas = queue.then(loadSkin).then((paint) => paint(look, { size: mine && !small() ? 2048 : 1024, logoUrl }));
  queue = canvas.catch(() => painted.delete(key));
  if (painted.size >= PAINTED) painted.delete(painted.keys().next().value!);
  painted.set(key, canvas);
  return canvas;
}
