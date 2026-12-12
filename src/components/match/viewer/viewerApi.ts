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

const BASE = "/match-viewer/";

export const VIEWER_VERSION: string = manifest.version;
export const VIEWER_WORKER_URL = `${BASE}${manifest.worker}`;
const VIEWER_URL = `${BASE}${manifest.viewer}`;

/** The viewer's arenas (its ARENA_THEMES; an index wraps). A series plays them in VIEWER_MAP_ORDER (viewerScript.ts). */
export const VIEWER_ARENAS = 7;

export type ViewerMode = "full" | "highlights";
export type ViewerStyle = "3d" | "tactical";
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
}

export interface ViewerModule {
  MatchViewer: new (host: HTMLElement, opts: ViewerOptions) => MatchViewerInstance;
  ARENA_THEMES: readonly string[];
  /** Simulates a game before a stage asks for it (absent from bundles before 0.5). */
  preloadMatch?: (script: ViewerScript, workerUrl: string) => void;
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
