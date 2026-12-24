"use client";

import { useEffect, useState } from "react";
import type { PlayerSave } from "@/engine/player/types";
import { cx } from "@/lib/util";
import { artSrc, roomPicture } from "./roomApi";
import { useRoomState } from "./useRoomState";

/** A picture of his home as it is today, for cards and lists. The empty home stands in while it is drawn. */
export function RoomStill({ s, className }: { s: PlayerSave; className?: string }) {
  const { state, crest } = useRoomState(s);
  const [shot, setShot] = useState<{ of: typeof state; src: string | null } | null>(null);
  useEffect(() => {
    let gone = false;
    void roomPicture(state).then((src) => !gone && setShot({ of: state, src }));
    return () => {
      gone = true;
    };
  }, [state]);
  return (
    <div aria-hidden className={cx("relative aspect-[1040/600]", className)}>
      {crest}
      {/* eslint-disable-next-line @next/next/no-img-element -- drawn on this device, or prebuilt (public/room) */}
      <img src={shot?.src ?? artSrc("home", s.gear.home) ?? undefined} alt="" draggable={false} className="absolute inset-0 size-full object-contain" />
    </div>
  );
}
