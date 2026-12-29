"use client";

import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/util";
import { HEAVY_BUSY, useHeavyTap } from "./useHeavyTap";

/** `Button heavy` (#444) for a button with a look of its own: the press shows first, its work runs after that frame. */
export function HeavyTap({ className, onClick, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const tap = useHeavyTap(onClick);
  return <button type="button" aria-busy={tap.busy || undefined} className={cx(className, tap.busy && HEAVY_BUSY)} {...props} onClick={tap.onClick} />;
}
