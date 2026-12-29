"use client";

/**
 * A car on any screen, from its look. `LookStage` is live 3D over its picture;
 * `LookStill` is the picture alone. Both are transparent: the ground is the
 * parent's. A device without WebGL keeps the empty place.
 */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import type { CarLook, GarageHandle, Spin } from "@/lib/garage/config";
import { drawsNow, enterStage, garageOptions, garageSupported, loadGarage, pictureOf, takePicture, wantPicture, watchGarage } from "@/lib/garage/engine";
import { cx } from "@/lib/util";

const usePicture = (look: CarLook) => useSyncExternalStore(watchGarage, () => pictureOf(look), () => null);

/** The picture fills the box as the stage does: whole, in the middle. Its sides fade, so the shadow has no edge. */
function Picture({ src, hidden }: { src: string | null; hidden?: boolean }) {
  if (!src) return null;
  return (
    <div className={cx("absolute inset-0 grid place-items-center [container-type:size]", hidden && "invisible")}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a data URL drawn on this device */}
      <img src={src} alt="" draggable={false} className="aspect-[290/168] w-[min(100cqw,calc(100cqh*290/168))] mask-x-from-95%" />
    </div>
  );
}

export function LookStill({ look, className }: { look: CarLook; className?: string }) {
  const src = usePicture(look);
  useEffect(() => wantPicture(look), [look]);
  return (
    <div aria-hidden className={cx("relative aspect-[290/168]", className)}>
      <Picture src={src} />
    </div>
  );
}

export function LookStage({ look, className, spin = "sway", interactive = false }: { look: CarLook; className?: string; spin?: Spin; interactive?: boolean }) {
  const src = usePicture(look);
  const reduced = useMatchReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<{ handle: GarageHandle; look: CarLook } | null>(null);
  const [id] = useState(() => Symbol("car"));
  const [ready, setReady] = useState(false);
  const draws = useSyncExternalStore(watchGarage, () => drawsNow(id), () => false);
  // Behind a phone's closed tab it has no box: there it is no stage, and keeps nobody from drawing.
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let leave: (() => void) | null = null;
    const look = () => {
      const shown = el.offsetWidth > 0;
      if (shown && !leave) leave = enterStage(id);
      else if (!shown && leave) {
        leave();
        leave = null;
      }
    };
    look();
    const watch = new ResizeObserver(look);
    watch.observe(el);
    return () => {
      watch.disconnect();
      leave?.();
    };
  }, [id]);

  const latest = useRef({ look, reduced, spin });
  useEffect(() => {
    latest.current = { look, reduced, spin };
    if (!stage.current) return;
    stage.current.handle.setReducedMotion(reduced);
    stage.current.handle.setSpin(spin);
    if (stage.current.look !== look) {
      stage.current.look = look;
      stage.current.handle.setLook(look);
    }
  }, [look, reduced, spin]);

  useEffect(() => {
    const el = host.current;
    if (!draws || !el || !garageSupported()) return;
    let gone = false;
    let handle: GarageHandle | null = null;
    loadGarage()
      .then((create) => {
        if (gone) return;
        const { look, reduced, spin } = latest.current;
        handle = create(el, {
          ...garageOptions(),
          look,
          bare: true,
          spin,
          reducedMotion: reduced,
          wheelZoom: false,
          onReady: () => {
            if (gone || !handle) return;
            setReady(true);
            void takePicture(handle, latest.current.look).catch(() => {});
          },
        });
        stage.current = { handle, look };
      })
      .catch(() => {}); // the picture stays
    return () => {
      gone = true;
      stage.current = null;
      handle?.dispose();
      setReady(false);
    };
  }, [draws]);

  return (
    <div aria-hidden className={cx("relative overflow-hidden", className)}>
      <Picture src={src} hidden={ready} />
      <div ref={host} className={cx("absolute inset-0 [&_canvas]:!touch-pan-y", !interactive && "pointer-events-none", !src && "transition-opacity duration-300", ready ? "opacity-100" : "opacity-0")} />
    </div>
  );
}
