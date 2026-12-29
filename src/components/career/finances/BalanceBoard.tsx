"use client";

/**
 * The anchor of Finances: what is in the bank, how long it lasts and, for an
 * established org, what is free to spend once the season's bills are counted
 * (`seasonMoneyOf`), beside the balance's history.
 */

import { CAREER_PAYROLL } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { seasonMoneyOf } from "@/engine/career/budget";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { balanceHistoryOf, runwayWeeksOf, weeklyStatementOf } from "@/store/careerFlow";
import { hqFinanceOf } from "@/store/careerHq";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { AppLink } from "@/components/ui/AppLink";
import { buttonClass } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { BalanceHistory } from "./BalanceHistory";

const compact = (n: number) => formatMoney(n, { compact: true });

/** What the season leaves to spend: the cash, the budget and the income to come, less the bills. */
function FreeToSpend({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const m = seasonMoneyOf(save);
  if (!m) return null;
  const M = C.orgmode.money;
  const pending = !m.budget.paid;
  const kept = pending ? 0 : m.keepBack.amount;
  const free = m.cash + (pending ? m.budget.amount : 0) + m.incomeToCome.total - m.commitments.total - kept;
  const label = pending ? M.projectedEnd : free < 0 ? M.short : M.freeToSpend;
  const parts = [
    `${C.finances.desk.budget}: ${compact(m.budget.amount)}`,
    `${M.commitments}: ${compact(m.commitments.total)}`,
    ...(kept > 0 ? [`${M.kept}: ${compact(kept)}`] : []),
  ];
  return (
    <div className="border-t border-line pt-4 max-sm:flex max-sm:flex-col-reverse max-sm:items-end max-sm:justify-end max-sm:border-0 max-sm:pt-0 max-sm:text-right">
      <p className="flex items-center gap-2 text-[15px] text-sub max-sm:mt-1.5 max-sm:text-[13px]">{label}<Hint label={label}>{parts.map((p) => <span key={p} className="block">{p}</span>)}</Hint></p>
      <p className={cx("display mt-1.5 text-3xl font-bold leading-none tabular-nums max-sm:mt-0 max-sm:text-[1.75rem] max-sm:leading-none", free < 0 ? "text-bad" : "text-good")}>{compact(free)}</p>
      {pending ? <AppLink href="/career/board" className={cx(buttonClass("secondary", "sm"), "mt-3 max-sm:order-first")}>{M.readMandate}</AppLink> : null}
    </div>
  );
}

export function BalanceBoard({ save, C, established }: { save: CareerSave; C: CareerCopy; established: boolean }) {
  const K = C.finances.desk;
  const balance = save.finances.balance;
  const runway = runwayWeeksOf(save, weeklyStatementOf(save).net);
  const projection = hqFinanceOf(save).projection;
  const live = save.phase !== "ended" && projection.mondays > 0;
  return (
    <section data-tour="finances-overview" aria-label={C.finances.balance} className="panel grid gap-x-8 gap-y-5 p-4 max-sm:gap-y-2 sm:p-5 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-4 max-sm:flex-row max-sm:justify-between lg:justify-between">
        <div>
          <p className={cx("display text-4xl font-bold leading-none tabular-nums max-sm:text-[1.75rem] max-sm:leading-none sm:text-5xl", balance < 0 ? "text-bad" : "text-ink")}>{formatMoney(balance)}</p>
          {balance < 0 ? null : <p className={cx("mt-2.5 text-[15px] max-sm:mt-1.5 max-sm:text-[13px]", runway !== null && runway <= CAREER_PAYROLL.runwayWarnWeeks ? "font-semibold text-bad" : "text-sub")}>{runway === null ? K.grows : K.lasts(runway)}</p>}
        </div>
        {established ? <FreeToSpend save={save} C={C} /> : null}
      </div>
      <div className="flex min-w-0 flex-col">
        <BalanceHistory
          ring={balanceHistoryOf(save)}
          ahead={live ? { s: projection.seasonIndex, w: Math.ceil(projection.day / 7), d: projection.day, b: projection.balance } : null}
        />
        {live ? (
          <p className={cx("mt-2 text-right text-[13px] max-sm:mt-1", projection.balance < 0 ? "text-bad" : "text-sub")}>
            {K.ahead(compact(projection.balance), formatDateTiny(C.dates, dateOfDay(projection.seasonIndex, projection.day, save)))}
          </p>
        ) : null}
      </div>
    </section>
  );
}
