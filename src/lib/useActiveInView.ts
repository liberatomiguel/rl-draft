"use client";

import { useEffect, useRef } from "react";

/**
 * A strip that scrolls sideways on a phone opens with its current item in
 * view. Only the strip scrolls, never the page. The item is the one marked
 * `aria-selected` or `aria-current`.
 */
export function useActiveInView<T extends HTMLElement>(active: string | undefined) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const strip = ref.current;
    if (!strip || strip.scrollWidth <= strip.clientWidth) return;
    const item = strip.querySelector<HTMLElement>('[aria-selected="true"], [aria-current="page"]');
    if (!item) return;
    const from = strip.getBoundingClientRect();
    const at = item.getBoundingClientRect();
    strip.scrollLeft += at.left - from.left - (from.width - at.width) / 2;
  }, [active]);
  return ref;
}
