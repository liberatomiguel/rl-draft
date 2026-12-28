"use client";

/**
 * rc9 MATCHDAY (R240-R247, DESIGN-DECISIONS #233-#238): the user's series when
 * the career is set to Manage. It replaces the slice-5 desk (a choice screen
 * per game). Three moments, one board:
 *
 *  1. THE PLAN: the matchup (both crests, names and ratings), the opponent
 *     read in one line, three directives with the coach's call preselected
 *     (approach, risk, who to shut down), each with its trade-off; one button
 *     that plays the series and one that skips to the result.
 *  2. LIVE: every game on the clock (components/match/LiveGameView), one after
 *     the other, with no stop between them (Miguel, 27/11). The coach makes
 *     the calls at each break. The Timeout button is always there: pressed,
 *     it is called at the next break (and can be taken back until then).
 *  3. THE END: the matchup and the series score, the games one by one, one
 *     line on what the plan did (from the engine's own log), the players'
 *     numbers, Continue.
 *
 * rc4 F2 (R375–R380): the moments only move forward (seriesRoomModel.ts). A
 * skip, from the plan or live, lands on this series' end, which goes on by
 * itself after MATCH_LIVE.skipEndHoldMs; Continue plays the day on to the next
 * series' plan or the day's result in one write (continueUserSeriesFlow). A
 * reload reopens the game that was on screen, from its kickoff.
 *
 * Every rule lives in the flow and the engine (careerFlow rc9 block,
 * matchdaySeries): a series watched, skipped or left to the coach with the
 * same choices plays the same games (careerMatchday.rc9.test.ts).
 */

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { CAREER_MATCHDAY, FEATURES, MATCH_LIVE, MATCH_VIEWER } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { buildGameBoxScore, buildSeriesBoxScore } from "@/engine/career/boxScore";
import { coachPlanFor, coachQualityOf, kickoffFor, markValue, shownStyle, styleValue } from "@/engine/career/matchday";
import { planReport } from "@/engine/career/matchdaySeries";
import { buildGameTimeline } from "@/engine/career/matchTimeline";
import { PLAY_STYLES, styleBeats } from "@/engine/career/styles";
import type { CareerSave, MatchView } from "@/engine/career/types";
import { isSeriesOver } from "@/engine/match";
import type { KickoffPlan, PlayStyleId, SeriesPlan, SeriesResult, TournamentTeam } from "@/engine/types";
import { cx } from "@/lib/util";
import { matchViewOf, pendingUserSeriesOf, userSeriesTeamsOf } from "@/store/careerFlow";
import { clubSeriesBriefOf, coachReadOf } from "@/store/clubPrepFlow";
import type { CoachSuggestion } from "@/engine/career/clubPrep";
import { useCareerStore } from "@/store/careerStore";
import { OrgMark } from "@/components/career/OrgMark";
import { LiveGameView, type LiveLabels } from "@/components/match/LiveGameView";
import type { LiveLine } from "@/components/match/liveModel";
import { loadMatchViewer, preloadViewerGame, viewerSupported, type RlBox } from "@/components/match/viewer/viewerApi";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ShieldIcon, TargetIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { planLine } from "./planLine";
import { EdgeMeter, FitBar, KICKOFFS, PitchLine, PlanCard, PlanSection, RiskRange, StyleWheel } from "./PlanBoard";
import { ClubBriefDossier, ClubBriefStakes, TalkCards } from "./ClubBrief";
// rc4 F2 (R377–R379): the room's moments and the viewer's cursor, as plain functions.
import { initialWatched, readSeriesCursor, roomMomentOf, seriesCursorKey, whistlesSeen, writeSeriesCursor } from "./seriesRoomModel";
import { SeriesBroadcast, SeriesPips } from "./SeriesBroadcast";
import { nextViewerScript, partialSeries, viewerScriptOfGame } from "./viewerPreview";

const noSubscribe = () => () => {};


type Desk = ReturnType<typeof useCareerCopy>["seriesDesk"];

/** v2.3.13 (R452): the way out of the event from its series room (plan and end), with the day's own label. */
export interface SimRest {
  label: string;
  run: () => void;
}

export function SeriesRoom({
  save,
  label,
  onStart,
  onContinue,
  simRest,
}: {
  save: CareerSave;
  /** The round's label ("Playoffs · Best of 5"). */
  label: string;
  /** Before the first game is played (the screen marks the round as watched here). */
  onStart: () => void;
  /** After the end: play the round on. */
  onContinue: () => void;
  simRest: SimRest;
}) {
  const D = useCareerCopy().seriesDesk;
  const us = pendingUserSeriesOf(save);
  const teams = userSeriesTeamsOf(save);
  if (!us || !teams || !us.state.matchday) return null;
  // rc4 F2: one room per series of one event (a round key repeats from event to event).
  return <Room key={`${save.activeEvent?.def.id}:${us.roundKey}`} save={save} D={D} label={label} onStart={onStart} onContinue={onContinue} simRest={simRest} />;
}

function Room({
  save,
  D,
  label,
  onStart,
  onContinue,
  simRest,
}: {
  save: CareerSave;
  D: Desk;
  label: string;
  onStart: () => void;
  onContinue: () => void;
  simRest: SimRest;
}) {
  const C = useCareerCopy();
  // rc4 F2 (R378): the whistles this viewer has seen, kept per series for the session, so a reload
  // or a trip to HQ reopens the room on the game that was on screen, from its kickoff, or on its
  // end (a new tab counts every game played as seen). The save says what was played; this, what was shown.
  const cursorKey = seriesCursorKey(save.careerSeed, save.activeEvent!.def.id, pendingUserSeriesOf(save)!.roundKey);
  const [watched, setWatched] = useState(() => initialWatched(readSeriesCursor(cursorKey), pendingUserSeriesOf(save)!.state.games.length));
  const setPlan = useCareerStore((s) => s.setSeriesPlan);
  const playNext = useCareerStore((s) => s.playSeriesNext);
  const callTimeout = useCareerStore((s) => s.seriesTimeout);
  const delegate = useCareerStore((s) => s.delegateSeries);
  const adjust = useCareerStore((s) => s.seriesAdjust);
  const sub = useCareerStore((s) => s.seriesSub);
  const [speed, setSpeed] = useState<number>(1);
  /** rc.3 (R353): the finished game's board stays while the coach's read is on screen. */
  const [linger, setLinger] = useState(false);
  // v2.2.16 the match viewer: "highlights" / "full" show the series in it (the match center when it cannot run here).
  const view = matchViewOf(save);
  // v2.3.0: the WebGL2 probe (a canvas and a context) runs only when a view uses the viewer.
  const supported = useSyncExternalStore(noSubscribe, () => view !== "off" && viewerSupported(), () => false);
  const [viewerFailed, setViewerFailed] = useState(false);
  const inViewer = view !== "off" && supported && !viewerFailed;
  /** The viewer's box of each game watched to its end in it (the end's points). */
  const [boxes, setBoxes] = useState<Record<number, RlBox>>({});
  const [paused, setPaused] = useState(false);
  const [skipIdx, setSkipIdx] = useState<number | null>(null);
  /** The Timeout button: called for the next break. */
  const [queued, setQueued] = useState(false);
  const playedRef = useRef<number>(-1);

  const us = pendingUserSeriesOf(save)!;
  const { teamA, teamB } = userSeriesTeamsOf(save)!;
  const state = us.state;
  const md = state.matchday!;
  const side = us.userSide;
  const me = side === "a" ? teamA : teamB;
  const opp = side === "a" ? teamB : teamA;
  const played = state.games.length;
  const over = isSeriesOver(state);
  const bestOf = state.target * 2 - 1;
  const t = save.activeEvent!.tournament;
  // The box score reads the event's own teams (the reveal does too), so both agree.
  const boxSides = { a: t.teams[state.teamAId], b: t.teams[state.teamBId] };
  // rc4 integration: no manual useMemo here. With F2's room the React Compiler could not keep it
  // (react-hooks/preserve-manual-memoization) and skipped the whole component; it memoizes this itself.
  const series = partialSeries(teamA, teamB, state.games, [state.winsA, state.winsB]);
  const spent = side === "a" ? md.timeoutA : md.timeoutB;
  // rc4 F2 (R377): the moment comes from the save's games and the whistles seen, nothing else.
  const moment = roomMomentOf(played, over, watched);
  useEffect(() => writeSeriesCursor(cursorKey, whistlesSeen(watched, linger, played)), [cursorKey, watched, linger, played]);
  // rc4 F2 (R380): each step opens on the room's head (the matchup, the live board, the result),
  // never mid-card where the last step was scrolled, so its one action is where the last one was.
  const headRef = useRef<HTMLDivElement>(null);
  const step = moment === "plan" || moment === "end" ? moment : "live";
  useEffect(() => {
    const el = headRef.current;
    if (!el) return;
    const margin = Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (el.getBoundingClientRect().top < margin) el.scrollIntoView({ block: "start" });
  }, [step]);

  // The break: once the game on screen is over, the next one is played, with
  // the timeout first when it was called. No stop.
  const atBreak = moment === "break";
  useEffect(() => {
    if (!atBreak || playedRef.current === played) return;
    playedRef.current = played;
    if (queued && !spent) callTimeout();
    setQueued(false);
    playNext();
  }, [atBreak, played, queued, spent, callTimeout, playNext]);

  // rc.3 club era (SPEC-PYRAMID §3.6, R353): the coach's read after the game on screen —
  // read from the engine's state after that game, shown only once its final whistle has
  // gone (never a spoiler), as one-click chips in the controls. The board lingers a
  // little and the next game starts on its own: no stop, nothing to answer.
  const read = useMemo<CoachSuggestion[]>(() => (watched + 1 === played ? coachReadOf(save) : []), [save, watched, played]);
  const shown = read.filter((r) => !(r.kind === "timeout" && (queued || spent)));
  useEffect(() => {
    if (!linger || paused) return;
    const id = setTimeout(() => {
      setLinger(false);
      setWatched((w) => w + 1);
    }, MATCH_LIVE.coachReadHoldMs);
    return () => clearTimeout(id);
  }, [linger, paused]);

  // rc.6 (the viewer's waits): the game after the one on screen is simulated while this one is watched, as
  // the break will play it (a timeout queued now included); a call made later only means it is done again.
  const nextIdx = watched + 1;
  const nextNeeded = inViewer && moment === "live" && (nextIdx < played || !over);
  useEffect(() => {
    if (!nextNeeded) return;
    const id = setTimeout(() => {
      const script = nextIdx < played ? viewerScriptOfGame(save, nextIdx) : nextViewerScript(save, { timeout: queued && !spent });
      if (script) preloadViewerGame(script);
    }, MATCH_VIEWER.preloadAfterMs);
    return () => clearTimeout(id);
  }, [nextNeeded, nextIdx, played, save, queued, spent]);

  // rc4 F2 (R377): a skip, from the plan or live, lands on this series' end, which holds a
  // moment and goes on by itself (one click to skip, #233); a series watched to its end waits
  // for Continue. A reload on the end waits too.
  const [skipped, setSkipped] = useState(false);
  const continueRef = useRef(onContinue);
  useEffect(() => {
    continueRef.current = onContinue;
  }, [onContinue]);
  useEffect(() => {
    if (moment !== "end" || !skipped) return;
    const id = setTimeout(() => continueRef.current(), MATCH_LIVE.skipEndHoldMs);
    return () => clearTimeout(id);
  }, [moment, skipped]);

  const marks = {
    a: <OrgMark save={save} orgRef={state.teamAId} size="lg" />,
    b: <OrgMark save={save} orgRef={state.teamBId} size="lg" />,
  };

  if (moment === "plan") {
    return (
      <div ref={headRef} className="scroll-mt-28 sm:scroll-mt-40">
        <PlanStep
          save={save}
          D={D}
          label={label}
          me={me}
          opp={opp}
          meMark={side === "a" ? marks.a : marks.b}
          oppMark={side === "a" ? marks.b : marks.a}
          oppPlan={side === "a" ? md.planB : md.planA}
          current={side === "a" ? md.planA : md.planB}
          seed={us.seed}
          view={view}
          simRest={simRest}
          onPlay={(plan) => {
            onStart();
            setPlan(plan);
            playNext();
          }}
          onSkip={(plan) => {
            onStart();
            setPlan(plan);
            // rc4 F2 (R377): the coach plays it out with this plan and the room lands on this
            // series' end, the same end a played series reaches (never a game, never the event's reveal).
            setSkipped(true);
            delegate();
            setWatched(Number.MAX_SAFE_INTEGER);
          }}
        />
      </div>
    );
  }

  const myWins = side === "a" ? state.winsA : state.winsB;
  const oppWins = side === "a" ? state.winsB : state.winsA;
  const ended = moment === "end";
  // The head shows the games on screen so far, never one the engine has played but the view has not.
  // While the coach's read lingers (R353), the finished game's whistle has gone: it counts.
  const seen = state.games.slice(0, Math.min(watched + (linger ? 1 : 0), played));
  const seenMine = seen.filter((g) => g.winnerTeamId === me.id).length;
  const seenTheirs = seen.length - seenMine;
  const B = C.boxScore;
  const labels: LiveLabels = {
    game: D.gameOf(Math.min(watched + 1, played), bestOf),
    overtime: C.event.overtime,
    final: D.final,
    strip: D.strip,
    goals: B.goals,
    assists: B.assists,
    shots: B.shots,
    saves: B.saves,
    score: B.score,
    player: B.player,
    clock: D.clock,
    goalLine: D.goalLine,
    noGoalsYet: D.noGoalsYet,
  };

  if (inViewer && !ended) {
    return (
      <div ref={headRef} className="scroll-mt-28 sm:scroll-mt-40">
      <SeriesBroadcast
        save={save}
        label={label}
        mode={view}
        series={series}
        gameIdx={Math.min(watched, played)}
        roundKey={us.roundKey}
        teamA={teamA}
        teamB={teamB}
        side={side}
        planA={md.planA}
        planB={md.planB}
        crests={{
          me: <OrgMark save={save} orgRef={me.id} size="md" />,
          opp: <OrgMark save={save} orgRef={opp.id} size="md" />,
        }}
        bestOf={bestOf}
        seen={[seenMine, seenTheirs]}
        target={state.target}
        timeout={spent ? "used" : queued ? "called" : "ready"}
        onTimeout={() => setQueued((q) => !q)}
        onGameEnd={(box) => {
          const idx = watched;
          if (box) setBoxes((b) => ({ ...b, [idx]: box }));
          setWatched((w) => w + 1);
        }}
        onSkipSeries={() => {
          setSkipped(true); // rc4 F2 (R377)
          delegate();
          setWatched(() => Number.MAX_SAFE_INTEGER);
        }}
        onFail={() => setViewerFailed(true)}
      />
      </div>
    );
  }

  return (
    <div ref={headRef} className="scroll-mt-28 sm:scroll-mt-40">
      <Panel strong className="p-5" aria-label={label}>
        <div className="card-head">
          <h2 className="card-title">{ended ? (myWins > oppWins ? D.seriesWon : D.seriesLost) : label}</h2>
          {!ended ? <SeriesPips myWins={seenMine} oppWins={seenTheirs} target={state.target} label={D.series(seenMine, seenTheirs)} /> : null}
        </div>
        {ended ? (
          <SeriesEnd
            save={save}
            D={D}
            series={series}
            roundKey={us.roundKey}
            boxSides={boxSides}
            side={side}
            me={me}
            opp={opp}
            meMark={side === "a" ? marks.a : marks.b}
            oppMark={side === "a" ? marks.b : marks.a}
            myWins={myWins}
            oppWins={oppWins}
            boxes={boxes}
            simRest={simRest}
            onContinue={onContinue}
          />
        ) : watched < played ? (
          <LiveGame
            key={watched}
            D={D}
            labels={labels}
            series={series}
            gameIdx={watched}
            roundKey={us.roundKey}
            boxSides={boxSides}
            marks={marks}
            speed={speed}
            paused={paused}
            skip={skipIdx === watched}
            onEnd={() => (read.length > 0 && watched + 1 === played && !over ? setLinger(true) : setWatched((w) => w + 1))}
          />
        ) : (
          <div className="min-h-[24rem]" aria-busy />
        )}

        {!ended ? (
          <LiveControls
            D={D}
            paused={paused}
            speed={speed}
            timeout={spent ? "used" : queued ? "called" : "ready"}
            onTimeout={() => setQueued((q) => !q)}
            onPause={() => setPaused((p) => !p)}
            onSpeed={setSpeed}
            onSkipGame={watched < played && !linger ? () => setSkipIdx(watched) : undefined}
            onSkipSeries={() => {
              setLinger(false);
              setSkipped(true); // rc4 F2 (R377)
              delegate();
              setWatched(() => Number.MAX_SAFE_INTEGER);
            }}
            coach={
              linger && shown.length > 0 ? (
                <CoachChips
                  C={C}
                  read={shown}
                  onPick={(r) => {
                    if (r.kind === "timeout") setQueued(true);
                    else if (r.kind === "style") adjust({ style: r.style });
                    else sub(r.outId, r.inId);
                  }}
                />
              ) : null
            }
          />
        ) : null}
      </Panel>
    </div>
  );
}

function LiveGame({
  D,
  labels,
  series,
  gameIdx,
  roundKey,
  boxSides,
  marks,
  speed,
  paused,
  skip,
  onEnd,
}: {
  D: Desk;
  labels: LiveLabels;
  series: SeriesResult;
  gameIdx: number;
  roundKey: string;
  boxSides: { a?: TournamentTeam; b?: TournamentTeam };
  marks: { a: ReactNode; b: ReactNode };
  speed: number;
  paused: boolean;
  skip: boolean;
  onEnd: () => void;
}) {
  const game = series.games[gameIdx];
  const timeline = useMemo(() => buildGameTimeline(series, game, roundKey), [series, game, roundKey]);
  const finals = useMemo(() => {
    if (!FEATURES.matchdayBoxScore) return undefined;
    const box = buildGameBoxScore(series, game, roundKey, boxSides);
    const strip = (l: LiveLine) => ({ goals: l.goals, assists: l.assists, shots: l.shots, saves: l.saves, demos: l.demos, score: l.score });
    return { a: box.players.a.map(strip), b: box.players.b.map(strip) };
  }, [series, game, roundKey, boxSides]);
  const winsBefore = series.games.slice(0, gameIdx).reduce<[number, number]>(
    (w, g) => (g.winnerTeamId === series.teamAId ? [w[0] + 1, w[1]] : [w[0], w[1] + 1]),
    [0, 0],
  );
  const a = boxSides.a;
  const b = boxSides.b;
  const ownA = series.teamAId === "user";
  return (
    <LiveGameView
      timeline={timeline}
      sides={{
        a: { name: a?.name ?? "", players: a?.playerNames ?? [], own: ownA, tone: ownA ? "orange" : "blue", mark: marks.a },
        b: { name: b?.name ?? "", players: b?.playerNames ?? [], own: !ownA, tone: ownA ? "blue" : "orange", mark: marks.b },
      }}
      finals={finals}
      labels={labels}
      context={<span className="tabular-nums">{D.series(winsBefore[0], winsBefore[1])}</span>}
      speed={speed}
      paused={paused}
      skip={skip}
      onEnd={onEnd}
    />
  );
}

function LiveControls({
  D,
  paused,
  speed,
  timeout,
  onTimeout,
  onPause,
  onSpeed,
  onSkipGame,
  onSkipSeries,
  coach,
}: {
  D: Desk;
  paused: boolean;
  speed: number;
  timeout: "ready" | "called" | "used";
  onTimeout: () => void;
  onPause: () => void;
  onSpeed: (s: number) => void;
  onSkipGame?: () => void;
  onSkipSeries: () => void;
  /** rc.3 club era: the coach's read after a game (chips), at the head of the dock. */
  coach?: ReactNode;
}) {
  return (
    // Phone: docked, so the Timeout stays in reach while the game runs.
    <div className="action-dock mt-6 flex flex-wrap items-center gap-2 sm:border-t sm:border-line sm:pt-4">
      {coach}
      {/* The timeout: called for the next break, taken back with a second press; once a series. */}
      <button
        type="button"
        aria-pressed={timeout === "called"}
        disabled={timeout === "used"}
        onClick={onTimeout}
        className={cx(
          "display inline-flex min-h-11 items-center gap-2 rounded-[7px] border px-3 text-sm font-semibold uppercase tracking-[0.05em] transition-colors sm:min-h-9",
          timeout === "called"
            ? "border-orange bg-orange/10 text-orange-bright"
            : timeout === "used"
              ? "cursor-not-allowed border-line text-faint"
              : "border-line-strong text-ink hover:border-orange/70",
        )}
      >
        {timeout === "called" ? D.timeoutCalled : timeout === "used" ? D.timeoutUsed : D.timeout}
        {timeout === "ready" ? <span className="text-xs font-medium normal-case tracking-normal text-faint">{D.timeoutLeft}</span> : null}
      </button>
      <Button variant="secondary" size="sm" onClick={onPause} aria-pressed={paused}>
        {paused ? D.resume : D.pause}
      </Button>
      {/* Phone: one button that steps through the speeds, so the dock keeps to two rows. */}
      <button
        type="button"
        aria-label={`${D.speed} ${speed}×`}
        onClick={() => {
          const all = MATCH_LIVE.speeds as readonly number[];
          onSpeed(all[(all.indexOf(speed) + 1) % all.length]);
        }}
        className="display min-h-11 min-w-11 rounded-[7px] border border-line px-3 text-xs font-semibold tabular-nums text-ink sm:hidden"
      >
        {speed}×
      </button>
      <div className="hidden overflow-hidden rounded-[7px] border border-line sm:flex" role="group" aria-label={D.speed}>
        {MATCH_LIVE.speeds.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={speed === s}
            onClick={() => onSpeed(s)}
            className={cx(
              "display min-h-11 min-w-11 px-3 text-xs font-semibold tabular-nums transition-colors sm:min-h-9",
              speed === s ? "bg-white/[0.08] text-ink" : "text-sub hover:text-ink",
            )}
          >
            {s}×
          </button>
        ))}
      </div>
      <span className="ml-auto flex flex-wrap gap-2">
        {onSkipGame ? (
          <Button variant="ghost" size="sm" onClick={onSkipGame}>
            {D.skipGame}
          </Button>
        ) : null}
        <Button variant="ghost" size="sm" onClick={onSkipSeries}>
          {D.skipSeries}
        </Button>
      </span>
    </div>
  );
}

/** One side of a matchup: crest, name, rating figure. */
function MatchSide({ mark, name, rating, tone, align }: { mark: ReactNode; name: string; rating?: number; tone: "orange" | "blue"; align: "left" | "right" }) {
  return (
    <div className={cx("flex min-w-0 flex-col items-center gap-2 text-center sm:flex-row sm:gap-3", align === "right" && "sm:flex-row-reverse")}>
      <span className="shrink-0">{mark}</span>
      <div className={cx("min-w-0", align === "left" ? "sm:text-left" : "sm:text-right")}>
        <p className="display break-words text-[15px] font-semibold leading-tight text-ink sm:text-xl">{name}</p>
        <span className={cx("mt-1.5 inline-block h-1 w-8 rounded-[1px]", tone === "orange" ? "bg-orange-bright" : "bg-blue-bright")} aria-hidden />
        {rating !== undefined ? <p className="display mt-1 text-2xl font-bold leading-none tabular-nums text-ink">{rating}</p> : null}
      </div>
    </div>
  );
}

function SeriesEnd({
  save,
  D,
  series,
  roundKey,
  boxSides,
  side,
  me,
  opp,
  meMark,
  oppMark,
  myWins,
  oppWins,
  boxes,
  onContinue,
  simRest,
}: {
  save: CareerSave;
  D: Desk;
  series: SeriesResult;
  roundKey: string;
  boxSides: { a?: TournamentTeam; b?: TournamentTeam };
  side: "a" | "b";
  me: TournamentTeam;
  opp: TournamentTeam;
  meMark: ReactNode;
  oppMark: ReactNode;
  myWins: number;
  oppWins: number;
  /** v2.2.16: the viewer's box of each game watched in it. */
  boxes: Record<number, RlBox>;
  onContinue: () => void;
  simRest: SimRest;
}) {
  const B = useCareerCopy().boxScore;
  const V = useCareerCopy().matchView;
  // Every game watched in the viewer: the end shows its numbers, Rocket League's points first (the user's side is the viewer's team 1).
  const rl = useMemo(() => {
    if (series.games.length === 0 || !series.games.every((_, i) => boxes[i])) return null;
    const lines = [0, 1, 2].map((roster) => {
      const t = { score: 0, goals: 0, assists: 0, saves: 0, shots: 0 };
      for (let i = 0; i < series.games.length; i++) {
        const l = boxes[i].players.find((p) => p.team === 1 && p.roster === roster);
        if (!l) continue;
        t.score += l.score;
        t.goals += l.goals;
        t.assists += l.assists;
        t.saves += l.saves;
        t.shots += l.shots;
      }
      return t;
    });
    const best = lines.reduce((m, l, i) => (l.score > lines[m].score ? i : m), 0);
    return { lines, best };
  }, [series.games, boxes]);
  const us = pendingUserSeriesOf(save)!;
  const line = planLine(D, planReport(us.state));
  const box = useMemo(
    () => (FEATURES.matchdayBoxScore ? buildSeriesBoxScore(series, roundKey, boxSides) : null),
    [series, roundKey, boxSides],
  );
  const won = myWins > oppWins;
  const names = boxSides[side]?.playerNames ?? [];
  const rootRef = useRef<HTMLDivElement>(null);
  // The end lands on its one action, so a keyboard player goes on with Enter.
  useEffect(() => rootRef.current?.querySelector<HTMLButtonElement>("[data-continue]")?.focus({ preventScroll: true }), []);
  return (
    <div ref={rootRef}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-6">
        <MatchSide mark={meMark} name={me.name} tone="orange" align="left" />
        <p className={cx("display pop-in text-6xl font-bold leading-none tabular-nums sm:text-7xl", won ? "text-good" : "text-bad")}>
          {myWins}-{oppWins}
        </p>
        <MatchSide mark={oppMark} name={opp.name} tone="blue" align="right" />
      </div>

      {/* The games, one by one: the winner's colour, the score from our side. */}
      <ol className="mt-5 flex flex-wrap justify-center gap-2">
        {series.games.map((g, i) => {
          const ours = g.winnerTeamId === "user";
          const [w, l] = g.score;
          return (
            <li
              key={i}
              className={cx(
                "display flex min-w-[4.5rem] flex-col items-center rounded-[7px] border px-3 py-1.5",
                ours ? "border-orange/60" : "border-blue-bright/50",
              )}
            >
              <span className="kicker">{B.game(i + 1)}</span>
              <span className={cx("text-base font-semibold tabular-nums", ours ? "text-orange-bright" : "text-blue-bright")}>
                {ours ? `${w}-${l}` : `${l}-${w}`}
                {g.overtime ? <span className="ml-1 text-xs text-faint">OT</span> : null}
              </span>
            </li>
          );
        })}
      </ol>

      {line ? <p className="mx-auto mt-5 max-w-prose text-center text-[15px] leading-relaxed text-sub">{line}</p> : null}

      {rl ? (
        <>
          <table className="mt-5 w-full table-fixed text-sm">
            <thead>
              <tr className="kicker">
                <th scope="col" className="w-[40%] pb-1 text-left font-medium">{B.player}</th>
                <th scope="col" className="pb-1 text-right font-medium">{V.endPoints}</th>
                <th scope="col" className="pb-1 text-right font-medium">{B.goals}</th>
                <th scope="col" className="pb-1 text-right font-medium">{B.assists}</th>
                <th scope="col" className="pb-1 text-right font-medium">{B.saves}</th>
                <th scope="col" className="hidden pb-1 text-right font-medium sm:table-cell">{B.shots}</th>
              </tr>
            </thead>
            <tbody>
              {rl.lines.map((l, i) => (
                <tr key={i} className="border-t border-line">
                  <td className="py-2.5 pr-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="h-2 w-2 shrink-0 rounded-[2px] bg-orange-bright" aria-hidden />
                      <span className="display truncate text-[15px] font-semibold text-ink">{names[i] ?? ""}</span>
                      {i === rl.best && l.score > 0 ? <Badge tone="gold">{B.mvp}</Badge> : null}
                    </span>
                  </td>
                  <td className="display py-2.5 text-right text-base font-semibold tabular-nums text-ink">{l.score}</td>
                  <td className="py-2.5 text-right tabular-nums text-ink">{l.goals}</td>
                  <td className="py-2.5 text-right tabular-nums text-sub">{l.assists}</td>
                  <td className="py-2.5 text-right tabular-nums text-sub">{l.saves}</td>
                  <td className="hidden py-2.5 text-right tabular-nums text-sub sm:table-cell">{l.shots}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-faint">{V.endNote}</p>
        </>
      ) : box ? (
        <table className="mt-5 w-full table-fixed text-sm">
          <thead>
            <tr className="kicker">
              <th scope="col" className="w-[40%] pb-1 text-left font-medium">{B.player}</th>
              <th scope="col" className="pb-1 text-right font-medium">{B.goals}</th>
              <th scope="col" className="pb-1 text-right font-medium">{B.assists}</th>
              <th scope="col" className="pb-1 text-right font-medium">{B.saves}</th>
              <th scope="col" className="hidden pb-1 text-right font-medium sm:table-cell">{B.shots}</th>
              <th scope="col" className="pb-1 text-right font-medium">{B.rating}</th>
            </tr>
          </thead>
          <tbody>
            {box.totals[side].map((l, i) => {
              const mvp = box.mvp?.side === side && box.mvp.playerIdx === i;
              return (
                <tr key={i} className="border-t border-line">
                  <td className="py-2.5 pr-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="h-2 w-2 shrink-0 rounded-[2px] bg-orange-bright" aria-hidden />
                      <span className="display truncate text-[15px] font-semibold text-ink">{names[i] ?? ""}</span>
                      {mvp ? <Badge tone="gold">{B.mvp}</Badge> : null}
                    </span>
                  </td>
                  <td className="py-2.5 text-right tabular-nums text-ink">{l.goals}</td>
                  <td className="py-2.5 text-right tabular-nums text-sub">{l.assists}</td>
                  <td className="py-2.5 text-right tabular-nums text-sub">{l.saves}</td>
                  <td className="hidden py-2.5 text-right tabular-nums text-sub sm:table-cell">{l.shots}</td>
                  <td className="display py-2.5 text-right text-base font-semibold tabular-nums text-ink">{l.avgRating.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : null}
      <div className="action-dock mt-6 flex gap-2">
        <Button heavy data-continue variant="primary" className="min-w-0 flex-1 sm:flex-none" onClick={onContinue}>
          {D.continue}
        </Button>
        <Button heavy variant="ghost" className="shrink-0" onClick={simRest.run}>
          {simRest.label}
        </Button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// The plan
// ---------------------------------------------------------------------------

function PlanStep({
  save,
  D,
  label,
  me,
  opp,
  meMark,
  oppMark,
  oppPlan,
  current,
  seed,
  view,
  simRest,
  onPlay,
  onSkip,
}: {
  save: CareerSave;
  D: Desk;
  label: string;
  me: TournamentTeam;
  opp: TournamentTeam;
  meMark: ReactNode;
  oppMark: ReactNode;
  oppPlan: SeriesPlan;
  current: SeriesPlan;
  seed: number;
  /** v2.2.16: the career's match view ("highlights": the approach only, the coach sets the rest). */
  view: MatchView;
  simRest: SimRest;
  onPlay: (plan: SeriesPlan) => void;
  onSkip: (plan: SeriesPlan) => void;
}) {
  const V = useCareerCopy().matchView;
  const quality = save.coach ? coachQualityOf(save.coach.overall) : null;
  const coach = useMemo(() => coachPlanFor(me, opp, quality, seed, "user"), [me, opp, quality, seed]);
  const [plan, setPlanState] = useState<SeriesPlan>(current);
  const simple = view === "highlights";
  const pitchOn = view !== "off";
  // The viewer's bundle starts on its way while the plan is read.
  useEffect(() => {
    // v2.3.0: never on a browser that cannot run it (the room falls back to the match center).
    if (pitchOn && viewerSupported()) loadMatchViewer().catch(() => {});
  }, [pitchOn]);
  const finalPlan = (p: SeriesPlan): SeriesPlan => playedPlan(p, coach, simple);
  // rc.6 (the viewer's waits): the first game is simulated while the plan is read, with the plan as it
  // stands; a change starts it again (viewerPreview.ts).
  useEffect(() => {
    if (!pitchOn) return;
    const id = setTimeout(() => {
      const script = nextViewerScript(save, { plan: playedPlan(plan, coach, simple) });
      if (script) preloadViewerGame(script);
    }, MATCH_VIEWER.preloadAfterMs);
    return () => clearTimeout(id);
  }, [pitchOn, save, plan, coach, simple]);
  const tag = save.coach ? D.coachPick : D.captainPick;
  const B = D.board;

  const gap = Math.round(me.rating.total - opp.rating.total);
  const stakes = Math.abs(gap) < 1 ? D.even : gap > 0 ? D.favourite(gap) : D.underdog(-gap);

  const playmakerIndex = opp.playmakerIndex;
  const pm = playmakerIndex !== undefined ? opp.playerNames[playmakerIndex] : undefined;
  // rc.3 club era (SPEC-PYRAMID §3.2–§3.5): an official club series brings the dossier, the stakes and the talk.
  const brief = useMemo(() => clubSeriesBriefOf(save), [save]);
  const setTalk = useCareerStore((s) => s.setTeamTalk);
  const C = useCareerCopy();
  // A basic club dossier knows only a probable pair (one of them right): the plan reads both, never the true one.
  const probable = brief?.dossier.style && "probable" in brief.dossier.style ? brief.dossier.style.probable : null;
  const oppStyle = probable ? undefined : shownStyle(opp, oppPlan);
  const reads: PlayStyleId[] = probable ? [...probable] : oppStyle ? [oppStyle] : [];
  const natural = me.style?.natural;
  const beaterOf = (theirs: PlayStyleId) => PLAY_STYLES.find((s) => styleBeats(s) === theirs);
  const answer = oppStyle ? beaterOf(oppStyle) : undefined;
  const read = oppStyle
    ? answer && answer !== natural
      ? D.read(D.styles[oppStyle], D.styles[answer])
      : D.readPlain(D.styles[oppStyle])
    : null;

  // Approach: our style, the one that beats theirs, and the coach's own if it is a third.
  // A basic dossier offers the answer to each probable style instead.
  const styleOptions: { id: PlayStyleId | undefined; style: PlayStyleId; kicker: string }[] = [];
  if (me.style && natural) {
    styleOptions.push({ id: undefined, style: natural, kicker: B.kinds.ours });
    const offered = (s: PlayStyleId) => s === natural || styleOptions.some((o) => o.id === s);
    for (const theirs of reads) {
      const beater = beaterOf(theirs);
      if (beater && !offered(beater)) styleOptions.push({ id: beater, style: beater, kicker: probable ? B.against(D.styles[theirs]) : B.kinds.answer });
    }
    const third = coach.style;
    if (third && !offered(third)) styleOptions.push({ id: third, style: third, kicker: B.kinds.switch });
  }
  // Worth per game against what they play (a probable pair: the mean of the two, as the coach reads it).
  const edgeOf = (style: PlayStyleId) => reads.reduce((sum, theirs) => sum + styleValue(me, opp, style, theirs), 0) / reads.length;
  const compactApproach = styleOptions.length <= 2;
  const optionCols = styleOptions.length >= 3
    ? "grid-cols-2 xl:grid-cols-3"
    : styleOptions.length === 2 ? "grid-cols-2 lg:grid-cols-1" : "";

  const set = (patch: { style?: PlayStyleId | null; kickoff?: KickoffPlan; mark?: number | null }) =>
    setPlanState((p) => {
      const next: SeriesPlan = { ...p };
      if ("style" in patch) {
        if (patch.style) next.style = patch.style;
        else delete next.style;
      }
      if (patch.kickoff) next.kickoff = patch.kickoff;
      if ("mark" in patch) {
        if (patch.mark === null || patch.mark === undefined) delete next.mark;
        else next.mark = patch.mark;
      }
      return next;
    });

  const playedStyle = plan.style ?? natural;
  // What each call is worth per game, in rating points (the engine's own figures).
  const markNet = markValue(opp) + CAREER_MATCHDAY.markRightCost;
  const fitsMatch = kickoffFor(me, opp);
  const swingOf = (k: KickoffPlan) => CAREER_MATCHDAY.kickoffScale[k] ?? 1;

  return (
    <Panel strong className="p-5" aria-labelledby="plan-title">
      <div className="card-head">
        <h2 id="plan-title" className="card-title">{D.planTitle}</h2>
        <span className="text-sm text-sub">{label}</span>
      </div>

      {/* The matchup: who, how strong, how they play. */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-6">
        <MatchSide mark={meMark} name={me.name} rating={Math.round(me.rating.total)} tone="orange" align="left" />
        <span className="display text-lg font-semibold text-faint">vs</span>
        <MatchSide mark={oppMark} name={opp.name} rating={Math.round(opp.rating.total)} tone="blue" align="right" />
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-0.5 text-center">
        <p className="text-[15px] text-ink">{stakes}</p>
        {read ? <p className="self-center text-sm text-sub">{read}</p> : null}
      </div>

      {brief ? (
        <div className="mt-4 grid gap-x-6 gap-y-4 border-t border-line pt-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <ClubBriefDossier brief={brief} C={C} today={brief.dossier.level === "full" ? oppStyle : undefined} />
          <ClubBriefStakes brief={brief} C={C} />
        </div>
      ) : null}

      {/* v2.3.0 the plan board: each call drawn with what it changes (PlanBoard.tsx). */}
      <div className="mt-4 grid items-start gap-x-6 gap-y-4 border-t border-line pt-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        {brief ? (
          <div className="lg:col-span-2"><TalkCards brief={brief} C={C} onPick={setTalk} /></div>
        ) : null}

        {styleOptions.length > 0 ? (
          <PlanSection label={D.approach} help={B.approachHelp}>
            <div className={cx(
              "grid items-center gap-3",
              compactApproach && "md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]",
            )}>
              <div className="mx-auto w-full max-w-[15rem]">
                <StyleWheel C={C} ours={playedStyle} theirs={oppStyle} maybe={probable ?? undefined} />
              </div>
              <div className={cx("grid gap-2", optionCols)}>
                {styleOptions.map((o) => (
                  <PlanCard
                    key={o.style}
                    kicker={o.kicker}
                    title={D.styles[o.style]}
                    selected={plan.style === o.id}
                    tag={coach.style === o.id ? tag : null}
                    onClick={styleOptions.length > 1 ? () => set({ style: o.id ?? null }) : undefined}
                  >
                    {reads.length > 0 ? <EdgeMeter value={edgeOf(o.style)} B={B} /> : null}
                    <FitBar fit={me.style?.fit[o.style] ?? 0} B={B} />
                  </PlanCard>
                ))}
              </div>
            </div>
            {pitchOn && playedStyle ? <PitchLine label={V.pitch} text={V.stylePitch[playedStyle]} /> : null}
          </PlanSection>
        ) : null}

        <div className={cx("min-w-0 space-y-4", styleOptions.length === 0 && "lg:col-span-2")}>
          {simple ? (
            <PlanSection label={V.coachCalls} help={V.coachBreaks}>
              <div className="grid items-start gap-2.5 sm:grid-cols-2">
                <PlanCard kicker={D.risk} title={D.risks[coach.kickoff]} selected={false}>
                  <RiskRange scale={swingOf(coach.kickoff)} active={false} label={B.swing} />
                </PlanCard>
                <PlanCard
                  kicker={D.shutDown}
                  title={coach.mark !== undefined ? (opp.playerNames[coach.mark] ?? V.nobody) : V.nobody}
                  selected={false}
                />
              </div>
            </PlanSection>
          ) : (
            <PlanSection label={D.risk} help={B.riskHelp}>
              <div className="space-y-2">
                {KICKOFFS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={plan.kickoff === k}
                    onClick={() => set({ kickoff: k })}
                    className={cx(
                      "grid min-h-11 w-full grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center gap-3 rounded-lg border bg-surface px-2.5 py-2.5 text-left transition-colors sm:px-3",
                      plan.kickoff === k ? "border-orange !bg-orange/[0.06]" : "border-line-strong hover:border-blue/60",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="display block text-sm font-semibold text-ink">{D.risks[k]}</span>
                      <span className="block text-xs text-sub">{B.suits[k]}</span>
                      <span className="flex flex-wrap gap-x-2 text-xs font-semibold">
                        {coach.kickoff === k ? <span className="text-blue-bright">{tag}</span> : null}
                        {fitsMatch === k ? <span className="text-good">{B.fitsMatch}</span> : null}
                      </span>
                    </span>
                    <RiskRange scale={swingOf(k)} active={plan.kickoff === k} label={B.swing} />
                  </button>
                ))}
              </div>
              {pitchOn ? <PitchLine label={V.pitch} text={V.riskPitch[plan.kickoff]} /> : null}
            </PlanSection>
          )}
        </div>

        {!simple && pm !== undefined && playmakerIndex !== undefined ? (
          <PlanSection label={D.shutDown} help={B.markHelp} className="border-t border-line pt-4 lg:col-span-2">
            <div className="grid grid-cols-2 gap-2">
              <PlanCard
                title={D.free}
                selected={plan.mark === undefined}
                tag={coach.mark === undefined ? tag : null}
                icon={<ShieldIcon className="h-5 w-5" />}
                onClick={() => set({ mark: null })}
              >
                <span className="block text-sm leading-snug text-sub">{D.freeNote}</span>
                <span className="mt-auto block"><EdgeMeter value={0} B={B} /></span>
              </PlanCard>
              <PlanCard
                title={D.mark(pm)}
                selected={plan.mark === playmakerIndex}
                tag={coach.mark === playmakerIndex ? tag : null}
                icon={<TargetIcon className="h-5 w-5" />}
                onClick={() => set({ mark: playmakerIndex })}
              >
                <span className="block text-sm leading-snug text-sub">{D.markNote(pm)}</span>
                <span className="mt-auto block"><EdgeMeter value={markNet} B={B} /></span>
              </PlanCard>
            </div>
            {pitchOn ? <PitchLine label={V.pitch} text={plan.mark === undefined ? V.freePitch : V.markPitch(pm)} /> : null}
          </PlanSection>
        ) : null}
      </div>

      {/* Phone: docked over the bottom bar, so the decision is one thumb away (DESIGN.md "Phone"). */}
      <div className="action-dock mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:border-t sm:border-line sm:pt-4">
        <Button heavy variant="primary" size="lg" className="w-full sm:w-auto" onClick={() => onPlay(finalPlan(plan))}>
          {D.play}
        </Button>
        <div className="flex gap-2 sm:ml-auto">
          <Button heavy variant="ghost" className="min-w-0 max-sm:flex-auto max-sm:px-1 max-sm:text-[13px]" onClick={() => onSkip(finalPlan(plan))}>
            {D.skip}
          </Button>
          <Button heavy variant="ghost" className="min-w-0 max-sm:flex-auto max-sm:px-1 max-sm:text-[13px]" onClick={simRest.run}>
            {simRest.label}
          </Button>
        </div>
      </div>
    </Panel>
  );
}

/** rc.3 club era (§3.6): the coach's read as up to two chips, each one click to its action. */
function CoachChips({ C, read, onPick }: { C: ReturnType<typeof useCareerCopy>; read: CoachSuggestion[]; onPick: (r: CoachSuggestion) => void }) {
  const R = C.clubPrep.coachRead;
  const styles = C.seriesDesk.styles as Record<string, string>;
  const text = (r: CoachSuggestion) =>
    r.kind === "timeout" ? R.chip.timeout : r.kind === "style" ? (r.style ? R.chip.style(styles[r.style]) : R.chip.natural) : R.chip.sub(r.inName);
  const why = (r: CoachSuggestion) =>
    r.kind === "timeout" ? R.timeout : r.kind === "style" ? (r.style ? R.style(styles[r.theirs], styles[r.style]) : R.styleNatural(styles[r.theirs])) : R.sub(r.outName, r.inName);
  return (
    <div className="flex w-full flex-wrap items-center gap-2 pb-1" role="group" aria-label={R.title}>
      <span className="kicker">{R.kicker}</span>
      {read.map((r) => (
        <button
          key={r.kind}
          type="button"
          title={why(r)}
          onClick={() => onPick(r)}
          className="display inline-flex min-h-11 items-center rounded-[7px] border border-blue/60 bg-blue/10 px-3 text-sm font-semibold text-blue-bright transition-colors hover:border-blue-bright sm:min-h-9"
        >
          {text(r)}
        </button>
      ))}
      <span className="min-w-0 basis-full text-xs text-sub sm:basis-auto">{why(read[0])}</span>
    </div>
  );
}

/** The plan Play sends. Highlights: the user's approach, the coach's risk and marking. */
function playedPlan(p: SeriesPlan, coach: SeriesPlan, simple: boolean): SeriesPlan {
  return simple ? { kickoff: coach.kickoff, ...(coach.mark !== undefined ? { mark: coach.mark } : {}), ...(p.style ? { style: p.style } : {}) } : p;
}
