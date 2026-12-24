"use client";

/** Player Career: the picture of a programme's training game, in his colour. The box keeps its place until it is there. */

import { useEffect, useState } from "react";
import type { ProgramId } from "@/config/playerCareer";
import { cx } from "@/lib/util";
import { drillStill } from "./drillStill";

export function DrillArt({ p, tone, className }: { p: ProgramId; tone: string; className?: string }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let gone = false;
    void drillStill(p, tone).then((x) => !gone && setSrc(x));
    return () => {
      gone = true;
    };
  }, [p, tone]);
  return (
    <span aria-hidden className={cx("relative block overflow-hidden bg-[#0f1c46]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- drawn on this device */}
      {src ? <img src={src} alt="" draggable={false} className="absolute inset-0 size-full object-cover" /> : null}
    </span>
  );
}
