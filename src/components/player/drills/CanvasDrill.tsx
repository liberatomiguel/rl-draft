"use client";

/** One of the canvas drills on the screen: the loop, the keys and the fingers, the figures over the field. */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePlayerCopy } from "@/content/playerCopy";
import { createRng } from "@/lib/rng";
import { DRILL_FLOW } from "@/config/playerDrills";
import { cx } from "@/lib/util";
import { ArrowLeftIcon } from "@/components/ui/icons";
import type { Fx, Game, Hud, Input } from "./game";
import { STEP } from "./physics";
import { FROM_ABOVE, type CanvasEntry, type DrillProps } from "./registry";
import { soundOf } from "./sound";
import { Sprites, loadAtlas } from "./sprites";
import { Stage } from "./stage";

const KEYS: Record<string, "l" | "r" | "u" | "d" | "go"> = {
  ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", ArrowUp: "u", KeyW: "u", ArrowDown: "d", KeyS: "d", Space: "go", Enter: "go",
};
/** Room for the thumbs under the field, in pixels. */
const PAD = 84;

const coarse = "(pointer: coarse)";
const onCoarse = (cb: () => void) => {
  const m = window.matchMedia(coarse);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
export const useTouch = (): boolean => useSyncExternalStore(onCoarse, () => window.matchMedia(coarse).matches || (navigator.maxTouchPoints > 1 && window.innerWidth < 900), () => false);

const stillNow = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduce-fx");

type Held = { l: boolean; r: boolean; u: boolean; d: boolean; go: boolean };
const NONE: Held = { l: false, r: false, u: false, d: false, go: false };
type Clicked = Pick<Input, "goHit" | "xHit" | "yHit"> & { tap: readonly [number, number] | null };
const QUIET: Clicked = { goHit: false, xHit: 0, yHit: 0, tap: null };

export function CanvasDrill({ entry, drill, level, v, seed, tone, live, onReady, onDone, onFail }: DrillProps & { entry: CanvasEntry }) {
  const C = usePlayerCopy();
  const L = C.LAB;
  const touch = useTouch();
  const [hud, setHud] = useState<Hud | null>(null);
  const [paused, setPaused] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fuel = useRef<HTMLSpanElement>(null);
  const held = useRef<Held>({ ...NONE });
  const hit = useRef<Clicked>({ ...QUIET });
  const over = useRef<readonly [number, number] | null>(null);
  const now = useRef({ live, paused, touch, words: L.play, onReady, onDone, onFail });
  useEffect(() => {
    now.current = { live, paused, touch, words: L.play, onReady, onDone, onFail };
  });

  const press = useCallback((k: keyof Held, on: boolean) => {
    if (on && !held.current[k]) {
      const h = hit.current;
      // The arrows take over from the finger.
      if (k !== "go") over.current = null;
      if (k === "go") h.goHit = true;
      else if (k === "l" || k === "r") h.xHit = k === "l" ? -1 : 1;
      else h.yHit = k === "d" ? -1 : 1;
    }
    held.current[k] = on;
  }, []);

  useEffect(() => {
    const c = canvas.current;
    const g = c?.getContext("2d");
    if (!c) return;
    // No canvas on this device: the host offers the training without the game.
    if (!g) return now.current.onFail();
    let gone = false;
    let frame = 0;
    let stop = () => {};
    // A drill's words are read when it starts, so a change of language waits for the next one.
    const words = now.current.words;
    const fail = (e?: unknown) => {
      if (gone) return;
      gone = true;
      cancelAnimationFrame(frame);
      if (e) reportError(e);
      now.current.onFail();
    };
    // The lettering is worth a moment, not the run; the pictures and the game are worth more, not for ever.
    const fonts = Promise.race([document.fonts?.ready, new Promise((ok) => setTimeout(ok, DRILL_FLOW.fonts))]);
    const late = setTimeout(fail, DRILL_FLOW.load);
    void Promise.all([loadAtlas(), entry.load(), fonts]).then(
      ([img, make]) => {
        clearTimeout(late);
        if (gone) return;
        try {
          begin(img, make);
        } catch (e) {
          // A canvas the phone refuses, say: he is told, never left at the loading.
          fail(e);
        }
      },
      () => fail(),
    );
    function begin(img: HTMLImageElement, make: Awaited<ReturnType<typeof entry.load>>) {
      if (!c || !g) return;
        const stage = new Stage(g, new Sprites(img), tone, getComputedStyle(c).fontFamily, stillNow());
        const fx: Fx = {
          sound: soundOf,
          say: (...a) => stage.say(a[0], a[1], a[2], a[3], a[4]),
          burst: (...a) => stage.burst(...a),
          flame: (...a) => stage.flame(...a),
          shake: (v) => stage.shake(v),
        };
        const game: Game = make({ rng: createRng(seed), level, v, fx, w: words });
        const above = FROM_ABOVE.includes(drill);
        const size = () => {
          const box = c.getBoundingClientRect();
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          [stage.w, stage.h] = [Math.max(1, box.width), Math.max(1, box.height)];
          [c.width, c.height] = [Math.round(stage.w * dpr), Math.round(stage.h * dpr)];
          stage.pad = now.current.touch && entry.pad === "drive" ? PAD : 0;
        };
        size();
        const watch = new ResizeObserver(size);
        watch.observe(c);

        // Seen from above on a wide screen the attack goes right: so do the arrows.
        const turn = (x: number, y: number): [number, number] => (above && !stage.tall ? [-y, x] : [x, y]);
        const read = (): Input => {
          const [k, h] = [held.current, hit.current];
          const [x, y] = turn(Number(k.r) - Number(k.l), Number(k.u) - Number(k.d));
          const [xHit, yHit] = turn(h.xHit, h.yHit);
          const at = over.current;
          return {
            x: x + 0, y: y + 0, xHit, yHit,
            go: k.go, goHit: h.goHit,
            tap: h.tap && game.pointer ? game.pointer(stage, ...h.tap) : null,
            at: at && game.pointer ? game.pointer(stage, ...at) : null,
          };
        };
        let last = performance.now();
        let left = 0;
        let shown = "";
        let ended = false;
        let blurred = false;
        const loop = (time: number) => {
          frame = requestAnimationFrame(loop);
          const dt = Math.min(0.1, Math.max(0, (time - last) / 1000));
          last = time;
          const run = now.current.live && !now.current.paused && !ended;
          if (run) {
            left += dt;
            let input = read();
            while (left >= STEP && game.done === null) {
              left -= STEP;
              try {
                game.step(input);
              } catch (e) {
                // Its state is no longer to be trusted: he may try again or train without it, never a still picture.
                return fail(e);
              }
              // A press counts once.
              if (input.goHit || input.tap || input.xHit || input.yHit) input = { ...input, goHit: false, tap: null, xHit: 0, yHit: 0 };
              hit.current = { ...QUIET };
            }
          }
          try {
            stage.begin();
            game.draw(stage);
            stage.end(now.current.paused ? 0 : dt);
          } catch (e) {
            // A picture that fails is one frame less: the run goes on.
            if (!blurred) reportError(e);
            blurred = true;
          }
          const h = game.hud;
          const key = `${h.marks.length}|${h.clock === null ? "" : Math.ceil(h.clock)}|${h.ask ?? ""}`;
          if (key !== shown) {
            shown = key;
            setHud({ ...h, marks: [...h.marks] });
          }
          if (fuel.current && h.fuel !== null) fuel.current.style.transform = `scaleX(${h.fuel.toFixed(3)})`;
          if (game.done !== null && !ended) {
            ended = true;
            now.current.onDone(Math.min(1, Math.max(0, game.done)));
          }
        };
        frame = requestAnimationFrame(loop);
        now.current.onReady();
        stop = () => watch.disconnect();
    }
    return () => {
      gone = true;
      clearTimeout(late);
      cancelAnimationFrame(frame);
      stop();
    };
  }, [entry, drill, level, v, seed, tone]);

  // What was pressed during the countdown is not a move.
  useEffect(() => {
    if (live) hit.current = { ...QUIET };
  }, [live]);

  // The keys belong to the game from the countdown on, so that the page under it stays still.
  useEffect(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    const key = (down: boolean) => (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = KEYS[e.code];
      // On a button ("Leave", "Continue") Enter and Space press the button.
      if (k === "go" && document.activeElement instanceof HTMLButtonElement) return;
      if (k) {
        e.preventDefault();
        if (!e.repeat) press(k, down);
      }
    };
    const away = () => {
      held.current = { ...NONE };
      setPaused(true);
    };
    const hide = () => document.hidden && away();
    const [on, off] = [key(true), key(false)];
    window.addEventListener("keydown", on);
    window.addEventListener("keyup", off);
    window.addEventListener("blur", away);
    document.addEventListener("visibilitychange", hide);
    return () => {
      held.current = { ...NONE };
      window.removeEventListener("keydown", on);
      window.removeEventListener("keyup", off);
      window.removeEventListener("blur", away);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [press]);

  const spot = (e: React.PointerEvent): readonly [number, number] => {
    const box = e.currentTarget.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  const field = {
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      // On a computer it is arrows and space, nothing else (PC97).
      if (e.pointerType === "mouse") return;
      e.currentTarget.setPointerCapture?.(e.pointerId);
      over.current = spot(e);
      if (entry.pad === "field") hit.current.tap = spot(e);
      else if (entry.pad === "one") press("go", true);
    },
    onPointerMove: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse" && e.buttons) over.current = spot(e);
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") return;
      over.current = null;
      // Letting go is the shot.
      if (entry.pad === "aim") hit.current.goHit = true;
      if (entry.pad !== "field") press("go", false);
    },
    onPointerCancel: () => press("go", false),
    onPointerLeave: () => void (over.current = null),
  };

  return (
    <div className="absolute inset-0 select-none overflow-hidden">
      <canvas ref={canvas} aria-hidden className="display absolute inset-0 h-full w-full touch-none" {...field} />
      {hud ? <Board hud={live ? hud : { ...hud, ask: null }} fuel={fuel} zero={drill === "nerve"} /> : <p className="absolute inset-0 grid place-items-center text-[15px] text-sub">{L.loading}</p>}
      {touch && entry.pad === "drive" ? <Pads press={press} live={live} jump={drill === "nerve"} /> : null}
      {paused && live ? (
        <button
          type="button"
          autoFocus
          onClick={() => setPaused(false)}
          className="absolute inset-0 grid place-items-center bg-bg/70 text-center"
        >
          <span>
            <span className="display block text-3xl font-bold uppercase text-ink">{L.paused}</span>
            <span className="mt-2 block text-[15px] font-semibold text-sub">{L.resume}</span>
          </span>
        </button>
      ) : null}
    </div>
  );
}

/** Over the field: how each attempt went, the clock, the tank, and what is being asked. The corner on the right is the host's ("Leave"). */
function Board({ hud, fuel, zero }: { hud: Hud; fuel: React.RefObject<HTMLSpanElement | null>; zero: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 p-3">
      <div className="flex min-h-8 items-center gap-4 pr-12">
        <div className="flex min-w-0 flex-1 gap-0.5 sm:gap-1" aria-hidden>
          {Array.from({ length: hud.of }, (_, i) => {
            const v = hud.marks[i];
            return <span key={i} className={cx("h-2 min-w-0 max-w-6 flex-1 rounded-sm", v === undefined ? "bg-white/20" : v >= 0.75 ? "bg-good" : v >= 0.3 ? "bg-amber-300" : "bg-bad")} />;
          })}
        </div>
        {hud.clock !== null ? <span className={cx("display text-2xl font-bold tabular-nums leading-none sm:text-3xl", zero || hud.clock < 1 ? "text-bad" : "text-ink")}>{`0:${String(Math.ceil(hud.clock)).padStart(2, "0")}`}</span> : null}
      </div>
      {hud.fuel !== null ? (
        <div className="mt-1 h-2 w-32 overflow-hidden rounded-sm bg-white/15 sm:w-48">
          <span ref={fuel} className="block h-full origin-left bg-orange" />
        </div>
      ) : null}
      <p role="status" className="display mt-1 text-center text-lg font-bold leading-tight text-ink sm:text-2xl">
        {hud.ask ? <span className="inline-block rounded-lg bg-bg/85 px-3 py-1">{hud.ask}</span> : null}
      </p>
    </div>
  );
}

/** The thumbs' arrows and their button, under the field. */
function Pads({ press, live, jump }: { live: boolean; /** Jump, and the flip on the second press. */ jump: boolean; press: (k: "l" | "r" | "go", on: boolean) => void }) {
  const P = usePlayerCopy().LAB.pad;
  const hold = (k: "l" | "r" | "go") => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      e.currentTarget.setPointerCapture?.(e.pointerId);
      press(k, true);
    },
    onPointerUp: () => press(k, false),
    onPointerCancel: () => press(k, false),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  });
  const box = "display grid h-16 touch-none place-items-center rounded-xl border border-line-strong bg-surface-strong/90 font-bold uppercase text-ink active:bg-surface-picked";
  return (
    <div inert={!live} className="absolute inset-x-0 bottom-0 flex items-end gap-2 p-2.5">
      {(["l", "r"] as const).map((k) => (
        <button key={k} type="button" aria-label={k === "l" ? P.left : P.right} {...hold(k)} className={cx(box, "w-[4.5rem] shrink-0")}>
          <ArrowLeftIcon className={cx("size-7", k === "r" && "rotate-180")} />
        </button>
      ))}
      <button type="button" {...hold("go")} className={cx(box, "min-w-0 flex-1 !border-transparent !bg-orange text-xl !text-paper-ink active:!bg-orange-bright")}>
        {jump ? (
          <span className="block leading-none">
            {P.jump}
            <span className="mt-1 block font-sans text-[13px] font-semibold normal-case">{P.flip}</span>
          </span>
        ) : (
          P.flick
        )}
      </button>
    </div>
  );
}
