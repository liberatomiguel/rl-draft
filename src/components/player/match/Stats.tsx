"use client";

/** Player Career: everybody's numbers under the stage, live while a game runs, then game by game or for the whole series. */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { BOX, gameMvp, ratingOf } from "@/engine/player/match";
import type { Watched } from "@/engine/player/preview";
import type { RlLine } from "@/components/match/viewer/viewerApi";
import { Badge } from "@/components/ui/Badge";
import { cx } from "@/lib/util";
import { num } from "../shared";

const COLS = ["goals", "assists", "saves", "shots", "demos"] as const;
type Col = (typeof COLS)[number];
interface Row {
  v: Record<Col, number>;
  rating: number | null;
}

type Box = Watched["line"]["box"];
/**
 * A game in progress, as the stage counts it. The settled game says how far each number goes, so it only
 * ever rises, and the last whistle finds it where the result has it.
 */
export const stageBox = (w: Watched, lines: readonly RlLine[], mine: 0 | 1): Box =>
  w.line.box.map((rows, side) =>
    rows.map((row, p) => {
      const l = lines.find((x) => x.team === (side === 0 ? mine : 1 - mine) && x.roster === p);
      const out = row.map(() => 0);
      for (const k of COLS) out[BOX[k]] = Math.min(l?.[k] ?? 0, row[BOX[k]]);
      return out;
    }),
  ) as Box;
const liveRow = (box: Box | null, side: 0 | 1, p: number): Row => ({ v: Object.fromEntries(COLS.map((k) => [k, box?.[side][p][BOX[k]] ?? 0])) as Row["v"], rating: null });
function doneRow(games: readonly Watched[], side: 0 | 1, p: number): Row {
  const foe = side === 0 ? 1 : 0;
  const v = Object.fromEntries(COLS.map((k) => [k, games.reduce((a, g) => a + g.line.box[side][p][BOX[k]], 0)])) as Row["v"];
  const rating = games.reduce((a, g) => a + ratingOf(g.line.box[side][p], g.line.score[foe], g.line.score[side] > g.line.score[foe], g.sides[0].players.length), 0) / games.length;
  return { v, rating };
}

export function MatchStats({ C, seen, now, live, mine }: { C: PlayerCopy; /** The games he knows the result of. */ seen: readonly Watched[]; /** The one on the stage, before its whistle. */ now: Watched | null; /** What has been done in it so far. */ live: Box | null; mine: 0 | 1 }) {
  const S = C.STATS;
  // What he picked holds until another game starts or ends.
  const step = `${seen.length}:${now ? 1 : 0}`;
  const [pick, setPick] = useState<{ step: string; at: number | "all" } | null>(null);
  const at = pick?.step === step ? pick.at : now ? seen.length : Math.max(0, seen.length - 1);
  const games = at === "all" ? seen : at < seen.length ? [seen[at]] : [];
  const running = at !== "all" && at === seen.length ? now : null;
  const who = running ?? games[0];
  if (!who) return null;
  const best = games.length === 1 ? gameMvp(games[0].line) : null;
  const tabs: { id: number | "all"; name: string; score: string | null; won: boolean }[] = [
    ...seen.map((g, i) => ({ id: i, name: C.MATCH.game(i + 1), score: `${g.line.score[1]}:${g.line.score[0]}`, won: g.line.score[0] > g.line.score[1] })),
    ...(now ? [{ id: seen.length, name: C.MATCH.game(seen.length + 1), score: null, won: false }] : []),
    ...(seen.length > 1 ? [{ id: "all" as const, name: S.series, score: null, won: false }] : []),
  ];
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="card-title">{S.title}</h2>
        {tabs.length > 1 ? (
          <div role="tablist" aria-label={S.title} className="no-scrollbar flex max-w-full gap-1 overflow-x-auto">
            {tabs.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={t.id === at} onClick={() => setPick({ step, at: t.id })} className={cx("flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-semibold transition-colors max-sm:min-h-11", t.id === at ? "picked text-ink" : "bg-white/[0.04] text-sub hover:bg-white/[0.07] hover:text-ink")}>
                {t.name}
                {t.score ? <span className={cx("tabular-nums", t.won ? "text-good" : "text-bad")}>{t.score}</span> : null}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <div className="@container">
      <table className="w-full table-fixed text-[15px] tabular-nums">
        <thead>
          <tr className="text-right text-[13px] text-sub">
            <th className="w-[34%] py-1 text-left font-normal" />
            {COLS.map((k) => (
              <th key={k} scope="col" className="py-1 font-normal">
                <span className="@2xl:hidden" title={C.MATCH.box[k]}>{C.MATCH.boxShort[k]}</span>
                <span className="hidden @2xl:inline">{C.MATCH.box[k]}</span>
              </th>
            ))}
            <th scope="col" className="w-[15%] py-1 pr-2 font-normal">
              <span className="@2xl:hidden" title={C.MATCH.box.rating}>{C.MATCH.boxShort.rating}</span>
              <span className="hidden @2xl:inline">{C.MATCH.box.rating}</span>
            </th>
          </tr>
        </thead>
        {([0, 1] as const).map((side) => (
          <tbody key={side} className="border-t border-line-strong">
            {who.sides[side].n && who.sides[side].players.length > 1 ? (
              <tr>
                <th scope="rowgroup" colSpan={7} className="truncate pb-0.5 pl-2 pt-2 text-left text-[13px] font-semibold text-sub">
                  <span aria-hidden className={cx("mr-2 inline-block size-2 rounded-[2px]", (side === 0 ? mine : 1 - mine) === 1 ? "bg-orange-bright" : "bg-blue-bright")} />
                  {who.sides[side].n}
                </th>
              </tr>
            ) : null}
            {who.sides[side].players.map((p, i) => {
              const r = running ? liveRow(live, side, i) : doneRow(games, side, i);
              const me = side === 0 && i === 0;
              return (
                <tr key={i} className={cx("text-right", me && "bg-picked")}>
                  <th scope="row" className={cx("py-1.5 pl-2 text-left", me ? "font-semibold text-ink" : "font-normal text-ink")}>
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate">{p.n}</span>
                      {best && best.side === side && best.p === i ? <Badge tone="gold">MVP</Badge> : null}
                    </span>
                  </th>
                  {COLS.map((k) => (
                    <td key={k} className={r.v[k] ? "font-semibold text-ink" : "text-faint"}>
                      {r.v[k]}
                    </td>
                  ))}
                  <td className={cx("pr-2", r.rating === null ? "text-faint" : "display font-bold text-ink")}>{r.rating === null ? "-" : num(C, r.rating, 1)}</td>
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
      </div>
    </div>
  );
}
