"use client";

/**
 * The club week on HQ (SPEC-PYRAMID §4).
 *
 *  - PREPARATION, in a week with an official series of the user's
 *    (`clubPrepWeekOf`): who they play and the week's focus as equal tiles,
 *    each with what it gives and the training it leaves. The focus is set on
 *    the event week's Monday (R351); after that the board is one line.
 *  - THE SERIES ENTRY, while a Regional Series stop is open this week or next
 *    (`seriesEntryOf`): enter or withdraw, disabled per `clubSeriesEntryBlockOf`.
 */

import { useMemo, useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { clubEventDef, dateOfDay } from "@/engine/career/calendar";
import { clubEventPrize } from "@/engine/career/clubEra";
import type { PrepFocus } from "@/engine/career/clubPrep";
import { PLAY_STYLES } from "@/engine/career/styles";
import type { CareerSave } from "@/engine/career/types";
import type { PlayStyleId } from "@/engine/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { clubPrepWeekOf } from "@/store/clubPrepFlow";
import { useCareerStore } from "@/store/careerStore";
import { nameOfRef, nextSkipStop } from "@/components/career/careerUi";
import { eventNameOf } from "@/components/career/clubEraUi";
import { cupTieOpponentOf, seriesEntryOf } from "@/components/career/clubPyramidView";
import { formatDateShort, formatDateTiny } from "@/components/career/dateText";
import { OrgMark } from "@/components/career/OrgMark";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";

/** The week's options; the bootcamp joins them only in a LAN week. */
const FOCUSES: readonly PrepFocus[] = ["study", "sharpen", "rest", "train"];

export function ClubPrepCard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const view = useMemo(() => clubPrepWeekOf(save), [save]);
  const setFocus = useCareerStore((s) => s.setPrepFocus);
  const [styleOpen, setStyleOpen] = useState(false);
  // On the day itself the event leads HQ: the plan is behind it.
  if (!view || (!view.canChange && save.clock.day >= view.matchDay)) return null;
  const P = C.clubPrep;
  const K = P.card;
  const def = [save.activeEvent?.def, save.pendingEventDef].find((d) => d?.id === view.eventId) ?? null;
  const opp = view.multiOpponent ? null : (view.opponentRef ?? cupTieOpponentOf(save, def));
  const eventName = def ? eventNameOf(C, def) : "";
  const pick = (f: PrepFocus | null, style?: PlayStyleId) => {
    setStyleOpen(false);
    setFocus(f, style);
  };
  const head = (
    <div className="flex min-w-0 flex-1 basis-64 items-center gap-3 sm:gap-4">
      <OrgMark save={save} orgRef={opp ?? "user"} size="md" className="shrink-0" />
      <div className="min-w-0">
        <h2 className="card-title truncate">{opp ? nameOfRef(save, opp) : eventName}</h2>
        <p className="mt-0.5 flex flex-wrap gap-x-4 text-sm text-sub">
          {opp ? <span>{eventName}</span> : null}
          <span>{formatDateShort(C.dates, dateOfDay(save.clock.seasonIndex, view.matchDay, save))}</span>
        </p>
      </div>
    </div>
  );
  const focusText = `${P.focus[view.focus]}${view.focus === "sharpen" && view.style ? `: ${C.seriesDesk.styles[view.style]}` : ""}`;
  const hint = (
    <Hint label={P.weekTitle}>
      {P.focusHint[view.focus]}
      {view.multiOpponent && view.focus === "study" ? ` ${P.multiHint}` : ""}
    </Hint>
  );

  if (!view.canChange) {
    return (
      <section className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line p-4 sm:px-5">
        {head}
        <p className="flex items-center gap-2 text-[15px]">
          <span className="text-sub">{P.weekTitle}</span>
          <span className="font-semibold text-ink">{focusText}</span>
          {hint}
        </p>
      </section>
    );
  }

  const focuses = view.lan ? [...FOCUSES, "bootcamp" as const] : FOCUSES;
  return (
    <section className="border-t border-line p-4 sm:p-5">
      {head}
      <div className="mt-5 flex min-h-11 flex-wrap items-center justify-between gap-x-4">
        <h3 className="flex items-center gap-2 text-[15px] font-semibold text-ink">{P.weekTitle}{hint}</h3>
        {view.byCoach ? <span className="text-sm text-sub">{P.byCoach}</span> : <Button variant="ghost" size="sm" onClick={() => pick(null)}>{P.backToCoach}</Button>}
      </div>
      <div role="radiogroup" aria-label={P.weekTitle} className={cx("mt-1.5 grid grid-cols-2 gap-2 sm:gap-3", focuses.length > 4 ? "sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-4")}>
        {focuses.map((f) => {
          const boot = f === "bootcamp";
          const opt = view.options.find((o) => o.focus === f);
          const allowed = f === "train" || (boot ? view.bootcamp.allowed || view.bootcamp.booked : Boolean(opt?.allowed));
          const active = view.focus === f;
          const pct = Math.round((opt?.devMult ?? 1) * 100);
          return (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={!allowed}
              onClick={() => (f === "sharpen" ? setStyleOpen(true) : pick(f))}
              className={cx("flex min-w-0 flex-col rounded-xl p-3 text-left transition-colors disabled:opacity-45 sm:p-4", active ? "picked" : "border border-line bg-white/[0.03] enabled:hover:border-line-strong")}
            >
              <span className="display text-lg font-bold leading-tight text-ink">{P.focus[f]}</span>
              <span className="mt-auto block space-y-0.5 pt-2.5 text-sm leading-snug text-sub">
                <span className="block">{K.gives[f]}</span>
                {f === "train" ? null : <span className="block tabular-nums">{K.training(pct)}</span>}
                {boot && !view.bootcamp.booked ? <span className="block font-semibold tabular-nums text-bad">−{formatMoney(view.bootcamp.cost, { compact: true })}</span> : null}
              </span>
            </button>
          );
        })}
      </div>
      {styleOpen || view.focus === "sharpen" ? (
        <div role="group" aria-label={P.pickStyle} className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-2 text-sm text-sub">{P.pickStyle}</span>
          {PLAY_STYLES.map((s) => {
            const on = view.focus === "sharpen" && view.style === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => pick("sharpen", s)}
                className={cx("min-h-11 rounded-lg px-3.5 text-sm font-semibold transition-colors sm:min-h-9", on ? "bg-picked text-ink" : "text-sub hover:text-ink")}
              >
                {C.seriesDesk.styles[s]}
              </button>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

/** The entry of the series HQ's lead already names: its prize and the way out, on the club's field. */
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
      <span>{E.prize} <span className="tabular-nums">{formatMoney(clubEventPrize(ref, "champion", s, save.difficulty), { compact: true })}</span></span>
      {entry.block ? <span>{C.clubEra.pyramid.entryErrors[entry.block]}</span> : null}
      <button type="button" className="-my-2 min-h-11 underline underline-offset-4 disabled:no-underline disabled:opacity-60" disabled={entry.block !== null} onClick={() => setEntry(entry.stop, !entry.entered)}>
        {entry.entered ? E.withdraw : E.enter}
      </button>
      <Hint label={E.title}>{entry.partner ? E.linePartner : E.lineOpen} {entry.block ? "" : E.deadline(formatDateTiny(C.dates, dateOfDay(s, entry.deadlineDay, save)))}</Hint>
    </>
  );
}

export function ClubSeriesEntryCard({ save, C, leadShown }: { save: CareerSave; C: CareerCopy; /** HQ's lead is the calendar, which carries the entry itself. */ leadShown?: boolean }) {
  const entry = useMemo(() => seriesEntryOf(save), [save]);
  const setEntry = useCareerStore((s) => s.setClubSeriesEntry);
  if (!entry) return null;
  const E = C.clubEra.pyramid.entry;
  const Y = C.clubEra.pyramid;
  const region = save.identity.region;
  const s = save.clock.seasonIndex;
  const ref = { kind: "series" as const, region, stop: entry.stop };
  const prize = clubEventPrize(ref, "champion", s, save.difficulty);
  // R442: a partner is entered by default too; the one choice is a withdrawal.
  // The field above already names the next event and its date.
  const shown = nextSkipStop(save).event;
  const named = shown?.id === clubEventDef(s, ref).id;
  if (named && leadShown) return null;
  const deadline = formatDateTiny(C.dates, dateOfDay(s, entry.deadlineDay, save));
  return (
    <section className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line p-4 sm:px-5" aria-labelledby="club-series-entry-title">
      <div className="min-w-0 flex-1 basis-56">
        <h2 id="club-series-entry-title" className={named ? "sr-only" : "card-title"}>{eventNameOf(C, clubEventDef(s, ref))}</h2>
        <p className={cx("flex flex-wrap gap-x-4 text-sm text-sub", !named && "mt-1")}>
          {named ? null : <span>{formatDateShort(C.dates, dateOfDay(s, entry.day, save))}</span>}
          <span>{E.prize} <span className="font-semibold tabular-nums text-ink">{formatMoney(prize, { compact: true })}</span></span>
          {entry.block ? <span>{Y.entryErrors[entry.block]}</span> : null}
        </p>
      </div>
      <Hint label={E.title}>{entry.partner ? E.linePartner : E.lineOpen} {entry.block ? "" : E.deadline(deadline)}</Hint>
      <Button variant="secondary" size="sm" disabled={entry.block !== null} onClick={() => setEntry(entry.stop, !entry.entered)}>
        {entry.entered ? E.withdraw : E.enter}
      </Button>
    </section>
  );
}
