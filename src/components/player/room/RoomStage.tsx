"use client";

/**
 * Player Career: his home, live in 3D. Its picture is there first; the engine takes over when it is ready. Without
 * WebGL the picture of the home stays. Transparent: the ground is the parent's.
 */

import { useEffect, useRef, useState } from "react";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import type { PlayerSave } from "@/engine/player/types";
import { cx } from "@/lib/util";
import { artSrc, isPhone, loadRoom, roomSupported, type RoomHandle, type RoomThing } from "./roomApi";
import { useRoomState } from "./useRoomState";

export function RoomStage({ s, className, focus = null, onPick, label }: { s: PlayerSave; className?: string; focus?: RoomThing | null; onPick?: (id: RoomThing) => void; label?: string }) {
  const { state, crest } = useRoomState(s);
  const reduced = useMatchReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const room = useRef<RoomHandle | null>(null);
  const [ready, setReady] = useState(false);
  const latest = useRef({ state, focus, onPick });

  useEffect(() => {
    const was = latest.current;
    latest.current = { state, focus, onPick };
    if (was.state !== state) void room.current?.setState(state);
    if (was.focus !== focus) room.current?.focus(focus);
  }, [state, focus, onPick]);

  useEffect(() => {
    const el = host.current;
    if (!el || !roomSupported()) return;
    let gone = false;
    loadRoom()
      .then((m) => {
        if (gone) return;
        const h = m.createRoom(el, {
          state: latest.current.state,
          quality: isPhone() ? "lite" : "full",
          reducedMotion: reduced,
          interactive: Boolean(latest.current.onPick),
          onPick: (id) => latest.current.onPick?.(id),
          onReady: () => !gone && setReady(true),
        });
        room.current = h;
        h.focus(latest.current.focus);
      })
      .catch(() => {}); // the picture stays
    return () => {
      gone = true;
      room.current?.dispose();
      room.current = null;
      setReady(false);
    };
  }, [reduced]);

  return (
    <div role="img" aria-label={label} className={cx("relative overflow-hidden", className)}>
      {crest}
      {/* eslint-disable-next-line @next/next/no-img-element -- prebuilt, already sized and hashed (public/room) */}
      <img src={artSrc("home", s.gear.home) ?? undefined} alt="" className={cx("absolute inset-0 size-full object-contain transition-opacity duration-500", ready && "opacity-0")} />
      <div ref={host} className={cx("absolute inset-0 transition-opacity duration-500 [&_canvas]:!touch-pan-y", ready ? "opacity-100" : "opacity-0")} />
    </div>
  );
}
