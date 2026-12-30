"use client";

/** Player Career: "to the next event". The weeks go by on the home, a block at a time, until something needs him. */

import { useEffect, useRef, useState } from "react";
import type { SkipStop } from "@/engine/player/types";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { breakingNow } from "./Breaking";
import { isHeld, useOverlayHolds } from "@/store/overlayHoldStore";
import { playerActions } from "@/store/playerStore";

/** How far it may go before it hands the career back, and how long a block stays on screen. */
const FAR = 4;
const BLOCK_MS = 260;

export interface Skip {
  busy: boolean;
  /** The weeks that went by, and why they stopped (null while they go). */
  gone: { weeks: number; stop: SkipStop | null } | null;
  start: () => void;
  halt: () => void;
}

export function useSkip(): Skip {
  const still = useMatchReducedMotion();
  const [busy, setBusy] = useState(false);
  const [gone, setGone] = useState<Skip["gone"]>(null);
  const run = useRef(0);
  useEffect(() => () => clearTimeout(run.current), []);
  const step = (before: number) => {
    // A breaking story or a new rank is on screen: the days wait for it to close.
    if (breakingNow() || isHeld(useOverlayHolds.getState().holds)) {
      run.current = window.setTimeout(() => step(before), BLOCK_MS);
      return;
    }
    const r = playerActions.routine();
    const past = before + (r?.weeks ?? 0);
    const stop = r ? r.stop : "limit";
    if (stop || past >= FAR) {
      setGone({ weeks: past, stop: stop ?? "limit" });
      return setBusy(false);
    }
    setGone({ weeks: past, stop: null });
    run.current = window.setTimeout(() => step(past), BLOCK_MS);
  };
  return {
    busy,
    gone,
    start: () => {
      if (still) return setGone(playerActions.skip(FAR) ?? null);
      setBusy(true);
      step(0);
    },
    halt: () => {
      clearTimeout(run.current);
      setBusy(false);
    },
  };
}
