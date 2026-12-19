"use client";

/**
 * v2.3 friends league: the league once the teams are in, as a show in steps
 * (Miguel, 15/12: it runs itself, and the game between friends is the high
 * point). The teams revealed together; then each round, where everyone
 * watches their own series in the match viewer; then its results and the
 * table; then the next round, up to the champion.
 *
 * In a live room the show runs on the room's clock (`LeagueLive` passes
 * `broadcast`): every series of a round is a broadcast that plays at once on
 * every screen on it (Miguel, 17/12), and each screen opens its own series, or,
 * with none (a bye, knocked out), the one with the most friends in it. The
 * replay link moves the steps by hand. Results are `playLeague(setup,
 * entrants)`: the same on every screen. A round's results stay hidden until
 * its results step, except the series that have finished on air.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useCopy } from "@/content/copy";
import { encodeLeague } from "@/engine/league/leagueCode";
import {
  gameStartAt,
  gateToAnswer,
  seriesLive,
  seriesOverAt,
  STEP_VOTE,
  stepVotesNeeded,
  votesNeeded,
  type SeriesCtl,
  type SeriesLive,
} from "@/engine/league/leagueRoom";
import { leagueSeriesGoals, leagueViewerGame, liveSeriesScore } from "@/engine/league/leagueViewer";
import { LEAGUE } from "@/config/balance";
import { roomNow } from "@/lib/roomClock";
import { preloadViewerGame } from "@/components/match/viewer/viewerApi";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import {
  isRoundStep,
  leagueSteps,
  playLeague,
  playoffRoundName,
  revealedAt,
  roundSeries,
  tableOf,
  type LeagueResult,
  type LeagueSeries,
  type LeagueStep,
} from "@/engine/league/leagueSim";
import { finalPlacings, leagueLeaders, leaguePlayerLines, seatRoad } from "@/engine/league/leagueStats";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { Button } from "@/components/ui/Button";
import { TrophyIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { DuelMark, RulesStrip } from "@/components/duel/DuelParts";
import { Bracket, SeriesRow, StandingsTable, TeamField, TeamsList, seatName, useTeamViews } from "./LeagueParts";
import { GroupsBoard, LeadersBoard, PlacingsBoard, PlayersTable, StageTrack } from "./LeagueBoards";
import { CopyButtons, useCountdown } from "./LeagueLobby";
import { LeagueMatch, useRoomTick, type MatchBroadcast } from "./LeagueMatch";
import { LeagueShareSheet } from "./LeagueShareSheet";
import { clearLeagueHash, leagueUrl } from "./leagueNav";

export function useLeagueResult(setup: LeagueSetup, entrants: readonly LeagueEntrant[]): { result: LeagueResult; steps: LeagueStep[] } {
  return useMemo(() => {
    const result = playLeague(setup, entrants);
    return { result, steps: leagueSteps(result) };
  }, [setup, entrants]);
}

/**
 * The series a screen watches in a round: its own, or else the one with the
 * most friends in it (the first on a tie).
 */
export function featuredSeries(series: readonly LeagueSeries[], seats: readonly LeagueEntrant[], mine: number | null): LeagueSeries | null {
  if (!series.length) return null;
  const own = mine === null ? undefined : series.find((m) => m.a === mine || m.b === mine);
  if (own) return own;
  const humans = (m: LeagueSeries) => Number(!seats[m.a]?.bot) + Number(!seats[m.b]?.bot);
  return series.reduce((best, m) => (humans(m) > humans(best) ? m : best), series[0]);
}

/** The first game a screen plays in the next round after step `at` (its own series, else the featured one), for a preload. */
function nextRoundFirstGame(setup: LeagueSetup, result: LeagueResult, steps: readonly LeagueStep[], at: number, myId: string | null) {
  const me = myId ? result.seats.findIndex((s) => s.id === myId) : -1;
  const mine = me >= 0 ? me : null;
  for (let j = at + 1; j < steps.length; j++) {
    if (!isRoundStep(steps[j])) continue;
    const m = featuredSeries(roundSeries(result, steps[j]), result.seats, mine);
    return m ? (leagueViewerGame(setup, result.seats, m, 0, null)?.script ?? null) : null;
  }
  return null;
}

/** A live room's show: it runs on the room's clock and moves on by itself. */
export interface LeagueBroadcast {
  /** When the step moves on (room ms), or null (the champion). */
  dueAt: number | null;
  /** When the step began (room ms). */
  stepAt: number;
  /** The round's broadcasts, by series id. */
  live: Record<string, SeriesLive>;
  /** This screen's seat id. */
  me: string;
  /** Seats with the room open (replay votes count them). */
  online: ReadonlySet<string>;
  /** This screen steers every series (on its own: no organizer, or no live room). */
  steerAll: boolean;
  ctl(c: SeriesCtl): void;
  /** The organizer moves the room on now. */
  onSkip?: () => void;
}

export function LeagueShow({
  setup,
  result,
  steps,
  cursor,
  myId,
  broadcast,
  onMove,
  following,
  badge,
  footer,
}: {
  setup: LeagueSetup;
  result: LeagueResult;
  steps: LeagueStep[];
  cursor: number;
  /** This browser's seat id (null on a replay of someone else's league). */
  myId: string | null;
  /** A live room: the show runs on the room's clock. */
  broadcast?: LeagueBroadcast;
  /** Moves the steps by hand (the replay's viewer). */
  onMove?: (to: number) => void;
  /** The line for a friend who follows the organizer. */
  following?: string;
  badge?: ReactNode;
  /** Under the step (the organizer's follow link when the room is not live, a friend's way to carry on alone). */
  footer?: ReactNode;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const seats = result.seats;
  const views = useTeamViews(seats, setup.rules.mode);
  const me = myId ? seats.findIndex((s) => s.id === myId) : -1;
  const mine = me >= 0 ? me : null;
  const at = Math.max(0, Math.min(cursor, steps.length - 1));
  const step = steps[at];
  const shown = revealedAt(steps, at);
  const roundNames = result.playoffs.map((r) => L.stepRound[playoffRoundName(r.length * 2)] ?? "");
  const round = roundSeries(result, step);
  const featured = isRoundStep(step) ? featuredSeries(round, seats, mine) : null;
  const allSeries = useMemo(() => [...result.groupMatches, ...result.playoffs.flat()], [result]);
  // v2.3.4: the first game of this screen's next series, simulated ahead (see the preload below).
  const liveShow = broadcast !== undefined;
  const nextFirst = useMemo(() => (liveShow ? nextRoundFirstGame(setup, result, steps, at, myId) : null), [liveShow, setup, result, steps, at, myId]);
  // The players' lines over the series whose results are out (no spoilers), and the leaders and places.
  const playerLines = useMemo(
    () =>
      leaguePlayerLines(
        allSeries.filter((m) => (m.stage === "group" ? (m.matchday ?? 0) < shown.matchdays : (m.round ?? 0) < shown.playoffDecided)),
      ),
    [allSeries, shown.matchdays, shown.playoffDecided],
  );
  const leaders = useMemo(() => leagueLeaders(playerLines), [playerLines]);
  const placings = useMemo(() => finalPlacings(result), [result]);
  const left = useCountdown(broadcast?.dueAt ?? null);
  const roundOn = broadcast !== undefined && isRoundStep(step);
  const now = useRoomTick(roundOn, 1000);

  // Series this screen has watched to the end: their score shows before the round's results.
  const [seen, setSeen] = useState<ReadonlySet<string>>(() => new Set());
  const markSeen = (id: string) => setSeen((s) => (s.has(id) ? s : new Set([...s, id])));

  // A round series on air: where it stands on the room's clock.
  const inRound = (m: LeagueSeries) => roundOn && round.some((x) => x.id === m.id);
  // v2.3.7: the goals of the round's series, from the viewer's own timeline (worked out once per round).
  const roundGoals = useMemo(
    () => (roundOn ? new Map(roundSeries(result, steps[at]).map((m) => [m.id, leagueSeriesGoals(setup, result.seats, m)])) : null),
    [roundOn, result, steps, at, setup],
  );
  // Bots against bots no screen times: their score and state run on a guessed length (`liveSeriesScore`).
  const guessed = (m: LeagueSeries) => {
    const games = roundGoals?.get(m.id);
    if (!broadcast || !games || !seats[m.a]?.bot || !seats[m.b]?.bot) return null;
    const lv = seriesLive(broadcast, m.id);
    if (lv.ends.some((e) => e !== null && e !== undefined)) return null;
    return liveSeriesScore(games, lv, broadcast.stepAt, now, true);
  };
  const airOf = (m: LeagueSeries): { game: number; started: boolean; over: boolean } => {
    const guess = guessed(m);
    if (guess) return { game: guess.game, started: guess.started, over: guess.over };
    const lv = seriesLive({ live: broadcast?.live ?? {} }, m.id);
    const stepAt = broadcast?.stepAt ?? 0;
    const games = m.series.games.length;
    let game = 0;
    while (game + 1 < games && gameStartAt(lv, game + 1, stepAt) <= now) game++;
    const timed = m.series.games.every((_, g) => lv.ends[g] !== null && lv.ends[g] !== undefined);
    return { game, started: now >= gameStartAt(lv, 0, stepAt), over: timed && now >= seriesOverAt(lv, games, stepAt) };
  };

  // The series open on this screen. A new step opens the screen's own series of the round (live rooms), or the
  // one with the most friends in it, once: closing it does not bring it back.
  const autoId = broadcast && featured ? featured.id : null;
  const [open, setOpen] = useState<{ at: number; id: string | null }>({ at: -1, id: null });
  const [shareOpen, setShareOpen] = useState(false);
  if (open.at !== at) setOpen({ at, id: autoId });
  const openId = open.at === at ? open.id : autoId;
  const openSeries = openId ? allSeries.find((m) => m.id === openId) : undefined;

  // Each step, and the way back from a series, starts at the top of the page.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [at, openId]);

  const stepLabel = (st: LeagueStep): string =>
    st.kind === "reveal"
      ? L.stepReveal
      : st.kind === "matchday"
        ? L.stepMatchday(st.index + 1)
        : st.kind === "table"
          ? L.stepAfter(L.stepMatchday(st.index + 1))
          : st.kind === "playoff"
            ? (L.stepRound[st.name] ?? "")
            : st.kind === "bracket"
              ? L.stepAfter(L.stepRound[st.name] ?? "")
              : L.stepChampion;

  const seriesLabel = (m: LeagueSeries): string => {
    if (m.stage === "playoff") return roundNames[m.round ?? 0] ?? "";
    const group = result.groups.length > 1 ? ` · ${L.groupName(m.group ?? 0)}` : "";
    return `${L.stepMatchday((m.matchday ?? 0) + 1)}${group}`;
  };
  const decided = (m: LeagueSeries): boolean =>
    seen.has(m.id) ||
    (inRound(m) && airOf(m).over) ||
    (m.stage === "group" ? (m.matchday ?? 0) < shown.matchdays : (m.round ?? 0) < shown.playoffDecided);

  const watch = (m: LeagueSeries) => {
    sfx.click();
    setOpen({ at, id: m.id });
  };
  const closeMatch = () => setOpen({ at, id: null });

  // v2.3.7 (Miguel, 19/12: "whoever finishes first waits"): the series this screen opened by itself, once over,
  // goes back to the round after a moment, where the series still on air play on as scores.
  const autoBack = (id: string) => {
    if (!roundOn || id !== autoId) return;
    window.setTimeout(() => setOpen((o) => (o.at === at && o.id === id ? { at, id: null } : o)), LEAGUE.show.backToRoundMs);
  };


  // A round series' broadcast as its screen sees it: who steers it, and the controls' way to the room.
  const broadcastOf = (m: LeagueSeries): MatchBroadcast | undefined => {
    if (!broadcast || !inRound(m)) return undefined;
    const humans = [seats[m.a], seats[m.b]].filter((s) => s && !s.bot);
    const players = humans.map((s) => s.id);
    return {
      stepAt: broadcast.stepAt,
      live: seriesLive(broadcast, m.id),
      canSteer: broadcast.steerAll || players.includes(broadcast.me),
      steerNames: humans.map((s) => s.name),
      needed: broadcast.steerAll ? 1 : votesNeeded(players, [...broadcast.online]),
      me: broadcast.me,
      ctl: (c) => broadcast.ctl({ ...c, step: cursor, series: m.id }),
    };
  };

  // v2.3.4 (Miguel, 18/12: long waits between series): the first game of this screen's next series, simulated
  // ahead. During the results, the table or the reveal it starts at once; with a series on screen, behind its
  // last game (`after`).
  const roundStep = isRoundStep(step);
  useEffect(() => {
    if (nextFirst && !openId && !roundStep) preloadViewerGame(nextFirst);
  }, [nextFirst, openId, roundStep]);

  // v2.3.4: a game waits for the screens of its friends with the room open. This screen's own series, when it is
  // not on screen (closed to watch another one, or the tables), says "do not wait for me" for the game it may.
  const ownId = liveShow && roundStep && mine !== null ? (round.find((m) => m.a === mine || m.b === mine)?.id ?? null) : null;
  const bcRef = useRef(broadcast);
  useEffect(() => {
    bcRef.current = broadcast;
  });
  useEffect(() => {
    if (!ownId || openId === ownId) return;
    const own = allSeries.find((m) => m.id === ownId);
    if (!own) return;
    let told = "";
    const tell = () => {
      const b = bcRef.current;
      if (!b) return;
      const g = gateToAnswer(seriesLive(b, ownId), own.series.games.length, roomNow());
      if (g === null) return;
      // Once per game, again every few seconds while its gate stays closed (a message can be lost).
      const key = `${g}:${Math.floor(roomNow() / 4000)}`;
      if (key === told) return;
      told = key;
      b.ctl({ k: "loaded", g, step: cursor, series: ownId });
    };
    tell();
    const t = window.setInterval(tell, 1000);
    return () => window.clearInterval(t);
  }, [ownId, openId, allSeries, cursor]);

  if (openSeries) {
    return (
      <LeagueMatch
        key={openSeries.id}
        setup={setup}
        seats={seats}
        views={views}
        match={openSeries}
        label={seriesLabel(openSeries)}
        me={mine}
        spoilerFree={!decided(openSeries)}
        broadcast={broadcastOf(openSeries)}
        onDone={() => {
          markSeen(openSeries.id);
          autoBack(openSeries.id);
        }}
        onClose={closeMatch}
        backSoon={roundOn && openSeries.id === autoId}
        after={nextFirst}
      />
    );
  }

  // Tables as of the matchdays whose results are out.
  const tablesNow = result.groups.map((g, gi) =>
    tableOf(
      setup.rules.seed,
      g,
      result.groupMatches.filter((m) => m.group === gi && (m.matchday ?? 0) < shown.matchdays),
    ),
  );
  const qualify = result.plan.playoffTeams ? Math.floor(result.plan.playoffTeams / Math.max(1, result.groups.length)) : 1;
  const next = at + 1 < steps.length ? steps[at + 1] : null;
  // v2.3.5 (Miguel, 18/12): the teams and the results (fixed waits) can be skipped by a vote of the room.
  const stepVote =
    broadcast && next && mine !== null && (step.kind === "reveal" || step.kind === "table" || step.kind === "bracket")
      ? (() => {
          const ids = seriesLive(broadcast, STEP_VOTE).votes.next ?? [];
          return { ids, mine: ids.includes(broadcast.me), need: stepVotesNeeded(result, [...broadcast.online]) };
        })()
      : null;
  const championSeat = result.champion;
  const champion = step.kind === "champion" ? championSeat : null;

  // The league's stages, and where this step sits in them.
  const hasGroups = result.groups.length > 0;
  const stages = [L.stageTeams, ...(hasGroups ? [L.stageGroups] : []), ...roundNames, L.stepChampion];
  const stageAt =
    step.kind === "reveal"
      ? 0
      : step.kind === "matchday" || step.kind === "table"
        ? 1
        : step.kind === "playoff" || step.kind === "bracket"
          ? (hasGroups ? 2 : 1) + step.round
          : stages.length - 1;

  // The line under the step's title: what happens next, and when.
  const status = broadcast
    ? isRoundStep(step)
      ? L.roundLiveLine
      : left !== null && next
        ? L.nextIn(stepLabel(next), left)
        : null
    : L.stepOf(at + 1, steps.length);

  const header = (
    <Panel strong className="p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="kicker flex flex-wrap items-center gap-2">
            <span className="truncate">{setup.name}</span>
            {badge}
          </p>
          <h1 className="display mt-1 text-3xl font-bold leading-none text-ink sm:text-4xl">{stepLabel(step)}</h1>
          {status ? (
            <p className="mt-2 text-sm text-sub tabular-nums" aria-live="polite">
              {status}
            </p>
          ) : null}
        </div>
        {onMove ? (
          <div className="flex flex-wrap items-center gap-2">
            {at > 0 ? (
              <Button variant="ghost" size="sm" onClick={() => onMove(at - 1)}>
                {L.back}
              </Button>
            ) : null}
            {next ? (
              <Button
                variant="primary"
                onClick={() => {
                  sfx.start();
                  onMove(at + 1);
                }}
              >
                {L.next(stepLabel(next))}
              </Button>
            ) : null}
          </div>
        ) : stepVote ? (
          <div className="flex max-w-xs flex-col items-end gap-1.5 text-right">
            <Button
              variant="secondary"
              size="sm"
              aria-pressed={stepVote.mine}
              disabled={stepVote.mine}
              onClick={() => broadcast?.ctl({ k: "next", step: cursor, series: STEP_VOTE })}
              className="min-h-11"
            >
              {L.skipStep}
              {stepVote.need > 1 ? <span className="ml-1.5 tabular-nums opacity-80">{L.votes(stepVote.ids.length, stepVote.need)}</span> : null}
            </Button>
            {following ? <p className="text-sm text-sub">{following}</p> : null}
          </div>
        ) : broadcast?.onSkip && next ? (
          <Button variant="ghost" size="sm" onClick={broadcast.onSkip}>
            {isRoundStep(step) ? L.skipWait : L.next(stepLabel(next))}
          </Button>
        ) : following ? (
          <p className="max-w-xs text-sm text-sub">{following}</p>
        ) : null}
      </div>
      <div className="mt-4">
        <StageTrack stages={stages} current={stageAt} />
      </div>
    </Panel>
  );

  // The group tables: side by side under the step, one under the other in a side column.
  const tables = (stacked: boolean) => (
    <div className={cx("grid gap-4", !stacked && tablesNow.length > 1 && "lg:grid-cols-2")}>
      {tablesNow.map((rows, gi) => (
        <section key={gi} className="panel min-w-0 rounded-[12px] p-4 sm:p-5">
          <StandingsTable
            title={result.groups.length > 1 ? L.groupName(gi) : L.tableTitle}
            rows={rows}
            seats={seats}
            views={views}
            qualify={qualify}
            me={mine}
          />
        </section>
      ))}
    </div>
  );
  const bracket = (
    <Panel className="p-4 sm:p-5">
      <h2 className="card-title mb-3">{L.bracketTitle}</h2>
      <Bracket
        rounds={result.playoffs}
        known={shown.playoffKnown}
        decided={shown.playoffDecided}
        names={roundNames}
        seats={seats}
        views={views}
        me={mine}
        onWatch={watch}
        watching={null}
        champion={champion}
      />
    </Panel>
  );
  const leadersBoard = leaders.goals || leaders.mvp ? <LeadersBoard leaders={leaders} seats={seats} /> : null;
  // Where a series of the live round stands: the game on air, or finished.
  const onAir = (m: LeagueSeries): boolean => inRound(m) && airOf(m).started && !airOf(m).over;
  // v2.3.7: a series on air as its score so far (the games won, and the goals of the game on now).
  const liveOf = (m: LeagueSeries) => {
    const games = roundGoals?.get(m.id);
    if (!broadcast || !games || !onAir(m)) return null;
    return guessed(m) ?? liveSeriesScore(games, seriesLive(broadcast, m.id), broadcast.stepAt, now);
  };
  const noteOf = (m: LeagueSeries): string | undefined => {
    if (!inRound(m)) return undefined;
    const a = airOf(m);
    if (a.over) return L.seriesDoneNote;
    if (!a.started) return L.seriesNextNote(1);
    const lv = liveOf(m);
    return lv?.goals && m.bestOf > 1 ? L.liveGameNote(lv.game + 1, lv.goals[0], lv.goals[1]) : L.seriesLiveNote(a.game + 1);
  };
  const row = (m: LeagueSeries, live: boolean) => {
    const lv = live ? liveOf(m) : null;
    // A single game shows its goals; a longer series its games won (the goals of the game on now in the note).
    const liveScore = lv ? (m.bestOf === 1 ? lv.goals : lv.wins) : null;
    return (
      <SeriesRow
        key={m.id}
        match={m}
        seats={seats}
        views={views}
        me={mine}
        onWatch={watch}
        hidden={live ? !decided(m) : false}
        note={live ? noteOf(m) : undefined}
        live={live && onAir(m)}
        liveScore={liveScore}
      />
    );
  };

  let focal: ReactNode = null;
  if (step.kind === "reveal") {
    // The groups on the left, wide; the teams on the right, yours on the field (Miguel, 18/12: less scroll).
    const others = seats.map((_, i) => i).filter((i) => i !== mine);
    focal = (
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
        <div className="min-w-0 space-y-5">
          {result.groups.length ? (
            <section>
              <h2 className="card-title mb-3">{L.groupsTitle}</h2>
              <GroupsBoard groups={result.groups} seats={seats} views={views} me={mine} />
            </section>
          ) : (
            bracket
          )}
        </div>
        <div className="min-w-0 space-y-5">
          {mine !== null ? (
            <Panel strong className="border-orange p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-3">
                <DuelMark view={views[mine]} name={seatName(seats, mine)} size="md" />
                <h2 className="display min-w-0 flex-1 truncate text-xl font-semibold text-ink">{seatName(seats, mine)}</h2>
                {views[mine] ? <span className="display text-2xl font-bold tabular-nums text-ink">{views[mine]!.overall}</span> : null}
              </div>
              <TeamField team={seats[mine].team} setup={setup} showOverall />
            </Panel>
          ) : null}
          <TeamsList seats={seats} views={views} order={others} mine={mine} title={L.teamsTitle} setup={setup} showOverall />
        </div>
      </div>
    );
  } else if (isRoundStep(step)) {
    const own = mine === null ? null : (round.find((m) => m.a === mine || m.b === mine) ?? null);
    const groupsOf = step.kind === "matchday" && result.groups.length > 1 ? result.groups.map((_, gi) => round.filter((m) => m.group === gi)) : [round];
    const side = step.kind === "playoff" ? null : shown.matchdays > 0 ? tables(true) : null;
    focal = (
      <div className="space-y-5">
        <div className={cx("grid gap-5", side && "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]")}>
          <div className="min-w-0 space-y-5">
            {own ? (
              <Panel strong className={cx("p-4 sm:p-5", onAir(own) && "border-blue-bright")}>
                <h2 className="card-title mb-1">{L.yourSeries}</h2>
                {row(own, true)}
              </Panel>
            ) : mine !== null ? (
              <p className="text-sm text-sub">{L.noSeries}</p>
            ) : null}
            <Panel className="p-4 sm:p-5">
              <h2 className="card-title mb-1">{L.roundTitle}</h2>
              {groupsOf.map((rows, gi) =>
                rows.length ? (
                  <div key={gi} className={cx(gi > 0 && "mt-4")}>
                    {groupsOf.length > 1 ? <p className="kicker mb-1 mt-2 text-faint">{L.groupName(gi)}</p> : null}
                    {rows.map((m) => row(m, true))}
                  </div>
                ) : null,
              )}
            </Panel>
          </div>
          {side ? <div className="min-w-0">{side}</div> : null}
        </div>
        {step.kind === "playoff" ? bracket : null}
      </div>
    );
  } else if (step.kind === "table") {
    const day = result.groupMatches.filter((m) => m.matchday === step.index);
    focal = (
      <div className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
          <div className="min-w-0 lg:order-1">{tables(true)}</div>
          <Panel className="p-4 sm:p-5 lg:order-2">
            <h2 className="card-title mb-1">{L.resultsTitle}</h2>
            {result.groups.map((_, gi) => {
              const rows = day.filter((m) => m.group === gi);
              if (!rows.length) return null;
              return (
                <div key={gi} className={cx(gi > 0 && "mt-4")}>
                  {result.groups.length > 1 ? <p className="kicker mb-1 mt-2 text-faint">{L.groupName(gi)}</p> : null}
                  {rows.map((m) => row(m, false))}
                </div>
              );
            })}
          </Panel>
        </div>
        {leadersBoard}
      </div>
    );
  } else if (step.kind === "bracket") {
    focal = (
      <div className="space-y-5">
        {bracket}
        {leadersBoard}
      </div>
    );
  } else if (championSeat !== null) {
    const final = result.playoffs.length ? result.playoffs[result.playoffs.length - 1][0] : null;
    const mvp = final?.series.box.mvp ?? null;
    const mvpName = mvp ? final?.series.sides[mvp.side].playerNames[mvp.playerIdx] : null;
    const view = views[championSeat];
    const replayUrl = leagueUrl("v", encodeLeague(setup, seats));
    const finalScore = final ? (final.winner === final.a ? final.score : ([final.score[1], final.score[0]] as [number, number])) : null;
    // The champion's road (Miguel, 18/12: "under the champion there is room for the bracket, the final or stats").
    const road = seatRoad(result, championSeat);
    const finalGames = final ? final.series.games.map((g) => (final.winner === final.a ? g.final : ([g.final[1], g.final[0]] as [number, number]))) : [];
    focal = (
      <div className="space-y-5">
        {/* The champion (Miguel, 18/12: the team on the field, a hero worth a screenshot). */}
        <Panel strong glow="orange" className="relative overflow-hidden p-0 rise-in">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{ background: "radial-gradient(60% 80% at 18% 0%, rgba(255,138,61,0.16), transparent 70%)" }}
            aria-hidden
          />
          <div className="relative grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div className="flex flex-col justify-between gap-6 p-5 sm:p-8">
              <div>
                <p className="kicker flex items-center gap-2 text-orange-bright">
                  <TrophyIcon className="h-5 w-5" />
                  {L.championTitle}
                </p>
                <div className="mt-5 flex items-center gap-4">
                  <DuelMark view={view} name={seatName(seats, championSeat)} size="lg" />
                  <h2 className="display min-w-0 break-words text-5xl font-bold leading-[0.95] text-ink sm:text-7xl">{seatName(seats, championSeat)}</h2>
                </div>
                <p className="mt-4 text-sub">{setup.name}</p>
              </div>
              {road.length ? (
                <div>
                  <p className="kicker text-faint">{L.roadTitle}</p>
                  <ol className="mt-2 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-white/[0.015]">
                    {road.map((m) => {
                      const opp = m.a === championSeat ? m.b : m.a;
                      const won = m.winner === championSeat;
                      const sc = m.a === championSeat ? m.score : [m.score[1], m.score[0]];
                      const stage = m.stage === "group" ? (result.groups.length > 1 ? L.groupName(m.group ?? 0) : L.stageGroups) : (roundNames[m.round ?? 0] ?? "");
                      return (
                        <li key={m.id} className="grid grid-cols-[6rem_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2">
                          <span className="kicker truncate text-faint">{stage}</span>
                          <span className="flex min-w-0 items-center gap-2">
                            <DuelMark view={views[opp]} name={seatName(seats, opp)} size="md" />
                            <span className="display truncate text-[15px] font-semibold text-ink">{seatName(seats, opp)}</span>
                          </span>
                          <span className={cx("display text-[15px] font-semibold tabular-nums", won ? "text-good" : "text-bad")}>
                            {won ? L.roadWin : L.roadLoss} {`${sc[0]}-${sc[1]}`}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                  {finalGames.length > 1 ? (
                    <p className="mt-2 text-xs text-faint">
                      {L.finalGames}: <span className="tabular-nums text-sub">{finalGames.map((g) => `${g[0]}-${g[1]}`).join(" · ")}</span>
                    </p>
                  ) : null}
                </div>
              ) : null}
              {/* The final as three figures: the score, the runner-up, the final's best player. */}
              <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-[12px] border border-line bg-line">
                {final && finalScore ? (
                  <div className="bg-surface p-3 sm:p-4">
                    <dt className="kicker text-faint">{roundNames[roundNames.length - 1]}</dt>
                    <dd className="display mt-1 text-3xl font-bold leading-none tabular-nums text-ink sm:text-4xl">{`${finalScore[0]}-${finalScore[1]}`}</dd>
                  </div>
                ) : null}
                {result.runnerUp !== null ? (
                  <div className="min-w-0 bg-surface p-3 sm:p-4">
                    <dt className="kicker text-faint">{L.runnerUp}</dt>
                    <dd className="display mt-1.5 truncate text-[17px] font-semibold text-ink">{seatName(seats, result.runnerUp)}</dd>
                  </div>
                ) : null}
                {mvpName ? (
                  <div className="min-w-0 bg-surface p-3 sm:p-4">
                    <dt className="kicker text-faint">{L.finalMvp}</dt>
                    <dd className="display mt-1.5 truncate text-[17px] font-semibold text-ink">{mvpName}</dd>
                  </div>
                ) : null}
              </dl>
              <Button variant="primary" onClick={() => setShareOpen(true)} className="w-full">
                {L.shareResult}
              </Button>
            </div>
            <div className="border-t border-line bg-white/[0.015] p-3 sm:p-6 lg:border-l lg:border-t-0">
              <TeamField team={seats[championSeat].team} setup={setup} showOverall />
            </div>
          </div>
        </Panel>
        <LeagueShareSheet open={shareOpen} onClose={() => setShareOpen(false)} result={result} setup={setup} seats={seats} mine={mine} />
        {leadersBoard}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <PlacingsBoard placings={placings} seats={seats} views={views} me={mine} />
          <PlayersTable lines={playerLines} seats={seats} me={mine} />
        </div>
        {result.playoffs.length ? bracket : null}
        <Panel className="p-4 sm:p-5">
          <h2 className="card-title">{L.shareLeague}</h2>
          <p className="mt-1 text-sm text-sub">{L.shareLeagueLine}</p>
          <CopyButtons url={replayUrl} shareText={`${setup.name}: ${L.championLine(seatName(seats, championSeat))}`} />
          <div className="mt-4 border-t border-line pt-4">
            <Button variant="secondary" size="sm" onClick={() => clearLeagueHash()}>
              {L.newLeague}
            </Button>
          </div>
        </Panel>
      </div>
    );
  }

  // The rest of the league so far, under the step.
  const showTables = step.kind !== "table" && step.kind !== "champion" && !(isRoundStep(step) && step.kind === "matchday") && hasGroups && shown.matchdays > 0;
  const showBracket = step.kind !== "bracket" && step.kind !== "playoff" && step.kind !== "champion" && shown.playoffKnown > 0;
  const showTeams = step.kind !== "reveal" && step.kind !== "champion";

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-10">
      {header}
      <div key={at} className="rise-in">
        {focal}
      </div>
      {footer}
      {showBracket ? bracket : null}
      {showTables ? tables(false) : null}
      {showTeams ? (
        <TeamsList seats={seats} views={views} order={seats.map((_, i) => i)} mine={mine} title={L.teamsTitle} setup={setup} showOverall grid />
      ) : null}
      <RulesStrip rules={setup.rules} />
      <p className="text-xs text-faint">{L.exhibition}</p>
    </div>
  );
}

/** The teams as rows: the mark, the name, the players, the overall. */
