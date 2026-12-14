"use client";

/**
 * Club era rc.3 (front C, SPEC-PYRAMID §4): the HQ's two club-week cards.
 *
 *  - THE PREPARATION CARD, in a week with an official series of the user's
 *    (`clubPrepWeekOf`): the series (opponent or field, the day), its weight
 *    and what is at stake, then the week's focus as a grid of four cards (what
 *    each gives, what it costs in training, the bootcamp's price, why one is
 *    locked). The plan is set on the event week's Monday (R351); after that the
 *    card shows the plan as set, by the player or by the coach.
 *  - THE SERIES ENTRY CARD, while a Regional Series stop's entry is open this
 *    week or next (`seriesEntryOf`): enter / withdraw for a non-partner, accept
 *    / decline an invitation for a partner, disabled per `clubSeriesEntryBlockOf`.
 */

import { useMemo, useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { clubEventDef, clubSeriesStopCount, dateOfDay } from "@/engine/career/calendar";
import { clubEventPrize } from "@/engine/career/clubEra";
import type { PrepFocus } from "@/engine/career/clubPrep";
import { PLAY_STYLES } from "@/engine/career/styles";
import type { CareerSave } from "@/engine/career/types";
import type { PlayStyleId } from "@/engine/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { clubPrepWeekOf } from "@/store/clubPrepFlow";
import { useCareerStore } from "@/store/careerStore";
import { nameOfRef } from "@/components/career/careerUi";
import { eventNameOf } from "@/components/career/clubEraUi";
import { cupTieOpponentOf, seriesEntryOf } from "@/components/career/clubPyramidView";
import { formatDateShort, formatDateTiny } from "@/components/career/dateText";
import { OrgMark } from "@/components/career/OrgMark";
import { TierChip } from "@/components/career/hub/hubShared";
import { StakesBlock, WeightMark } from "@/components/career/hub/ClubPrepParts";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { LockIcon } from "@/components/ui/icons";

/** The four focus options as cards; "train" (a normal week) is the quiet fifth, beside "leave it to the coach". */
const GRID: readonly PrepFocus[] = ["study", "sharpen", "rest", "bootcamp"];

export function ClubPrepCard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const view = useMemo(() => clubPrepWeekOf(save), [save]);
  const setFocus = useCareerStore((s) => s.setPrepFocus);
  const [styleOpen, setStyleOpen] = useState(false);
  if (!view) return null;
  const P = C.clubPrep;
  const K = P.card;
  const def = [save.activeEvent?.def, save.pendingEventDef].find((d) => d?.id === view.eventId) ?? null;
  const date = formatDateShort(C.dates, dateOfDay(save.clock.seasonIndex, view.matchDay, save));
  const opp = view.multiOpponent ? null : (view.opponentRef ?? cupTieOpponentOf(save, def));
  const focusName = (f: PrepFocus) => P.focus[f];
  const status = view.canChange
    ? K.setToday
    : view.byCoach
      ? `${K.planSet} · ${P.coachPick(focusName(view.focus))}`
      : `${K.planSet} · ${K.byYou}`;
  const sharpenOpen = view.canChange && (styleOpen || view.focus === "sharpen");
  const pick = (f: PrepFocus | null, style?: PlayStyleId) => {
    setStyleOpen(false);
    setFocus(f, style);
  };

  return (
    <section className="panel mt-3 p-3.5 sm:mt-4 sm:p-5" aria-labelledby="club-prep-title">
      <div className="card-head">
        <h3 id="club-prep-title" className="card-title">{P.title}</h3>
        <WeightMark weight={view.weight} C={C} />
      </div>

      {/* The series and what is at stake: who, when, and what a win and a loss leave. */}
      <div className="grid gap-x-6 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {def ? <TierChip tier={def.tier} club={def.club} /> : null}
            <span className="text-xs text-sub">{date}</span>
          </div>
          <p className="mt-1.5 text-sm text-sub">{def ? eventNameOf(C, def) : ""}</p>
          <div className="mt-3 flex min-w-0 items-center gap-3">
            {opp ? <OrgMark save={save} orgRef={opp} size="lg" className="shrink-0" /> : <OrgMark save={save} orgRef="user" size="lg" className="shrink-0" />}
            <div className="min-w-0">
              <p className="kicker">{opp ? C.clubEra.opponent : K.field}</p>
              <p className="display truncate text-2xl font-bold leading-tight text-ink">{opp ? nameOfRef(save, opp) : (def ? eventNameOf(C, def) : "")}</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge tone={view.dossier === "full" ? "blue" : "neutral"}>{view.dossier === "full" ? P.dossier.full : P.dossier.basic}</Badge>
            <span className="text-xs text-sub">{K.dossierLine[view.dossier]}</span>
          </div>
        </div>
        {view.stakes ? <StakesBlock C={C} stakes={view.stakes} className="md:border-l md:border-line md:pl-6" /> : null}
      </div>

      {/* The week's focus: four cards; the effective one wears the orange hairline. */}
      <div className="mt-5 border-t border-line pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h4 className="kicker">{P.weekTitle}</h4>
          <p className={cx("text-sm", view.canChange ? "font-semibold text-ink" : "text-sub")}>{status}</p>
        </div>
        <div role="radiogroup" aria-label={P.weekTitle} className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {GRID.map((f) => {
            const opt = view.options.find((o) => o.focus === f);
            const boot = f === "bootcamp";
            const allowed = boot ? view.bootcamp.allowed || view.bootcamp.booked : Boolean(opt?.allowed);
            const locked = !view.canChange ? !(view.focus === f) : !allowed;
            const reason = boot && !view.lan ? K.lanOnly : boot && !allowed ? K.mondayOnly : null;
            const active = view.focus === f;
            const coachMark = view.byCoach && view.coachFocus === f;
            const pct = Math.round((opt?.devMult ?? 1) * 100);
            return (
              <button
                key={f}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={locked || (active && f !== "sharpen")}
                onClick={() => (f === "sharpen" ? setStyleOpen(true) : pick(f))}
                className={cx(
                  "card-texture relative flex min-h-[7.5rem] min-w-0 flex-col rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-bright",
                  active ? "border-orange bg-white/[0.04]" : "border-line-strong bg-white/[0.02]",
                  !active && !locked && "hover:border-ink/40",
                  locked && !active && "opacity-55",
                  "disabled:cursor-default",
                )}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="display text-[15px] font-semibold leading-tight text-ink">{focusName(f)}</span>
                  {reason ? <LockIcon className="h-4 w-4 shrink-0 text-faint" /> : coachMark ? <span className="kicker shrink-0">{C.seriesDesk.coachPick}</span> : null}
                </span>
                <span className="kicker mt-1.5">{reason ?? K.gives[f]}</span>
                {boot ? (
                  <span className="mt-2 block">
                    <span className={cx("display text-lg font-bold tabular-nums leading-none", view.bootcamp.booked ? "text-ink" : "text-bad")}>
                      {view.bootcamp.booked ? P.bootcampBooked : `−${formatMoney(view.bootcamp.cost, { compact: true })}`}
                    </span>
                  </span>
                ) : f === "sharpen" && active && view.style ? (
                  <span className="mt-2 block text-sm text-ink">{C.seriesDesk.styles[view.style]}</span>
                ) : null}
                {/* What the week costs in training: the bar is the share of a normal week's gain. */}
                <span className="mt-auto block pt-3">
                  <span className="block h-1 w-full overflow-hidden rounded-[1px] bg-white/10" aria-hidden>
                    <span className={cx("block h-full", active ? "bg-orange" : "bg-ink/60")} style={{ width: `${pct}%` }} />
                  </span>
                  <span className="mt-1 block text-xs tabular-nums text-faint">{K.training(pct)}</span>
                </span>
              </button>
            );
          })}
        </div>

        {sharpenOpen ? (
          <div className="mt-3">
            <p className="kicker mb-2">{P.pickStyle}</p>
            <div className="flex flex-wrap gap-2">
              {PLAY_STYLES.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={view.focus === "sharpen" && view.style === s}
                  onClick={() => pick("sharpen", s)}
                  className={cx(
                    "display inline-flex min-h-11 items-center rounded-[7px] border px-3 text-[15px] font-semibold transition-colors sm:min-h-9",
                    view.focus === "sharpen" && view.style === s ? "border-orange bg-orange/[0.06] text-ink" : "border-line-strong text-sub hover:border-blue/60 hover:text-ink",
                  )}
                >
                  {C.seriesDesk.styles[s]}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <p className="mt-3 text-sm text-sub">
          {P.focusHint[view.focus]}
          {view.multiOpponent && view.focus === "study" ? ` ${P.multiHint}` : ""}
        </p>

        {view.canChange ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => pick("train")} aria-pressed={!view.byCoach && view.focus === "train"}>
              {K.normal}
            </Button>
            {!view.byCoach ? (
              <Button variant="ghost" size="sm" onClick={() => pick(null)}>
                {P.backToCoach}
              </Button>
            ) : null}
            {view.bootcamp.allowed && !view.bootcamp.booked ? <span className="text-xs text-faint">{P.bootcampCost(formatMoney(view.bootcamp.cost, { compact: true }))}</span> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function ClubSeriesEntryCard({ save, C }: { save: CareerSave; C: CareerCopy }) {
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
  const state = entry.entered ? E.entered : E.withdrawn;
  const action = entry.entered ? E.withdraw : E.enter;
  const def = clubEventDef(s, ref);
  return (
    <section className="panel mt-2.5 p-3 sm:mt-4 sm:p-5" aria-labelledby="club-series-entry-title">
      <div className="card-head !mb-2 sm:!mb-3">
        <h3 id="club-series-entry-title" className="card-title">{E.title}</h3>
        <Badge tone={entry.entered ? "good" : "neutral"}>{state}</Badge>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 sm:gap-x-6 sm:gap-y-3">
        <div className="min-w-0">
          <p className="display text-lg font-bold leading-tight text-ink sm:text-2xl">{Y.seriesStop(entry.stop, clubSeriesStopCount())}</p>
          <p className="mt-0.5 text-xs text-sub sm:mt-1 sm:text-sm">
            {eventNameOf(C, def)} · {formatDateShort(C.dates, dateOfDay(s, entry.day, save))}
          </p>
        </div>
        <div className="text-right">
          <p className="display text-xl font-bold leading-none tabular-nums text-good sm:text-2xl">{formatMoney(prize, { compact: true })}</p>
          <p className="mt-0.5 text-[11px] text-faint sm:mt-1 sm:text-xs">{E.prize}</p>
        </div>
      </div>
      <p className="mt-2 text-xs text-sub max-sm:line-clamp-2 sm:mt-3 sm:text-sm">{entry.partner ? E.linePartner : E.lineOpen}</p>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line pt-2.5 sm:mt-3 sm:gap-x-4 sm:gap-y-2 sm:pt-3">
        <Button variant="secondary" size="sm" disabled={entry.block !== null} onClick={() => setEntry(entry.stop, !entry.entered)}>
          {action}
        </Button>
        <span className="text-xs text-faint">
          {entry.block ? Y.entryErrors[entry.block] : E.deadline(formatDateTiny(C.dates, dateOfDay(s, entry.deadlineDay, save)))}
        </span>
      </div>
    </section>
  );
}

