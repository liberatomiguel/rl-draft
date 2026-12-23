"use client";

/**
 * HQ's lead, one card: what the calendar is heading to and the clock's controls
 * on the club's field, the week under it. Every decision is answered inside this
 * card (`DecisionBlock` passes it): a matchday or a Sunday turns it into its own
 * stage, a choice that holds the clock takes the field's place, one that does
 * not sits under it. The week's preparation and the series entry too.
 */

import { useRouter } from "next/navigation";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { sundayAheadOf } from "@/store/careerSunday";
import { useCareerStore } from "@/store/careerStore";
import { agendaDays, clockLabel, dayOfWeekOf, nextSkipStop, useRevealHeldEventId, visibleContinueKind, type AgendaDay } from "@/components/career/careerUi";
import { formatDateShort, formatDaysAway } from "@/components/career/dateText";
import { ContinueToSundayLabel, roleTitleOf } from "@/components/career/event/WeekendPlan";
import { EVENT_CLASS_STYLE, EventTierIcon, eventClassOf } from "@/components/career/event/EventTierIcon";
import { clubShortNameOf } from "@/components/career/clubPyramidView";
import { weekendRoleOf } from "@/components/career/event/weekendView";
import { ClubField } from "@/components/career/ClubField";
import { ClubPrepCard, ClubSeriesEntryCard, SeriesEntryLine } from "@/components/career/hub/ClubWeekCards";
import { PauseGlyph, PlayGlyph, SkipGlyph, StopGlyph } from "@/components/career/clockGlyphs";
import { AppLink } from "@/components/ui/AppLink";
import { eventNameOf } from "@/components/career/clubEraUi";

/** What the day holds, in one word or an event's short name; empty on a plain training day. */
function dayLabelOf(C: CareerCopy, d: AgendaDay): string {
  if (d.event) {
    const role = weekendRoleOf(d.event, d.day);
    return role === "swissDay" || role === "championshipSunday" ? roleTitleOf(C, role, d.event) : (clubShortNameOf(C, d.event) ?? eventNameOf(C, d.event));
  }
  if (d.kinds.includes("windowOpen")) return C.calendar.window;
  if (d.kinds.includes("scrim")) return C.calendar.scrimDay;
  if (d.kinds.includes("rest")) return C.calendar.restDay;
  return d.kinds.includes("training") ? C.calendar.trainingDay : "";
}

function WeekDay({ d, C, className }: { d: AgendaDay; C: CareerCopy; className?: string }) {
  const label = dayLabelOf(C, d);
  return (
    <AppLink
      href="/career/calendar"
      aria-current={d.isToday ? "date" : undefined}
      title={d.event ? eventNameOf(C, d.event) : label || undefined}
      className={cx(
        "block !min-w-0 rounded-lg border px-1 py-2 transition-colors sm:px-2.5 sm:py-2.5",
        d.isToday ? "border-paper bg-paper text-paper-ink" : d.event ? cx(EVENT_CLASS_STYLE[eventClassOf(d.event)].fill, "border-transparent") : "border-line bg-white/[0.03] text-ink hover:border-line-strong",
        d.isPast && "opacity-45",
        className,
      )}
    >
      <span className="flex items-baseline gap-1.5 max-sm:flex-col max-sm:items-center max-sm:gap-1">
        <span className="display text-lg font-bold leading-none tabular-nums sm:text-xl">{d.date.d}</span>
        <span className="text-xs leading-none">{C.dates.weekdays[d.dow - 1]}</span>
        <span className="flex h-3.5 items-center self-center sm:ml-auto">
          {d.event ? <EventTierIcon tier={d.event.tier} club={d.event.club} className="size-3.5 shrink-0" /> : null}
        </span>
      </span>
      <span className="mt-1.5 block truncate text-xs leading-tight max-sm:sr-only">{label}&nbsp;</span>
    </AppLink>
  );
}

export function ClockHero({
  save,
  C,
  decision,
  footer,
}: {
  save: CareerSave;
  C: CareerCopy;
  /**
   * The decision this place shows. `stage`: a matchday or a Sunday, which draws
   * its own card (`EventStage`). `field`: a stop with one way on, drawn on the
   * club's field. `inline`: one that does not hold the clock, under the field.
   */
  decision?: { body: React.ReactNode; count?: string; inline?: boolean; field?: boolean; stage?: boolean } | null;
  /** The other decisions, with their deadlines. */
  footer?: React.ReactNode;
}) {
  const D = C.dates;
  const router = useRouter();
  const advanceDay = useCareerStore((s) => s.advanceDay);
  const startSkip = useCareerStore((s) => s.startSkip);
  const stopSkip = useCareerStore((s) => s.stopSkip);
  const skipping = useCareerStore((s) => s.skipRun !== null);
  const continueEventToNextDay = useCareerStore((s) => s.continueEventToNextDay);
  const autoAdvance = useCareerStore((s) => s.autoAdvance);
  const scrimPlaying = useCareerStore((s) => Boolean(s.scrimPlayback));
  const setAutoAdvance = useCareerStore((s) => s.setAutoAdvance);
  const startSunday = useCareerStore((s) => s.startSunday);
  const revealHeld = useRevealHeldEventId(save);

  const clock = clockLabel(save);
  const today = save.clock.day;
  const monday = today - (dayOfWeekOf(today) - 1);
  const weekDays = agendaDays(save, monday, 14);

  // rc.29 (CAR-02): an unfinished Saturday reveal keeps the event's own Continue.
  const ahead = sundayAheadOf(save);
  const spectatorSunday = Boolean(ahead && !ahead.playing && revealHeld !== save.activeEvent?.def.id);
  const kind = spectatorSunday ? "advance" : visibleContinueKind(save, revealHeld);
  const running = save.phase === "running";
  // A decision that holds the clock (rc.5, R437) keeps the controls in view, disabled.
  const held = kind === "decision";
  const next = nextSkipStop(save);
  const eventName = eventNameOf(C, save.pendingEventDef ?? save.activeEvent?.def);
  const nextName =
    next?.kind === "event" && next.event
      ? eventNameOf(C, next.event)
      : next?.kind === "window"
        ? C.calendar.window
        : next?.kind === "payday"
          ? C.calendar.payday
          : C.calendar.seasonEnd;

  const go =
    kind === "eventPaused"
      ? { title: eventName, label: <ContinueToSundayLabel />, run: () => { continueEventToNextDay(); router.push("/career/event"); } }
      : kind === "event"
        ? { title: eventName, label: C.hub.openEvent, run: () => router.push("/career/event") }
        : kind === "seasonReview"
          ? { title: C.ceremonies.seasonReview, label: C.hub.openReview, run: () => router.push("/career/season") }
          : kind === "ended"
            ? { title: C.ceremonies.legacyTitle, label: C.hub.openReview, run: () => router.push("/career/season") }
            : null;

  // The week sits at the foot of the card, whatever the card asks.
  const week = (
    <div key={monday} className="week-slide grid grid-cols-7 gap-1 border-t border-line p-3 sm:gap-2 sm:px-5 sm:py-4">
      {weekDays.slice(0, 7).map((d) => <WeekDay key={d.day} d={d} C={C} />)}
      {/* Next week too, on a desktop with nothing to decide. */}
      {decision ? null : weekDays.slice(7).map((d) => <WeekDay key={d.day} d={d} C={C} className="max-lg:hidden" />)}
    </div>
  );
  const rest = (
    <>
      <ClubPrepCard save={save} C={C} />
      <ClubSeriesEntryCard save={save} C={C} leadShown={!go && !decision?.stage && !(decision && !decision.inline)} />
      {footer ? <div className="border-t border-line px-4 py-2 sm:px-5">{footer}</div> : null}
    </>
  );

  if (decision?.stage) {
    return (
      <div className="panel overflow-clip">
        <div className="[&>.stage]:!rounded-none">{decision.body}</div>
        {rest}
      </div>
    );
  }

  if (decision && !decision.inline) {
    return (
      <section data-tour="career-advance" className="panel rise-in flex flex-1 flex-col overflow-clip">
        {decision.field ? (
          <ClubField identity={save.identity} className="!rounded-none"><div className="px-4 pb-5 pt-5 sm:p-6">{decision.body}</div></ClubField>
        ) : (
          <>
            <ClubField identity={save.identity} className="flex min-h-14 items-center justify-between gap-3 !rounded-none px-4 sm:px-5" markClassName="-top-10 right-20 size-36 max-sm:hidden">
              <p className="display text-lg font-bold uppercase">{C.hub.nowDecision}</p>
              {decision.count ? <p className="text-sm font-semibold">{decision.count}</p> : null}
            </ClubField>
            <div className="p-4 sm:p-5">{decision.body}</div>
          </>
        )}
        {rest}
        {week}
      </section>
    );
  }

  return (
    <section className="panel rise-in flex flex-1 flex-col overflow-clip">
      <ClubField identity={save.identity} className="flex flex-1 flex-col justify-center !rounded-none" markClassName="-right-10 -top-8 size-60 sm:-top-12 sm:right-4 sm:size-80">
        <div className="px-4 pb-4 pt-5 sm:p-6">
          <h1 className="display text-balance text-[2rem] font-bold uppercase leading-[0.95] sm:text-[2.75rem]">{go ? go.title : nextName}</h1>
          <p className="mt-2 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1 text-base font-semibold sm:mt-3 sm:text-lg" aria-live="polite">
            {!go && next ? (
              <>
                <span>{formatDateShort(D, next.date)}</span>
                <span>{formatDaysAway(D, next.daysAway)}</span>
                <SeriesEntryLine save={save} C={C} />
              </>
            ) : null}
            {clock.windowOpen ? <AppLink href="/career/market" className="underline underline-offset-4">{C.calendar.windowOpen}</AppLink> : null}
          </p>
          <div data-tour="career-advance" className="mt-5 flex items-center gap-2 sm:mt-6">
            {go ? (
              <button type="button" className="club-button" onClick={go.run}>{go.label}</button>
            ) : (
              <>
                <button
                  type="button"
                  className="club-button sm:min-w-32 max-sm:flex-1 max-sm:!px-2"
                  onClick={() => { if (spectatorSunday && !autoAdvance) startSunday(null, "skip"); setAutoAdvance(!autoAdvance); }}
                  aria-pressed={autoAdvance}
                  disabled={!running || skipping || held}
                >
                  {autoAdvance ? <PauseGlyph /> : <PlayGlyph />}
                  {autoAdvance ? C.hub.pause : C.hub.play}
                </button>
                <button
                  type="button"
                  className="club-button club-button-quiet whitespace-nowrap sm:min-w-36 max-sm:flex-1 max-sm:!px-2"
                  onClick={() => {
                    if (skipping) return stopSkip();
                    if (spectatorSunday) startSunday(null, "skip");
                    startSkip();
                  }}
                  aria-pressed={skipping}
                  disabled={!running || held || autoAdvance || (scrimPlaying && !skipping)}
                >
                  <span className="max-sm:hidden">{skipping ? <StopGlyph /> : <SkipGlyph />}</span>
                  {skipping ? C.hub.skipStop : C.hub.skipToNext}
                </button>
                <button
                  type="button"
                  className="club-button club-button-quiet whitespace-nowrap max-sm:!px-3"
                  onClick={() => { if (spectatorSunday) startSunday(null, "skip"); else advanceDay(); }}
                  disabled={!running || held || autoAdvance || skipping || scrimPlaying}
                >
                  {C.hub.plusDay}
                </button>
              </>
            )}
          </div>
        </div>
      </ClubField>
      {decision ? <div className="p-4 sm:p-5">{decision.body}</div> : null}
      {rest}
      {week}
    </section>
  );
}
