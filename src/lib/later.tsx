"use client";

/**
 * A screen whose code comes when it is opened, or before, when the page is idle (`ready`).
 * Unlike `next/dynamic`, one that is already here draws at once: turning a page shows no wait.
 */

import { useEffect, useState, type ComponentType, type ReactNode } from "react";

export interface Later<P> {
  (props: P): ReactNode;
  /** Fetch it now, without showing it. */
  ready: () => Promise<unknown>;
}

export function later<P extends object>(load: () => Promise<ComponentType<P>>, wait: ReactNode = null): Later<P> {
  let here: ComponentType<P> | null = null;
  let pending: Promise<ComponentType<P>> | null = null;
  const ready = () =>
    (pending ??= load().then(
      (it) => (here = it),
      (err: unknown) => {
        pending = null; // asked again the next time
        throw err;
      },
    ));
  function LaterScreen(props: P) {
    const [Screen, setScreen] = useState<ComponentType<P> | null>(() => here);
    const [failed, setFailed] = useState<unknown>(null);
    useEffect(() => {
      if (Screen) return;
      let on = true;
      ready().then(
        (it) => on && setScreen(() => it),
        (err: unknown) => on && setFailed(err ?? new Error("chunk")),
      );
      return () => {
        on = false;
      };
    }, [Screen]);
    if (failed) throw failed; // the page's own error screen, as a static import's would
    return Screen ? <Screen {...props} /> : wait;
  }
  return Object.assign(LaterScreen, { ready });
}

interface Saver {
  connection?: { saveData?: boolean };
}
/** Fetch these one after the other once the page has loaded and is idle. Not on a connection that saves data. */
export function readyWhenIdle(list: readonly { ready: () => Promise<unknown> }[]): () => void {
  if ((navigator as Saver).connection?.saveData) return () => {};
  let on = true;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const next = (i: number) => {
    if (!on || i >= list.length) return;
    const run = () => {
      if (!on) return;
      list[i].ready().then(() => next(i + 1), () => {});
    };
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 2000 });
    else timer = setTimeout(run, 60);
  };
  const start = () => {
    timer = setTimeout(() => next(0), 300);
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
  return () => {
    on = false;
    clearTimeout(timer);
    window.removeEventListener("load", start);
  };
}
