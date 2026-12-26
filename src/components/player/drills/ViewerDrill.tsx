"use client";

/**
 * The slot for the 3D viewer's own training games (`kind: "viewer"` in the
 * registry). The bundle does not have them yet. When it does, it exports
 * `createDrill` with the contract below, and a drill moves to 3D by changing
 * its line in `registry.ts`. Without the export, that name, or WebGL 2, the
 * canvas drill of the same line is played.
 */

import { useEffect, useRef, useState } from "react";
import { loadMatchViewer, viewerSupported } from "@/components/match/viewer/viewerApi";
import { CanvasDrill } from "./CanvasDrill";
import type { DrillProps, ViewerEntry } from "./registry";

export interface ViewerDrillOptions {
  /** The drill's name in the bundle. */
  name: string;
  /** 1 to 5. */
  level: number;
  /** The same seed must give the same run. */
  seed: number;
  /** His car's colour. */
  tone: string;
  /** No camera shake and no flashes. */
  reducedMotion: boolean;
  /** Once, at the end: 0 to 1. */
  onDone: (perf: number) => void;
  onError: (message: string) => void;
}
export interface ViewerDrillInstance {
  /** The countdown is over: the clock runs. Before it, the first frame stands still. */
  start(): void;
  setPaused(on: boolean): void;
  dispose(): void;
}
/** What the bundle's module has to export. `createDrill` fills `host` and reads its own keys, mouse and touches. */
export interface ViewerDrillModule {
  DRILLS: readonly string[];
  createDrill: (host: HTMLElement, o: ViewerDrillOptions) => ViewerDrillInstance;
}

const drillsOf = (mod: object, name: string): ViewerDrillModule | null => ("createDrill" in mod && "DRILLS" in mod && (mod as ViewerDrillModule).DRILLS.includes(name) ? (mod as ViewerDrillModule) : null);

export function ViewerDrill({ entry, ...p }: DrillProps & { entry: ViewerEntry }) {
  const [flat, setFlat] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const it = useRef<ViewerDrillInstance | null>(null);
  const now = useRef(p);
  useEffect(() => {
    now.current = p;
  });
  const { level, seed, tone, live } = p;
  useEffect(() => {
    let gone = false;
    const give = () => !gone && setFlat(true);
    void (viewerSupported() ? loadMatchViewer() : Promise.reject(new Error("no WebGL 2"))).then((mod) => {
      const drills = drillsOf(mod, entry.name);
      if (gone || !host.current) return;
      if (!drills) return give();
      it.current = drills.createDrill(host.current, {
        name: entry.name,
        level,
        seed,
        tone,
        reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        onDone: (v) => now.current.onDone(v),
        onError: give,
      });
      now.current.onReady();
      if (now.current.live) it.current.start();
    }, give);
    return () => {
      gone = true;
      it.current?.dispose();
      it.current = null;
    };
  }, [entry, level, seed, tone]);
  useEffect(() => {
    if (!live) return;
    it.current?.start();
    const hide = () => it.current?.setPaused(document.hidden);
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, [live]);
  return flat ? <CanvasDrill entry={entry.fallback} {...p} /> : <div ref={host} className="absolute inset-0" />;
}
