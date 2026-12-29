import type { CareerCopy } from "@/content/careerCopy";
import type { MandateTerms } from "@/engine/career/boardTypes";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";

const sign = (n: number) => (n > 0 ? "+" : n < 0 ? "−" : "");

/** What a goal gives or costs, a term at a time: the figure, then what it moves. */
export function Terms({ t, C, className }: { t: MandateTerms; C: CareerCopy; className?: string }) {
  const K = C.board.mandate;
  const items: { value: string; unit: string; short: string; good: boolean }[] = [];
  if (t.confidence) items.push({ value: `${sign(t.confidence)}${Math.abs(t.confidence)}`, unit: K.confidenceUnit, short: K.confidenceShort, good: t.confidence > 0 });
  if (t.budget) items.push({ value: `${sign(t.budget)}${Math.round(Math.abs(t.budget) * 100)}%`, unit: K.budgetUnit, short: K.budgetShort, good: t.budget > 0 });
  if (t.bonus > 0) items.push({ value: formatMoney(t.bonus, { compact: true }), unit: K.bonusUnit, short: K.bonusShort, good: true });
  if (!items.length) return <span className={cx("text-[13px] text-faint", className)}>{K.noChange}</span>;
  return (
    <span className={cx("flex flex-col gap-1 max-sm:flex-row max-sm:flex-wrap max-sm:gap-x-3 max-sm:gap-y-0", className)}>
      {items.map((i) => (
        <span key={i.unit} className="flex items-baseline gap-1.5 leading-tight max-sm:gap-1">
          <span className={cx("display text-[17px] font-bold tabular-nums max-sm:text-[15px]", i.good ? "text-good" : "text-bad")}>{i.value}</span>
          <span className="text-[13px] text-sub max-sm:hidden">{i.unit}</span>
          <span className="text-[13px] text-sub sm:hidden">{i.short}</span>
        </span>
      ))}
    </span>
  );
}
