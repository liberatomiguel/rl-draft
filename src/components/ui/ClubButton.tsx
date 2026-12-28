"use client";

import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/util";
import { HEAVY_BUSY, useHeavyTap } from "@/components/ui/useHeavyTap";

/** A club field's button (`.club-button`) that answers the tap before it computes (#444). */
export function HeavyClubButton({ quiet, className, onClick, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { quiet?: boolean }) {
  const tap = useHeavyTap(onClick);
  return (
    <button
      type="button"
      {...props}
      aria-busy={tap.busy || undefined}
      onClick={tap.onClick}
      className={cx("club-button", quiet && "club-button-quiet", tap.busy && HEAVY_BUSY, className)}
    />
  );
}
