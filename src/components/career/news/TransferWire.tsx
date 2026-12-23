"use client";

/** The season's transfers, by region (the inbox's Transfers view). A crest opens its club. */

import { useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { useUrlState } from "@/lib/urlState";
import { cx } from "@/lib/util";
import { dateOfDay, nameOfRef } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { OrgMark } from "@/components/career/OrgMark";
import { OrgSheet } from "@/components/career/OrgSheet";
import { STANDINGS_REGIONS } from "@/components/career/standings/StandingsParts";
import { Tabs } from "@/components/ui/Tabs";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { ShowMore } from "./ReadingDesk";
import { MoveArt } from "./StoryArt";

const FIRST = 15;
const STEP = 30;

export function TransferWirePanel({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const [region, setRegion] = useUrlState<string>("region", ["all", ...STANDINGS_REGIONS], "all");
  const [limit, setLimit] = useState(FIRST);
  const [sheetRef, setSheetRef] = useState<string | null>(null);
  const moves = save.transferLog.filter((t) => t.seasonIndex === save.clock.seasonIndex && (region === "all" || t.region === region));

  const biggest = moves.filter((t) => t.fee > 0 && t.fromRef && t.toRef).sort((a, b) => b.fee - a.fee).slice(0, 3);

  const club = (ref: string | null) =>
    !ref ? (
      <span className="truncate text-sub">{C.hub.transfersFa}</span>
    ) : ref === "user" || !save.world.orgs[ref] ? (
      <span className="flex min-w-0 items-center gap-2 text-ink"><OrgMark save={save} orgRef={ref} size="sm" className="shrink-0" /><span className="truncate">{nameOfRef(save, ref)}</span></span>
    ) : (
      <button type="button" title={C.orgSheet.viewTeam} onClick={() => setSheetRef(ref)} className="flex min-h-11 min-w-0 items-center gap-2 text-left text-sub transition-colors hover:text-ink sm:min-h-9">
        <OrgMark save={save} orgRef={ref} size="sm" className="shrink-0" />
        <span className="truncate">{nameOfRef(save, ref)}</span>
      </button>
    );

  return (
    <div className="space-y-4">
      {biggest.length === 3 ? (
        <section aria-label={C.news.feed.biggest}>
          <h2 className="card-title mb-2.5">{C.news.feed.biggest}</h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {biggest.map((t) => (
              <li key={t.id} className="panel flex min-w-0 overflow-hidden sm:flex-col">
                <MoveArt save={save} from={t.fromRef!} to={t.toRef!} className="w-32 shrink-0 sm:h-24 sm:w-full" />
                <div className="flex min-w-0 flex-1 items-end justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[17px] font-semibold text-ink">{t.playerName}</p>
                    <p className="truncate text-[13px] text-sub">{nameOfRef(save, t.toRef!)}</p>
                  </div>
                  <p className="display shrink-0 text-xl font-bold tabular-nums text-ink">{formatMoney(t.fee, { compact: true })}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    <section className="panel p-3 sm:p-4">
      <Tabs size="sm" label={C.standings.regionLabel} value={region} onChange={(r) => { setRegion(r); setLimit(FIRST); }} items={[{ value: "all", label: C.hub.transfersAll }, ...STANDINGS_REGIONS.map((r) => ({ value: r as string, label: r as string }))]} className="mb-2" />
      {moves.length === 0 ? (
        <p className="px-3 py-8 text-center text-[15px] text-sub">{C.hub.transfersEmpty}</p>
      ) : (
        <ul>
          {moves.slice(0, limit).map((t) => (
            <li
              key={t.id}
              className={cx(
                "grid grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)] items-center gap-x-3 border-b border-line px-3 py-2 text-[15px] last:border-b-0 sm:min-h-12 sm:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1.2fr)_1rem_minmax(0,1.2fr)_5rem] sm:gap-x-4 sm:py-1.5",
                (t.kind === "userIn" || t.kind === "userOut") && "rounded-lg border-transparent bg-picked",
              )}
            >
              <span className="text-[13px] tabular-nums text-faint max-sm:hidden">{formatDateTiny(C.dates, dateOfDay(t.seasonIndex, t.day, save))}</span>
              <span className="min-w-0 truncate font-semibold text-ink max-sm:col-span-2">{t.playerName}</span>
              <span className="text-right tabular-nums text-ink sm:order-last">{t.fee > 0 ? formatMoney(t.fee, { compact: true }) : ""}</span>
              {club(t.fromRef)}
              <ArrowLeftIcon className="size-4 rotate-180 text-faint" />
              {club(t.toRef)}
            </li>
          ))}
        </ul>
      )}
      {moves.length > limit ? <ShowMore onClick={() => setLimit(limit + STEP)} /> : null}
      <OrgSheet save={save} orgRef={sheetRef} onClose={() => setSheetRef(null)} />
    </section>
    </div>
  );
}
