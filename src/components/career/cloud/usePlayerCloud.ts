"use client";

import { useEffect, useState } from "react";
import type { CareerCloudState } from "@/store/cloudSlotStore";

/** The player career's cloud save, started on first use: its store (and the player engine) loads on its own. Null until it is there. */
export function usePlayerCloud(): CareerCloudState | null {
  const [state, setState] = useState<CareerCloudState | null>(null);
  useEffect(() => {
    let off: (() => void) | undefined;
    let gone = false;
    void import("@/store/playerCloudStore").then(({ usePlayerCloudStore }) => {
      if (gone) return;
      usePlayerCloudStore.getState().start();
      setState(usePlayerCloudStore.getState());
      off = usePlayerCloudStore.subscribe(setState);
    });
    return () => {
      gone = true;
      off?.();
    };
  }, []);
  return state;
}
