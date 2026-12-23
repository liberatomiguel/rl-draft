"use client";

/** The anchor of Finances: what is in the bank with its history, beside what each Monday brings in and costs. */

import { CAREER_PAYROLL } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { firstDayOfWeek } from "@/engine/career/calendar";
import { nextPaydayFor, type WeeklyStatement } from "@/engine/career/economy";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";
import { balanceHistoryOf, runwayWeeksOf, weeklyStatementOf } from "@/store/careerFlow";
import { hqFinanceOf } from "@/store/careerHq";
import { dateOfDay } from "@/components/career/careerUi";
import { clubIncomeOf } from "@/components/career/clubPyramidView";
import { formatDateTiny } from "@/components/career/dateText";
import { BoardHead } from "@/components/ui/BoardHead";
import { BalanceHistory } from "./BalanceHistory";
import { Line } from "./Line";

const compact = (n: number) => formatMoney(n, { compact: true });

function linesOf(C: CareerCopy, st: WeeklyStatement) {
  const L = C.finances.line;
  const rows = (list: [string, number][]) => list.filter(([, n]) => n !== 0).map(([label, amount]) => ({ label, amount }));
  return {
    income: rows([[C.orgmode.money.sponsor, st.sponsorBase], [L.foundingPartner, st.foundingPartner], [L.rescuePartner, st.rescuePartner]]),
    costs: rows([
      [L.payroll, st.payroll],
      [L.coach, st.coach],
      [L.psychologist, st.psychologist],
      [L.staff, st.staff],
      [L.upkeep, st.upkeep],
      [L.bankPayment, st.bankPayment],
      [L.sponsorFine, st.sponsorFine],
    ]),
  };
}

/** One side of the week: its total against the other side's as a bar, then what makes it (a single source sits by the label). */
function Side({ label, total, share, rows, gain }: { label: string; total: number; share: number; rows: { label: string; amount: number }[]; gain?: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="flex min-w-0 items-baseline gap-2.5 text-[15px] font-semibold text-ink">{label}{rows.length === 1 ? <span className="font-normal text-sub">{rows[0].label}</span> : null}</h3>
        <p className={cx("display text-xl font-bold leading-none tabular-nums", gain && total > 0 ? "text-good" : "text-ink")}>{compact(total)}</p>
      </div>
      <div aria-hidden className="mt-2 h-1.5 rounded-full bg-white/8">
        <div className={cx("h-full rounded-full", gain ? "bg-good" : "bg-ink")} style={{ width: `${share * 100}%` }} />
      </div>
      {rows.length > 1 ? (
        <dl className="mt-1.5">
          {rows.map((r) => (
            <Line key={r.label} label={r.label} value={compact(r.amount)} />
          ))}
        </dl>
      ) : null}
    </div>
  );
}

export function BalanceBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const K = C.finances.desk;
  const D = C.dates;
  const fin = save.finances;
  const st = weeklyStatementOf(save);
  const { income, costs } = linesOf(C, st);
  const runway = runwayWeeksOf(save, st.net);
  const projection = hqFinanceOf(save).projection;
  const payday = nextPaydayFor(save.clock);
  const share = clubIncomeOf(save)?.share ?? null;
  const live = save.phase !== "ended" && projection.mondays > 0;
  const top = Math.max(1, st.income, st.expenses);
  return (
    <div id="career-finance-summary" data-tour="finances-overview" className="grid scroll-mt-24 gap-4 lg:grid-cols-5">
      <section aria-label={C.finances.balance} className="panel flex min-w-0 flex-col p-4 sm:p-5 lg:col-span-3">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <p className={cx("display text-4xl font-bold leading-none tabular-nums sm:text-5xl", fin.balance < 0 ? "text-bad" : "text-ink")}>{formatMoney(fin.balance)}</p>
          {fin.balance < 0 ? null : <p className={cx("text-[15px]", runway !== null && runway <= CAREER_PAYROLL.runwayWarnWeeks ? "font-semibold text-bad" : "text-sub")}>{runway === null ? K.grows : K.lasts(runway)}</p>}
        </div>
        <div className="mt-5 flex flex-1 flex-col">
          <BalanceHistory
            ring={balanceHistoryOf(save)}
            ahead={live ? { s: projection.seasonIndex, w: Math.ceil(projection.day / 7), d: projection.day, b: projection.balance } : null}
          />
          {live ? (
            <p className={cx("mt-2 text-right text-[13px]", projection.balance < 0 ? "text-bad" : "text-sub")}>
              {K.ahead(compact(projection.balance), formatDateTiny(D, dateOfDay(projection.seasonIndex, projection.day, save)))}
            </p>
          ) : null}
        </div>
      </section>

      <section className="panel min-w-0 p-4 sm:p-5 lg:col-span-2">
        <BoardHead title={K.week} right={<span className="text-[13px] tabular-nums text-sub">{formatDateTiny(D, dateOfDay(payday.seasonIndex, payday.day, save))}</span>} />
        <p className={cx("display text-3xl font-bold leading-none tabular-nums", st.net >= 0 ? "text-good" : "text-bad")}>{formatMoneyDelta(st.net, { compact: true })}</p>
        <div className="mt-5 space-y-4">
          <Side label={C.finances.income} total={st.income} share={st.income / top} rows={income} gain />
          <Side label={C.finances.expenses} total={st.expenses} share={st.expenses / top} rows={costs} />
        </div>
        {share?.nextWeek ? (
          <dl className="mt-3">
            <Line
              label={K.share}
              value={
                <span className="flex gap-3">
                  <span className="font-normal text-sub">{formatDateTiny(D, dateOfDay(save.clock.seasonIndex, firstDayOfWeek(share.nextWeek), save))}</span>
                  <span className="text-good">{`+${compact(share.amount)}`}</span>
                </span>
              }
            />
          </dl>
        ) : null}
      </section>
    </div>
  );
}
