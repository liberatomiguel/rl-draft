"use client";

/**
 * v2.2.16 (FEATURES.matchViewer, DESIGN-DECISIONS): the user's series in the match viewer. It takes the
 * series room's live step when the career's match view is "highlights" or "full"; the plan before it and
 * the end after it stay the room's (SeriesRoom.tsx).
 *
 * One card, the whole width of the screen:
 *  - the head: both sides, the round, the game and the series between them;
 *  - the stage, with the broadcast HUD on it (BroadcastHud.tsx: scoreboard, clock, players and their
 *    boost, in the look of the event's season; on a phone the players sit in a strip under the stage);
 *  - the timeline of goals and saves, then the controls (ViewerControls.tsx: pause, the timeout in "full", skips;
 *    what to watch, camera, speed, replays);
 *  - under them the players' numbers with Rocket League's points, and the two teams compared;
 *  - at the end of a game, on the stage: the score, the MVP and both box scores, before the next game.
 *
 * Every number on it is read from the viewer at the moment on screen, so the board, the timeline and the
 * stats never run ahead of the picture. The result is the career's: the viewer only plays it out.
 * Reduced motion (OS or the game's own setting) shows the tactical view and no replays.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { MATCH_VIEWER } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { useCopy } from "@/content/copy";
import { viewerArenaOf, viewerFieldColors, viewerThemeOf } from "@/engine/career/viewerScript";
import { useCareerStore } from "@/store/careerStore";
import { useSettings, viewerCameraOf, type ViewerCamera } from "@/store/settingsStore";
import { useHoldLiveLock } from "@/components/career/liveLock";
import { actionsBetween } from "./actions";
import { BroadcastHud, BroadcastPlayersStrip, type HudAction, type HudWords } from "./BroadcastHud";
import type { CareerSave } from "@/engine/career/types";
import type { SeriesResult, TournamentTeam } from "@/engine/types";
import { cx } from "@/lib/util";
import { formatLiveClock } from "@/components/match/liveModel";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { MatchStage, type MatchStageApi } from "@/components/match/viewer/MatchStage";
import { ClipSheet, useClipShare } from "@/components/match/viewer/ClipShare";
import { type RlBox, type RlLine, type ViewerCar, type ViewerMark, type ViewerState, type ViewerStyle } from "@/components/match/viewer/viewerApi";
import { CAMERAS, choiceRow, ViewerControls, type ChoiceRow } from "@/components/match/viewer/ViewerControls";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Hint } from "@/components/ui/Hint";
import { Panel } from "@/components/ui/Panel";
import { SeriesPips } from "./ScoreBug";
import { Segments } from "./Segments";
import { useCareerSkins } from "./useCareerSkins";
import { viewerScriptOfGame } from "./viewerPreview";

type Desk = ReturnType<typeof useCareerCopy>["seriesDesk"];
type ViewCopy = ReturnType<typeof useCareerCopy>["matchView"];
type Tone = "orange" | "blue";

const NO_MARKS: ViewerMark[] = [];
const NO_CARS: ViewerCar[] = [];

/** How long the end-of-game card stays before the next game (held while paused; the button goes at once). */
const END_CARD_MS = 15_000;

const TONE = {
  orange: { text: "text-orange-bright", bg: "bg-orange-bright", border: "border-orange-bright" },
  blue: { text: "text-blue-bright", bg: "bg-blue-bright", border: "border-blue-bright" },
} as const;

export function SeriesBroadcast({
  save,
  round,
  mode,
  series,
  gameIdx,
  roundKey,
  teamA,
  teamB,
  side,
  crests,
  seen,
  target,
  timeout,
  onTimeout,
  onGameEnd,
  onSkipSeries,
  onFail,
}: {
  save: CareerSave;
  /** The round's name ("Round 3", "Semifinal"). */
  round: string;
  mode: "highlights" | "full";
  /** The series so far (the games the engine has played). */
  series: SeriesResult;
  /** The game on screen. */
  gameIdx: number;
  roundKey: string;
  teamA: TournamentTeam;
  teamB: TournamentTeam;
  side: "a" | "b";
  crests: { me: ReactNode; opp: ReactNode };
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
  // v2.2.4: no way off the event while the series plays (liveLock.ts).
  useHoldLiveLock(true);
  const themeId = viewerThemeOf(save.activeEvent?.def);
  const theme = MATCH_VIEWER.hudThemes[themeId];
  const field = viewerFieldColors(themeId, save.activeEvent?.def);
  const skipReplays = save.prefs.skipReplays ?? false;
  const setSkipReplays = useCareerStore((s) => s.setSkipReplays);

  const setMatchView = useCareerStore((s) => s.setMatchView);

  // Each view has its own pace until the player picks one.
  const [chosenSpeed, setSpeed] = useState<number | null>(null);
  const speed = chosenSpeed ?? (mode === "highlights" ? MATCH_VIEWER.highlightsSpeed : MATCH_VIEWER.defaultSpeed);
  const [paused, setPaused] = useState(false);
  const camera = viewerCameraOf(useSettings((s) => s.viewerCamera)) ?? "director";
  const setSetting = useSettings((s) => s.set);
  const style: ViewerStyle = reduced ? "tactical" : camera;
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
  const clips = useClipShare();
  const lastStats = useRef(0);
  const lastBoard = useRef(0);
  const endedRef = useRef(-1);
  // The picture and its docked controls share the screen from the start. A frame later: the room first brings its
  // own head up (SeriesRoom), and the effects of a child run before its parent's.
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const id = requestAnimationFrame(() => stageRef.current?.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(id);
  }, []);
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
  const skins = useCareerSkins(save, me, opp);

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
          {C.boxScore.gameLabel(gameIdx)}{" "}
          <span className="display font-semibold tabular-nums text-ink">
            {prevOurs ? `${prev.score[0]}-${prev.score[1]}` : `${prev.score[1]}-${prev.score[0]}`}
          </span>
        </span>
      ) : null}
      <span className="display text-2xl font-bold text-ink">{V.loadingGame(gameIdx + 1)}</span>
      <span className="text-sm text-sub">{V.loading}</span>
    </span>
  );

  const myLines = box ? box.players.filter((l) => l.team === 1) : null;
  const oppLines = box ? box.players.filter((l) => l.team === 0) : null;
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
  const rows: ChoiceRow[] = [
    watchRow(V, mode, setMatchView),
    // Reduced motion plays the tactical view with no replays: neither is a choice then.
    ...(reduced ? [] : [cameraRow(V, camera, (c) => setSetting("viewerCamera", c))]),
    choiceRow({ label: D.speed, options: MATCH_VIEWER.speeds.map((id) => ({ id: id as number, text: V.speedLabel(id) })), value: speed, onChange: setSpeed }),
    // v2.2.4: from a goal straight to the next kickoff (kept in the career's prefs).
    ...(reduced
      ? []
      : [
          choiceRow({
            main: true,
            label: V.replays,
            options: [
              { id: "on", text: V.replaysOn },
              { id: "off", text: V.replaysOff },
            ],
            value: skipReplays ? "off" : "on",
            onChange: (v) => setSkipReplays(v === "off"),
          }),
        ]),
  ];

  return (
    <Panel
      strong
      // clip, not hidden: a hidden overflow would keep the controls from docking to the screen.
      className="overflow-clip p-0"
      aria-label={`${opp.name} vs ${me.name}`}
      // RLCS 2027 on: the blue side is turquoise on the whole card (numbers, timeline, end card), not only on the stage.
      style={themeId === "k27" ? ({ "--blue-bright": MATCH_VIEWER.k27UiBlue, "--color-blue-bright": MATCH_VIEWER.k27UiBlue } as React.CSSProperties) : undefined}
    >
      {/* The sides stand as on the stage: blue on the left, the player's (orange) on the right. */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-3 py-3 sm:gap-6 sm:px-5 sm:py-4">
        <SideName crest={crests.opp} name={opp.name} color={theme.teams[0]} align="left" />
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-[13px] font-semibold leading-tight text-sub sm:text-[15px]">
            <span className="block sm:inline">{round}</span> <span className="text-ink sm:ml-2">{C.boxScore.gameLabel(gameIdx + 1)}</span>
          </p>
          <SeriesPips left={seen[1]} right={seen[0]} target={target} label={D.series(seen[0], seen[1])} />
        </div>
        <SideName crest={crests.me} name={me.name} color={theme.teams[1]} align="right" />
      </div>

      <div className="space-y-4 px-3 pb-4 sm:px-5 sm:pb-5 lg:space-y-5">
        {/* The stage takes the card's width (Miguel, 08/12: beside the numbers it was too small), at the 16:9
            the cameras are framed for and never taller than the screen between the two sticky bars and the docked
            controls (R474; 17.5rem with a margin); the numbers, the calls and the moments sit under it. */}
        <div ref={stageRef} className="mx-auto min-w-0 scroll-mt-14 sm:scroll-mt-32 lg:max-w-[calc((100svh-17.5rem)*16/9)]">
          <MatchStage
            // The arena's colours are read when the viewer is made: a change of them makes a new stage.
            stageKey={field.join()}
            onClipSource={(source) => clips.keep(gameIdx, source)}
            hud={hud}
            teams={field}
            skipReplays={skipReplays}
            script={script}
            skins={skins}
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
                  paused={paused || clips.open}
                  onShare={clips.has(gameIdx) ? () => clips.share(gameIdx) : undefined}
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
          <ViewerControls
            optionsLabel={V.optionsButton}
            rows={rows}
            actions={
              <>
                <Button variant="secondary" size="sm" className="sm:min-w-24" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
                  {paused ? D.resume : D.pause}
                </Button>
                {mode === "full" ? <TimeoutButton D={D} state={timeout} onClick={onTimeout} /> : null}
              </>
            }
            skips={
              <>
                <Button variant="secondary" size="sm" onClick={() => finishGame(endCard === gameIdx)}>
                  {D.skipGame}
                </Button>
                <Button variant="secondary" size="sm" onClick={onSkipSeries}>
                  {D.skipSeries}
                </Button>
              </>
            }
          />
        </div>

        <LiveNumbers
          V={V}
          box={box}
          me={{ name: me.name, players: me.playerNames, lines: myLines }}
          opp={{ name: opp.name, players: opp.playerNames, lines: oppLines }}
        />
      </div>
      <ClipSheet clips={clips} surface="career" gameMode="career" />
    </Panel>
  );
}

/** What to watch: the pre-match screen and the live controls offer the same choice, kept in the career. */
export function watchRow(V: ViewCopy, value: "highlights" | "full" | null, onChange: (v: "highlights" | "full") => void): ChoiceRow {
  return choiceRow({ main: true, label: V.watch, options: (["highlights", "full"] as const).map((id) => ({ id, text: V.options[id].title })), value, onChange });
}

/** The camera, kept on this device. */
export function cameraRow(V: ViewCopy, value: ViewerCamera, onChange: (c: ViewerCamera) => void): ChoiceRow {
  return choiceRow({ label: V.camera, options: CAMERAS.map((id) => ({ id, text: V.cameras[id] })), value, onChange });
}

/** A side above the stage: the crest, the name, a bar of the side's colour under it. */
function SideName({ crest, name, color, align }: { crest: ReactNode; name: string; color: string; align: "left" | "right" }) {
  return (
    <div className={cx("flex min-w-0 items-center gap-1.5 max-sm:flex-col max-sm:text-center sm:gap-4", align === "right" && "sm:flex-row-reverse sm:text-right")}>
      <span className="shrink-0">{crest}</span>
      <div className="min-w-0 max-w-full">
        <p className={cx("display line-clamp-2 font-bold uppercase leading-tight text-ink [overflow-wrap:anywhere] sm:text-2xl", name.split(/\s+/).some((word) => word.length > 9) ? "text-[10px]" : "text-xs")}>{name}</p>
        <span className="mt-1.5 inline-block h-1 w-8 rounded-[1px]" style={{ background: color }} aria-hidden />
      </div>
    </div>
  );
}

/** The timeout: called for the next break, taken back with a second press; once a series. */
export function TimeoutButton({ D, state, onClick }: { D: Desk; state: "ready" | "called" | "used"; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={state === "called"}
      disabled={state === "used"}
      onClick={onClick}
      className={cx(
        "display inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:text-faint sm:min-h-9 sm:px-3.5",
        state === "called" ? "picked text-ink" : "bg-white/[0.07] text-ink enabled:hover:bg-white/[0.12]",
      )}
    >
      {state === "called" ? D.timeoutCalled : state === "used" ? D.timeoutUsed : D.timeout}
    </button>
  );
}

/** The speeds side by side; on a phone one button that steps through them, so the dock keeps to two rows. */
export function SpeedStep({ label, speeds, value, onChange, text }: { label: string; speeds: readonly number[]; value: number; onChange: (s: number) => void; text: (s: number) => string }) {
  return (
    <>
      <button
        type="button"
        aria-label={`${label} ${text(value)}`}
        onClick={() => onChange(speeds[(speeds.indexOf(value) + 1) % speeds.length])}
        className="display min-h-11 min-w-11 rounded-lg bg-white/[0.07] px-2 text-sm font-semibold tabular-nums text-ink sm:hidden"
      >
        {text(value)}
      </button>
      <Segments label={label} options={speeds} value={value} onChange={onChange} text={text} className="max-sm:hidden" />
    </>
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
    { key: "shots", label: V.stat.shots, a: mine?.shots ?? 0, b: theirs?.shots ?? 0 },
    { key: "demos", label: V.stat.demos, a: mine?.demos ?? 0, b: theirs?.demos ?? 0 },
    { key: "possession", label: V.stat.possession, a: Math.round((mine?.possession ?? 0) * 100), b: Math.round((theirs?.possession ?? 0) * 100), pct: true },
  ];
  return (
    <section className="grid gap-x-10 gap-y-5 pt-1 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]" aria-label={V.liveTitle}>
      <PlayerLines
        V={V}
        hint
        sides={[
          { ...opp, tone: "blue" },
          { ...me, tone: "orange" },
        ]}
      />
      {/* Same sides as the head: theirs on the left. */}
      <dl className="space-y-4">
        {rows.map((x) => (
          <CompareRow key={x.key} label={x.label} left={x.b} right={x.a} pct={x.pct} />
        ))}
      </dl>
    </section>
  );
}

function CompareRow({ label, left, right, pct = false }: { label: string; left: number; right: number; pct?: boolean }) {
  const total = left + right;
  const unit = pct ? "%" : "";
  return (
    <div>
      <div className="grid grid-cols-[3rem_minmax(0,1fr)_3rem] items-baseline">
        <dd className={cx("display text-left text-lg font-bold tabular-nums", left > right ? "text-ink" : "text-sub")}>{left}{unit}</dd>
        <dt className="text-center text-sm text-sub">{label}</dt>
        <dd className={cx("display text-right text-lg font-bold tabular-nums", right > left ? "text-ink" : "text-sub")}>{right}{unit}</dd>
      </div>
      <div className="mt-1 flex h-1.5 gap-0.5 overflow-hidden rounded-full" aria-hidden>
        <span className={cx("h-full transition-[width] duration-300", total > 0 ? TONE.blue.bg : "bg-white/10")} style={{ width: `${(total > 0 ? left / total : 0.5) * 100}%` }} />
        <span className={cx("h-full flex-1", total > 0 ? TONE.orange.bg : "bg-white/10")} />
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

/** Both sides' box score in one table: one header, a name row per side. `dense`: shorter rows on a phone (the end card fits the portrait stage). */
function PlayerLines({ V, sides, dense = false, hint = false }: { V: ViewCopy; sides: LinesSide[]; dense?: boolean; /** What the points count, beside their column. */ hint?: boolean }) {
  const pad = dense ? "py-0.5 sm:py-1" : "py-1.5";
  return (
    <table className="w-full table-fixed text-sm">
      <thead>
        <tr className="text-[13px] text-faint">
          <th scope="col" className="w-[40%] pb-1 text-left font-normal">
            <span className="sr-only">{V.cols.player}</span>
          </th>
          <th scope="col" className="pb-1 text-right font-normal"><span className="inline-flex items-center gap-1.5">{hint ? <Hint label={V.pointsTitle}>{V.pointsNote}</Hint> : null}{V.cols.points}</span></th>
          <th scope="col" className="pb-1 text-right font-normal">{V.cols.goals}</th>
          <th scope="col" className="pb-1 text-right font-normal">{V.cols.assists}</th>
          <th scope="col" className="pb-1 text-right font-normal">{V.cols.saves}</th>
          <th scope="col" className="pb-1 text-right font-normal">{V.cols.shots}</th>
        </tr>
      </thead>
      {sides.map((side) => {
        const rows = [0, 1, 2].map((i) => side.lines?.[i] ?? null);
        return (
          <tbody key={side.name}>
            <tr>
              <th scope="rowgroup" colSpan={6} className={cx("text-left font-normal", dense ? "pb-0.5 pt-1.5 sm:pb-1 sm:pt-2.5" : "pb-1 pt-2.5")}>
                <span className="flex items-center gap-2">
                  <span className={cx("h-2 w-2 shrink-0 rounded-[2px]", TONE[side.tone].bg)} aria-hidden />
                  <span className="truncate text-[13px] font-semibold text-sub">{side.name}</span>
                </span>
              </th>
            </tr>
            {rows.map((l, i) => (
              <tr key={i} className="border-t border-line">
                <td className={cx("truncate pr-2 font-semibold text-ink", pad)}>
                  {side.players[i] ?? ""}
                </td>
                <td className={cx("display text-right font-semibold tabular-nums text-ink", pad)}>{l?.score ?? 0}</td>
                <td className={cx("text-right tabular-nums", pad, (l?.goals ?? 0) > 0 ? "font-semibold text-ink" : "text-sub")}>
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
  onShare,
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
  /** A goal of this game as a video (absent when there is none to make). */
  onShare?: () => void;
}) {
  const { STAGE_UI } = useCopy();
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
  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-[#070a11]/[0.96] backdrop-blur-sm px-3 py-3 sm:px-6 sm:py-5">
      <div role="group" aria-label={V.endTitle(game + 1)} className="mx-auto flex min-h-full w-full max-w-[620px] flex-col justify-center">
        <p className="flex items-center justify-center gap-2 text-sm font-semibold text-sub">
          {V.endTitle(game + 1)}
          {overtime ? <Badge>{V.overtime}</Badge> : null}
        </p>
        {/* Theirs on the left, as in the head and on the stage. */}
        <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-5">
          <span className={cx("display truncate text-right text-base font-bold uppercase sm:text-2xl", won ? "text-faint" : "text-ink")}>{opp.name}</span>
          <span className="display flex items-center gap-2 text-4xl font-bold leading-none tabular-nums sm:gap-3 sm:text-6xl">
            <span className={won ? "text-faint" : "text-ink"}>{score[1]}</span>
            <span className="h-1 w-2.5 rounded-full bg-white/20 sm:w-3.5" aria-hidden />
            <span className={won ? "text-ink" : "text-faint"}>{score[0]}</span>
          </span>
          <span className={cx("display truncate text-left text-base font-bold uppercase sm:text-2xl", won ? "text-ink" : "text-faint")}>{me.name}</span>
        </div>
        {mvp ? (
          <p className="mt-3 flex items-center justify-center gap-2.5 sm:mt-4">
            <Badge tone="gold">{V.mvp}</Badge>
            <span className="display truncate text-lg font-bold text-ink sm:text-xl">{winners.players[mvp.roster] ?? ""}</span>
          </p>
        ) : null}
        {box ? (
          <div className="mt-2 sm:mt-3">
            <PlayerLines
              V={V}
              dense
              sides={[
                { ...opp, tone: "blue" },
                { ...me, tone: "orange" },
              ]}
            />
          </div>
        ) : null}
        <div className="mt-3 flex flex-wrap items-center justify-end gap-2 sm:mt-4 sm:gap-3">
          <span className="h-0.5 grow overflow-hidden rounded-[1px] bg-white/15 max-sm:basis-full" aria-hidden>
            <span className="block h-full bg-ink" style={{ width: `${Math.min(1, elapsed / END_CARD_MS) * 100}%` }} />
          </span>
          {onShare ? (
            <Button size="sm" onClick={onShare}>
              {STAGE_UI.shareGoal}
            </Button>
          ) : null}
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
