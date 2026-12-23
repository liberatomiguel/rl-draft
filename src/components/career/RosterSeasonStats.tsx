"use client";

/**
 * The squad's season so far, from the box scores of its official series
 * (save.boxStats, written when an event ends). A player who left keeps his line.
 */

import { useCareerCopy } from "@/content/careerCopy";
import { avgRatingOf } from "@/engine/career/boxScore";
import { playerViewById } from "@/engine/career/development";
import type { CareerSave } from "@/engine/career/types";
import { viewCtxOf } from "@/components/career/careerUi";

const HEAD = "kicker pb-2 text-right font-normal";
const CELL = "py-3.5 text-right text-sm tabular-nums text-sub";

export function RosterSeasonStats({ save }: { save: CareerSave }) {
  const B = useCareerCopy().boxScore;
  const season = save.boxStats?.find((s) => s.seasonIndex === save.clock.seasonIndex);
  const ctx = viewCtxOf(save);
  const rows = Object.entries(season?.players ?? {})
    .map(([key, line]) => ({
      key,
      name: save.squad.find((p) => p.id === key)?.name ?? playerViewById(key, ctx)?.name ?? B.formerPlayer,
      line,
      avg: avgRatingOf(line),
    }))
    .sort((a, b) => b.line.games - a.line.games || b.avg - a.avg);

  if (rows.length === 0) return <p className="py-6 text-sm text-sub">{B.seasonEmpty}</p>;
  // On a phone the heads are the short ones: six figures beside a name.
  const head = (key: keyof typeof B.cols, short: string) => (
    <>
      <span className="max-sm:hidden">{B.cols[key]}</span>
      <abbr title={B.cols[key]} className="no-underline sm:hidden">{short}</abbr>
    </>
  );
  return (
    <table className="w-full table-fixed">
      <thead>
        <tr>
          <th scope="col" className="kicker w-[34%] pb-2 text-left font-normal">{B.player}</th>
          <th scope="col" className={HEAD}>{head("games", B.games)}</th>
          <th scope="col" className={HEAD}>{head("goals", B.goals)}</th>
          <th scope="col" className={HEAD}>{head("assists", B.assists)}</th>
          <th scope="col" className={HEAD}>{head("saves", B.saves)}</th>
          <th scope="col" className={`${HEAD} max-sm:hidden`}>{B.cols.shots}</th>
          <th scope="col" className={HEAD}>{head("rating", B.rating)}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ key, name, line, avg }) => (
          <tr key={key} className="border-t border-line">
            <td className="truncate py-3.5 pr-1 font-semibold text-ink">{name}</td>
            <td className={CELL}>{line.games}</td>
            <td className={CELL}>{line.goals}</td>
            <td className={CELL}>{line.assists}</td>
            <td className={CELL}>{line.saves}</td>
            <td className={`${CELL} max-sm:hidden`}>{line.shots}</td>
            <td className="display py-3.5 text-right text-lg font-bold leading-none tabular-nums text-ink">{avg.toFixed(1)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
