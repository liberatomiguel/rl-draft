/**
 * How the pages feel on the player's own device (v2.3.13, DESIGN-DECISIONS #404): the two
 * numbers Google fails the phone site on, with the piece of the screen behind each.
 *
 * - `cls`: the worst burst of layout jumps of the visit (Google's own session window: at
 *   most 5 s, gaps under 1 s, jumps right after a tap left out).
 * - `inp`: the visit's slow tap (the worst one, or the 98th percentile past 50 taps), split
 *   into the wait before our code, our code, and the drawing.
 *
 * Why it exists: the lab cannot see either. A lab load of the home reads a jump near zero
 * while real phones read 0.36, because the jumps come later, on other screens of the visit.
 *
 * One `quality_page_feel` per page load, when the tab is first hidden, for the sampled
 * devices only (`trackPageFeel`). An element is named by its tag and its first CSS classes,
 * never by its text.
 */

import { pageFeelSampled, trackPageFeel } from "./analytics";

interface ShiftEntry extends PerformanceEntry {
  value: number;
  hadRecentInput: boolean;
  sources?: { node?: Node | null; previousRect: DOMRectReadOnly; currentRect: DOMRectReadOnly }[];
}
interface TapEntry extends PerformanceEntry {
  interactionId?: number;
  processingStart: number;
  processingEnd: number;
  target?: Node | null;
}
interface Tap {
  id: number;
  ms: number;
  wait: number;
  run: number;
  paint: number;
  route: string;
  el: string | null;
}

/** Google's session window for layout jumps. */
const WINDOW_MS = 5000;
const GAP_MS = 1000;
/** The slowest taps kept: enough for the 98th percentile of 500 taps. */
const KEPT_TAPS = 10;
const LABEL_MAX = 80;

/** "button.flex.min-h-11.w-full": the tag and the first classes. Never the text. */
export function elementLabel(node: Node | null | undefined): string | null {
  const el = (node && node.nodeType === 3 ? node.parentNode : node) as Element | null | undefined;
  if (!el || el.nodeType !== 1) return null;
  const tour = el.closest?.("[data-tour]")?.getAttribute("data-tour");
  const classes = (el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean).slice(0, 4);
  const own = [el.tagName.toLowerCase(), ...classes].join(".");
  return (tour ? `${tour}>${own}` : own).slice(0, LABEL_MAX);
}

const areaOf = (r: DOMRectReadOnly): number => r.width * r.height;

/** The jumps of a visit: feed it entries, read the worst burst. */
export function createShiftMeter() {
  let sum = 0;
  let first = 0;
  let last = 0;
  let largest = 0;
  let at: { route: string; el: string | null } = { route: "/", el: null };
  const worst = { value: 0, route: null as string | null, el: null as string | null };
  return {
    add(entry: Pick<ShiftEntry, "value" | "startTime" | "hadRecentInput" | "sources">, route: string): void {
      if (entry.hadRecentInput) return;
      const open = sum > 0 && entry.startTime - last < GAP_MS && entry.startTime - first < WINDOW_MS;
      if (!open) {
        sum = 0;
        largest = 0;
        first = entry.startTime;
      }
      sum += entry.value;
      last = entry.startTime;
      if (entry.value > largest) {
        largest = entry.value;
        const biggest = [...(entry.sources ?? [])].sort((a, b) => areaOf(b.currentRect) - areaOf(a.currentRect))[0];
        at = { route, el: elementLabel(biggest?.node) };
      }
      if (sum > worst.value) Object.assign(worst, { value: sum, route: at.route, el: at.el });
    },
    worst: () => worst,
  };
}

/** The taps of a visit: feed it entries, read the slow one. */
export function createTapMeter() {
  let count = 0;
  let slowest: Tap[] = [];
  const seen = new Set<number>();
  return {
    add(entry: Pick<TapEntry, "interactionId" | "duration" | "startTime" | "processingStart" | "processingEnd">, route: string, el: string | null): void {
      const id = entry.interactionId;
      if (!id) return;
      if (!seen.has(id)) {
        seen.add(id);
        count += 1;
      }
      const tap: Tap = {
        id,
        ms: Math.round(entry.duration),
        wait: Math.max(0, Math.round(entry.processingStart - entry.startTime)),
        run: Math.max(0, Math.round(entry.processingEnd - entry.processingStart)),
        paint: Math.max(0, Math.round(entry.startTime + entry.duration - entry.processingEnd)),
        route,
        el,
      };
      const known = slowest.find((t) => t.id === id);
      if (known && known.ms >= tap.ms) return;
      slowest = [...slowest.filter((t) => t.id !== id), tap].sort((a, b) => b.ms - a.ms).slice(0, KEPT_TAPS);
    },
    count: () => count,
    slow: (): Tap | null => slowest[Math.min(slowest.length - 1, Math.floor(count / 50))] ?? null,
  };
}

let started = false;

/** Starts the two observers on a sampled device. Safe to call anywhere; a browser without them reports nothing. */
export function startPageFeel(): void {
  try {
    if (started || typeof PerformanceObserver === "undefined" || !pageFeelSampled()) return;
    const types = PerformanceObserver.supportedEntryTypes ?? [];
    if (!types.includes("layout-shift") && !types.includes("event")) return;
    started = true;
    const route = () => window.location.pathname;
    const shifts = createShiftMeter();
    const taps = createTapMeter();
    const watchers: { observer: PerformanceObserver; read: (list: PerformanceEntry[]) => void }[] = [];
    const watch = (options: PerformanceObserverInit, read: (list: PerformanceEntry[]) => void) => {
      const observer = new PerformanceObserver((list) => read(list.getEntries()));
      observer.observe(options);
      watchers.push({ observer, read });
    };

    if (types.includes("layout-shift")) {
      watch({ type: "layout-shift", buffered: true }, (list) => {
        for (const e of list) shifts.add(e as ShiftEntry, route());
      });
    }
    if (types.includes("event")) {
      // A tap that closes its own button leaves the entry without a target: the last press names it.
      let pressed: string | null = null;
      window.addEventListener("pointerdown", (e) => { pressed = elementLabel(e.target as Node | null); }, { capture: true, passive: true });
      watch({ type: "event", buffered: true, durationThreshold: 40 } as PerformanceObserverInit, (list) => {
        for (const e of list as TapEntry[]) if (e.interactionId) taps.add(e, route(), elementLabel(e.target) ?? pressed);
      });
    }

    const report = () => {
      if (document.visibilityState !== "hidden") return;
      document.removeEventListener("visibilitychange", report);
      for (const w of watchers) {
        w.read(w.observer.takeRecords());
        w.observer.disconnect();
      }
      const jump = shifts.worst();
      const tap = taps.slow();
      trackPageFeel({
        cls: Math.round(jump.value * 1000) / 1000,
        clsRoute: jump.route,
        clsPart: jump.el,
        inp: tap?.ms ?? null,
        inpRoute: tap?.route ?? null,
        inpPart: tap?.el ?? null,
        inpWait: tap?.wait ?? null,
        inpRun: tap?.run ?? null,
        inpPaint: tap?.paint ?? null,
        slowTaps: taps.count(),
      });
    };
    document.addEventListener("visibilitychange", report);
  } catch {
    // a meter must never reach the game
  }
}
