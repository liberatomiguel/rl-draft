import { cx } from "@/lib/util";
import type { GrowthRoad } from "@/components/career/training/growthRoad";

/** The road as a bar: one section a point, today in blue, the cycle's part in green (red when it takes), his potential's range lighter at the end. */
export function GrowthRoadBar({ road, peak, label, className }: { road: GrowthRoad; peak?: boolean; label: string; className?: string }) {
  const pct = (v: number) => `${v * 100}%`;
  const dense = road.marks.length > 7;
  return (
    <div role="img" aria-label={label} className={className}>
      <div className="relative h-3.5 overflow-hidden rounded-[4px] bg-white/[0.07]">
        <span className="absolute inset-y-0 right-0 bg-white/[0.09]" style={{ left: pct(road.bandFrom) }} />
        <span className={cx("absolute inset-y-0 left-0", peak ? "bg-amber-300" : "bg-blue")} style={{ width: peak ? "100%" : pct(road.fill) }} />
        {peak ? null : (
          <span className={cx("absolute inset-y-0 min-w-[3px]", road.move.up ? "bg-good" : "bg-bad")} style={{ left: pct(road.move.from), width: pct(road.move.to - road.move.from) }} />
        )}
        {peak ? null : road.marks.map((m) => <span key={m.point} className="absolute inset-y-0 w-[3px] -translate-x-1/2 -skew-x-12 bg-surface" style={{ left: pct(m.at) }} />)}
      </div>
      {peak || road.marks.length === 0 ? null : (
        <div className="relative mt-1.5 h-4 text-[13px] font-semibold leading-4 tabular-nums text-faint" aria-hidden>
          {road.marks.map((m, i) => (
            <span key={m.point} className={cx("absolute -translate-x-1/2", i === 0 && "text-ink", dense && i % 2 === 1 && "max-sm:hidden")} style={{ left: pct(m.at) }}>
              {m.point}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
