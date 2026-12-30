"use client";

/**
 * The club week on HQ (SPEC-PYRAMID §4).
 *
 *  - PREPARATION, in a week with an official series of the user's
 *    (`clubPrepWeekOf`): who they play and what the training week prepares
 *    (R471: a study session, a rest day), with the way to it; a plain week of
 *    training says nothing (R472: training never asks for a visit). In a LAN week
 *    the bootcamp is booked here.
 *  - THE SERIES the lead names: its prize. Every club is entered; only a save that
 *    withdrew from a stop before v2.4 is offered the way back in.
 */

import { useMemo } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { clubEventDef, dateOfDay } from "@/engine/career/calendar";
import { clubEventPrize } from "@/engine/career/clubEra";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { clubPrepWeekOf } from "@/store/clubPrepFlow";
import { useCareerStore } from "@/store/careerStore";
import { nameOfRef, nextSkipStop } from "@/components/career/careerUi";
import { eventNameOf } from "@/components/career/clubEraUi";
import { cupTieOpponentOf, seriesEntryOf } from "@/components/career/clubPyramidView";
import { formatDateShort } from "@/components/career/dateText";
import { OrgMark } from "@/components/career/OrgMark";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ChevronRightIcon } from "@/components/ui/icons";
import { prizeOf } from "@/store/sagaFlow";

export function ClubPrepCard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const view = useMemo(() => clubPrepWeekOf(save), [save]);
  const bookBootcamp = useCareerStore((s) => s.bookPrepBootcamp);
  // On the day itself the event leads HQ: the week is behind it.
  if (!view || save.clock.day >= view.matchDay) return null;
  const P = C.clubPrep;
  const def = [save.activeEvent?.def, save.pendingEventDef].find((d) => d?.id === view.eventId) ?? null;
  const opp = view.multiOpponent ? null : (view.opponentRef ?? cupTieOpponentOf(save, def));
  const eventName = def ? eventNameOf(C, def) : "";
  // The lead above names the series and its day already: a phone does not read them twice.
  const named = nextSkipStop(save).event?.id === view.eventId;
  return (
    <section className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line p-4 max-sm:gap-x-3 max-sm:gap-y-0 max-sm:py-2 sm:px-5">
      <div className="flex min-w-0 flex-1 basis-64 items-center gap-3 max-sm:min-h-9 sm:gap-4">
        <span className={cx("shrink-0", !opp && "own-mark")}><OrgMark save={save} orgRef={opp ?? "user"} size="md" className="max-sm:!size-8" /></span>
        <div className="min-w-0">
          <h2 className="card-title truncate">{opp ? nameOfRef(save, opp) : eventName}</h2>
          <p className={cx("mt-0.5 flex flex-wrap gap-x-4 text-sm text-sub", named && "max-sm:hidden")}>
            {opp ? <span>{eventName}</span> : null}
            <span>{formatDateShort(C.dates, dateOfDay(save.clock.seasonIndex, view.matchDay, save))}</span>
          </p>
        </div>
      </div>
      {view.focus === "train" ? null : (
        <div className={cx("min-w-0", !view.bootcamp.booked && "max-sm:hidden")}>
          <p className="flex items-center gap-2 text-sm text-sub">
            {P.weekTitle}
            <Hint label={P.weekTitle}>
              {P.focusHint[view.focus]}
              {view.multiOpponent && view.focus === "study" ? ` ${P.multiHint}` : ""}
            </Hint>
          </p>
          <p className="mt-0.5 text-[15px] font-semibold text-ink">{P.focus[view.focus]}</p>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2 max-sm:w-full">
        {view.lan && view.bootcamp.allowed && !view.bootcamp.booked ? (
          <span className="flex items-center gap-2">
            <Button variant="secondary" size="sm" className="min-h-11 sm:min-h-9" onClick={bookBootcamp}>
              {P.bootcampBook}
              <span className="tabular-nums text-bad">−{formatMoney(view.bootcamp.cost, { compact: true })}</span>
            </Button>
            <Hint label={P.bootcampBook}>{P.focusHint.bootcamp}</Hint>
          </span>
        ) : null}
        {view.bootcamp.booked || view.focus === "train" ? null : (
          <AppLink href="/career/training" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-sub transition-colors hover:text-ink sm:min-h-9">
            <span className="max-sm:hidden">{P.setWeek}</span>
            <span className="sm:hidden">{P.focus[view.focus]}</span>
            <ChevronRightIcon className="size-4" />
          </AppLink>
        )}
      </div>
    </section>
  );
}

/** The Regional Series stop HQ's lead already names: its prize. */
export function SeriesEntryLine({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const entry = useMemo(() => seriesEntryOf(save), [save]);
  const setEntry = useCareerStore((s) => s.setClubSeriesEntry);
  if (!entry) return null;
  const E = C.clubEra.pyramid.entry;
  const s = save.clock.seasonIndex;
  const ref = { kind: "series" as const, region: save.identity.region, stop: entry.stop };
  if (nextSkipStop(save).event?.id !== clubEventDef(s, ref).id) return null;
  return (
    <>
      <span>{E.prize} <span className="tabular-nums">{formatMoney(prizeOf(save, clubEventPrize(ref, "champion", s, save.difficulty)), { compact: true })}</span></span>
      {entry.entered || entry.block ? null : (
        <button type="button" className="-my-2 min-h-11 underline underline-offset-4" onClick={() => setEntry(entry.stop, true)}>{E.enter}</button>
      )}
    </>
  );
}
