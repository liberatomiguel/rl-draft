"use client";

/**
 * The player's roster at this event: every series of theirs already on screen,
 * added up from its box score (a series still playing is not counted).
 */

import { useMemo } from "react";
import { FEATURES } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { buildSeriesBoxScore } from "@/engine/career/boxScore";
import type { TournamentState } from "@/engine/types";
import { BoardHead } from "@/components/ui/BoardHead";
import { Panel } from "@/components/ui/Panel";
import { seriesKey, type RoundRef } from "./eventPlayback";
import { StatTable } from "./StatTable";

/** Whether the card has something to add: this many of the player's series are on screen. */
export function hasEventStats(rounds: RoundRef[], revealed: Set<string>, atLeast = 1): boolean {
  return FEATURES.matchdayBoxScore && rounds.filter((r) => r.userSeriesIndex !== null && revealed.has(seriesKey(r, r.userSeriesIndex))).length >= atLeast;
}

export function EventStatsCard({ t, rounds, revealed }: { t: TournamentState; rounds: RoundRef[]; revealed: Set<string> }) {
  const C = useCareerCopy();
  const B = C.boxScore;
  const rows = useMemo(() => {
    const total = new Map<string, { games: number; goals: number; assists: number; saves: number; shots: number; ratingSum: number }>();
    for (const round of rounds) {
      const si = round.userSeriesIndex;
      if (si === null || !revealed.has(seriesKey(round, si))) continue;
      const series = round.series[si];
      const box = buildSeriesBoxScore(series, round.key, { a: t.teams[series.teamAId], b: t.teams[series.teamBId] });
      box.totals[series.teamAId === "user" ? "a" : "b"].forEach((l, i) => {
        const name = t.teams.user?.playerNames[i] ?? "";
        const cur = total.get(name) ?? { games: 0, goals: 0, assists: 0, saves: 0, shots: 0, ratingSum: 0 };
        total.set(name, {
          games: cur.games + l.games,
          goals: cur.goals + l.goals,
          assists: cur.assists + l.assists,
          saves: cur.saves + l.saves,
          shots: cur.shots + l.shots,
          ratingSum: cur.ratingSum + l.avgRating * l.games,
        });
      });
    }
    return [...total];
  }, [t, rounds, revealed]);

  if (!FEATURES.matchdayBoxScore || rows.length === 0) return null;
  return (
    <Panel className="p-4 sm:p-5">
      <BoardHead title={C.eventStats.title} />
      <StatTable
        player={B.player}
        mvpLabel={B.mvp}
        columns={[
          { key: "goals", label: B.goals },
          { key: "assists", label: B.assists },
          { key: "saves", label: B.saves },
          { key: "shots", label: B.shots, wide: true },
          { key: "rating", label: B.rating },
        ]}
        rows={rows.map(([name, r]) => ({ name, values: [r.goals, r.assists, r.saves, r.shots, (r.games > 0 ? r.ratingSum / r.games : 0).toFixed(1)] }))}
      />
    </Panel>
  );
}
