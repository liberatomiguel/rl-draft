"use client";

/**
 * The season review's look at next season's books, beside the contract review
 * (careerFlow.seasonOutlookOf, live: a renewal moves it): the wage bill now
 * and after the review, the balance projected to the first regional (no prize
 * counted), what is owed and by when, and the retirements in sight.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { seasonOutlookOf } from "@/store/careerFlow";
import { BoardHead } from "@/components/ui/BoardHead";
import { ChevronRightIcon } from "@/components/ui/icons";
import { deadlineDateText } from "@/components/career/finances/loanDates";

function Figure({ label, children, notes }: { label: string; children: React.ReactNode; notes: (string | null)[] }) {
  return (
    <div className="min-w-0">
      <p className="text-[13px] text-sub">{label}</p>
      <div className="display mt-1 flex flex-wrap items-center gap-2 text-xl font-bold leading-none tabular-nums text-ink sm:text-2xl">{children}</div>
      {notes.map((n) => (n ? <p key={n} className="mt-1.5 text-[13px] leading-snug text-sub">{n}</p> : null))}
    </div>
  );
}

export function SeasonOutlook({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const O = C.finances.outlook;
  const view = seasonOutlookOf(save);
  const now = { seasonIndex: save.clock.seasonIndex, day: save.clock.day };
  const { debt } = view;
  return (
    <section className="panel rise-in p-4 sm:p-5" style={{ animationDelay: "210ms" }}>
      <BoardHead title={O.title} />
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-8 sm:gap-y-5">
        <Figure label={O.payroll} notes={[view.leaving.length ? O.leaving(view.leaving.join(", ")) : null]}>
          {formatMoney(view.payrollNow)}
          {view.payrollNext !== view.payrollNow ? <><ChevronRightIcon className="size-4 text-faint" />{formatMoney(view.payrollNext)}</> : null}
        </Figure>
        <Figure label={O.cash} notes={[view.sponsorEnds ? O.sponsorEnds : null]}>
          <span className={cx(view.nextIncome.balanceAtIt < 0 && "text-bad")}>{formatMoney(view.nextIncome.balanceAtIt)}</span>
        </Figure>
        {debt.total > 0 ? (
          <Figure
            label={O.debt}
            notes={[
              debt.emergency > 0 ? O.debtEmergency(formatMoney(debt.emergency)) : null,
              view.deadline ? O.deadline(deadlineDateText(C.dates, view.deadline, now), view.deadline.weeksLeft) : null,
              debt.bank > 0 ? O.debtBank(formatMoney(debt.bank), view.bankInstalmentsLeft) : null,
            ]}
          >
            <span className={cx(debt.emergency > 0 && "text-bad")}>{formatMoney(debt.total)}</span>
          </Figure>
        ) : null}
      </div>
      {view.retirements.length > 0 ? (
        <ul className="mt-3 space-y-1 text-[15px] sm:mt-5 leading-snug text-ink">
          {view.retirements.map((r) => (
            <li key={r.playerId}>{r.when === "now" ? O.retireNow(r.name) : r.when === "likely" ? O.retireLikely(r.name) : O.retirePossible(r.name)}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
