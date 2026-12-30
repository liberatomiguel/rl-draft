"use client";

/**
 * Player Career: one game on the 3D stage, from behind his own car (the only camera of the mode). The broadcast's
 * scoreboard and players over it (the stage draws his boost itself), the goals and saves on a line under it.
 * It stays mounted through a night; `script` and `arena` change with the game.
 */

import { useMemo, useRef, useState, type ComponentProps, type ReactNode, type RefObject } from "react";
import { MATCH_VIEWER } from "@/config/balance";
import type { PlayerCopy } from "@/content/playerCopy";
import type { ViewerScript, ViewerTheme } from "@/engine/career/viewerScript";
import { BroadcastHud, BroadcastPlayersStrip, type HudAction, type HudWords } from "@/components/career/event/BroadcastHud";
import { actionsBetween } from "@/components/career/event/actions";
import { MatchStage, type MatchStageApi } from "@/components/match/viewer/MatchStage";
import type { RlLine, ViewerCar, ViewerMark, ViewerSkin, ViewerState, ViewerStyle } from "@/components/match/viewer/viewerApi";
import { cx } from "@/lib/util";
import { REGULATION, carOf, stageClock } from "./script";

const NO_CARS: ViewerCar[] = [];
const NO_MARKS: ViewerMark[] = [];

interface Now {
  script: ViewerScript | null;
  vs: ViewerState | null;
  cars: ViewerCar[];
  marks: ViewerMark[];
  /** The last clock of play, for a countdown that has none yet. */
  last: number;
}

/** The game's 5:00 as a line, filling with the clock: his side's goals and saves over it, theirs under it. */
export function Track({ marks, vs, mine, label }: { marks: ViewerMark[]; vs: ViewerState | null; mine: 0 | 1; label: string }) {
  const at = (m: { clock: number; overtime: boolean }) => (m.overtime ? 1 : Math.min(1, Math.max(0, (REGULATION - m.clock) / REGULATION)));
  const played = !vs ? 0 : vs.over || vs.overtime ? 1 : at(vs);
  return (
    <div className="flex items-center gap-3 text-[13px] font-semibold tabular-nums text-faint">
      <span>5:00</span>
      <div className="relative h-9 flex-1" role="img" aria-label={label}>
        <div className="absolute inset-x-0 top-1/2 h-px bg-line-strong" />
        <div className="absolute inset-x-0 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-sub" style={{ transform: `scaleX(${played})` }} />
        {marks.map((m, i) => {
          const ours = m.team === mine;
          const orange = m.team === 1;
          return (
            <span
              key={i}
              className={cx("absolute -translate-x-1/2", m.kind === "goal" ? "h-3.5 w-1 rounded-[1px]" : "size-2 rounded-full border-[1.5px]", m.kind === "goal" ? (ours ? "top-0.5" : "bottom-0.5") : ours ? "top-1.5" : "bottom-1.5", m.kind === "goal" ? (orange ? "bg-orange-bright" : "bg-blue-bright") : orange ? "border-orange-bright" : "border-blue-bright", m.car === carOf(mine) && m.kind === "goal" && "!bg-[#e3b84c]")}
              style={{ left: `${at(m) * 100}%` }}
            />
          );
        })}
      </div>
      <span>{vs?.overtime ? "OT" : "0:00"}</span>
    </div>
  );
}

export function Theatre({
  C,
  script,
  skins,
  live,
  mode,
  speed,
  replays,
  camera,
  paused,
  arena,
  theme,
  field,
  series,
  mine,
  names,
  crest,
  loading,
  overlay,
  apiRef,
  onBox,
  onEnd,
  onFail,
  onClipSource,
}: {
  C: PlayerCopy;
  script: ViewerScript | null;
  /** His own car, as he built it in the garage. */
  skins?: readonly ViewerSkin[];
  /** A game is being watched (between games the picture holds under the overlay). */
  live: boolean;
  mode: "full" | "highlights";
  speed: number;
  replays: boolean;
  camera: ViewerStyle;
  paused: boolean;
  arena: number;
  theme: ViewerTheme;
  field: readonly [string, string];
  series: { blue: number; orange: number; target: number } | null;
  /** His side of the pitch: 0 blue, 1 orange. */
  mine: 0 | 1;
  /** Blue's name first. */
  names: readonly [string, string];
  crest: (side: 0 | 1) => ReactNode;
  loading: ReactNode;
  overlay: ReactNode;
  apiRef: RefObject<MatchStageApi | null>;
  /** What the stage has counted so far, every few moments. */
  onBox: (lines: readonly RlLine[]) => void;
  onEnd: () => void;
  onFail: () => void;
  onClipSource?: ComponentProps<typeof MatchStage>["onClipSource"];
}) {
  const L = C.LIVE;
  const [now, setNow] = useState<Now>({ script: null, vs: null, cars: NO_CARS, marks: NO_MARKS, last: REGULATION });
  const [acts, setActs] = useState<HudAction[]>([]);
  const seen = useRef<{ script: ViewerScript | null; lines: Map<number, RlLine> }>({ script: null, lines: new Map() });
  const lastBox = useRef(0);
  const lastBoard = useRef(0);
  const nextId = useRef(0);
  const fresh = now.script === script;
  const vs = fresh ? now.vs : null;
  const cars = fresh ? now.cars : NO_CARS;
  const marks = fresh ? now.marks : NO_MARKS;
  const words = useMemo(() => ({ goal: L.act.goal, shot: L.act.shot, save: L.act.save, epicSave: L.act.epicSave, demo: L.act.demo, replay: L.replay, assist: L.assistBy }), [L]);

  // What somebody has just done, beside his name for a moment. Counts going down are a rewatch: start afresh.
  const note = () => {
    const box = apiRef.current?.box();
    if (!box) return;
    onBox(box.players);
    const was = seen.current;
    const back = was.script !== script || box.players.some((l) => (was.lines.get(l.car)?.touches ?? 0) > l.touches);
    const found = back ? [] : box.players.flatMap((l) => (was.lines.has(l.car) ? actionsBetween(was.lines.get(l.car)!, l).map((kind) => ({ id: ++nextId.current, car: l.car, kind })) : []));
    seen.current = { script, lines: new Map(box.players.map((l) => [l.car, l])) };
    if (back) setActs([]);
    if (!found.length) return;
    setActs((a) => [...a, ...found]);
    const ids = new Set(found.map((f) => f.id));
    setTimeout(() => setActs((a) => a.filter((x) => !ids.has(x.id))), MATCH_VIEWER.actionShowMs);
  };

  const onState = (v: ViewerState) => {
    const t = performance.now();
    if (t - lastBox.current > MATCH_VIEWER.statsEveryMs) {
      lastBox.current = t;
      note();
    }
    if (t - lastBoard.current < 200 && !v.over && v.started) return;
    lastBoard.current = t;
    const api = apiRef.current;
    if (!script) return;
    setNow((n) => {
      const last = n.script === script ? n.last : REGULATION;
      return { script, vs: { ...v, ...stageClock(script, v, last) }, cars: api?.cars() ?? NO_CARS, marks: api?.marks() ?? NO_MARKS, last: v.clock > 0 && !v.overtime ? v.clock : last };
    });
  };

  const hudWords: HudWords = { label: L.hud(names[0], names[1]), boost: L.boost, demolished: L.demolished, actions: L.act };
  const side = (k: 0 | 1) => ({ name: names[k], crest: crest(k === mine ? 0 : 1), players: script?.teams[k].players.map((p) => p.name) ?? [] });
  const blue = side(0);
  const orange = side(1);
  const clock = !vs ? "5:00" : vs.over ? C.FEED.end : `${vs.overtime ? "+" : ""}${Math.floor(vs.clock / 60)}:${String(Math.floor(vs.clock % 60)).padStart(2, "0")}`;
  return (
    <div>
      <MatchStage
        // The arena's colours are read when the viewer is made.
        stageKey={field.join()}
        onClipSource={onClipSource}
        script={script}
        skins={skins}
        mode={mode}
        speed={speed}
        paused={paused || !live}
        style={camera}
        player={carOf(mine)}
        bottomTeam={mine}
        arena={arena}
        teams={field}
        words={words}
        skipReplays={!replays}
        apiRef={apiRef}
        onState={onState}
        onEnd={onEnd}
        onFail={onFail}
        loadingLabel={loading}
        bufferingLabel={L.buffering}
        overlay={overlay}
        hud={
          <BroadcastHud blue={blue} orange={orange} score={vs?.score ?? [0, 0]} clock={clock} overtime={vs?.overtime ?? false} over={vs?.over ?? false} series={series} cars={cars} actions={acts} theme={theme} words={hudWords} me={carOf(mine)} />
        }
      />
      {vs && live ? (
        <div className="mt-1.5 sm:hidden">
          <BroadcastPlayersStrip blue={blue} orange={orange} cars={cars} actions={acts} theme={theme} words={hudWords} me={carOf(mine)} />
        </div>
      ) : null}
      <div className="mt-2">
        <Track marks={marks} vs={vs} mine={mine} label={L.timeline} />
      </div>
    </div>
  );
}
