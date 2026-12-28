"use client";

/**
 * Road to Worlds — the EVENT screen (v0.2 full rebuild). The point of the
 * mode: watching your games, seeing the goals and the tables move.
 *
 * Three states:
 *  1. LOBBY   — matchday presentation: stakes, the full field, enter CTAs.
 *  2. PLAYBACK — the centerpiece. The engine simulates rounds whole
 *     (playEventRound); this screen REVEALS them on a broadcast clock:
 *     your series goal by goal in the Match Center, AI series popping into
 *     a ticker, standings stepping at round gaps, the bracket filling in.
 *     Reveal bookkeeping = eventPlayback's AnimSlice + revealedKeysFor —
 *     nothing on screen ever spoils a result that hasn't animated.
 *  3. DIGEST  — the ceremony: placement hero, counted-up rewards, final
 *     standings. Instant-mode (watched=false) jumps STRAIGHT here.
 *
 * Pacing: CAREER_PLAYBACK anchors (÷ the speed toggle). Reduced motion:
 * no timers at all — everything simulated renders instantly, a Continue
 * button drives the rounds.
 *
 * v2.0 (R40) — the weekend: the Saturday qualifier is Swiss ONLY (its
 * digest reads Qualified / Eliminated, never a champion or a bracket); a
 * Major / Worlds plays its Swiss on Saturday and PAUSES (SwissCompletePanel,
 * "Continue to Championship Sunday"), then Sunday opens with the
 * ChampionshipSunday title card before the playoffs playback. The day's
 * phase comes from the flow (eventDayPhaseOf) — never from local state.
 */

import { EventRewardsTable } from "../event/EventRewardsTable";
import { MilestoneMoment } from "../event/MilestoneMoment";
import { clubResultOf, seriesStopWonOf } from "@/components/career/clubPyramidView";
import { SwordsIcon, TrendDownIcon, TrendUpIcon } from "@/components/ui/icons";
import { CareerShareButton } from "@/components/career/share/CareerShareButton";
import { NowSunday } from "../hub/SundayCard";
import { openFinalsOf } from "../hub/eventDayView";
import { sundayAheadOf } from "@/store/careerSunday";
import { EventBrand, eventBrandIdOf } from "../event/EventBrand";
import { useEffect, useMemo, useRef, useState } from "react";
import { isLocalRef, localTeamName } from "@/engine/career/localScene";
import { useRouter } from "next/navigation";
import { CAREER_PLAYBACK, CAREER_QUALIFIER, CAREER_SUNDAY, TOURNAMENT } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { clubCupRoundsOf, isTwoDayEvent, isWindowWeek, regionalForQualifier, seasonModelOf, weekOfDay } from "@/engine/career/calendar";
import { nextPlayoffPairings } from "@/engine/playoffs";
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
import { REGION_BADGE } from "@/components/regionStyle";
import {
  dateOfDay,
  eventDayPhaseOf,
  eventTeamPreview,
  isEventPaused,
  isLegacySaturdayPlayoffs,
  localSideRatingOf,
  nameOfRef,
  qualifierOutcomeOf,
  useCareerSave,
  userStars,
} from "@/components/career/careerUi";
import { formatDateShort, formatDaysAway } from "@/components/career/dateText";
import {
  ErrorBanner,
  TierChip,
  maxPointsOf,
  prizePoolOf,
} from "@/components/career/hub/hubShared";
import { OrgMark } from "@/components/career/OrgMark";
import { OrgSheet } from "@/components/career/OrgSheet";
import { EventRosters, EventTeamButton, useEventRosterOpen } from "@/components/career/event/EventRosters";
import { TeamStars } from "@/components/career/TeamStars";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { CareerAiTicker, type TickerItem } from "@/components/career/event/CareerAiTicker";
import { CareerBracket } from "@/components/career/event/CareerBracket";
import { CareerMatchCenter } from "@/components/career/event/CareerMatchCenter";
import { SeriesRoom } from "@/components/career/event/SeriesRoom"; // rc9 MATCHDAY
import { EventStatsCard } from "@/components/career/event/EventStatsCard"; // rc9 MATCHDAY
import { matchdayLevelOf, matchViewOf } from "@/store/careerFlow"; // rc9 MATCHDAY, v2.2.16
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
import { SeedList } from "@/components/career/event/SeedList";
import { SwissCompletePanel } from "@/components/career/event/SwissCompletePanel";
import { SwissVerdict } from "@/components/career/event/SwissVerdict";
import { lobbyDirectRefs, lobbyFieldRefs } from "@/components/career/event/lobbyField";
import { WeekendPlan, formatLineOf, type WeekendNote } from "@/components/career/event/WeekendPlan";
import { FormatRules } from "@/components/career/event/FormatRules";
import { stageRuleOf } from "@/engine/eventLayouts";
import {
  advancedSeedsOf,
  eventRepPreview,
  eventRepPreviewKind,
  isSundaySpectator,
  openingOpponentOf,
  placementLabelOf,
  stageExitLabelOf,
  qualifiedIntoRegional,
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
  userGoalCounts,
  userSeriesStatus,
  type AnimSlice,
  type RoundRef,
  type UserSeriesStatus,
} from "@/components/career/event/eventPlayback";
import { clubOpponentOf, clubPlacementLabel, clubPointsOf, eventNameOf } from "@/components/career/clubEraUi";
import { clubSeasonOf, clubTableViewOf } from "@/components/career/clubRaceView";
import { clubLineText, clubLineTone } from "@/components/career/standings/ClubStandings";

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
  if (briefing?.sundayDay === save.clock.day && !briefing.briefing) return <div className="mx-auto max-w-5xl p-4"><NowSunday save={save} C={C} ahead={briefing} /></div>;
  if (def) return <EventLobby save={save} def={def} />;

  // No event on the horizon — friendly hand-off to the calendar.
  return (
    <div className="mx-auto max-w-2xl px-3 py-10 sm:px-4">
      <Panel className="rise-in p-8 text-center">
        <p className="kicker">{C.calendar.nextForYou}</p>
        <p className="mt-2 text-sm text-sub">{C.hub.emptyStateBody}</p>
        <Button
          variant="primary"
          className="mt-5"
          onClick={() => router.push("/career/calendar")}
        >
          {C.nav.calendar}
        </Button>
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 1 — LOBBY
// ---------------------------------------------------------------------------

function EventLobby({ save, def }: { save: CareerSave; def: CareerEventDef }) {
  const C = useActiveCareerCopy();
  const D = C.dates;
  const router = useRouter();
  const enterEventAction = useCareerStore((s) => s.enterEvent);
  const acceptOffer = useCareerStore(s => s.acceptUnofficial);
  const enterEvent = (watch: boolean) => { if (!save.pendingEventDef && save.unofficialOffer) acceptOffer(); enterEventAction(watch); };
  const simEvent = useCareerStore((s) => s.simEvent);
  const passUnofficial = useCareerStore((s) => s.passUnofficial);
  const skipShortSquadEvent = useCareerStore((s) => s.skipShortSquadEvent);
  // One sheet for the lobby — any AI org in the field opens it.
  const [sheetRef, setSheetRef] = useState<string | null>(null);
  const [lobbyMobileTab, setLobbyMobileTab] = useState<"field" | "rewards">("field");

  // rc.29 (CAR-06): the team this event fields (a ruled-out player included) —
  // the Community Cup field below is selected around it, like the engine's.
  const preview = useMemo(() => eventTeamPreview(save, def), [save, def]);
  const userRating = Math.round(preview.rating.total);
  const myStars = userStars(save);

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
    () => smallField ? smallField.map(team => ({ ref: team.id, name: team.name, stars: team.id === "user" ? myStars : save.world.orgs[team.id]?.stars ?? 0, rating: Math.round(team.rating.total) })) :
      lobbyFieldRefs(save, def, preview.rating.total).map((ref) => {
        if (ref === "user") {
          return { ref, name: save.identity.orgName, stars: myStars, rating: userRating };
        }
        const org = save.world.orgs[ref];
        if (!org && isLocalRef(ref)) {
          // R49: the rating the engine fields this side at in THIS event.
          return {
            ref,
            name: localTeamName(ref, save.careerSeed, save.world.nameBankVersion),
            stars: 0,
            rating: Math.round(localSideRatingOf(save, ref, { def, userRating: preview.rating.total })),
          };
        }
        return {
          ref,
          name: org?.name ?? ref,
          stars: org?.stars ?? 0,
          rating: org?.rating !== undefined ? Math.round(org.rating) : null,
        };
      }),
    [save, def, preview, myStars, userRating, smallField],
  );

  const rated = field.filter((f) => f.rating !== null) as { rating: number }[];
  const avgOvr =
    rated.length > 0
      ? Math.round(rated.reduce((s, f) => s + f.rating, 0) / rated.length)
      : null;
  // Club era: Club Points (London, the Club Finale) in place of Season Points.
  const points = def.club ? clubPointsOf(def) : maxPointsOf(def.tier);
  const clubNow = clubSeasonOf(save);
  const matchday =
    def.club?.round && (def.club.kind === "league" || def.club.kind === "chal") && def.club.region
      ? { opponent: clubOpponentOf(save, def), view: clubNow ? clubTableViewOf(clubNow, def.club.kind, def.club.region) : null }
      : null;

  // RTW-05 (rc.33): ruled out only while a reserve covers him.
  const unavailable = ruledOutFor(save, def);

  // R40: the weekend this lobby belongs to, and who came through Saturday.
  const isQualifier = def.tier === "qualifier";
  const directRefs = isQualifier ? lobbyDirectRefs(save, def, preview.rating.total) : [];
  const throughSaturday = qualifiedIntoRegional(save, def);
  const entry = regionalEntryOf(save, def);
  const weekendNotes: Partial<Record<WeekendRole, WeekendNote>> | undefined =
    entry === "qualified"
      ? { qualifier: { text: C.event.entryQualified, tone: "good" } }
      : entry === "direct"
        ? { qualifier: { text: C.event.entryDirect, tone: "blue" } }
        : undefined;

  return (
    <div className="mx-auto max-w-6xl space-y-3.5 px-3 py-3 sm:space-y-4 sm:px-4 sm:py-5">
      <ErrorBanner />

      {/* rc.49: a partner event wears its logo on the right; its tier chip then sits by the date. */}
      <SectionTitle
        kicker={C.event.lobbyTitle}
        title={eventNameOf(C, def)}
        right={eventBrandIdOf(def.name) ? <EventBrand name={def.name} /> : <TierChip tier={def.tier} club={def.club} />}
      />

      {isToday && !short && decideFirst ? (
        <div className="rise-in flex flex-wrap items-center justify-between gap-3 rounded-xl border border-orange/40 bg-orange/10 px-4 py-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">{C.event.decideFirst}</p>
            <p className="text-xs text-faint">{C.event.decideFirstHint}</p>
          </div>
          <Button variant="primary" size="lg" className="max-sm:w-full" onClick={() => router.push("/career")}>{C.event.toDecision}</Button>
        </div>
      ) : null}
      {isToday && !short && !decideFirst ? (
        <div className="rise-in space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* rc9 MATCHDAY (R245): the main button follows the matchday setting; the other way stays one tap away. */}
            {matchdayLevelOf(save) === "result" ? (
              <>
                <Button heavy variant="primary" size="lg" className="max-sm:w-full" onClick={() => { enterEvent(false); simEvent(); }}>{C.event.instant}</Button>
                <Button heavy variant="secondary" size="lg" className="max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[15px]" onClick={() => enterEvent(true)}>{C.event.watch}</Button>
              </>
            ) : (
              <>
                <Button heavy variant="primary" size="lg" className="max-sm:w-full" onClick={() => enterEvent(true)}>{C.event.watch}</Button>
                <Button heavy variant="secondary" size="lg" className="max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[15px]" onClick={() => { enterEvent(false); simEvent(); }}>{C.event.instant}</Button>
              </>
            )}
            {isUnofficial ? <Button variant="ghost" className="max-sm:shrink-0" onClick={() => { passUnofficial(); router.push("/career"); }}>{C.calendar.skip}</Button> : null}
          </div>
          {isUnofficial ? <p className="text-xs text-faint">{C.calendar.skipHint}</p> : null}
        </div>
      ) : null}

      <div className="rise-in flex flex-wrap items-center gap-2">
        <Badge tone="orange" className={cx(isToday && "animate-pulse")}>
          {isToday ? C.hub.matchdayIn(0) : formatDaysAway(D, daysAway)}
        </Badge>
        <Badge>{formatDateShort(D, dateOfDay(save.clock.seasonIndex, def.day, save))}</Badge>
        {eventBrandIdOf(def.name) ? <TierChip tier={def.tier} club={def.club} /> : null}
        {def.region ? <Badge className={REGION_BADGE[def.region]}>{def.region}</Badge> : null}
        {/* rc.36 (SUN-01): the coach's briefing for this Sunday, when one was given. */}
        {save.weekend?.eventId === def.id && save.weekend.briefing && save.weekend.briefing !== "keep" ? (
          <Badge className="!border-cyan/40 !bg-cyan/10 !text-cyan">
            {C.sunday.briefingChip(C.sunday.briefing[save.weekend.briefing])}
          </Badge>
        ) : null}
      </div>

      {/* stakes */}
      <Panel className="rise-in p-4 sm:p-5" style={{ animationDelay: "40ms" }}>
        <p className="kicker mb-2.5">{C.calendar.stakes}</p>
        {/* Club era: a matchday's stakes are the opponent and the table, not a prize pool (the table pays at its end). */}
        {matchday ? (
          <div className="stat-trio grid grid-cols-3 gap-2">
            <div className="min-w-0 rounded-lg border border-line bg-white/[0.03] p-2.5">
              <p className="kicker">{C.clubEra.opponent}</p>
              {matchday.opponent ? (
                <p className="mt-0.5 flex min-w-0 items-center gap-1.5">
                  <OrgMark save={save} orgRef={matchday.opponent} size="xs" className="shrink-0" />
                  <span className="display truncate text-base font-bold text-ink">{nameOfRef(save, matchday.opponent)}</span>
                </p>
              ) : (
                <p className="card-title">-</p>
              )}
            </div>
            <div className="min-w-0 rounded-lg border border-line bg-white/[0.03] p-2.5">
              <p className="kicker">{C.clubEra.race.tabs[matchday.view?.kind ?? "league"]}</p>
              <p className="card-title truncate">
                {matchday.view?.user && matchday.view.started ? C.clubEra.race.rank(matchday.view.user.rank, matchday.view.user.wins, matchday.view.user.losses) : "-"}
              </p>
            </div>
            <div className="min-w-0 rounded-lg border border-line bg-white/[0.03] p-2.5">
              <p className="kicker">{matchday.view?.kind === "chal" ? C.clubEra.race.playoffLine : C.clubEra.race.finaleLine}</p>
              <p className={cx("text-sm font-semibold", matchday.view ? clubLineTone(matchday.view) : "text-sub")}>
                {matchday.view && matchday.view.started ? clubLineText(C, matchday.view) : C.clubEra.race.roundsLeft(matchday.view?.roundsLeft ?? 0)}
              </p>
            </div>
          </div>
        ) : (
        <div className="stat-trio grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-line bg-white/[0.03] p-2.5">
            <p className="kicker">{C.calendar.prizePool}</p>
            <p className="display text-lg font-bold text-orange-bright">
              {formatMoney(prizePoolOf(def, save.difficulty), { compact: true })}
            </p>
          </div>
          {isQualifier ? (
            // R40: a qualifier pays no points — what is on the line is a seat on Sunday.
            <div className="rounded-lg border border-line bg-white/[0.03] p-2.5">
              <p className="kicker">{C.event.spots}</p>
              <p className="card-title">
                {C.event.spotsValue(CAREER_QUALIFIER.advanceSlots, TOURNAMENT.swiss.teams)}
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-line bg-white/[0.03] p-2.5">
              <p className="kicker">{def.club ? C.clubEra.race.tabs.points : C.common.seasonPoints}</p>
              <p className="card-title">
                {points !== null ? `${points} ${C.standings.ptsShort}` : "-"}
              </p>
            </div>
          )}
          <div className="rounded-lg border border-line bg-white/[0.03] p-2.5">
            <p className="kicker">{C.event.avgOvr}</p>
            <p className="display text-lg font-bold text-cyan">{avgOvr ?? "-"}</p>
          </div>
        </div>
        )}
        <p className="mt-2 text-xs text-faint">{formatLineOf(C, def)}</p>
        {def.layout ? <FormatRules C={C} layout={def.layout} /> : null}
      </Panel>

      {/* R40: the weekend — qualifier → regional, or Swiss stage → Championship Sunday */}
      {field.length > 0 ? (
        <div role="tablist" aria-label={eventNameOf(C, def)} className="mobile-tabs-scroll flex border-b border-line sm:hidden">
          {(
            [
              { key: "field" as const, label: C.nav.field },
              { key: "rewards" as const, label: C.nav.rewards },
            ]
          ).map((item) => {
            const active = lobbyMobileTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setLobbyMobileTab(item.key)}
                className={cx(
                  "display flex min-h-11 flex-1 items-center justify-center whitespace-nowrap border-b-2 px-3 text-xs font-bold uppercase tracking-[0.06em] transition-colors !min-w-0",
                  active ? "-mb-px border-orange text-ink" : "border-transparent text-sub",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className={cx(field.length > 0 && lobbyMobileTab !== "rewards" && "max-sm:hidden")}>
        <WeekendPlan save={save} def={def} notes={weekendNotes} style={{ animationDelay: "60ms" }} />
      </div>

      {unavailable ? (
        <div className="rise-in rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-2.5 text-sm text-amber-300">
          {C.event.unavailableNotice(unavailable.name)}
        </div>
      ) : null}

      {/* the field */}
      {def.teamSize ? <Panel className="p-3.5 sm:p-5"><CommunityLineup key={def.id} save={save} def={def} C={C} /></Panel> : null}
      <div className={cx("grid items-stretch gap-4", "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]")}>
      {field.length > 0 ? (
        <Panel className={cx("rise-in flex min-w-0 flex-col p-3.5 sm:p-5", lobbyMobileTab !== "field" && "max-sm:hidden")} style={{ animationDelay: "80ms" }}>
          <p className="kicker mb-2.5">{C.event.fieldTitle}</p>
          {def.endless === "legends" ? <p className="mb-2.5 text-xs text-sub">{C.endless.legendsNote}</p> : null}
          <div className={cx("grid flex-1 auto-rows-fr grid-cols-2 gap-1.5 sm:gap-2", !isQualifier && "lg:grid-cols-4")}>
            {field.map((f) => {
              const isUser = f.ref === "user";
              const content = (
                <>
                  <OrgMark save={save} orgRef={f.ref} size="sm" className="shrink-0 max-sm:!h-5 max-sm:!w-5" />
                  <div className="min-w-0 flex-1">
                    <p
                      className={cx(
                        "truncate text-xs",
                        isUser ? "font-bold text-orange-bright" : "font-semibold text-ink",
                      )}
                    >
                      {f.name}
                    </p>
                    <TeamStars stars={f.stars} size="xs" className="mt-0.5 max-sm:hidden" />
                  </div>
                  {throughSaturday.has(f.ref) ? (
                    <abbr
                      title={C.event.qualifiedTagHint}
                      className="display shrink-0 rounded bg-blue/15 px-1 text-[10px] font-bold uppercase tracking-wider text-blue-bright no-underline"
                    >
                      {C.event.qualifiedTag}
                    </abbr>
                  ) : null}
                  <span
                    className={cx(
                      "display shrink-0 text-xs font-bold sm:text-sm",
                      isUser ? "text-orange-bright" : "text-cyan",
                    )}
                    title={C.common.ovr}
                  >
                    {f.rating ?? "-"}
                  </span>
                </>
              );
              // Your own row stays inert — the sheet is for scouting the others.
              if (isUser) {
                return (
                  <div
                    key={f.ref}
                    className="flex min-h-11 items-center gap-1.5 rounded-lg border border-orange/60 bg-orange/10 p-1.5 sm:gap-2 sm:p-2"
                  >
                    {content}
                  </div>
                );
              }
              return (
                <button
                  key={f.ref}
                  type="button"
                  title={C.orgSheet.viewTeam}
                  onClick={() => setSheetRef(f.ref)}
                  className="flex min-h-11 w-full !min-w-0 cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-white/[0.03] p-1.5 text-left transition-colors hover:bg-white/6 focus-visible:bg-white/6 focus-visible:outline-none sm:gap-2 sm:p-2"
                >
                  {content}
                </button>
              );
            })}
          </div>
        </Panel>
      ) : null}

      <div className={cx("flex min-w-0 flex-col gap-4", field.length > 0 && lobbyMobileTab !== "rewards" && "max-sm:hidden")}><EventRewardsTable save={save} def={def} C={C} />
      {/* rc4 F1 (R366): an Open's group has no "already through to Sunday" side (the classic qualifier's direct eight). */}
      {isQualifier && !def.club ? <Panel className="rise-in self-start p-4"><p className="kicker mb-3 text-blue-bright">{C.event.directSunday}</p><ul className="flex flex-col gap-1">{directRefs.map(ref => <li key={ref}><button type="button" onClick={() => setSheetRef(ref)} className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left text-xs text-sub hover:bg-white/5"><OrgMark save={save} orgRef={ref} size="sm" /><span className="min-w-0 flex-1 truncate">{ref === "user" ? save.identity.orgName : save.world.orgs[ref]?.name ?? localTeamName(ref, save.careerSeed, save.world.nameBankVersion)}</span><span className="font-mono text-cyan">{Math.round(ref === "user" ? preview.rating.total : save.world.orgs[ref]?.rating ?? localSideRatingOf(save, ref, { def, userRating: preview.rating.total }))}</span></button></li>)}</ul></Panel> : null}
      </div>
      </div>

      {/* rc.5 (R452): a Cup tie shows the whole bracket, this tie in it. */}
      {def.club?.kind === "cup" ? (
        <div className={cx(field.length > 0 && lobbyMobileTab !== "rewards" && "max-sm:hidden")}>
          <CupEventBoard save={save} region={(def.club.region ?? def.region ?? save.identity.region) as Region} onOpenOrg={setSheetRef} />
        </div>
      ) : null}

      {/* RTW-05 (rc.33): a short squad never starts an event — sign a third player first. */}
      {isToday && short ? (
        <div className="rise-in space-y-3 rounded-lg border border-bad/40 bg-bad/10 p-3" style={{ animationDelay: "120ms" }}>
          <p className="text-sm text-ink">
            {absent
              ? C.hub.squadShortAbsentBody(absent.name, eventNameOf(C, def), C.hub.absenceReasons[save.pendingUnavailability?.reason ?? "fitness"])
              : C.hub.squadShortBody(save.squad.length, eventNameOf(C, def))}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {/* rc.39 F6 (R103): a reserve only signs in a window — the Market answers an absence only while one is open (as HQ's card). */}
            {!absent || isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save)) ? (
              <Button variant="primary" className="min-h-11" onClick={() => router.push("/career/market")}>
                {C.hub.squadShortMarket}
              </Button>
            ) : null}
            <Button variant="secondary" className="min-h-11" onClick={() => router.push("/career/squad")}>
              {C.hub.squadShortSquad}
            </Button>
            {isUnofficial ? (
              <Button
                variant="ghost"
                className="min-h-11"
                onClick={() => {
                  passUnofficial();
                  router.push("/career");
                }}
              >
                {C.calendar.skip}
              </Button>
            ) : null}
            {/* rc.34 (Miguel, 31/10): a short squad can sit a regional out. */}
            {canSkipShortSquadEvent(save) ? (
              <Button
                variant="ghost"
                className="min-h-11"
                onClick={() => {
                  skipShortSquadEvent();
                  router.push("/career");
                }}
              >
                {save.squad.length >= 3 && uncoveredAbsenceOf(save) ? C.hub.squadShortAbsentSkip : C.hub.squadShortSkip}
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      <OrgSheet save={save} orgRef={sheetRef} onClose={() => setSheetRef(null)} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2 — PLAYBACK
// ---------------------------------------------------------------------------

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
  const [playMobileTab, setPlayMobileTab] = useState<"board" | "ticker" | "stats">("board");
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

  // Live key for the bracket's orange edge.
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

  // rc.29 (CAR-10): in the playoffs the header badge is the user's seed —
  // Saturday's Swiss record (unlabelled) read like a playoff score; without a
  // seed (out in the Swiss) it is labelled as the Swiss record.
  const playoffSeed = hasSwiss && revealStage === "playoffs" ? userSeedOf(t) : null;
  const recordText = T.record(userRecord.wins, userRecord.losses);
  const headerBadge =
    playoffSeed !== null
      ? C.event.yourSeed(playoffSeed)
      : revealStage === "playoffs"
        ? C.event.swissRecordBadge(recordText)
        : recordText;

  if (digestReady) return <EventDigest save={save} ev={ev} />;
  if (swissCompleteReady) return <SwissCompletePanel save={save} ev={ev} />;

  // Club era: a league / Challenger League round is a matchday, not playoffs.
  const playoffsTitle = def.club?.round ? (T.roundNames.matchday ?? C.event.playoffs) : C.event.playoffs;
  // Slice 5: the desk takes the Match Center's place once every simulated round is on screen.
  const deskReady = pendingSeries !== null && allSimRevealed;
  // v2.2.16: the series room plays in the match viewer (FEATURES.matchViewer): full width.
  const wideRoom = deskReady && matchViewOf(save) !== "off";
  const deskLabel = pendingSeries
    ? (() => {
        const [stage, n] = pendingSeries.roundKey.split(":");
        const bo = T.bestOf(pendingSeries.state.target * 2 - 1);
        return stage === "sw" ? `${stageTitle} · ${C.event.roundLabel(Number(n) + 1)} · ${bo}` : `${playoffsTitle} · ${bo}`;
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

  const playMobileTabBar = (
    <div role="tablist" aria-label={eventNameOf(C, def)} className="mobile-tabs-scroll flex border-b border-line sm:hidden">
      {(
        [
          { key: "board" as const, label: showBracket ? playoffsTitle : hasSwiss ? C.nav.standings : C.nav.field },
          { key: "ticker" as const, label: C.event.resultsDigest },
          { key: "stats" as const, label: C.nav.stats },
        ]
      ).map((item) => {
        const active = playMobileTab === item.key;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setPlayMobileTab(item.key)}
            className={cx(
              "display flex min-h-11 flex-1 items-center justify-center whitespace-nowrap border-b-2 px-2.5 text-[11px] font-bold uppercase tracking-[0.06em] transition-colors !min-w-0",
              active ? "-mb-px border-orange text-ink" : "border-transparent text-sub",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-5">
      <SectionTitle
        kicker={eventNameOf(C, def)}
        title={
          revealStage === "swiss"
            ? stageTitle
            : championshipSunday
              ? C.event.championshipSunday
              : playoffsTitle
        }
        right={
          hasSwiss ? (
            <Badge tone={playoffSeed !== null ? "orange" : "blue"} className="!text-sm">
              {headerBadge}
            </Badge>
          ) : (
            // Season 1 (R133): a partner event keeps its logo while it is played, as in its lobby and its results.
            <span className="flex items-center gap-2">
              <EventBrand name={def.name} size="sm" />
              <TierChip tier={def.tier} club={def.club} />
            </span>
          )
        }
        className="mb-3 sm:mb-4"
      />

      {/* controls — every one of them works (the desk carries its own while it is open) */}
      <div className={cx("mb-3 flex flex-wrap items-center gap-2 sm:mb-4", deskReady && "hidden")}>
        {reduced ? (
          t.stage === "finished" || paused ? (
            // rc.29 (CAR-03): the day is played and on screen — the results
            // (digest, or Saturday's pause panel) open on this click.
            <Button variant="primary" onClick={() => setResultsSeenDay(save.clock.day)}>
              {paused ? C.event.seeSwissResult : C.event.seeResults}
            </Button>
          ) : (
            <>
              <Button heavy variant="primary" onClick={playEventRound}>
                {C.hub.continue}
              </Button>
              <Button heavy variant="ghost" size="sm" onClick={simToEnd}>
                {simLabel}
              </Button>
            </>
          )
        ) : (
          <>
            {running ? (
              <Button variant="secondary" onClick={() => setRunning(false)}>
                <PauseGlyph /> {T.pause}
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setRunning(true)}>
                <PlayGlyph /> {revealedRounds === 0 && !anim ? T.start : T.resume}
              </Button>
            )}
            <div className="flex overflow-hidden rounded-lg border border-line" role="group" aria-label={C.event.speed}>
              {CAREER_PLAYBACK.speeds.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpeed(s)}
                  aria-pressed={speed === s}
                  className={cx(
                    "display px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors",
                    speed === s ? "bg-blue/20 text-blue-bright" : "text-sub hover:text-ink",
                  )}
                >
                  {T.speed(s)}
                </button>
              ))}
            </div>
            {canSkipSeries ? (
              <Button variant="ghost" size="sm" onClick={skipSeries}>
                {C.event.skipSeries}
              </Button>
            ) : null}
            <Button heavy variant="ghost" size="sm" onClick={simToEnd}>
              {simLabel}
            </Button>
          </>
        )}
      </div>

      {/* v2.2.16 the match viewer: the series room in the viewer takes the whole width; the bracket, the
          ticker, your players and the standings sit under it. Otherwise the cinema and its side rail. */}
      {wideRoom ? (
        <div className="space-y-3.5 sm:space-y-4">
          <SeriesRoom save={save} label={deskLabel} onStart={markLive} onContinue={continueFromDesk} simRest={{ label: simLabel, run: simRest }} />
          {swissVerdictContext ? (
            <div className="sm:hidden">
              <SwissVerdict
                verdict={swissVerdict}
                context={swissVerdictContext}
                regionalName={regionalName}
                stageKind={t.layout?.stage}
                seed={swissFullyRevealed ? userSeedOf(t) : null}
                openFinals={openFinals}
              />
            </div>
          ) : null}
          {playMobileTabBar}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="min-w-0 space-y-4 lg:col-span-2">
            {swissVerdictContext ? (
              <div className="max-sm:hidden">
                <SwissVerdict
                  verdict={swissVerdict}
                  context={swissVerdictContext}
                  regionalName={regionalName}
                  stageKind={t.layout?.stage}
                  seed={swissFullyRevealed ? userSeedOf(t) : null}
                  openFinals={openFinals}
                />
              </div>
            ) : null}

            {showBracket ? (
              <div className={cx(playMobileTab !== "board" && "max-sm:hidden")}>
                <CareerBracket
                  save={save}
                  t={t}
                  revealed={revealedKeys}
                  liveKey={liveBracketKey}
                  showUpcoming={allSimRevealed}
                  layout="wide"
                  onInspect={setInspectKey}
                />
              </div>
            ) : null}

            <div className={cx(playMobileTab !== "ticker" && "max-sm:hidden")}>
              <CareerAiTicker save={save} t={t} items={tickerItems.slice(0, 10)} onInspect={setInspectKey} />
            </div>
            </div>
            <div className="space-y-4">
              {/* rc9 MATCHDAY (STORIES): your players' numbers, always on the screen. */}
              <div className={cx(playMobileTab !== "stats" && "max-sm:hidden")}>
                <EventStatsCard t={t} rounds={rounds} revealed={revealedKeys} />
              </div>
              <div className={cx(playMobileTab !== "board" && "max-sm:hidden")}>
                {hasSwiss ? (
                  <CareerSwissStandings
                    save={save}
                    t={t}
                    stage={t.swiss.kind ? t.swiss : undefined}
                    records={standingsRecords}
                    throughRound={throughRound}
                    nextUpRef={nextOpponentRef}
                  />
                ) : <Panel className="p-4 sm:p-5"><p className="kicker mb-3">{C.event.fieldTitle}</p><ul className="space-y-1">{Object.values(t.teams).map(team => <li key={team.id}><EventTeamButton teamId={team.id} name={team.name} className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-white/5"><OrgMark save={save} orgRef={team.id} size="sm" /><span className="min-w-0 flex-1 truncate text-xs text-ink">{team.name}</span><span className="tabular-nums text-xs text-sub">{Math.round(team.rating.total)}</span></EventTeamButton></li>)}</ul></Panel>}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-3">
          {/* main column — the cinema */}
          <div className="min-w-0 space-y-3.5 sm:space-y-4 lg:col-span-2">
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
              />
            ) : (
              <Panel strong className="flex min-h-[160px] flex-col items-center justify-center gap-2 p-5 text-center sm:min-h-[180px] sm:p-6">
                <p className="kicker">{C.event.matchCenter}</p>
                {nextOpponentRef ? (
                  <span className="flex items-center gap-2 text-sm text-sub">
                    {C.event.yourMatch}
                    <OrgMark save={save} orgRef={nextOpponentRef} size="xs" />
                    <span className="display font-bold uppercase text-ink">
                      {t.teams[nextOpponentRef]?.name ?? ""}
                    </span>
                  </span>
                ) : sundaySpectator ? (
                  <p className="max-w-sm text-sm text-sub">{C.event.sundaySpectating}</p>
                ) : (
                  <p className="text-sm text-faint">{C.event.nextUp}…</p>
                )}
              </Panel>
            )}

            {swissVerdictContext ? (
              <SwissVerdict
                verdict={swissVerdict}
                context={swissVerdictContext}
                regionalName={regionalName}
                stageKind={t.layout?.stage}
                seed={swissFullyRevealed ? userSeedOf(t) : null}
                openFinals={openFinals}
              />
            ) : null}

            {playMobileTabBar}

            {showBracket ? (
              <div className={cx(playMobileTab !== "board" && "max-sm:hidden")}>
                <CareerBracket
                  save={save}
                  t={t}
                  revealed={revealedKeys}
                  liveKey={liveBracketKey}
                  showUpcoming={allSimRevealed}
                  layout="wide"
                  onInspect={setInspectKey}
                />
              </div>
            ) : null}

            <div className={cx(playMobileTab !== "ticker" && "max-sm:hidden")}>
              <CareerAiTicker save={save} t={t} items={tickerItems.slice(0, 10)} onInspect={setInspectKey} />
            </div>
          </div>

          {/* side rail — the tables */}
          <div className="space-y-4">
            {/* rc9 MATCHDAY (STORIES): your players' numbers, always on the screen. */}
            <div className={cx(playMobileTab !== "stats" && "max-sm:hidden")}>
              <EventStatsCard t={t} rounds={rounds} revealed={revealedKeys} />
            </div>
            <div className={cx(playMobileTab !== "board" && "max-sm:hidden")}>
              {hasSwiss ? (
                <CareerSwissStandings
                  save={save}
                  t={t}
                  stage={t.swiss.kind ? t.swiss : undefined}
                  records={standingsRecords}
                  throughRound={throughRound}
                  nextUpRef={nextOpponentRef}
                />
              ) : <Panel className="p-4 sm:p-5"><p className="kicker mb-3">{C.event.fieldTitle}</p><ul className="space-y-1">{Object.values(t.teams).map(team => <li key={team.id}><EventTeamButton teamId={team.id} name={team.name} className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-white/5"><OrgMark save={save} orgRef={team.id} size="sm" /><span className="min-w-0 flex-1 truncate text-xs text-ink">{team.name}</span><span className="tabular-nums text-xs text-sub">{Math.round(team.rating.total)}</span></EventTeamButton></li>)}</ul></Panel>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3 — DIGEST (the ceremony)
// ---------------------------------------------------------------------------

/**
 * rc.3 club era (front C, SPEC-PYRAMID §4.6): a club table round or Cup tie's
 * rewards — the series, what it paid at once (the match fee, the Cup's prize
 * for going through), where the table moved (arrow and places) or where the Cup
 * goes next, and the reputation.
 */
function ClubResultGrid({
  res,
  score,
  record,
  rep,
  reduced,
  C,
}: {
  res: NonNullable<ReturnType<typeof clubResultOf>>;
  score: [number, number] | null;
  record: { wins: number; losses: number } | null;
  rep: number;
  reduced: boolean;
  C: ReturnType<typeof useActiveCareerCopy>;
}) {
  const PR = C.clubEra.pyramid.result;
  const cell = "rounded-lg border border-line bg-white/[0.04] p-3";
  const moved = res.table ? res.table.before - res.table.after : 0;
  return (
    <div className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4">
      <div className={cell}>
        <p className="kicker">{C.clubEra.digest.series}</p>
        <p className={cx("display text-xl font-bold sm:text-2xl", res.won ? "text-good" : "text-ink")}>{score ? `${score[0]}-${score[1]}` : "-"}</p>
      </div>
      <div className={cell}>
        <p className="kicker">{res.moneyKind === "cupPrize" ? PR.cupPrize : PR.fee}</p>
        <p className={cx("display text-xl font-bold sm:text-2xl", res.money > 0 ? "text-good" : "text-faint")}>
          {res.money > 0 ? (
            <>
              +<CountUp value={res.money} reduced={reduced} format={(n) => formatMoney(n, { compact: true })} />
            </>
          ) : (
            "-"
          )}
        </p>
      </div>
      {res.table ? (
        <div className={cell}>
          <p className="kicker">{PR.table}</p>
          <p className="display flex items-center justify-center gap-1.5 text-xl font-bold tabular-nums text-ink sm:text-2xl">
            {moved > 0 ? <TrendUpIcon className="h-5 w-5 text-good" /> : moved < 0 ? <TrendDownIcon className="h-5 w-5 text-bad" /> : null}
            {PR.place(res.table.after)}
          </p>
          <p className={cx("mt-0.5 text-[11px] font-semibold", moved > 0 ? "text-good" : moved < 0 ? "text-bad" : "text-sub")}>
            {PR.moved(moved)}
            {record ? <span className="font-normal text-sub">{` · ${record.wins}-${record.losses}`}</span> : null}
          </p>
        </div>
      ) : res.cup ? (
        <div className={cell}>
          <p className="kicker">{C.clubEra.race.tabs.cup}</p>
          <p className={cx("display text-base font-bold leading-tight sm:text-lg", res.cup.champion ? "text-amber-300" : res.won ? "text-good" : "text-bad")}>
            {res.cup.champion
              ? PR.cupWon
              : res.won && res.cup.nextLeft
                ? PR.through(C.clubEra.pyramid.cupRound(res.cup.nextLeft))
                : PR.cupOut}
          </p>
        </div>
      ) : (
        <div className={cell}>
          <p className="kicker">{C.clubEra.race.record}</p>
          <p className="display text-xl font-bold text-cyan sm:text-2xl">{record ? `${record.wins}-${record.losses}` : "-"}</p>
        </div>
      )}
      <div className={cell}>
        <p className="kicker">{C.event.digestRep}</p>
        <p className="display text-xl font-bold text-orange-bright sm:text-2xl">{rep > 0 ? `+${rep}` : "-"}</p>
      </div>
    </div>
  );
}

function EventDigest({ save, ev }: { save: CareerSave; ev: ActiveEventState }) {
  const C = useActiveCareerCopy();
  const T = useCopy().TOURNAMENT_UI;
  const router = useRouter();
  const completeEvent = useCareerStore((s) => s.completeEvent);
  const advanceDay = useCareerStore((s) => s.advanceDay);
  const reduced = useOsReducedMotion();
  const [digestMobileTab, setDigestMobileTab] = useState<"standings" | "bracket">("standings");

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
    clubRef ? clubEventPrize(clubRef, pl, def.seasonIndex, save.difficulty) : prizeFor(def.tier, pl, prizeShapeOf(def), save.difficulty, def.seasonIndex);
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
  const championName = t.playoffs?.championTeamId
    ? (t.teams[t.playoffs.championTeamId]?.name ?? "")
    : "";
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

  // Your top scorer across the whole event.
  const goalCounts = userGoalCounts(t);
  let topScorer: { name: string; goals: number } | null = null;
  for (let i = 0; i < goalCounts.length; i++) {
    const name = t.teams.user?.playerNames[i];
    if (name && goalCounts[i] > 0 && goalCounts[i] > (topScorer?.goals ?? 0)) {
      topScorer = { name, goals: goalCounts[i] };
    }
  }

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

  const hasDigestSplit = Boolean(!isQualifier && t.playoffs && !matchdaySeries);

  return (
    <div className="mx-auto max-w-3xl space-y-3.5 px-3 py-3 sm:space-y-4 sm:px-4 sm:py-6">

      {/* placement hero */}
      <Panel
        strong
        glow={isChamp || qualified ? "orange" : "blue"}
        className="rise-in relative overflow-hidden p-4 text-center sm:p-8"
      >
        {isChamp ? (
          <div className="celebrate-rays pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        ) : null}
        <div className="relative">
          {isChamp && (def.tier === "major" || def.tier === "worlds") ? <MilestoneMoment kind={def.tier} title={def.tier === "worlds" ? C.launch.worldsChampion : C.launch.majorChampion} /> : null}
          {clubRes?.cup?.champion ? <MilestoneMoment kind="major" title={PR.cupWon} /> : stopWon ? <MilestoneMoment kind="sunday" title={PR.stopWon} /> : null}
          <div className="flex items-center justify-center gap-2">
            <EventBrand name={def.name} size="sm" />
            <p className="kicker">{eventNameOf(C, def)}</p>
            <TierChip tier={def.tier} club={def.club} />
          </div>
          <p
            className={cx(
              "display mt-3 text-4xl font-bold uppercase tracking-wide sm:text-5xl",
              isChamp ? "text-orange-bright" : qualified ? "text-good" : "text-ink",
            )}
          >
            {heroTitle}
          </p>
          {matchdaySeries && matchdayOpp && matchdayScore ? (
            <>
              <p className={cx("mt-2 text-sm", matchdayWon ? "font-semibold text-good" : "text-sub")}>
                {C.clubEra.digest.score(matchdayScore[0], matchdayScore[1], t.teams[matchdayOpp]?.name ?? nameOfRef(save, matchdayOpp))}
              </p>
              {clubRes?.cup?.upset ? (
                <p className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border border-orange/50 bg-orange/10 px-3 py-1.5 text-sm" role="status">
                  <SwordsIcon className="h-4 w-4 shrink-0 text-orange-bright" />
                  <span className="display font-semibold uppercase tracking-[0.04em] text-orange-bright">{PR.upset}</span>
                  <span className="text-ink">{PR.upsetLine(t.teams[matchdayOpp]?.name ?? nameOfRef(save, matchdayOpp))}</span>
                </p>
              ) : null}
            </>
          ) : stopWon ? (
            <p className="mt-2 text-sm font-semibold text-amber-300">{PR.stopWonLine(eventNameOf(C, def))}</p>
          ) : isQualifier ? (
            <p className={cx("mt-2 text-sm", qualified ? "font-semibold text-good" : "text-sub")}>
              {openFinals
                ? qualified
                  ? C.rc4Flows.openThrough(openFinals.name, openFinals.date)
                  : C.rc4Flows.openWithout(openFinals.name, openFinals.date)
                : qualified
                  ? C.event.qualifiedFor(regionalName)
                  : C.event.regionalWithoutYou(regionalName)}
            </p>
          ) : (
            <p className={cx("mt-2 text-sm", isChamp ? "font-semibold text-amber-300" : "text-sub")}>
              {C.event.champion(isChamp ? save.identity.orgName : championName)}
            </p>
          )}

          {/* rewards — counted up (a qualifier pays no points: its record instead) */}
          {matchdaySeries && clubRes ? (
            <ClubResultGrid
              res={clubRes}
              score={matchdayScore}
              record={matchdayRecord}
              rep={rep}
              reduced={reduced}
              C={C}
            />
          ) : matchdaySeries ? (
            <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2">
              <div className="rounded-lg border border-line bg-white/[0.04] p-3">
                <p className="kicker">{C.clubEra.digest.series}</p>
                <p className={cx("display text-xl font-bold sm:text-2xl", matchdayWon ? "text-good" : "text-ink")}>
                  {matchdayScore ? `${matchdayScore[0]}-${matchdayScore[1]}` : "-"}
                </p>
              </div>
              <div className="rounded-lg border border-line bg-white/[0.04] p-3">
                <p className="kicker">{C.clubEra.race.record}</p>
                <p className="display text-xl font-bold text-cyan sm:text-2xl">
                  {matchdayRecord ? `${matchdayRecord.wins}-${matchdayRecord.losses}` : "-"}
                </p>
              </div>
              <div className="rounded-lg border border-line bg-white/[0.04] p-3">
                <p className="kicker">{C.event.digestRep}</p>
                <p className="display text-xl font-bold text-orange-bright sm:text-2xl">{rep > 0 ? `+${rep}` : "-"}</p>
              </div>
            </div>
          ) : (
          <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2">
            <div className="rounded-lg border border-line bg-white/[0.04] p-3">
              <p className="kicker">{C.event.digestPrize}</p>
              <p className="display text-xl font-bold text-good sm:text-2xl">
                <CountUp value={prize} reduced={reduced} format={(n) => formatMoney(n, { compact: true })} />
              </p>
              {playerShare > 0 ? (
                <p className="mt-0.5 text-[11px] font-semibold text-sub">
                  {C.event.digestPlayerShare(formatMoney(playerShare, { compact: true }))}
                </p>
              ) : null}
            </div>
            {isQualifier ? (
              <div className="rounded-lg border border-line bg-white/[0.04] p-3">
                <p className="kicker">{C.event.swissRecord}</p>
                <p className="display text-xl font-bold text-cyan sm:text-2xl">
                  {T.record(userRecord.wins, userRecord.losses)}
                </p>
              </div>
            ) : (
              <div className="rounded-lg border border-line bg-white/[0.04] p-3">
                <p className="kicker">{clubRef ? C.clubEra.race.tabs.points : C.event.digestPoints}</p>
                <p className="display text-xl font-bold text-cyan sm:text-2xl">
                  {points > 0 ? (
                    <>
                      +<CountUp value={points} reduced={reduced} />
                    </>
                  ) : (
                    "-"
                  )}
                </p>
              </div>
            )}
            <div className="rounded-lg border border-line bg-white/[0.04] p-3">
              <p className="kicker">{C.event.digestRep}</p>
              <p className="display text-xl font-bold text-orange-bright sm:text-2xl">
                {rep > 0 ? (
                  <>
                    +<CountUp value={rep} reduced={reduced} />
                  </>
                ) : (
                  "-"
                )}
              </p>
              {underdogRep ? (
                <p className="mt-0.5 text-[11px] font-semibold text-sub">{C.event.digestRepUnderdog}</p>
              ) : null}
            </div>
          </div>
          )}

          {topScorer ? (
            <p className="mt-4 text-xs text-sub">
              <span className="kicker mr-1.5">{C.event.digestTopScorer}</span>
              <span className="font-semibold text-ink">
                {C.event.scorerLine(topScorer.name, topScorer.goals)}
              </span>
            </p>
          ) : null}

          {isQualifier && sundayNext ? (
            <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
              <Button heavy variant="primary" size="lg" className="w-full sm:w-auto" onClick={onToSunday}>
                {C.event.onToSunday}
              </Button>
              <Button heavy variant="ghost" className="w-full sm:w-auto" onClick={confirm}>
                {C.event.continueToHq}
              </Button>
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
              <Button heavy variant="primary" size="lg" className="w-full sm:w-auto" onClick={confirm}>
                {def.tier === "worlds" ? C.event.continueToReview : C.event.continueToHq}
              </Button>
              {/* v2.2 share kit: a title is the moment to post the club (the card counts it already). */}
              {isChamp ? (
                <CareerShareButton save={save} size="lg" className="w-full sm:w-auto" label={C.share.buttonTitle} pendingTitle={def.tier} />
              ) : null}
            </div>
          )}
        </div>
      </Panel>

      {hasDigestSplit ? (
        <div role="tablist" aria-label={C.event.resultsDigest} className="mobile-tabs-scroll flex border-b border-line sm:hidden">
          {(
            [
              { key: "standings" as const, label: C.nav.standings },
              { key: "bracket" as const, label: C.event.playoffs },
            ]
          ).map((item) => {
            const active = digestMobileTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDigestMobileTab(item.key)}
                className={cx(
                  "display flex min-h-11 flex-1 items-center justify-center whitespace-nowrap border-b-2 px-3 text-xs font-bold uppercase tracking-[0.06em] transition-colors !min-w-0",
                  active ? "-mb-px border-orange text-ink" : "border-transparent text-sub",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {!isQualifier && t.playoffs ? (
        <div className={cx(hasDigestSplit && digestMobileTab !== "bracket" && "max-sm:hidden")}>
          <CareerBracket save={save} t={t} revealed={new Set(t.playoffs.rounds.flatMap((r,ri) => r.series.map((_,si) => `po:${ri}:${si}`)))} liveKey={null} showUpcoming={false} layout="wide" />
        </div>
      ) : null}

      {/* R40: the qualifier's eight, in seed order — they meet the direct eight on Sunday */}
      {isQualifier ? (
        <SeedList
          save={save}
          t={t}
          rows={advancedSeedsOf(t)}
          title={openFinals ? C.rc4Flows.openQualified : C.event.qualifiedForSunday}
          style={{ animationDelay: "60ms" }}
        />
      ) : null}

      {/* full final standings — rc.29 (CAR-04): a fixed layout where the TEAM
          column takes every pixel the numbers do not (it was starved to ~3
          characters at 390 px, and cut on desktop while PLACEMENT had room);
          below sm the placement drops under the team name. */}
      {/* A matchday's placements mean nothing (the bracket above has every series; the table moves at HQ). */}
      {matchdaySeries ? null : (
      <Panel className={cx("rise-in p-3.5 sm:p-5", hasDigestSplit && digestMobileTab !== "standings" && "max-sm:hidden")} style={{ animationDelay: "80ms" }}>
        <p className="kicker mb-2.5">{C.event.resultsDigest}</p>
        <table className="w-full table-fixed text-left text-xs">
          <thead>
            <tr className="text-[11px] uppercase tracking-wider text-faint">
              <th className="hidden w-36 pb-2 font-semibold sm:table-cell" scope="col">
                {C.event.digestPlacement}
              </th>
              <th className="pb-2 font-semibold" scope="col">
                {T.team}
              </th>
              {isQualifier ? (
                <th className="w-14 pb-2 text-center font-semibold" scope="col">
                  {C.event.record}
                </th>
              ) : null}
              {showPoints ? (
                <th className="w-12 pb-2 text-right font-semibold" scope="col">
                  {C.standings.ptsShort}
                </th>
              ) : null}
              <th className="w-20 pb-2 text-right font-semibold" scope="col">
                {C.common.prize}
              </th>
            </tr>
          </thead>
          <tbody>
            {finalRows.map((row) => {
              const isUser = row.id === "user";
              const rowPrize = prizeAt(row.placement);
              const rowPoints = pointsAt(row.placement);
              const rec = isQualifier ? recordOf(row.id) : undefined;
              const rowQualified = isQualifier && row.placement !== "swiss_exit";
              const placementLabel = placementLabelOf(labels, def.tier, row.placement, stageExitLabelOf(C, def));
              const placementTone = rowQualified ? "font-semibold text-good" : "text-sub";
              const teamName = t.teams[row.id]?.name ?? row.id;
              return (
                <tr
                  key={row.id}
                  className={cx(
                    "border-t border-line",
                    isUser && "border-l-2 border-l-orange bg-orange/8",
                    row.placement === "champion" && "bg-amber-400/5",
                  )}
                >
                  <td
                    className={cx("hidden truncate py-1.5 pr-2 sm:table-cell", placementTone)}
                    title={placementLabel}
                  >
                    {placementLabel}
                  </td>
                  <td className="py-1.5 pr-2">
                    <EventTeamButton teamId={row.id} name={teamName} className="flex min-w-0 items-center gap-1.5">
                      <OrgMark save={save} orgRef={row.id} size="xs" className="shrink-0" />
                      <span
                        title={teamName}
                        className={cx(
                          "min-w-0 truncate",
                          isUser ? "font-bold text-orange-bright" : "text-ink",
                        )}
                      >
                        {teamName}
                      </span>
                    </EventTeamButton>
                    <span className={cx("mt-0.5 block truncate text-[11px] leading-tight sm:hidden", placementTone)}>
                      {placementLabel}
                    </span>
                  </td>
                  {isQualifier ? (
                    <td className="display whitespace-nowrap py-1.5 text-center font-bold text-ink">
                      {rec ? T.record(rec.wins, rec.losses) : "-"}
                    </td>
                  ) : null}
                  {showPoints ? (
                    <td className="display py-1.5 text-right font-bold text-cyan">
                      {rowPoints > 0 ? rowPoints : "-"}
                    </td>
                  ) : null}
                  <td className="display py-1.5 text-right font-bold text-ink">
                    {rowPrize > 0 ? formatMoney(rowPrize, { compact: true }) : "-"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>
      )}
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

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M8 5.5v13l11-6.5Z" />
    </svg>
  );
}

function PauseGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
    </svg>
  );
}
