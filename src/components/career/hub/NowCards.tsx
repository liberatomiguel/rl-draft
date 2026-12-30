"use client";

/**
 * Road to Worlds hub: the stops HQ draws itself. A matchday and the stops with
 * one way on are drawn on the club's field (`ClockHero`, `field`); the short
 * squad is a choice like any other (`DecisionCard`'s tiles).
 */

import { useRouter } from "next/navigation";
import { CAREER_SALARY, CAREER_TRANSFER } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { useCopy } from "@/content/copy";
import { emergencyLoanViewOf, nextBreachParamsOf, ruledOutFor, uncoveredAbsenceOf } from "@/store/careerFlow";
import { isWindowWeek, regionalForQualifier, seasonModelOf, weekOfDay } from "@/engine/career/calendar";
import type { CareerEventDef, CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { Button } from "@/components/ui/Button";
import { eventTeamPreview } from "@/components/career/careerUi";
import { clubOpponentOf, eventNameOf } from "@/components/career/clubEraUi";
import { CommunityLineup } from "@/components/career/CommunityLineup";
import { deadlineDateText } from "@/components/career/finances/loanDates";
import { lobbyFieldRefs } from "@/components/career/event/lobbyField";
import { DECISION_TITLE, prizePoolOf } from "@/components/career/hub/hubShared";
import { OptionGrid, OptionTile } from "@/components/career/hub/DecisionCard";
import { EventStage, FIELD_TITLE } from "@/components/career/hub/EventHero";
import { eventDayViewOf } from "@/components/career/hub/eventDayView";
import { prizeOf } from "@/store/sagaFlow";

/**
 * RTW-05 (rc.33): the squad is under three and an event is due — the clock
 * holds on its eve (and the event cannot start) until a third player signs.
 * A free agent can take the empty seat any day; a Community Cup can be passed.
 * rc.34 (Miguel, 31/10): a regional (or the qualifier leading to it) can be
 * skipped — `onSkip` (careerFlow.skipShortSquadEventFlow): no entry, the
 * clock moves on, the next regional asks again.
 */
export function NowSquadShort({
  save,
  C,
  def,
  onPass,
  onSkip,
}: {
  save: CareerSave;
  C: CareerCopy;
  def: CareerEventDef;
  onPass: () => void;
  onSkip?: () => void;
}) {
  const router = useRouter();
  const unofficial = def.tier === "t3" || def.tier === "t2";
  // rc.39 F6 (R103): three under contract, one ruled out, nobody on the bench.
  const absent = save.squad.length >= 3 ? uncoveredAbsenceOf(save) : null;
  // rc.39 F6 (R103): a reserve only signs in a window — the Market is an answer only while one is open.
  const market = !absent || isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save));
  const skipped = def.club ? eventNameOf(C, def) : def.tier === "qualifier" ? (regionalForQualifier(def)?.name ?? def.name) : def.name;
  return (
    <div>
      <h2 className={DECISION_TITLE}>{absent ? C.hub.squadShortAbsentTitle : C.hub.squadShortTitle}</h2>
      <p className="mt-2 text-[15px] leading-snug text-sub">
        {absent ? C.hub.squadShortAbsentBody(absent.name, eventNameOf(C, def), C.hub.absenceReasons[save.pendingUnavailability?.reason ?? "fitness"]) : C.hub.squadShortBody(save.squad.length, eventNameOf(C, def))}
      </p>
      <OptionGrid n={1 + Number(market) + Number(unofficial) + Number(Boolean(onSkip))}>
        {market ? <OptionTile C={C} label={C.hub.squadShortMarket} onClick={() => router.push("/career/market")} /> : null}
        <OptionTile C={C} label={C.hub.squadShortSquad} onClick={() => router.push("/career/squad")} />
        {unofficial ? <OptionTile C={C} label={C.hub.invitePass} onClick={onPass} /> : null}
        {onSkip ? (
          <OptionTile
            C={C}
            label={absent ? C.hub.squadShortAbsentSkip : C.hub.squadShortSkip}
            cons={[{ text: (absent ? C.hub.squadShortAbsentSkipHint : C.hub.squadShortSkipHint)(skipped) }]}
            onClick={onSkip}
          />
        ) : null}
      </OptionGrid>
    </div>
  );
}

/** A stop with one way on: its name and the button that opens it. */
export function NowStop({ title, action }: { title: string; action?: { label: string; run: () => void } }) {
  return (
    <>
      <h1 className={FIELD_TITLE}>{title}</h1>
      {action ? <button type="button" className="club-button mt-5 max-sm:w-full sm:mt-6 sm:min-w-44" onClick={action.run}>{action.label}</button> : null}
    </>
  );
}

/** A matchday: the event, who is on the other side, and the one way in. */
export function NowEvent({
  save,
  C,
  def,
  day,
  stage,
  primaryLabel,
  onPrimary,
  onPass,
}: {
  save: CareerSave;
  C: CareerCopy;
  def: CareerEventDef;
  /** The day the card is about (Sunday of a two-day event). */
  day: number;
  /** The weekend phase ("Swiss stage", "Championship Sunday"); a live one reads in the bracket's own words. */
  stage?: { label: string; live?: boolean };
  primaryLabel: React.ReactNode;
  onPrimary: () => void;
  onPass?: () => void;
}) {
  // rc4 F1 (R365–R367): the day as the calendar and the bracket have it.
  const T = useCopy().TOURNAMENT_UI;
  const view = eventDayViewOf(save, C, T.roundNames, def, day);
  const stageText = stage && !(stage.live && !view.out && view.stage) ? stage.label : view.stage;
  // RTW-05 (rc.33): ruled out only while a reserve covers him.
  const unavailable = ruledOutFor(save, def);
  // A league matchday pays at the table's end, and an Open's Swiss group pays nothing itself.
  const pool = def.club?.round ? 0 : prizeOf(save, prizePoolOf(def, save.difficulty));
  const record = view.record ? T.record(view.record.wins, view.record.losses) : null;
  const opponentRef = view.opponent?.ref ?? clubOpponentOf(save, def);
  const title = eventNameOf(C, def);
  // "Placement" and "League points" alone say nothing.
  const { placement, matchday } = C.clubPrep.stakes.label;
  const stakes = view.stakes === placement || view.stakes === matchday ? null : view.stakes;
  const matchup = view.shape === "single" || (opponentRef && !view.out);
  return (
    <EventStage
      save={save}
      title={title}
      // A matchday and a cup round carry their round in their own name.
      stage={view.shape === "single" ? null : stageText}
      facts={[record, stakes ?? (pool > 0 ? C.hub.prizeFact(formatMoney(pool, { compact: true })) : null)]}
      vs={C.rc4Flows.single.vs}
      user={{ ref: "user", line: matchup ? view.user.line : null }}
      opponent={matchup && opponentRef ? { ref: opponentRef, line: view.opponent?.line } : null}
      field={matchup ? [] : lobbyFieldRefs(save, def, eventTeamPreview(save, def).rating.total)}
      fieldLabel={C.calendar.field}
      pending={C.rc4Flows.path.notPaired}
    >
      {def.teamSize ? (
        <div className="mb-4 rounded-xl bg-bg px-4 pb-4 text-ink [&>fieldset]:pt-4">
          <CommunityLineup save={save} def={def} C={C} />
        </div>
      ) : null}
      {unavailable ? <p className="mb-4 text-base font-semibold">{C.event.unavailableNotice(unavailable.name)}</p> : null}
      <div className="flex items-center gap-2">
        <Button variant="primary" size="lg" className="max-sm:flex-1 sm:min-w-52" onClick={onPrimary}>{view.cta ?? primaryLabel}</Button>
        {onPass ? <Button size="lg" className="!bg-white/15 hover:!bg-white/25" onClick={onPass}>{C.hub.invitePass}</Button> : null}
      </div>
    </EventStage>
  );
}

/** rc.32: the renewal surcharge a refused Blockbuster carries, in percent (balance.ts). */
export function refusalPct(): number {
  return Math.round((CAREER_SALARY.blockbusterRefusalRenewalMult - 1) * 100);
}

/** rc.32 (Miguel, 30/10): the Blockbuster explainer, numbers from balance.ts — the Market's deals read it. */
export function blockbusterWhatOf(C: CareerCopy, orgName: string): string {
  return C.market.blockbusterWhat(orgName, String(CAREER_TRANSFER.blockbusterFeeMult), refusalPct());
}

/**
 * The bank's emergency loan as one warning line: what is owed and when it is
 * due. What the next Monday below the floor does is told on Finances, except
 * when it would end the career.
 */
export function NowBacker({ save, C, owed }: { save: CareerSave; C: CareerCopy; owed: string }) {
  const loan = emergencyLoanViewOf(save);
  const nextBreach = nextBreachParamsOf(save);
  return (
    <span className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5">
      <span>{C.hub.backerOpen(owed)}</span>
      {loan?.deadline ? (
        <span className={cx("text-sm", loan.covered ? "text-sub" : "text-bad")}>
          {C.hub.loanDue(deadlineDateText(C.dates, loan.deadline, save.clock), loan.weeksLeft ?? 0)}
        </span>
      ) : null}
      {nextBreach.next === "insolvent" ? <span className="text-sm text-bad">{C.hub.backerNextBreach(nextBreach)}</span> : null}
    </span>
  );
}
