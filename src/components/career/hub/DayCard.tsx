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
  nextSkipStop,
  useRevealHeldEventId,
  visibleContinueKind,
  type AgendaDay,
} from "@/components/career/careerUi";
import { formatDateShort, formatDaysAway } from "@/components/career/dateText";
import { ContinueToSundayLabel, roleTitleOf } from "@/components/career/event/WeekendPlan";
import { EventTierIcon, TIER_ICON_TONE } from "@/components/career/event/EventTierIcon";
import { clubShortNameOf } from "@/components/career/clubPyramidView";
import { weekendRoleOf } from "@/components/career/event/weekendView";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { eventNameOf } from "@/components/career/clubEraUi";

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
  return role === "swissDay" || role === "championshipSunday" ? roleTitleOf(C, role, d.event) : (clubShortNameOf(C, d.event) ?? eventNameOf(C, d.event));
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
    <AppLink
      href="/career/calendar"
      aria-current={d.isToday ? "date" : undefined}
      title={d.event ? [eventNameOf(C, d.event), label === eventNameOf(C, d.event) ? "" : label].filter(Boolean).join(" · ") : label || undefined}
      className={cx(
        "block !min-w-0 rounded-lg border px-1 py-1.5 transition-colors sm:px-2.5 sm:py-2.5",
        d.isToday ? "border-paper bg-paper text-paper-ink" : "border-line bg-surface text-sub hover:border-line-strong",
        !d.isToday && tournament && !d.isPast && "border-blue/35 bg-blue/5",
        d.isPast && "bg-transparent",
      )}
    >
      <div className="flex items-center gap-1.5 max-sm:flex-col max-sm:gap-0.5">
        <span className="display text-sm font-bold leading-none tabular-nums sm:text-lg">{d.date.d}</span>
        <span className={cx("text-[10px] font-semibold uppercase tracking-wide sm:text-[11px]", d.isToday ? "text-paper-ink/80" : "text-faint")}>{D.weekdays[d.dow - 1]}</span>
        {/* The mark's row is as tall as an event icon on every day (phone), so a week with an event keeps the strip's height. */}
        {d.event ? <EventTierIcon tier={d.event.tier} club={d.event.club} className={cx("ml-auto size-3.5 shrink-0 max-sm:ml-0", !d.isToday && TIER_ICON_TONE[d.event.tier])} />
          : scrim ? <span className={cx("ml-auto size-1.5 rounded-full max-sm:my-1 max-sm:ml-0", d.isToday ? "bg-paper-ink" : "bg-cyan")} aria-hidden />
          : <span className="size-3.5 sm:hidden" aria-hidden />}
      </div>
      <p className={cx("mt-2 truncate text-[11px] max-sm:sr-only", !d.isToday && tournament && "text-blue-bright")}>{label}</p>
    </AppLink>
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
  const startSkip = useCareerStore((s) => s.startSkip);
  const stopSkip = useCareerStore((s) => s.stopSkip);
  const skipping = useCareerStore((s) => s.skipRun !== null);
  const continueEventToNextDay = useCareerStore((s) => s.continueEventToNextDay);
  const autoAdvance = useCareerStore((s) => s.autoAdvance);
  const scrimPlaying = useCareerStore((s) => Boolean(s.scrimPlayback));
  const setAutoAdvance = useCareerStore((s) => s.setAutoAdvance);
  const revealHeld = useRevealHeldEventId(save);

  const clock = clockLabel(save);
  const today = save.clock.day;
  const monday = today - (dayOfWeekOf(today) - 1);
  const weekDays = agendaDays(save, monday, 7);
  const todayAgenda = weekDays.find((d) => d.isToday) ?? agendaDays(save, today, 1)[0];

  // rc.29 (CAR-02): an unfinished Saturday reveal keeps the event's own Continue.
  const ahead = sundayAheadOf(save);
  const spectatorSunday = Boolean(ahead && !ahead.playing && revealHeld !== save.activeEvent?.def.id);
  const startSunday = useCareerStore(s => s.startSunday);
  const kind = spectatorSunday ? "advance" : visibleContinueKind(save, revealHeld);
  const running = save.phase === "running";
  // A decision that holds the clock (rc.5, R437: a post, a talk...) keeps the controls in view, disabled.
  const held = kind === "decision";
  const nextStop = nextSkipStop(save);
  // v2.3.0 (Miguel: "o botão principal é o de avançar os dias"): Play is the one filled button from
  // day one; v2.1.3's Skip-first until the first event (R263) is gone. Skip plays its days on screen.
  const stopLabel = nextStop
    ? nextStop.kind === "event" && nextStop.event
      ? eventNameOf(C, nextStop.event)
      : nextStop.kind === "window"
        ? C.calendar.window
        : nextStop.kind === "payday"
          ? C.calendar.payday
          : C.calendar.seasonEnd
    : C.calendar.seasonEnd;
  const mobileStopLabel = nextStop?.kind === "event" && nextStop.event
    ? (clubShortNameOf(C, nextStop.event)?.split(" · ")[0] ?? stopLabel)
    : stopLabel;

  const eventName = eventNameOf(C, save.pendingEventDef ?? save.activeEvent?.def);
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
    <Panel strong glow={inserting ? "blue" : undefined} className="rise-in overflow-clip p-3.5 sm:p-5">
      {/* header: the day, at most two tags, the season's progress */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 sm:items-end sm:gap-x-4 sm:gap-y-2">
        <div className="min-w-0 max-sm:hidden">
          <p className="kicker">
            {inserting ? formatDateShort(D, clock.date) : C.hub.today}
            {clock.clubStage ? (
              <span> · {C.clubEra.announce.stages[clock.clubStage]} · {C.hub.week(clock.week)}</span>
            ) : clock.split ? (
              <span> · {C.calendar.split(clock.split)} · {C.hub.week(clock.week)}</span>
            ) : null}
          </p>
          {inserting ? null : (
            <h2 key={today} className="display rise-in mt-1.5 text-[2rem] font-bold leading-none text-ink sm:text-[2.5rem]">
              {formatDateShort(D, clock.date)}
            </h2>
          )}
        </div>
        <p className="kicker min-w-0 truncate sm:hidden">
          {clock.clubStage
            ? `${C.clubEra.announce.stages[clock.clubStage]} · ${C.hub.week(clock.week)}`
            : clock.split
              ? `${C.calendar.split(clock.split)} · ${C.hub.week(clock.week)}`
              : C.hub.week(clock.week)}
        </p>
        <div className="flex min-h-5 flex-wrap items-center gap-1.5 sm:gap-2">
          {inserting ? <Badge tone="blue">{C.hub.nowDecision}</Badge> : todayRole ? <Badge tone="orange">{todayRole}</Badge> : null}
          {clock.windowOpen ? <Badge tone="blue">{C.calendar.windowOpen}</Badge> : null}
          {decision?.count ? <span className="display text-xs font-semibold text-ink">{decision.count}</span> : null}
          <span className="text-xs text-faint">{C.hub.dayOf(today, DAYS_PER_SEASON)}</span>
        </div>
      </div>
      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/10 sm:mt-3" aria-hidden>
        <div
          className="h-full w-full origin-left rounded-full bg-orange/70 transition-transform duration-500"
          style={{ transform: `scaleX(${Math.min(1, today / DAYS_PER_SEASON)})` }}
        />
      </div>

      {/* An inline decision (an invite, an event without you) sits above the clock, ruled off from it. */}
      {decision ? <div className={cx("mt-4 sm:mt-5", decision.inline && "border-b border-line pb-4 sm:pb-5")}>{decision.body}</div> : null}
      {decision && !decision.inline ? null : (
        <>
          {/* the week strip: the rc.10 day cards, back inside the day card */}
          <div key={monday} className="week-slide mt-3 grid grid-cols-7 gap-1 sm:mt-4 sm:gap-2">
            {weekDays.map((d) => <DayChip key={d.day} d={d} C={C} />)}
          </div>
          {/* controls: primary (play/pause) · secondary (skip to stop) · tertiary (+1 day) */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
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
                  disabled={!running || skipping || held}
                >
                  <span className="flex items-center gap-2">
                    {autoAdvance ? <PauseGlyph /> : <PlayGlyph />}
                    {autoAdvance ? C.hub.pause : C.hub.play}
                  </span>
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  className="min-h-11 max-sm:min-w-0 max-sm:flex-1"
                  onClick={() => {
                    if (skipping) return stopSkip();
                    if (spectatorSunday) startSunday(null, "skip");
                    startSkip();
                  }}
                  aria-pressed={skipping}
                  disabled={!running || held || autoAdvance || (scrimPlaying && !skipping)}
                >
                  <span className="truncate max-sm:hidden">{skipping ? C.hub.skipStop : C.hub.skipTo(stopLabel)}</span>
                  <span className="truncate sm:hidden">{skipping ? C.hub.skipStop : C.hub.skipTo(mobileStopLabel)}</span>
                </Button>
                <Button variant="ghost" size="md" className="min-h-11 shrink-0" onClick={() => { if (spectatorSunday) startSunday(null, "skip"); else advanceDay(); }} disabled={!running || held || autoAdvance || skipping || scrimPlaying}>
                  {C.hub.plusDay}
                </Button>
              </>
            )}
          </div>
          {!blockedPrimary && nextStop ? (
            <p className="mt-2 text-xs text-sub" aria-live="polite">
              {skipping
                ? C.hub.skipping(stopLabel)
                : held
                  ? C.hub.heldByDecision
                  : autoAdvance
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
