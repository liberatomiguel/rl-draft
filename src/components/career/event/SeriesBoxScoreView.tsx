"use client";

/**
 * A finished series' numbers in the Match Center: the whole series or one of
 * its games, each side's players in a table, and a game's key moments.
 * Presentation only: buildSeriesBoxScore reads the persisted result on its own
 * seed, so this sheet always matches the score and the season stats.
 */

import { useMemo, useState } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import { momentText } from "@/content/momentText";
import { buildSeriesBoxScore, type PlayerLine } from "@/engine/career/boxScore";
import type { SeriesResult, TournamentState } from "@/engine/types";
import { Tabs } from "@/components/ui/Tabs";
import { StatTable } from "./StatTable";

type Side = "a" | "b";

export function SeriesBoxScoreView({ t, roundKey, series }: { t: TournamentState; roundKey: string; series: SeriesResult }) {
  const C = useCareerCopy();
  const B = C.boxScore;
  const teamA = t.teams[series.teamAId];
  const teamB = t.teams[series.teamBId];
  const box = useMemo(() => buildSeriesBoxScore(series, roundKey, { a: teamA, b: teamB }), [series, roundKey, teamA, teamB]);
  /** "series" or a game's place in the series. */
  const [view, setView] = useState("series");
  const game = view === "series" ? null : box.games[Number(view)];
  const mvp = game ? game.mvp : box.mvp;
  // The player's side first, as on the score bug.
  const sides: Side[] = series.teamBId === "user" ? ["b", "a"] : ["a", "b"];
  const teamOf = (side: Side) => (side === "a" ? teamA : teamB);
  const [first, second] = sides[0] === "a" ? [0, 1] : [1, 0];

  return (
    <div>
      <Tabs
        items={[
          { value: "series", label: B.series },
          ...box.games.map((g, i) => ({ value: String(i), label: `${B.game(g.index)} ${g.final[first]}-${g.final[second]}` })),
        ]}
        value={view}
        onChange={setView}
        label={B.title}
        size="sm"
      />
      <div className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-2">
        {sides.map((side) => {
          const lines: PlayerLine[] = game ? game.players[side] : box.totals[side];
          return (
            <StatTable
              key={side}
              caption={teamOf(side)?.name ?? "?"}
              player={B.player}
              mvpLabel={B.mvp}
              columns={[
                { key: "goals", label: B.goals },
                { key: "assists", label: B.assists },
                { key: "saves", label: B.saves },
                { key: "shots", label: B.shots, wide: true },
                { key: "rating", label: B.rating },
              ]}
              rows={lines.map((l, i) => ({
                name: teamOf(side)?.playerNames[i] ?? "?",
                mvp: mvp?.side === side && mvp.playerIdx === i,
                values: [l.goals, l.assists, l.saves, l.shots, l.rating.toFixed(1)],
              }))}
            />
          );
        })}
      </div>
      {game && game.moments.length > 0 ? (
        <ul className="mt-4 space-y-1.5 text-[15px] text-sub">
          {game.moments.map((m, i) => (
            <li key={i}>{momentText(C, m, m.playerIdx !== null ? teamOf(m.side)?.playerNames[m.playerIdx] : undefined)}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
