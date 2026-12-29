import { cx } from "@/lib/util";

/** How many wait behind a tab or a row. */
export function Count({ n, label, className }: { n: number; label: string; className?: string }) {
  return (
    <span aria-label={label} className={cx("inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-orange px-1 text-[11px] font-bold leading-none tabular-nums text-paper-ink", className)}>
      {n > 9 ? "9+" : n}
    </span>
  );
}
