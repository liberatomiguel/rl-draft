"use client";

/** Player Career: what his player does by himself while the page is open (PC60). The game or the training on, what it has given so far, and the last results. */

import { useEffect, useState } from "react";
import { PC_SCORE, STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { idleOpen, liveOpen, scoreMs } from "@/engine/player/idle";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { gameNow } from "@/lib/gameClock";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { IdleModal } from "../Routine";
import { num, signed } from "../shared";
import { Board, gameTime } from "./Score";

/** The time on the career's clock, a few times a second. */
function useNow(on: boolean): number {
  const [now, setNow] = useState(() => gameNow().getTime());
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setNow(gameNow().getTime()), 150);
    return () => clearInterval(id);
  }, [on]);
  return now;
}

const sum = (g: Partial<Record<(typeof STATS)[number], number>>) => STATS.reduce((a, k) => a + (g[k] ?? 0), 0);

export function LiveDock({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const [open, setOpen] = useState(false);
  const x = s.idle.live;
  const on = liveOpen(s) && Boolean(x?.now);
  const now = useNow(on);
  if (!idleOpen(s)) return null;
  const at = x?.now ?? null;
  const ms = at ? Math.max(0, now - at.at) : 0;
  const mmr = x ? Object.values(x.mmr).reduce((a, v) => a + (v ?? 0), 0) : 0;
  const skill = x ? sum(x.g) : 0;
  return (
    <section className="panel p-4 sm:p-5" aria-label={D.live}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="card-title flex min-w-0 items-center gap-1.5">
          <span className="min-w-0">{D.live}</span>
          <Hint label={D.live}>{D.liveHint}</Hint>
        </h2>
        <Button size="sm" variant="ghost" className="-mr-2 shrink-0" onClick={() => playerActions.setIdle({ on: !s.idle.on })}>
          {s.idle.on ? D.turnOff : D.turnOn}
        </Button>
      </div>
      <div className="mt-3 grid min-h-[6.75rem] content-center rounded-lg bg-[#0b1020] px-3 py-2.5 text-ink">
        {!s.idle.on || !at ? (
          <p className="text-center text-[15px] text-sub">{D.liveOff}</p>
        ) : at.a === "ranked" ? (
          <Board key={x!.n} C={C} small at={ms >= scoreMs(at.ot) ? Infinity : gameTime(ms, at.ot, at.goals.at(-1)?.t ?? 300)} over={ms >= at.ms - PC_SCORE.restMs} ot={at.ot} goals={at.goals} names={[s.me.name, C.QUEUE[at.q]]} />
        ) : (
          <div>
            <p className="text-[13px] text-sub">{D.liveTrain}</p>
            <p className="display text-xl font-bold leading-tight">{C.PROGRAM[at.p].n}</p>
            <ProgressBar value={Math.min(1, ms / at.ms)} tone="blue" className="mt-2.5" label={C.PROGRAM[at.p].n} />
          </div>
        )}
      </div>
      {x && x.games + x.trains > 0 ? (
        <>
          <dl className="mt-3 flex items-end justify-between gap-3">
            {(
              [
                ["MMR", signed(C, mmr), mmr > 0],
                [D.liveGames, `${x.won}/${x.games}`, false],
                [D.liveOvr, signed(C, skill, 2), skill > 0],
              ] as const
            ).map(([k, v, good]) => (
              <div key={k} className="min-w-0">
                <dt className="truncate text-[13px] text-sub">{k}</dt>
                <dd key={v} className={cx("display pop-in text-2xl font-bold tabular-nums leading-none", good ? "text-good" : "text-ink")}>
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          {x.last.length ? (
            <ol aria-label={D.last} className="mt-3 grid grid-cols-6 gap-1">
              {x.last.slice(0, 6).map((g, i) => (
                <li key={x.games - i} className={cx("rounded-md bg-white/[0.04] py-1 text-center text-[13px] font-semibold tabular-nums", i === 0 && "rise-in", g.score[0] > g.score[1] ? "text-good" : "text-bad")}>
                  {num(C, g.score[0])}:{num(C, g.score[1])}
                </li>
              ))}
            </ol>
          ) : null}
        </>
      ) : null}
      <button type="button" onClick={() => setOpen(true)} className="mt-2 min-h-11 text-[15px] font-semibold text-blue-bright hover:underline sm:min-h-9">
        {D.settings}
      </button>
      <IdleModal C={C} s={s} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

/** One line of it, for the rail of the other pages. */
export function LiveLine({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const x = s.idle.live;
  if (!x || !liveOpen(s) || !x.now) return null;
  const mmr = Object.values(x.mmr).reduce((a, v) => a + (v ?? 0), 0);
  const last = x.last[0];
  return (
    <div title={C.DAY.live} className={cx("flex items-center justify-between gap-2 text-[13px] text-sub", className)}>
      <span className="flex min-w-0 items-center gap-2">
        <span aria-hidden className="size-2 shrink-0 animate-pulse rounded-full bg-good motion-reduce:animate-none" />
        <span className="truncate">{x.now.a === "train" ? C.PROGRAM[x.now.p].n : `${C.DAY.ranked} ${C.QUEUE[x.now.q]}`}</span>
      </span>
      <span className="shrink-0 font-semibold tabular-nums text-ink">
        {last ? `${last.score[0]}:${last.score[1]}` : ""} {x.games ? <span className={mmr >= 0 ? "text-good" : "text-bad"}>{signed(C, mmr)}</span> : null}
      </span>
    </div>
  );
}
