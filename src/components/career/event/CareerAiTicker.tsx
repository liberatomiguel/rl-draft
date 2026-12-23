"use client";

/** A round's other series: a line each, both sides and the score. A line opens that series in the Match Center. */

import { useState } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import type { SeriesResult, TournamentState } from "@/engine/types";
import { cx } from "@/lib/util";
import { OrgMark } from "@/components/career/OrgMark";
import { Badge } from "@/components/ui/Badge";
import { BoardHead } from "@/components/ui/BoardHead";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

export interface TickerItem {
  key: string;
  label: string;
  series: SeriesResult;
}

export function CareerAiTicker({ save, t, title, items, limit, onInspect }: { save: CareerSave; t: TournamentState; title: string; /** Revealed AI series, newest first. */ items: TickerItem[]; /** Lines shown before "Show all". */ limit?: number; onInspect?: (key: string) => void }) {
  const C = useCareerCopy();
  const [all, setAll] = useState(false);
  if (items.length === 0) return null;
  const capped = limit !== undefined && !all && items.length > limit + 2;
  const side = (id: string, won: boolean, right: boolean) => (
    <span className={cx("flex min-w-0 flex-1 items-center gap-2", right ? "text-left" : "flex-row-reverse text-right")}>
      <OrgMark save={save} orgRef={id} size="xs" className="shrink-0" />
      <span className={cx("min-w-0 truncate text-sm font-semibold sm:text-[15px]", won ? "text-ink" : "text-faint")}>{t.teams[id]?.name ?? id}</span>
    </span>
  );
  return (
    <Panel className="p-4 sm:p-5">
      <BoardHead title={title} />
      <ul>
        {(capped ? items.slice(0, limit) : items).map(({ key, series: s }, i) => {
          const aWon = s.winnerTeamId === s.teamAId;
          const row = (
            <>
              {side(s.teamAId, aWon, false)}
              <span className="display w-10 shrink-0 text-center text-base font-bold tabular-nums text-ink">{s.score[0]}-{s.score[1]}</span>
              {side(s.teamBId, !aWon, true)}
            </>
          );
          const cls = "flex min-h-11 w-full items-center gap-2 rounded-lg px-1 sm:px-2";
          return (
            <li key={key} className={cx("relative", i > 0 && "border-t border-line", i === 0 && "pop-in")}>
              {onInspect ? <button type="button" onClick={() => onInspect(key)} className={cx(cls, "transition-colors hover:bg-white/[0.04]")}>{row}</button> : <div className={cls}>{row}</div>}
              {s.upset ? <Badge tone="gold" className="pointer-events-none absolute right-1 top-1/2 hidden -translate-y-1/2 lg:inline-flex">{C.event.upset}</Badge> : null}
            </li>
          );
        })}
      </ul>
      {capped ? <Button variant="ghost" size="sm" className="mt-2" onClick={() => setAll(true)}>{C.clubEra.pyramid.showAll(items.length)}</Button> : null}
    </Panel>
  );
}
