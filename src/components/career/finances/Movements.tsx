"use client";

/** The ledger as plain rows, newest first. */

import { useState } from "react";
import { CAREER_PRIZES } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { sponsorBrandById } from "@/data/career/sponsors";
import { firstDayOfWeek } from "@/engine/career/calendar";
import { establishedOf } from "@/engine/career/established";
import type { CareerSave } from "@/engine/career/types";
import { formatMoneyDelta } from "@/lib/format";
import { useUrlState } from "@/lib/urlState";
import { cx } from "@/lib/util";
import { dateOfDay } from "@/components/career/careerUi";
import { clubLedgerKindOf } from "@/components/career/clubPyramidView";
import { formatDateTiny } from "@/components/career/dateText";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Tabs } from "@/components/ui/Tabs";
import { ledgerRefNameOf } from "./operationsView";

const VIEWS = ["all", "in", "out"] as const;
const PAGE = 8;

export function MovementsBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const [view, setView] = useUrlState("money", VIEWS, "all");
  const [shown, setShown] = useState(PAGE);
  const established = establishedOf(save);
  const ledger = save.finances.ledger;
  if (ledger.length === 0) return null;
  const rows = [...ledger].reverse().filter((e) => view === "all" || (view === "in" ? e.amount >= 0 : e.amount < 0));
  const labels = { all: C.news.filter.all, in: C.finances.income, out: C.finances.expenses };
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <div className="card-head flex-wrap gap-y-2">
        <h2 className="card-title flex items-center gap-2">
          {C.finances.ledger}
          {CAREER_PRIZES.playerShare.enabled ? <Hint label={C.finances.ledgerKind.playerShare}>{C.finances.playerShareRule}</Hint> : null}
        </h2>
        <Tabs size="sm" className="shrink-0" label={C.finances.ledger} value={view} onChange={(v) => { setView(v); setShown(PAGE); }} items={VIEWS.map((value) => ({ value, label: labels[value] }))} />
      </div>
      <ul>
        {rows.slice(0, shown).map((e) => {
          const club = clubLedgerKindOf(e);
          const ref = e.refName && club !== "partnerShare" && club !== "leaderboard" ? (sponsorBrandById.get(e.refName)?.name ?? ledgerRefNameOf(C, e.refName, established)) : null;
          return (
            <li key={e.id} className="flex min-h-9 items-center gap-3 py-1 text-sm">
              <span className="w-12 shrink-0 tabular-nums text-faint">{formatDateTiny(C.dates, dateOfDay(e.seasonIndex, e.day ?? firstDayOfWeek(e.week), save))}</span>
              <span className="flex min-w-0 flex-1 flex-wrap gap-x-2 sm:flex-nowrap">
                <span className="max-w-full text-ink sm:shrink-0">{club ? C.clubEra.pyramid.ledger[club] : C.finances.ledgerKind[e.kind]}</span>
                {ref ? <span className="min-w-0 max-w-full truncate text-faint">{ref}</span> : null}
              </span>
              <span className={cx("shrink-0 font-semibold tabular-nums", e.amount >= 0 ? "text-good" : "text-ink")}>{formatMoneyDelta(e.amount)}</span>
            </li>
          );
        })}
      </ul>
      {rows.length > shown ? (
        <Button variant="ghost" size="sm" className="-ml-3.5 mt-1" onClick={() => setShown((n) => n + PAGE * 3)}>{C.common.showMore}</Button>
      ) : null}
    </section>
  );
}
