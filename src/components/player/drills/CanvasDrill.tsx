"use client";

/** One of the canvas drills on the screen: the loop, the keys, the mouse and the fingers, the figures over the field. */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePlayerCopy } from "@/content/playerCopy";
import { createRng } from "@/lib/rng";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { ArrowLeftIcon } from "@/components/ui/icons";
import type { Fx, Game, Hud, Input } from "./game";
import { STEP } from "./physics";
import { FROM_ABOVE, type CanvasEntry, type DrillProps } from "./registry";
import { Sprites, loadAtlas } from "./sprites";
import { Stage } from "./stage";

const KEYS: Record<string, "l" | "r" | "u" | "d" | "go"> = {
  ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", ArrowUp: "u", KeyW: "u", ArrowDown: "d", KeyS: "d", Space: "go", Enter: "go",
};
/** Room for the thumbs under the field, in pixels. */
const PAD = 132;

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
type Clicked = Pick<Input, "goHit" | "pick" | "xHit" | "yHit"> & { tap: readonly [number, number] | null };
const QUIET: Clicked = { goHit: false, pick: 0, xHit: 0, yHit: 0, tap: null };

export function CanvasDrill({ entry, drill, level, seed, tone, live, onDone, onFail }: DrillProps & { entry: CanvasEntry }) {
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
  const now = useRef({ live, paused, touch, words: L.play, onDone, onFail });
  useEffect(() => {
    now.current = { live, paused, touch, words: L.play, onDone, onFail };
  });

  const press = useCallback((k: keyof Held, on: boolean) => {
    if (on && !held.current[k]) {
      const h = hit.current;
      // The arrows take over from the mouse.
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
    if (!c || !g) return;
    let gone = false;
    let frame = 0;
    let stop = () => {};
    // A drill's words are read when it starts, so a change of language waits for the next one.
    const words = now.current.words;
    void Promise.all([loadAtlas(), entry.load(), document.fonts?.ready]).then(
      ([img, make]) => {
        if (gone) return;
        const stage = new Stage(g, new Sprites(img), tone, getComputedStyle(c).fontFamily, stillNow());
        const fx: Fx = {
          sound: (k, v) => (k === "touch" ? sfx.touch(v) : k === "note" ? sfx.note((v ?? 1) - 1) : k === "beat" ? sfx.heartbeat() : k === "save" ? sfx.pick() : sfx[k]()),
          say: (...a) => stage.say(a[0], a[1], a[2], a[3], a[4]),
          burst: (...a) => stage.burst(...a),
          flame: (...a) => stage.flame(...a),
          shake: (v) => stage.shake(v),
        };
        const game: Game = make({ rng: createRng(seed), level, fx, w: words });
        (window as unknown as Record<string, unknown>).__drill = { game, stage, held, hit, over }; // TEMP
        const above = FROM_ABOVE.includes(drill);
        const size = () => {
          const box = c.getBoundingClientRect();
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          [stage.w, stage.h] = [Math.max(1, box.width), Math.max(1, box.height)];
          [c.width, c.height] = [Math.round(stage.w * dpr), Math.round(stage.h * dpr)];
          stage.pad = now.current.touch && entry.pad !== "field" ? PAD : 0;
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
            go: k.go, goHit: h.goHit, pick: h.pick,
            tap: h.tap && game.pointer ? game.pointer(stage, ...h.tap) : null,
            at: at && game.pointer ? game.pointer(stage, ...at) : null,
          };
        };
        let last = performance.now();
        let left = 0;
        let shown = "";
        let ended = false;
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
              game.step(input);
              // A press counts once.
              if (input.goHit || input.tap || input.pick || input.xHit || input.yHit) input = { ...input, goHit: false, tap: null, pick: 0, xHit: 0, yHit: 0 };
              hit.current = { ...QUIET };
            }
          }
          stage.begin();
          game.draw(stage);
          stage.end(now.current.paused ? 0 : dt);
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
        stop = () => watch.disconnect();
      },
      () => {
        if (!gone) now.current.onFail();
      },
    );
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      stop();
    };
  }, [entry, drill, level, seed, tone]);

  // The keys belong to the game while it runs.
  useEffect(() => {
    if (!live) return;
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    const key = (down: boolean) => (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = KEYS[e.code];
      if (k) {
        // Paused, a key may press "Continue".
        if (now.current.paused && k === "go") return;
        e.preventDefault();
        if (!e.repeat) press(k, down);
      } else if (down && /^(Digit|Numpad)[123]$/.test(e.code)) hit.current.pick = Number(e.code.slice(-1));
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
  }, [live, press]);

  const spot = (e: React.PointerEvent): readonly [number, number] => {
    const box = e.currentTarget.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  const field = {
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      e.currentTarget.setPointerCapture?.(e.pointerId);
      over.current = spot(e);
      if (entry.pad === "field") hit.current.tap = spot(e);
      else if (entry.pad !== "aim" || e.pointerType === "mouse") press("go", true);
    },
    onPointerMove: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse" || e.buttons) over.current = spot(e);
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") over.current = null;
      if (entry.pad !== "field") press("go", false);
    },
    onPointerCancel: () => press("go", false),
    onPointerLeave: () => void (over.current = null),
  };

  return (
    <div className="absolute inset-0 select-none overflow-hidden">
      <canvas ref={canvas} aria-hidden className="display absolute inset-0 h-full w-full touch-none" {...field} />
      {hud ? <Board hud={hud} fuel={fuel} zero={drill === "nerve"} /> : <p className="absolute inset-0 grid place-items-center text-[15px] text-sub">{L.loading}</p>}
      {touch && entry.pad !== "field" ? <Pads pad={entry.pad} drill={drill} press={press} live={live} /> : null}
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

/** Over the field: how each attempt went, the clock, the tank, and what is being asked. */
function Board({ hud, fuel, zero }: { hud: Hud; fuel: React.RefObject<HTMLSpanElement | null>; zero: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 p-3 sm:p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-wrap gap-1" aria-hidden>
          {Array.from({ length: hud.of }, (_, i) => {
            const v = hud.marks[i];
            return <span key={i} className={cx("h-2 w-4 rounded-sm sm:w-6", v === undefined ? "bg-white/20" : v >= 0.75 ? "bg-good" : v >= 0.3 ? "bg-amber-300" : "bg-bad")} />;
          })}
        </div>
        {hud.clock !== null ? <span className={cx("display text-3xl font-bold tabular-nums leading-none", zero || hud.clock < 1.5 ? "text-bad" : "text-ink")}>{`0:${String(Math.ceil(hud.clock)).padStart(2, "0")}`}</span> : null}
      </div>
      {hud.fuel !== null ? (
        <div className="mt-2.5 h-2.5 w-40 overflow-hidden rounded-sm bg-white/15 sm:w-56">
          <span ref={fuel} className="block h-full origin-left bg-orange" />
        </div>
      ) : null}
      <p role="status" className="display mt-3 min-h-8 text-center text-xl font-bold text-ink sm:text-2xl">
        {hud.ask ? <span className="inline-block rounded-lg bg-bg/85 px-3 py-1">{hud.ask}</span> : null}
      </p>
    </div>
  );
}

function Pads({ pad, drill, press, live }: { pad: "tilt" | "drive" | "one" | "aim"; drill: DrillProps["drill"]; live: boolean; press: (k: "l" | "r" | "go", on: boolean) => void }) {
  const P = usePlayerCopy().LAB.pad;
  const act = pad === "tilt" ? P.boost : pad === "one" ? P.touch : pad === "aim" ? P.go : drill === "combo" ? P.flick : P.jump;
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
  const box = "display grid h-20 touch-none place-items-center rounded-xl border border-line-strong bg-surface-strong/90 font-bold uppercase text-ink active:bg-surface-picked";
  return (
    <div inert={!live} className="absolute inset-x-0 bottom-0 flex items-end gap-2.5 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {pad === "one"
        ? null
        : (["l", "r"] as const).map((k) => (
            <button key={k} type="button" aria-label={pad === "tilt" ? (k === "l" ? P.up : P.down) : k === "l" ? P.left : P.right} {...hold(k)} className={cx(box, "w-20 shrink-0")}>
              <ArrowLeftIcon className={cx("size-8", pad === "tilt" ? (k === "l" ? "rotate-90" : "-rotate-90") : k === "r" ? "rotate-180" : "")} />
            </button>
          ))}
      <button type="button" {...hold("go")} className={cx(box, "min-w-0 flex-1 !border-transparent !bg-orange text-xl !text-paper-ink active:!bg-orange-bright")}>
        {act}
      </button>
    </div>
  );
}
