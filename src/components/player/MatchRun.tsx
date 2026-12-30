"use client";

/**
 * Player Career: a series, one game after the other (PC30). A game is settled before its kickoff; this
 * only tells it. The big ones play on the 3D stage from behind his car, the others go by as results, and nothing
 * stops the run: the next game starts by itself, and a new plan waits for it.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { FEATURES, MATCH_VIEWER } from "@/config/balance";
import { PC_MATCH, type Gameplan, type StyleId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { viewerArenaOf, type ViewerTheme } from "@/engine/career/viewerScript";
import { boxAt } from "@/engine/player/match";
import { momentCtx, worthWatching, type MomentId } from "@/engine/player/moments";
import { previewGames, type Watched } from "@/engine/player/preview";
import type { GameLine, MatchSide, PaceId, PlayerSave } from "@/engine/player/types";
import type { MatchStageApi } from "@/components/match/viewer/MatchStage";
import { ClipSheet, useClipShare } from "@/components/match/viewer/ClipShare";
import { choiceRow, ViewerControls, type ChoiceRow } from "@/components/match/viewer/ViewerControls";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { preloadViewerGame, viewerSupported } from "@/components/match/viewer/viewerApi";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { feedText } from "./feed";
import { useMatchSkins } from "./garage/useMatchSkins";
import { ResultCard } from "./match/ResultCard";
import { MatchStats, stageBox } from "./match/Stats";
import { Theatre } from "./match/Theatre";
import { clockText, endOf, fieldOf, scoreAt, scriptOf, sideOf, themeOf, tickOf } from "./match/script";
import { Pitch } from "./Pitch";
import { PlanPicker, samePlan } from "./Plan";

const PACES: readonly PaceId[] = ["key", "all", "none"];
const VIEWS = ["player", "director", "3d", "tactical"] as const;
/** How long a result stays: a game that goes by, one he has watched. */
const HOLD = { brief: 1300, watched: 9000 } as const;
const BREATH = 350;

/** One game on the drawn pitch, for a device without the 3D stage. */
function Drawn({ C, w, mine, speed, paused, onBox, onEnd }: { C: PlayerCopy; w: Watched; mine: 0 | 1; speed: number; paused: boolean; onBox: (box: GameLine["box"]) => void; onEnd: () => void }) {
  const [now, setNow] = useState(0);
  const end = endOf(w.line);
  const ms = PC_MATCH.tickMs.extended / speed;
  const call = useRef({ onBox, onEnd });
  useEffect(() => {
    call.current = { onBox, onEnd };
  });
  useEffect(() => {
    call.current.onBox(boxAt(w.line, now));
  }, [w, now]);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => (now >= end ? call.current.onEnd() : setNow(Math.min(end, now + tickOf(w.line)))), ms);
    return () => clearTimeout(t);
  }, [w, paused, now, end, ms]);
  const score = scoreAt(w.line, now);
  const last = w.line.ev.filter((e) => e.t <= now && e.k !== "mid").pop();
  return (
    <div className="flex min-w-0 flex-col justify-center p-2 sm:p-3">
      <div className="flex items-center justify-between gap-3 px-1 pb-2">
        <span className="display text-2xl font-bold tabular-nums text-ink">{mine === 0 ? `${score[0]} : ${score[1]}` : `${score[1]} : ${score[0]}`}</span>
        <span className="min-w-0 flex-1 truncate text-center text-[15px] text-sub">{last ? feedText(C, w.sides as [MatchSide, MatchSide], last) : ""}</span>
        <span className="text-[15px] font-semibold tabular-nums text-sub">{clockText(now)}</span>
      </div>
      <Pitch line={w.line} size={w.sides[0].players.length} now={now} mine={mine} label={C.LIVE.yourGame} moveMs={Math.min(620, ms * 0.8)} />
    </div>
  );
}

export function MatchRun({
  C,
  s,
  runKey,
  games,
  over,
  view,
  plan,
  style,
  tip,
  bo,
  sides,
  event,
  crest,
  onPlay,
  onOver,
  foot,
  moment,
  bare,
  whole,
}: {
  C: PlayerCopy;
  s: PlayerSave;
  runKey: string;
  /** The games settled so far. */
  games: readonly Watched[];
  /** No more of them to come. */
  over: boolean;
  view: "cup" | "official";
  plan: Gameplan;
  style?: StyleId | null;
  tip?: Gameplan | null;
  bo?: number;
  /** Who meets next, before the first game is settled. */
  sides?: readonly [MatchSide, MatchSide];
  /** The broadcast it wears. */
  event?: { kind: NonNullable<PlayerSave["event"]>["kind"]; split: number; lan: boolean };
  crest: (side: 0 | 1, big?: boolean) => ReactNode;
  /** Settle the next game. */
  onPlay: () => void;
  /** The last one has been seen. */
  onOver: () => void;
  foot: ReactNode;
  /** Why these games are on the stage, when it is known before they are played. */
  moment?: MomentId;
  /** No plan under it: only the numbers. */
  bare?: boolean;
  /** Opens on the full game, whatever he watches elsewhere. */
  whole?: boolean;
}) {
  const L = C.LIVE;
  const v = s.view;
  const pace = v.pace[view];
  const [entire, setEntire] = useState(Boolean(whole));
  const mode = entire || v[view] === "full" ? "full" : "highlights";
  // A game settled before this screen opened is not played twice.
  const [seen, setSeen] = useState(games.length);
  const [ended, setEnded] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = useMatchReducedMotion();
  // Reduced motion picks the calm camera to begin with; the choice is still his (PC152).
  const camera = v.camera ?? (reduced ? "3d" : "player");
  const [flat, setFlat] = useState(() => !FEATURES.matchViewer || !viewerSupported());
  const api = useRef<MatchStageApi | null>(null);
  const clips = useClipShare();
  const mine = sideOf(runKey);
  const live = games[seen] ?? null;
  const no = seen + 1;
  const theme: ViewerTheme = themeOf(s.clock.s, event?.kind ?? null, event?.split ?? 0);
  const field = fieldOf(theme, event?.lan ?? false);

  // Whether this game goes on the stage is decided once, when it is settled.
  const [picked, setPicked] = useState<{ no: number; why: string | null; watch: boolean } | null>(null);
  if (live && picked?.no !== no) {
    const ctx = momentCtx(s);
    const why = moment ?? (ctx ? worthWatching(games, seen, ctx) : null);
    setPicked({ no, why, watch: pace === "all" || (pace === "key" && why !== null) });
  }
  const now = live && picked?.no === no ? picked : null;
  const watching = Boolean(now?.watch) && pace !== "none";

  const call = useRef({ onPlay, onOver });
  useEffect(() => {
    call.current = { onPlay, onOver };
  });
  useEffect(() => {
    if (live || paused) return;
    const t = setTimeout(() => (over ? call.current.onOver() : call.current.onPlay()), BREATH);
    return () => clearTimeout(t);
  }, [live, over, paused, seen]);

  const told = useRef(0);
  const next = () => {
    setEnded(false);
    setSeen(seen + 1);
  };
  const whistle = (whole = true) => {
    if (ended || !live) return;
    // A game seen again was counted the first time.
    if (told.current !== no) playerActions.sawGame(whole);
    told.current = no;
    setEnded(true);
    (live.line.score[0] > live.line.score[1] ? sfx.win : sfx.lose)();
  };

  // The stage keeps its last game until the next one it shows.
  const [onStage, setOnStage] = useState<{ no: number; w: Watched } | null>(null);
  if (watching && live && onStage?.no !== no) setOnStage({ no, w: live });
  // The game's number and the run say which script it is: a new object would load the game again.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const script = useMemo(() => (onStage ? scriptOf(s, onStage.w, runKey, onStage.no, s.garage.config.car) : null), [runKey, onStage?.no]);

  // The next one he will watch, simulated ahead while this one plays (again when his plan changes).
  const planKey = `${plan.stance}:${plan.prio}`;
  useEffect(() => {
    if (flat || pace === "none" || over) return;
    const t = setTimeout(() => {
      const ahead = previewGames(s, moment === "promo" ? 1 : 3);
      const ctx = momentCtx(s);
      for (let i = seen + (watching ? 1 : 0); i < ahead.length; i++) {
        if (pace === "key" && !moment && !(ctx && worthWatching(ahead, i, ctx))) continue;
        preloadViewerGame(scriptOf(s, ahead[i], runKey, i + 1, s.garage.config.car));
        break;
      }
    }, MATCH_VIEWER.preloadAfterMs);
    return () => clearTimeout(t);
    // The save changes with every game and every plan; those two say when.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runKey, seen, games.length, planKey, pace, flat, watching]);

  // What has been done in the game on the stage, kept with its number.
  const [counted, setCounted] = useState<{ no: number; box: GameLine["box"] } | null>(null);
  // A plan is for the next kickoff; after the last game a series can have, there is none.
  const planFor = live ? no + 1 : no;
  const changed = live && !samePlan(plan, { stance: live.line.stance, prio: live.line.prio }) ? { stance: live.line.stance, prio: live.line.prio } : null;
  const wins = games.slice(0, seen).reduce<[number, number]>((a, g) => (g.line.score[0] > g.line.score[1] ? [a[0] + 1, a[1]] : [a[0], a[1] + 1]), [0, 0]);
  const pair = (onStage && watching ? onStage.w.sides : (live?.sides ?? sides)) ?? null;
  const skins = useMatchSkins(s, pair, mine);
  const [ours, theirs] = [pair?.[0].n || s.me.name, pair?.[1].n || (pair?.[1].players[0].n ?? "")];
  const names = mine === 0 ? ([ours, theirs] as const) : ([theirs, ours] as const);
  const last = over && no >= games.length;
  const plans = !bare && !(bo && planFor > bo);
  const why = now?.why && watching ? L.why[now.why] : null;
  const title = (
    <span className="flex flex-col items-center gap-1.5">
      {why ? <span className="text-[15px] font-semibold text-[#e3b84c]">{why}</span> : null}
      <span className="display text-3xl font-bold text-ink">{L.game(no)}</span>
      <span className="text-[15px] text-sub">{L.setting}</span>
    </span>
  );
  // The manager's controls (R474), with the games to watch first.
  const rows: ChoiceRow[] = [
    choiceRow({ label: L.pace, options: PACES.map((id) => ({ id, text: L.paces[id] })), value: pace, onChange: (p) => playerActions.setView({ pace: { ...v.pace, [view]: p } }) }),
    ...(pace === "none"
      ? []
      : [
          choiceRow({ main: true, label: L.how, options: (["quick", "full"] as const).map((id) => ({ id, text: L.hows[id] })), value: mode === "full" ? "full" : "quick", onChange: (x) => (setEntire(false), playerActions.setView({ [view]: x })) }),
          ...(flat ? [] : [choiceRow({ label: L.camera, options: VIEWS.map((id) => ({ id, text: L.cameras[id] })), value: camera, onChange: (c) => playerActions.setView({ camera: c }) })]),
          choiceRow({ label: L.speed, options: MATCH_VIEWER.speeds.map((id) => ({ id: id as number, text: L.x(id) })), value: v.speed, onChange: (speed) => playerActions.setView({ speed }) }),
          ...(flat
            ? []
            : [
                choiceRow({
                  main: true,
                  label: L.replays,
                  options: [
                    { id: "on", text: L.replaysOn },
                    { id: "off", text: L.replaysOff },
                  ],
                  value: v.replays ? "on" : "off",
                  onChange: (x) => playerActions.setView({ replays: x === "on" }),
                }),
              ]),
        ]),
  ];
  const card = live ? (
    !watching ? (
      <ResultCard key={`b${no}`} C={C} w={live} no={no} holdMs={HOLD.brief} paused={paused} brief last={last} crest={crest} onNext={next} />
    ) : ended ? (
      <ResultCard
        key={`w${no}`}
        C={C}
        w={live}
        no={no}
        holdMs={HOLD.watched}
        paused={paused || clips.open}
        onShare={clips.has(no) ? () => clips.share(no) : undefined}
        last={last}
        crest={crest}
        onNext={next}
        onAgain={
          flat
            ? undefined
            : () => {
                setPaused(false);
                setEnded(false);
                api.current?.rewatch();
              }
        }
      />
    ) : null
  ) : (
    <div className="absolute inset-0 z-20 grid place-items-center bg-[#070a11]">
      <span className="display text-3xl font-bold text-ink">{over ? "" : L.game(no)}</span>
    </div>
  );

  return (
    <div className="space-y-4">
      <ClipSheet clips={clips} surface="career" gameMode="career" />
      <section className="panel overflow-clip">
        <div className="mx-auto p-2 sm:p-3 lg:max-w-[calc((100svh-16.5rem)*16/9)]">
          {flat || pace === "none" ? (
            <div className="relative grid min-h-[19rem] grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[10px] sm:aspect-video sm:min-h-0">
              {watching && live ? <Drawn key={no} C={C} w={live} mine={mine} speed={v.speed} paused={paused || ended} onBox={(box) => setCounted({ no, box })} onEnd={() => whistle()} /> : null}
              {card}
            </div>
          ) : (
            <Theatre
              C={C}
              script={script}
              skins={skins}
              live={watching && !ended}
              mode={mode}
              speed={v.speed}
              replays={v.replays}
              camera={camera}
              paused={paused}
              arena={viewerArenaOf((onStage?.no ?? no) - 1)}
              theme={theme}
              field={field}
              series={bo ? { blue: wins[mine], orange: wins[1 - mine], target: Math.ceil(bo / 2) } : null}
              mine={mine}
              names={names}
              crest={crest}
              loading={title}
              overlay={card}
              apiRef={api}
              onClipSource={(source) => (onStage ? clips.keep(onStage.no, source) : undefined)}
              onBox={(lines) => (live ? setCounted({ no, box: stageBox(live, lines, mine) }) : undefined)}
              onEnd={() => whistle()}
              onFail={() => setFlat(true)}
            />
          )}
          <ViewerControls
            optionsLabel={L.options}
            rows={rows}
            actions={
              <Button size="sm" className="sm:min-w-24" aria-pressed={paused} onClick={() => setPaused(!paused)}>
                {paused ? C.MATCH.resume : C.MATCH.pause}
              </Button>
            }
            skips={
              <>
                <Button size="sm" disabled={!watching || ended} onClick={() => (setPaused(false), whistle(false))}>
                  {C.MATCH.skipGame}
                </Button>
                {foot}
              </>
            }
            note={flat ? <p className="text-[13px] text-sub">{L.noStage}</p> : undefined}
          />
        </div>
      </section>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] gap-4", plans && "lg:grid-cols-2")}>
        {live || seen ? (
          <section className="panel p-4 sm:p-5">
            <MatchStats C={C} seen={games.slice(0, seen + (live && (ended || !watching) ? 1 : 0))} now={live && watching && !ended ? live : null} live={counted?.no === no ? counted.box : null} mine={mine} />
          </section>
        ) : null}
        {plans ? (
          <section className="panel p-4 sm:p-5">
            <PlanPicker C={C} s={s} plan={plan} style={style} tip={tip} next={{ game: planFor, now: changed }} onPlan={playerActions.plan} />
          </section>
        ) : null}
      </div>
    </div>
  );
}
