"use client";

/**
 * An established org's season: the board's budget, what is free to spend once
 * the season's bills are counted, and the wages against the board's limit
 * (`seasonMoneyOf`, `seasonBudgetOf`).
 */

import type { CareerCopy } from "@/content/careerCopy";
import { seasonBudgetOf, seasonMoneyOf } from "@/engine/career/budget";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { AppLink } from "@/components/ui/AppLink";
import { BoardHead } from "@/components/ui/BoardHead";
import { buttonClass } from "@/components/ui/Button";

const compact = (n: number) => formatMoney(n, { compact: true });

function Figure({ label, value, tone = "text-ink", swatch }: { label: string; value: string; tone?: string; swatch?: string }) {
  return (
    <div className="min-w-0">
      <p className={cx("display text-2xl font-bold leading-none tabular-nums sm:text-3xl", tone)}>{value}</p>
      <p className="mt-1.5 flex items-center gap-1.5 text-[13px] leading-tight text-sub">
        {swatch ? <span aria-hidden className={cx("size-2 shrink-0 rounded-[2px]", swatch)} /> : null}
        {label}
      </p>
    </div>
  );
}

export function SeasonMoneyBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const m = seasonMoneyOf(save);
  const b = seasonBudgetOf(save);
  if (!m || !b) return null;
  const M = C.orgmode.money;
  const K = C.finances.desk;
  const pending = !m.budget.paid;
  // The season's money: the cash, the budget while it is still to be paid, the income to come.
  const pool = m.cash + (pending ? m.budget.amount : 0) + m.incomeToCome.total;
  const kept = pending ? 0 : m.keepBack.amount;
  const free = pool - m.commitments.total - kept;
  const short = free < 0;
  const scale = Math.max(1, pool, m.commitments.total + kept);
  const pct = (n: number) => `${Math.max(0, Math.min(100, (n / scale) * 100))}%`;
  const ceiling = b.wageCeiling;
  return (
    <section id="career-season-budget" className="panel scroll-mt-24 p-4 sm:p-5">
      <BoardHead title={M.title} right={pending ? <AppLink href="/career/board" className={buttonClass("secondary", "sm")}>{M.readMandate}</AppLink> : undefined} />
      <div className="grid gap-x-8 gap-y-6 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            <Figure label={K.budget} value={compact(m.budget.amount)} />
            <Figure label={M.commitments} value={compact(m.commitments.total)} swatch="bg-ink/60" />
            {kept > 0 ? <Figure label={M.kept} value={compact(kept)} swatch="bg-ink/25" /> : null}
            <Figure label={pending ? M.projectedEnd : short ? M.short : M.freeToSpend} value={compact(free)} tone={short ? "text-bad" : "text-good"} swatch={short ? "bg-bad" : "bg-good"} />
          </div>
          <div aria-hidden className="mt-4 flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-white/8">
            <span className="bg-ink/60" style={{ width: pct(Math.min(m.commitments.total, pool)) }} />
            {kept > 0 ? <span className="bg-ink/25" style={{ width: pct(Math.min(kept, Math.max(0, pool - m.commitments.total))) }} /> : null}
            <span className={short ? "bg-bad" : "bg-good"} style={{ width: pct(Math.abs(free)) }} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-2">
          <div className="flex items-end justify-between gap-4">
            <Figure label={K.wages} value={compact(b.wageBill)} tone={b.overCeiling ? "text-bad" : "text-ink"} />
            {ceiling ? <p className="text-[13px] tabular-nums text-sub">{K.wageLimit(compact(ceiling))}</p> : null}
          </div>
          {ceiling ? (
            <div role="meter" aria-valuenow={b.wageBill} aria-valuemin={0} aria-valuemax={ceiling} aria-label={K.wages} className="h-2.5 overflow-hidden rounded-full bg-white/8">
              <div className={cx("h-full rounded-full", b.overCeiling ? "bg-bad" : "bg-ink/60")} style={{ width: `${Math.min(100, (b.wageBill / ceiling) * 100)}%` }} />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
