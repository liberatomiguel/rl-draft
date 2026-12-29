"use client";

/** Under 640px, followed live: for what only a phone does or never does (a pop-up, a list's length). Layout stays in CSS (`max-sm:`). */

import { useSyncExternalStore } from "react";

export const PHONE_QUERY = "(max-width: 639px)";

function subscribe(onChange: () => void): () => void {
  const mq = window.matchMedia(PHONE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function usePhone(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}
