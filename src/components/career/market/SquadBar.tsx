"use client";

/**
 * What a signing has to beat and what pays for it: the starting three on the
 * club's colour, then the money (the figures Finances shows).
 */

import { CAREER_PAYROLL } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { seasonBudgetOf, seasonMoneyOf } from "@/engine/career/budget";
import { establishedOf } from "@/engine/career/established";
import { startersOf } from "@/engine/career/mandate";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { runwayWeeksOf, weeklyStatementOf } from "@/store/careerFlow";

interface Figure {
  label: string;
  value: string;
  bad?: boolean;
}

const compact = (n: number) => formatMoney(n, { compact: true });

/** An established org spends inside the board's budget and wage limit; a founded club lives on its cash. */
function moneyOf(save: CareerSave, C: CareerCopy): Figure[] {
  const money = establishedOf(save) ? seasonMoneyOf(save) : null;
  const budget = money ? seasonBudgetOf(save) : null;
  if (money && budget) {
    const pending = !money.budget.paid;
    const free = pending ? money.projectedEnd + money.budget.amount : money.freeToSpend;
    const room = budget.wageCeiling === null ? null : budget.wageCeiling - budget.wageBill;
    const M = C.orgmode.money;
    return [
      { label: pending ? M.projectedEnd : free < 0 ? M.short : M.freeToSpend, value: compact(free), bad: free < 0 },
      room === null ? { label: C.finances.desk.wages, value: compact(budget.wageBill) } : { label: C.market.wageRoom, value: C.squad.perWeek(compact(room)), bad: room < 0 },
    ];
  }
  const st = weeklyStatementOf(save);
  const runway = save.finances.balance < 0 ? null : runwayWeeksOf(save, st.net);
  return [
    ...(runway === null ? [] : [{ label: C.market.cons.runway, value: C.market.runwayValue(runway), bad: runway <= CAREER_PAYROLL.runwayWarnWeeks }]),
    { label: C.finances.desk.wages, value: compact(st.payroll + st.coach) },
  ];
}

export function SquadBar({ save, C, window }: { save: CareerSave; C: CareerCopy; /** When the transfer window opens or closes: a phone reads it here, with the money. */ window: { open: boolean; text: string } }) {
  const starters = startersOf(save);
  return (
    <section className="panel mb-3 flex overflow-hidden sm:mb-4 max-sm:flex-col">
      {starters.length > 0 ? (
        <ul
          aria-label={C.market.yourStarters}
          className="grid min-w-0 auto-cols-fr grid-flow-col gap-3 bg-club px-3 py-1.5 text-club-ink sm:flex sm:gap-7 sm:py-2.5 sm:pl-5 sm:pr-11 sm:[clip-path:polygon(0_0,100%_0,calc(100%-1rem)_100%,0_100%)]"
        >
          {starters.map((p) => (
            <li key={p.id} className="flex min-w-0 items-center gap-1.5 sm:gap-2">
              <span className="display block text-lg font-semibold leading-none tabular-nums sm:text-xl">{Math.round(p.overall)}</span>
              <span className="display block min-w-0 truncate text-sm font-semibold uppercase leading-tight sm:text-[15px]">{p.name}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <dl className="flex min-w-0 flex-1 items-center gap-x-10 px-4 py-2.5 max-sm:justify-between max-sm:gap-x-2 max-sm:px-3 max-sm:py-1.5 sm:justify-end sm:px-5">
        <div className="min-w-0 sm:hidden">
          <dt className="text-xs leading-tight text-sub">{C.calendar.windowName}</dt>
          <dd className={cx("display whitespace-nowrap text-sm font-semibold leading-tight", window.open ? "text-good" : "text-ink")}>{window.text}</dd>
        </div>
        {moneyOf(save, C).map((f) => (
          <div key={f.label} className="min-w-0 sm:flex sm:items-baseline sm:gap-2.5">
            <dt className="text-[13px] leading-tight text-sub max-sm:whitespace-nowrap max-sm:text-xs">{f.label}</dt>
            <dd className={cx("display text-base font-semibold leading-tight tabular-nums max-sm:whitespace-nowrap max-sm:text-sm sm:text-lg", f.bad ? "text-bad" : "text-ink")}>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
