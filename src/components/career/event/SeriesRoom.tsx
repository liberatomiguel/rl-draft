"use client";

/**
 * rc9 MATCHDAY (R240-R247, DESIGN-DECISIONS #233-#238): the user's series when
 * the career is set to Manage. It replaces the slice-5 desk (a choice screen
 * per game). Three moments, one board:
 *
 *  1. THE PLAN: the matchup (both crests, names and ratings), the opponent
 *     game against the club's own plan (R470, PlanStep), the match calls with
 *     the coach's pick preselected; one button that plays the series and one
 *     that skips to the result.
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
import { FEATURES, MATCH_LIVE, MATCH_VIEWER } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import { buildGameBoxScore, buildSeriesBoxScore } from "@/engine/career/boxScore";
import { planReport } from "@/engine/career/matchdaySeries";
import { buildGameTimeline } from "@/engine/career/matchTimeline";
import type { CareerSave } from "@/engine/career/types";
import { isSeriesOver } from "@/engine/match";
import type { SeriesResult, TournamentTeam } from "@/engine/types";
import { matchViewOf, pendingUserSeriesOf, userSeriesTeamsOf } from "@/store/careerFlow";
import { coachReadOf } from "@/store/clubPrepFlow";
import type { CoachSuggestion } from "@/engine/career/clubPrep";
import { useCareerStore } from "@/store/careerStore";
import { OrgMark } from "@/components/career/OrgMark";
import { pickText } from "@/components/career/plan/planParts";
import { PauseGlyph, PlayGlyph, SkipGlyph } from "@/components/career/clockGlyphs";
import { LiveGameView, type LiveLabels } from "@/components/match/LiveGameView";
import type { LiveLine } from "@/components/match/liveModel";
import { preloadViewerGame, viewerSupported, type RlBox } from "@/components/match/viewer/viewerApi";
import { Button, buttonClass } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { planLine } from "./planLine";
import { PlanStep } from "./PlanStep";
// rc4 F2 (R377–R379): the room's moments and the viewer's cursor, as plain functions.
import { initialWatched, readSeriesCursor, roomMomentOf, seriesCursorKey, whistlesSeen, writeSeriesCursor } from "./seriesRoomModel";
import { BugScore, GameStrip, ScoreBug, SeriesPips } from "./ScoreBug";
import { SeriesBroadcast, SpeedStep, TimeoutButton } from "./SeriesBroadcast";
import { StatTable } from "./StatTable";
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
  /** The round's name ("Round 3", "Semifinal"). */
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
    a: <OrgMark save={save} orgRef={state.teamAId} size="lg" className="max-sm:!size-12" />,
    b: <OrgMark save={save} orgRef={state.teamBId} size="lg" className="max-sm:!size-12" />,
  };
  const head = "scroll-mt-14 sm:scroll-mt-40";

  if (moment === "plan") {
    return (
      <div ref={headRef} className={head}>
        <PlanStep
          save={save}
          D={D}
          label={label}
          me={me}
          opp={opp}
          bestOf={bestOf}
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
      <div ref={headRef} className={head}>
      <SeriesBroadcast
        save={save}
        round={label}
        mode={view}
        series={series}
        gameIdx={Math.min(watched, played)}
        roundKey={us.roundKey}
        teamA={teamA}
        teamB={teamB}
        side={side}
        crests={{
          me: <OrgMark save={save} orgRef={me.id} size="md" />,
          opp: <OrgMark save={save} orgRef={opp.id} size="md" />,
        }}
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

  if (ended) {
    return (
      <div ref={headRef} className={head}>
        <SeriesEnd
          save={save}
          D={D}
          series={series}
          roundKey={us.roundKey}
          boxSides={boxSides}
          side={side}
          me={me}
          opp={opp}
          myWins={myWins}
          oppWins={oppWins}
          boxes={boxes}
          simRest={simRest}
          onContinue={onContinue}
        />
      </div>
    );
  }

  return (
    <div ref={headRef} className={head}>
      <Panel strong className="p-4 sm:p-5" aria-label={label}>
        {watched < played ? (
          <LiveGame
            key={watched}
            labels={labels}
            series={series}
            gameIdx={watched}
            roundKey={us.roundKey}
            boxSides={boxSides}
            marks={marks}
            context={<SeriesPips left={side === "a" ? seenMine : seenTheirs} right={side === "a" ? seenTheirs : seenMine} target={state.target} label={D.series(seenMine, seenTheirs)} />}
            speed={speed}
            paused={paused}
            skip={skipIdx === watched}
            onEnd={() => (read.length > 0 && watched + 1 === played && !over ? setLinger(true) : setWatched((w) => w + 1))}
          />
        ) : (
          <div className="min-h-[24rem]" aria-busy />
        )}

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
                  else if (r.kind === "style") adjust(r.change);
                  else sub(r.outId, r.inId);
                }}
              />
            ) : null
          }
        />
      </Panel>
    </div>
  );
}

function LiveGame({
  labels,
  series,
  gameIdx,
  roundKey,
  boxSides,
  marks,
  context,
  speed,
  paused,
  skip,
  onEnd,
}: {
  labels: LiveLabels;
  series: SeriesResult;
  gameIdx: number;
  roundKey: string;
  boxSides: { a?: TournamentTeam; b?: TournamentTeam };
  marks: { a: ReactNode; b: ReactNode };
  /** The series so far. */
  context: ReactNode;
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
      context={context}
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
    <div className="action-dock mt-5 flex flex-wrap items-center gap-2 max-sm:gap-1.5">
      {coach}
      <TimeoutButton D={D} state={timeout} onClick={onTimeout} />
      <Button variant="secondary" size="sm" className="max-sm:!w-11 max-sm:!px-0 sm:min-w-24" onClick={onPause} aria-pressed={paused} aria-label={paused ? D.resume : D.pause}>
        <span className="sm:hidden">{paused ? <PlayGlyph /> : <PauseGlyph />}</span>
        <span className="max-sm:hidden">{paused ? D.resume : D.pause}</span>
      </Button>
      <SpeedStep label={D.speed} speeds={MATCH_LIVE.speeds} value={speed} onChange={onSpeed} text={(x) => `${x}×`} />
      <span className="ml-auto flex items-center gap-2 max-sm:gap-0">
        {/* Phone: the skip sign once, then what it skips, so the dock keeps to one row. */}
        <span className="text-faint sm:hidden" aria-hidden><SkipGlyph /></span>
        {onSkipGame ? (
          <Button variant="ghost" size="sm" className="max-sm:!px-2" aria-label={D.skipGame} onClick={onSkipGame}>
            <span className="max-sm:hidden">{D.skipGame}</span>
            <span className="sm:hidden">{D.skipGameShort}</span>
          </Button>
        ) : null}
        <Button variant="ghost" size="sm" className="max-sm:!px-2" aria-label={D.skipSeries} onClick={onSkipSeries}>
          <span className="max-sm:hidden">{D.skipSeries}</span>
          <span className="sm:hidden">{D.skipSeriesShort}</span>
        </Button>
      </span>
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
  myWins: number;
  oppWins: number;
  /** v2.2.16: the viewer's box of each game watched in it. */
  boxes: Record<number, RlBox>;
  onContinue: () => void;
  simRest: SimRest;
}) {
  const C = useCareerCopy();
  const T = useCopy().TOURNAMENT_UI;
  const B = C.boxScore;
  const V = C.matchView;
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
  const line = planLine(D, C.gamePlan.styles, planReport(us.state));
  const box = useMemo(
    () => (FEATURES.matchdayBoxScore ? buildSeriesBoxScore(series, roundKey, boxSides) : null),
    [series, roundKey, boxSides],
  );
  const names = boxSides[side]?.playerNames ?? [];
  const rootRef = useRef<HTMLDivElement>(null);
  // The end lands on its one action, so a keyboard player goes on with Enter.
  useEffect(() => rootRef.current?.querySelector<HTMLButtonElement>("[data-continue]")?.focus({ preventScroll: true }), []);
  const columns = rl
    ? [{ key: "goals", label: B.goals }, { key: "assists", label: B.assists }, { key: "saves", label: B.saves }, { key: "shots", label: B.shots, wide: true }, { key: "points", label: V.endPoints }]
    : [{ key: "goals", label: B.goals }, { key: "assists", label: B.assists }, { key: "saves", label: B.saves }, { key: "shots", label: B.shots, wide: true }, { key: "rating", label: B.rating }];
  const rows = rl
    ? rl.lines.map((l, i) => ({ name: names[i] ?? "", mvp: i === rl.best && l.score > 0, values: [l.goals, l.assists, l.saves, l.shots, l.score] }))
    : box
      ? box.totals[side].map((l, i) => ({ name: names[i] ?? "", mvp: box.mvp?.side === side && box.mvp.playerIdx === i, values: [l.goals, l.assists, l.saves, l.shots, l.avgRating.toFixed(1)] }))
      : [];
  return (
    <div ref={rootRef} className="space-y-2">
      <ScoreBug save={save} left={{ id: me.id, name: me.name }} right={{ id: opp.id, name: opp.name }}>
        <h2 className="mb-1.5 text-sm font-semibold text-sub">{myWins > oppWins ? D.seriesWon : D.seriesLost}</h2>
        <BugScore score={[myWins, oppWins]} over />
      </ScoreBug>
      <Panel className="p-4 sm:p-5">
        <GameStrip
          slots={series.games.length}
          label={C.event.game}
          overtime={T.overtime}
          games={series.games.map((g) => {
            const ours = g.winnerTeamId === me.id;
            return { score: ours ? [g.score[0], g.score[1]] : [g.score[1], g.score[0]], won: ours, overtime: g.overtime };
          })}
        />
        {line ? <p className="mt-4 text-center text-[15px] text-sub">{line}</p> : null}
        {rows.length > 0 ? <StatTable className="mt-4" player={B.player} mvpLabel={B.mvp} columns={columns} rows={rows} /> : null}
        <div className="action-dock mt-5 flex gap-2">
          <Button heavy data-continue variant="primary" className="min-w-0 flex-1 sm:flex-none" onClick={onContinue}>{D.continue}</Button>
          <Button heavy variant="ghost" className="shrink-0" onClick={simRest.run}>{simRest.label}</Button>
        </div>
      </Panel>
    </div>
  );
}

/** rc.3 club era (§3.6): the coach's read as up to two chips, each one click to its action. */
function CoachChips({ C, read, onPick }: { C: ReturnType<typeof useCareerCopy>; read: CoachSuggestion[]; onPick: (r: CoachSuggestion) => void }) {
  const R = C.clubPrep.coachRead;
  /** The styles the change names; an axis back on the club's plan (null) names none. */
  const to = (r: Extract<CoachSuggestion, { kind: "style" }>) => pickText(C, { ...(r.change.game ? { game: r.change.game } : {}), ...(r.change.plays ? { plays: r.change.plays } : {}) });
  const text = (r: CoachSuggestion) => (r.kind === "timeout" ? R.chip.timeout : r.kind === "style" ? (to(r) ? R.chip.style(to(r)) : R.chip.natural) : R.chip.sub(r.inName));
  const why = (r: CoachSuggestion) =>
    r.kind === "timeout" ? R.timeout : r.kind === "style" ? (to(r) ? R.style(pickText(C, r.theirs), to(r)) : R.styleNatural(pickText(C, r.theirs))) : R.sub(r.outName, r.inName);
  return (
    <div className="flex w-full flex-wrap items-center gap-2 pb-1" role="group" aria-label={R.title}>
      {read.map((r) => (
        <button
          key={r.kind}
          type="button"
          title={why(r)}
          onClick={() => onPick(r)}
          className={buttonClass("secondary", "sm")}
        >
          {text(r)}
        </button>
      ))}
      <span className="min-w-0 basis-full text-sm text-sub sm:basis-auto">{why(read[0])}</span>
    </div>
  );
}
