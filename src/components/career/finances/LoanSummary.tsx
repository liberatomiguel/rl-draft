import type { CareerCopy } from "@/content/careerCopy";
import { formatMoney } from "@/lib/format";
import { Line } from "./Line";

/** A loan's terms, shared by the bank's mail and the request dialog. */
export function LoanSummary({ C, received, total, weekly, weeks }: { C: CareerCopy; received?: number; total: number; weekly?: number; weeks?: number }) {
  return (
    <dl>
      {received !== undefined ? <Line label={C.moneyNotice.received} value={formatMoney(received)} tone="text-good" /> : null}
      <Line label={C.moneyNotice.repayTotal} value={formatMoney(total)} />
      {weekly !== undefined ? <Line label={C.moneyNotice.weeklyPayment} value={formatMoney(weekly)} /> : null}
      {weeks !== undefined && weeks > 0 ? <Line label={C.moneyNotice.termWeeks} value={weeks} /> : null}
    </dl>
  );
}
