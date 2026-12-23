/** The cycle as its days: one stroke a day, the days gone filled, today taller. Drawn in the ink of its ground. */

import { cx } from "@/lib/util";

export function CycleDays({ length, dayOf, label, className }: { length: number; dayOf: number; label: string; className?: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={length}
      aria-valuenow={Math.max(0, dayOf - 1)}
      className={cx("flex h-6 items-center gap-[3px]", className)}
    >
      {Array.from({ length }, (_, i) => (
        <span key={i} className={cx("min-w-0 flex-1 -skew-x-12 rounded-[1px] bg-current", i + 1 === dayOf ? "h-6" : "h-3.5", i + 1 > dayOf && "opacity-25")} />
      ))}
    </div>
  );
}
