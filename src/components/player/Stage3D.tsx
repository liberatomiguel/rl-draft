"use client";

/** Player Career: a settled game played out in the 3D viewer (the career's own stage). */

import { useMemo } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { tagOf, viewerSkill, type ViewerPlayer, type ViewerScript, type ViewerTeam } from "@/engine/career/viewerScript";
import type { LiveGame, MatchSide, SeriesState } from "@/engine/player/types";
import { MatchStage } from "@/components/match/viewer/MatchStage";
import type { ViewerState } from "@/components/match/viewer/viewerApi";

const STYLE: Record<string, ViewerPlayer["style"]> = { mechanical: "mechanic", anchor: "anchor", playmaker: "playmaker", icecold: "striker", veteranmind: "allround", allround: "allround" };
const team = (x: MatchSide): ViewerTeam => ({
  name: x.n,
  tag: tagOf(x.n),
  players: x.players.map((p) => ({ name: p.n, skill: viewerSkill(p.o), style: STYLE[p.k] })) as ViewerTeam["players"],
});

export function scriptOf(series: SeriesState, g: LiveGame, seed: number): ViewerScript {
  return {
    seed: (seed ^ (g.no * 7919)) >>> 0,
    // The user's side is the viewer's team 1 (orange).
    teams: [team(series.sides[1]), team(series.sides[0])],
    goals: g.events
      .filter((e) => e.k === "goal")
      .map((e) => ({ at: e.t >= 300 ? e.t - 300 : e.t, team: (e.s === 0 ? 1 : 0) as 0 | 1, scorer: e.p, ...(e.t >= 300 ? { overtime: true } : {}) })),
    regulation: 300,
  };
}

export function Stage3D({ C, series, g, seed, speed, onState, onEnd }: { C: PlayerCopy; series: SeriesState; g: LiveGame; seed: number; speed: number; onState: (v: ViewerState) => void; onEnd: () => void }) {
  // One script a game: a new object would load the game again.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const script = useMemo(() => scriptOf(series, g, seed), [series.key, g.no, seed]);
  const words = useMemo(
    () => ({ goal: C.MATCH.box.goals, shot: C.MATCH.box.shots, save: C.MATCH.box.saves, epicSave: C.MATCH.box.saves, demo: C.MATCH.box.demos, replay: "", assist: (n: string) => n }),
    [C],
  );
  return (
    <div className="overflow-hidden rounded-xl border border-line">
      <MatchStage
        script={script}
        mode="highlights"
        speed={speed}
        paused={false}
        style="3d"
        arena={(g.no - 1) % 3}
        words={words}
        onState={onState}
        onEnd={onEnd}
        onFail={onEnd}
        loadingLabel={C.FEED.start}
        bufferingLabel={C.FEED.start}
      />
    </div>
  );
}
