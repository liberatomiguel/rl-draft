"use client";

/**
 * Player Career: the end of a game, over the stage. The score, his game and what it moved, then the next one by
 * itself. The same card tells the games he does not watch, for a moment each.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useCopy } from "@/content/copy";
import type { PlayerCopy } from "@/content/playerCopy";
import { BOX, gameMvp } from "@/engine/player/match";
import type { Watched } from "@/engine/player/preview";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/util";
import { Delta, num } from "../shared";
import { BoxTable } from "./Numbers";

export function Marks({ w, crest }: { w: Watched; crest: (side: 0 | 1, big?: boolean) => ReactNode }) {
  const won = w.line.score[0] > w.line.score[1];
  // His name first, then whoever else scored: "Lumen 2, Gambá".
  const scorers = (k: 0 | 1) =>
    w.sides[k].players
      .map((p, i) => ({ n: p.n, g: w.line.box[k][i][BOX.goals] }))
      .filter((p) => p.g > 0)
      .map((p) => (p.g > 1 ? `${p.n} ${p.g}` : p.n))
      .join(", ");
  const name = (k: 0 | 1) => w.sides[k].n || w.sides[k].players.map((p) => p.n).join(", ");
  // The other side on the left, as on the stage.
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-6">
      <div className="flex min-w-0 flex-col items-center gap-1.5 text-center">
        {crest(1, true)}
        <span className={cx("line-clamp-2 text-[13px] leading-tight sm:text-[15px]", won ? "text-sub" : "font-semibold text-ink")}>{name(1)}</span>
        {w.sides[1].n ? <span className="line-clamp-2 text-[13px] leading-tight text-sub">{scorers(1)}</span> : null}
      </div>
      <span className="display flex items-center gap-2.5 text-5xl font-bold leading-none tabular-nums sm:gap-4 sm:text-7xl">
        <span className={won ? "text-faint" : "text-ink"}>{w.line.score[1]}</span>
        <span className="h-1 w-3 rounded-full bg-white/20 sm:w-4" aria-hidden />
        <span className={won ? "text-ink" : "text-faint"}>{w.line.score[0]}</span>
      </span>
      <div className="flex min-w-0 flex-col items-center gap-1.5 text-center">
        {crest(0, true)}
        <span className={cx("line-clamp-2 text-[13px] leading-tight sm:text-[15px]", won ? "font-semibold text-ink" : "text-sub")}>{name(0)}</span>
        {w.sides[0].n ? <span className="line-clamp-2 text-[13px] leading-tight text-sub">{scorers(0)}</span> : null}
      </div>
    </div>
  );
}

export function ResultCard({ C, w, no, holdMs, paused, brief, last, crest, onNext, onAgain, onShare }: { C: PlayerCopy; w: Watched; no: number; holdMs: number; paused: boolean; /** A game that goes by: no table, nothing to press. */ brief?: boolean; last: boolean; crest: (side: 0 | 1, big?: boolean) => ReactNode; onNext: () => void; onAgain?: () => void; /** A goal of this game as a video. */ onShare?: () => void }) {
  const L = C.LIVE;
  const { STAGE_UI } = useCopy();
  const [ms, setMs] = useState(0);
  const next = useRef(onNext);
  useEffect(() => {
    next.current = onNext;
  });
  useEffect(() => {
    if (paused) return;
    let at = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const step = now - at;
      at = now;
      setMs((v) => v + step);
    }, 80);
    return () => clearInterval(id);
  }, [paused]);
  const done = ms >= holdMs;
  useEffect(() => {
    if (done) next.current();
  }, [done]);

  const won = w.line.score[0] > w.line.score[1];
  const mine = w.line.box[0][0];
  const best = gameMvp(w.line);
  const mvp = best.side === 0 && best.p === 0;
  const line = (["goals", "assists", "saves", "shots"] as const).filter((k) => mine[BOX[k]] > 0);
  return (
    <div className={cx("absolute inset-0 z-20 overflow-y-auto px-4 sm:px-8 sm:py-5", brief ? "bg-[#070a11]" : "bg-[#070a11]/[0.94]", "py-3")}>
      <div className="mx-auto flex min-h-full w-full max-w-[680px] flex-col items-center justify-center gap-3 sm:gap-5">
        <p className="flex items-center gap-2.5 text-[15px] font-semibold">
          <span className="text-sub">{L.game(no)}</span>
          <span className={won ? "text-good" : "text-bad"}>{won ? L.win : L.loss}</span>
          {w.line.ot ? <Badge>{C.MATCH.ot}</Badge> : null}
          {mvp ? <Badge tone="gold">MVP</Badge> : null}
        </p>
        <Marks w={w} crest={crest} />
        <div className="flex flex-wrap items-baseline justify-center gap-x-6 gap-y-1 text-[15px] text-sub">
          <span>
            {C.MATCH.box.rating} <span className="display text-2xl font-bold tabular-nums text-ink">{num(C, w.line.rating, 1)}</span>
          </span>
          {line.map((k) => (
            <span key={k}>
              {C.MATCH.box[k]} <span className="font-bold tabular-nums text-ink">{mine[BOX[k]]}</span>
            </span>
          ))}
          {w.mmr === undefined ? null : (
            <span className="display text-xl font-bold">
              <Delta v={w.mmr} digits={0} suffix=" MMR" />
            </span>
          )}
        </div>
        {brief ? null : (
          <div className="w-full max-sm:hidden">
            <BoxTable C={C} w={w} dense />
          </div>
        )}
        {brief ? null : (
          <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:gap-3">
            <span className="h-0.5 grow overflow-hidden rounded-[1px] bg-white/15 max-sm:basis-full" aria-hidden>
              <span className="block h-full origin-left bg-ink" style={{ transform: `scaleX(${Math.min(1, ms / holdMs)})` }} />
            </span>
            {onShare ? (
              <Button size="sm" onClick={onShare}>
                {STAGE_UI.shareGoal}
              </Button>
            ) : null}
            {onAgain ? (
              <Button size="sm" onClick={onAgain}>
                {L.again}
              </Button>
            ) : null}
            <Button size="sm" variant="primary" onClick={onNext}>
              {last ? L.finish : L.next}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
