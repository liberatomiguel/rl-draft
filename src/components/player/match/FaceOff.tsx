"use client";

/** Player Career: two teams face to face, each on its own colour, the way the stage has them (his side on the right). Before a series the lineups meet; after it, the score. */

import { proceduralCrestFor } from "@/components/career/OrgMark";
import type { PlayerCopy } from "@/content/playerCopy";
import { orgById } from "@/data";
import type { MatchSide } from "@/engine/player/types";
import { clubColorOf } from "@/lib/orgColor";
import { cx } from "@/lib/util";
import { TeamMark, num } from "../shared";

const fieldOfSide = (x: MatchSide) => clubColorOf(x.id && orgById.has(x.id) ? { realOrgRef: x.id, colors: { primary: "#1f2a4d" } } : { colors: proceduralCrestFor(x.n, x.n).colors });

export function FaceOff({ C, sides, score, line }: { C: PlayerCopy; sides: readonly [MatchSide, MatchSide]; /** Series won, his side first. */ score?: readonly [number, number]; /** Under the score or in its place: the length of the series. */ line: string }) {
  const order = [1, 0] as const;
  return (
    <div>
      <div className="grid grid-cols-2">
        {order.map((k) => {
          const c = fieldOfSide(sides[k]);
          const mine = k === 0;
          return (
            <div key={k} className={cx("flex min-w-0 items-center gap-3 p-3 sm:gap-4 sm:p-5", mine ? "flex-row-reverse text-right" : "")} style={{ background: c.field, color: c.ink }}>
              <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#0b1020] sm:size-16">
                <TeamMark id={sides[k].id} name={sides[k].n} size="md" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="display line-clamp-2 text-lg font-bold uppercase leading-[1.05] sm:text-2xl">{sides[k].n}</span>
                <span className="mt-1 block text-[13px] sm:text-[15px]">
                  {C.UI.strength} <span className="font-bold tabular-nums">{num(C, sides[k].s)}</span>
                </span>
              </span>
              {score ? <span className="display text-4xl font-bold tabular-nums leading-none sm:text-6xl">{score[k]}</span> : null}
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-3 px-3 py-3 sm:px-5 sm:py-4">
        {order.map((k) => (
          <ul key={k} className={cx("min-w-0 divide-y divide-line", k === 0 && "order-3")}>
            {sides[k].players.map((p, i) => (
              <li key={p.n} className={cx("flex items-baseline gap-3 py-1.5", k === 0 && "flex-row-reverse")}>
                <span className="display w-8 shrink-0 text-center text-xl font-bold tabular-nums leading-none text-ink">{Math.round(p.o)}</span>
                <span className={cx("min-w-0 truncate text-[15px]", k === 0 && i === 0 ? "font-semibold text-ink" : "text-sub")}>{p.n}</span>
              </li>
            ))}
          </ul>
        ))}
        <span className="order-2 max-w-20 text-center text-[13px] leading-tight text-sub">{line}</span>
      </div>
    </div>
  );
}
