"use client";

/**
 * v2.2.16 (FEATURES.matchViewer, DESIGN-DECISIONS): the user's series in the match viewer. It takes the
 * series room's live step when the career's match view is "highlights" or "full"; the plan before it and
 * the end after it stay the room's (SeriesRoom.tsx).
 *
 * One card, the whole width of the screen:
 *  - the head: the round and the game, the mode, the series pips;
 *  - v2.2.4: the broadcast HUD ON the stage (BroadcastHud.tsx): the RLCS-cut scoreboard (names, crests, score,
 *    crests, clock, series) and each side's players with their boost and their last actions, in the look of the event's
 *    season (viewerThemeOf; on a phone the players sit in a strip under the stage). It replaced the board
 *    that sat above the stage;
 *  - the stage (landscape on a desktop, portrait on a phone, the user's side orange and at the bottom),
 *    the timeline of goals and saves under it, the controls (pause, 1x 2x 4x, 3D or tactical, skips);
 *  - beside it (under it on a phone): the live numbers with Rocket League's points, and the user's calls
 *    (the plan, and in "full" the timeout);
 *  - at the end of a game, on the stage: the final score, the MVP and both box scores, before the next game.
 *
 * Every number on it is read from the viewer at the moment on screen, so the board, the timeline and the
 * stats never run ahead of the picture. The result is the career's: the viewer only plays it out.
 * Reduced motion (OS or the game's own setting) shows the tactical view and no replays.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { MATCH_VIEWER } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { shownStyle } from "@/engine/career/matchday";
import { viewerArenaOf, viewerFieldColors, viewerThemeOf } from "@/engine/career/viewerScript";
import { useCareerStore } from "@/store/careerStore";
import { useHoldLiveLock } from "@/components/career/liveLock";
import { BroadcastHud, BroadcastPlayersStrip, type HudAction, type HudActionKind, type HudWords } from "./BroadcastHud";
import type { CareerSave } from "@/engine/career/types";
import type { SeriesPlan, SeriesResult, TournamentTeam } from "@/engine/types";
import { cx } from "@/lib/util";
import { formatLiveClock } from "@/components/match/liveModel";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { MatchStage, type MatchStageApi } from "@/components/match/viewer/MatchStage";
import { type RlBox, type RlLine, type ViewerCar, type ViewerMark, type ViewerState, type ViewerStyle } from "@/components/match/viewer/viewerApi";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { viewerScriptOfGame } from "./viewerPreview";

type Desk = ReturnType<typeof useCareerCopy>["seriesDesk"];
type ViewCopy = ReturnType<typeof useCareerCopy>["matchView"];
type Tone = "orange" | "blue";

const NO_MARKS: ViewerMark[] = [];
const NO_CARS: ViewerCar[] = [];

/** What a player did since the last look at the box (v2.2.4): the counts that went up, in order of weight. */
export function actionsBetween(prev: RlLine, next: RlLine): HudActionKind[] {
  const out: HudActionKind[] = [];
  if (next.goals > prev.goals) out.push("goal");
  if (next.assists > prev.assists) out.push("assist");
  if (next.epicSaves > prev.epicSaves) out.push("epicSave");
  else if (next.saves > prev.saves) out.push("save");
  if (next.shots - prev.shots > next.goals - prev.goals) out.push("shot");
  if (next.demos > prev.demos) out.push("demo");
  return out;
}
/** How long the end-of-game card stays before the next game (held while paused; the button goes at once). */
const END_CARD_MS = 15_000;

const TONE = {
  orange: { text: "text-orange-bright", bg: "bg-orange-bright", border: "border-orange-bright" },
  blue: { text: "text-blue-bright", bg: "bg-blue-bright", border: "border-blue-bright" },
} as const;

/** The series score as pips: the games each side needs, filled as they win them (ours orange, theirs blue). */
export function SeriesPips({ myWins, oppWins, target, label }: { myWins: number; oppWins: number; target: number; label: string }) {
  const row = (wins: number, tone: string) => (
    <span className="flex gap-1">
      {Array.from({ length: target }, (_, i) => (
        <span key={i} className={cx("h-2 w-4 rounded-[1px]", i < wins ? tone : "bg-line-strong")} />
      ))}
    </span>
  );
  return (
    <span className="flex items-center gap-3" role="img" aria-label={label}>
      {row(myWins, "bg-orange-bright")}
      <span className="display text-sm font-semibold tabular-nums text-ink" aria-hidden>
        {myWins}-{oppWins}
      </span>
      {row(oppWins, "bg-blue-bright")}
    </span>
  );
}

export function SeriesBroadcast({
  save,
  label,
  mode,
  series,
  gameIdx,
  roundKey,
  teamA,
  teamB,
  side,
  planA,
  planB,
  crests,
  bestOf,
  seen,
  target,
  timeout,
  onTimeout,
  onGameEnd,
  onSkipSeries,
  onFail,
}: {
  save: CareerSave;
  label: string;
  mode: "highlights" | "full";
  /** The series so far (the games the engine has played). */
  series: SeriesResult;
  /** The game on screen. */
  gameIdx: number;
  roundKey: string;
  teamA: TournamentTeam;
  teamB: TournamentTeam;
  side: "a" | "b";
  planA: SeriesPlan;
  planB: SeriesPlan;
  crests: { me: ReactNode; opp: ReactNode };
  bestOf: number;
  /** The series score of the games already shown, ours first. */
  seen: [number, number];
  target: number;
  timeout: "ready" | "called" | "used";
  onTimeout: () => void;
  /** The game on screen is over (watched or skipped); its box when the viewer has the whole game. */
  onGameEnd: (box: RlBox | null) => void;
  onSkipSeries: () => void;
  /** The viewer cannot run here: the room falls back to the match center. */
  onFail: () => void;
}) {
  const C = useCareerCopy();
  const D = C.seriesDesk;
  const V = C.matchView;
  const reduced = useMatchReducedMotion();
  const me = side === "a" ? teamA : teamB;
  const opp = side === "a" ? teamB : teamA;
  const myPlan = side === "a" ? planA : planB;
  // v2.2.4: no way off the event while the series plays (liveLock.ts).
  useHoldLiveLock(true);
  const themeId = viewerThemeOf(save.activeEvent?.def);
  const theme = MATCH_VIEWER.hudThemes[themeId];
  const field = viewerFieldColors(themeId, save.activeEvent?.def);
  const skipReplays = save.prefs.skipReplays ?? false;
  const setSkipReplays = useCareerStore((s) => s.setSkipReplays);

  const [speed, setSpeed] = useState<number>(
    mode === "highlights" ? MATCH_VIEWER.highlightsSpeed : MATCH_VIEWER.defaultSpeed,
  );
  const [paused, setPaused] = useState(false);
  const [chosenStyle, setChosenStyle] = useState<ViewerStyle>("3d");
  const style: ViewerStyle = reduced ? "tactical" : chosenStyle;
  // What the viewer shows, tagged with its game: a new game starts from nothing.
  const [live, setLive] = useState<{ game: number; vs: ViewerState | null; box: RlBox | null; marks: ViewerMark[]; cars: ViewerCar[] }>({
    game: gameIdx,
    vs: null,
    box: null,
    marks: [],
    cars: [],
  });
  // v2.2.4: the players' last actions beside their names on the HUD (from the box's counts going up).
  const [actions, setActions] = useState<HudAction[]>([]);
  const prevLines = useRef<{ game: number; lines: Map<number, RlLine> }>({ game: -1, lines: new Map() });
  const actionId = useRef(0);
  const fresh = live.game === gameIdx;
  const vs = fresh ? live.vs : null;
  const box = fresh ? live.box : null;
  const marks = fresh ? live.marks : NO_MARKS;
  const cars = fresh ? live.cars : NO_CARS;
  const apiRef = useRef<MatchStageApi | null>(null);
  const lastStats = useRef(0);
  const lastBoard = useRef(0);
  const endedRef = useRef(-1);
  // The game whose end card is on the stage (the viewer has finished it; the room has not moved on yet).
  const [endCard, setEndCard] = useState(-1);
  // The bundle can play the game again with its timeline (0.8 on); read once the stage has a viewer.
  const [canReplay, setCanReplay] = useState(false);

  // One script per game: the plans can move at a break, never inside a game.
  const game = series.games[gameIdx];
  const hasGame = Boolean(game);
  // Built from the save the way the preload built it (viewerPreview.ts), so a game simulated ahead is found.
  const script = useMemo(
    () => (game ? viewerScriptOfGame(save, gameIdx) : null),
    // Keyed by the game: a later game added to `series` must not reload this one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [roundKey, gameIdx, hasGame],
  );
  const arena = viewerArenaOf(gameIdx);

  const words = useMemo(
    () => ({ goal: V.goal, shot: V.shot, save: V.save, epicSave: V.epicSave, demo: V.demo, replay: V.replay, assist: V.assist }),
    [V],
  );

  // A count that went up is an action shown for a few seconds; a new game, a rewatch or a seek back (counts
  // going down) starts the comparison afresh without showing anything.
  const noteActions = (b: RlBox) => {
    const seen = prevLines.current;
    const fresh = seen.game !== gameIdx;
    const lines = new Map(b.players.map((l) => [l.car, l]));
    const back = !fresh && b.players.some((l) => {
      const p = seen.lines.get(l.car);
      return p !== undefined && (l.touches < p.touches || l.score < p.score);
    });
    const found: HudAction[] = [];
    if (!fresh && !back) {
      for (const l of b.players) {
        const p = seen.lines.get(l.car);
        if (!p) continue;
        for (const kind of actionsBetween(p, l)) found.push({ id: ++actionId.current, car: l.car, kind });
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
    if (stats) lastStats.current = now;
    const api = apiRef.current;
    const nextBox = stats && api ? api.box() : null;
    if (nextBox) noteActions(nextBox);
    setLive((prev) => {
      const same = prev.game === gameIdx;
      return {
        game: gameIdx,
        vs: board ? s : same ? prev.vs : null,
        box: nextBox ?? (same ? prev.box : null),
        marks: stats && api ? api.marks() : same ? prev.marks : NO_MARKS,
        cars: board && api ? api.cars() : same ? prev.cars : NO_CARS,
      };
    });
  };

  const finishGame = (watched: boolean) => {
    if (endedRef.current === gameIdx) return;
    endedRef.current = gameIdx;
    const api = apiRef.current;
    onGameEnd(watched && api ? api.box(Infinity) : null);
  };

  // The board, oriented: ours (viewer team 1) on the left.
  const myScore = vs ? vs.score[1] : 0;
  const oppScore = vs ? vs.score[0] : 0;
  const over = vs?.over ?? false;
  const clockText = over ? D.final : vs ? formatLiveClock(vs.overtime ? "overtime" : "regulation", vs.clock) : "5:00";
  const prev = gameIdx > 0 ? series.games[gameIdx - 1] : undefined;
  const prevOurs = prev ? prev.winnerTeamId === me.id : false;

  const loading = (
    <span className="flex flex-col items-center gap-1.5">
      {prev ? (
        <span className="text-sm text-sub">
          <span className="kicker mr-2">{C.boxScore.game(gameIdx)}</span>
          <span className={cx("display font-semibold tabular-nums", prevOurs ? "text-orange-bright" : "text-blue-bright")}>
            {prevOurs ? `${prev.score[0]}-${prev.score[1]}` : `${prev.score[1]}-${prev.score[0]}`}
          </span>
        </span>
      ) : null}
      <span className="display text-2xl font-bold text-ink">{V.loadingGame(gameIdx + 1)}</span>
      <span className="kicker">{V.loading}</span>
    </span>
  );

  const myLines = box ? box.players.filter((l) => l.team === 1) : null;
  const oppLines = box ? box.players.filter((l) => l.team === 0) : null;
  // The event, then the round (the best-of is in the series segments), above the stage.
  const header = [save.activeEvent?.def.name, ...label.split(" · ").slice(0, -1)].filter(Boolean).join(" | ");
  const hudWords: HudWords = {
    label: V.hudLabel(opp.name, me.name),
    boost: V.boost,
    demolished: V.demolished,
    actions: { goal: V.goal, shot: V.shot, save: V.save, epicSave: V.epicSave, assist: V.assistTag, demo: V.demo },
  };
  const hudBlue = { name: opp.name, crest: crests.opp, players: opp.playerNames };
  const hudOrange = { name: me.name, crest: crests.me, players: me.playerNames };
  const hudActions = fresh ? actions : [];
  const hud = (
    <BroadcastHud
      blue={hudBlue}
      orange={hudOrange}
      score={[oppScore, myScore]}
      clock={clockText}
      overtime={vs?.overtime ?? false}
      over={over}
      series={{ blue: seen[1], orange: seen[0], target }}
      cars={cars}
      actions={hudActions}
      theme={theme}
      words={hudWords}
    />
  );
  const goals = marks.filter((m) => m.kind === "goal").length;
  const saves = marks.length - goals;

  return (
    <Panel
      strong
      className="overflow-hidden p-0"
      aria-label={label}
      // RLCS 2027 on: the blue side is turquoise on the whole card (numbers, timeline, end card), not only on the stage.
      style={themeId === "k27" ? ({ "--blue-bright": MATCH_VIEWER.k27UiBlue, "--color-blue-bright": MATCH_VIEWER.k27UiBlue } as React.CSSProperties) : undefined}
    >
      {/* The head: where we are, how it is shown, the series. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-4 py-3 sm:px-5">
        <p className="kicker min-w-0 truncate">
          {label} <span className="text-faint">·</span> {D.gameOf(gameIdx + 1, bestOf).split(" · ")[0]}
        </p>
        <span className="flex items-center gap-4">
          <span className="display hidden text-xs font-semibold uppercase tracking-[0.08em] text-sub sm:inline">{V.modeTag[mode]}</span>
          <SeriesPips myWins={seen[0]} oppWins={seen[1]} target={target} label={D.series(seen[0], seen[1])} />
        </span>
      </div>

      {/* The sides, above the stage (Miguel, 11/12: the names left the HUD), in the HUD's order and colours:
          blue on the left, the user (orange) on the right. */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <SideName crest={crests.opp} name={opp.name} color={theme.teams[0]} align="left" />
        {/* The event and the round, in the event's colour (they left the HUD to keep it small). */}
        <p className="display hidden max-w-[34ch] truncate text-center text-xs font-semibold uppercase tracking-[0.1em] sm:block" style={{ color: theme.header }}>
          {header}
        </p>
        <div className="col-start-3 flex min-w-0 justify-end">
          <SideName crest={crests.me} name={me.name} color={theme.teams[1]} align="right" own />
        </div>
      </div>

      <div className="space-y-4 px-3 pb-4 sm:px-5 sm:pb-5 lg:space-y-5">
        {/* The stage takes the card's width (Miguel, 08/12: beside the numbers it was too small), at the 16:9
            the cameras are framed for and never taller than the screen under the two sticky bars (163 px; 11rem
            with a margin); the numbers, the calls and the moments sit under it. */}
        <div className="mx-auto min-w-0 lg:max-w-[calc((100svh-11rem)*16/9)]">
          <MatchStage
            // The arena's colours are read when the viewer is made: a change of them makes a new stage.
            key={field.join()}
            hud={hud}
            teams={field}
            skipReplays={skipReplays}
            script={script}
            mode={mode}
            speed={speed}
            paused={paused}
            style={style}
            arena={arena}
            words={words}
            apiRef={apiRef}
            onState={onState}
            onEnd={() => {
              setCanReplay(apiRef.current?.canRewatch() ?? false);
              setEndCard(gameIdx);
            }}
            onFail={onFail}
            loadingLabel={loading}
            bufferingLabel={V.buffering}
            overlay={
              endCard === gameIdx ? (
                <EndCard
                  V={V}
                  game={gameIdx}
                  score={[myScore, oppScore]}
                  overtime={vs?.overtime ?? false}
                  box={box}
                  me={{ name: me.name, players: me.playerNames, lines: myLines }}
                  opp={{ name: opp.name, players: opp.playerNames, lines: oppLines }}
                  last={seen[0] + (myScore > oppScore ? 1 : 0) >= target || seen[1] + (oppScore > myScore ? 1 : 0) >= target}
                  paused={paused}
                  onNext={() => finishGame(true)}
                  onReplay={
                    canReplay
                      ? () => {
                          setPaused(false);
                          setEndCard(-1);
                          apiRef.current?.rewatch();
                        }
                      : undefined
                  }
                />
              ) : null
            }
          />
          {vs ? (
            <div className="mt-1.5 sm:hidden">
              <BroadcastPlayersStrip blue={hudBlue} orange={hudOrange} cars={cars} actions={hudActions} theme={theme} words={hudWords} />
            </div>
          ) : null}

          <ViewerTrack
            marks={marks}
            clock={vs?.clock ?? 300}
            overtime={vs?.overtime ?? false}
            over={over}
            label={V.timelineLabel(goals, saves)}
            legend={{ goal: V.goal, save: V.save }}
          />

          {/* Controls. Phone: docked, with the timeout in reach (in "full"). */}
          <div className="action-dock mt-3 flex flex-wrap items-center gap-2 sm:mt-4">
            {mode === "full" ? (
              <span className="sm:hidden">
                <TimeoutButton D={D} state={timeout} onClick={onTimeout} />
              </span>
            ) : null}
            <Button variant="secondary" size="sm" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
              {paused ? D.resume : D.pause}
            </Button>
            <button
              type="button"
              aria-label={`${D.speed} ${V.speedLabel(speed)}`}
              onClick={() => {
                const all = MATCH_VIEWER.speeds as readonly number[];
                setSpeed(all[(all.indexOf(speed) + 1) % all.length]);
              }}
              className="display min-h-11 min-w-11 rounded-[7px] border border-line px-3 text-xs font-semibold tabular-nums text-ink sm:hidden"
            >
              {V.speedLabel(speed)}
            </button>
            <Segmented
              label={D.speed}
              className="hidden sm:flex"
              options={MATCH_VIEWER.speeds.map((s) => ({ id: s, text: V.speedLabel(s) }))}
              value={speed}
              onChange={setSpeed}
            />
            <Segmented
              label={V.view}
              options={[
                { id: "3d" as const, text: V.view3d },
                { id: "tactical" as const, text: V.viewTactical },
              ]}
              value={style}
              disabled={reduced}
              onChange={setChosenStyle}
            />
            {/* v2.2.4: the goal replays skipped from the goal straight to the next kickoff (kept in the career's prefs). */}
            <button
              type="button"
              role="switch"
              aria-checked={skipReplays}
              onClick={() => setSkipReplays(!skipReplays)}
              disabled={reduced}
              className={cx(
                "display flex min-h-9 items-center gap-2 rounded-[7px] border px-3 text-xs font-semibold uppercase tracking-[0.06em] transition-colors disabled:opacity-50",
                skipReplays ? "border-orange-bright/70 text-ink" : "border-line text-sub hover:text-ink",
              )}
            >
              <span
                className={cx("relative h-3.5 w-6 rounded-full transition-colors", skipReplays ? "bg-orange-bright" : "bg-line-strong")}
                aria-hidden
              >
                <span className={cx("absolute top-0.5 size-2.5 rounded-full bg-ink transition-[left]", skipReplays ? "left-3" : "left-0.5")} />
              </span>
              {V.skipReplays}
            </button>
            <span className="ml-auto flex flex-wrap gap-2">
              <Button variant="ghost" size="sm" onClick={() => finishGame(endCard === gameIdx)}>
                {D.skipGame}
              </Button>
              <Button variant="ghost" size="sm" onClick={onSkipSeries}>
                {D.skipSeries}
              </Button>
            </span>
          </div>
          {reduced ? <p className="mt-2 text-xs text-faint">{V.reducedNote}</p> : null}
        </div>

        <aside className="grid min-w-0 gap-4 md:grid-cols-2 lg:gap-5" aria-label={V.liveTitle}>
          <LiveNumbers
            V={V}
            box={box}
            me={{ name: me.name, players: me.playerNames, lines: myLines }}
            opp={{ name: opp.name, players: opp.playerNames, lines: oppLines }}
          />
          <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
            <Calls D={D} V={V} mode={mode} plan={myPlan} me={me} opp={opp} timeout={timeout} onTimeout={onTimeout} />
            {/* Desktop: the rest of the numbers' height, the list scrolling inside. */}
            <div className="relative hidden min-h-40 grow lg:block">
              <Moments V={V} marks={marks} names={[opp.playerNames, me.playerNames]} className="absolute inset-0 flex" />
            </div>
          </div>
        </aside>
      </div>
    </Panel>
  );
}

/** A side above the stage: the crest, the name, a bar of the side's colour under it. */
function SideName({ crest, name, color, align, own = false }: { crest: ReactNode; name: string; color: string; align: "left" | "right"; own?: boolean }) {
  return (
    <div className={cx("flex min-w-0 items-center gap-2.5 sm:gap-3", align === "right" && "flex-row-reverse text-right")}>
      <span className="shrink-0">{crest}</span>
      <div className="min-w-0">
        <p className={cx("display truncate text-sm leading-tight text-ink sm:text-xl", own ? "font-bold" : "font-semibold")}>{name}</p>
        <span className="mt-1.5 inline-block h-1 w-8 rounded-[1px]" style={{ background: color }} aria-hidden />
      </div>
    </div>
  );
}

function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
  disabled = false,
  className,
}: {
  label: string;
  options: readonly { id: T; text: string }[];
  value: T;
  onChange: (v: T) => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("flex overflow-hidden rounded-[7px] border border-line", disabled && "opacity-60", className)} role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={String(o.id)}
          type="button"
          aria-pressed={value === o.id}
          disabled={disabled}
          onClick={() => onChange(o.id)}
          className={cx(
            "display min-h-11 min-w-11 px-3 text-xs font-semibold tabular-nums transition-colors sm:min-h-9",
            value === o.id ? "bg-white/[0.08] text-ink" : "text-sub hover:text-ink",
            disabled && "cursor-not-allowed hover:text-sub",
          )}
        >
          {o.text}
        </button>
      ))}
    </div>
  );
}

function TimeoutButton({ D, state, onClick, full = false }: { D: Desk; state: "ready" | "called" | "used"; onClick: () => void; full?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={state === "called"}
      disabled={state === "used"}
      onClick={onClick}
      className={cx(
        "display inline-flex min-h-11 items-center justify-center gap-2 rounded-[7px] border px-3 text-sm font-semibold uppercase tracking-[0.05em] transition-colors",
        full && "w-full",
        state === "called"
          ? "border-orange bg-orange/10 text-orange-bright"
          : state === "used"
            ? "cursor-not-allowed border-line text-faint"
            : "border-line-strong text-ink hover:border-orange/70",
      )}
    >
      {state === "called" ? D.timeoutCalled : state === "used" ? D.timeoutUsed : D.timeout}
      {state === "ready" ? <span className="text-xs font-medium normal-case tracking-normal text-faint">{D.timeoutLeft}</span> : null}
    </button>
  );
}

/**
 * The game's 5:00 as a line under the stage, filling with the clock. Each goal and save shown so far sits
 * at its second: ours above the line (orange), theirs under it (blue); a goal is a bar, a save a ring.
 * Overtime marks sit at the end.
 */
function ViewerTrack({
  marks,
  clock,
  overtime,
  over,
  label,
  legend,
}: {
  marks: ViewerMark[];
  clock: number;
  overtime: boolean;
  over: boolean;
  label: string;
  legend: { goal: string; save: string };
}) {
  const REG = 300;
  const at = (m: { clock: number; overtime: boolean }) => (m.overtime ? 1 : Math.min(1, Math.max(0, (REG - m.clock) / REG)));
  const played = over || overtime ? 1 : at({ clock, overtime: false });
  return (
    <div className="mt-3">
      <div className="relative h-10" role="img" aria-label={label}>
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line-strong" />
        <div className={cx("absolute left-0 top-1/2 h-0.5 -translate-y-1/2 rounded-[1px]", overtime && !over ? "bg-orange-bright" : "bg-sub")} style={{ width: `${played * 100}%` }} />
        {marks.map((m, i) => {
          const ours = m.team === 1;
          const tone = ours ? TONE.orange : TONE.blue;
          const left = `${at(m) * 100}%`;
          return m.kind === "goal" ? (
            <span
              key={i}
              className={cx("absolute h-3.5 w-1 -translate-x-1/2 rounded-[1px]", tone.bg, ours ? "top-[3px]" : "bottom-[3px]")}
              style={{ left }}
            />
          ) : (
            <span
              key={i}
              className={cx("absolute size-2 -translate-x-1/2 rounded-full border-[1.5px] bg-[#0d1322]", tone.border, ours ? "top-[7px]" : "bottom-[7px]")}
              style={{ left }}
            />
          );
        })}
      </div>
      <div className="display flex items-center justify-between text-[11px] font-semibold tabular-nums text-faint">
        <span>5:00</span>
        <span className="flex items-center gap-4 font-medium" aria-hidden>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-1 rounded-[1px] bg-sub" />
            {legend.goal}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full border-[1.5px] border-sub" />
            {legend.save}
          </span>
        </span>
        <span>{overtime ? "OT" : "0:00"}</span>
      </div>
    </div>
  );
}

/** The goals and saves so far, newest first, with who made them (desktop: under the controls). */
function Moments({ V, marks, names, className }: { V: ViewCopy; marks: ViewerMark[]; names: [string[], string[]]; className?: string }) {
  const list = [...marks].reverse();
  return (
    <section className={cx("flex-col overflow-hidden rounded-[10px] border border-line bg-white/[0.015]", className)}>
      <h3 className="kicker px-4 pt-3">{V.moments}</h3>
      {list.length === 0 ? (
        <p className="px-4 pb-3 pt-2 text-sm text-faint">{V.momentsEmpty}</p>
      ) : (
        <ol className="mt-1 min-h-0 flex-1 overflow-y-auto px-4 pb-1.5">
          {list.map((m) => {
            const tone = m.team === 1 ? TONE.orange : TONE.blue;
            return (
              <li
                key={`${m.t}-${m.kind}-${m.car}`}
                className="grid grid-cols-[3.25rem_6rem_minmax(0,1fr)] items-center gap-2 border-t border-line py-1.5 first:border-t-0"
              >
                <span className="display text-[13px] font-semibold tabular-nums text-sub">
                  {formatLiveClock(m.overtime ? "overtime" : "regulation", m.clock)}
                </span>
                <span className={cx("display flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em]", tone.text)}>
                  {m.kind === "goal" ? (
                    <span className={cx("h-3 w-1 shrink-0 rounded-[1px]", tone.bg)} aria-hidden />
                  ) : (
                    <span className={cx("size-2 shrink-0 rounded-full border-[1.5px]", tone.border)} aria-hidden />
                  )}
                  {m.kind === "goal" ? V.goal : V.save}
                </span>
                <span className="truncate text-sm text-ink">{names[m.team][m.car % 3] ?? ""}</span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

function LiveNumbers({
  V,
  box,
  me,
  opp,
}: {
  V: ViewCopy;
  box: RlBox | null;
  me: { name: string; players: string[]; lines: RlLine[] | null };
  opp: { name: string; players: string[]; lines: RlLine[] | null };
}) {
  const mine = box?.teams[1];
  const theirs = box?.teams[0];
  const rows: { key: string; label: string; a: number; b: number; pct?: boolean }[] = [
    { key: "points", label: V.stat.points, a: mine?.score ?? 0, b: theirs?.score ?? 0 },
    { key: "shots", label: V.stat.shots, a: mine?.shots ?? 0, b: theirs?.shots ?? 0 },
    { key: "saves", label: V.stat.saves, a: mine?.saves ?? 0, b: theirs?.saves ?? 0 },
    { key: "demos", label: V.stat.demos, a: mine?.demos ?? 0, b: theirs?.demos ?? 0 },
    { key: "possession", label: V.stat.possession, a: Math.round((mine?.possession ?? 0) * 100), b: Math.round((theirs?.possession ?? 0) * 100), pct: true },
  ];
  return (
    <section className="rounded-[10px] border border-line bg-white/[0.015] p-4">
      <h3 className="kicker">{V.liveTitle}</h3>
      <dl className="mt-3 space-y-2">
        {rows.map((r) => (
          <CompareRow key={r.key} label={r.label} a={r.a} b={r.b} pct={r.pct} />
        ))}
      </dl>
      <div className="mt-4 border-t border-line pt-3">
        <PlayerLines
          V={V}
          sides={[
            { ...me, tone: "orange" },
            { ...opp, tone: "blue" },
          ]}
        />
      </div>
      {/* The whole scale is long: one line that opens it, so the column stays the height of the numbers. */}
      <details className="group mt-2 text-xs leading-snug text-faint">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 select-none hover:text-sub sm:min-h-7 [&::-webkit-details-marker]:hidden">
          <span aria-hidden className="inline-block transition-transform group-open:rotate-90 motion-reduce:transition-none">
            ›
          </span>
          {V.pointsTitle}
        </summary>
        <p className="pb-1 text-[11px]">{V.pointsNote}</p>
      </details>
    </section>
  );
}

function CompareRow({ label, a, b, pct = false }: { label: string; a: number; b: number; pct?: boolean }) {
  const total = a + b;
  const shareA = total > 0 ? a / total : 0.5;
  return (
    <div>
      <div className="grid grid-cols-[3rem_minmax(0,1fr)_3rem] items-baseline">
        <dd className={cx("display text-left text-base font-semibold tabular-nums", a > b ? "text-ink" : "text-sub")}>
          {a}
          {pct ? "%" : ""}
        </dd>
        <dt className="kicker text-center">{label}</dt>
        <dd className={cx("display text-right text-base font-semibold tabular-nums", b > a ? "text-ink" : "text-sub")}>
          {b}
          {pct ? "%" : ""}
        </dd>
      </div>
      <div className="mt-1 flex h-1 gap-0.5 overflow-hidden rounded-[1px]" aria-hidden>
        <span className={cx("h-full transition-[width] duration-300", total > 0 ? TONE.orange.bg : "bg-line-strong")} style={{ width: `${shareA * 100}%` }} />
        <span className={cx("h-full flex-1", total > 0 ? TONE.blue.bg : "bg-line-strong")} />
      </div>
    </div>
  );
}

interface LinesSide {
  name: string;
  players: string[];
  lines: RlLine[] | null;
  tone: Tone;
}

/** Both sides' box score in one table: one header, a name row per side, the best of each in the display face. */
/** `dense`: shorter rows on a phone (the end card fits the portrait stage). */
function PlayerLines({ V, sides, dense = false }: { V: ViewCopy; sides: LinesSide[]; dense?: boolean }) {
  const pad = dense ? "py-0.5 sm:py-1" : "py-1";
  return (
    <table className="w-full table-fixed text-sm">
      <thead>
        <tr className="kicker">
          <th scope="col" className="w-[40%] pb-1 text-left font-medium">
            <span className="sr-only">{V.cols.player}</span>
          </th>
          <th scope="col" className="pb-1 text-right font-medium">{V.cols.points}</th>
          <th scope="col" className="pb-1 text-right font-medium">{V.cols.goals}</th>
          <th scope="col" className="pb-1 text-right font-medium">{V.cols.assists}</th>
          <th scope="col" className="pb-1 text-right font-medium">{V.cols.saves}</th>
          <th scope="col" className="pb-1 text-right font-medium">{V.cols.shots}</th>
        </tr>
      </thead>
      {sides.map((side) => {
        const rows = [0, 1, 2].map((i) => side.lines?.[i] ?? null);
        const best = rows.reduce((m, l, i) => ((l?.score ?? 0) > (rows[m]?.score ?? 0) ? i : m), 0);
        return (
          <tbody key={side.name}>
            <tr>
              <th scope="rowgroup" colSpan={6} className={cx("text-left font-normal", dense ? "pb-0.5 pt-1.5 sm:pb-1 sm:pt-2.5" : "pb-1 pt-2.5")}>
                <span className="flex items-center gap-2">
                  <span className={cx("h-2 w-2 shrink-0 rounded-[2px]", TONE[side.tone].bg)} aria-hidden />
                  <span className="display truncate text-[13px] font-semibold text-sub">{side.name}</span>
                </span>
              </th>
            </tr>
            {rows.map((l, i) => (
              <tr key={i} className="border-t border-line">
                <td className={cx("truncate pr-2", pad, i === best && (l?.score ?? 0) > 0 ? "display font-semibold text-ink" : "text-ink")}>
                  {side.players[i] ?? ""}
                </td>
                <td className={cx("display text-right font-semibold tabular-nums text-ink", pad)}>{l?.score ?? 0}</td>
                <td className={cx("text-right tabular-nums", pad, (l?.goals ?? 0) > 0 ? cx("font-semibold", TONE[side.tone].text) : "text-sub")}>
                  {l?.goals ?? 0}
                </td>
                <td className={cx("text-right tabular-nums text-sub", pad)}>{l?.assists ?? 0}</td>
                <td className={cx("text-right tabular-nums text-sub", pad)}>{l?.saves ?? 0}</td>
                <td className={cx("text-right tabular-nums text-sub", pad)}>{l?.shots ?? 0}</td>
              </tr>
            ))}
          </tbody>
        );
      })}
    </table>
  );
}

/**
 * The end of a game, on the stage (Miguel, 08/12): the final score, the MVP (Rocket League's: the most points on
 * the winning side) and both box scores, then the next game after END_CARD_MS or at the button.
 */
function EndCard({
  V,
  game,
  score,
  overtime,
  box,
  me,
  opp,
  last,
  paused,
  onNext,
  onReplay,
}: {
  V: ViewCopy;
  game: number;
  score: [number, number];
  overtime: boolean;
  box: RlBox | null;
  me: { name: string; players: string[]; lines: RlLine[] | null };
  opp: { name: string; players: string[]; lines: RlLine[] | null };
  last: boolean;
  paused: boolean;
  onNext: () => void;
  /** The game again with the stage's timeline (absent when the bundle cannot). */
  onReplay?: () => void;
}) {
  const [elapsed, setElapsed] = useState(0);
  const next = useRef(onNext);
  useEffect(() => {
    next.current = onNext;
  });
  useEffect(() => {
    if (paused) return;
    let at = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const step = now - at;
      at = now;
      setElapsed((e) => e + step);
    }, 100);
    return () => window.clearInterval(id);
  }, [paused]);
  const done = elapsed >= END_CARD_MS;
  useEffect(() => {
    if (done) next.current();
  }, [done]);

  const won = score[0] > score[1];
  const winners = won ? me : opp;
  const mvp = (winners.lines ?? []).reduce<RlLine | null>(
    (m, l) => (!m || l.score > m.score || (l.score === m.score && l.goals > m.goals) ? l : m),
    null,
  );
  const tone: Tone = won ? "orange" : "blue";
  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-[#070a11]/[0.96] backdrop-blur-sm px-3 py-3 sm:px-6 sm:py-5">
      <div role="group" aria-label={V.endTitle(game + 1)} className="mx-auto flex min-h-full w-full max-w-[620px] flex-col justify-center">
        <p className="kicker text-center">
          {V.endTitle(game + 1)}
          {overtime ? <span className="!text-orange-bright"> · {V.overtime}</span> : null}
        </p>
        <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-5">
          <span className={cx("display truncate text-right text-base font-semibold sm:text-xl", TONE.orange.text)}>{me.name}</span>
          <span className="display flex items-baseline gap-2 text-4xl font-bold leading-none tabular-nums sm:gap-3 sm:text-6xl">
            <span className={won ? "text-ink" : "text-faint"}>{score[0]}</span>
            <span className="text-2xl text-faint sm:text-3xl" aria-hidden>
              :
            </span>
            <span className={won ? "text-faint" : "text-ink"}>{score[1]}</span>
          </span>
          <span className={cx("display truncate text-left text-base font-semibold sm:text-xl", TONE.blue.text)}>{opp.name}</span>
        </div>
        {mvp ? (
          <div className="mt-3 flex items-center justify-center gap-3 rounded-[8px] border border-line bg-white/[0.03] px-4 py-2 sm:mt-4 sm:py-2.5">
            <span className={cx("display text-sm font-bold uppercase tracking-[0.14em] sm:text-base", TONE[tone].text)}>{V.mvp}</span>
            <span className="display truncate text-lg font-bold text-ink sm:text-2xl">{winners.players[mvp.roster] ?? ""}</span>
            <span className="shrink-0 text-xs text-sub sm:text-sm">
              <span className="display font-semibold tabular-nums text-ink">{mvp.score}</span> {V.cols.points}
            </span>
          </div>
        ) : null}
        {box ? (
          <div className="mt-2 sm:mt-3">
            <PlayerLines
              V={V}
              dense
              sides={[
                { ...me, tone: "orange" },
                { ...opp, tone: "blue" },
              ]}
            />
          </div>
        ) : null}
        <div className="mt-3 flex items-center gap-3 sm:mt-4">
          <span className="h-0.5 grow overflow-hidden rounded-[1px] bg-line-strong" aria-hidden>
            <span className="block h-full bg-orange-bright" style={{ width: `${Math.min(1, elapsed / END_CARD_MS) * 100}%` }} />
          </span>
          {onReplay ? (
            <Button size="sm" onClick={onReplay}>
              {V.endReplay}
            </Button>
          ) : null}
          <Button variant="primary" size="sm" onClick={onNext}>
            {last ? V.endResult : V.endNext}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** The user's calls for the series: the plan as it stands, and the timeout in "full". */
function Calls({
  D,
  V,
  mode,
  plan,
  me,
  opp,
  timeout,
  onTimeout,
}: {
  D: Desk;
  V: ViewCopy;
  mode: "highlights" | "full";
  plan: SeriesPlan;
  me: TournamentTeam;
  opp: TournamentTeam;
  timeout: "ready" | "called" | "used";
  onTimeout: () => void;
}) {
  // No approach picked: the team plays its own game, and the row says so.
  const style = shownStyle(me, plan);
  const marked = plan.mark !== undefined ? opp.playerNames[plan.mark] : undefined;
  const coach = mode === "highlights";
  const rows: { label: string; value: string; coach: boolean }[] = [
    { label: D.approach, value: style ? (plan.style ? D.styles[style] : D.ourGame(D.styles[style])) : "", coach: false },
    { label: D.risk, value: D.risks[plan.kickoff], coach },
    { label: D.shutDown, value: marked ?? V.nobody, coach },
  ].filter((r) => r.value);
  return (
    <section className="rounded-[10px] border border-line bg-white/[0.015] p-4">
      <h3 className="kicker">{V.callsTitle}</h3>
      <dl className="mt-3 space-y-2">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-3">
            <dt className="text-sm text-sub">{r.label}</dt>
            <dd className="flex min-w-0 items-baseline justify-end gap-2">
              {r.coach ? <span className="kicker">{D.coachPick}</span> : null}
              <span className="display text-right text-[15px] font-semibold leading-tight text-ink">{r.value}</span>
            </dd>
          </div>
        ))}
      </dl>
      {mode === "full" ? (
        <div className="mt-4 hidden sm:block">
          <TimeoutButton D={D} state={timeout} onClick={onTimeout} full />
        </div>
      ) : (
        <p className="mt-3 border-t border-line pt-3 text-sm text-sub">{V.coachBreaks}</p>
      )}
    </section>
  );
}
