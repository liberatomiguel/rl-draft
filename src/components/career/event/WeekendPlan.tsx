"use client";

/**
 * The weekend of an event: Saturday, then Sunday, on the club's field (the
 * lobby and Saturday's result). The labels below are shared with HQ's week
 * and the calendar.
 *   regional week   Qualifier (Swiss only, top 8 through), then the Regional
 *   Major / Worlds  Swiss stage, then Championship Sunday (the playoffs)
 */

import { CAREER_CLUB, CAREER_QUALIFIER, TOURNAMENT } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { useCareerCopy } from "@/content/careerCopy";
import { isTwoDayEvent, regionalForQualifier } from "@/engine/career/calendar";
import type { CareerEventDef, CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateShort } from "@/components/career/dateText";
import { CheckIcon } from "@/components/ui/icons";
import { weekendPlanOf, type WeekendRole } from "./weekendView";
import { eventNameOf } from "@/components/career/clubEraUi";
import { openFinalsOf } from "@/components/career/hub/eventDayView";

// ---------------------------------------------------------------------------
// Shared labels
// ---------------------------------------------------------------------------

/** The headline of a weekend day: "Qualifier", the regional's name, "Swiss stage", "Championship Sunday". */
export function roleTitleOf(C: CareerCopy, role: WeekendRole, def: CareerEventDef): string {
  switch (role) {
    case "qualifier":
      return C.common.tier.qualifier;
    case "swissDay":
      // v2.2 event formats: Saturday is named by its stage.
      return def.layout ? C.event.formats.stage[def.layout.stage] : C.event.swissStage;
    case "championshipSunday":
      return C.event.championshipSunday;
    default:
      return eventNameOf(C, def);
  }
}

/** London's field (the real bracket: the waiting seeds plus the round-one pairs). */
const LONDON_TEAMS = CAREER_CLUB.london2027.waiting.length + CAREER_CLUB.london2027.round1.length * 2;

/** The event's format line (lobby, HQ card): a qualifier names the regional it feeds. */
export function formatLineOf(C: CareerCopy, def: CareerEventDef): string {
  if (def.format === "single") return C.event.formatSingle;
  // rc4 F1 (R366): a Kick-Off / League Open's Swiss group feeds its own finals, a week later on the
  // calendar's day, never "Sunday's Regional" (the classic qualifier's weekend).
  const openFinals = openFinalsOf(C, def);
  if (openFinals) {
    return C.rc4Flows.openSwissLine(TOURNAMENT.swiss.teams, CAREER_QUALIFIER.advanceSlots, TOURNAMENT.swiss.winsToAdvance, openFinals.name, openFinals.date);
  }
  if (def.format === "swissOnly") {
    return C.event.formatQualifier(
      TOURNAMENT.swiss.teams,
      CAREER_QUALIFIER.advanceSlots,
      TOURNAMENT.swiss.winsToAdvance,
      regionalForQualifier(def)?.name ?? C.common.tier.regional,
    );
  }
  if (def.layout) {
    // v2.2 event formats: "4 groups of 4 → top-8 hybrid bracket".
    const F = C.event.formats;
    // Club era: London's 24-team bracket, a league series, the Challenger playoffs.
    if (def.layout.bracket === "double24") return F.openDouble(LONDON_TEAMS);
    if (def.club?.kind === "cup") return F.bracketRuleCup;
    // R480: a club's first stop (a knockout of eight) and the Series Finals have no stage before the bracket.
    if (def.layout.stage === "none" && (def.club?.kind === "series" || def.club?.kind === "seriesfin")) {
      return def.layout.bracket === "single8" ? F.openingKnockout : F.eightTeams(F.bracketRule[def.layout.bracket]);
    }
    if (def.layout.bracket === "round" || def.layout.bracket === "single4") return F.bracketRule[def.layout.bracket];
    return def.layout.stage === "none"
      ? F.stageShort.none
      : `${F.stageShort[def.layout.stage]} → ${F.bracketShort[def.layout.bracket]}`;
  }
  if (isTwoDayEvent(def)) return C.event.formatTwoDay(TOURNAMENT.swiss.teams, TOURNAMENT.playoffs.teams);
  return C.event.formatSwiss;
}

// ---------------------------------------------------------------------------
// The strip
// ---------------------------------------------------------------------------

/**
 * "Continue to Championship Sunday", short on phones ("Continue to Sunday")
 * so the full-width button never wraps.
 */
export function ContinueToSundayLabel() {
  const C = useCareerCopy();
  return (
    <>
      <span className="sm:hidden">{C.event.continueToSundayShort}</span>
      <span className="hidden sm:inline">{C.event.continueToSunday}</span>
    </>
  );
}

/** Saturday and Sunday as two cells of the club's field (HQ's week, two days of it). */
export function WeekendPlan({
  save,
  def,
  notes,
  doneRoles,
  className,
}: {
  save: CareerSave;
  def: CareerEventDef;
  /** Where the player stands on that day ("You qualified", "Seed #3"). */
  notes?: Partial<Record<WeekendRole, string>>;
  /** Days already complete even though the clock is still on them (the paused Saturday). */
  doneRoles?: WeekendRole[];
  className?: string;
}) {
  const C = useCareerCopy();
  const plan = weekendPlanOf(def, save.clock.day);
  if (plan.length === 0) return null;
  return (
    <ol className={cx("grid grid-cols-2 gap-1.5", className)} aria-label={C.event.weekendTitle}>
      {plan.map((d) => {
        const done = d.state === "done" || Boolean(doneRoles?.includes(d.role));
        const today = d.state === "today" && !done;
        const note = notes?.[d.role];
        return (
          <li key={d.day} aria-current={today ? "date" : undefined} className={cx("club-day min-w-0 rounded-lg px-3 py-2.5", today && "club-day-today")}>
            <span className="flex items-center justify-between gap-2 text-[13px] leading-tight">
              {formatDateShort(C.dates, dateOfDay(save.clock.seasonIndex, d.day, save))}
              {done ? <><CheckIcon className="size-4 shrink-0" /><span className="sr-only">{C.calendar.done}</span></> : null}
            </span>
            <span className="display mt-1 block text-[13px] font-bold leading-tight [overflow-wrap:anywhere] min-[360px]:text-base sm:text-lg">{roleTitleOf(C, d.role, d.def)}</span>
            {note ? <span className="mt-0.5 block text-[13px] font-semibold leading-tight">{note}</span> : null}
          </li>
        );
      })}
    </ol>
  );
}
