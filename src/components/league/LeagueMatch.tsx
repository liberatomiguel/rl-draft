"use client";

/**
 * v2.3 friends league: a series of the league in the match viewer. The career's
 * stage and broadcast HUD (`MatchStage`, `BroadcastHud`) on a league game: the
 * two friends' names on the board, their drafted players on the pitch, the
 * league's default look. Highlights by default, the whole game on a press.
 *
 * Spoilers: a series whose result the room has not shown yet (a playoff round,
 * the final) shows only the games watched so far; its score and the next
 * game's tab appear as each game ends. A decided series shows everything.
 *
 * In a live room (`autoNext`) the next game starts on its own after a short
 * pause, and the series' end (or a viewer that cannot start) tells the room.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { LEAGUE, MATCH_VIEWER } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { viewerArenaOf } from "@/engine/career/viewerScript";
import { formatDuelClock } from "@/engine/duelViews";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import type { LeagueSeries } from "@/engine/league/leagueSim";
import { leagueViewerGame } from "@/engine/league/leagueViewer";
import { cx } from "@/lib/util";
import { formatLiveClock } from "@/components/match/liveModel";
import { MatchStage, type MatchStageApi } from "@/components/match/viewer/MatchStage";
import type { RlBox, RlLine, ViewerCar, ViewerMode, ViewerState } from "@/components/match/viewer/viewerApi";
import {
  BroadcastHud,
  BroadcastPlayersStrip,
  type HudAction,
  type HudSide,
  type HudWords,
} from "@/components/career/event/BroadcastHud";
import { actionsBetween } from "@/components/career/event/SeriesBroadcast";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { DuelMark } from "@/components/duel/DuelParts";
import type { DuelTeamView } from "@/components/duel/duelTeam";
import { useCountdown } from "./LeagueLobby";
import { LeaguePips, seatName } from "./LeagueParts";

const NO_CARS: ViewerCar[] = [];

export function LeagueMatch({
  setup,
  seats,
  views,
  match,
  label,
  me,
  spoilerFree,
  game: drivenGame,
  onGame,
  onClose,
  autoNext,
  onDone,
}: {
  setup: LeagueSetup;
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  match: LeagueSeries;
  /** Where the series sits (Matchday 2 · Group A, Final...). */
  label: string;
  me: number | null;
  /** The result is not out yet: reveal it game by game. */
  spoilerFree: boolean;
  /** The game on screen when the organizer drives it ("watch with everyone"). */
  game?: number;
  onGame?: (g: number) => void;
  onClose: () => void;
  /** Play the next game on its own after a short pause (live rooms). */
  autoNext?: boolean;
  /** The series has been watched to its end (or the viewer cannot start here). */
  onDone?: () => void;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const total = match.series.games.length;
  const [localGame, setLocalGame] = useState(drivenGame ?? 0);
  const gameIdx = Math.max(0, Math.min(drivenGame ?? localGame, total - 1));
  // Games whose result this screen has shown (the spoiler-free reveal): all of them once decided.
  const [seen, setSeen] = useState(spoilerFree ? 0 : total);
  const [mode, setMode] = useState<ViewerMode>("highlights");
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ended, setEnded] = useState(-1);
  const [endedAt, setEndedAt] = useState(0);
  const [live, setLive] = useState<{ game: number; s: ViewerState | null; cars: ViewerCar[] }>({ game: -1, s: null, cars: NO_CARS });
  const [actions, setActions] = useState<HudAction[]>([]);
  const apiRef = useRef<MatchStageApi | null>(null);
  const lastBoard = useRef(0);
  const lastStats = useRef(0);
  const actionId = useRef(0);
  const prevLines = useRef<{ game: number; lines: Map<number, RlLine> }>({ game: -1, lines: new Map() });

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  const goTo = (g: number) => {
    setEnded(-1);
    setActions([]);
    setLocalGame(g);
    onGame?.(g);
  };

  const viewer = useMemo(() => leagueViewerGame(setup, seats, match, gameIdx, me), [setup, seats, match, gameIdx, me]);
  const game = match.series.games[gameIdx];
  const blueSeat = viewer?.blue ?? match.a;
  const orangeSeat = viewer?.orange ?? match.b;
  /** [blue, orange] from an A-first pair. */
  const bo = (p: readonly [number, number]): [number, number] => (blueSeat === match.a ? [p[0], p[1]] : [p[1], p[0]]);
  const target = Math.ceil(match.bestOf / 2);
  const before = gameIdx > 0 ? bo(match.series.games[gameIdx - 1].after) : ([0, 0] as [number, number]);
  const shown = Math.max(seen, gameIdx);
  const known = shown >= total ? bo(match.score) : shown > 0 ? bo(match.series.games[shown - 1].after) : ([0, 0] as [number, number]);

  const words = useMemo(
    () => ({ goal: L.hud.goal, shot: L.hud.shot, save: L.hud.save, epicSave: L.hud.epicSave, demo: L.hud.demo, replay: L.hud.replay, assist: L.hud.assist }),
    [L],
  );
  const theme = MATCH_VIEWER.hudThemes.default;
  const hudWords: HudWords = {
    label: L.hud.label(seatName(seats, blueSeat), seatName(seats, orangeSeat)),
    boost: L.hud.boost,
    demolished: L.hud.demolished,
    actions: { goal: L.hud.goal, shot: L.hud.shot, save: L.hud.save, epicSave: L.hud.epicSave, assist: L.hud.assistTag, demo: L.hud.demo },
  };
  const hudSide = (seat: number, team: 0 | 1): HudSide => ({
    name: seatName(seats, seat),
    crest: <DuelMark view={views[seat]} name={seatName(seats, seat)} size="md" />,
    players: viewer?.script.teams[team].players.map((p) => p.name) ?? [],
  });
  const blue = hudSide(blueSeat, 0);
  const orange = hudSide(orangeSeat, 1);

  // A count that went up is an action shown for a few seconds (the career broadcast's rule).
  const noteActions = (b: RlBox) => {
    const prev = prevLines.current;
    const fresh = prev.game !== gameIdx;
    const lines = new Map(b.players.map((l) => [l.car, l]));
    const back = !fresh && b.players.some((l) => {
      const p = prev.lines.get(l.car);
      return p !== undefined && (l.touches < p.touches || l.score < p.score);
    });
    const found: HudAction[] = [];
    if (!fresh && !back) {
      for (const l of b.players) {
        const p = prev.lines.get(l.car);
        if (p) for (const kind of actionsBetween(p, l)) found.push({ id: ++actionId.current, car: l.car, kind });
      }
    }
    prevLines.current = { game: gameIdx, lines };
    if (fresh || back) setActions([]);
    if (!found.length) return;
    setActions((a) => [...a, ...found]);
    const ids = new Set(found.map((f) => f.id));
    window.setTimeout(() => setActions((a) => a.filter((x) => !ids.has(x.id))), MATCH_VIEWER.actionShowMs);
  };

  const onState = (s: ViewerState) => {
    const now = performance.now();
    const board = now - lastBoard.current > 200 || s.over || !s.started;
    const stats = now - lastStats.current > MATCH_VIEWER.statsEveryMs || s.over || !s.started;
    if (!board && !stats) return;
    if (board) lastBoard.current = now;
    if (stats) {
      lastStats.current = now;
      const box = apiRef.current?.box();
      if (box) noteActions(box);
    }
    if (board) setLive({ game: gameIdx, s, cars: apiRef.current?.cars() ?? NO_CARS });
  };

  const now = live.game === gameIdx ? live.s : null;
  const cars = live.game === gameIdx ? live.cars : NO_CARS;
  const over = now?.over ?? false;
  const hud = (
    <BroadcastHud
      blue={blue}
      orange={orange}
      score={now ? now.score : [0, 0]}
      clock={now ? formatLiveClock(now.overtime ? "overtime" : "regulation", now.clock) : "5:00"}
      overtime={now?.overtime ?? false}
      over={over}
      series={{ blue: before[0], orange: before[1], target }}
      cars={cars}
      actions={actions}
      theme={theme}
      words={hudWords}
    />
  );

  const hasNext = gameIdx + 1 < total;
  const doneSent = useRef(false);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  const tellDone = () => {
    if (doneSent.current) return;
    doneSent.current = true;
    done.current?.();
  };
  const finishGame = () => {
    setEndedAt(Date.now());
    setEnded(gameIdx);
    setSeen((n) => Math.max(n, gameIdx + 1));
    if (!hasNext) tellDone();
  };
  // A viewer that cannot start here: the goals list is all this screen gets, so the room stops waiting.
  useEffect(() => {
    if (failed) tellDone();
  }, [failed]);
  // Live rooms: the next game starts on its own.
  const nextAt = autoNext && ended === gameIdx && hasNext ? endedAt + LEAGUE.show.nextGameMs : null;
  const nextLeft = useCountdown(nextAt);
  useEffect(() => {
    if (nextAt === null) return;
    const t = window.setTimeout(() => goTo(gameIdx + 1), Math.max(0, nextAt - Date.now()));
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nextAt]);
  const tabs = match.series.games.slice(0, Math.min(total, Math.max(shown, gameIdx) + 1));
  const goals = game ? game.timeline.beats : [];
  const showGoals = !!game && (gameIdx < seen || failed);

  const side = (seat: number, tone: "blue" | "orange", align: "left" | "right") => (
    <div className={cx("flex min-w-0 items-center gap-3", align === "right" && "flex-row-reverse text-right")}>
      {/* The mark only from sm: on a phone the two names need the width. */}
      <span className="hidden shrink-0 sm:block">
        <DuelMark view={views[seat]} name={seatName(seats, seat)} size="lg" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="display truncate text-xl font-semibold leading-tight text-ink sm:text-2xl">{seatName(seats, seat)}</p>
        <span className={cx("mt-1.5 inline-block h-1 w-8 rounded-[1px]", tone === "orange" ? "bg-orange-bright" : "bg-blue-bright")} aria-hidden />
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl pb-8 rise-in">
      <Button variant="ghost" size="sm" onClick={onClose} className="mb-3">
        <ArrowLeftIcon className="h-4 w-4" /> {L.matchBack}
      </Button>
      <Panel strong className="overflow-hidden p-0">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-4 py-3 sm:px-5">
          <p className="kicker min-w-0 truncate">
            {label} <span className="text-faint">·</span> {L.bo(match.bestOf)}
          </p>
          <LeaguePips a={known[0]} b={known[1]} bestOf={match.bestOf} label={`${known[0]}-${known[1]}`} />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 px-4 py-4 sm:px-6">
          {side(blueSeat, "blue", "left")}
          <span className="display text-2xl font-bold tabular-nums text-ink">
            {known[0]}
            <span className="px-1.5 text-faint">-</span>
            {known[1]}
          </span>
          {side(orangeSeat, "orange", "right")}
        </div>

        <div className="phone-tabs flex gap-1 overflow-x-auto border-y border-line px-3 sm:px-5" role="tablist">
          {tabs.map((g, i) => {
            const score = bo(g.final);
            return (
              <button
                key={g.index}
                type="button"
                role="tab"
                aria-selected={i === gameIdx}
                onClick={() => goTo(i)}
                className={cx(
                  "display min-h-11 shrink-0 border-b-2 px-3 text-sm font-semibold uppercase tracking-[0.05em]",
                  i === gameIdx ? "border-orange text-ink" : "border-transparent text-sub hover:text-ink",
                )}
              >
                {L.gameTab(i + 1)}
                {i < seen ? <span className="ml-2 tabular-nums text-faint">{`${score[0]}-${score[1]}`}</span> : null}
              </button>
            );
          })}
        </div>

        <div className="space-y-4 px-3 py-4 sm:px-5 sm:py-5">
          <div className="mx-auto min-w-0 lg:max-w-[calc((100svh-11rem)*16/9)]">
            {!failed && viewer ? (
              <MatchStage
                key={`${match.id}:${gameIdx}`}
                hud={hud}
                teams={theme.teams}
                script={viewer.script}
                mode={mode}
                speed={1}
                paused={paused}
                style="3d"
                arena={viewerArenaOf(gameIdx)}
                words={words}
                apiRef={apiRef}
                onState={onState}
                onEnd={finishGame}
                onFail={() => setFailed(true)}
                loadingLabel={
                  <span className="flex flex-col items-center gap-1.5">
                    <span className="display text-2xl font-bold text-ink">{L.gameTab(gameIdx + 1)}</span>
                    <span className="kicker">{L.viewerLoading}</span>
                  </span>
                }
                bufferingLabel={L.viewerBuffering}
                overlay={
                  ended === gameIdx && game ? (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-bg/80 p-4 text-center">
                      <p className="kicker">{L.gameTab(gameIdx + 1)}</p>
                      <p className="display text-5xl font-bold tabular-nums text-ink">{`${bo(game.final)[0]}-${bo(game.final)[1]}`}</p>
                      {hasNext ? (
                        <>
                          <Button variant="primary" size="lg" onClick={() => goTo(gameIdx + 1)}>
                            {L.nextGame}
                          </Button>
                          {nextLeft !== null ? <p className="text-sm text-sub tabular-nums">{L.nextGameIn(gameIdx + 2, nextLeft)}</p> : null}
                        </>
                      ) : (
                        <Button variant="primary" size="lg" onClick={onClose}>
                          {L.matchBack}
                        </Button>
                      )}
                    </div>
                  ) : null
                }
              />
            ) : (
              <p className="rounded-xl border border-line bg-surface p-4 text-sm text-sub">{L.viewerFailed}</p>
            )}
            {now && !failed ? (
              <div className="mt-1.5 sm:hidden">
                <BroadcastPlayersStrip blue={blue} orange={orange} cars={cars} actions={actions} theme={theme} words={hudWords} />
              </div>
            ) : null}
          </div>

          {!failed && viewer ? (
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant="secondary" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
                {paused ? L.resume : L.pause}
              </Button>
              <Button size="sm" variant={mode === "highlights" ? "secondary" : "ghost"} aria-pressed={mode === "highlights"} onClick={() => setMode("highlights")}>
                {L.viewerHighlights}
              </Button>
              <Button size="sm" variant={mode === "full" ? "secondary" : "ghost"} aria-pressed={mode === "full"} onClick={() => setMode("full")}>
                {L.viewerFull}
              </Button>
            </div>
          ) : null}

          {showGoals ? (
            <section>
              <h3 className="card-title mb-1">{L.goalsTitle}</h3>
              {goals.some((b) => b.kind === "goal") ? (
                <ol>
                  {goals.map((b, i) => {
                    if (b.kind !== "goal") return null;
                    const seat = b.side === "a" ? match.a : match.b;
                    const names = match.series.sides[b.side].playerNames;
                    const after = bo(b.scoreAfter);
                    return (
                      <li key={i} className="flex items-center gap-3 border-t border-line py-2 text-sm">
                        <span className="w-12 shrink-0 tabular-nums text-faint">{formatDuelClock(b.period, b.clock)}</span>
                        <span className={cx("h-2 w-2 shrink-0 rounded-[1px]", seat === orangeSeat ? "bg-orange-bright" : "bg-blue-bright")} aria-hidden />
                        <span className="display min-w-0 flex-1 truncate font-semibold text-ink">{b.playerIdx === null ? "" : (names[b.playerIdx] ?? "")}</span>
                        <span className="hidden truncate text-faint sm:inline">{seatName(seats, seat)}</span>
                        <span className="display w-12 shrink-0 text-right font-bold tabular-nums text-ink">{`${after[0]}-${after[1]}`}</span>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <p className="text-sm text-sub">{L.noGoals}</p>
              )}
            </section>
          ) : null}
        </div>
      </Panel>
    </div>
  );
}
