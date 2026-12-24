import type { ReactNode } from "react";
import { cx } from "@/lib/util";

/** A round meter, with an icon inside if given. Decorative: the figure beside or in it says the same. */
export function ProgressRing({ value, done, width = 3, className, children }: { /** 0..1 */ value: number; done?: boolean; /** Stroke, in a 36-unit box. */ width?: number; className?: string; children?: ReactNode }) {
  const r = 18 - width / 2;
  const len = 2 * Math.PI * r;
  return (
    <span className={cx("relative grid shrink-0 place-items-center", className)}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="18" cy="18" r={r} fill="none" stroke="currentColor" strokeWidth={width} className="text-white/12" />
        {value > 0 ? <circle cx="18" cy="18" r={r} fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeDasharray={`${len * Math.min(1, value)} ${len}`} className={done ? "text-good" : "text-blue-bright"} /> : null}
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}
