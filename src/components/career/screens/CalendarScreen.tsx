"use client";

/**
 * Calendar: a month as a grid whose days wear their event, blue for the
 * official circuit and amber for the smaller events (`eventClassOf`). The
 * season's strip on top moves between months; the next stop holds the one
 * action that moves the clock; a picked day opens beside the month. The season
 * as a list is the second view (`?view=schedule`).
 *
 * A Major or Worlds is two days (Saturday the Swiss stage, Sunday the
 * Championship); one the club is only watching reads dimmed.
 */

import { AppLink } from "@/components/ui/AppLink";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { playoffsDayFor, seasonModelOf } from "@/engine/career/calendar";
import { hasChampion } from "@/engine/career/careerResults";
import type { CareerEventDef, CareerSave, CompactEventResult } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { formatMoney } from "@/lib/format";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { useUrlState } from "@/lib/urlState";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import {
  DAYS_PER_SEASON,
  agendaDays,
  dateOfDay,
  isEventPaused,
  isUserEventDef,
  nameOfRef,
  upcomingStops,
  useCareerSave,
  useRevealHeldEventId,
  visibleContinueKind,
  type AgendaDay,
  type DayKind,
  type UpcomingStop,
} from "@/components/career/careerUi";
import { formatDateShort, formatDateTiny, formatDaysAway } from "@/components/career/dateText";
import { maxPointsOf, prizePoolOf } from "@/components/career/hub/hubShared";
import { formatLineOf, roleTitleOf } from "@/components/career/event/WeekendPlan";
import { placementLabelOf, weekendRoleOf } from "@/components/career/event/weekendView";
import { EVENT_CLASS_STYLE, EventTierIcon, eventClassOf, type EventClass } from "@/components/career/event/EventTierIcon";
import { EventBrand, eventBrandIdOf } from "@/components/career/event/EventBrand";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { OrgMark } from "@/components/career/OrgMark";
import { clubOpponentOf, clubPointsOf, clubSeasonStagesOf, eventNameOf, type ClubStageKey } from "@/components/career/clubEraUi";
import { cupTieOpponentOf } from "@/components/career/clubPyramidView";
import { Button, buttonClass } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Tabs } from "@/components/ui/Tabs";
import { ChevronRightIcon, CloseIcon, TrophyIcon } from "@/components/ui/icons";
import { prizeOf } from "@/store/sagaFlow";

const VIEWS = ["month", "schedule"] as const;

interface MonthGroup {
  key: string;
  y: number;
  m: number;
  days: AgendaDay[];
}

function monthsOf(days: AgendaDay[]): MonthGroup[] {
  const out: MonthGroup[] = [];
  for (const d of days) {
    const last = out[out.length - 1];
    if (!last || last.m !== d.date.m || last.y !== d.date.y) out.push({ key: `${d.date.y}-${d.date.m}`, y: d.date.y, m: d.date.m, days: [d] });
    else last.days.push(d);
  }
  return out;
}

/** The season's transfer windows as day ranges. */
function windowRangesOf(days: AgendaDay[]): { start: number; end: number }[] {
  const out: { start: number; end: number }[] = [];
  for (const d of days) {
    if (!d.windowOpen) continue;
    const last = out[out.length - 1];
    if (last && last.end === d.day - 1) last.end = d.day;
    else out.push({ start: d.day, end: d.day });
  }
  return out;
}

/** On a phone the picked day opens below the month: bring it above the fixed nav. */
function revealDay(detail: HTMLElement | null, reduced: boolean): void {
  if (!detail) return;
  detail.style.scrollMarginBottom = "96px";
  detail.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
}

/** A stop's name: the event's, or the calendar's word for it. */
function stopTitleOf(C: CareerCopy, stop: UpcomingStop | null): string {
  if (stop?.event) return eventNameOf(C, stop.event);
  if (stop?.kind === "window") return C.calendar.window;
  if (stop?.kind === "payday") return C.calendar.payday;
  return C.calendar.seasonEnd;
}

function kindLabelOf(C: CareerCopy, k: DayKind): string | null {
  switch (k) {
    case "matchday": return C.calendar.matchday;
    case "windowOpen": return C.calendar.windowOpen;
    case "training": return C.calendar.trainingDay;
    case "scrim": return C.calendar.scrimDay;
    case "rest": return C.calendar.restDay;
    default: return null;
  }
}

/** A club matchday's opponent, once it is known. */
const opponentOf = (save: CareerSave, def: CareerEventDef): string | null => clubOpponentOf(save, def) ?? cupTieOpponentOf(save, def);

/** The event's name without the club's own region, which every event here shares. */
const nameHereOf = (C: CareerCopy, save: CareerSave, def: CareerEventDef): string => eventNameOf(C, def).replace(`${save.identity.region} `, "");

/** The name that fits a day of the month: a club event's short word and its round; any other without what the cell cannot hold. */
function shortNameOf(C: CareerCopy, save: CareerSave, def: CareerEventDef): string {
  const name = nameHereOf(C, save, def);
  const word = def.club ? C.calendar.shortName[def.club.kind] : null;
  if (!word) return name.replace(/ (Invitational|Championship)$/, "");
  const comma = name.indexOf(",");
  return comma < 0 ? word : word + name.slice(comma);
}

/** An event's mark: the opponent's crest on a matchday, its partner's art, else its tier's icon in its class' colour (or the ground's ink, `onFill`). */
function EventMark({ save, def, size, muted, onFill }: { save: CareerSave; def: CareerEventDef; size: "sm" | "md"; muted?: boolean; onFill?: boolean }) {
  const box = size === "md" ? "size-7" : "size-5";
  const opponent = opponentOf(save, def);
  if (opponent) return <OrgMark save={save} orgRef={opponent} size={size === "md" ? "md" : "sm"} className={cx("shrink-0", muted && "opacity-50")} />;
  if (eventBrandIdOf(def.name)) return <EventBrand name={def.name} size="xs" className={cx("!rounded", size === "md" && "!size-7", muted && "opacity-50")} />;
  return <EventTierIcon tier={def.tier} club={def.club} className={cx("shrink-0", box, !onFill && EVENT_CLASS_STYLE[eventClassOf(def)].icon, muted && "opacity-60")} />;
}

/** The two classes of event and the transfer window, in their colours. */
function Legend({ C, window: windowLabel, className }: { C: CareerCopy; window?: string | null; className?: string }) {
  const items: [string, string][] = [
    [EVENT_CLASS_STYLE.official.mark, C.calendar.officialEvents],
    [EVENT_CLASS_STYLE.minor.mark, C.calendar.smallerEvents],
  ];
  return (
    <ul className={cx("flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-sub", className)}>
      {items.map(([mark, label]) => (
        <li key={label} className="flex items-center gap-2">
          <span aria-hidden className={cx("size-3 rounded-[4px]", mark)} />
          {label}
        </li>
      ))}
      {windowLabel ? (
        <li className="flex items-center gap-2">
          <span aria-hidden className="h-[3px] w-5 rounded-full bg-good" />
          {windowLabel}
        </li>
      ) : null}
    </ul>
  );
}

/** How the club did: a cup tie is won or lost, a league round has no place of its own, the rest is a placement. */
function outcomeOf(C: CareerCopy, save: CareerSave, def: CareerEventDef, result?: CompactEventResult): string | null {
  if (!result?.userPlacement) return null;
  const club = def.club;
  if (club?.kind === "cup") {
    const won = save.competition.club?.cup?.[(club.region ?? save.identity.region) as Region]?.winners[(club.round ?? 1) - 1]?.includes("user");
    return won ? C.clubEra.pyramid.won : C.clubEra.pyramid.lost;
  }
  if (club?.round) return null;
  return placementLabelOf({ placement: C.common.placement, qualifierOutcome: C.common.qualifierOutcome }, def.tier, result.userPlacement);
}

export function CalendarScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  if (!mounted || !save) {
    return (
      <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6" aria-busy>
        <div className="mb-4 h-11 w-64 animate-pulse rounded-lg bg-white/5 sm:mb-6" />
        <div className="mb-4 h-16 animate-pulse rounded-xl bg-white/5" />
        <div className="grid items-start gap-4 lg:grid-cols-3">
          <div className="h-52 animate-pulse rounded-2xl bg-white/5 lg:col-start-3" />
          <div className="h-[40rem] animate-pulse rounded-2xl bg-white/5 lg:col-span-2 lg:row-start-1" />
        </div>
      </div>
    );
  }
  return <Calendar save={save} />;
}

function Calendar({ save }: { save: CareerSave }) {
  const C = useCareerCopy();
  const D = C.dates;
  const [view, setView] = useUrlState("view", VIEWS, "month");
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [viewedMonth, setViewedMonth] = useState<string | null>(null);
  const detailRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useOsReducedMotion();

  const days = useMemo(() => agendaDays(save, 1, DAYS_PER_SEASON), [save]);
  const months = useMemo(() => monthsOf(days), [days]);
  const windows = useMemo(() => windowRangesOf(days), [days]);
  const stops = useMemo(() => upcomingStops(save, 6), [save]);
  const resultByEvent = useMemo(
    () => new Map(save.eventResults.filter((r) => r.seasonIndex === save.clock.seasonIndex).map((r) => [r.eventId, r])),
    [save],
  );

  useEffect(() => {
    if (selectedDay !== null) revealDay(detailRef.current, reducedMotion);
  }, [selectedDay, reducedMotion]);

  const today = dateOfDay(save.clock.seasonIndex, save.clock.day, save);
  const monthIndex = Math.max(0, months.findIndex((g) => g.key === (viewedMonth ?? `${today.y}-${today.m}`)));
  const month = months[monthIndex];
  const rows = useMemo(() => scheduleOf(save, days), [save, days]);
  const monthWindow = windows.find((r) => r.start <= month.days[month.days.length - 1].day && r.end >= month.days[0].day);
  const goMonth = (key: string) => { setViewedMonth(key); setSelectedDay(null); };
  const selected = selectedDay !== null ? (days[selectedDay - 1] ?? null) : null;

  // The event the club is out of, on the day it resolved: it can still be followed.
  const followed =
    save.followEvent && save.followEvent.def.seasonIndex === save.clock.seasonIndex
      ? { def: save.followEvent.def, day: playoffsDayFor(save.followEvent.def) }
      : null;

  const openDay = (day: number) => {
    const target = days[day - 1];
    if (target) setViewedMonth(`${target.date.y}-${target.date.m}`);
    setView("month");
    if (day === selectedDay) revealDay(detailRef.current, reducedMotion);
    else setSelectedDay(day);
  };

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <CareerPageTitle
        right={<Tabs label={C.calendar.title} value={view} onChange={setView} items={[{ value: "month", label: C.nav.month }, { value: "schedule", label: C.nav.schedule }]} />}
      />
      {view === "schedule" ? (
        <SeasonSchedule save={save} rows={rows} months={months} days={days} results={resultByEvent} onOpenDay={openDay} />
      ) : (
        <>
        <SeasonStrip months={months} rows={rows} today={save.clock.day} viewed={month.key} onPick={goMonth} />
        <div className="grid items-start gap-3 sm:gap-4 lg:grid-cols-3 lg:grid-rows-[auto_1fr]">
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-4 lg:col-start-3 lg:row-start-1">
            <NextStop save={save} stop={stops[0] ?? null} />
            <Invite save={save} />
          </div>

          <section data-tour="calendar-month" className="panel min-w-0 p-3 sm:p-5 lg:col-span-2 lg:row-span-2 lg:row-start-1">
            <div className="-ml-2 mb-2 flex items-center gap-1 max-sm:-mt-2 max-sm:mb-0">
              <MonthStep label={C.calendar.previousMonth} disabled={monthIndex === 0} onClick={() => goMonth(months[monthIndex - 1].key)} back />
              <h2 className="card-title min-w-24 text-center" aria-live="polite">{D.months[month.m - 1]} {month.y}</h2>
              <MonthStep label={C.calendar.nextMonth} disabled={monthIndex === months.length - 1} onClick={() => goMonth(months[monthIndex + 1].key)} />
            </div>
            <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
              {D.weekdays.map((w) => <div key={w} className="pb-1 text-center text-[13px] text-faint">{w}</div>)}
              {Array.from({ length: month.days[0].dow - 1 }, (_, i) => <div key={`pad-${i}`} aria-hidden />)}
              {month.days.map((d) => (
                <DayCell
                  key={d.day}
                  save={save}
                  day={d}
                  followed={followed?.day === d.day ? followed.def : null}
                  selected={selectedDay === d.day}
                  windowGoesOn={Boolean(d.windowOpen && d.dow < 7 && days[d.day]?.windowOpen && days[d.day]?.date.m === d.date.m)}
                  onClick={() => setSelectedDay(selectedDay === d.day ? null : d.day)}
                />
              ))}
            </div>
            <Legend C={C} window={monthWindow ? C.calendar.windowUntil(formatDateTiny(D, dateOfDay(save.clock.seasonIndex, monthWindow.end, save))) : null} className="mt-3 max-sm:gap-x-3 max-sm:gap-y-1 max-sm:text-xs sm:mt-4" />
          </section>

          {selected ? (
            <DayDetail ref={detailRef} save={save} day={selected} result={selected.event ? resultByEvent.get(selected.event.id) : undefined} followed={followed?.day === selected.day ? followed.def : null} onClose={() => setSelectedDay(null)} />
          ) : (
            <LaterStops save={save} stops={stops.slice(1)} onOpenDay={openDay} />
          )}
        </div>
        </>
      )}
    </div>
  );
}

/** The season at a glance: one button a month, a tick for each event on its day, tall and blue when official. */
function SeasonStrip({ months, rows, today, viewed, onPick }: { months: MonthGroup[]; rows: ScheduleRow[]; today: number; viewed: string; onPick: (key: string) => void }) {
  const D = useCareerCopy().dates;
  return (
    <div className="panel mb-3 flex gap-0.5 p-1.5 sm:mb-4">
      {months.map((g) => {
        const first = g.days[0].day;
        const at = (day: number) => `${((day - first + 0.5) / g.days.length) * 100}%`;
        const holdsToday = today >= first && today < first + g.days.length;
        return (
          <button
            key={g.key}
            type="button"
            aria-pressed={g.key === viewed}
            aria-label={`${D.months[g.m - 1]} ${g.y}`}
            onClick={() => onPick(g.key)}
            style={{ flexGrow: g.days.length }}
            className={cx("!min-w-0 basis-0 rounded-lg px-1.5 pb-2 pt-1.5 text-left transition-colors sm:px-2.5", g.key === viewed ? "bg-picked text-ink" : "text-sub hover:bg-white/[0.05] hover:text-ink")}
          >
            <span className="block truncate text-[13px] font-semibold">{D.months[g.m - 1]}</span>
            <span aria-hidden className="relative mt-1.5 block h-4 border-b border-line-strong">
              {rows.filter((r) => r.day >= first && r.day < first + g.days.length).map((r) => {
                const kind = classOfRow(r);
                return <span key={r.key} className={cx("absolute bottom-0 -translate-x-1/2 rounded-t-[2px]", EVENT_CLASS_STYLE[kind].mark, kind === "official" ? "h-4 w-1 sm:w-1.5" : "h-2 w-[3px] sm:w-1", r.day < today && "opacity-45")} style={{ left: at(r.day) }} />;
              })}
              {holdsToday ? <span className="absolute -bottom-1 size-1.5 -translate-x-1/2 rounded-full bg-ink" style={{ left: at(today) }} /> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function MonthStep({ label, disabled, onClick, back }: { label: string; disabled: boolean; onClick: () => void; back?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} className="flex size-11 items-center justify-center rounded-lg text-sub transition-colors hover:bg-white/[0.06] hover:text-ink disabled:opacity-30 sm:size-9">
      <ChevronRightIcon className={cx("size-5", back && "rotate-180")} />
    </button>
  );
}

// ---------------------------------------------------------------------------
// The next stop, and what moves the clock from here
// ---------------------------------------------------------------------------

function NextStop({ save, stop }: { save: CareerSave; stop: UpcomingStop | null }) {
  const C = useCareerCopy();
  const D = C.dates;
  const router = useRouter();
  const advanceDay = useCareerStore((s) => s.advanceDay);
  const scrimPlaying = useCareerStore((s) => Boolean(s.scrimPlayback));
  const skipping = useCareerStore((s) => Boolean(s.skipRun));
  const continueEventToNextDay = useCareerStore((s) => s.continueEventToNextDay);
  const revealHeld = useRevealHeldEventId(save);

  // A two-day event paused after its Saturday goes on to Sunday once its playback has revealed Saturday.
  const paused = isEventPaused(save) && !(revealHeld !== null && revealHeld === save.activeEvent?.def.id);
  const state = visibleContinueKind(save, revealHeld);
  const eventDue: CareerEventDef | null =
    save.activeEvent?.def ?? (save.pendingEventDef && save.clock.day === save.pendingEventDef.day ? save.pendingEventDef : null);

  const go = (label: string, run: () => void, disabled = false, className?: string) => (
    <Button variant="primary" full className={cx("!min-h-11", className)} onClick={run} disabled={disabled}>{label}</Button>
  );
  const over = state === "seasonReview" || state === "ended";
  const action =
    state === "decision" ? go(C.rc4Decisions.inbox.openInHq, () => router.push("/career"))
    : over ? go(C.hub.openReview, () => router.push("/career/season"))
    : state === "sunday" ? go(C.calendar.sundayAhead, () => router.push("/career"))
    : paused ? go(C.calendar.advanceToStop(C.event.championshipSunday), () => { continueEventToNextDay(); router.push("/career/event"); })
    : eventDue ? <AppLink href="/career/event" className={buttonClass("primary", "md", true)}>{C.hub.openEvent}</AppLink>
    : go(C.calendar.advanceDay, () => advanceDay(), save.phase !== "running" || scrimPlaying || skipping, "max-sm:hidden"); // a phone has it in the bar above

  const title = over ? (state === "ended" ? C.ceremonies.legacyTitle : C.ceremonies.seasonReview) : eventDue ? eventNameOf(C, eventDue) : stopTitleOf(C, stop);
  const event = over ? null : (eventDue ?? stop?.event ?? null);
  const kind = event ? eventClassOf(event) : null;
  return (
    <section
      data-tour="calendar-next"
      aria-label={C.calendar.nextForYou}
      className={cx("panel relative isolate flex flex-col gap-3 overflow-hidden p-4 sm:min-h-52 sm:gap-5 sm:p-5", kind === "official" && "!bg-[#1f52e0]", kind === "minor" && "!bg-[#5e430f]")}
    >
      {event ? <EventTierIcon tier={event.tier} club={event.club} className="pointer-events-none absolute -right-6 -top-5 -z-10 size-28 opacity-[0.14] sm:size-40" /> : null}
      <div className="flex-1">
        <h2 className="display text-balance text-xl font-bold uppercase leading-none text-ink sm:text-2xl">{title}</h2>
        {stop && !over && !eventDue ? (
          <p className="mt-1.5 flex flex-wrap gap-x-4 text-[15px] sm:mt-2.5 font-semibold text-ink">
            <span>{formatDateShort(D, stop.date)}</span>
            <span className={kind === "minor" ? "text-amber-200" : "text-ink/80"}>{formatDaysAway(D, stop.daysAway)}</span>
          </p>
        ) : null}
      </div>
      {action}
    </section>
  );
}

/** A tournament invite waiting for an answer. */
function Invite({ save }: { save: CareerSave }) {
  const C = useCareerCopy();
  const acceptUnofficial = useCareerStore((s) => s.acceptUnofficial);
  const passUnofficial = useCareerStore((s) => s.passUnofficial);
  const offer = save.unofficialOffer;
  if (!offer || save.pendingEventDef) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title mb-3 flex items-center gap-2">
        {C.calendar.offerTitle}
        <Hint label={C.calendar.skip}>{C.calendar.skipHint}</Hint>
      </h2>
      <div className="flex items-center gap-3">
        <EventMark save={save} def={offer} size="md" />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-ink">{offer.name}</p>
          <p className="text-[13px] text-sub">{formatDateShort(C.dates, dateOfDay(save.clock.seasonIndex, offer.day, save))}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="secondary" onClick={() => acceptUnofficial()}>{C.calendar.enter}</Button>
        <Button variant="ghost" onClick={() => passUnofficial()}>{C.calendar.skip}</Button>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// The month
// ---------------------------------------------------------------------------

function DayCell({ save, day: d, followed, selected, windowGoesOn, onClick }: { save: CareerSave; day: AgendaDay; followed: CareerEventDef | null; selected: boolean; windowGoesOn: boolean; onClick: () => void }) {
  const C = useCareerCopy();
  // An event the club watches stays in the month, dimmed.
  const watching = d.participation === "spectating" || (!d.event && followed !== null);
  const event = d.event ?? followed;
  const role = event ? weekendRoleOf(event, d.day) : null;
  const sunday = event && role === "championshipSunday" ? roleTitleOf(C, role, event) : null;
  const name = event ? nameHereOf(C, save, event) : null;
  const look = event ? EVENT_CLASS_STYLE[eventClassOf(event)] : null;
  const faded = d.isPast && !d.isToday;
  const scrim = save.scheduledScrims.find((s) => s.day === d.day)?.oppRef ?? save.scrimLog.find((s) => s.seasonIndex === save.clock.seasonIndex && s.day === d.day)?.oppRef;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={[formatDateShort(C.dates, d.date), d.isToday && C.calendar.today, name, sunday, watching && C.calendar.notQualified, scrim && C.scrim.title, d.windowOpen && C.calendar.window].filter(Boolean).join(", ")}
      className={cx(
        "relative flex h-14 !min-w-0 flex-col items-center gap-0.5 rounded-lg border p-1 text-left transition-[background-color,border-color,filter] sm:h-[5.5rem] sm:items-stretch sm:p-1.5",
        look && !watching ? cx("border-transparent hover:brightness-125", look.fill) : look ? cx("bg-white/[0.025] hover:bg-white/[0.06]", look.outline) : "border-transparent bg-white/[0.03] text-sub hover:bg-white/[0.07]",
        faded && event && "opacity-55",
        selected && (event ? "!border-ink" : "!border-ink !bg-picked"),
      )}
    >
      <span className={cx("display flex size-6 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold tabular-nums sm:-ml-0.5 sm:-mt-0.5", d.isToday ? "bg-ink text-bg" : event && !watching ? "text-ink" : d.isPast ? "text-faint" : "text-sub")}>{d.date.d}</span>
      {event ? (
        <>
          <span className="sm:absolute sm:right-1.5 sm:top-1.5"><EventMark save={save} def={event} size="sm" muted={watching} onFill /></span>
          <span className="mt-auto line-clamp-2 text-[13px] font-semibold leading-[1.15] max-sm:hidden">{shortNameOf(C, save, event)}</span>
        </>
      ) : scrim ? (
        <OrgMark save={save} orgRef={scrim} size="xs" className={cx("sm:absolute sm:right-1.5 sm:top-1.5", d.isPast && "opacity-55")} />
      ) : null}
      {d.windowOpen ? <span aria-hidden className={cx("absolute -bottom-px -left-px h-[3px] bg-good", windowGoesOn ? "-right-1.5 sm:-right-2" : "-right-px")} /> : null}
    </button>
  );
}

function DayDetail({ ref, save, day, result, followed, onClose }: { ref: React.Ref<HTMLElement>; save: CareerSave; day: AgendaDay; result?: CompactEventResult; followed: CareerEventDef | null; onClose: () => void }) {
  const C = useCareerCopy();
  const router = useRouter();
  const cancelScrim = useCareerStore((s) => s.cancelScrim);
  const openFollow = useCareerStore((s) => s.openFollow);
  const event = day.event;
  const role = event ? weekendRoleOf(event, day.day) : null;
  const stage = event && (role === "swissDay" || role === "championshipSunday") ? roleTitleOf(C, role, event) : null;
  const opponent = event ? opponentOf(save, event) : null;
  const points = event ? (event.club ? clubPointsOf(event) : maxPointsOf(event.tier)) : null;
  const prize = event ? prizeOf(save, prizePoolOf(event, save.difficulty)) : 0;
  const booked = save.scheduledScrims.filter((s) => s.day === day.day);
  const played = save.scrimLog.filter((e) => e.seasonIndex === save.clock.seasonIndex && e.day === day.day);
  const plain = [...new Set(day.kinds.filter((k) => k !== "matchday" && k !== "idle" && !(k === "scrim" && booked.length + played.length > 0)).map((k) => kindLabelOf(C, k)).filter((x): x is string => x !== null))];
  const placement = event ? outcomeOf(C, save, event, result) : null;
  const status = placement ? null : event && save.pendingEventDef?.id === event.id ? C.calendar.registered : event && !isUserEventDef(save, event) ? C.calendar.notQualified : null;
  const facts: [string, string][] = [
    ...(prize > 0 ? [[C.calendar.prizePool, formatMoney(prize, { compact: true })] as [string, string]] : []),
    ...(points ? [[event?.club ? C.clubEra.race.tabs.points : C.calendar.points, String(points)] as [string, string]] : []),
  ];

  return (
    <section ref={ref} className="panel min-w-0 p-4 sm:p-5 lg:col-start-3 lg:row-start-2">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="card-title">{formatDateShort(C.dates, day.date)}</h2>
        <button type="button" onClick={onClose} aria-label={C.common.close} className="-my-2 -mr-2 flex size-11 shrink-0 items-center justify-center rounded-lg text-sub transition-colors hover:bg-white/[0.06] hover:text-ink sm:size-9">
          <CloseIcon className="size-4" />
        </button>
      </div>
      {event ? (
        <>
          <div className="flex items-center gap-3">
            <span className={cx("flex size-12 shrink-0 items-center justify-center rounded-xl", EVENT_CLASS_STYLE[eventClassOf(event)].fill)}><EventMark save={save} def={event} size="md" onFill /></span>
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                {eventNameOf(C, event)}
                <Hint label={eventNameOf(C, event)}>{formatLineOf(C, event)}</Hint>
              </p>
              {stage || opponent ? <p className="text-[13px] text-sub">{stage ?? C.scrim.vs(nameOfRef(save, opponent!))}</p> : null}
            </div>
          </div>
          {placement ? <p className="display mt-4 text-[1.75rem] font-bold uppercase leading-none text-ink">{placement}</p> : null}
          <dl className="mt-4">
            {facts.map(([label, value]) => (
              <div key={label} className="flex min-h-10 items-center justify-between gap-3 border-b border-line text-[15px] last:border-b-0">
                <dt className="text-sub">{label}</dt>
                <dd className="font-semibold tabular-nums text-ink">{value}</dd>
              </div>
            ))}
            {result && hasChampion(result) && result.championRef !== "user" ? (
              <div className="flex min-h-10 items-center justify-between gap-3 text-[15px]">
                <dt className="text-sub">{C.common.placement.champion}</dt>
                <dd className="flex min-w-0 items-center gap-2 font-semibold text-ink">
                  <OrgMark save={save} orgRef={result.championRef} size="xs" className="shrink-0" />
                  <span className="truncate">{nameOfRef(save, result.championRef)}</span>
                </dd>
              </div>
            ) : null}
          </dl>
          {status ? <p className="mt-2 text-[15px] text-sub">{status}</p> : null}
        </>
      ) : plain.length > 0 || booked.length + played.length + (followed ? 1 : 0) === 0 ? (
        <ul className="text-[15px] text-sub">{(plain.length > 0 ? plain : [C.calendar.openWeek]).map((k) => <li key={k}>{k}</li>)}</ul>
      ) : null}

      {followed ? (
        <div className={cx("flex items-center justify-between gap-3", event && "mt-4")}>
          <span className="flex min-w-0 items-center gap-3 text-[15px] text-ink">
            <EventMark save={save} def={followed} size="sm" />
            <span className="min-w-0 truncate">{eventNameOf(C, followed)}</span>
          </span>
          <Button size="sm" variant="secondary" onClick={() => { openFollow("results"); router.push("/career/follow"); }}>{C.calendar.follow}</Button>
        </div>
      ) : null}

      {booked.length + played.length > 0 ? (
        <ul className={cx((event || plain.length > 0 || followed) && "mt-3")}>
          {booked.map((s) => (
            <li key={s.oppRef} className="flex min-h-11 items-center gap-3 text-[15px] text-ink">
              <OrgMark save={save} orgRef={s.oppRef} size="sm" className="shrink-0" />
              <span className="min-w-0 flex-1 truncate">{C.scrim.title} {C.scrim.vs(nameOfRef(save, s.oppRef))}</span>
              {day.day > save.clock.day ? <Button size="sm" variant="ghost" onClick={() => cancelScrim(s.day)}>{C.scrim.cancel}</Button> : null}
            </li>
          ))}
          {played.map((e) => (
            <li key={e.id} className="flex min-h-11 items-center gap-3 text-[15px] text-ink">
              <OrgMark save={save} orgRef={e.oppRef} size="sm" className="shrink-0" />
              <span className="min-w-0 flex-1">{e.won ? C.scrim.won(e.oppName, e.scoreA, e.scoreB) : C.scrim.lost(e.oppName, e.scoreA, e.scoreB)}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

/** A day's number on its event's colour. */
function DateTile({ day, kind, muted }: { day: number; kind: EventClass | null; muted?: boolean }) {
  return <span className={cx("display flex size-9 shrink-0 items-center justify-center rounded-lg text-base font-bold leading-none tabular-nums max-sm:size-8", kind ? EVENT_CLASS_STYLE[kind].fill : "bg-white/[0.06] text-sub", muted && "opacity-55")}>{day}</span>;
}

/** The stops after the next one; each opens its day. A phone has them in the month above and in the schedule. */
function LaterStops({ save, stops, onOpenDay }: { save: CareerSave; stops: UpcomingStop[]; onOpenDay: (day: number) => void }) {
  const C = useCareerCopy();
  if (stops.length === 0) return null;
  return (
    <section className="panel min-w-0 p-4 max-sm:hidden sm:p-5 lg:col-start-3 lg:row-start-2">
      <h2 className="card-title mb-2">{C.calendar.later}</h2>
      <ul className="-mx-2">
        {stops.map((stop) => (
          <li key={`${stop.kind}-${stop.day}`}>
            <button type="button" onClick={() => onOpenDay(stop.day)} className="group flex min-h-13 w-full min-w-0 items-center gap-3 rounded-lg px-2 text-left text-[15px] transition-colors hover:bg-white/[0.04]">
              <DateTile day={stop.date.d} kind={stop.event ? eventClassOf(stop.event) : null} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-ink">{stop.event ? nameHereOf(C, save, stop.event) : stopTitleOf(C, stop)}</span>
                <span className="block text-[13px] text-sub">{formatDateTiny(C.dates, stop.date)}</span>
              </span>
              <ChevronRightIcon className="size-4 shrink-0 text-faint group-hover:text-ink" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------------------
// The season as a list
// ---------------------------------------------------------------------------

interface ScheduleRow {
  key: string;
  day: number;
  event: CareerEventDef | null;
  stage: ClubStageKey | null;
}

/** A club stage not scheduled yet belongs to the official circuit. */
const classOfRow = (r: ScheduleRow): EventClass => (r.event ? eventClassOf(r.event) : "official");

/** Every event of the season once, on its first day; a club stage not scheduled yet stands on its dates. */
function scheduleOf(save: CareerSave, days: AgendaDay[]): ScheduleRow[] {
  const rows: ScheduleRow[] = [];
  const seen = new Set<string>();
  for (const d of days) {
    if (!d.event || seen.has(d.event.id)) continue;
    seen.add(d.event.id);
    rows.push({ key: d.event.id, day: d.day, event: d.event, stage: null });
  }
  if (seasonModelOf(save) === "club") {
    for (const st of clubSeasonStagesOf(save.clock.seasonIndex)) {
      if (rows.some((r) => r.event && r.event.club?.kind !== "cup" && r.event.club?.kind !== "series" && r.day >= st.fromDay && r.day <= st.toDay)) continue;
      rows.push({ key: st.key, day: st.fromDay, event: null, stage: st.key });
    }
  }
  return rows.sort((a, b) => a.day - b.day);
}

function SeasonSchedule({ save, rows, months, days, results, onOpenDay }: { save: CareerSave; rows: ScheduleRow[]; months: MonthGroup[]; days: AgendaDay[]; results: Map<string, CompactEventResult>; onOpenDay: (day: number) => void }) {
  const C = useCareerCopy();
  const next = rows.find((r) => r.day >= save.clock.day && (!r.event || !results.has(r.event.id)));
  // A phone opens on this month: the ones behind it are one press away.
  const [showPast, setShowPast] = useState(false);
  const isPast = (g: MonthGroup) => g.days[g.days.length - 1].day < save.clock.day;
  const hidesPast = !showPast && rows.some((r) => r.day < save.clock.day && isPast(months.find((g) => g.days[0].day <= r.day && g.days[g.days.length - 1].day >= r.day) ?? months[months.length - 1]));
  return (
    <>
    <Legend C={C} className="mb-3 max-sm:gap-x-4 max-sm:text-xs sm:mb-4" />
    {hidesPast ? <Button full className="mb-3 sm:hidden" onClick={() => setShowPast(true)}>{C.calendar.earlierMonths}</Button> : null}
    <div className="grid items-start gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {months.map((g) => {
        const own = rows.filter((r) => days[r.day - 1]?.date.m === g.m && days[r.day - 1]?.date.y === g.y);
        if (own.length === 0) return null;
        return (
          <section key={g.key} className={cx("panel min-w-0 p-4 max-sm:!py-3 sm:p-5", !showPast && isPast(g) && "max-sm:hidden")}>
            <h2 className="card-title mb-1 sm:mb-2">{C.dates.months[g.m - 1]} {g.y}</h2>
            <ul className="-mx-2">
              {own.map((r) => {
                const result = r.event ? results.get(r.event.id) : undefined;
                const won = result?.userPlacement === "champion";
                const outcome = r.event ? outcomeOf(C, save, r.event, result) : null;
                const past = r.day < save.clock.day;
                return (
                  <li key={r.key}>
                    <button type="button" onClick={() => onOpenDay(r.day)} className={cx("flex min-h-11 w-full min-w-0 items-center gap-3 rounded-lg px-2 text-left text-[15px] transition-colors sm:min-h-12", r === next ? "bg-picked" : "hover:bg-white/[0.04]")}>
                      <DateTile day={days[r.day - 1].date.d} kind={classOfRow(r)} muted={past} />
                      <span className={cx("min-w-0 flex-1 leading-snug max-sm:line-clamp-2 max-sm:py-1 sm:truncate", past && !result ? "text-faint" : "text-ink")}>{r.event ? nameHereOf(C, save, r.event) : r.stage ? C.clubEra.announce.stages[r.stage] : ""}</span>
                      {outcome ? <span className={cx("flex shrink-0 items-center gap-1.5 text-[13px]", won ? "font-semibold text-ink" : "text-sub")}>{won ? <TrophyIcon className="size-4 text-amber-300" /> : null}<span className={cx(won && "max-sm:sr-only")}>{outcome}</span></span> : null}
                      <ChevronRightIcon className="size-4 shrink-0 text-faint" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
    </>
  );
}
