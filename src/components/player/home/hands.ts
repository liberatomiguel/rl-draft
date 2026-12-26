"use client";

/** Player Career: what he does by himself runs on every page, and waits while the player has the controls (PC60). */

import { useEffect } from "react";
import { playerActions } from "@/store/playerStore";

let hands = 0;

/** Mounted with a game he plays: the one on his own waits. */
export function useHandsOn(): void {
  useEffect(() => {
    hands += 1;
    playerActions.live(false);
    return () => {
      hands -= 1;
    };
  }, []);
}

const TICK = 400;

/** The clock of what he does by himself. */
export function useLiveRun(on: boolean): void {
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => {
      if (!hands) playerActions.live(true);
    }, TICK);
    return () => clearInterval(id);
  }, [on]);
}
