"use client";

/**
 * Player Career: what his player does by himself while the page is open (PC60, PC69). It never starts unasked with the
 * page: he is left at it from here, from ranked or from free play, or a page nobody touches for a while leaves him.
 * What he is at can be changed on the way, and stopping tells what it gave.
 */

import { useEffect, useState } from "react";
import { PC_SCORE, QUEUES, STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { idleOpen, idleWhat, liveOpen, scoreMs, type IdleWhat } from "@/engine/player/idle";
import type { LiveRun, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { Toggle } from "@/components/ui/Toggle";
import { gameNow } from "@/lib/gameClock";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions, usePlayerStore } from "@/store/playerStore";
import { Gains, go, num, rankOf, rankText, signed } from "../shared";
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

const useAlone = () => usePlayerStore((x) => x.alone);
const whatText = (C: PlayerCopy, x: IdleWhat): string => (x === "free" ? C.PROGRAM.freeplay.n : x === "all" ? C.DAY.allQueues : C.QUEUE[x]);
const WHAT: readonly IdleWhat[] = [...QUEUES, "all", "free"];
const total = (x: LiveRun): number => Object.values(x.mmr).reduce((a, v) => a + (v ?? 0), 0);

/** One press beside ranked and free play: he stays at it by himself. */
export function LeaveAt({ C, s, what, onField, className }: { C: PlayerCopy; s: PlayerSave; what: IdleWhat; /** On his colour. */ onField?: boolean; className?: string }) {
  const alone = useAlone();
  if (!liveOpen(s)) return null;
  const on = alone !== null && idleWhat(s) === what;
  const press = () => {
    sfx.click();
    if (on) playerActions.stopAlone();
    else if (alone) playerActions.aloneAt(what);
    else playerActions.leaveAlone("hand", what);
  };
  const text = on ? C.DAY.stopAlone : C.DAY.leaveAt;
  return onField ? (
    <button type="button" onClick={press} className={cx("club-button club-button-quiet", className)}>
      {text}
    </button>
  ) : (
    <Button variant="ghost" onClick={press} className={className}>
      {text}
    </Button>
  );
}

export function LiveDock({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const alone = useAlone();
  const x = s.idle.live;
  const on = alone !== null && liveOpen(s) && Boolean(x?.now);
  const now = useNow(on);
  if (!idleOpen(s)) return null;
  const at = on ? (x?.now ?? null) : null;
  const ms = at ? Math.max(0, now - at.at) : 0;
  const what = idleWhat(s);
  const pick = (v: IdleWhat) => {
    sfx.click();
    if (alone) playerActions.aloneAt(v);
    else playerActions.leaveAlone("hand", v);
  };
  return (
    <section className="panel p-4 sm:p-5" aria-label={D.live}>
      <h2 className="card-title flex min-w-0 items-center gap-1.5">
        {D.live}
        <Hint label={D.live}>{D.liveHint}</Hint>
      </h2>
      {at ? (
        <div className="mt-3 grid min-h-[6.75rem] content-center rounded-lg bg-[#0b1020] px-3 py-2.5 text-ink">
          {at.a === "ranked" ? (
            <>
              <p className="text-center text-[13px] text-sub">{C.DESK.ranked(C.QUEUE[at.q])}</p>
              <Board key={x!.n} C={C} small at={ms >= scoreMs(at.ot) ? Infinity : gameTime(ms, at.ot, at.goals.at(-1)?.t ?? 300)} over={ms >= at.ms - PC_SCORE.restMs} ot={at.ot} goals={at.goals} names={at.q === "1v1" ? [s.me.name, at.foe ?? D.opponents] : [D.yourTeam, D.opponents]} />
            </>
          ) : (
            <div>
              <p className="text-[13px] text-sub">{D.liveTrain}</p>
              <p className="display text-xl font-bold leading-tight">{C.PROGRAM[at.p].n}</p>
              <ProgressBar value={Math.min(1, ms / at.ms)} tone="blue" className="mt-2.5" label={C.PROGRAM[at.p].n} />
            </div>
          )}
        </div>
      ) : null}
      {on && x ? <Tally C={C} x={x} className="mt-3" /> : null}
      <div role="group" aria-label={D.leaveAt} className="mt-3 grid grid-cols-6 gap-1.5">
        {WHAT.map((v) => (
          <button key={v} type="button" aria-pressed={on && what === v} disabled={!liveOpen(s)} onClick={() => pick(v)} className={cx("min-h-11 min-w-0 truncate rounded-lg px-2 text-[15px] font-semibold transition-colors disabled:opacity-45", v === "all" || v === "free" ? "col-span-3" : "col-span-2", on && what === v ? "picked text-ink" : "bg-white/[0.05] text-sub hover:bg-white/[0.09] hover:text-ink")}>
            {whatText(C, v)}
          </button>
        ))}
      </div>
      {on ? (
        <Button variant="ghost" className="mt-2 w-full" onClick={() => playerActions.stopAlone()}>
          {D.stopAlone}
        </Button>
      ) : (
        <div className="mt-3">
          <Toggle checked={s.idle.on} onChange={(v) => playerActions.setIdle({ on: v })} label={D.goesOn} />
        </div>
      )}
    </section>
  );
}

function Tally({ C, x, className }: { C: PlayerCopy; x: LiveRun; className?: string }) {
  const D = C.DAY;
  if (!x.games && !x.trains) return <p className={cx("text-center text-[13px] text-sub", className)}>{D.nothing}</p>;
  const skill = STATS.reduce((a, k) => a + (x.g[k] ?? 0), 0);
  const list: [string, string, boolean][] = [
    ...(x.games
      ? ([
          ["MMR", signed(C, total(x)), total(x) > 0],
          [D.liveWins, `${num(C, x.won)}/${num(C, x.games)}`, false],
        ] as [string, string, boolean][])
      : []),
    ...(x.trains ? ([[D.liveTrains, num(C, x.trains), false]] as [string, string, boolean][]) : []),
    [D.liveOvr, signed(C, skill, 2), skill > 0],
  ];
  return (
    <dl className={cx("flex items-end justify-between gap-3", className)}>
      {list.map(([k, v, good]) => (
        <div key={k} className="min-w-0">
          <dt className="truncate text-[13px] text-sub">{k}</dt>
          <dd key={v} className={cx("display pop-in text-2xl font-bold tabular-nums leading-none", good ? "text-good" : "text-ink")}>
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** What he is at, on one line. */
function Now({ C, x }: { C: PlayerCopy; x: LiveRun }) {
  const last = x.last[0];
  const mmr = total(x);
  return (
    <>
      <span className="flex min-w-0 items-center gap-2">
        <span aria-hidden className="size-2 shrink-0 animate-pulse rounded-full bg-good motion-reduce:animate-none" />
        <span className="truncate">{x.now?.a === "train" ? C.PROGRAM[x.now.p].n : x.now ? `${C.DAY.ranked} ${C.QUEUE[x.now.q]}` : ""}</span>
      </span>
      <span className="shrink-0 font-semibold tabular-nums text-ink">
        {last ? `${last.score[0]}:${last.score[1]}` : ""} {x.games ? <span className={mmr >= 0 ? "text-good" : "text-bad"}>{signed(C, mmr)}</span> : null}
      </span>
    </>
  );
}

/** One line of it, for the rail of the other pages: a press goes back to it. */
export function LiveLine({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const alone = useAlone();
  const x = s.idle.live;
  if (!alone || !x || !liveOpen(s) || !x.now) return null;
  return (
    <button type="button" title={C.DAY.live} onClick={() => go("home")} className={cx("flex w-full items-center justify-between gap-2 text-left text-[13px] text-sub hover:bg-white/[0.04]", className)}>
      <Now C={C} x={x} />
    </button>
  );
}

/** The same on a phone, over its bar, with the way to stop it. */
export function AloneBar({ C, s, home }: { C: PlayerCopy; s: PlayerSave; /** The dock is on the page from a tablet up. */ home?: boolean }) {
  const alone = useAlone();
  const x = s.idle.live;
  if (!alone || !x || !liveOpen(s) || !x.now) return null;
  return (
    <div className={cx("fixed inset-x-0 bottom-[calc(44px+env(safe-area-inset-bottom))] z-30 flex min-h-12 items-center gap-3 border-t border-line bg-raised pl-4 pr-2 text-[15px] text-sub sm:bottom-0", home ? "sm:hidden" : "lg:hidden")}>
      <button type="button" onClick={() => go("home")} className="flex min-h-12 min-w-0 flex-1 items-center justify-between gap-3 text-left">
        <Now C={C} x={x} />
      </button>
      <Button size="sm" variant="ghost" onClick={() => playerActions.stopAlone()}>
        {C.DAY.stopAlone}
      </Button>
    </div>
  );
}

/** When he is told to stop: what those games and trainings left. */
export function AloneReport({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const x = usePlayerStore((st) => st.aloneTold);
  if (!x) return null;
  const close = () => playerActions.closeAlone();
  const queues = QUEUES.filter((q) => x.mmr[q] !== undefined);
  return (
    <Modal
      open
      title={D.live}
      onClose={close}
      actions={
        <Button variant="primary" onClick={close}>
          {C.AWAY.go}
        </Button>
      }
    >
      <Tally C={C} x={x} />
      {queues.length ? (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {queues.map((q) => {
            const r = rankOf(q, s.me.q[q].mmr);
            const v = x.mmr[q] ?? 0;
            return (
              <li key={q} className="flex items-center gap-3 py-2.5">
                <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-11 shrink-0" />
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block text-[15px] font-semibold text-ink">{C.QUEUE[q]}</span>
                  <span className="block truncate text-[13px] text-sub">
                    {rankText(C, r.index)}, {num(C, s.me.q[q].mmr)} MMR
                  </span>
                </span>
                <span className={cx("display text-2xl font-bold tabular-nums leading-none", v > 0 ? "text-good" : v < 0 ? "text-bad" : "text-ink")}>{signed(C, v)}</span>
              </li>
            );
          })}
        </ul>
      ) : null}
      <Gains C={C} g={x.g} className="mt-4 !text-[15px]" />
    </Modal>
  );
}
