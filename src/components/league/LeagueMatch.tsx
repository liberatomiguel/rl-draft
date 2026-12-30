"use client";

/**
 * v2.3 friends league: a series of the league in the match viewer. The career's
 * stage and broadcast HUD (`MatchStage`, `BroadcastHud`) on a league game: the
 * two friends' names on the board, their drafted players on the pitch, the
 * league's default look.
 *
 * Two ways to watch:
 *
 *  - A live round (`broadcast`): the series is a broadcast (Miguel, 17/12: "the
 *    game must happen at the same time for both players"). Where it stands is a
 *    function of the room's clock (`leaguePlayhead`): every screen on it shows
 *    the same moment, and one that drifts or comes back from a hidden tab jumps
 *    to it. A game starts once the series' friends have it loaded (18/12: a slow
 *    screen opened mid-game). The whole game at 1.5x; the series' two friends
 *    vote the speed, highlights and the replays (skip this one, all of them, or
 *    back on), and everyone on the series sees it. No pause, no game tabs: the
 *    next game starts on its own.
 *  - Any other time (a decided series, the replay link): the series on this
 *    screen alone, with its own speed, pause, replays switch and game tabs. It opens on what to watch (R474).
 *
 * The camera is each screen's own in both (the director by default): it never moves the room's moment.
 *
 * Spoilers: a series whose result the room has not shown yet shows only the
 * games played so far; its score and the next game's tab appear as each ends.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { LEAGUE, MATCH_VIEWER } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { viewerArenaOf, type ViewerScript } from "@/engine/career/viewerScript";
import { formatDuelClock } from "@/engine/duelViews";
import { liveSettings, playEndsAt, playheadAt } from "@/engine/league/leaguePlayhead";
import { gameBaseAt, gameEndAt, gameGoes, gameStartAt, SPEED_VOTE, type CtlBody, type SeriesLive } from "@/engine/league/leagueRoom";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import type { LeagueSeries } from "@/engine/league/leagueSim";
import { leagueViewerGame } from "@/engine/league/leagueViewer";
import { roomNow } from "@/lib/roomClock";
import { cx } from "@/lib/util";
import { formatLiveClock } from "@/components/match/liveModel";
import { useSeatSkins } from "@/components/garage/useCarSkins";
import { MatchStage, type MatchStageApi } from "@/components/match/viewer/MatchStage";
import { ClipSheet, useClipShare } from "@/components/match/viewer/ClipShare";
import { CAMERAS, choiceRow, ViewerChoice, ViewerControls } from "@/components/match/viewer/ViewerControls";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { useSettings, viewerCameraOf } from "@/store/settingsStore";
import { preloadViewerGame, type RlBox, type RlLine, type ViewerCar, type ViewerMode, type ViewerState } from "@/components/match/viewer/viewerApi";
import {
  BroadcastHud,
  BroadcastPlayersStrip,
  type HudAction,
  type HudSide,
  type HudWords,
} from "@/components/career/event/BroadcastHud";
import { actionsBetween } from "@/components/career/event/actions";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { DuelMark } from "@/components/duel/DuelParts";
import type { DuelTeamView } from "@/components/duel/duelTeam";
import { TeamField, seatName } from "./LeagueParts";
import { BoxScoreTable, GameNumbers, type BoxRow } from "./LeagueBoards";

const NO_CARS: ViewerCar[] = [];
/** How often a broadcast checks it is on the room's moment (ms). */
const SYNC_EVERY_MS = 400;
/** A game's end this screen reported and the room does not show yet is said again after this long (ms). */
const RESEND_MS = 3000;

/** A live round's series as a broadcast. */
export interface MatchBroadcast {
  /** When the round began (room ms): game 1 starts `introMs` later. */
  stepAt: number;
  live: SeriesLive;
  /** This screen sets the speed and votes on the replays (one of the series' friends, or on its own). */
  canSteer: boolean;
  /** The series' friends, named for a spectator. */
  steerNames: string[];
  /** Votes a replay skip needs. */
  needed: number;
  /** This screen's seat id (its votes). */
  me: string;
  ctl(c: CtlBody): void;
}

/** The room's clock, read every `ms` while `on`. */
export function useRoomTick(on: boolean, ms = 250): number {
  const [now, setNow] = useState(() => roomNow());
  useEffect(() => {
    if (!on) return;
    const t = window.setInterval(() => setNow(roomNow()), ms);
    return () => window.clearInterval(t);
  }, [on, ms]);
  return now;
}

/** The page's own clock, for throttling the board's updates (event handlers only). */
const pageNow = (): number => performance.now();

const secondsTo = (at: number, now: number): number => Math.max(0, Math.ceil((at - now) / 1000));

export function LeagueMatch({
  setup,
  seats,
  views,
  match,
  label,
  me,
  spoilerFree,
  broadcast,
  onClose,
  onDone,
  backSoon = false,
  after,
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
  /** A live round: the series plays on the room's clock. */
  broadcast?: MatchBroadcast;
  onClose: () => void;
  /** The series has been played to its end on this screen. */
  onDone?: () => void;
  /** v2.3.7: this screen goes back to the round by itself once the series is over. */
  backSoon?: boolean;
  /** v2.3.4: the game this screen plays after the series (the next round's first), simulated ahead. */
  after?: ViewerScript | null;
}) {
  const { LEAGUE_UI: L, STAGE_UI } = useCopy();
  const total = match.series.games.length;
  const bc = broadcast ?? null;
  const broadcasting = bc !== null;
  const S = LEAGUE.show;

  // ---- The broadcast's schedule (live rounds) ----
  const now = useRoomTick(bc !== null);
  // The end of the game on screen as this screen worked it out (with the series' events so far), used
  // until the room shows it.
  const [localEnd, setLocalEnd] = useState<{ g: number; at: number; n: number } | null>(null);
  const live = useMemo((): SeriesLive | null => {
    if (!bc) return null;
    if (!localEnd || localEnd.n !== bc.live.ev.length || bc.live.ends[localEnd.g] === localEnd.at) return bc.live;
    const ends = [...bc.live.ends];
    while (ends.length <= localEnd.g) ends.push(null);
    ends[localEnd.g] = localEnd.at;
    return { ...bc.live, ends };
  }, [bc, localEnd]);
  let onAir = 0;
  if (bc && live) while (onAir + 1 < total && gameStartAt(live, onAir + 1, bc.stepAt) <= now) onAir++;
  const airStart = bc && live ? gameStartAt(live, onAir, bc.stepAt) : 0;
  const airEnd = bc && live ? gameEndAt(live, onAir, bc.stepAt) : 0;
  const phase: "intro" | "play" | "gap" | "over" | null = !bc
    ? null
    : now < airStart
      ? "intro"
      : now < airEnd
        ? "play"
        : onAir + 1 < total
          ? "gap"
          : "over";
  const settings = bc ? liveSettings(bc.live.ev, now, S.defaultSpeed, S.defaultHighlights) : null;

  // ---- This screen's own series (any other time) ----
  const [localGame, setLocalGame] = useState(0);
  const [localSpeed, setLocalSpeed] = useState<number>(S.defaultSpeed);
  const [skipLocal, setSkipLocal] = useState(false);
  const [mode, setMode] = useState<ViewerMode>(S.defaultHighlights ? "highlights" : "full");
  const [paused, setPaused] = useState(false);
  // R474: a series on this screen alone opens on what to watch, and starts at the button.
  const [begun, setBegun] = useState(false);
  // The camera is each screen's own, in a broadcast too. The director cuts often: with reduced motion the calm 3D one is the default.
  const reduced = useMatchReducedMotion();
  const picked = viewerCameraOf(useSettings((s) => s.viewerCamera));
  const setSetting = useSettings((s) => s.set);
  const style = picked ?? (reduced ? "3d" : "director");
  // Games whose result this screen has shown (the spoiler-free reveal): all of them once decided.
  const [seenLocal, setSeenLocal] = useState(spoilerFree ? 0 : total);
  const [ended, setEnded] = useState(-1);

  // In a broadcast the next game's stage loads during the gap, behind the last game's score.
  const gameIdx = bc ? Math.min(total - 1, phase === "gap" ? onAir + 1 : onAir) : Math.max(0, Math.min(localGame, total - 1));
  const seen = bc ? onAir + (phase === "gap" || phase === "over" ? 1 : 0) : seenLocal;

  const [failed, setFailed] = useState(false);
  const [hud, setHud] = useState<{ game: number; s: ViewerState | null; cars: ViewerCar[] }>({ game: -1, s: null, cars: NO_CARS });
  const [actions, setActions] = useState<HudAction[]>([]);
  const [replayOn, setReplayOn] = useState(-1);
  // The game whose track this screen has (simulated whole): until then a broadcast holds the picture.
  const [trackFor, setTrackFor] = useState(-1);
  // The game's numbers as the viewer counts them (the last box of each game).
  const [boxes, setBoxes] = useState<Record<number, RlBox>>({});
  const apiRef = useRef<MatchStageApi | null>(null);
  const clips = useClipShare();
  const lastBoard = useRef(0);
  const lastStats = useRef(0);
  const actionId = useRef(0);
  const prevLines = useRef<{ game: number; lines: Map<number, RlLine> }>({ game: -1, lines: new Map() });

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  // The first kickoff brings the stage to the top, so the picture and its docked controls share the screen.
  const stageRef = useRef<HTMLDivElement>(null);
  const rolling = bc ? phase === "play" : begun;
  useEffect(() => {
    if (rolling) stageRef.current?.scrollIntoView({ block: "start" });
  }, [rolling]);

  const goTo = (g: number) => {
    setEnded(-1);
    setActions([]);
    setLocalGame(g);
  };

  // A broadcast is one script on every screen: the series' own sides (A blue, B orange). The viewer turns the
  // pitch to the screen's own side, a different simulation, and its timing would differ from the other friend's.
  const viewerSeat = broadcasting ? null : me;
  const viewer = useMemo(() => leagueViewerGame(setup, seats, match, gameIdx, viewerSeat), [setup, seats, match, gameIdx, viewerSeat]);
  // v2.3.4 (Miguel, 18/12: the series waited for everyone to load, game after game): once the game on the
  // stage is simulated whole, the next one is simulated ahead (the series' next game, else the next round's
  // first), so the stage loads it at once when its turn comes. The viewer keeps one preload and runs it only
  // while no game on a stage is simulating.
  const nextScript = useMemo(
    () => (gameIdx + 1 < total ? (leagueViewerGame(setup, seats, match, gameIdx + 1, viewerSeat)?.script ?? null) : (after ?? null)),
    [setup, seats, match, gameIdx, total, viewerSeat, after],
  );
  const blueSeat = viewer?.blue ?? match.a;
  const orangeSeat = viewer?.orange ?? match.b;
  const skins = useSeatSkins(seats[blueSeat], seats[orangeSeat], me === null ? null : me === blueSeat ? 0 : me === orangeSeat ? 1 : null);
  /** [blue, orange] from an A-first pair. */
  const bo = (p: readonly [number, number]): [number, number] => (blueSeat === match.a ? [p[0], p[1]] : [p[1], p[0]]);
  const target = Math.ceil(match.bestOf / 2);
  const before = gameIdx > 0 ? bo(match.series.games[gameIdx - 1].after) : ([0, 0] as [number, number]);
  const shown = bc ? seen : Math.max(seen, gameIdx);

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
    const t = pageNow();
    const board = t - lastBoard.current > 200 || s.over || !s.started;
    const stats = t - lastStats.current > MATCH_VIEWER.statsEveryMs || s.over || !s.started;
    if (!board && !stats) return;
    if (board) lastBoard.current = t;
    if (stats) {
      lastStats.current = t;
      const box = apiRef.current?.box();
      if (box) {
        noteActions(box);
        const g = gameIdx;
        setBoxes((m) => ({ ...m, [g]: box }));
      }
    }
    if (board) setHud({ game: gameIdx, s, cars: apiRef.current?.cars() ?? NO_CARS });
  };

  // The game on the stage is simulated whole (a broadcast learns it from the track, a screen on its own from the
  // viewer's state): the next one starts simulating behind it.
  const stageReady = bc ? trackFor === gameIdx : hud.game === gameIdx && Boolean(hud.s?.ready);
  useEffect(() => {
    if (stageReady && nextScript) preloadViewerGame(nextScript);
  }, [stageReady, nextScript]);

  // ---- The broadcast keeps this screen on the room's moment ----
  const sent = useRef<{ key: string; at: number }>({ key: "", at: 0 });
  const loadedSent = useRef<{ g: number; at: number }>({ g: -1, at: 0 });
  const syncRef = useRef<() => void>(() => {});
  useEffect(() => {
    syncRef.current = () => {
      if (!bc || !live) return;
      const api = apiRef.current;
      const track = api?.track() ?? null;
      if (track && trackFor !== gameIdx) setTrackFor(gameIdx);
      // The load gate: this screen has the game on its stage (or cannot show it), said until the game goes.
      const t0 = roomNow();
      if ((track || failed) && !gameGoes(bc.live, gameIdx) && (loadedSent.current.g !== gameIdx || t0 - loadedSent.current.at > RESEND_MS)) {
        loadedSent.current = { g: gameIdx, at: t0 };
        bc.ctl({ k: "loaded", g: gameIdx });
      }
      if (phase !== "play" || gameIdx !== onAir || !api || !track) return;
      const ev = bc.live.ev;
      const start = gameStartAt(live, onAir, bc.stepAt);
      const end = playEndsAt(track, ev, onAir, start, S.defaultSpeed, S.defaultHighlights);
      if (!localEnd || localEnd.g !== onAir || localEnd.at !== end || localEnd.n !== ev.length) setLocalEnd({ g: onAir, at: end, n: ev.length });
      // The room learns when this game ends (any screen on the series may say it; they all work out the same).
      const key = `${onAir}:${end}:${ev.length}`;
      const t = roomNow();
      if (bc.live.ends[onAir] !== end && (sent.current.key !== key || t - sent.current.at > RESEND_MS)) {
        sent.current = { key, at: t };
        bc.ctl({ k: "end", g: onAir, at: end, n: ev.length });
      }
      const p = playheadAt(track, ev, onAir, start, t, S.defaultSpeed, S.defaultHighlights);
      setReplayOn(p.done ? -1 : p.replay);
      if (!p.done && Math.abs(api.time() - p.t) > S.tolerance) api.seek(p.t);
    };
  });
  useEffect(() => {
    if (!broadcasting) return;
    const tick = () => syncRef.current();
    const t = window.setInterval(tick, SYNC_EVERY_MS);
    // A tab put aside stops drawing: back on screen, it jumps to the room's moment at once.
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(t);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [broadcasting]);
  // A speed or a skip takes effect at once; a game's gate opening is answered at once.
  const evCount = bc?.live.ev.length ?? 0;
  const gateOpen = bc ? gameGoes(bc.live, gameIdx) : true;
  useEffect(() => {
    syncRef.current();
  }, [evCount, gateOpen]);

  // The series' end on this screen, once.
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
  useEffect(() => {
    if (phase === "over" || failed) tellDone();
  });

  const finishGame = () => {
    if (bc) return; // a broadcast ends on the room's clock
    setEnded(gameIdx);
    setSeenLocal((n) => Math.max(n, gameIdx + 1));
    if (gameIdx + 1 >= total) tellDone();
  };

  const nowState = hud.game === gameIdx ? hud.s : null;
  const cars = hud.game === gameIdx ? hud.cars : NO_CARS;
  const hudNode = (
    <BroadcastHud
      blue={blue}
      orange={orange}
      score={nowState ? nowState.score : [0, 0]}
      clock={nowState ? formatLiveClock(nowState.overtime ? "overtime" : "regulation", nowState.clock) : "5:00"}
      overtime={nowState?.overtime ?? false}
      over={nowState?.over ?? false}
      series={{ blue: before[0], orange: before[1], target }}
      cars={cars}
      actions={actions}
      theme={theme}
      words={hudWords}
    />
  );

  // The game tabs: those played so far (a broadcast's show the game on air too and cannot be picked).
  const tabs = bc ? match.series.games.slice(0, Math.min(total, Math.max(seen, gameIdx + 1))) : match.series.games.slice(0, Math.min(total, Math.max(shown, gameIdx) + 1));
  const listGame = bc ? Math.max(0, seen - 1) : gameIdx;
  const goals = match.series.games[listGame]?.timeline.beats ?? [];
  const showGoals = (bc ? seen > 0 : gameIdx < seen) || failed;
  // The box scores (the career's own): the last game shown, and the series once it is over on this screen.
  const seriesShown = (bc ? phase === "over" : seen >= total) && total > 1;
  const sideOf = (seat: number): "a" | "b" => (seat === match.a ? "a" : "b");
  const boxTeams = (rows: (side: "a" | "b") => BoxRow[]) =>
    [blueSeat, orangeSeat].map((seat) => ({
      key: String(seat),
      name: seatName(seats, seat),
      tone: (seat === orangeSeat ? "orange" : "blue") as "blue" | "orange",
      mark: null,
      rows: rows(sideOf(seat)),
    }));
  const seriesMvp = match.series.box.mvp;
  const seriesRows = (side: "a" | "b"): BoxRow[] =>
    match.series.box.totals[side].map((p, i) => ({
      name: match.series.sides[side].playerNames[i] ?? "",
      goals: p.goals,
      assists: p.assists,
      saves: p.saves,
      shots: p.shots,
      rating: p.avgRating,
      mvp: seriesMvp?.side === side && seriesMvp.playerIdx === i,
    }));

  // ---- What to watch and the camera: beside the stage, and over it before a series starts (R474) ----
  const steer = bc !== null && bc.canSteer && phase !== "over";
  /** The open votes on one switch: a small count per option, and this screen's own. */
  const tally = (prefix: string, map: (v: string) => string) => {
    const notes: Record<string, string> = {};
    let mine: string | null = null;
    for (const [key, ids] of Object.entries(bc?.live.votes ?? {})) {
      if (!bc || !key.startsWith(prefix) || !ids.length) continue;
      const v = map(key.slice(prefix.length));
      if (bc.needed > 1) notes[v] = L.votes(ids.length, bc.needed);
      if (ids.includes(bc.me)) mine = v;
    }
    return { notes, mine };
  };
  const viewOptions = [
    { id: "highlights" as const, text: L.viewerHighlights },
    { id: "full" as const, text: L.viewerFull },
  ];
  const viewVotes = tally("hl:", (v) => (v === "1" ? "highlights" : "full"));
  const watchVote = choiceRow({
    main: true,
    label: L.watch,
    options: viewOptions,
    value: settings?.hl ? "highlights" : "full",
    disabled: !steer,
    notes: viewVotes.notes,
    pending: viewVotes.mine as "full" | "highlights" | null,
    onChange: (v) => bc?.ctl({ k: "hl", v: v === "highlights" }),
  });
  const watchLocal = choiceRow({ main: true, label: L.watch, options: viewOptions, value: mode, onChange: setMode });
  const camera = choiceRow({ label: L.cameraTitle, options: CAMERAS.map((id) => ({ id, text: L.cameras[id] })), value: style, onChange: (c) => setSetting("viewerCamera", c) });

  // ---- The card over the stage ----
  const scoreCard = (g: number, below: ReactNode) => {
    const game = match.series.games[g];
    if (!game) return null;
    const [x, y] = bo(game.final);
    return (
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-bg/85 p-4 text-center">
        <p className="kicker">{L.gameTab(g + 1)}</p>
        <p className="display text-5xl font-bold tabular-nums text-ink sm:text-6xl">{`${x}-${y}`}</p>
        {below}
        {clips.has(`${match.id}:${g}`) ? (
          <Button size="sm" onClick={() => clips.share(`${match.id}:${g}`)}>
            {STAGE_UI.shareGoal}
          </Button>
        ) : null}
      </div>
    );
  };
  let overlay: ReactNode = null;
  if (bc && live) {
    // Before a game: its countdown once its friends have it loaded, else the wait for them.
    const startLine = (g: number) => {
      const goes = gameGoes(live, g);
      const base = gameBaseAt(live, g, bc.stepAt);
      return goes || now < base ? L.nextGameIn(g + 1, secondsTo(goes ? gameStartAt(live, g, bc.stepAt) : base, now)) : L.waitLoad;
    };
    if (phase === "intro") {
      // v2.3.7 (Miguel, 19/12: "your team against theirs before the match"): the two teams face each other, and
      // the series' friends can start game 1 sooner (`go` for game 0, like the gap's).
      const goVotes = live.votes["go:0"] ?? [];
      const canStart = bc.canSteer && live.sk?.[0] == null && gameStartAt(live, 0, bc.stepAt) > now + S.skipGoMs;
      const versusSide = (seat: number, tone: "blue" | "orange") => {
        const v = views[seat];
        return (
          <div className="flex min-w-0 flex-col items-center gap-2.5">
            <div className="flex max-w-full items-center gap-2.5">
              <DuelMark view={v} name={seatName(seats, seat)} size="md" />
              <p className={cx("display min-w-0 truncate text-xl font-bold sm:text-2xl", tone === "blue" ? "text-blue-bright" : "text-orange-bright")}>{seatName(seats, seat)}</p>
              {v ? <p className="display text-2xl font-bold leading-none tabular-nums text-ink sm:text-3xl">{v.overall}</p> : null}
            </div>
            {/* v2.3.9 (Miguel, 19/12: "o campo de cada um, com as cartas"): the field where the stage has room. */}
            <TeamField team={seats[seat].team} setup={setup} showOverall bench={false} cards="fixed" className="hidden lg:block" />
            {v ? (
              <ul className="hidden space-y-0.5 text-sm text-sub sm:block lg:hidden">
                {v.players.map((c) => (
                  <li key={c.refId} className="truncate">
                    {c.name}
                    {c.overall !== undefined ? <span className="ml-1.5 tabular-nums text-faint">{c.overall}</span> : null}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        );
      };
      overlay = (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-bg p-3 text-center sm:gap-4 sm:p-5">
          <p className="kicker">
            {L.versusTitle} · {label}
          </p>
          <div className="grid w-full max-w-5xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-6 lg:gap-4">
            {versusSide(blueSeat, "blue")}
            <span className="display text-2xl font-bold text-faint sm:text-3xl">VS</span>
            {versusSide(orangeSeat, "orange")}
          </div>
          <p className="text-sm text-sub tabular-nums">{startLine(0)}</p>
          {/* On a desktop the controls under the stage show it already. */}
          {steer ? <ViewerChoice row={watchVote} stacked className="w-full max-w-sm lg:hidden" /> : null}
          {canStart ? (
            <Button
              size="sm"
              variant="secondary"
              aria-pressed={goVotes.includes(bc.me)}
              disabled={goVotes.includes(bc.me)}
              onClick={() => bc.ctl({ k: "go", g: 0 })}
              className="min-h-11"
            >
              {L.startNow}
              {bc.needed > 1 ? <span className="ml-1.5 tabular-nums opacity-80">{L.votes(goVotes.length, bc.needed)}</span> : null}
            </Button>
          ) : null}
        </div>
      );
    } else if (phase === "gap") {
      // v2.3.5 (Miguel, 18/12): the series' friends can start the next game now, by a vote (like a replay skip).
      const g = onAir + 1;
      const goVotes = live.votes[`go:${g}`] ?? [];
      const canSkip = bc.canSteer && live.sk?.[g] == null && gameStartAt(live, g, bc.stepAt) > now + S.skipGoMs;
      overlay = scoreCard(
        onAir,
        <>
          <p className="text-sm text-sub tabular-nums">{startLine(g)}</p>
          {canSkip ? (
            <Button
              size="sm"
              variant="secondary"
              aria-pressed={goVotes.includes(bc.me)}
              disabled={goVotes.includes(bc.me)}
              onClick={() => bc.ctl({ k: "go", g })}
              className="min-h-11"
            >
              {L.skipGap}
              {bc.needed > 1 ? <span className="ml-1.5 tabular-nums opacity-80">{L.votes(goVotes.length, bc.needed)}</span> : null}
            </Button>
          ) : null}
        </>,
      );
    } else if (phase === "play" && trackFor !== gameIdx && !failed) {
      // On air, but this screen is still simulating it: the picture waits, then joins the room's moment.
      overlay = (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-bg/70 p-4 text-center">
          <p className="kicker">{L.gameTab(gameIdx + 1)}</p>
          <p className="display text-2xl font-bold text-ink">{L.viewerLoading}</p>
        </div>
      );
    } else if (phase === "over") {
      overlay = scoreCard(
        onAir,
        <>
          <p className="display text-lg font-semibold text-ink">{L.seriesOver}</p>
          <p className="text-sm text-sub">{backSoon ? L.backToRoundSoon : L.resultsNext}</p>
          <Button className="mt-2" variant="primary" size="sm" onClick={onClose}>
            {L.backToRound}
          </Button>
        </>,
      );
    }
  } else if (!begun) {
    overlay = (
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 overflow-y-auto bg-bg p-4 text-center sm:gap-6">
        <p className="display grid w-full max-w-2xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 text-xl font-bold sm:gap-6 sm:text-3xl">
          <span className="truncate text-right text-blue-bright">{seatName(seats, blueSeat)}</span>
          <span className="text-faint">VS</span>
          <span className="truncate text-left text-orange-bright">{seatName(seats, orangeSeat)}</span>
        </p>
        <div className="flex w-full max-w-md flex-col gap-3">
          <ViewerChoice row={watchLocal} stacked />
          <ViewerChoice row={camera} stacked />
        </div>
        <Button variant="primary" size="lg" onClick={() => setBegun(true)}>
          {L.watchStart}
        </Button>
      </div>
    );
  } else if (ended === gameIdx) {
    overlay = scoreCard(
      gameIdx,
      gameIdx + 1 < total ? (
        <Button variant="primary" size="lg" onClick={() => goTo(gameIdx + 1)}>
          {L.nextGame}
        </Button>
      ) : (
        <Button variant="primary" size="lg" onClick={onClose}>
          {L.matchBack}
        </Button>
      ),
    );
  }

  const side = (seat: number, tone: "blue" | "orange", align: "left" | "right") => (
    <div className={cx("flex min-w-0 items-center gap-3", align === "right" && "flex-row-reverse text-right")}>
      {/* The mark only from sm: on a phone the two names need the width. */}
      <span className="hidden shrink-0 sm:block">
        <DuelMark view={views[seat]} name={seatName(seats, seat)} size="lg" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="display truncate text-xl font-semibold leading-tight text-ink sm:text-2xl">{seatName(seats, seat)}</p>
        <p className={cx("mt-1.5 flex items-center gap-2", align === "right" && "justify-end")}>
          <span className={cx("inline-block h-1 w-8 rounded-[1px]", tone === "orange" ? "bg-orange-bright" : "bg-blue-bright")} aria-hidden />
          {views[seat] ? <span className="text-xs tabular-nums text-faint">{views[seat]!.overall} OVR</span> : null}
        </p>
      </div>
    </div>
  );

  const speedOptions = (LEAGUE.show.speeds as readonly number[]).map((v) => ({ id: v, text: L.speedLabel(v) }));
  const replayOptions = [
    { id: "on" as const, text: L.replaysOn },
    { id: "off" as const, text: L.replaysOffShort },
  ];

  // The controls: what to watch, camera (this screen's own), speed, replays. In a broadcast each is a vote of the series' friends (an open vote is a
  // small count on its option, this screen's own pick an orange hairline); any other time, this screen's own.
  let controls: ReactNode = null;
  if (bc && settings && !failed && viewer) {
    const voteKey = `${onAir}:${replayOn}`;
    const replayVotes = bc.live.votes[voteKey] ?? [];
    const inReplay = phase === "play" && replayOn >= 0 && !settings.skipAll;
    const speedVotes = tally(SPEED_VOTE, (v) => v);
    const replayTally = tally("all:", (v) => (v === "1" ? "off" : "on"));
    controls = (
      <ViewerControls
        optionsLabel={L.viewerOptions}
        rows={[
          watchVote,
          camera,
          choiceRow({
            label: L.speedTitle,
            options: speedOptions,
            value: settings.speed,
            disabled: !steer,
            notes: speedVotes.notes,
            pending: speedVotes.mine === null ? null : Number(speedVotes.mine),
            onChange: (v) => bc.ctl({ k: "speed", v }),
          }),
          choiceRow({
            main: true,
            label: L.replaysTitle,
            options: replayOptions,
            value: settings.skipAll ? "off" : "on",
            disabled: !steer,
            notes: replayTally.notes,
            pending: replayTally.mine as "on" | "off" | null,
            onChange: (v) => bc.ctl({ k: "all", v: v === "off" }),
          }),
        ]}
        actions={
          steer ? (
            // From sm its place is kept, so the choices beside it never move when a replay starts.
            <Button size="sm" variant="primary" className={cx(!inReplay && "max-sm:hidden sm:invisible")} aria-pressed={replayVotes.includes(bc.me)} disabled={!inReplay || replayVotes.includes(bc.me)} onClick={() => bc.ctl({ k: "skip", g: onAir, rep: replayOn })}>
              {L.skipReplay}
              {bc.needed > 1 ? <span className="ml-1.5 tabular-nums opacity-80">{L.votes(replayVotes.length, bc.needed)}</span> : null}
            </Button>
          ) : null
        }
        note={!bc.canSteer && bc.steerNames.length ? <p className="text-[13px] text-sub">{L.steerBy(bc.steerNames)}</p> : null}
      />
    );
  } else if (!bc && !failed && viewer && begun) {
    controls = (
      <ViewerControls
        optionsLabel={L.viewerOptions}
        rows={[
          watchLocal,
          camera,
          choiceRow({ label: L.speedTitle, options: speedOptions, value: localSpeed, onChange: setLocalSpeed }),
          choiceRow({ main: true, label: L.replaysTitle, options: replayOptions, value: skipLocal ? "off" : "on", onChange: (v) => setSkipLocal(v === "off") }),
        ]}
        actions={
          <Button size="sm" variant="secondary" onClick={() => setPaused((p) => !p)} aria-pressed={paused} className="sm:min-w-24">
            {paused ? L.resume : L.pause}
          </Button>
        }
      />
    );
  }

  // The numbers of the game on screen (a broadcast's between games: the one just played).
  const numbersGame = bc ? (phase === "play" ? onAir : listGame) : gameIdx;
  const numbers = viewer && !failed ? (
    <GameNumbers
      title={total > 1 ? `${L.liveTitle} · ${L.gameTab(numbersGame + 1)}` : L.liveTitle}
      box={boxes[numbersGame] ?? null}
      sides={[
        { name: seatName(seats, blueSeat), players: blue.players },
        { name: seatName(seats, orangeSeat), players: orange.players },
      ]}
    />
  ) : null;

  return (
    <div className="mx-auto max-w-6xl pb-8 rise-in">
      <Button variant="ghost" size="sm" onClick={onClose} className="mb-3">
        <ArrowLeftIcon className="h-4 w-4" /> {L.matchBack}
      </Button>
      {/* clip, not hidden: a hidden overflow would keep the controls from docking to the screen. */}
      <Panel strong className="overflow-clip p-0">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-4 py-3 sm:px-5">
          <p className="kicker flex min-w-0 items-center gap-2 truncate">
            {bc && (phase === "play" || phase === "intro") ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-bad" aria-hidden />
                {L.liveTag}
              </span>
            ) : null}
            <span className="truncate">{label}</span>
          </p>
        </div>
        {/* The two teams. No score here: the viewer's scoreboard is the one score on screen (Miguel, 17/12). */}
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 px-4 py-4 sm:px-6">
          {side(blueSeat, "blue", "left")}
          <span className="kicker text-faint">{L.bo(match.bestOf)}</span>
          {side(orangeSeat, "orange", "right")}
        </div>

        {total > 1 ? (
          <div className="phone-tabs flex gap-1 overflow-x-auto border-y border-line px-3 sm:px-5" role={bc ? undefined : "tablist"}>
            {tabs.map((g, i) => {
              const score = bo(g.final);
              const current = i === gameIdx;
              const cls = cx(
                "display flex min-h-11 shrink-0 items-center border-b-2 px-3 text-sm font-semibold uppercase tracking-[0.05em]",
                current ? "border-orange text-ink" : "border-transparent text-sub",
              );
              const body = (
                <>
                  {L.gameTab(i + 1)}
                  {i < seen ? <span className="ml-2 tabular-nums text-faint">{`${score[0]}-${score[1]}`}</span> : null}
                </>
              );
              return bc ? (
                <span key={g.index} className={cls}>
                  {body}
                </span>
              ) : (
                <button key={g.index} type="button" role="tab" aria-selected={current} onClick={() => goTo(i)} className={cx(cls, "hover:text-ink")}>
                  {body}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="space-y-4 px-3 py-4 sm:px-5 sm:py-5">
          <div ref={stageRef} className="mx-auto min-w-0 scroll-mt-16 lg:max-w-[calc((100svh-14.5rem)*16/9)]">
            {!failed && viewer ? (
              <MatchStage
                stageKey={`${match.id}:${gameIdx}`}
                onClipSource={(source) => clips.keep(`${match.id}:${gameIdx}`, source)}
                hud={hudNode}
                teams={theme.teams}
                script={viewer.script}
                skins={skins}
                mode={bc ? (settings?.hl ? "highlights" : "full") : mode}
                speed={bc ? (settings?.speed ?? S.defaultSpeed) : localSpeed}
                skipReplays={bc ? (settings?.skipAll ?? false) : skipLocal}
                paused={bc ? phase !== "play" || trackFor !== gameIdx : paused || !begun}
                style={style}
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
                overlay={overlay}
              />
            ) : (
              <p className="rounded-xl border border-line bg-surface p-4 text-sm text-sub">{L.viewerFailed}</p>
            )}
            {nowState && !failed && (bc || begun) ? (
              <div className="mt-1.5 sm:hidden">
                <BroadcastPlayersStrip blue={blue} orange={orange} cars={cars} actions={actions} theme={theme} words={hudWords} />
              </div>
            ) : null}
          </div>

          {controls}

          {seriesShown ? <BoxScoreTable title={L.statsSeries} teams={boxTeams(seriesRows)} /> : null}

          <div className="space-y-6">
            {numbers}
            {showGoals ? (
              <section className="min-w-0">
                <h3 className="card-title mb-1">
                  {L.goalsTitle}
                  {total > 1 ? <span className="text-faint"> · {L.gameTab(listGame + 1)}</span> : null}
                </h3>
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
        </div>
      </Panel>
      <ClipSheet clips={clips} surface="league" gameMode="draft" />
    </div>
  );
}
