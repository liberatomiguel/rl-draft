"use client";

/**
 * v2.2.16 (FEATURES.matchViewer): the stage. One viewer per mounted stage, kept across the games of a
 * series (a new script reloads it); it is created when the bundle has arrived and disposed (its WebGL
 * context and its worker freed) when the stage leaves the page.
 *
 * The page owns everything around the picture: its scoreboard, controls and numbers read the viewer
 * through `onState` (about 8 times a second) and `apiRef`. Landscape from `MATCH_VIEWER.portraitBelowPx`
 * up, portrait (the vertical camera, the user's side at the bottom) below it.
 */

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { MATCH_VIEWER } from "@/config/balance";
import type { ViewerScript } from "@/engine/career/viewerScript";
import { cx } from "@/lib/util";
import {
  loadMatchViewer,
  VIEWER_WORKER_URL,
  type ViewerClipSource,
  type MatchViewerInstance,
  type RlBox,
  type ViewerCar,
  type ViewerHudWords,
  type ViewerMark,
  type ViewerMode,
  type ViewerSkin,
  type ViewerState,
  type ViewerStyle,
} from "./viewerApi";
import type { PlayTrack } from "@/engine/league/leaguePlayhead";
import { useCopy } from "@/content/copy";
import { useStageFullscreen, type StageFullscreen } from "./useStageFullscreen";

export interface MatchStageApi {
  box(until?: number): RlBox | null;
  marks(until?: number): ViewerMark[];
  /** Seconds of the recording generated so far. */
  duration(): number;
  /** The game again from its kickoff with the stage's timeline; false when the bundle cannot. */
  rewatch(): boolean;
  /** Can the bundle play a game again (`rewatch`)? */
  canRewatch(): boolean;
  /** v2.2.4: the six cars at the moment on screen (empty with an older bundle or before the first frames). */
  cars(): ViewerCar[];
  /**
   * v2.3 friends league: the game's playback once simulated whole (length, highlight clips, goal replays), for a
   * broadcast that every screen plays at the same moment; null before.
   */
  track(): PlayTrack | null;
  /** Seconds of game on screen. */
  time(): number;
  /** Jump to a moment of the game (bundle internals, 0.9.0); false when the bundle cannot. */
  seek(t: number): boolean;
}

/** What a broadcast reads inside the bundle (0.9.0, not in its typed surface): read defensively. */
interface ViewerInternals {
  seek?: (t: number) => void;
  clipsCache?: readonly { from: number; to: number }[];
  renderer?: { replays?: ArrayLike<number> };
}

const WIDE_QUERY = `(min-width: ${MATCH_VIEWER.portraitBelowPx}px)`;

function subscribeWide(onChange: () => void): () => void {
  const mq = window.matchMedia(WIDE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** Landscape stage (the CSS aspect follows the same breakpoint). */
export function useWideStage(): boolean {
  return useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE_QUERY).matches, () => true);
}

/** The page's own type faces, resolved (a canvas cannot read CSS variables). */
function pageFonts(): { text: string; display: string } {
  const text = getComputedStyle(document.body).fontFamily;
  const probe = document.createElement("span");
  probe.className = "display";
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  document.body.appendChild(probe);
  const display = getComputedStyle(probe).fontFamily;
  probe.remove();
  return { text, display };
}

/**
 * The stage in its frame. The frame is what goes full screen and it outlives the stage: a screen that needs a
 * new viewer for each game says so with `stageKey`, and the full screen holds.
 */
export function MatchStage({ stageKey, ...props }: Omit<Parameters<typeof Stage>[0], "screen"> & { stageKey?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const screen = useStageFullscreen(frameRef);
  return (
    <div ref={frameRef} className="stage-frame" data-full={screen.full || undefined} data-idle={screen.idle || undefined}>
      <Stage key={stageKey} screen={screen} {...props} />
    </div>
  );
}

function Stage({
  screen,
  onClipSource,
  script,
  mode,
  speed,
  paused,
  style,
  arena,
  words,
  apiRef,
  onState,
  onEnd,
  onFail,
  loadingLabel,
  bufferingLabel,
  overlay,
  hud,
  teams,
  skipReplays = false,
  player,
  bottomTeam = 1,
  skins,
  className,
}: {
  /** The frame's full screen. */
  screen: StageFullscreen;
  /** The game on the stage once it can give videos of its goals (and again, as it looks, at the whistle). */
  onClipSource?: (source: ViewerClipSource) => void;
  /** The game to play; a new object loads a new game. Null: nothing yet. */
  script: ViewerScript | null;
  mode: ViewerMode;
  speed: number;
  paused: boolean;
  style: ViewerStyle;
  arena: number;
  words: ViewerHudWords;
  apiRef?: RefObject<MatchStageApi | null>;
  onState?: (s: ViewerState) => void;
  onEnd?: () => void;
  onFail?: (message: string) => void;
  /** Shown over the stage until the first frames of a game are in. */
  loadingLabel: ReactNode;
  bufferingLabel: string;
  /** Anything the page lays over the picture (the break between games). */
  overlay?: ReactNode;
  /**
   * v2.2.4: the page's broadcast HUD over the playing picture (the scoreboard, the player panels). Shown once
   * the game has started, under `overlay`; the bundle then drops its feed and puts its replay tag under it.
   */
  hud?: ReactNode;
  /** v2.2.4: the side colours, [blue side, orange side]. Read when the viewer is created: key the stage on it. */
  teams?: readonly [string, string];
  /** v2.2.4: skip the goal replays. */
  skipReplays?: boolean;
  /** The car the "player" view rides behind (0..5). */
  player?: number;
  /** The side that plays from the bottom of the portrait views: the user's, orange unless said. */
  bottomTeam?: 0 | 1;
  /** Cars with a livery of their own (`useMatchSkin`); it may come late. */
  skins?: readonly ViewerSkin[];
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<MatchViewerInstance | null>(null);
  // The mode on screen, for `track` (a broadcast times the clips it plays).
  const modeRef = useRef(mode);
  useEffect(() => {
    modeRef.current = mode;
  });
  const [alive, setAlive] = useState(false);
  const [started, setStarted] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [whole, setWhole] = useState(false);
  const wide = useWideStage();

  // The page's callbacks change every render; the viewer keeps one listener each.
  const cb = useRef({ onState, onEnd, onFail, onClipSource });
  useEffect(() => {
    cb.current = { onState, onEnd, onFail, onClipSource };
  });
  // What has been handed over of the game on the stage: nothing, the game, the game at its whistle.
  const given = useRef<0 | 1 | 2>(0);

  // The viewer: created once the bundle is in, freed with the stage.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let gone = false;
    loadMatchViewer()
      .then((mod) => {
        if (gone) return;
        const v = new mod.MatchViewer(host, {
          workerUrl: VIEWER_WORKER_URL,
          board: false,
          words,
          arena,
          fonts: pageFonts(),
          maxDpr: 2,
          teams,
          pageHud: hud !== undefined,
          skipReplays,
          player,
        });
        viewerRef.current = v;
        v.onState((s) => {
          setStarted(s.started);
          setWhole(s.ready);
          setBuffering(s.buffering && s.started && !s.over);
          cb.current.onState?.(s);
          const due = !s.ready ? 0 : s.over ? 2 : 1;
          if (due > given.current && cb.current.onClipSource) {
            const source = v.clipSource?.();
            if (source) {
              given.current = due;
              cb.current.onClipSource(source);
            }
          }
        });
        v.onEnd(() => cb.current.onEnd?.());
        v.onError((m) => cb.current.onFail?.(m));
        setAlive(true);
      })
      .catch((err: unknown) => {
        if (!gone) cb.current.onFail?.(err instanceof Error ? err.message : String(err));
      });
    return () => {
      gone = true;
      viewerRef.current?.dispose();
      viewerRef.current = null;
      setAlive(false);
    };
    // Created once: words and arena follow through their own effects.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!apiRef) return;
    apiRef.current = {
      box: (until) => viewerRef.current?.box(until) ?? null,
      marks: (until) => viewerRef.current?.marks(until) ?? [],
      duration: () => viewerRef.current?.duration ?? 0,
      rewatch: () => {
        const v = viewerRef.current;
        if (!v?.rewatch) return false;
        v.rewatch();
        return true;
      },
      canRewatch: () => typeof viewerRef.current?.rewatch === "function",
      cars: () => viewerRef.current?.cars?.() ?? [],
      track: () => {
        const v = viewerRef.current;
        if (!v || !v.ready) return null;
        const inside = v as unknown as ViewerInternals;
        const replays = inside.renderer?.replays;
        if (!replays) return null;
        return { duration: v.duration, clips: Array.isArray(inside.clipsCache) ? inside.clipsCache : null, replays };
      },
      time: () => viewerRef.current?.state().time ?? 0,
      seek: (t) => {
        const inside = viewerRef.current as unknown as ViewerInternals | null;
        if (typeof inside?.seek !== "function") return false;
        inside.seek(t);
        return true;
      },
    };
    return () => {
      apiRef.current = null;
    };
  }, [apiRef]);

  // The mode a game was loaded in; a later change switches it on the game on screen (18/12: highlights is a vote).
  const loadedMode = useRef(mode);
  useEffect(() => {
    const v = viewerRef.current;
    if (!alive || !v || loadedMode.current === mode) return;
    const { time, over } = v.state();
    // Highlights need the clip at this moment, and the clips are complete only once the game is simulated whole.
    if (mode === "highlights" && time > 0 && !whole) return;
    loadedMode.current = mode;
    v.setMode(mode);
    // The bundle's setMode goes back to the first clip: a seek to the same moment finds the clip it belongs to.
    if (time > 0 && !over) v.seek?.(time);
  }, [alive, mode, whole]);
  useEffect(() => {
    if (!alive || !script) return;
    // The load reports a game not started yet through onState, so the loading cover comes back.
    loadedMode.current = modeRef.current;
    given.current = 0;
    viewerRef.current?.load(script, modeRef.current, arena);
    // A new script is a new game; the mode and the arena hold for the room.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alive, script]);

  useEffect(() => {
    if (alive) viewerRef.current?.setSpeed(speed);
  }, [alive, speed]);
  useEffect(() => {
    if (alive) viewerRef.current?.setPaused(paused);
  }, [alive, paused]);
  useEffect(() => {
    if (!alive) return;
    viewerRef.current?.setView(style, wide ? "wide" : "vertical");
    viewerRef.current?.setBottomTeam(bottomTeam);
  }, [alive, style, wide, bottomTeam]);
  useEffect(() => {
    if (alive && player !== undefined) viewerRef.current?.setPlayer?.(player);
  }, [alive, player]);
  useEffect(() => {
    if (alive && skins) viewerRef.current?.setSkins?.(skins);
  }, [alive, skins]);
  useEffect(() => {
    if (alive) viewerRef.current?.setWords(words);
  }, [alive, words]);
  useEffect(() => {
    if (alive) viewerRef.current?.setArena(arena);
  }, [alive, arena]);
  useEffect(() => {
    if (alive) viewerRef.current?.setSkipReplays?.(skipReplays);
  }, [alive, skipReplays]);

  const { STAGE_UI } = useCopy();
  return (
    <div
      className={cx(
        "stage @container relative isolate overflow-hidden rounded-[10px] border border-line bg-[#070a11]",
        "aspect-[4/5] sm:aspect-video",
        // The bundle's replay tag sits beside the full screen button.
        screen.supported && "[--mv-page-left:3.5rem]",
        // The bundle's replay tag and 0:30 notice sit under the page's scoreboard (v2.2.4).
        hud !== undefined && "[--mv-page-top:3.5rem] sm:[--mv-page-top:clamp(3rem,6cqw,6rem)]",
        className,
      )}
    >
      <div ref={hostRef} className="absolute inset-0" aria-hidden />
      {!started ? (
        <div className="absolute inset-0 z-10 grid place-items-center bg-[#070a11] px-6 text-center">
          <div className="flex flex-col items-center gap-3">
            {loadingLabel}
            <span className="relative block h-0.5 w-32 overflow-hidden rounded-[1px] bg-line-strong" aria-hidden>
              <span className="stage-load absolute inset-y-0 left-0 w-1/3 bg-orange-bright" />
            </span>
          </div>
        </div>
      ) : null}
      {started && buffering ? (
        <p className="display absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-[6px] border border-line bg-[#070a11]/85 px-3 py-1.5 text-xs font-semibold text-sub">
          {bufferingLabel}
        </p>
      ) : null}
      {started && hud ? <div className="stage-ui">{hud}</div> : null}
      {overlay}
      {screen.supported && (started || screen.full) ? (
        <button
          type="button"
          onClick={screen.toggle}
          aria-label={screen.full ? STAGE_UI.exitFullscreen : STAGE_UI.fullscreen}
          title={screen.full ? STAGE_UI.exitFullscreen : STAGE_UI.fullscreen}
          // Under the page's cards, so none is covered; over them in full screen, where it is the way out on touch.
          className={cx(
            "stage-ui stage-full-button absolute bottom-2 left-2 grid h-10 w-10 place-items-center rounded-[6px] border border-line bg-[#070a11]/75 text-sub hover:text-ink",
            screen.full ? "z-30" : "z-[6]",
          )}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {screen.full ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /> : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}
          </svg>
        </button>
      ) : null}
    </div>
  );
}
