import { cx } from "@/lib/util";

/** One fact: what it is on the left, its value on the right. */
export function Line({ label, value, tone = "text-ink", hint }: { label: React.ReactNode; value: React.ReactNode; tone?: string; hint?: React.ReactNode }) {
  return (
    <div className="flex min-h-8 items-center justify-between gap-3 py-1 text-[15px] leading-snug max-sm:min-h-7 max-sm:py-0.5 max-sm:text-sm">
      <dt className="flex min-w-0 items-center gap-2 text-sub">
        <span className="min-w-0">{label}</span>
        {hint}
      </dt>
      <dd className={cx("shrink-0 text-right font-semibold tabular-nums", tone)}>{value}</dd>
    </div>
  );
}
