"use client";

/** Player Career: the numbers of a game. Everybody in it, and the games of a night or a series side by side. */

import type { PlayerCopy } from "@/content/playerCopy";
import { BOX, gameMvp, ratingOf } from "@/engine/player/match";
import type { Watched } from "@/engine/player/preview";
import { Badge } from "@/components/ui/Badge";
import { cx } from "@/lib/util";
import { Delta, num } from "../shared";

const COLS = ["goals", "assists", "saves", "shots", "demos"] as const;

export function BoxTable({ C, w, dense }: { C: PlayerCopy; w: Watched; dense?: boolean }) {
  const best = gameMvp(w.line);
  const pad = dense ? "py-1" : "py-1.5";
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[15px] tabular-nums">
        <thead>
          <tr className="text-right text-[13px] text-sub">
            <th className="py-1 text-left font-normal" />
            {COLS.map((h) => (
              <th key={h} className={cx("w-10 py-1 font-normal", !dense && "sm:w-[5.5rem]")} title={C.MATCH.box[h]}>
                <span className={cx(!dense && "sm:hidden")}>{C.MATCH.boxShort[h]}</span>
                {dense ? null : <span className="max-sm:hidden">{C.MATCH.box[h]}</span>}
              </th>
            ))}
            <th className="w-14 py-1 pr-2 font-normal">{C.MATCH.box.rating}</th>
          </tr>
        </thead>
        {([0, 1] as const).map((side) => (
          <tbody key={side} className="border-t border-line-strong">
            {w.sides[side].players.map((p, i) => {
              const row = w.line.box[side][i];
              const foe = side === 0 ? 1 : 0;
              const me = side === 0 && i === 0;
              return (
                <tr key={i} className={cx("text-right", me && "bg-picked")}>
                  <td className={cx("max-w-28 truncate pl-2 text-left sm:max-w-none", pad, me ? "font-semibold text-ink" : "text-sub")}>
                    {p.n}
                    {best.side === side && best.p === i ? (
                      <span className="ml-2 inline-block">
                        <Badge tone="gold">MVP</Badge>
                      </span>
                    ) : null}
                  </td>
                  {COLS.map((k) => (
                    <td key={k} className={row[BOX[k]] ? "text-ink" : "text-faint"}>
                      {row[BOX[k]]}
                    </td>
                  ))}
                  <td className="pr-2 font-semibold text-ink">{num(C, ratingOf(row, w.line.score[foe], w.line.score[side] > w.line.score[foe], w.sides[0].players.length), 1)}</td>
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** The games so far: the score, his rating, and what it moved. `slots`: the ones still to come, as their number. */
export function GameChips({ C, list, live, slots = 0, board }: { C: PlayerCopy; list: readonly { score: readonly [number, number]; rating: number; mmr?: number; ot?: boolean }[]; live?: number; slots?: number; /** Beside a scoreboard: the opponents on the left, as it has them. */ board?: boolean }) {
  if (!list.length && !slots) return null;
  return (
    <ol className="flex flex-wrap gap-1.5">
      {Array.from({ length: Math.max(slots, list.length) }, (_, i) => {
        const g = list[i];
        return (
          <li key={i} className={cx("flex min-h-[3.25rem] min-w-[4.5rem] flex-col justify-center rounded-lg px-2.5 max-sm:min-w-[3.25rem] max-sm:px-2 py-1.5", i === live ? "picked" : "bg-white/[0.04]")}>
            {g ? (
              <>
                <span className={cx("block text-[15px] font-bold tabular-nums leading-tight", g.score[0] > g.score[1] ? "text-good" : "text-bad")}>
                  {board ? `${g.score[1]}:${g.score[0]}` : `${g.score[0]}:${g.score[1]}`}
                  {g.ot ? <span className="ml-1 text-[13px] font-semibold text-sub">{C.MATCH.ot}</span> : null}
                </span>
                <span className="flex justify-between gap-2 text-[13px] leading-tight text-sub">
                  <span className="tabular-nums">{num(C, g.rating, 1)}</span>
                  {g.mmr === undefined ? null : <Delta v={g.mmr} digits={0} />}
                </span>
              </>
            ) : (
              <span className={cx("text-center text-[15px] font-semibold tabular-nums", i === live ? "text-ink" : "text-faint")}>{i + 1}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
