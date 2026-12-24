"use client";

/**
 * Player Career: games being watched, one after the other (PC30). A game is
 * settled before its kickoff; this only tells it: in the 3D stage when it is
 * three a side, on the drawn pitch otherwise. Nothing stops the match. A new
 * plan waits for the next game, and the next game starts by itself.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { PC_MATCH, WATCHES, type Gameplan, type StyleId, type WatchId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { FEATURES } from "@/config/balance";
import { tagOf, viewerSkill, type ViewerPlayer, type ViewerScript, type ViewerTeam } from "@/engine/career/viewerScript";
import { BOX, boxAt, gameMvp, ratingOf } from "@/engine/player/match";
import type { CamId, GameLine, MatchSide, PlayerSave } from "@/engine/player/types";
import { MatchStage } from "@/components/match/viewer/MatchStage";
import { viewerSupported, type ViewerState } from "@/components/match/viewer/viewerApi";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { feedText } from "./feed";
import { Pitch } from "./Pitch";
import { PlanPicker, samePlan } from "./Plan";
import { Delta, TeamMark, num } from "./shared";

export interface Watched {
  sides: readonly [MatchSide, MatchSide];
  line: GameLine;
  mmr?: number;
}

const REGULATION = 300;
/** The cameras the bundle in the game has; the others show up when it learns them. */
const CAMS: readonly CamId[] = ["broadcast", "tactical"];

const endOf = (g: GameLine) => Math.max(REGULATION, Math.ceil(((g.ev[g.ev.length - 1]?.t ?? 0) + 1) / PC_MATCH.tickSeconds) * PC_MATCH.tickSeconds);
const clockText = (now: number) => {
  const v = now >= REGULATION ? now - REGULATION : REGULATION - now;
  return `${now > REGULATION ? "+" : ""}${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, "0")}`;
};
export const scoreAt = (g: GameLine, now: number): [number, number] => [0, 1].map((k) => g.ev.filter((e) => e.k === "goal" && e.s === k && e.t <= now).length) as [number, number];

const LOOK: Record<string, ViewerPlayer["style"]> = { mechanical: "mechanic", anchor: "anchor", playmaker: "playmaker", icecold: "striker", veteranmind: "allround", allround: "allround" };
const viewerTeam = (x: MatchSide): ViewerTeam => ({ name: x.n, tag: tagOf(x.n), players: x.players.map((p) => ({ name: p.n, skill: viewerSkill(p.o), style: LOOK[p.k] })) as ViewerTeam["players"] });
function scriptOf(w: Watched, seed: number): ViewerScript {
  return {
    seed: seed >>> 0,
    // The user's side is the viewer's team 1 (orange).
    teams: [viewerTeam(w.sides[1]), viewerTeam(w.sides[0])],
    goals: w.line.ev
      .filter((e) => e.k === "goal")
      .map((e) => ({ at: e.t >= REGULATION ? e.t - REGULATION : e.t, team: (e.s === 0 ? 1 : 0) as 0 | 1, scorer: e.p, ...(e.t >= REGULATION ? { overtime: true } : {}) })),
    regulation: REGULATION,
  };
}

function SideName({ side, right }: { side: MatchSide; right?: boolean }) {
  return (
    <span className={cx("flex min-w-0 flex-1 items-center gap-2.5", right && "flex-row-reverse text-right")}>
      {side.n ? <TeamMark id={side.id} name={side.n} size="sm" /> : <span aria-hidden className={cx("size-3 shrink-0 rounded-sm", right ? "bg-blue" : "bg-orange")} />}
      {/* A ranked lobby has no team name: who is on it says it. */}
      <span className={cx("min-w-0 leading-tight text-ink max-sm:line-clamp-2 sm:truncate", side.n ? "display text-[15px] font-semibold sm:text-lg" : "text-[15px]")}>{side.n || side.players.map((p) => p.n).join(", ")}</span>
    </span>
  );
}

/** The scoreboard: the two names, the score of the game, its clock, and the series under each name. */
export function Board({ C, sides, score, clock, wins, bo }: { C: PlayerCopy; sides: readonly [MatchSide, MatchSide]; score: readonly [number, number] | null; clock: string; wins?: readonly [number, number]; bo?: number }) {
  const need = bo ? Math.ceil(bo / 2) : 0;
  const pips = (k: 0 | 1) => (
    <span className="flex gap-1" aria-label={String(wins?.[k] ?? 0)}>
      {Array.from({ length: need }, (_, i) => (
        <span key={i} className={cx("h-1.5 w-4 rounded-sm", i < (wins?.[k] ?? 0) ? (k ? "bg-blue" : "bg-orange") : "bg-white/12")} />
      ))}
    </span>
  );
  return (
    <div className="panel px-3 py-2.5 sm:px-4">
      <div className="flex items-center gap-2 sm:gap-4">
        <SideName side={sides[0]} />
        <span className="flex shrink-0 flex-col items-center">
          <span className="display text-2xl font-bold tabular-nums leading-none text-ink sm:text-3xl">{score ? `${score[0]} : ${score[1]}` : C.UI.vs}</span>
          <span className="mt-1 text-[13px] font-semibold tabular-nums leading-none text-sub">{clock}</span>
        </span>
        <SideName side={sides[1]} right />
      </div>
      {need ? (
        <div className="mt-2 flex justify-between">
          {pips(0)}
          {pips(1)}
        </div>
      ) : null}
    </div>
  );
}

/** One game on the drawn pitch, from kickoff to the whistle. */
function Drawn({ w, watch, paused, now, onNow, onEnd }: { w: Watched; watch: WatchId; paused: boolean; now: number; onNow: (t: number) => void; onEnd: () => void }) {
  const end = endOf(w.line);
  const ms = PC_MATCH.tickMs[watch];
  const call = useRef({ onNow, onEnd });
  useEffect(() => {
    call.current = { onNow, onEnd };
  });
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => (now >= end ? call.current.onEnd() : call.current.onNow(Math.min(end, now + PC_MATCH.tickSeconds))), now === 0 ? Math.min(ms, 700) : ms);
    return () => clearTimeout(t);
  }, [paused, now, end, ms]);
  return <Pitch line={w.line} size={w.sides[0].players.length} now={now} label={`${w.sides[0].n}, ${w.sides[1].n}`} moveMs={Math.min(620, ms * 0.8)} />;
}

function Staged({ C, w, seed, arena, watch, cam, paused, onNow, onEnd, onFail }: { C: PlayerCopy; w: Watched; seed: number; arena: number; watch: WatchId; cam: CamId; paused: boolean; onNow: (t: number) => void; onEnd: () => void; onFail: () => void }) {
  // One script a game (its seed says which): a new object would load the game again.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const script = useMemo(() => scriptOf(w, seed), [seed]);
  const words = useMemo(() => {
    const B = C.MATCH.box;
    return { goal: B.goals, shot: B.shots, save: B.saves, epicSave: B.saves, demo: B.demos, replay: "", assist: (n: string) => n };
  }, [C]);
  const how = PC_MATCH.stage[watch];
  // Until its first frame the stage gives a clock of zero, which would read as the end and show the final score.
  const onState = (v: ViewerState) => {
    if (v.started && !v.replay && v.time > 0) onNow(v.overtime ? REGULATION + v.clock : REGULATION - v.clock);
  };
  return <MatchStage script={script} mode={how.mode} speed={how.speed} skipReplays={how.skipReplays} paused={paused} style={cam === "tactical" ? "tactical" : "3d"} arena={arena} words={words} onState={onState} onEnd={onEnd} onFail={onFail} loadingLabel={<span className="text-[15px] text-sub">{C.MATCH.loading}</span>} bufferingLabel={C.MATCH.loading} />;
}

/** The last plays, newest first; a goal stands out. */
function Feed({ C, w, now }: { C: PlayerCopy; w: Watched; now: number }) {
  const seen = w.line.ev.filter((e) => e.t <= now && e.k !== "mid").slice(-5).reverse();
  return (
    <ul className="h-[8.75rem] overflow-hidden" aria-live="polite">
      {seen.map((e, i) => (
        <li key={`${e.t}-${e.k}-${e.s}-${e.p}`} className={cx("flex h-7 items-center gap-3 text-[15px]", e.k === "goal" ? "font-semibold text-ink" : i === 0 ? "text-ink" : "text-sub")}>
          <span className="w-11 shrink-0 text-right text-[13px] tabular-nums text-faint">{clockText(e.t)}</span>
          <span className={cx("size-2 shrink-0 rounded-full", e.s === 0 ? "bg-orange" : "bg-blue")} aria-hidden />
          <span className="truncate">{feedText(C, w.sides, e)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Everybody in the game. `now`: only what has happened by then, with no rating yet. */
export function BoxTable({ C, w, now }: { C: PlayerCopy; w: Watched; now?: number }) {
  const live = now !== undefined;
  const best = live ? null : gameMvp(w.line);
  const box = live ? boxAt(w.line, now) : w.line.box;
  const cols = ["goals", "assists", "saves", "shots", "demos"] as const;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[15px] tabular-nums">
        <thead>
          <tr className="text-right text-[13px] text-sub">
            <th className="py-1 text-left font-normal" />
            {cols.map((h) => (
              <th key={h} className="w-10 py-1 font-normal last:pr-2 sm:w-[5.5rem]" title={C.MATCH.box[h]}>
                <span className="sm:hidden">{C.MATCH.boxShort[h]}</span>
                <span className="max-sm:hidden">{C.MATCH.box[h]}</span>
              </th>
            ))}
            {live ? null : <th className="w-12 py-1 font-normal">{C.MATCH.box.rating}</th>}
          </tr>
        </thead>
        {([0, 1] as const).map((side) => (
          <tbody key={side} className="border-t border-line-strong">
            {w.sides[side].players.map((p, i) => {
              const row = box[side][i];
              const foe = side === 0 ? 1 : 0;
              const me = side === 0 && i === 0;
              return (
                <tr key={i} className={cx("text-right", me && "bg-picked")}>
                  <td className={cx("max-w-28 truncate py-1.5 pl-2 text-left sm:max-w-none", me ? "font-semibold text-ink" : "text-sub")}>
                    {p.n}
                    {best?.side === side && best.p === i ? (
                      <span className="ml-2 inline-block">
                        <Badge tone="gold">MVP</Badge>
                      </span>
                    ) : null}
                  </td>
                  {cols.map((k) => (
                    <td key={k} className={cx("last:pr-2", row[BOX[k]] ? "text-ink" : "text-faint")}>
                      {row[BOX[k]]}
                    </td>
                  ))}
                  {live ? null : <td className="pr-2 font-semibold text-ink">{num(C, ratingOf(row, w.line.score[foe], w.line.score[side] > w.line.score[foe], w.sides[0].players.length), 1)}</td>}
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** The games so far: the score, his rating, and what it moved. */
export function GameChips({ C, list, live }: { C: PlayerCopy; list: readonly { score: readonly [number, number]; rating: number; mmr?: number; ot?: boolean }[]; live?: number }) {
  if (!list.length) return null;
  return (
    <ol className="flex flex-wrap gap-1.5">
      {list.map((g, i) => (
        <li key={i} className={cx("min-w-[4.5rem] rounded-lg bg-white/[0.04] px-2.5 py-1.5", i === live && "picked")}>
          <span className={cx("block text-[15px] font-bold tabular-nums leading-tight", g.score[0] > g.score[1] ? "text-good" : "text-bad")}>
            {`${g.score[0]}:${g.score[1]}`}
            {g.ot ? <span className="ml-1 text-[13px] font-semibold text-sub">{C.MATCH.ot}</span> : null}
          </span>
          <span className="flex justify-between gap-2 text-[13px] leading-tight text-sub">
            <span className="tabular-nums">{num(C, g.rating, 1)}</span>
            {g.mmr === undefined ? null : <Delta v={g.mmr} digits={0} />}
          </span>
        </li>
      ))}
    </ol>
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
  title,
  sides,
  onPlay,
  onOver,
  foot,
}: {
  C: PlayerCopy;
  s: PlayerSave;
  runKey: string;
  /** The games settled so far. */
  games: readonly Watched[];
  /** No more of them to come. */
  over: boolean;
  view: "ranked" | "scrim" | "cup" | "official";
  plan: Gameplan;
  style?: StyleId | null;
  tip?: Gameplan | null;
  bo?: number;
  title: (no: number) => string;
  /** Who meets next, before the first game is settled. */
  sides?: readonly [MatchSide, MatchSide];
  /** Settle the next game. */
  onPlay: () => void;
  /** The last one has been watched. */
  onOver: () => void;
  foot: React.ReactNode;
}) {
  // A game settled before this screen opened is not played twice.
  const [seen, setSeen] = useState(games.length);
  const [now, setNow] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flat, setFlat] = useState(() => !FEATURES.matchViewer || !viewerSupported());
  const live = games[seen] ?? null;
  const last = games[seen - 1] ?? null;
  const shown = live ?? last;
  const watch = s.view[view];
  const three = (shown?.sides ?? sides)?.[0].players.length === 3;
  const staged = three && !flat;

  const call = useRef({ onPlay, onOver });
  useEffect(() => {
    call.current = { onPlay, onOver };
  });
  // Between games: a look at the result, then the next kickoff with nothing to press.
  useEffect(() => {
    if (live || paused) return;
    const t = setTimeout(() => (over ? call.current.onOver() : call.current.onPlay()), seen === 0 ? 500 : PC_MATCH.nextMs);
    return () => clearTimeout(t);
  }, [live, over, paused, seen]);

  const ended = useRef(-1);
  const end = () => {
    // The stage may say it twice: once by itself, once when it is told to stop.
    if (ended.current === seen || !live) return;
    ended.current = seen;
    (live.line.score[0] > live.line.score[1] ? sfx.win : sfx.lose)();
    setNow(0);
    setSeen(seen + 1);
  };

  const line = shown?.line;
  const score = live && line ? scoreAt(line, now) : line ? line.score : null;
  const wins = games.slice(0, seen).reduce<[number, number]>((a, g) => (g.line.score[0] > g.line.score[1] ? [a[0] + 1, a[1]] : [a[0], a[1] + 1]), [0, 0]);
  const waits = live && !over && !samePlan(plan, { stance: live.line.stance, prio: live.line.prio }) ? seen + 2 : undefined;
  const no = Math.max(1, live ? seen + 1 : seen);
  const pair = shown?.sides ?? sides;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
      <div className="min-w-0 space-y-3">
        {pair ? <Board C={C} sides={pair} score={score} clock={live ? clockText(now) : last ? (last.line.ot ? C.MATCH.ot : C.FEED.end) : C.SESSION.starting} wins={bo ? wins : undefined} bo={bo} /> : null}
        <div className="panel overflow-hidden">
          {staged && shown ? (
            <Staged key={runKey} C={C} w={live ?? shown} seed={s.seed ^ (no * 7919) ^ hash(runKey)} arena={hash(runKey) % 3} watch={watch} cam={s.view.cam} paused={paused || !live} onNow={(t) => live && setNow(t)} onEnd={end} onFail={() => setFlat(true)} />
          ) : live ? (
            <div className="p-2 sm:p-3">
              <Drawn key={seen} w={live} watch={watch} paused={paused} now={now} onNow={setNow} onEnd={end} />
            </div>
          ) : last ? (
            <div className="p-2 sm:p-3">
              <Pitch line={last.line} size={last.sides[0].players.length} now={endOf(last.line)} label={C.FEED.end} />
            </div>
          ) : (
            <div className="grid aspect-[160/88] place-items-center text-[15px] text-sub">{C.SESSION.starting}</div>
          )}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line p-2">
            <Tabs size="sm" label={C.MATCH.watchLabel} items={WATCHES.map((w) => ({ value: w, label: C.MATCH.watch[w] }))} value={watch} onChange={(w) => playerActions.setView({ [view]: w })} />
            {staged ? <Tabs size="sm" label={C.MATCH.camLabel} items={CAMS.map((c) => ({ value: c, label: C.MATCH.cam[c] }))} value={s.view.cam === "tactical" ? "tactical" : "broadcast"} onChange={(cam) => playerActions.setView({ cam })} /> : null}
            <span className="ml-auto flex gap-1">
              <Button size="sm" variant="ghost" onClick={() => setPaused(!paused)}>
                {paused ? C.MATCH.resume : C.MATCH.pause}
              </Button>
              <Button size="sm" variant="ghost" disabled={!live} onClick={() => (setPaused(false), end())}>
                {C.MATCH.skipGame}
              </Button>
            </span>
          </div>
        </div>
        <div className="panel p-3 sm:p-4">
          <div className="mb-2 flex items-center justify-between gap-3 text-[15px]">
            <span className="font-semibold text-ink">{title(no)}</span>
            {staged ? null : <span className="text-right text-[13px] text-faint">{three ? C.MATCH.noStage : C.MATCH.flat}</span>}
          </div>
          {shown ? (
            <>
              <BoxTable C={C} w={shown} now={live ? now : 9999} />
              <div className="mt-2 border-t border-line pt-2">
                <Feed C={C} w={shown} now={live ? now : 9999} />
              </div>
            </>
          ) : (
            <div className="h-[8.75rem]" />
          )}
        </div>
      </div>
      <div className="min-w-0 space-y-3">
        <section className="panel p-4">
          <PlanPicker C={C} s={s} plan={plan} style={style} tip={tip} from={waits} onPlan={playerActions.plan} />
        </section>
        <section className="panel p-4">
          <GameChips C={C} list={games.slice(0, seen).map((g) => ({ score: g.line.score, rating: g.line.rating, mmr: g.mmr, ot: g.line.ot }))} />
          <div className={cx("flex flex-wrap gap-2", seen > 0 && "mt-3")}>{foot}</div>
        </section>
      </div>
    </div>
  );
}

function hash(x: string): number {
  let h = 5381;
  for (let i = 0; i < x.length; i++) h = ((h * 33) ^ x.charCodeAt(i)) >>> 0;
  return h;
}
