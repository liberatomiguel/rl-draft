import { cx } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";

export interface StatColumn {
  key: string;
  label: string;
  /** Left out on a phone. */
  wide?: boolean;
}

export interface StatRow {
  name: string;
  mvp?: boolean;
  /** One value per column, in order. */
  values: (string | number)[];
}

/** One side's players: a name and their numbers, the last column the one that sums them up. */
export function StatTable({ caption, columns, rows, player, mvpLabel, className }: { caption?: string; columns: StatColumn[]; rows: StatRow[]; player: string; mvpLabel: string; className?: string }) {
  const last = columns.length - 1;
  return (
    <table className={cx("w-full table-fixed text-sm", className)}>
      {caption ? <caption className="sr-only">{caption}</caption> : null}
      <thead>
        <tr className="text-[13px] text-faint">
          <th scope="col" className="w-[42%] pb-1.5 text-left font-normal"><span className={caption ? "block truncate" : "sr-only"}>{caption ?? player}</span></th>
          {columns.map((c) => <th key={c.key} scope="col" className={cx("pb-1.5 text-right font-normal", c.wide && "max-sm:hidden")}>{c.label}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name} className="border-t border-line">
            <td className="py-2.5 pr-2">
              <span className="flex min-w-0 items-center gap-2">
                <span className="truncate text-[15px] font-semibold text-ink">{r.name}</span>
                {r.mvp ? <Badge tone="gold">{mvpLabel}</Badge> : null}
              </span>
            </td>
            {columns.map((c, i) => (
              <td key={c.key} className={cx("py-2.5 text-right tabular-nums", i === last ? "display text-base font-bold text-ink" : "text-sub", c.wide && "max-sm:hidden")}>{r.values[i]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
