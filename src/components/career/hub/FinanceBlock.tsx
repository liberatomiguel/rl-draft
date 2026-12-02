"use client";

/**
 * Road to Worlds hub — THE FINANCE BLOCK (rc.34 UX-01e, H5 / 4-A; rc.35:
 * Miguel found rc.34's rows too much text — "earlier was better"). Visual,
 * key numbers only: the balance with its week trend and the Monday line
 * (tap: rc.33's larger chart). Everything else lives in Finances (link).
 * Figures from store/careerHq.hqFinanceOf.
 * rc.36 (POL-02, Miguel on rc.35): only the balance, the weekly out, the
 * chart, and the next-payroll and runway LINES — full-width icon lines
 * instead of rc.35's tiles (which truncated at 360 px), no debt tile or
 * badge (the emergency loan keeps its own HQ card, NowCards' DebtCard).
 */

import { useMemo, useState } from "react";
import { CAREER_HQ, CAREER_PAYROLL } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { seasonMoneyOf } from "@/engine/career/budget";
import { establishedOf } from "@/engine/career/established";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";
import { backerLineOf, balanceHistoryOf, nextBreachOutcomeOf } from "@/store/careerFlow";
import { hqFinanceOf } from "@/store/careerHq";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateShort } from "@/components/career/dateText";
import { MoneyChange } from "@/components/career/finances/MoneyChange";
import { BalanceHistory } from "@/components/career/finances/BalanceHistory";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { CalendarIcon, HourglassIcon, TrendIcon } from "@/components/ui/icons";
import { BLOCK_LINK, RAIL_HEAD, RAIL_TITLE } from "@/components/career/hub/hubShared";

/** A small line of the recorded Monday balances (no axes; the chart opens larger). */
function MondayLine({ points }: { points: number[] }) {
  const W = 120;
  const H = 44;
  const min = Math.min(...points, 0);
  const max = Math.max(...points, 0);
  const span = max - min || 1;
  const x = (i: number) => (points.length === 1 ? W / 2 : (i / (points.length - 1)) * W);
  const y = (v: number) => H - ((v - min) / span) * H;
  const d = points.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const last = points[points.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-14 w-36 sm:w-40" aria-hidden preserveAspectRatio="none">
      {min < 0 ? <line x1={0} x2={W} y1={y(0)} y2={y(0)} className="stroke-white/20" strokeDasharray="2 3" /> : null}
      <path d={d} fill="none" strokeWidth={1.6} className={last < 0 ? "stroke-bad" : "stroke-cyan"} />
    </svg>
  );
}

/** rc.36: one full-width line — icon, label, the value on the right (toned when it warns). */
function Line({ icon, label, value, tone }: { icon: React.ReactNode; label: string; value: string; tone?: "bad" | "warn" | "good" }) {
  return (
    <div className="flex items-center gap-2 py-1">
      <span
        className={cx(
          "flex h-4 w-4 shrink-0 items-center justify-center",
          tone === "bad" ? "text-bad" : tone === "warn" ? "text-orange-bright" : tone === "good" ? "text-good" : "text-blue-bright",
        )}
      >
        {icon}
      </span>
      <span className="kicker shrink-0">{label}</span>
      <span
        className={cx(
          "ml-auto min-w-0 truncate text-right text-[11px] font-medium",
          tone === "bad" ? "text-bad" : tone === "warn" ? "text-orange-bright" : "text-ink",
        )}
      >
        {value}
      </span>
    </div>
  );
}

export function FinanceBlock({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const [chartOpen, setChartOpen] = useState(false);
  const f = useMemo(() => hqFinanceOf(save), [save]);
  const ring = balanceHistoryOf(save);
  const line = ring.slice(-CAREER_HQ.tileChartWeeks).map((m) => m.b);
  const D = C.dates;
  const money = (n: number) => formatMoney(n, { compact: true });
  const cashTight = f.runway !== null && f.runway <= CAREER_PAYROLL.runwayWarnWeeks;
  const ended = save.phase === "ended";
  const money_ = useMemo(() => (establishedOf(save) ? seasonMoneyOf(save) : null), [save]);

  return (
    <div>
      <div className={RAIL_HEAD}>
        <h3 className={RAIL_TITLE}>{C.hub.financesTitle}</h3>
        <AppLink href="/career/finances" className={BLOCK_LINK}>{C.hub.financesOpen}</AppLink>
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className={cx("display text-3xl font-bold leading-none", f.balance < 0 ? "text-bad" : "text-ink")}>{money(f.balance)}</p>
          <MoneyChange save={save} />
          {!ended ? (
            <p className={cx("mt-1.5 inline-flex items-center gap-1 text-xs font-semibold", f.net >= 0 ? "text-good" : "text-bad")}>
              <TrendIcon className="h-3.5 w-3.5" down={f.net < 0} />
              {C.hub.financePerWeek(formatMoneyDelta(f.net, { compact: true }))}
            </p>
          ) : null}
        </div>
        {/* decision 4-A: the recorded Mondays; the tap opens rc.33's chart. */}
        <button
          type="button"
          onClick={() => setChartOpen(true)}
          aria-label={C.finances.chartOpen}
          title={C.finances.chartOpen}
          className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg px-1 py-2 transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-cyan/60"
        >
          {line.length >= 2 ? <MondayLine points={line} /> : <span className="px-1 text-[11px] text-faint">{C.finances.chartTitle}</span>}
        </button>
      </div>

      {/* rc9 ORG-UI (#272): an established org's board figure, the same one Finances ends its sum on. */}
      {!ended && money_ && money_.budget.paid ? (
        <p className="mt-3 flex items-baseline justify-between gap-3 border-t border-line pt-2.5">
          <span className="kicker">{money_.freeToSpend < 0 ? C.orgmode.money.short : C.orgmode.money.freeToSpend}</span>
          <span className={cx("display text-base font-bold tabular-nums", money_.freeToSpend < 0 ? "text-bad" : "text-good")}>{money(money_.freeToSpend)}</span>
        </p>
      ) : null}

      {/* rc.36: the next payroll and the runway as two full-width lines. */}
      {!ended ? (
        <div className="mt-3 space-y-1 border-t border-line pt-2.5">
          <Line
            icon={<CalendarIcon className="h-4 w-4" />}
            label={C.hub.financePayroll}
            value={`${formatDateShort(D, dateOfDay(f.payroll.seasonIndex, f.payroll.day, save))} · ${money(f.payroll.amount)}`}
          />
          <Line
            icon={<HourglassIcon className="h-4 w-4" />}
            label={C.hub.financeRunway}
            value={f.runway === null ? C.hub.financeRunwayOk : C.hub.financeRunwayWeeks(f.runway)}
            tone={f.balance < 0 ? "bad" : cashTight ? "warn" : "good"}
          />
        </div>
      ) : null}

      {!ended && f.balance < 0 && !save.finances.loan ? (
        <p className="mt-2 text-[11px] leading-relaxed text-sub">
          {nextBreachOutcomeOf(save) === "rescue"
            ? C.hub.financeOverdraft(money(backerLineOf(save).floor))
            : C.finances.backerIdleNone(money(backerLineOf(save).floor))}
        </p>
      ) : null}

{/* rc.33 (UX-07): the larger chart (portal Modal; 360 px, no horizontal scroll). */}
      <Modal
        open={chartOpen}
        title={C.finances.chartTitle}
        onClose={() => setChartOpen(false)}
        wide
        actions={
          <Button variant="secondary" className="min-h-11" onClick={() => setChartOpen(false)}>
            {C.finances.chartClose}
          </Button>
        }
      >
        <BalanceHistory ring={ring} />
      </Modal>
    </div>
  );
}
