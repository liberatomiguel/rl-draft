/**
 * v2.2.16 (FEATURES.matchViewer): the match viewer bundle, as the game sees it.
 *
 * The viewer is built in its own repo (rocket-draft-match-viewer, `node tools/build-embed.mjs --out
 * public/match-viewer`) into content-hashed files: the stage (three.js and the renderer, ~205 KB gzip),
 * the simulation's worker (~126 KB gzip) and four car and ball models. Nothing of it is in the game's
 * chunks: it is fetched the first time a series is watched, and the browser keeps it. The simulation runs
 * in the worker, so the page's main thread only draws.
 *
 * The types below mirror the bundle's `embed/index.ts` (its public contract).
 */

import manifest from "../../../../public/match-viewer/manifest.json";
import type { ViewerScript } from "@/engine/career/viewerScript";
import type { BoostId, FinishId, GoalId, WheelId } from "@/lib/garage/config";

const BASE = "/match-viewer/";

export const VIEWER_WORKER_URL = `${BASE}${manifest.worker}`;
const VIEWER_URL = `${BASE}${manifest.viewer}`;

export type ViewerMode = "full" | "highlights";
/**
 * "player": Rocket League's own camera behind one car (`setPlayer`); the player career's only view.
 * "director": the same camera, cutting to the car that matters (bundles from 0.10).
 */
export type ViewerStyle = "3d" | "tactical" | "player" | "director";
export type ViewerLayout = "wide" | "vertical";

export interface ViewerHudWords {
  goal: string;
  shot: string;
  save: string;
  epicSave: string;
  demo: string;
  replay: string;
  assist: (name: string) => string;
}

export interface ViewerState {
  time: number;
  /** Regulation seconds LEFT, or overtime seconds PLAYED (`overtime`). */
  clock: number;
  overtime: boolean;
  /** Viewer team 0 first (the user's side is team 1). */
  score: [number, number];
  phase: number;
  buffering: boolean;
  ready: boolean;
  progress: number;
  replay: boolean;
  clip: number;
  clips: number;
  over: boolean;
  started: boolean;
  /** Seconds of the game on the timeline, and the car the camera rides behind (-1: none). */
  duration?: number;
  watching?: number;
}

export interface ViewerMark {
  t: number;
  clock: number;
  overtime: boolean;
  kind: "goal" | "save";
  team: 0 | 1;
  car: number;
}

export interface RlLine {
  car: number;
  team: 0 | 1;
  roster: number;
  score: number;
  goals: number;
  assists: number;
  saves: number;
  shots: number;
  demos: number;
  touches: number;
  clears: number;
  centers: number;
  epicSaves: number;
}

export interface RlTeamLine {
  score: number;
  goals: number;
  assists: number;
  saves: number;
  shots: number;
  demos: number;
  touches: number;
  possession: number;
}

export interface RlBox {
  players: RlLine[];
  teams: [RlTeamLine, RlTeamLine];
  mvp: number;
}

/** v2.2.4 (bundle 0.8.2): one car at the moment on screen, for the broadcast's player panels. */
export interface ViewerCar {
  /** 0..100. */
  boost: number;
  boosting: boolean;
  supersonic: boolean;
  demolished: boolean;
  /** Nobody plays in this slot (2v2, 1v1). */
  absent?: boolean;
}

/** One goal of a finished game, for its video (bundles from 0.21). */
export interface ViewerClipGoal {
  /** Recording seconds. */
  t: number;
  team: 0 | 1;
  teamName: string;
  car: number;
  scorer: string;
  assist: string;
  /** Regulation seconds left, or overtime seconds played. */
  clock: number;
  overtime: boolean;
  /** [blue side, orange side], after the goal. */
  score: [number, number];
}

/** A finished game held for its videos; it stays good after the stage moves on. The rest is the bundle's own. */
export interface ViewerClipSource {
  goals: ViewerClipGoal[];
}

export interface ViewerClipOptions {
  /** The address written on the video. */
  brand?: string;
  canvas?: HTMLCanvasElement;
  onProgress?: (share: number) => void;
  signal?: AbortSignal;
}

export interface ViewerClip {
  blob: Blob;
  ext: "mp4" | "webm";
}

/** A car that wears a livery of its own, in place of its team's. */
export interface ViewerSkin {
  /** 0..2 blue's roster, 3..5 orange's. */
  car: number;
  /** The body he drives, whatever the script says. */
  body?: "octane" | "fennec" | "dominus";
  /** The kit's shared UV atlas, painted: a canvas or the URL of a picture. */
  livery: string | HTMLCanvasElement;
  finish?: FinishId;
  /** The garage's items and the colour of each, null for the item's own (bundles from 0.19). Left out: the stage's wheels, its gold boost, the team's explosion. */
  wheels?: WheelId;
  wheelColor?: string | null;
  boost?: BoostId;
  boostColor?: string | null;
  goal?: GoalId;
  goalColor?: string | null;
}

export interface MatchViewerInstance {
  load(script: ViewerScript, mode?: ViewerMode, arena?: number): void;
  setMode(mode: ViewerMode): void;
  setSpeed(speed: number): void;
  setPaused(paused: boolean): void;
  setView(style: ViewerStyle, layout: ViewerLayout): void;
  setBottomTeam(team: 0 | 1): void;
  setArena(i: number): void;
  setWords(words: Partial<ViewerHudWords>): void;
  box(until?: number): RlBox;
  marks(until?: number): ViewerMark[];
  readonly duration: number;
  readonly ready: boolean;
  readonly finished: boolean;
  state(): ViewerState;
  onState(f: (s: ViewerState) => void): () => void;
  onEnd(f: () => void): () => void;
  onError(f: (message: string) => void): () => void;
  skipToEnd(): void;
  /** The whole game again from its kickoff, with a timeline on the stage to seek (bundles from 0.8). */
  rewatch?(): void;
  /** The six cars at the moment on screen, blue's three then orange's (bundles from 0.8.2). */
  cars?(): ViewerCar[];
  /** Skip the goal replays from now on, or show them again (bundles from 0.8.2). */
  setSkipReplays?(on: boolean): void;
  /** The car the "player" view rides behind: 0..2 blue's roster, 3..5 orange's. */
  setPlayer?(car: number): void;
  /** The cars with a livery of their own, for this game and the next ones; the list replaces the last one. */
  setSkins?(skins: readonly ViewerSkin[]): void;
  /** The picture to a moment of the recording. */
  seek?(t: number): void;
  /** The game on the stage, for videos of its goals: null until it is all simulated (bundles from 0.21). */
  clipSource?(): ViewerClipSource | null;
  dispose(): void;
}

export interface ViewerOptions {
  workerUrl: string;
  arena?: number;
  words?: Partial<ViewerHudWords>;
  fonts?: { text?: string; display?: string };
  board?: boolean;
  maxDpr?: number;
  /** v2.2.4 (0.8.2): the side colours, [blue side, orange side]; fixed for the stage's life. */
  teams?: readonly [string, string];
  /** v2.2.4 (0.8.2): the page draws the broadcast HUD over the stage (no feed; the replay tag at `--mv-page-top`). */
  pageHud?: boolean;
  /** v2.2.4 (0.8.2): goal replays skipped from the start. */
  skipReplays?: boolean;
  /** The car the "player" view rides behind (0..5). */
  player?: number;
  /** Cars with a livery of their own. */
  skins?: readonly ViewerSkin[];
}

export interface ViewerModule {
  MatchViewer: new (host: HTMLElement, opts: ViewerOptions) => MatchViewerInstance;
  ARENA_THEMES: readonly string[];
  /** Simulates a game before a stage asks for it (absent from bundles before 0.5). */
  preloadMatch?: (script: ViewerScript, workerUrl: string) => void;
  /** The goal at recording second `at` as a video (bundles from 0.21). */
  recordClip?: (source: ViewerClipSource, at: number, opts?: ViewerClipOptions) => Promise<ViewerClip>;
}

/** Can this browser write a video of the stage (the bundle's own check, without fetching it)? */
export function clipsSupported(): boolean {
  if (typeof MediaRecorder === "undefined" || typeof HTMLCanvasElement === "undefined") return false;
  return "captureStream" in HTMLCanvasElement.prototype;
}

let pending: Promise<ViewerModule> | null = null;

/** The bundle, fetched once (a failed fetch is tried again on the next call). */
export function loadMatchViewer(): Promise<ViewerModule> {
  pending ??= (import(/* webpackIgnore: true */ /* turbopackIgnore: true */ VIEWER_URL) as Promise<ViewerModule>).catch((err: unknown) => {
    pending = null;
    throw err;
  });
  return pending;
}

/**
 * The game the page expects next, simulated ahead (the bundle keeps one): a stage that loads the same script
 * then starts at once instead of waiting for the simulation's first piece (viewerPreview.ts).
 */
export function preloadViewerGame(script: ViewerScript): void {
  if (!viewerSupported()) return;
  loadMatchViewer()
    .then((mod) => mod.preloadMatch?.(script, VIEWER_WORKER_URL))
    .catch(() => {});
}

/** The bundle and its worker in the browser's cache, for a match that starts soon after a screen without one. */
export function warmMatchViewer(): void {
  if (!viewerSupported()) return;
  loadMatchViewer().catch(() => {});
  fetch(VIEWER_WORKER_URL).catch(() => {});
}

let supported: boolean | null = null;

/** Can this browser draw the stage at all (WebGL 2, which three.js needs, and workers)? Asked once. */
export function viewerSupported(): boolean {
  if (typeof window === "undefined" || typeof Worker === "undefined") return false;
  if (supported === null) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      supported = Boolean(gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      supported = false;
    }
  }
  return supported;
}
