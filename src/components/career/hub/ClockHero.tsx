"use client";

/**
 * HQ's lead, one card on the club's colour: what the calendar is heading to,
 * the clock's controls and this week, which leaves while something waits to be
 * answered or opened. Every decision is answered on the same
 * colour, in the lead's place (`DecisionBlock` passes it; `.on-club` turns the
 * shared parts to the field's ink); the controls stay only while the day can
 * really advance. A matchday or a Sunday turns the
 * card into its own stage.
 */

import { useRouter } from "next/navigation";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, TrainingSession } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { sundayAheadOf } from "@/store/careerSunday";
import { useCareerStore } from "@/store/careerStore";
import { agendaDays, dayOfWeekOf, nextSkipStop, useRevealHeldEventId, visibleContinueKind, type AgendaDay } from "@/components/career/careerUi";
import { formatDateShort, formatDaysAway } from "@/components/career/dateText";
import { ContinueToSundayLabel, roleTitleOf } from "@/components/career/event/WeekendPlan";
import { EVENT_CLASS_STYLE, EventTierIcon, eventClassOf } from "@/components/career/event/EventTierIcon";
import { clubShortNameOf } from "@/components/career/clubPyramidView";
import { trainingWeekOf } from "@/store/careerTraining";
import { weekendRoleOf } from "@/components/career/event/weekendView";
import { ClubField } from "@/components/career/ClubField";
import { ClubPrepCard, SeriesEntryLine } from "@/components/career/hub/ClubWeekCards";
import { PauseGlyph, PlayGlyph, SkipGlyph, StopGlyph } from "@/components/career/clockGlyphs";
import { AppLink } from "@/components/ui/AppLink";
import { eventNameOf } from "@/components/career/clubEraUi";

/** What the day holds, in one word or an event's short name. */
function dayLabelOf(C: CareerCopy, d: AgendaDay, session: TrainingSession | null): string {
  if (d.event) {
    const role = weekendRoleOf(d.event, d.day);
    return role === "swissDay" || role === "championshipSunday" ? roleTitleOf(C, role, d.event) : (clubShortNameOf(C, d.event) ?? eventNameOf(C, d.event));
  }
  // R471: the session the training week has on it.
  if (session) return C.training.week.short[session];
  if (d.kinds.includes("scrim")) return C.calendar.scrimDay;
  if (d.kinds.includes("rest")) return C.calendar.restDay;
  return d.kinds.includes("training") ? C.calendar.trainingDay : "";
}

function WeekDay({ d, session, C }: { d: AgendaDay; session: TrainingSession | null; C: CareerCopy }) {
  const label = dayLabelOf(C, d, session);
  return (
    <AppLink
      href="/career/calendar"
      aria-current={d.isToday ? "date" : undefined}
      title={[d.event ? eventNameOf(C, d.event) : label, d.windowOpen ? C.calendar.windowOpen : ""].filter(Boolean).join(", ") || undefined}
      className={cx(
        "relative block !min-w-0 overflow-hidden rounded-lg px-1 py-2 max-sm:!min-h-0 max-sm:py-1.5 sm:px-2.5 sm:py-2.5",
        d.isToday ? "club-day-today" : d.event ? "bg-[#0d1530] text-white" : "club-day",
        d.isPast && "opacity-50",
      )}
    >
      <span className="flex items-baseline gap-1.5 max-sm:flex-col max-sm:items-center max-sm:gap-1">
        <span className="display text-lg font-bold leading-none tabular-nums sm:text-xl">{d.date.d}</span>
        <span className="text-xs leading-none">{C.dates.weekdays[d.dow - 1]}</span>
        <span className="flex h-3.5 items-center self-center sm:ml-auto">
          {d.event ? <EventTierIcon tier={d.event.tier} club={d.event.club} className={cx("size-3.5 shrink-0", d.isToday ? undefined : EVENT_CLASS_STYLE[eventClassOf(d.event)].icon)} /> : null}
        </span>
      </span>
      <span className="mt-1.5 block truncate text-xs leading-tight max-sm:sr-only">{label}&nbsp;</span>
      {/* The transfer window, marked as on the calendar. */}
      {d.windowOpen ? <span className="absolute inset-x-0 bottom-0 h-1 bg-good"><span className="sr-only">{C.calendar.windowOpen}</span></span> : null}
    </AppLink>
  );
}

/** What has to be read or answered, on the club's own colour. */
const ON_CLUB = "on-club empty:hidden";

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
   * club's field. `inline`: one the clock's lead stays above (a followed event).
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

  const today = save.clock.day;
  const monday = today - (dayOfWeekOf(today) - 1);
  const weekDays = agendaDays(save, monday, 7);
  const sessions = save.phase === "running" ? trainingWeekOf(save).days : [];

  // rc.29 (CAR-02): an unfinished Saturday reveal keeps the event's own Continue.
  const ahead = sundayAheadOf(save);
  const spectatorSunday = Boolean(ahead && !ahead.playing && revealHeld !== save.activeEvent?.def.id);
  const kind = spectatorSunday ? "advance" : visibleContinueKind(save, revealHeld);
  const running = save.phase === "running";
  // A decision that holds the clock leaves no way to advance the day, so no controls.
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

  const week = (
    <div key={monday} className="week-slide grid grid-cols-7 gap-1 px-3 pb-3 max-sm:gap-0.5 max-sm:px-2 max-sm:pb-2 sm:gap-2 sm:px-5 sm:pb-5">
      {weekDays.map((d) => <WeekDay key={d.day} d={d} session={sessions.find((x) => x.dow === d.dow)?.session ?? null} C={C} />)}
    </div>
  );
  const rest = (
    <>
      <ClubPrepCard save={save} C={C} />
      {footer ? <div className="border-t border-line px-4 py-2 sm:px-5">{footer}</div> : null}
    </>
  );

  const controls = (
    <div data-tour="career-advance" className="flex items-center gap-2">
      <button
        type="button"
        className="club-button sm:min-w-32 max-sm:flex-auto max-sm:min-w-0 max-sm:!px-2 max-[374px]:!gap-1 max-[374px]:!px-1.5 max-[374px]:!text-[13px]"
        onClick={() => { if (spectatorSunday && !autoAdvance) startSunday(null, "skip"); setAutoAdvance(!autoAdvance); }}
        aria-pressed={autoAdvance}
        disabled={!running || skipping}
      >
        {autoAdvance ? <PauseGlyph /> : <PlayGlyph />}
        {autoAdvance ? C.hub.pause : C.hub.play}
      </button>
      <button
        type="button"
        className="club-button club-button-quiet whitespace-nowrap sm:min-w-36 max-sm:flex-auto max-sm:min-w-0 max-sm:!px-2 max-[374px]:!gap-1 max-[374px]:!px-1.5 max-[374px]:!text-[13px] max-[374px]:!whitespace-normal max-[374px]:!leading-tight"
        onClick={() => {
          if (skipping) return stopSkip();
          if (spectatorSunday) startSunday(null, "skip");
          startSkip();
        }}
        aria-pressed={skipping}
        disabled={!running || autoAdvance || (scrimPlaying && !skipping)}
      >
        <span className="max-sm:hidden">{skipping ? <StopGlyph /> : <SkipGlyph />}</span>
        {skipping ? C.hub.skipStop : C.hub.skipToNext}
      </button>
      <button
        type="button"
        className="club-button club-button-quiet !whitespace-nowrap max-sm:!px-3 max-[374px]:!px-1.5 max-[374px]:!text-[13px]"
        onClick={() => { if (spectatorSunday) startSunday(null, "skip"); else advanceDay(); }}
        disabled={!running || autoAdvance || skipping || scrimPlaying}
      >
        {C.hub.plusDay}
      </button>
    </div>
  );

  if (decision?.stage) {
    return (
      <div className="panel overflow-clip">
        <div className="[&>.stage]:!rounded-none">{decision.body}</div>
        {rest}
      </div>
    );
  }

  const mark = "-right-10 -top-8 size-60 sm:-top-12 sm:right-4 sm:size-80";
  if (decision && !decision.inline) {
    return (
      <section data-tour={held ? "career-advance" : undefined} className="rise-in flex flex-1 flex-col">
        <ClubField identity={save.identity} className="club-lead flex flex-1 flex-col" markClassName={decision.field ? mark : "-top-10 right-16 size-36 max-sm:hidden"}>
          {decision.field ? (
            <div className="flex-1 p-4 sm:p-6">{decision.body}</div>
          ) : (
            <div className={cx(ON_CLUB, "relative p-4 sm:px-6 sm:py-5")}>
              {decision.count ? <p className="mb-2 text-sm font-semibold text-sub">{decision.count}</p> : null}
              {decision.body}
            </div>
          )}
          <div className={ON_CLUB}>{rest}</div>
          {held || go ? null : <div className="px-3 pb-4 sm:px-5">{controls}</div>}
        </ClubField>
      </section>
    );
  }

  return (
    <section className="rise-in flex flex-1 flex-col">
      <ClubField identity={save.identity} className="club-lead flex flex-1 flex-col" markClassName={mark}>
        <div className="flex flex-1 flex-col justify-center p-4 sm:p-6">
          <h1 className="display text-balance text-[1.625rem] font-bold uppercase leading-none sm:text-[2.75rem]">{go ? go.title : held ? C.hub.nowDecision : nextName}</h1>
          {!go && !held && next ? (
            <p className="mt-1.5 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1 text-[15px] font-semibold sm:mt-3 sm:text-lg" aria-live="polite">
              <span>{formatDateShort(D, next.date)}</span>
              <span>{formatDaysAway(D, next.daysAway)}</span>
              <SeriesEntryLine save={save} C={C} />
            </p>
          ) : null}
          {go || !held ? (
            <div className="mt-3 sm:mt-6">
              {go ? <button type="button" data-tour="career-advance" className="club-button" onClick={go.run}>{go.label}</button> : controls}
            </div>
          ) : null}
        </div>
        {decision ? <div className={cx(ON_CLUB, "border-t border-line p-4 sm:px-6 sm:py-5")}>{decision.body}</div> : null}
        <div className={ON_CLUB}>{rest}</div>
        {decision || go || held ? null : week}
      </ClubField>
    </section>
  );
}
