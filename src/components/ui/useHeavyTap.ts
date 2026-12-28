"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { afterNextPaint } from "@/lib/afterNextPaint";

type Click = (e: MouseEvent<HTMLButtonElement>) => void;

/** The pressed look of a button whose work waits for the next frame. */
export const HEAVY_BUSY = "translate-y-px opacity-70";

/**
 * A heavy tap (#444): the click shows on the button first and its work runs
 * after that frame. Taps while it waits are dropped, so one tap is one round.
 * Leaving the screen first cancels it.
 */
export function useHeavyTap(onClick?: Click): { busy: boolean; onClick: Click } {
  const [busy, setBusy] = useState(false);
  const cancel = useRef<(() => void) | null>(null);
  useEffect(
    () => () => {
      cancel.current?.();
      cancel.current = null;
    },
    [],
  );
  return {
    busy,
    onClick: (e) => {
      if (cancel.current) return;
      setBusy(true);
      cancel.current = afterNextPaint(() => {
        cancel.current = null;
        setBusy(false);
        onClick?.(e);
      });
    },
  };
}
