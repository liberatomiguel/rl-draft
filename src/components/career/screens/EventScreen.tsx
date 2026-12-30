"use client";

/**
 * Road to Worlds: the EVENT screen. Three states:
 *  1. LOBBY     the event on the club's field with its one action, the field
 *               and the prizes under it.
 *  2. PLAYBACK  the engine simulates rounds whole (playEventRound) and this
 *               screen REVEALS them on a broadcast clock: the player's series
 *               as a score bug, then the standings or the bracket. Reveal
 *               bookkeeping = eventPlayback's AnimSlice + revealedKeysFor:
 *               nothing on screen spoils a result that has not been shown.
 *  3. DIGEST    how it ended, what it paid, the final table. Instant mode
 *               (watched=false) jumps straight here.
 *
 * Pacing: CAREER_PLAYBACK anchors (÷ the speed). Reduced motion: no timers;
 * everything simulated renders at once and a button drives the rounds.
 *
 * v2.0 (R40), the weekend: the Saturday qualifier is Swiss only (its digest
 * reads Qualified / Eliminated); a Major / Worlds plays its Swiss on Saturday
 * and PAUSES (SwissCompletePanel), then Sunday opens with the
 * ChampionshipSunday card. The day's phase comes from the flow
 * (eventDayPhaseOf), never from local state.
 */

import { EventRewardsTable, hasRewards } from "../event/EventRewardsTable";
import { MilestoneMoment } from "../event/MilestoneMoment";
import { clubResultOf, seriesStopWonOf } from "@/components/career/clubPyramidView";
import { TrendDownIcon, TrendUpIcon } from "@/components/ui/icons";
import { CareerShareButton } from "@/components/career/share/CareerShareButton";
import { NowSunday } from "../hub/SundayCard";
import { openFinalsOf } from "../hub/eventDayView";
import { sundayAheadOf } from "@/store/careerSunday";
import { useEffect, useMemo, useRef, useState } from "react";
import { isLocalRef, localTeamName } from "@/engine/career/localScene";
import { useRouter } from "next/navigation";
import { CAREER_PLAYBACK, CAREER_SUNDAY } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { clubCupRoundsOf, isTwoDayEvent, isWindowWeek, regionalForQualifier, seasonModelOf, weekOfDay } from "@/engine/career/calendar";
import { nextPlayoffPairings, roundOrderFor } from "@/engine/playoffs";
import { prizeFor, prizeShapeOf, pointsFor } from "@/engine/career/economy";
import { clubEventPoints, clubEventPrize } from "@/engine/career/clubEra";
import type { Placement, Region } from "@/engine/types";
import { eventPlayerShareFor } from "@/store/careerFlow";
import { placementOf } from "@/engine/career/careerResults";
import { upcomingSwissPairings } from "@/engine/swiss";
import type {
  ActiveEventState,
  CareerEventDef,
  CareerSave,
} from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { countUpAt } from "@/lib/countUp";
import { sfx } from "@/lib/sfx";
import { usePhone } from "@/lib/usePhone";
import { cx } from "@/lib/util";
import { decisionBeforeGameOf } from "@/store/careerDecisions"; // rc.5 (R437)
import { CupEventBoard } from "@/components/career/standings/PyramidStandings"; // rc.5 (R452)
import { canSkipShortSquadEvent, eventFieldFor, eventStartBlockOf, ruledOutFor, uncoveredAbsenceOf } from "@/store/careerFlow";
import { CommunityLineup } from "../CommunityLineup";
import { beginCareerNavigation } from "../careerNavigation";
import { selectActiveSave, useCareerStore } from "@/store/careerStore";
import { revealCursorKey, useCareerRevealStore } from "@/store/careerRevealStore";
import { useOverlayHold } from "@/store/overlayHoldStore";
import { ANIM_TOURNAMENT_SPEED, useSettings } from "@/store/settingsStore";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { useMounted } from "@/store/useMounted";
import {
  eventDayPhaseOf,
  eventTeamPreview,
  isEventPaused,
  isLegacySaturdayPlayoffs,
  localSideRatingOf,
  nameOfRef,
  qualifierOutcomeOf,
  useCareerSave,
} from "@/components/career/careerUi";
import { formatDaysAway } from "@/components/career/dateText";
import { ErrorBanner, maxPointsOf } from "@/components/career/hub/hubShared";
import { OrgMark } from "@/components/career/OrgMark";
import { OrgSheet } from "@/components/career/OrgSheet";
import { EventRosters, EventTeamButton, useEventRosterOpen } from "@/components/career/event/EventRosters";
import { Button } from "@/components/ui/Button";
import { BoardHead } from "@/components/ui/BoardHead";
import { Hint } from "@/components/ui/Hint";
import { PageTitle } from "@/components/ui/PageTitle";
import { Panel } from "@/components/ui/Panel";
import { Tabs } from "@/components/ui/Tabs";
import { useUrlState } from "@/lib/urlState";
import { ClubField } from "@/components/career/ClubField";
import { PauseGlyph, PlayGlyph } from "@/components/career/clockGlyphs";
import { EventHero, HeroFigures } from "@/components/career/event/EventHero";
import { ScoreBug } from "@/components/career/event/ScoreBug";
import { Segments } from "@/components/career/event/Segments";
import { CareerAiTicker, type TickerItem } from "@/components/career/event/CareerAiTicker";
import { CareerBracket } from "@/components/career/event/CareerBracket";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { CareerMatchCenter, MatchColumns } from "@/components/career/event/CareerMatchCenter";
import { SeriesRoom } from "@/components/career/event/SeriesRoom"; // rc9 MATCHDAY
import { EventStatsCard, hasEventStats } from "@/components/career/event/EventStatsCard";
import { matchdayLevelOf } from "@/store/careerFlow"; // rc9 MATCHDAY, v2.2.16
import { pendingUserSeriesOf } from "@/store/careerFlow";
import { userSeriesDueOf } from "@/store/careerFlow"; // rc4 F2
import {
  beatStepKey,
  createBeatSync,
  gamePlayback,
  startBeat,
  stopBeat,
} from "@/components/career/event/clockPlayback";
import { buildGameTimeline } from "@/engine/career/matchTimeline";
import { CareerSwissStandings } from "@/components/career/event/CareerSwissStandings";
import { ChampionshipSunday } from "@/components/career/event/ChampionshipSunday";
import { SwissCompletePanel } from "@/components/career/event/SwissCompletePanel";
import { SwissVerdict } from "@/components/career/event/SwissVerdict";
import { lobbyFieldRefs } from "@/components/career/event/lobbyField";
import { WeekendPlan, formatLineOf } from "@/components/career/event/WeekendPlan";
import { HeavyClubButton } from "@/components/ui/ClubButton";
import { FormatRules, hasFormatRules } from "@/components/career/event/FormatRules";
import { stageRuleOf } from "@/engine/eventLayouts";
import {
  eventRepPreview,
  eventRepPreviewKind,
  isSundaySpectator,
  openingOpponentOf,
  placementLabelOf,
  stageExitLabelOf,
  regionalEntryOf,
  regionalTomorrowOf,
  simStopsAtSwissEnd,
  sundayIntroDue,
  swissTableOrder,
  swissVerdictOf,
  userSeedOf,
  type WeekendRole,
} from "@/components/career/event/weekendView";
import {
  initialRevealedRounds,
  placementRankOf,
  resultsSeenOnMount,
  revealedKeysFor,
  revealedSwissRounds,
  roundsOf,
  seriesKey,
  swissRecordsFrom,
  userSeriesStatus,
  type AnimSlice,
  type RoundRef,
  type UserSeriesStatus,
} from "@/components/career/event/eventPlayback";
import { clubOpponentOf, clubPlacementLabel, eventNameOf } from "@/components/career/clubEraUi";
import { clubSeasonOf, clubTableViewOf } from "@/components/career/clubRaceView";
import { prizeOf } from "@/store/sagaFlow";

// ---------------------------------------------------------------------------
// Router component — decides lobby / playback / digest
// ---------------------------------------------------------------------------

export function EventScreen() {
  return <EventRosters><EventScreenContent /></EventRosters>;
}

function EventScreenContent() {
  const mounted = useMounted();
  const save = useCareerSave();
  const C = useActiveCareerCopy();
  const router = useRouter();
  const simEvent = useCareerStore((s) => s.simEvent);
  const startChampionshipSunday = useCareerStore((s) => s.startChampionshipSunday);

  // R40: the day's phase (lobby / swiss / paused / playoffs / finished) and
  // whether Sunday opens with its title card — both derived from the save.
  const phase = save ? eventDayPhaseOf(save) : "none";
  const sundayIntro = save ? sundayIntroDue(save) : false;

  // Instant-mode safety net: the lobby fires enterEvent(false)+simEvent()
  // together, but if a persisted save ever lands here mid-way (crash between
  // the two writes), finish the sim — an unwatched event NEVER shows playback.
  // R40: never while paused (Saturday's sim stops at the Swiss end; the
  // Swiss-complete panel waits for Sunday) nor while Championship Sunday's
  // card waits for the player's watch / instant choice. Keyed on the PHASE, so
  // it re-arms on Sunday.
  const needsInstantFinish = Boolean(
    save?.activeEvent &&
      !save.activeEvent.watched &&
      (phase === "swiss" || phase === "playoffs") &&
      !sundayIntro,
  );
  useEffect(() => {
    if (needsInstantFinish) simEvent();
  }, [needsInstantFinish, simEvent]);

  if (!mounted || !save) return <div className="min-h-[60vh]" aria-busy />;

  const ev = save.activeEvent;
  if (ev) {
    // R40: Championship Sunday opens with its title card (once per event).
    if (sundayIntro) {
      return <ChampionshipSunday save={save} ev={ev} onStart={startChampionshipSunday} />;
    }
    if (!ev.watched) {
      // R40: an instant Saturday stops at the Swiss end — the pause panel.
      if (phase === "paused") return <SwissCompletePanel save={save} ev={ev} />;
      if (ev.tournament.stage !== "finished") return <div className="min-h-[60vh]" aria-busy />;
      return <EventDigest save={save} ev={ev} />;
    }
    return <EventPlayback save={save} ev={ev} />;
  }

  const def = save.pendingEventDef ?? save.unofficialOffer;
  const briefing = sundayAheadOf(save);
  if (briefing?.sundayDay === save.clock.day && !briefing.briefing) return <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6"><NowSunday save={save} C={C} ahead={briefing} /></div>;
  if (def) return <EventLobby save={save} def={def} />;

  // No event on the horizon: the calendar has the next one.
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <Panel className="rise-in flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <p className="text-base text-ink sm:text-lg">{C.hub.emptyStateBody}</p>
        <Button variant="primary" className="shrink-0" onClick={() => router.push("/career/calendar")}>{C.nav.calendar}</Button>
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 1 — LOBBY
// ---------------------------------------------------------------------------

/** A phone shows one of these boards at a time, before the event and after it. */
const LOBBY_VIEWS = ["field", "prizes"] as const;
const DIGEST_VIEWS = ["bracket", "players", "table"] as const;

/** A phone opens a big field on its strongest teams and the club's own. */
const FIELD_FIRST_PHONE = 10;

function EventLobby({ save, def }: { save: CareerSave; def: CareerEventDef }) {
  const C = useActiveCareerCopy();
  const phone = usePhone();
  const [allTeams, setAllTeams] = useState(false);
  const D = C.dates;
  const router = useRouter();
  const enterEventAction = useCareerStore((s) => s.enterEvent);
  const acceptOffer = useCareerStore(s => s.acceptUnofficial);
  const enterEvent = (watch: boolean) => { if (!save.pendingEventDef && save.unofficialOffer) acceptOffer(); enterEventAction(watch); };
  const lobby = usePhoneView(LOBBY_VIEWS);
  const rewardsOn = hasRewards(save, def);
  const simEvent = useCareerStore((s) => s.simEvent);
  const passUnofficial = useCareerStore((s) => s.passUnofficial);
  const skipShortSquadEvent = useCareerStore((s) => s.skipShortSquadEvent);
  // One sheet for the lobby — any AI org in the field opens it.
  const [sheetRef, setSheetRef] = useState<string | null>(null);

  // rc.29 (CAR-06): the team this event fields (a ruled-out player included) —
  // the Community Cup field below is selected around it, like the engine's.
  const preview = useMemo(() => eventTeamPreview(save, def), [save, def]);
  const userRating = Math.round(preview.rating.total);

  const daysAway = def.day - save.clock.day;
  const isToday = daysAway === 0;
  const isUnofficial = def.tier === "t3" || def.tier === "t2";
  // v2.0 (P1): the flow's own rule (careerFlow.eventStartBlockOf) — a starter ruled out with no
  // reserve blocks the start exactly as a short roster does, so the lobby shows the way out
  // (sit the event out, sign a reserve) and never a button the flow refuses.
  const startBlock = eventStartBlockOf(save, def);
  // rc.5 (R437): a decision due today is answered before the game (the store refuses the start too).
  const decideFirst = isToday ? decisionBeforeGameOf(save) : null;
  const absent = startBlock === "absentNoReserve" ? uncoveredAbsenceOf(save) : null;
  const short = save.squad.length < (def.teamSize ?? 3) || absent !== null;
  const smallField = useMemo(() => def.teamSize || def.endless === "legends" ? eventFieldFor(save, def).field : null, [save, def]);

  const field = useMemo(
    () => smallField ? smallField.map(team => ({ ref: team.id, name: team.name, rating: Math.round(team.rating.total) })) :
      lobbyFieldRefs(save, def, preview.rating.total).map((ref) => {
        if (ref === "user") {
          return { ref, name: save.identity.orgName, rating: userRating };
        }
        const org = save.world.orgs[ref];
        if (!org && isLocalRef(ref)) {
          // R49: the rating the engine fields this side at in THIS event.
          return {
            ref,
            name: localTeamName(ref, save.careerSeed, save.world.nameBankVersion),
            rating: Math.round(localSideRatingOf(save, ref, { def, userRating: preview.rating.total })),
          };
        }
        return {
          ref,
          name: org?.name ?? ref,
          rating: org?.rating !== undefined ? Math.round(org.rating) : null,
        };
      }),
    [save, def, preview, userRating, smallField],
  );

  const clubNow = clubSeasonOf(save);
  const matchday =
    def.club?.round && (def.club.kind === "league" || def.club.kind === "chal") && def.club.region
      ? { opponent: clubOpponentOf(save, def), view: clubNow ? clubTableViewOf(clubNow, def.club.kind, def.club.region) : null }
      : null;

  // RTW-05 (rc.33): ruled out only while a reserve covers him.
  const unavailable = ruledOutFor(save, def);

  // R40: the weekend this lobby belongs to, and how the player got here.
  const entry = regionalEntryOf(save, def);
  const weekendNotes: Partial<Record<WeekendRole, string>> | undefined =
    entry === "qualified" ? { qualifier: C.event.entryQualified } : entry === "direct" ? { qualifier: C.event.entryDirect } : undefined;
  // rc.36 (SUN-01): the coach's briefing for this Sunday, when one was given.
  const briefing = save.weekend?.eventId === def.id && save.weekend.briefing !== "keep" ? save.weekend.briefing : null;

  const watchIt = () => enterEvent(true);
  const instantIt = () => { enterEvent(false); simEvent(); };
  // rc9 MATCHDAY (R245): the main button follows the matchday setting; the other way stays one tap away.
  const resultFirst = matchdayLevelOf(save) === "result";
  const goSquad = () => router.push("/career/squad");
  // rc.39 F6 (R103): a reserve only signs in a window: the Market answers an absence only while one is open (as HQ's card).
  const marketOpen = !absent || isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save));
  const passIt = () => { passUnofficial(); router.push("/career"); };

  // One line on what the player must know before the buttons under it.
  const notice = short
    ? isToday
      ? absent
        ? C.hub.squadShortAbsentBody(absent.name, eventNameOf(C, def), C.hub.absenceReasons[save.pendingUnavailability?.reason ?? "fitness"])
        : C.hub.squadShortBody(save.squad.length, eventNameOf(C, def))
      : null
    : isToday && decideFirst
      ? C.event.decideFirst
      : unavailable
        ? C.event.unavailableNotice(unavailable.name)
        : null;

  // rc.33 (RTW-05): a short squad never starts an event; a decision due today comes before it (R437).
  const actions = !isToday ? null : short ? (
    <>
      {marketOpen ? <button type="button" className="club-button" onClick={() => router.push("/career/market")}>{C.hub.squadShortMarket}</button> : null}
      <button type="button" className={cx("club-button", marketOpen && "club-button-quiet")} onClick={goSquad}>{C.hub.squadShortSquad}</button>
      {/* rc.34 (Miguel, 31/10): a short squad can sit a regional out. */}
      {canSkipShortSquadEvent(save) ? (
        <button type="button" className="club-button club-button-quiet" onClick={() => { skipShortSquadEvent(); router.push("/career"); }}>
          {save.squad.length >= 3 && uncoveredAbsenceOf(save) ? C.hub.squadShortAbsentSkip : C.hub.squadShortSkip}
        </button>
      ) : null}
    </>
  ) : decideFirst ? (
    <button type="button" className="club-button" onClick={() => router.push("/career")}>{C.event.toDecision}</button>
  ) : (
    <>
      <HeavyClubButton className="max-sm:flex-auto" onClick={resultFirst ? instantIt : watchIt}>{resultFirst ? C.event.instant : C.event.watch}</HeavyClubButton>
      <HeavyClubButton quiet className="max-sm:flex-auto" onClick={resultFirst ? watchIt : instantIt}>{resultFirst ? C.event.watch : C.event.instant}</HeavyClubButton>
    </>
  );

  const user = matchday?.view?.user;
  const opponent = matchday?.opponent ?? null;
  const oppRow = opponent ? field.find((f) => f.ref === opponent) : undefined;
  const isCup = def.club?.kind === "cup";
  const oneSeries = Boolean(matchday) || isCup;
  // A matchday is one series: the opponent is in the head, the rest of the league is in Standings.
  const teams = matchday ? [] : [...field].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 max-sm:space-y-3 max-sm:py-3 sm:px-4 sm:py-6">
      <ErrorBanner />

      <div className={cx(opponent && "grid overflow-clip rounded-2xl bg-surface-strong lg:grid-cols-[minmax(0,1fr)_22rem]")}>
        <EventHero save={save} title={eventNameOf(C, def)} className={cx(opponent && "!rounded-none")}>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] font-semibold sm:mt-3 sm:text-lg">
            {!isToday ? <span>{formatDaysAway(D, daysAway)}</span> : null}
            {user && matchday?.view?.started ? <span>{C.clubEra.race.rank(user.rank, user.wins, user.losses)}</span> : null}
            <span className="flex items-center gap-2">
              {/* A league round and a cup tie are one series, every week: a phone keeps the rule behind the "?". */}
              <span className={cx(oneSeries && "max-sm:hidden")}>{formatLineOf(C, def)}</span>
              {oneSeries ? <span className="flex items-center gap-2 sm:hidden">{C.event.format}<Hint label={C.event.format}>{formatLineOf(C, def)}</Hint></span> : null}
              {def.layout && hasFormatRules(def.layout) ? <Hint label={C.event.format}><FormatRules C={C} layout={def.layout} /></Hint> : null}
            </span>
            {briefing ? <span>{C.sunday.briefingChip(C.sunday.briefing[briefing])}</span> : null}
          </div>
          {notice ? <p className="mt-4 text-base sm:text-lg" role="status">{notice}</p> : null}
          {actions ? (
            <div className={cx("flex flex-wrap items-center gap-2 max-sm:[&>.club-button]:!px-3 max-sm:[&>.club-button]:!text-base", notice ? "mt-3" : "mt-4 sm:mt-6")}>
              {actions}
              {isUnofficial && !decideFirst ? (
                <>
                  <button type="button" className="club-button club-button-quiet" onClick={passIt}>{C.calendar.skip}</button>
                  <Hint label={C.calendar.skip}>{C.calendar.skipHint}</Hint>
                </>
              ) : null}
            </div>
          ) : null}
          <WeekendPlan save={save} def={def} notes={weekendNotes} className="mt-3 sm:mt-6" />
        </EventHero>
        {opponent ? (
          <button type="button" onClick={() => setSheetRef(opponent)} title={C.orgSheet.viewTeam} className="group flex min-w-0 items-center gap-4 p-4 text-left transition-colors hover:bg-white/[0.03] sm:p-6 lg:flex-col lg:justify-center lg:text-center">
            <span className="display text-lg font-bold text-faint">vs</span>
            <OrgMark save={save} orgRef={opponent} size="lg" className="shrink-0 lg:!size-24" />
            <span className="min-w-0">
              <span className="display block break-words text-xl font-bold uppercase leading-tight text-ink sm:text-2xl">{nameOfRef(save, opponent)}</span>
              {oppRow?.rating ? <span title={C.common.ovr} className="display mt-1 block text-2xl font-bold leading-none tabular-nums text-sub sm:text-3xl">{oppRow.rating}</span> : null}
            </span>
          </button>
        ) : null}
      </div>

      {def.teamSize ? <Panel className="p-4 sm:p-5"><CommunityLineup key={def.id} save={save} def={def} C={C} /></Panel> : null}

      {/* rc.5 (R452): a Cup tie shows the whole bracket, this tie in it. */}
      {isCup ? <CupEventBoard save={save} region={(def.club?.region ?? def.region ?? save.identity.region) as Region} onOpenOrg={setSheetRef} /> : null}

      {teams.length > 0 && !isCup && rewardsOn ? (
        <PhoneTabs label={C.event.fieldTitle} value={lobby.view} onChange={lobby.setView} items={[{ value: "field", label: C.event.fieldTitle }, { value: "prizes", label: C.common.prize }]} />
      ) : null}
      {teams.length > 0 && !isCup ? (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3 [&>*:only-child]:col-span-full">
          <Panel className={cx("p-4 max-sm:p-3 sm:p-5 lg:col-span-2", rewardsOn && lobby.only("field"))}>
            <BoardHead title={C.event.fieldTitle} />
            <ol className="grid grid-cols-1 gap-x-3 gap-y-1 min-[360px]:grid-cols-2 sm:gap-x-4">
              {(phone && !allTeams ? teams.filter((f, i) => i < FIELD_FIRST_PHONE || f.ref === "user") : teams).map((f) => {
                const isUser = f.ref === "user";
                const row = (
                  <>
                    <OrgMark save={save} orgRef={f.ref} size="sm" className="shrink-0" />
                    <span className="min-w-0 flex-1 text-[13px] font-semibold leading-tight text-ink max-sm:line-clamp-2 sm:truncate sm:text-[15px]">{f.name}</span>
                    <span className="display shrink-0 text-lg font-bold tabular-nums text-ink" title={C.common.ovr}>{f.rating ?? "-"}</span>
                  </>
                );
                const cls = "flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg px-1.5 text-left sm:gap-3 sm:px-3";
                // The player's own row stays inert: the sheet is for scouting the others.
                return (
                  <li key={f.ref} className="min-w-0">
                    {isUser ? <div className={cx(cls, "bg-picked")}>{row}</div> : <button type="button" title={C.orgSheet.viewTeam} onClick={() => setSheetRef(f.ref)} className={cx(cls, "transition-colors hover:bg-white/[0.04]")}>{row}</button>}
                  </li>
                );
              })}
            </ol>
            {phone && !allTeams && teams.length > FIELD_FIRST_PHONE + 2 ? <Button full className="mt-2" onClick={() => setAllTeams(true)}>{C.clubEra.pyramid.showAll(teams.length)}</Button> : null}
          </Panel>
          <EventRewardsTable save={save} def={def} C={C} className={lobby.only("prizes")} />
        </div>
      ) : null}

      <OrgSheet save={save} orgRef={sheetRef} onClose={() => setSheetRef(null)} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2 — PLAYBACK
// ---------------------------------------------------------------------------

/** The boards under the match, one at a time on a phone. */
const EVENT_BOARDS = ["board", "results", "players"] as const;
type EventBoard = (typeof EVENT_BOARDS)[number];

function EventPlayback({ save, ev }: { save: CareerSave; ev: ActiveEventState }) {
  const rosterOpen = useEventRosterOpen();
  const copy = useCopy();
  const C = useActiveCareerCopy();
  const T = copy.TOURNAMENT_UI;
  const playEventRound = useCareerStore((s) => s.playEventRound);
  const simEvent = useCareerStore((s) => s.simEvent);
  const simRestOfEvent = useCareerStore((s) => s.simRestOfEvent);
  const continueSeries = useCareerStore((s) => s.continueSeries); // rc4 F2
  const reduced = useOsReducedMotion();

  const def = ev.def;
  const t = ev.tournament;
  const rounds = useMemo(() => roundsOf(t), [t]);
  // R40: a Major / Worlds Saturday holds at the Swiss end (nothing to ask the
  // engine for until Sunday); the qualifier and that Swiss decide more than
  // "the next round", so they carry their own verdict strip.
  const paused = isEventPaused(save);
  const twoDay = isTwoDayEvent(def);
  // Championship Sunday: the playoffs' day (Saturday's Swiss is yesterday's story).
  const championshipSunday = twoDay && save.clock.day !== def.day;
  // rc.30 (SEAM-2): a save from before rc.28 can hold a Major already INTO its
  // playoffs on Saturday (no pause back then) — it finishes today as a plain
  // playoffs day: bracket on, no Sunday title, nothing promised for tomorrow.
  const legacyPlayoffs = isLegacySaturdayPlayoffs(save);
  // R40 review: out in Saturday's Swiss, the user WATCHES Championship Sunday.
  const sundaySpectator = isSundaySpectator(save);
  const ownsSwissVerdict = def.tier === "qualifier" || twoDay;
  // The strip lives on the day the Swiss is played (Sunday is the playoffs')
  // — and stays up on Sunday for a spectator ("…go on without you").
  const swissVerdictContext: "qualifier" | "twoDay" | null =
    def.tier === "qualifier"
      ? "qualifier"
      : twoDay && !legacyPlayoffs && (save.clock.day === def.day || sundaySpectator)
        ? "twoDay"
        : null;

  // Reveal state. On mount, everything ALREADY simulated counts as revealed —
  // a fresh enterEvent has zero rounds (auto-starts) — unless this tab's
  // session cursor says otherwise. rc.29 (CAR-02): the cursor follows the
  // rounds fully revealed, so a reload or a trip to HQ mid-round replays that
  // round from its start (it used to count as seen: a reload during the
  // deciding Swiss round landed straight on the pause panel).
  const cursorKey = revealCursorKey(save.careerSeed, def.id);
  const setCursor = useCareerRevealStore((s) => s.setCursor);
  const [revealedRounds, setRevealedRounds] = useState(() =>
    initialRevealedRounds(
      useCareerRevealStore.getState().cursors[cursorKey],
      roundsOf(ev.tournament).length,
    ),
  );
  const [anim, setAnim] = useState<AnimSlice | null>(null);
  const [live, setLive] = useState({ game: 0, goal: 0 });
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState<1 | 2 | 4>(
    () => ANIM_TOURNAMENT_SPEED[useSettings.getState().animSpeed],
  );
  const [inspectKey, setInspectKey] = useState<string | null>(null);
  const [boardTab, setBoardTab] = useUrlState<EventBoard>("view", EVENT_BOARDS, "board");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** User series whose result cue (sfx) already fired — once each. */
  const cuedRef = useRef<Set<string>>(new Set());
  /** How far the live Match Center step has played: the timer keeps it, the clock reads it. */
  const beatSyncRef = useRef(createBeatSync());
  // v2.1 Matchday slice 5: custom mode holds the round at the user's series
  // (the desk). While it is open the clock never asks the engine for a round;
  // a series the user played game by game lands straight on its banner.
  const pendingSeries = pendingUserSeriesOf(save);
  const hasPendingSeries = pendingSeries !== null;
  const liveRoundsRef = useRef<Set<string>>(new Set());

  // The playback clock — ONE effect, paced by what is being revealed.
  useEffect(() => {
    if (reduced || !running || rosterOpen) return;
    const P = CAREER_PLAYBACK;
    const tick = (ms: number, fn: () => void) => {
      timerRef.current = setTimeout(fn, ms / speed);
    };

    if (anim && anim.round < rounds.length) {
      const round = rounds[anim.round];
      const userIdx = round.userSeriesIndex;
      const userSeries = userIdx !== null ? round.series[userIdx] : null;

      if (userSeries && !anim.banner) {
        // Phase 1 — the user's series, beat by beat (GAME-04): each game's
        // timeline (goals on the 5:00 clock; in OT the end-of-regulation
        // beat, then the golden goal) waits out the clock segment the Match
        // Center plays — same plan, same numbers. `live.goal` counts BEATS.
        const game = userSeries.games[live.game];
        if (game) {
          const plan = gamePlayback(buildGameTimeline(userSeries, game, round.key));
          const tail = live.goal >= plan.steps.length;
          // A re-run mid-step (pause, speed change) RESUMES the step: it waits
          // only what is left, and the clock reads the same record, so the
          // two still land together.
          const sync = beatSyncRef.current;
          const wait = startBeat(
            sync,
            beatStepKey(round.key, live.game, live.goal),
            tail ? plan.tail.delayMs + P.userGameGapMs : plan.steps[live.goal].delayMs,
            speed,
            performance.now(),
          );
          timerRef.current = setTimeout(
            () => setLive((l) => (tail ? { game: l.game + 1, goal: 0 } : { ...l, goal: l.goal + 1 })),
            wait,
          );
          return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
            stopBeat(sync, performance.now());
          };
        } else {
          // Every game shown — land the banner (with its one-shot cue).
          tick(0, () => {
            const key = seriesKey(round, userIdx!);
            if (!cuedRef.current.has(key)) {
              cuedRef.current.add(key);
              if (userSeries.winnerTeamId === "user") sfx.matchWin();
              else sfx.matchLose();
            }
            setAnim((a) => (a ? { ...a, banner: true } : a));
          });
        }
      } else {
        // Phase 2 — AI series pop into the ticker/bracket.
        const aiCount = round.series.length - (userIdx !== null ? 1 : 0);
        if (anim.ai < aiCount) {
          const base = round.stage === "swiss" ? P.aiSwissMs : P.aiPlayoffMs;
          const linger = userSeries && anim.ai === 0 ? P.userSeriesLingerMs : 0;
          tick(base + linger, () => setAnim((a) => (a ? { ...a, ai: a.ai + 1 } : a)));
        } else {
          const linger = userSeries && aiCount === 0 ? P.userSeriesLingerMs : 300;
          tick(linger, () => {
            setRevealedRounds((r) => r + 1);
            setAnim(null);
            setLive({ game: 0, goal: 0 });
          });
        }
      }
    } else if (revealedRounds < rounds.length) {
      // A simulated round awaits its reveal — breathe, then animate it.
      tick(P.roundGapMs, () => {
        const next = rounds[revealedRounds];
        const playedLive = next.userSeriesIndex !== null && liveRoundsRef.current.has(next.key);
        if (playedLive) cuedRef.current.add(seriesKey(next, next.userSeriesIndex!));
        setAnim({ round: revealedRounds, ai: 0, banner: next.userSeriesIndex === null || playedLive });
        setLive({ game: 0, goal: 0 });
      });
    } else if (t.stage !== "finished" && !paused && !hasPendingSeries) {
      // Reveal queue drained — ask the engine for the next round(s). Slice 5:
      // after a series the user played at the desk, park once on its result
      // and box score (Resume asks for the next round, which may open the desk).
      // rc9 MATCHDAY (R246): the series room already showed the result and its
      // end panel, so the event runs on (the slice-5 park cost one more click).
      tick(P.advanceMs, () => playEventRound());
    } else {
      // Everything revealed and the tournament is done — or (R40) the
      // Saturday Swiss is complete and the event waits for Championship
      // Sunday: never ask the engine for a round it will not play. Park.
      tick(0, () => setRunning(false));
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [reduced, running, rosterOpen, anim, live, revealedRounds, rounds, t, speed, playEventRound, paused, hasPendingSeries]);

  // Reduced motion / derived reveal state (never blank, never a timer).
  const effRevealed = reduced ? rounds.length : revealedRounds;
  const effAnim = reduced ? null : anim;

  // rc.29 (CAR-02): the session cursor = the rounds on screen (reduced motion
  // shows every simulated round at once, so its cursor never lags).
  useEffect(() => {
    setCursor(cursorKey, effRevealed);
  }, [cursorKey, effRevealed, setCursor]);

  // rc.29 (CAR-03): under reduced motion the click that plays the day's last
  // round shows THAT round first (the deciding series in the Match Center);
  // the digest / pause panel wait for an explicit "See results". Review R2:
  // the stop belongs to that click — a playback that mounts on results
  // already seen opens on them — and it is kept per day (Saturday's "See the
  // Swiss result" never answers for Sunday's final).
  const [resultsSeenDay, setResultsSeenDay] = useState<number | null>(() =>
    resultsSeenOnMount({
      atResults: t.stage === "finished" || paused,
      cursor: useCareerRevealStore.getState().cursors[cursorKey],
      simulated: rounds.length,
    })
      ? save.clock.day
      : null,
  );
  const resultsGated = reduced && resultsSeenDay !== save.clock.day;

  const digestReady =
    t.stage === "finished" && effRevealed >= rounds.length && !effAnim && !resultsGated;
  // R40: every Saturday round revealed and the event paused → the pause panel.
  const swissCompleteReady = paused && effRevealed >= rounds.length && !effAnim && !resultsGated;
  // rc.30 (review): a live event holds the quieter pop-ups (the login
  // calendar, the unlock pop-up) like a Draft tournament does — they used to
  // open over a playing round, which kept running underneath.
  useOverlayHold("live", !digestReady && !swissCompleteReady);

  // R40 review: the engine pauses as soon as it has SIMULATED the deciding
  // Swiss series — while this screen is still revealing Saturday, the top
  // bar keeps the event's own Continue (its "Championship Sunday" label would
  // spoil the verdict); the hold clears with the pause panel.
  const setRevealHold = useCareerRevealStore((s) => s.setHeldEventId);
  const holdsReveal = twoDay && !championshipSunday && !legacyPlayoffs && !swissCompleteReady;
  useEffect(() => {
    if (!holdsReveal) return;
    setRevealHold(def.id);
    return () => setRevealHold(null);
  }, [holdsReveal, def.id, setRevealHold]);

  // --- derived, spoiler-safe views ----------------------------------------
  const revealedKeys = revealedKeysFor(rounds, Math.min(effRevealed, rounds.length), effAnim);
  const throughRound = revealedSwissRounds(t, revealedKeys);
  // Standings move ONLY at round gaps: records over fully revealed rounds.
  // Cheap enough (≤ 40 series) to derive per render — the compiler memoizes.
  const standingsRecords = swissRecordsFrom(t, revealedKeysFor(rounds, throughRound, null));
  const userRecord = swissRecordsFrom(t, revealedKeys).get("user") ?? {
    wins: 0,
    losses: 0,
    gameDiff: 0,
  };
  const allSimRevealed = effRevealed >= rounds.length && !effAnim;
  // rc4 F2 (R376): the user's managed series is due and everything played is on screen: its plan
  // opens now, without the clock's beat (or, under reduced motion, a Continue press) before it.
  const seriesDue = userSeriesDueOf(save);
  useEffect(() => {
    if (seriesDue && allSimRevealed) playEventRound();
  }, [seriesDue, allSimRevealed, playEventRound]);

  // "swiss" and the R40 "swissOnly" qualifier; v2.2: not the 16-team double elimination (no stage).
  const hasSwiss = def.format !== "single" && t.layout?.stage !== "none";
  const stageRule = stageRuleOf(t.swiss);
  // v2.2 event formats: Saturday's stage by name ("Group stage").
  const stageTitle = t.layout ? C.event.formats.stage[t.layout.stage] : C.event.swissStage;
  const swissFullyRevealed = throughRound >= t.swiss.rounds.length;
  // R40: a Major / Worlds Saturday never shows the bracket — its playoffs are
  // Sunday's (rc.29: the reduced-motion results stop shows Saturday's end here).
  // v2.2 event formats: a 16-team double elimination's Saturday IS bracket rounds.
  const saturdayOfTwoDay = twoDay && !championshipSunday && !legacyPlayoffs && t.layout?.stage !== "none";
  const showBracket =
    Boolean(t.playoffs) && !saturdayOfTwoDay && (!hasSwiss || (t.swiss.finished && swissFullyRevealed));

  const labelOf = (round: RoundRef): string =>
    round.stage === "swiss"
      ? C.event.roundLabel(round.roundNo)
      : (T.roundNames[round.name ?? ""] ?? C.event.playoffs);

  // Ticker — every revealed AI series, newest first.
  const tickerItems: TickerItem[] = [];
  rounds.forEach((round, ri) => {
    const aiIdx = round.series
      .map((_, si) => si)
      .filter((si) => si !== round.userSeriesIndex);
    const take =
      ri < effRevealed ? aiIdx.length : effAnim && effAnim.round === ri ? effAnim.ai : 0;
    for (const si of aiIdx.slice(0, take)) {
      tickerItems.push({ key: seriesKey(round, si), label: labelOf(round), series: round.series[si] });
    }
  });
  tickerItems.reverse();

  // --- Match Center selection: inspected > live user > last revealed user --
  const findByKey = (key: string): { round: RoundRef; si: number } | null => {
    for (const round of rounds) {
      for (let si = 0; si < round.series.length; si++) {
        if (seriesKey(round, si) === key) return { round, si };
      }
    }
    return null;
  };

  const animRound = effAnim && effAnim.round < rounds.length ? rounds[effAnim.round] : null;
  const liveUser =
    animRound && animRound.userSeriesIndex !== null
      ? { round: animRound, si: animRound.userSeriesIndex }
      : null;
  let lastUser: { round: RoundRef; si: number } | null = null;
  // R40: on Championship Sunday, Saturday's Swiss series is yesterday's
  // story — the fallback looks at the playoffs only (the opener shows as
  // "Next up" until the first playoff series lands).
  for (let ri = 0; ri < Math.min(effRevealed, rounds.length); ri++) {
    const round = rounds[ri];
    if (championshipSunday && round.stage === "swiss") continue;
    if (round.userSeriesIndex !== null) lastUser = { round, si: round.userSeriesIndex };
  }
  const inspected = inspectKey ? findByKey(inspectKey) : null;
  // R40 review: a Championship Sunday spectator's center features the latest
  // playoff series already shown (never an empty "Next up" for a series that
  // will not come).
  const featuredKey = sundaySpectator
    ? tickerItems.find((item) => findByKey(item.key)?.round.stage === "playoffs")?.key
    : undefined;
  const featured = featuredKey ? findByKey(featuredKey) : null;
  const center = inspected ?? liveUser ?? lastUser ?? featured;
  const centerIsLiveUser = !inspected && center === liveUser;
  const centerMidReveal = centerIsLiveUser && effAnim !== null && !effAnim.banner;

  /** Swiss verdicts need the record AFTER the series; playoffs just the round. */
  const statusFor = (round: RoundRef, si: number): UserSeriesStatus => {
    const series = round.series[si];
    let wins = 0;
    let losses = 0;
    if (round.stage === "swiss") {
      const keys = new Set<string>();
      for (const r of rounds) {
        if (r.stage !== "swiss") continue;
        if (r.stageIndex < round.stageIndex) {
          r.series.forEach((_, i) => keys.add(seriesKey(r, i)));
        } else if (r.stageIndex === round.stageIndex && r.userSeriesIndex !== null) {
          keys.add(seriesKey(r, r.userSeriesIndex));
        }
      }
      const rec = swissRecordsFrom(t, keys).get("user");
      wins = rec?.wins ?? 0;
      losses = rec?.losses ?? 0;
    }
    return userSeriesStatus(round, series, {
      swissWinsAfter: wins,
      swissLossesAfter: losses,
      // v2.2 event formats: the stage's own rule (a group of four is decided by its table).
      winsToAdvance: stageRule === "table" ? Infinity : stageRule.wins,
      lossesToEliminate: stageRule === "table" ? Infinity : stageRule.losses,
      playoffFormat: t.playoffs?.format ?? null,
      // rc4 F1 (R363): a league round is a table result; a Cup tie (its final) knocks out or crowns.
      clubDay:
        ev.def.club?.kind === "league" || ev.def.club?.kind === "chal"
          ? "league"
          : ev.def.club?.kind === "cup"
            ? ev.def.club.round !== undefined && ev.def.club.round >= clubCupRoundsOf((ev.def.club.region ?? ev.def.region ?? "EU") as Region)
              ? "cupFinal"
              : "cup"
            : null,
    });
  };

  const seriesStatus =
    center && !centerMidReveal && (center.round.series[center.si].teamAId === "user" || center.round.series[center.si].teamBId === "user")
      ? statusFor(center.round, center.si)
      : null;
  // R40: in the qualifier and a Major / Worlds Saturday the Swiss verdict is
  // the strip's (Qualified for Sunday / Through to Championship Sunday /
  // Eliminated in the Swiss) — the match center keeps the series story only.
  const centerStatus =
    ownsSwissVerdict && center?.round.stage === "swiss" ? null : seriesStatus;
  // Spoiler-safe: the REVEALED record (the decisive banner has landed).
  const swissVerdict =
    swissVerdictContext && hasSwiss
      ? swissVerdictOf(userRecord, t.layout ? { t, fullyRevealed: swissFullyRevealed } : undefined)
      : null;
  const regionalName =
    def.tier === "qualifier" ? (regionalForQualifier(def)?.name ?? C.common.tier.regional) : "";
  // rc4 F1 (R366): a Kick-Off / League Open's Swiss feeds its own finals a week later, never "Sunday".
  const openFinals = openFinalsOf(C, def);

  // Live key for the bracket's outline.
  const liveBracketKey =
    liveUser && liveUser.round.stage === "playoffs" && effAnim && !effAnim.banner
      ? seriesKey(liveUser.round, liveUser.si)
      : null;

  // Next known opponent (swiss) — only once nothing on screen can be spoiled.
  const nextPair =
    hasSwiss && t.stage === "swiss" && allSimRevealed
      ? (upcomingSwissPairings(t.swiss)?.find(([a, b]) => a === "user" || b === "user") ?? null)
      : null;
  const nextUpRef = nextPair ? (nextPair[0] === "user" ? nextPair[1] : nextPair[0]) : null;

  // R40: Championship Sunday — until its first playoff series shows, the
  // user's opener (fixed by the seeds, so it never spoils what the engine
  // played); then the next playoff opponent (the bracket names it too).
  const awaitingFirstPlayoff =
    championshipSunday &&
    !rounds.some((r, ri) => r.stage === "playoffs" && (ri < effRevealed || effAnim?.round === ri));
  const sundayPair =
    championshipSunday && allSimRevealed && t.stage === "playoffs" && t.playoffs && !t.userEliminated
      ? nextPlayoffPairings(t.playoffs).find(([a, b]) => a === "user" || b === "user")
      : undefined;
  const nextOpponentRef = awaitingFirstPlayoff
    ? openingOpponentOf(t.playoffs)
    : sundayPair
      ? sundayPair[0] === "user"
        ? sundayPair[1]
        : sundayPair[0]
      : nextUpRef;

  // --- controls -------------------------------------------------------------
  const canSkipSeries = Boolean(
    effAnim && animRound && animRound.userSeriesIndex !== null && !effAnim.banner,
  );
  const skipSeries = () => {
    if (!anim) return;
    const round = rounds[anim.round];
    const ui = round?.userSeriesIndex;
    if (ui === null || ui === undefined) return;
    cuedRef.current.add(seriesKey(round, ui));
    setLive({ game: round.series[ui].games.length, goal: 0 });
    setAnim((a) => (a ? { ...a, banner: true } : a));
  };
  const simToEnd = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    simEvent();
    const fresh = selectActiveSave(useCareerStore.getState())?.activeEvent?.tournament;
    setRevealedRounds(fresh ? roundsOf(fresh).length : rounds.length);
    setAnim(null);
    setLive({ game: 0, goal: 0 });
    setRunning(false);
    // Asked for the end: no "See results" stop under reduced motion.
    setResultsSeenDay(save.clock.day);
  };

  // v2.3.13 (R452): from the series room, which hides the controls above, the coach plays the rest of the day.
  const simRest = () => {
    simRestOfEvent();
    setResultsSeenDay(save.clock.day);
    // The room sits mid-page: the day's result opens from its head.
    window.scrollTo({ top: 0 });
  };

  // R40: on a Major / Worlds Saturday the sim stops at the end of the Swiss
  // — keyed on the day (a stage-keyed label flipped mid-series, a spoiler).
  const simLabel =
    simStopsAtSwissEnd(def, save.clock.day) && !legacyPlayoffs
      ? t.layout
        ? C.event.formats.simStage[t.layout.stage]
        : C.event.simSwiss
      : C.event.simToEnd;
  // The stage ON SCREEN — the round being revealed, not the engine's stage
  // (it runs ahead: a qualifier is "finished" while its Swiss still plays
  // out, a regional's playoffs are seeded before its last Swiss round shows).
  let revealStage: "swiss" | "playoffs";
  if (t.swissOnly) revealStage = "swiss";
  else if (championshipSunday) revealStage = "playoffs";
  // rc.29 (CAR-03): Saturday paused at the Swiss end (the reduced-motion
  // results stop) is still the Swiss stage — the engine's seeded bracket is Sunday's.
  else if (saturdayOfTwoDay && paused) revealStage = "swiss";
  else if (animRound) revealStage = animRound.stage;
  else if (effRevealed >= rounds.length) revealStage = t.stage === "swiss" ? "swiss" : "playoffs";
  // rc9 MATCHDAY: a knockout event (no Swiss) reads "Playoffs" before its first round is revealed too.
  else revealStage = rounds[effRevealed - 1]?.stage ?? (hasSwiss ? "swiss" : "playoffs");

  if (digestReady) return <EventDigest save={save} ev={ev} />;
  if (swissCompleteReady) return <SwissCompletePanel save={save} ev={ev} />;

  // Club era: a league / Challenger League round is a matchday, not playoffs.
  const clubRound = Boolean(def.club?.round);
  const playoffsTitle = clubRound ? (T.roundNames.matchday ?? C.event.playoffs) : C.event.playoffs;
  // Slice 5: the desk takes the Match Center's place once every simulated round is on screen.
  const deskReady = pendingSeries !== null && allSimRevealed;
  // The round of the series on the desk; its best-of is the room's own.
  const deskLabel = pendingSeries
    ? (() => {
        const [stage, n] = pendingSeries.roundKey.split(":");
        return stage === "sw"
          ? C.event.roundLabel(Number(n) + 1)
          : (T.roundNames[(t.playoffs ? roundOrderFor(t.playoffs.format)[Number(n)] : undefined) ?? ""] ?? playoffsTitle);
      })()
    : "";
  const markLive = () => {
    if (pendingSeries) liveRoundsRef.current.add(pendingSeries.roundKey);
  };
  const continueFromDesk = () => {
    // rc4 F2 (R375): ONE write plays the round on to the user's next managed series (its plan),
    // the day's stop or the event's end, and all of it counts as shown: the room just showed the
    // user's series, so the screen never goes back to it (or to the one before it, the Match
    // Center's fallback) on the way to the next step.
    if (timerRef.current) clearTimeout(timerRef.current);
    markLive();
    continueSeries();
    const next = selectActiveSave(useCareerStore.getState());
    const fresh = next?.activeEvent?.tournament;
    setRevealedRounds(fresh ? roundsOf(fresh).length : rounds.length);
    setAnim(null);
    setLive({ game: 0, goal: 0 });
    setRunning(true);
    // Reduced motion: the day's results open on this click too (no "See results" stop after it).
    setResultsSeenDay(save.clock.day);
    // The day's result (or the Saturday verdict) opens at its top; a next series' room anchors itself.
    if (!next || !pendingUserSeriesOf(next)) window.scrollTo({ top: 0 });
  };

  // The series opens at the top of the page, wherever its line was.
  const inspect = (key: string) => {
    setInspectKey(key);
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  // The latest round's other results; in the playoffs the bracket carries them.
  const roundItems = tickerItems.filter((item) => item.label === tickerItems[0].label);
  // A league round or a Cup tie is one round of series: a list says it, not a bracket.
  const drawBracket = showBracket && !clubRound;
  const hasResults = !drawBracket && roundItems.length > 0;
  // After one series its own numbers say the same.
  const hasPlayers = hasEventStats(rounds, revealedKeys, 2);
  const verdict = swissVerdictContext ? (
    <SwissVerdict
      verdict={swissVerdict}
      context={swissVerdictContext}
      regionalName={regionalName}
      stageKind={t.layout?.stage}
      seed={swissFullyRevealed ? userSeedOf(t) : null}
      openFinals={openFinals}
    />
  ) : null;
  const bracket = drawBracket ? (
    <CareerBracket
      save={save}
      t={t}
      revealed={revealedKeys}
      liveKey={liveBracketKey}
      showUpcoming={allSimRevealed}
      layout="wide"
      onInspect={inspect}
    />
  ) : null;
  // The room opens on the plan: no table before a round has moved it.
  const table = hasSwiss && !drawBracket && !(deskReady && throughRound === 0) ? (
    <CareerSwissStandings
      save={save}
      t={t}
      stage={t.swiss.kind ? t.swiss : undefined}
      records={standingsRecords}
      throughRound={throughRound}
      nextUpRef={nextOpponentRef}
    />
  ) : null;
  const tabs: { value: EventBoard; label: string }[] = [
    ...(drawBracket || table ? [{ value: "board" as const, label: drawBracket ? C.event.bracket : C.event.standings }] : []),
    ...(hasResults ? [{ value: "results" as const, label: roundItems[0].label }] : []),
    ...(hasPlayers ? [{ value: "players" as const, label: C.eventStats.title }] : []),
  ];
  const shownTab = tabs.some((x) => x.value === boardTab) ? boardTab : tabs[0]?.value;
  const on = (tab: EventBoard) => (shownTab === tab ? "" : "max-sm:hidden");
  const results = hasResults ? (
    <CareerAiTicker save={save} t={t} title={roundItems[0].label} items={roundItems} onInspect={inspect} />
  ) : null;
  const players = hasPlayers ? <EventStatsCard t={t} rounds={rounds} revealed={revealedKeys} /> : null;

  const title = revealStage === "swiss" ? stageTitle : championshipSunday ? C.event.championshipSunday : playoffsTitle;

  const tabBar = tabs.length > 1 && shownTab ? <Tabs items={tabs} value={shownTab} onChange={setBoardTab} label={title} full className="sm:hidden" /> : null;
  // The bracket takes the whole width under the series, and the room its own; else the table stands beside the series.
  const stacked = drawBracket || deskReady;
  const rail = table ? <div className={cx("min-w-0", on("board"))}>{table}</div> : null;
  const under = (
    <>
      {stacked ? null : verdict}
      {stacked ? null : tabBar}
      {results ? <div className={on("results")}>{results}</div> : null}
      {players ? <div className={on("players")}>{players}</div> : null}
    </>
  );

  // Every control works; the desk carries its own while it is open.
  const controls = deskReady ? null : reduced ? (
    t.stage === "finished" || paused ? (
      // rc.29 (CAR-03): the day is played and on screen: the results open on this click.
      <Button variant="primary" onClick={() => setResultsSeenDay(save.clock.day)}>
        {paused ? C.event.seeSwissResult : C.event.seeResults}
      </Button>
    ) : (
      <>
        <Button heavy variant="ghost" onClick={simToEnd}>{simLabel}</Button>
        <Button heavy variant="primary" onClick={playEventRound}>{C.hub.continue}</Button>
      </>
    )
  ) : (
    <>
      <Button variant="secondary" className="min-w-28" onClick={() => setRunning((x) => !x)}>
        {running ? <PauseGlyph /> : <PlayGlyph />} {running ? T.pause : revealedRounds === 0 && !anim ? T.start : T.resume}
      </Button>
      <Segments label={C.event.speed} options={CAREER_PLAYBACK.speeds} value={speed} onChange={setSpeed} text={T.speed} />
      {/* A phone keeps the two skips together on their own row. */}
      <span className="flex items-center gap-2 max-sm:w-full">
        <Button variant="ghost" className="max-sm:px-2" disabled={!canSkipSeries} onClick={skipSeries}>{C.event.skipSeries}</Button>
        <Button heavy variant="ghost" className="max-sm:px-2" onClick={simToEnd}>{simLabel}</Button>
      </span>
    </>
  );

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      {/* The room has its own matchup and its own controls: no title over it. */}
      {deskReady ? <h1 className="sr-only">{title}</h1> : <PageTitle title={title} right={<div className="flex flex-wrap items-center gap-2">{controls}</div>} className="!mb-3 sm:!mb-4" />}

      <div className="space-y-4">
        {deskReady ? (
          <SeriesRoom save={save} label={deskLabel} onStart={markLive} onContinue={continueFromDesk} simRest={{ label: simLabel, run: simRest }} />
        ) : center ? (
          <CareerMatchCenter
            save={save}
            t={t}
            round={center.round}
            series={center.round.series[center.si]}
            progress={centerMidReveal ? { game: live.game, beat: live.goal } : null}
            clockSpeed={speed}
            clockPaused={!running || rosterOpen}
            clockSync={beatSyncRef}
            status={centerStatus}
            onClose={inspected ? () => setInspectKey(null) : undefined}
            aside={rail}
            below={stacked ? null : under}
          />
        ) : (
          <div>
            {sundaySpectator && !nextOpponentRef ? (
              <Panel className="p-4 sm:p-5"><p className="text-[15px] text-sub">{C.event.sundaySpectating}</p></Panel>
            ) : (
              <ScoreBug
                save={save}
                left={{ id: "user", name: save.identity.orgName, note: Math.round(t.teams.user?.rating.total ?? 0) }}
                right={nextOpponentRef ? { id: nextOpponentRef, name: t.teams[nextOpponentRef]?.name ?? "", note: Math.round(t.teams[nextOpponentRef]?.rating.total ?? 0) } : null}
              >
                {nextOpponentRef ? (
                  <span className="display text-3xl font-bold text-faint">vs</span>
                ) : (
                  <>
                    <span className="text-sm font-semibold text-sub">{C.event.nextUp}</span>
                    <span className="display mt-1 text-2xl font-bold text-ink sm:text-3xl">{T.tbd}</span>
                  </>
                )}
              </ScoreBug>
            )}
            {stacked ? null : <MatchColumns aside={rail} below={under}><Panel className="min-h-60 max-sm:hidden" aria-hidden /></MatchColumns>}
          </div>
        )}

        {stacked ? (
          <>
            {verdict}
            {tabBar}
            {bracket ? <div className={on("board")}>{bracket}</div> : null}
            <div className={cx("grid grid-cols-1 items-start gap-4 empty:hidden", table && (results || players) && "lg:grid-cols-2")}>
              {rail}
              {results || players ? <div className="min-w-0 space-y-4">{under}</div> : null}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3 — DIGEST (the ceremony)
// ---------------------------------------------------------------------------

function EventDigest({ save, ev }: { save: CareerSave; ev: ActiveEventState }) {
  const C = useActiveCareerCopy();
  const T = useCopy().TOURNAMENT_UI;
  const router = useRouter();
  const completeEvent = useCareerStore((s) => s.completeEvent);
  const advanceDay = useCareerStore((s) => s.advanceDay);
  const reduced = useOsReducedMotion();
  const [allRows, setAllRows] = useState(false);
  const digest = usePhoneView(DIGEST_VIEWS, "board");

  const def = ev.def;
  const t = ev.tournament;
  const placement = placementOf(t, "user");
  // R40: the qualifier is Swiss only — Qualified / Eliminated, never a champion.
  const outcome = qualifierOutcomeOf(def.tier, placement);
  const isQualifier = outcome !== null;
  const qualified = outcome === "qualified";
  const isChamp = placement === "champion";
  // Club era: settlement's own tables (clubEventPrize; Club Points for London / the Finale; a matchday pays nothing now).
  const clubRef = def.club ?? null;
  const clubPtsKind = clubRef?.kind === "london" || clubRef?.kind === "finale" ? clubRef.kind : null;
  const prizeAt = (pl: Placement) =>
    prizeOf(save, clubRef ? clubEventPrize(clubRef, pl, def.seasonIndex, save.difficulty) : prizeFor(def.tier, pl, prizeShapeOf(def), save.difficulty, def.seasonIndex));
  const pointsAt = (pl: Placement) => (clubRef ? (clubPtsKind ? clubEventPoints(clubPtsKind, pl) : 0) : pointsFor(def.tier, pl, prizeShapeOf(def)));
  const prize = prizeAt(placement);
  // The players' share finishEvent books out of a podium prize (rc.33 ECO-10: each played contract's own share).
  const playerShare = eventPlayerShareFor(save, ev, placement, prize);
  const points = pointsAt(placement);
  // A league / Challenger League matchday: one series, a win or a loss, the table after it.
  const matchdaySeries = clubRef?.round
    ? (t.playoffs?.rounds[0]?.series.find((s) => s.teamAId === "user" || s.teamBId === "user") ?? null)
    : null;
  const matchdayWon = matchdaySeries?.winnerTeamId === "user";
  const matchdayOpp = matchdaySeries ? (matchdaySeries.teamAId === "user" ? matchdaySeries.teamBId : matchdaySeries.teamAId) : null;
  const matchdayScore = matchdaySeries
    ? matchdaySeries.teamAId === "user"
      ? matchdaySeries.score
      : ([matchdaySeries.score[1], matchdaySeries.score[0]] as [number, number])
    : null;
  const clubNow = clubSeasonOf(save);
  const matchdayView =
    matchdaySeries && clubNow && clubRef?.region && (clubRef.kind === "league" || clubRef.kind === "chal")
      ? clubTableViewOf(clubNow, clubRef.kind, clubRef.region)
      : null;
  const matchdayRecord = matchdayView?.user
    ? { wins: matchdayView.user.wins + (matchdayWon ? 1 : 0), losses: matchdayView.user.losses + (matchdayWon ? 0 : 1) }
    : null;
  // rc.3 club era (front C, SPEC-PYRAMID §4.6): the money the series paid at once, the
  // table's movement, the Cup's next round; a Cup upset and a Series stop won get their moment.
  const clubRes = useMemo(() => clubResultOf(save, ev), [save, ev]);
  const stopWon = seriesStopWonOf(ev);
  const PR = C.clubEra.pyramid.result;
  // Display mirror of finishEvent's applyEventRep (pure, unit-tested).
  const repInput = {
    tier: def.tier,
    placement,
    reputation: save.reputation,
    flags: save.flags,
    seasonIndex: save.clock.seasonIndex,
    day: save.clock.day,
    clubEraFrom: save.clubEraFrom,
    tournament: t,
  };
  const rep = eventRepPreview(repInput);
  // rc.33 (RTW-02): the newcomer's path says why an exit paid reputation.
  const repKind = rep > 0 ? eventRepPreviewKind(repInput) : null;
  const underdogRep = repKind === "t3Semi" || repKind === "qualifierDeepRun";
  const regionalName = isQualifier ? (regionalForQualifier(def)?.name ?? C.common.tier.regional) : "";
  // rc4 F1 (R366): an Open's Swiss group leads to the Open's finals (their name and date), not to a Sunday regional.
  const openFinals = isQualifier ? openFinalsOf(C, def) : null;
  // "On to Sunday" only when the regional really is tomorrow (a pre-R40
  // midweek qualifier still running at the update has days to go).
  // rc.36 (SUN-01, R88): with the Saturday-evening stop the digest goes back
  // to HQ, where Sunday is started (the briefing); this is rc.35's shortcut.
  const sundayNext = !CAREER_SUNDAY.saturdayStop && qualified && regionalTomorrowOf(def, save.clock.day) !== null;
  const userRecord = t.swiss.records.find((r) => r.teamId === "user") ?? { wins: 0, losses: 0 };
  const labels = { placement: C.common.placement, qualifierOutcome: C.common.qualifierOutcome };

  // Final standings (every team, user pinned visible): champion first — or,
  // for a Swiss-only qualifier, the final Swiss table (the qualified eight first).
  const finalRows = isQualifier
    ? swissTableOrder(t).map((id) => ({ id, placement: placementOf(t, id) }))
    : Object.keys(t.teams)
        .map((id) => ({ id, placement: placementOf(t, id) }))
        .sort(
          (a, b) =>
            placementRankOf(a.placement) - placementRankOf(b.placement) ||
            Number(b.id === "user") - Number(a.id === "user") ||
            (t.teams[a.id]?.name ?? "").localeCompare(t.teams[b.id]?.name ?? ""),
        );
  const recordOf = (id: string) => t.swiss.records.find((r) => r.teamId === id);
  const showPoints = clubRef ? clubPtsKind !== null : maxPointsOf(def.tier) !== null;

  const confirm = () => {
    const wasWorlds = def.tier === "worlds";
    beginCareerNavigation(wasWorlds ? "/career/season" : "/career");
    completeEvent();
    const next = selectActiveSave(useCareerStore.getState());
    const destination = wasWorlds || next?.phase !== "running" ? "/career/season" : "/career";
    beginCareerNavigation(destination);
    router.push(destination);
  };
  // R40: qualified on Saturday → straight to Sunday's regional lobby (one day).
  const onToSunday = () => {
    completeEvent();
    const after = selectActiveSave(useCareerStore.getState());
    if (
      after?.phase === "running" &&
      after.pendingEventDef?.tier === "regional" &&
      after.pendingEventDef.day === after.clock.day + 1
    ) {
      advanceDay();
    }
    const now = selectActiveSave(useCareerStore.getState());
    if (!now || eventDayPhaseOf(now) !== "lobby") router.push("/career");
  };

  // rc4 F1 (R363): a Cup tie's card says what the tie did (through to the next round, out, champions);
  // a league round says its result (a loss there is never an elimination).
  const cupHero =
    clubRef?.kind === "cup" && matchdaySeries && clubRes?.cup
      ? clubRes.cup.champion
        ? PR.cupWon
        : matchdayWon
          ? clubRes.cup.nextLeft
            ? PR.through(C.clubEra.pyramid.cupRound(clubRes.cup.nextLeft))
            : C.clubEra.digest.won
          : PR.cupOut
      : null;
  const heroTitle = cupHero ?? (matchdaySeries
    ? matchdayWon
      ? C.clubEra.digest.won
      : C.clubEra.digest.lost
    : isQualifier
      ? qualified
        ? C.event.qualified
        : C.event.eliminatedTitle
      : clubRef
        ? clubPlacementLabel(C, clubRef.kind, placement)
        : placementLabelOf(C.common, def.tier, placement, stageExitLabelOf(C, def)));

  const rounds = roundsOf(t);
  const shown = revealedKeysFor(rounds, rounds.length, null);
  const roundResults: TickerItem[] = rounds.flatMap((round) =>
    round.series.flatMap((series, si) => (si === round.userSeriesIndex ? [] : [{ key: seriesKey(round, si), label: T.roundNames[round.name ?? ""] ?? "", series }])),
  );

  // One line under the title: the event, or what the result opens or closes.
  const eventName = eventNameOf(C, def);
  const line = isQualifier
    ? openFinals
      ? qualified
        ? C.rc4Flows.openThrough(openFinals.name, openFinals.date)
        : C.rc4Flows.openWithout(openFinals.name, openFinals.date)
      : qualified
        ? C.event.qualifiedFor(regionalName)
        : C.event.regionalWithoutYou(regionalName)
    : clubRes?.cup?.upset && matchdayOpp
      ? PR.upsetLine(t.teams[matchdayOpp]?.name ?? nameOfRef(save, matchdayOpp))
      : null;
  const milestone =
    isChamp && (def.tier === "major" || def.tier === "worlds")
      ? { kind: def.tier, title: def.tier === "worlds" ? C.launch.worldsChampion : C.launch.majorChampion }
      : clubRes?.cup?.champion
        ? { kind: "major" as const, title: PR.cupWon }
        : stopWon
          ? { kind: "major" as const, title: PR.stopWon }
          : null;

  // What it paid: only what it did pay.
  const plus = (value: number) => <>+<CountUp value={value} reduced={reduced} /></>;
  const money = (value: number) => <CountUp value={value} reduced={reduced} format={(n) => formatMoney(n, { compact: true })} />;
  const moved = clubRes?.table ? clubRes.table.before - clubRes.table.after : 0;
  const paid = matchdaySeries ? (clubRes?.money ?? 0) : prize;
  const figures = [
    paid > 0
      ? {
          key: "prize",
          label: !matchdaySeries ? C.event.digestPrize : clubRes?.moneyKind === "cupPrize" ? PR.cupPrize : PR.fee,
          value: playerShare > 0 && !matchdaySeries ? (
            <span className="flex items-center gap-2">{money(paid)}<Hint label={C.event.digestPrize}>{C.event.digestPlayerShare(formatMoney(playerShare, { compact: true }))}</Hint></span>
          ) : money(paid),
        }
      : null,
    !matchdaySeries && points > 0 ? { key: "points", label: clubRef ? C.clubEra.race.tabs.points : C.event.digestPoints, value: plus(points) } : null,
    isQualifier ? { key: "record", label: C.event.swissRecord, value: T.record(userRecord.wins, userRecord.losses) } : null,
    clubRes?.table
      ? {
          key: "table",
          label: PR.table,
          value: (
            <span className="flex items-center gap-2">
              {PR.place(clubRes.table.after)}
              {moved !== 0 ? (moved > 0 ? <TrendUpIcon className="size-6" /> : <TrendDownIcon className="size-6" />) : null}
              {moved !== 0 ? <span className="sr-only">{PR.moved(moved)}</span> : null}
            </span>
          ),
        }
      : null,
    matchdayRecord ? { key: "record", label: C.clubEra.race.record, value: `${matchdayRecord.wins}-${matchdayRecord.losses}` } : null,
    rep > 0
      ? {
          key: "rep",
          label: C.event.digestRep,
          value: underdogRep ? <span className="flex items-center gap-2">{plus(rep)}<Hint label={C.event.digestRep}>{C.event.digestRepUnderdog}</Hint></span> : plus(rep),
        }
      : null,
  ].filter((f) => f !== null);

  // A long table opens on its first eight and the player's row.
  const listed = allRows || finalRows.length <= 10 ? finalRows : finalRows.filter((row, i) => i < 8 || row.id === "user");
  const showRowPrize = finalRows.some((row) => prizeAt(row.placement) > 0);
  const opponent = matchdaySeries && matchdayOpp && matchdayScore ? { id: matchdayOpp, name: t.teams[matchdayOpp]?.name ?? nameOfRef(save, matchdayOpp) } : null;
  const score = matchdayScore ? (
    <span className="display shrink-0 text-[2.5rem] font-bold leading-[0.9] tabular-nums sm:text-[4.5rem]">{matchdayScore[0]}-{matchdayScore[1]}</span>
  ) : undefined;
  const actions = (
    <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-7">
      {isQualifier && sundayNext ? <HeavyClubButton className="max-sm:w-full" onClick={onToSunday}>{C.event.onToSunday}</HeavyClubButton> : null}
      <HeavyClubButton quiet={!!(isQualifier && sundayNext)} className="max-sm:w-full" onClick={confirm}>
        {def.tier === "worlds" ? C.event.continueToReview : C.event.continueToHq}
      </HeavyClubButton>
      {/* v2.2 share kit: a title is the moment to post the club (the card counts it already). */}
      {isChamp && !matchdaySeries ? <CareerShareButton save={save} size="lg" className="!border-0 !bg-current/15 !text-inherit max-sm:w-full" label={C.share.buttonTitle} pendingTitle={def.tier} /> : null}
    </div>
  );
  const facts = (
    <>
      <p className="mt-2 text-base font-semibold sm:text-xl">{line ?? eventName}</p>
      {figures.length > 0 ? <HeroFigures items={figures} /> : null}
      {actions}
    </>
  );

  const hasBracket = !isQualifier && Boolean(t.playoffs) && !clubRef?.round;
  const digestTabs = [
    ...(hasBracket ? [{ value: "bracket" as const, label: C.event.bracket }] : []),
    ...(hasEventStats(rounds, shown) ? [{ value: "players" as const, label: C.nav.stats }] : []),
    { value: "table" as const, label: clubRef?.round ? C.event.otherResults : C.event.standings },
  ];
  const digestView = digestTabs.some((x) => x.value === digest.view) ? digest.view : digestTabs[0].value;
  const onDigest = (v: (typeof DIGEST_VIEWS)[number]) => (digestView === v ? undefined : "max-sm:hidden");

  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 max-sm:space-y-3 max-sm:py-3 sm:px-4 sm:py-6">
      {milestone ? (
        <ClubField identity={save.identity} className="px-4 py-6 sm:p-8">
          <MilestoneMoment {...milestone} />
          {facts}
        </ClubField>
      ) : opponent ? (
        <div className="grid overflow-clip rounded-2xl bg-surface-strong lg:grid-cols-[minmax(0,1fr)_22rem]">
          <EventHero save={save} title={heroTitle} right={score} className="!rounded-none">{facts}</EventHero>
          <div className="flex min-w-0 items-center gap-4 p-4 sm:p-6 lg:flex-col lg:justify-center lg:text-center">
            <OrgMark save={save} orgRef={opponent.id} size="lg" className="shrink-0 lg:!size-24" />
            <EventTeamButton teamId={opponent.id} name={opponent.name} className="min-w-0">
              <span className="display break-words text-xl font-bold uppercase leading-tight text-ink sm:text-2xl lg:text-center">{opponent.name}</span>
            </EventTeamButton>
          </div>
        </div>
      ) : (
        <EventHero save={save} title={heroTitle}>{facts}</EventHero>
      )}

      {digestTabs.length > 1 ? (
        <PhoneTabs label={heroTitle} value={digestView} onChange={digest.setView} items={digestTabs} />
      ) : null}
      {hasBracket ? (
        <div className={onDigest("bracket")}><CareerBracket save={save} t={t} revealed={shown} liveKey={null} showUpcoming={false} layout="wide" /></div>
      ) : null}

      <div className={cx("grid grid-cols-1 items-start gap-4", hasEventStats(rounds, shown) && "lg:grid-cols-2")}>
        <div className={cx("min-w-0 empty:hidden", onDigest("players"))}><EventStatsCard t={t} rounds={rounds} revealed={shown} /></div>
        <div className={cx("min-w-0", onDigest("table"))}>
        {/* A matchday's placements mean nothing: the round's other results instead. */}
        {clubRef?.round ? (
          <CareerAiTicker save={save} t={t} title={C.event.otherResults} items={roundResults} limit={8} />
        ) : (
          <Panel className="p-4 sm:p-5">
            <BoardHead title={C.event.standings} />
            <table className="w-full table-fixed text-left text-sm">
              <colgroup>
                <col />
                <col className="w-[34%]" />
                {isQualifier ? <col className="w-14" /> : null}
                {showPoints ? <col className="w-12" /> : null}
                {showRowPrize ? <col className="w-[4.5rem]" /> : null}
              </colgroup>
              <thead>
                <tr className="text-[13px] text-faint">
                  <th className="pb-1.5" scope="col"><span className="sr-only">{T.team}</span></th>
                  <th className="pb-1.5" scope="col"><span className="sr-only">{C.event.digestPlacement}</span></th>
                  {isQualifier ? <th className="pb-1.5 pr-2 text-right font-normal" scope="col">{C.event.record}</th> : null}
                  {showPoints ? <th className="pb-1.5 text-right font-normal" scope="col">{C.standings.ptsShort}</th> : null}
                  {showRowPrize ? <th className="pb-1.5 pr-2 text-right font-normal" scope="col">{C.common.prize}</th> : null}
                </tr>
              </thead>
              <tbody>
                {listed.map((row) => {
                  const rowPrize = prizeAt(row.placement);
                  const rowPoints = pointsAt(row.placement);
                  const rec = isQualifier ? recordOf(row.id) : undefined;
                  const placementLabel = placementLabelOf(labels, def.tier, row.placement, stageExitLabelOf(C, def));
                  const teamName = t.teams[row.id]?.name ?? row.id;
                  return (
                    <tr key={row.id} className={cx("border-t border-line", row.id === "user" && "bg-picked")}>
                      <td className="py-1.5 pl-2 pr-2">
                        <EventTeamButton teamId={row.id} name={teamName} className="flex min-h-7 w-full min-w-0 items-center gap-2">
                          <OrgMark save={save} orgRef={row.id} size="xs" className="shrink-0" />
                          <span title={teamName} className="min-w-0 truncate font-semibold text-ink">{teamName}</span>
                        </EventTeamButton>
                      </td>
                      <td className="truncate py-1.5 pr-2 text-sub" title={placementLabel}>{placementLabel}</td>
                      {isQualifier ? <td className="display whitespace-nowrap py-1.5 pr-2 text-right font-bold tabular-nums text-ink">{rec ? T.record(rec.wins, rec.losses) : "-"}</td> : null}
                      {showPoints ? <td className="py-1.5 text-right tabular-nums text-ink">{rowPoints > 0 ? rowPoints : "-"}</td> : null}
                      {showRowPrize ? <td className="py-1.5 pr-2 text-right tabular-nums text-ink">{rowPrize > 0 ? formatMoney(rowPrize, { compact: true }) : "-"}</td> : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {listed.length < finalRows.length ? (
              <Button variant="ghost" size="sm" className="mt-2" onClick={() => setAllRows(true)}>{C.clubEra.pyramid.showAll(finalRows.length)}</Button>
            ) : null}
          </Panel>
        )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Bits
// ---------------------------------------------------------------------------

/** Eased count-up that respects the manual reduced-motion setting. */
function CountUp({
  value,
  reduced,
  duration = 900,
  format = String,
}: {
  value: number;
  reduced: boolean;
  duration?: number;
  format?: (n: number) => string;
}) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (reduced) return;
    let frame: number;
    // Time from the first frame's own timestamp (performance.now() can be
    // later than it: the first frame went negative, see countUpAt).
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now;
      const elapsed = now - start;
      setShown(countUpAt(value, elapsed, duration));
      if (elapsed < duration) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    // A browser that stops sending frames (an in-app browser, battery saver)
    // still lands on the real number.
    const settle = setTimeout(() => setShown(value), duration + 250);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
  }, [value, duration, reduced]);
  return <>{format(reduced ? value : shown)}</>;
}
