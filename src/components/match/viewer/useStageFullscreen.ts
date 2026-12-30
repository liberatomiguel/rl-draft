"use client";

/**
 * v2.4.16: the match stage in full screen. The frame around the stage is what goes full screen, so a new stage
 * inside it (a series' next game) does not drop it. Where a browser has no element full screen (an iPhone), the
 * frame is shown over the page instead (the top layer, as a popover). In full screen the page's own things on the
 * picture hide after a moment without the pointer and come back when it moves or the screen is touched.
 */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

/** Sent on the window to bring every stage out of full screen (a dialog is about to open). */
const LEAVE_EVENT = "stage:leave-fullscreen";

/** How long the pointer rests before the page's things on the picture hide. */
const IDLE_MS = 2500;

export function leaveStageFullscreen(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(LEAVE_EVENT));
}

type FullscreenDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
type FullscreenEl = HTMLElement & { webkitRequestFullscreen?: () => void };

const fullscreenElement = (): Element | null => document.fullscreenElement ?? (document as FullscreenDoc).webkitFullscreenElement ?? null;

const hasFullscreen = (el: FullscreenEl): boolean => Boolean((document.fullscreenEnabled && el.requestFullscreen) || el.webkitRequestFullscreen);

const noSubscribe = () => () => {};
const canShowStageFull = () => {
  const el = document.documentElement as FullscreenEl;
  return hasFullscreen(el) || typeof el.showPopover === "function";
};

export interface StageFullscreen {
  /** The browser can show the stage full screen, one way or the other. */
  supported: boolean;
  full: boolean;
  /** Full screen and the pointer at rest: the page's things on the picture are hidden. */
  idle: boolean;
  toggle: () => void;
}

export function useStageFullscreen(frameRef: RefObject<HTMLDivElement | null>): StageFullscreen {
  const supported = useSyncExternalStore(noSubscribe, canShowStageFull, () => false);
  const [full, setFull] = useState(false);
  const [idle, setIdle] = useState(false);
  // Shown over the page, not in the browser's full screen.
  const over = useRef(false);

  const leave = useCallback(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (over.current) {
      over.current = false;
      // Taking the attribute away closes the popover and puts the frame back in the page.
      frame.removeAttribute("popover");
      setFull(false);
      return;
    }
    if (fullscreenElement() !== frame) return;
    const doc = document as FullscreenDoc;
    if (doc.fullscreenElement) void doc.exitFullscreen().catch(() => {});
    else doc.webkitExitFullscreen?.();
  }, [frameRef]);

  const enter = useCallback(() => {
    const frame = frameRef.current as FullscreenEl | null;
    if (!frame) return;
    const cover = () => {
      if (typeof frame.showPopover !== "function") return;
      frame.setAttribute("popover", "manual");
      frame.showPopover();
      over.current = true;
      setIdle(false);
      setFull(true);
    };
    if (!hasFullscreen(frame)) {
      cover();
      return;
    }
    if (frame.requestFullscreen) {
      void frame
        .requestFullscreen({ navigationUI: "hide" })
        .then(() => {
          // A phone held upright: the game is wider than tall.
          if (!window.matchMedia("(pointer: coarse)").matches) return;
          const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
          void orientation.lock?.("landscape").catch(() => {});
        })
        .catch(cover);
    } else frame.webkitRequestFullscreen?.();
  }, [frameRef]);

  const toggle = useCallback(() => (over.current || fullscreenElement() === frameRef.current ? leave() : enter()), [enter, leave, frameRef]);

  // The browser's own way out (Escape, the back gesture) is heard here.
  useEffect(() => {
    const sync = () => {
      if (over.current) return;
      const on = frameRef.current !== null && fullscreenElement() === frameRef.current;
      setIdle(false);
      setFull(on);
      if (!on) screen.orientation?.unlock?.();
    };
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    window.addEventListener(LEAVE_EVENT, leave);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("webkitfullscreenchange", sync);
      window.removeEventListener(LEAVE_EVENT, leave);
    };
  }, [frameRef, leave]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!full || !frame) return;
    let timer = 0;
    const wake = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), IDLE_MS);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && over.current) leave();
      else wake();
    };
    wake();
    frame.addEventListener("pointermove", wake);
    frame.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      frame.removeEventListener("pointermove", wake);
      frame.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", onKey);
    };
  }, [frameRef, full, leave]);

  return { supported, full, idle: full && idle, toggle };
}
