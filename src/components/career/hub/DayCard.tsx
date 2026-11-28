"use client";

// HQ week strip and daily controls.

import { useRouter } from "next/navigation";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { sundayAheadOf } from "@/store/careerSunday";
import { useCareerStore } from "@/store/careerStore";
import {
  agendaDays,
  clockLabel,
  DAYS_PER_SEASON,
  dayOfWeekOf,
  upcomingStops,
  useRevealHeldEventId,
  visibleContinueKind,
  type AgendaDay,
} from "@/components/career/careerUi";
import { formatDateShort, formatDaysAway } from "@/components/career/dateText";
import { ContinueToSundayLabel, roleTitleOf } from "@/components/career/event/WeekendPlan";
import { EventTierIcon, TIER_ICON_TONE } from "@/components/career/event/EventTierIcon";
import { weekendRoleOf } from "@/components/career/event/weekendView";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";

const PlayGlyph = () => (
  <svg viewBox="0 0 12 12" className="h-3.5 w-3.5 fill-current" aria-hidden>
    <path d="M2.5 1.5v9l8-4.5z" />
  </svg>
);
const PauseGlyph = () => (
  <svg viewBox="0 0 12 12" className="h-3.5 w-3.5 fill-current" aria-hidden>
    <path d="M2.5 1.5h2.6v9H2.5zM6.9 1.5h2.6v9H6.9z" />
  </svg>
);

/** R40: a two-day event's chips read Swiss stage / Championship Sunday; others the event name. */
function eventChipLabel(C: CareerCopy, d: AgendaDay): string {
  if (!d.event) return "";
  const role = weekendRoleOf(d.event, d.day);
  return role === "swissDay" || role === "championshipSunday" ? roleTitleOf(C, role, d.event) : d.event.name;
}

/** R40: today's header badge — Qualifier / Swiss stage / Championship Sunday / Matchday. */
function dayBadgeOf(C: CareerCopy, d: AgendaDay): string | null {
  if (!d.event || d.participation === "spectating") return null;
  const role = weekendRoleOf(d.event, d.day);
  if (role === "qualifier") return C.common.tier.qualifier;
  if (role === "swissDay" || role === "championshipSunday") return roleTitleOf(C, role, d.event);
  return C.calendar.matchday;
}

function DayChip({ d, C }: { d: AgendaDay; C: CareerCopy }) {
  const D = C.dates;
  // R40: a spectated Major / Worlds is on the agenda but is not the user's matchday.
  const tournament = d.kinds.includes("matchday");
  const scrim = d.kinds.includes("scrim");
  const label = d.event ? eventChipLabel(C, d)
    : d.kinds.includes("windowOpen") ? C.calendar.window
    : scrim ? C.calendar.scrimDay
    : d.kinds.includes("rest") ? C.calendar.restDay
    : d.kinds.includes("training") ? C.calendar.trainingDay
    : "";
  return (
    <div
      aria-current={d.isToday ? "date" : undefined}
      title={d.event ? [d.event.name, label === d.event.name ? "" : label].filter(Boolean).join(" · ") : label || undefined}
      className={cx(
        "min-w-0 rounded-lg border px-1 py-2 sm:px-2.5 sm:py-2.5",
        d.isToday ? "border-paper bg-paper text-paper-ink" : "border-line bg-surface text-sub",
        !d.isToday && tournament && !d.isPast && "border-blue/35 bg-blue/5",
        d.isPast && "bg-transparent",
      )}
    >
      <div className="flex items-center gap-1.5 max-sm:flex-col max-sm:gap-1">
        <span className="display text-base font-bold leading-none tabular-nums sm:text-lg">{d.date.d}</span>
        <span className={cx("text-[10px] font-semibold uppercase tracking-wide sm:text-[11px]", d.isToday ? "text-paper-ink/80" : "text-faint")}>{D.weekdays[d.dow - 1]}</span>
        {d.event ? <EventTierIcon tier={d.event.tier} className={cx("ml-auto size-3.5 shrink-0 max-sm:ml-0", !d.isToday && TIER_ICON_TONE[d.event.tier])} />
          : scrim ? <span className={cx("ml-auto size-1.5 rounded-full max-sm:ml-0", d.isToday ? "bg-paper-ink" : "bg-cyan")} aria-hidden />
          : <span className="size-1.5 sm:hidden" aria-hidden />}
      </div>
      <p className={cx("mt-2 truncate text-[11px] max-sm:sr-only", !d.isToday && tournament && "text-blue-bright")}>{label}</p>
    </div>
  );
}

export function HqWeek({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const clock = clockLabel(save);
  const today = save.clock.day;
  const monday = today - (dayOfWeekOf(today) - 1);
  const weekDays = agendaDays(save, monday, 7);
  const D = C.dates;
  return (
    <div className="mb-3 sm:mb-4">
      <SectionTitle
        title={D.short(D.weekdaysLong[clock.date.dow - 1], D.months[clock.date.m - 1], clock.date.d)}
        kicker={[clock.season, clock.split ? C.calendar.split(clock.split) : null, C.hub.week(clock.week)].filter(Boolean).join(" · ")}
        right={<span className="kicker whitespace-nowrap max-sm:hidden">{C.hub.dayOf(today, DAYS_PER_SEASON)}</span>}
      />
      <div className="mt-3 grid grid-cols-7 gap-1 sm:mt-4 sm:gap-2">
        {weekDays.map((day) => <DayChip key={day.day} d={day} C={C} />)}
      </div>
    </div>
  );
}

export function DayCard({
  save,
  C,
  decision,
  footer,
}: {
  save: CareerSave;
  C: CareerCopy;
  /**
   * rc.34 (UX-01a): the decision the block shows instead of the clock, with its "1 of N".
   * rc.34 review (Gate 3b): `inline` — one that does not hold the clock (a fresh
   * invite) shows above the clock's controls instead of replacing them.
   */
  decision?: { body: React.ReactNode; count?: string; inline?: boolean } | null;
  /** rc.34: the line under the block — the other decisions, with their deadlines. */
  footer?: React.ReactNode;
}) {
  const D = C.dates;
  const router = useRouter();
  const advanceDay = useCareerStore((s) => s.advanceDay);
  const advanceToNextStop = useCareerStore((s) => s.advanceToNextStop);
  const continueEventToNextDay = useCareerStore((s) => s.continueEventToNextDay);
  const autoAdvance = useCareerStore((s) => s.autoAdvance);
  const scrimPlaying = useCareerStore((s) => Boolean(s.scrimPlayback));
  const setAutoAdvance = useCareerStore((s) => s.setAutoAdvance);
  const revealHeld = useRevealHeldEventId(save);

  const clock = clockLabel(save);
  const today = save.clock.day;
  const todayAgenda = agendaDays(save, today, 1)[0];

  // rc.29 (CAR-02): an unfinished Saturday reveal keeps the event's own Continue.
  const ahead = sundayAheadOf(save);
  const spectatorSunday = Boolean(ahead && !ahead.playing && revealHeld !== save.activeEvent?.def.id);
  const startSunday = useCareerStore(s => s.startSunday);
  const kind = spectatorSunday ? "advance" : visibleContinueKind(save, revealHeld);
  const running = save.phase === "running";
  const nextStop = upcomingStops(save, 1)[0] ?? null;
  const stopLabel = nextStop
    ? nextStop.kind === "event" && nextStop.event
      ? nextStop.event.name
      : nextStop.kind === "window"
        ? C.calendar.window
        : nextStop.kind === "payday"
          ? C.calendar.payday
          : C.calendar.seasonEnd
    : C.calendar.seasonEnd;

  const eventName = save.pendingEventDef?.name ?? save.activeEvent?.def.name ?? "";
  // R40: today's role on the weekend (the header badge) — the user's own events only.
  const todayRole =
    kind === "eventPaused"
      ? save.activeEvent?.def.layout
        ? C.event.formats.stageComplete[save.activeEvent.def.layout.stage]
        : C.event.swissComplete
      : todayAgenda
        ? dayBadgeOf(C, todayAgenda)
        : null;
  const blockedPrimary =
    kind === "eventPaused"
      ? {
          // R40: Saturday's Swiss is done — exactly one day on, then the Sunday card.
          label: <ContinueToSundayLabel />,
          go: () => {
            continueEventToNextDay();
            router.push("/career/event");
          },
        }
      : kind === "event"
        ? { label: C.hub.continueTo(eventName), go: () => router.push("/career/event") }
        : kind === "seasonReview"
          ? { label: C.ceremonies.seasonReview, go: () => router.push("/career/season") }
          : kind === "ended"
            ? { label: C.ceremonies.legacyTitle, go: () => router.push("/career/season") }
            : null;

  // An inline decision (a fresh invite) is not required: the clock's own card keeps its look.
  const inserting = Boolean(decision) && !decision?.inline;

  return (
    <Panel strong glow={inserting ? "blue" : undefined} className="rise-in p-4">
      {decision && !decision.inline ? (
        <>
          {decision.count ? <p className="mb-2 text-right text-xs text-faint">{decision.count}</p> : null}
          {decision.body}
        </>
      ) : (
        <>
          {decision ? <div className="mb-4 border-b border-line pb-4">{decision.body}</div> : null}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="card-title">{todayRole ?? C.hub.today}</h2>
            {clock.windowOpen ? <Badge tone="blue">{C.calendar.windowOpen}</Badge> : null}
          </div>
          {/* controls: primary (play/pause) · secondary (skip to stop) · tertiary (+1 day) */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
            {blockedPrimary ? (
              <Button variant="primary" size="lg" className="w-full sm:w-auto" onClick={blockedPrimary.go}>
                {blockedPrimary.label}
              </Button>
            ) : (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={() => { if (spectatorSunday && !autoAdvance) startSunday(null, "skip"); setAutoAdvance(!autoAdvance); }}
                  aria-pressed={autoAdvance}
                  disabled={!running}
                >
                  <span className="flex items-center gap-2">
                    {autoAdvance ? <PauseGlyph /> : <PlayGlyph />}
                    {autoAdvance ? C.hub.pause : C.hub.play}
                  </span>
                </Button>
                <Button variant="secondary" size="md" className="min-h-11 max-sm:min-w-0 max-sm:flex-1" onClick={() => { if (spectatorSunday) startSunday(null, "skip"); advanceToNextStop(); }} disabled={!running || autoAdvance || scrimPlaying}>
                  <span className="truncate">{C.hub.skipTo(stopLabel)}</span>
                </Button>
                <Button variant="ghost" size="md" className="min-h-11 shrink-0" onClick={() => { if (spectatorSunday) startSunday(null, "skip"); else advanceDay(); }} disabled={!running || autoAdvance || scrimPlaying}>
                  {C.hub.plusDay}
                </Button>
              </>
            )}
          </div>
          {!blockedPrimary && nextStop ? (
            <p className="mt-2 text-xs text-sub">
              {autoAdvance
                ? C.hub.autoplayOn
                : C.hub.nextStop(stopLabel, `${formatDateShort(D, nextStop.date)} · ${formatDaysAway(D, nextStop.daysAway)}`)}
            </p>
          ) : null}
        </>
      )}
      {/* rc9 HQ: the week's growth and scrims moved to the team board (they are the squad's, not the day's). */}
      {footer ? <div className="mt-4 border-t border-line pt-3">{footer}</div> : null}
    </Panel>
  );
}
