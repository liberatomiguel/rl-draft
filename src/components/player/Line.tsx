"use client";

/** Player Career: one line over time, flat, with its last value marked. */

import { cx } from "@/lib/util";

export function Line({ points, label, height = 96, marks = [], format = String, className }: { points: readonly (readonly [number, number])[]; label: string; height?: number; /** Vertical ticks with a name (the seasons). */ marks?: readonly { x: number; t: string }[]; format?: (v: number) => string; className?: string }) {
  if (points.length < 2) return null;
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, x1] = [xs[0], xs[xs.length - 1]];
  const [lo, hi] = [Math.min(...ys), Math.max(...ys)];
  const pad = Math.max(1, (hi - lo) * 0.15);
  const X = (x: number) => ((x - x0) / Math.max(1, x1 - x0)) * 100;
  const Y = (y: number) => (1 - (y - lo + pad) / (hi - lo + pad * 2)) * 100;
  const last = points[points.length - 1];
  return (
    <figure className={cx("min-w-0", className)}>
      <div className="relative" style={{ height }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" role="img" aria-label={`${label}: ${format(points[0][1])}, ${format(last[1])}`}>
          {marks.map((m) => (
            <path key={m.x} d={`M${X(m.x)} 0V100`} stroke="var(--line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          <polyline points={points.map(([x, y]) => `${X(x).toFixed(2)},${Y(y).toFixed(2)}`).join(" ")} fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span aria-hidden className="absolute right-0 size-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-ink" style={{ top: `${Y(last[1])}%` }} />
      </div>
      {marks.length ? (
        <figcaption className="relative mt-1 h-4 text-[13px] leading-4 text-faint" aria-hidden>
          {marks.map((m) => (
            <span key={m.x} className="absolute" style={{ left: `${X(m.x)}%` }}>
              {m.t}
            </span>
          ))}
        </figcaption>
      ) : null}
    </figure>
  );
}
