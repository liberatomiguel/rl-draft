"use client";

/**
 * One series on the event's screen: the score bug, and under it what the
 * series is doing. Live, that is the games so far and the goals as they fall
 * (GAME-04 timeline: a running 5:00 clock, the overtime beat, the golden
 * goal); over, it is the players' numbers. An AI series can be opened here
 * once it is on screen.
 *
 * Pure skin: the reveal's pace lives in EventScreen (the beat cursor) and
 * clockPlayback.ts (the shared plan); this renders a snapshot plus the clock.
 */

import { useMemo, type ReactNode, type RefObject } from "react";
import { FEATURES, TOURNAMENT } from "@/config/balance";
import { playoffBestOf } from "@/engine/playoffs";
import { SeriesBoxScoreView } from "./SeriesBoxScoreView";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { buildGameTimeline, gameScoreAB, type GameTimeline, type TimelineGoal } from "@/engine/career/matchTimeline";
import type { GameResult, SeriesResult, TournamentState } from "@/engine/types";
import { cx } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";
import { CloseIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { seriesShape, type RoundRef, type UserSeriesStatus } from "./eventPlayback";
import { beatStepKey, gamePlayback, type BeatSync, type GamePlayback } from "./clockPlayback";
import { ClockStamp, GameClock } from "./GameClock";
import { BugScore, GameStrip, ScoreBug, SeriesPips } from "./ScoreBug";

export function bestOfFor(round: RoundRef, t: TournamentState): number {
  if (round.stage === "swiss") return TOURNAMENT.swiss.bestOf;
  // The engine's own reading (club era: a league matchday and London's early rounds are Bo5).
  return t.playoffs ? playoffBestOf(t.playoffs.format, round.name ?? undefined, t.playoffs.seeds.length) : TOURNAMENT.playoffs.bestOf;
}

/** How many recent beats (goals, the OT beat) the feed keeps on screen. */
const FEED_TAIL = 4;

export function CareerMatchCenter({
  save,
  t,
  round,
  series,
  progress,
  clockSpeed = 1,
  clockPaused = false,
  clockSync,
  status,
  onClose,
  aside,
  below,
}: {
  save: CareerSave;
  t: TournamentState;
  round: RoundRef;
  series: SeriesResult;
  /**
   * Reveal cursor for a LIVE user series: `game` fully revealed games,
   * `beat` timeline beats shown of games[game] (goals plus, in overtime
   * games, the OT beat). Null = fully revealed.
   */
  progress: { game: number; beat: number } | null;
  /** Live clock pacing: the playback speed factor and the pause state. */
  clockSpeed?: number;
  clockPaused?: boolean;
  /** The reveal timer's step record (EventScreen), so the clock lands with each beat. */
  clockSync?: RefObject<BeatSync>;
  /** What the result means for the run (user series only, null otherwise). */
  status: UserSeriesStatus;
  /** Present on inspected series: renders the close button. */
  onClose?: () => void;
  /** The table beside the series, and what follows under it. */
  aside?: ReactNode;
  below?: ReactNode;
}) {
  const C = useCareerCopy();
  const T = useCopy().TOURNAMENT_UI;

  // The player's side reads on the left, wherever the engine put it.
  const flip = series.teamBId === "user";
  const orient = (pair: readonly [number, number]): [number, number] => (flip ? [pair[1], pair[0]] : [pair[0], pair[1]]);
  const [leftId, rightId] = flip ? [series.teamBId, series.teamAId] : [series.teamAId, series.teamBId];
  const bestOf = bestOfFor(round, t);
  const winsNeeded = Math.ceil(bestOf / 2);
  const live = progress !== null;

  // --- visible slice -------------------------------------------------------
  const fullGames = live ? series.games.slice(0, progress.game) : series.games;
  const currentGame: GameResult | undefined = live ? series.games[progress.game] : undefined;
  const roundKey = round.key;
  const timeline: GameTimeline | null = useMemo(
    () => (currentGame ? buildGameTimeline(series, currentGame, roundKey) : null),
    [series, currentGame, roundKey],
  );
  const playback: GamePlayback | null = useMemo(() => (timeline ? gamePlayback(timeline) : null), [timeline]);
  const beatCursor = progress?.beat ?? 0;
  const shownBeats = timeline ? timeline.beats.slice(0, beatCursor) : [];
  const gameScore = orient(shownBeats.length > 0 ? shownBeats[shownBeats.length - 1].scoreAfter : [0, 0]);
  // The segment the clock plays while the next beat is pending (tail = after the last).
  const clockSegment = playback ? (playback.steps[beatCursor]?.segment ?? playback.tail.segment) : null;
  const clockStep = progress ? beatStepKey(roundKey, progress.game, progress.beat) : undefined;

  const wins: [number, number] = [
    fullGames.filter((g) => g.winnerTeamId === leftId).length,
    fullGames.filter((g) => g.winnerTeamId === rightId).length,
  ];
  const matchPoint = Boolean(currentGame) && !currentGame?.deciding && Math.max(...wins) === winsNeeded - 1;
  const roundName = round.stage === "swiss" ? C.event.roundLabel(round.roundNo) : (T.roundNames[round.name ?? ""] ?? C.event.playoffs);
  const reverseSweep = !live && seriesShape(series).reverseSweep;

  const scorerNameOf = (e: TimelineGoal): string => {
    const team = t.teams[e.side === "a" ? series.teamAId : series.teamBId];
    return (e.playerIdx === null ? undefined : team?.playerNames[e.playerIdx]) ?? team?.name ?? "";
  };
  const statusText =
    status === "champion" ? C.event.champion(save.identity.orgName) : status === "advancing" ? C.event.advancing : status ? C.event.eliminated : null;

  const strip = (
    <GameStrip
      slots={bestOf}
      current={live && progress.game < series.games.length ? progress.game : undefined}
      over={!live}
      label={C.event.game}
      overtime={T.overtime}
      games={fullGames.map((g) => ({ score: orient(gameScoreAB(series, g)), won: g.winnerTeamId === leftId, overtime: g.overtime }))}
    />
  );
  const showBox = !live && FEATURES.matchdayBoxScore;

  return (
    <section>
      <ScoreBug save={save} left={{ id: leftId, name: t.teams[leftId]?.name ?? "?" }} right={{ id: rightId, name: t.teams[rightId]?.name ?? "?" }}>
        {currentGame ? (
          <>
            <span className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-sub">
              {C.event.game(currentGame.index)}
              {clockSegment ? (
                <GameClock
                  key={`${currentGame.index}:${beatCursor}`}
                  segment={clockSegment}
                  speed={clockSpeed}
                  paused={clockPaused}
                  sync={clockSync}
                  syncKey={clockStep}
                  label={C.event.gameClock}
                  className="display min-w-[3rem] text-left text-lg font-bold leading-none tabular-nums text-ink"
                />
              ) : null}
            </span>
            {/* The goal feed is the live region; a goal re-keys its own side. */}
            <BugScore score={gameScore} />
            <span className="mt-3"><SeriesPips left={wins[0]} right={wins[1]} target={winsNeeded} label={`${C.event.seriesTag} ${wins[0]}-${wins[1]}`} /></span>
          </>
        ) : (
          <>
            <span className="mb-1.5 text-sm font-semibold text-sub">{roundName}</span>
            <BugScore score={wins} over={!live} />
          </>
        )}
      </ScoreBug>

      <MatchColumns aside={aside} below={below}>
      <Panel className="p-4 sm:p-5">
        {live ? (
          <>
            {strip}
            {/* The goals as they fall, with their clock. The room for four is always there: nothing under it moves. */}
            <ol className="mt-4 min-h-40" aria-live="polite" aria-label={C.event.playByPlay}>
              {shownBeats.slice(-FEED_TAIL).map((beat, i, arr) => {
                const newest = i === arr.length - 1;
                const key = `${currentGame?.index}:${shownBeats.length - arr.length + i}`;
                const row = cx("flex min-h-10 items-center gap-3 text-[15px]", i > 0 && "border-t border-line", newest ? "pop-in text-ink" : "text-sub");
                const score = orient(beat.scoreAfter);
                if (beat.kind === "overtime") {
                  return <li key={key} className={cx(row, "justify-center font-semibold")}>{C.event.overtime}</li>;
                }
                const mine = (beat.side === "a") !== flip;
                return (
                  <li key={key} className={cx(row, !mine && "flex-row-reverse text-right")}>
                    <ClockStamp period={beat.period} seconds={beat.clock} className="display w-12 shrink-0 text-sm font-semibold tabular-nums text-faint" />
                    <span className="min-w-0 truncate font-semibold">{scorerNameOf(beat)}</span>
                    <span className="display shrink-0 font-bold tabular-nums">{score[0]}-{score[1]}</span>
                    {beat.golden ? <Badge tone="gold">{C.event.goldenGoal}</Badge> : null}
                  </li>
                );
              })}
            </ol>
            <p className="flex min-h-6 items-center justify-center text-sm font-semibold text-ink">
              {currentGame?.deciding ? C.event.deciding : matchPoint ? C.event.matchPoint : null}
            </p>
          </>
        ) : (
          <>
            {statusText || series.upset || reverseSweep || onClose ? (
              <div className="mb-3 flex min-h-8 flex-wrap items-center gap-2">
                {statusText ? <p className="card-title">{statusText}</p> : null}
                {series.upset ? <Badge tone="gold">{C.event.upset}</Badge> : null}
                {reverseSweep ? <Badge tone="gold">{C.event.reverseSweep}</Badge> : null}
                {onClose ? (
                  <button type="button" onClick={onClose} aria-label={C.common.close} className="ml-auto flex size-10 items-center justify-center rounded-lg text-sub transition-colors hover:bg-white/[0.06] hover:text-ink">
                    <CloseIcon className="size-5" />
                  </button>
                ) : null}
              </div>
            ) : null}
            {showBox ? <SeriesBoxScoreView key={`${round.key}:${series.teamAId}:${series.teamBId}`} t={t} roundKey={round.key} series={series} /> : strip}
          </>
        )}
      </Panel>
      </MatchColumns>
    </section>
  );
}

/** Under the score bug: the series and what follows it, the table beside them. */
export function MatchColumns({ aside, below, children }: { aside?: ReactNode; below?: ReactNode; children?: ReactNode }) {
  return (
    <div className={cx("mt-2 grid grid-cols-1 items-start gap-2 sm:gap-4", aside ? "lg:grid-cols-[minmax(0,1fr)_23rem]" : null)}>
      <div className="min-w-0 space-y-2 empty:hidden sm:space-y-4">{children}{below}</div>
      {aside}
    </div>
  );
}
