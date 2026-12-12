"use client";

/**
 * v2.2.4 (Miguel, 11/12): while a series plays in the match viewer, the career's bar offers no way to the
 * other screens (its tabs, the club, the main menu, the day's Continue): leaving in the middle of a game and
 * coming back later should not be possible. The series' broadcast holds the lock while it is on the page; it
 * ends with the series (watched to its end or skipped), and the plan before the next series is free again.
 *
 * A counter, not a flag: a broadcast that remounts takes its hold before the old one lets go.
 */

import { useEffect, useSyncExternalStore } from "react";

let holds = 0;
const listeners = new Set<() => void>();

function emit(): void {
  for (const f of listeners) f();
}

function subscribe(f: () => void): () => void {
  listeners.add(f);
  return () => listeners.delete(f);
}

function snapshot(): boolean {
  return holds > 0;
}

function serverSnapshot(): boolean {
  return false;
}

/** Hold the lock while `on` (and the calling component is mounted). */
export function useHoldLiveLock(on: boolean): void {
  useEffect(() => {
    if (!on) return;
    holds++;
    emit();
    return () => {
      holds--;
      emit();
    };
  }, [on]);
}

/** Is a series live in the match viewer? */
export function useLiveLocked(): boolean {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
