"use client";

import { cx } from "@/lib/util";
import { artSrc } from "./roomApi";

/** A render of the thing by itself, on nothing: the ground is the parent's. Homes are wide, everything else is square. */
export function ItemArt({ id, level, className }: { id: string; level?: number; className?: string }) {
  const src = artSrc(id, level);
  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element -- prebuilt, already sized and hashed (public/room)
  return <img src={src} alt="" loading="lazy" decoding="async" draggable={false} className={cx("object-contain", className)} />;
}
