"use client";

/** What each Monday brings in and costs, as one short bill with its total; under it, the wages against the board's limit. */

import type { CareerCopy } from "@/content/careerCopy";
import { seasonBudgetOf } from "@/engine/career/budget";
import { firstDayOfWeek } from "@/engine/career/calendar";
import { nextPaydayFor } from "@/engine/career/economy";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";
import { weeklyStatementOf } from "@/store/careerFlow";
import { dateOfDay } from "@/components/career/careerUi";
import { clubIncomeOf } from "@/components/career/clubPyramidView";
import { formatDateTiny } from "@/components/career/dateText";
import { BoardHead } from "@/components/ui/BoardHead";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Line } from "./Line";

const compact = (n: number) => formatMoney(n, { compact: true });
const delta = (n: number) => formatMoneyDelta(n, { compact: true });

export function WeekBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const K = C.finances.desk;
  const L = C.finances.line;
  const D = C.dates;
  const st = weeklyStatementOf(save);
  const payday = nextPaydayFor(save.clock);
  const share = clubIncomeOf(save)?.share ?? null;
  const wages = seasonBudgetOf(save);
  const some = (list: [string, number][]) => list.filter(([, n]) => n !== 0);
  const income = some([[C.orgmode.money.sponsor, st.sponsorBase], [L.foundingPartner, st.foundingPartner], [L.rescuePartner, st.rescuePartner]]);
  // The small standing costs are one line; its parts are behind the hint.
  const standing = some([[L.coach, st.coach], [L.psychologist, st.psychologist], [L.staff, st.staff], [L.upkeep, st.upkeep]]);
  const standingTotal = standing.reduce((n, [, v]) => n + v, 0);
  const others = some([[L.bankPayment, st.bankPayment], [L.sponsorFine, st.sponsorFine]]);
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <BoardHead title={K.week} tight right={
        <span className="flex items-baseline gap-3 text-[13px] tabular-nums text-sub">
          {formatDateTiny(D, dateOfDay(payday.seasonIndex, payday.day, save))}
          <span className={cx("display text-xl font-bold leading-none sm:hidden", st.net >= 0 ? "text-good" : "text-bad")}>{delta(st.net)}</span>
        </span>
      } />
      <dl>
        {income.map(([label, n]) => <Line key={label} label={label} value={delta(n)} tone="text-good" />)}
        {st.payroll ? <Line label={L.payroll} value={delta(-st.payroll)} /> : null}
        {standing.length === 1 ? <Line label={standing[0][0]} value={delta(-standing[0][1])} /> : null}
        {standing.length > 1 ? (
          <Line
            label={K.staffUpkeep}
            hint={<Hint label={K.staffUpkeep}>{standing.map(([label, n]) => <span key={label} className="block">{label}: {compact(n)}</span>)}</Hint>}
            value={delta(-standingTotal)}
          />
        ) : null}
        {others.map(([label, n]) => <Line key={label} label={label} value={delta(-n)} />)}
      </dl>
      <p className={cx("display mt-2 border-t border-line pt-3 text-right text-3xl font-bold leading-none tabular-nums max-sm:hidden", st.net >= 0 ? "text-good" : "text-bad")}>{delta(st.net)}</p>
      {share?.nextWeek ? (
        <dl className="mt-3 max-sm:mt-0">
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
      {wages?.wageCeiling ? (
        <div className="mt-4 max-sm:mt-1">
          <div className="flex items-baseline justify-between gap-3 text-[15px] max-sm:text-sm">
            <span className="text-sub">{K.wages}</span>
            <span className={cx("font-semibold tabular-nums", wages.overCeiling ? "text-bad" : "text-ink")}>{compact(wages.wageBill)} / {compact(wages.wageCeiling)}</span>
          </div>
          <ProgressBar value={wages.wageBill / wages.wageCeiling} tone={wages.overCeiling ? "orange" : "blue"} label={K.wages} className="mt-2" />
        </div>
      ) : null}
    </section>
  );
}
