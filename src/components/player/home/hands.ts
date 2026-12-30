"use client";

/** Player Career: what he does by himself runs on every page, starts when nobody touches one for a while, and ends when the player takes the controls (PC60, PC69). */

import { useEffect } from "react";
import { PC_IDLE } from "@/config/playerCareer";
import { activePlayer, playerActions, usePlayerStore } from "@/store/playerStore";

let hands = 0;

/** Mounted with a game he plays: the one on his own stops. */
export function useHandsOn(): void {
  useEffect(() => {
    hands += 1;
    playerActions.stopAlone(true);
    return () => {
      hands -= 1;
    };
  }, []);
}

const TICK = 400;
const TOUCHES = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll"] as const;

/** The clock of what he does by himself, and the eye on a page nobody touches. */
export function useLiveRun(on: boolean): void {
  useEffect(() => {
    if (!on) return;
    let last = performance.now();
    const touch = () => void (last = performance.now());
    for (const k of TOUCHES) window.addEventListener(k, touch, { passive: true, capture: true });
    const id = setInterval(() => {
      if (hands) return touch();
      const state = usePlayerStore.getState();
      if (state.alone) return playerActions.live(true);
      const s = activePlayer(state);
      // A dialog open is something he is reading, or the plan he is setting.
      if (!s?.idle.on || document.querySelector("[role=dialog]")) return touch();
      if (document.visibilityState === "visible" && performance.now() - last >= PC_IDLE.live.quietMs) playerActions.leaveAlone("quiet");
    }, TICK);
    return () => {
      clearInterval(id);
      for (const k of TOUCHES) window.removeEventListener(k, touch, { capture: true });
    };
  }, [on]);
}
