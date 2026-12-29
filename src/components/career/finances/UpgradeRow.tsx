import type { ReactNode } from "react";
import { cx } from "@/lib/util";

/** One thing the club can buy or hire: its icon, what it does, what it costs, and its action at the same place in every row. */
export function UpgradeRow({ icon, name, tag, steps, effect, note, noteTone = "text-faint", price, base, unit, quiet, action }: {
  icon: ReactNode;
  name: string;
  tag?: ReactNode;
  /** A facility's levels: built and in all. */
  steps?: { level: number; max: number };
  effect: string;
  note?: string | null;
  noteTone?: string;
  price?: string | null;
  /** The price before a discount. */
  base?: string | null;
  unit?: string | null;
  /** Not reachable yet, or already bought. */
  quiet?: boolean;
  action: ReactNode;
}) {
  return (
    <li className="flex items-center gap-3 py-2.5 max-sm:gap-3 max-sm:py-2 max-sm:border-t max-sm:border-line max-sm:first:border-t-0">
      <span aria-hidden className={cx("flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] max-sm:hidden [&_svg]:size-5", quiet ? "text-faint" : "text-ink")}>{icon}</span>
      <div className="min-w-0 flex-1">
        <p className={cx("flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-semibold leading-tight", quiet ? "text-sub" : "text-ink")}>
          {name}
          {steps && steps.max > 1 ? (
            <span className="flex gap-0.5" role="img" aria-label={`${steps.level}/${steps.max}`}>
              {Array.from({ length: steps.max }, (_, i) => (
                <span key={i} className={cx("h-1.5 w-4 rounded-full", i < steps.level ? "bg-ink" : "bg-white/12")} />
              ))}
            </span>
          ) : null}
          {tag}
        </p>
        <p className="mt-1 text-[13px] leading-snug text-sub max-sm:mt-0.5 max-sm:leading-tight">{effect}</p>
        {note ? <p className={cx("mt-0.5 text-[13px] leading-snug", noteTone)}>{note}</p> : null}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-0.5 sm:flex-row sm:items-center sm:gap-4">
        {price ? (
          <p className="text-right max-sm:flex max-sm:items-baseline max-sm:gap-1.5">
            {base ? <s className="mr-1.5 text-[13px] text-faint">{base}</s> : null}
            <span className={cx("display text-lg font-bold leading-none tabular-nums max-sm:text-[15px]", quiet ? "text-faint" : "text-ink")}>{price}</span>
            {unit ? <span className="block text-[13px] leading-tight text-faint">{unit}</span> : null}
          </p>
        ) : null}
        <div className="flex w-[6.75rem] items-center justify-end sm:w-[7.5rem] sm:justify-center max-sm:[&>button]:!px-1.5 max-sm:[&>button]:whitespace-nowrap max-sm:[&>button]:!text-[11px] max-sm:[&>button]:!tracking-normal">{action}</div>
      </div>
    </li>
  );
}

/** What stands in the action's place when there is nothing to press. */
export function RowState({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return <span className="flex items-center justify-center gap-1.5 text-center text-[13px] font-semibold leading-tight text-sub [&_svg]:size-3.5 [&_svg]:shrink-0">{icon}{children}</span>;
}
