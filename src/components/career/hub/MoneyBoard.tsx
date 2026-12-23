"use client";

/** HQ's money, small: the balance, its line and next Monday's change. A tap on the line opens the full chart. */

import { useState } from "react";
import { CAREER_HQ, CAREER_PAYROLL } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { seasonMoneyOf } from "@/engine/career/budget";
import { establishedOf } from "@/engine/career/established";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";
import { balanceHistoryOf } from "@/store/careerFlow";
import { hqFinanceOf } from "@/store/careerHq";
import { BalanceHistory } from "@/components/career/finances/BalanceHistory";
import { BoardHead } from "@/components/ui/BoardHead";
import { Modal } from "@/components/ui/Modal";

const compact = (n: number) => formatMoney(n, { compact: true });
const W = 160;
const H = 56;

/** The recorded Mondays, then a dashed run to the end of the split at today's pace. */
function MondayLine({ points, ahead }: { points: number[]; ahead: number | null }) {
  const all = ahead === null ? points : [...points, ahead];
  const min = Math.min(...all, 0);
  const span = Math.max(...all, 0) - min || 1;
  // The run ahead takes the last third, whatever the history's length.
  const past = ahead === null ? W : points.length > 1 ? (W * 2) / 3 : W / 6;
  const x = (i: number) => (points.length > 1 ? (i / (points.length - 1)) * past : past);
  const y = (v: number) => H - 4 - ((v - min) / span) * (H - 8);
  const line = points.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const last = points[points.length - 1];
  const tone = last < 0 ? "stroke-bad" : "stroke-blue-bright";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-14 w-full" aria-hidden preserveAspectRatio="none">
      <polygon points={`0,${y(0)} ${line} ${past},${y(0)}`} className={last < 0 ? "fill-bad" : "fill-blue"} opacity="0.22" />
      <polyline points={line} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" className={tone} />
      {ahead !== null ? <line x1={past} y1={y(last)} x2={W} y2={y(ahead)} strokeWidth="2" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" className={ahead < 0 ? "stroke-bad" : "stroke-sub"} /> : null}
    </svg>
  );
}

export function MoneyBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const [open, setOpen] = useState(false);
  const f = hqFinanceOf(save);
  const season = establishedOf(save) ? seasonMoneyOf(save) : null;
  const free = season?.budget.paid ? season.freeToSpend : null;
  const K = C.finances.desk;
  const ring = balanceHistoryOf(save);
  const points = ring.slice(-CAREER_HQ.tileChartWeeks).map((m) => m.b);
  const live = save.phase !== "ended" && f.projection.mondays > 0;
  const tight = f.runway !== null && f.runway <= CAREER_PAYROLL.runwayWarnWeeks;
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <BoardHead title={C.nav.finances} href="/career/finances" />
      <div className="flex items-end gap-4">
        <div className="shrink-0">
          <p className={cx("display text-3xl font-bold leading-none tabular-nums", f.balance < 0 ? "text-bad" : "text-ink")}>{compact(f.balance)}</p>
          {f.balance < 0 ? null : <p className={cx("mt-1.5 max-w-36 text-[13px] leading-snug", tight ? "font-semibold text-bad" : "text-sub")}>{f.runway === null ? K.grows : K.lasts(f.runway)}</p>}
        </div>
        {points.length > 0 ? (
          <button type="button" onClick={() => setOpen(true)} aria-label={C.finances.chartOpen} title={C.finances.chartOpen} className="min-w-0 flex-1 rounded-lg transition-colors hover:bg-white/[0.05]">
            <MondayLine points={points} ahead={live ? f.projection.balance : null} />
          </button>
        ) : null}
      </div>
      <dl className="mt-3 divide-y divide-line border-t border-line text-sm">
        <div className="flex items-baseline justify-between gap-3 py-2">
          <dt className="text-sub">{K.week}</dt>
          <dd className={cx("font-semibold tabular-nums", f.net >= 0 ? "text-good" : "text-bad")}>{formatMoneyDelta(f.net, { compact: true })}</dd>
        </div>
        {free !== null ? (
          <div className="flex items-baseline justify-between gap-3 pt-2">
            <dt className="text-sub">{free < 0 ? C.orgmode.money.short : C.orgmode.money.freeToSpend}</dt>
            <dd className={cx("font-semibold tabular-nums", free < 0 ? "text-bad" : "text-good")}>{compact(Math.abs(free))}</dd>
          </div>
        ) : null}
      </dl>
      <Modal open={open} title={C.finances.chartTitle} onClose={() => setOpen(false)} wide>
        <BalanceHistory ring={ring} ahead={live ? { s: f.projection.seasonIndex, w: Math.ceil(f.projection.day / 7), d: f.projection.day, b: f.projection.balance } : null} />
      </Modal>
    </section>
  );
}
