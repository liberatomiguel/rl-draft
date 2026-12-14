"use client";

/**
 * Club era rc.3 (front C, SPEC-PYRAMID §4.7): the season's club money on the
 * Finances screen — one figure (everything the competitions paid this season),
 * one bar of what it is made of (the match fees, the partner share, the Cup
 * and Series prizes), the keys with their figures, and a partner's share
 * installments with the next date. Read from the ledger (clubIncomeOf).
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { dateOfDay, firstDayOfWeek } from "@/engine/career/calendar";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { formatDateTiny } from "@/components/career/dateText";
import { clubIncomeOf, type ClubLedgerKind } from "@/components/career/clubPyramidView";

const compact = (n: number) => formatMoney(n, { compact: true });

/** One tone per line: the fees are the steady gain, the share the partner's, the prizes their competition's. */
const TONE: Record<ClubLedgerKind, string> = {
  matchFee: "bg-good/80",
  partnerShare: "bg-blue-bright/70",
  cupPrize: "bg-orange-bright/80",
  seriesPrize: "bg-cyan/70",
  eventPrize: "bg-amber-300/70",
  tablePrize: "bg-sub/60",
  leaderboard: "bg-amber-300/40",
};

export function ClubIncomeBoard({ save, C, className }: { save: CareerSave; C: CareerCopy; className?: string }) {
  const v = clubIncomeOf(save);
  if (!v) return null;
  const P = C.clubEra.pyramid;
  const I = P.income;
  const pct = (n: number) => `${v.total > 0 ? (n / v.total) * 100 : 0}%`;
  return (
    <section aria-labelledby="club-income-title" className={cx("panel min-w-0 p-3 sm:p-5", className)}>
      <div className="card-head !mb-2 sm:!mb-3">
        <h3 id="club-income-title" className="card-title">{I.title}</h3>
      </div>
      <div className="grid gap-x-8 gap-y-3 sm:gap-y-4 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
        <div className="min-w-0">
          <p className={cx("display text-3xl font-bold leading-none tabular-nums sm:text-4xl", v.total > 0 ? "text-good" : "text-faint")}>
            {v.total > 0 ? `+${compact(v.total)}` : compact(0)}
          </p>
          <p className="mt-1.5 text-xs text-sub">{I.season}</p>
          {v.share ? (
            <div className="mt-3 border-t border-line pt-3">
              <p className="kicker">{P.ledger.partnerShare}</p>
              {/* The installments as pips: paid filled blue, to come outlined. */}
              <p className="mt-1.5 flex gap-1" role="img" aria-label={I.share(v.share.paid, v.share.of)}>
                {Array.from({ length: v.share.of }, (_, i) => (
                  <span key={i} aria-hidden className={cx("h-2.5 w-4 rounded-[2px]", i < v.share!.paid ? "bg-blue-bright/70" : "border border-line-strong")} />
                ))}
              </p>
              <p className="mt-1.5 text-xs text-sub">
                {I.share(v.share.paid, v.share.of)} · {compact(v.share.amount)}
              </p>
              {v.share.nextWeek ? (
                <p className="mt-0.5 text-xs text-faint">{I.nextShare(formatDateTiny(C.dates, dateOfDay(save.clock.seasonIndex, firstDayOfWeek(v.share.nextWeek), save)))}</p>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className="min-w-0">
          {v.parts.length === 0 ? (
            <p className="text-sm text-sub">{I.empty}</p>
          ) : (
            <>
              <div className="flex h-3 w-full gap-px overflow-hidden rounded-sm bg-white/8" role="img" aria-label={v.parts.map((p) => `${P.ledger[p.key]} ${compact(p.amount)}`).join(", ")}>
                {v.parts.map((p) => (
                  <span key={p.key} className={TONE[p.key]} style={{ width: pct(p.amount) }} />
                ))}
              </div>
              <ul className="mt-3 border-t border-line">
                {v.parts.map((p) => (
                  <li key={p.key} className="flex min-h-10 items-center justify-between gap-3 border-b border-line py-1.5 text-sm last:border-b-0">
                    <span className="flex min-w-0 items-center gap-2">
                      <span aria-hidden className={cx("inline-block h-2 w-2 shrink-0 rounded-[2px]", TONE[p.key])} />
                      <span className="truncate text-ink">{P.ledger[p.key]}</span>
                      <span className="shrink-0 text-xs text-faint">{I.count(p.count)}</span>
                    </span>
                    <span className="display shrink-0 font-semibold tabular-nums text-good">+{compact(p.amount)}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
