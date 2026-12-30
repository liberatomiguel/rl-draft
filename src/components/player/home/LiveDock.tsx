"use client";

/**
 * Player Career: what his player does by himself while the page is open (PC60, PC69). It never starts unasked with the
 * page: he is left at it from the plan (PC117), or a page nobody touches for a while leaves him, with both things.
 * While it is on it has the whole page (PC116); stopping tells what it gave.
 */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PC_IDLE, PC_SCORE, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { aloneMs, climbOf, growthOf, idleOpen, liveOpen, planOf } from "@/engine/player/idle";
import type { LiveRun, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { RankBadge } from "@/components/ui/RankBadge";
import { Toggle } from "@/components/ui/Toggle";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { gameNow } from "@/lib/gameClock";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions, usePlayerStore } from "@/store/playerStore";
import { InkBar } from "../compete/bits";
import { DrillArt } from "../profile/DrillArt";
import { Field } from "../profile/Field";
import { Fill } from "../report/RunResult";
import { colorOf, Fig, nextStep, num, RankBar, rankFull, rankOf, signed } from "../shared";
import { knownPrograms, PlanModal } from "./AutoPlan";
import { queuesText } from "./queues";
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
const total = (x: LiveRun): number => Object.values(x.mmr).reduce((a, v) => a + (v ?? 0), 0);
/** What he is left at, in a line for each part. */
function planLines(C: PlayerCopy, s: PlayerSave): [string, string][] {
  const x = planOf(s);
  const p = x.p && knownPrograms(s).includes(x.p) ? x.p : null;
  return [
    ...(x.mix === "train" ? [] : ([[C.DAY.ranked, queuesText(C, x.qs)]] as [string, string][])),
    ...(x.mix === "ranked" ? [] : ([[C.DAY.train, p ? C.PROGRAM[p].n : C.DAY.inTurn]] as [string, string][])),
  ];
}

/** One press beside ranked and training: the plan opens with what is picked there, ready to start. */
export function LeaveAt({ C, s, qs, train, onField, className }: { C: PlayerCopy; s: PlayerSave; qs?: readonly QueueId[]; train?: boolean; /** On his colour. */ onField?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  if (!liveOpen(s)) return null;
  const press = () => (sfx.click(), setOpen(true));
  return (
    <>
      {onField ? (
        <button type="button" onClick={press} className={cx("club-button club-button-quiet", className)}>
          {C.DAY.leaveAt}
        </button>
      ) : (
        <Button variant="ghost" onClick={press} className={className}>
          {C.DAY.leaveAt}
        </Button>
      )}
      {open ? <PlanModal C={C} s={s} qs={qs} train={train} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

/** On the home: what he does by himself, the last time he did, and the way to leave him at it. */
export function LiveDock({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const [open, setOpen] = useState(false);
  if (!idleOpen(s)) return null;
  const x = s.idle.live;
  return (
    <section className="panel p-4 sm:p-5" aria-label={D.live}>
      <h2 className="card-title flex min-h-9 items-center gap-1.5">
        {D.live}
        <Hint label={D.live}>{D.liveHint}</Hint>
      </h2>
      <dl className="mt-1 space-y-1.5 text-[15px]">
        {planLines(C, s).map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4">
            <dt className="text-sub">{k}</dt>
            <dd className="min-w-0 truncate font-semibold text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <Button full className="mt-3" disabled={!liveOpen(s)} onClick={() => (sfx.click(), setOpen(true))}>
        {D.leaveAt}
      </Button>
      {x && x.games + x.trains > 0 ? (
        <div className="mt-3 rounded-lg bg-white/[0.04] px-3 py-2.5">
          <p className="mb-2 text-[13px] text-sub">{D.lastTime}</p>
          <Tally C={C} s={s} x={x} />
        </div>
      ) : null}
      <div className="mt-3">
        <Toggle checked={s.idle.on} onChange={(v) => playerActions.setIdle({ on: v })} label={D.goesOn} hint={D.goesOnHint} />
      </div>
      {open ? <PlanModal C={C} s={s} onClose={() => setOpen(false)} /> : null}
    </section>
  );
}

/** He is at it by himself: it takes the whole page and nothing else can be touched until he is told to stop (PC116). */
export function Autopilot({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const alone = useAlone();
  return alone && liveOpen(s) && s.idle.live ? <AloneScreen C={C} s={s} x={s.idle.live} quiet={alone === "quiet"} /> : null;
}

function AloneScreen({ C, s, x, quiet }: { C: PlayerCopy; s: PlayerSave; x: LiveRun; quiet: boolean }) {
  const D = C.DAY;
  const root = useRef<HTMLDivElement>(null);
  const now = useNow(true);
  usePageScrollLock(true);
  useDialogFocus(root, true, {});
  const at = x.now;
  const ms = at ? Math.max(0, now - at.at) : 0;
  const plan = planOf(s);
  // The queue on screen, or the last one he played: its rank is the line that moves.
  const q = at?.a === "ranked" ? at.q : (x.last[0]?.q ?? (plan.mix === "train" && !x.auto ? null : plan.qs[0]));
  const c = colorOf(s);
  return createPortal(
    <div ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-label={D.live} style={{ outline: "none" }} className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-bg">
      <div className="mx-auto flex min-h-full max-w-4xl flex-col justify-center gap-4 px-3 py-4 max-sm:gap-3 sm:px-4 sm:py-8">
        <header>
          <h1 className="page-title flex items-center gap-3">
            <span aria-hidden className="size-3 shrink-0 animate-pulse rounded-full bg-good motion-reduce:animate-none" />
            {D.live}
          </h1>
          <p className="mt-1.5 text-[15px] text-sub">{quiet ? D.quietNote : D.handNote}</p>
        </header>
        <Field c={c} className="p-4 sm:p-6">
          <div className="grid min-h-[13.5rem] content-center sm:min-h-[16rem]">
            {!at ? null : at.a === "ranked" ? (
              <>
                <h2 className="display mb-4 text-[1.75rem] font-bold uppercase leading-none sm:text-[2.25rem]">{C.DESK.ranked(C.QUEUE[at.q])}</h2>
                <Board
                  key={x.n}
                  C={C}
                  at={ms >= aloneMs(at.ot) ? Infinity : gameTime(ms / PC_IDLE.live.pace, at.ot, at.goals.at(-1)?.t ?? 300)}
                  over={ms >= at.ms - PC_SCORE.restMs}
                  ot={at.ot}
                  goals={at.goals}
                  names={at.q === "1v1" ? [s.me.name, at.foe ?? D.opponents] : [D.yourTeam, D.opponents]}
                />
              </>
            ) : (
              <div className="flex items-center gap-5 max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
                <DrillArt p={at.p} tone={c.accent} className="aspect-[16/9] rounded-lg sm:w-72 sm:shrink-0" />
                <div className="min-w-0 flex-1">
                  <h2 className="display text-[1.75rem] font-bold uppercase leading-none sm:text-[2.25rem]">{C.PROGRAM[at.p].n}</h2>
                  <InkBar value={Math.min(1, ms / at.ms)} label={C.PROGRAM[at.p].n} className="mt-4" />
                </div>
              </div>
            )}
          </div>
          <button type="button" className="club-button mt-4 !min-h-14 w-full !text-xl" onClick={() => (sfx.click(), playerActions.stopAlone())}>
            {D.stopAlone}
          </button>
        </Field>
        <div className="grid gap-4 max-sm:gap-3 md:grid-cols-2">
          <section className="panel p-4 sm:p-5">
            <Climbs C={C} s={s} q={q} />
          </section>
          <section className="panel p-4 sm:p-5">
            <SoFar C={C} x={x} />
          </section>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** The two things a run moves: the rank of the queue, and his overall. */
function Climbs({ C, s, q }: { C: PlayerCopy; s: PlayerSave; q: QueueId | null }) {
  const D = C.DAY;
  const x = s.idle.live;
  const up = growthOf(s);
  const ovr = Math.floor(up.ovr);
  const r = q ? rankOf(q, s.me.q[q].mmr) : null;
  const climb = q ? climbOf(s, q) : null;
  const mmr = q ? (x?.mmr[q] ?? 0) : 0;
  const step = q && r ? nextStep(C, r, s.me.q[q].mmr) : null;
  const mark = "display shrink-0 text-xl font-bold tabular-nums leading-none";
  return (
    <div className="space-y-4">
      {q && r && climb ? (
        <div className="flex items-center gap-3">
          <RankBadge key={r.index} rank={r.badge} variant="menu" size="sm" className={cx("!size-12 shrink-0", climb.ups > 0 && "pop-in")} />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 truncate text-[15px] font-semibold text-ink">{rankFull(C, r)}</span>
              <span key={mmr} className={cx(mark, "pop-in", mmr > 0 ? "text-good" : mmr < 0 ? "text-bad" : "text-ink")}>{signed(C, mmr)}</span>
            </div>
            <RankBar C={C} r={r} from={climb.from} className="mt-1.5 !h-2.5" />
            <p className="mt-1 text-[13px] tabular-nums text-sub">
              {climb.divs > 0 ? <span className="mr-3 font-semibold text-good">{climb.ups > 0 ? D.rankUp : D.divUp}</span> : null}
              {step ? D.toRank(num(C, step.v), step.to) : `${num(C, s.me.q[q].mmr)} MMR`}
            </p>
          </div>
        </div>
      ) : null}
      <div className="flex items-center gap-3">
        <span key={ovr} className={cx("display grid size-12 shrink-0 place-items-center rounded-lg bg-[var(--club)] text-2xl font-bold tabular-nums text-[var(--club-ink)]", up.ups > 0 && "pop-in")}>{ovr}</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[15px] font-semibold text-ink">{C.UI.overall}</span>
            <span key={up.gained.toFixed(3)} className={cx(mark, "pop-in", up.gained >= 0.0005 ? "text-good" : "text-ink")}>{signed(C, up.gained, up.gained < 0.1 ? 3 : 2)}</span>
          </div>
          <div className="mt-1.5">
            <Fill from={up.from} to={up.to} label={C.UI.overall} />
          </div>
          <p className="mt-1 text-[13px] tabular-nums text-sub">{up.ups > 0 ? <span className="font-semibold text-good">{D.ovrUp(ovr)}</span> : D.toOvr(Math.round(up.to * 100), ovr + 1)}</p>
        </div>
      </div>
    </div>
  );
}

/** The run so far: what he did, and the games of it, newest first. The places wait for them. */
function SoFar({ C, x }: { C: PlayerCopy; x: LiveRun }) {
  const D = C.DAY;
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="grid grid-cols-3 gap-3">
        <Fig label={D.liveGames} value={num(C, x.games)} size="lg" />
        <Fig label={D.liveWins} value={num(C, x.won)} size="lg" />
        <Fig label={D.liveTrains} value={num(C, x.trains)} size="lg" />
      </div>
      <ul className="grid grid-cols-8 gap-1.5">
        {Array.from({ length: PC_IDLE.live.keep }, (_, i) => {
          const g = x.last[i];
          if (!g) return <li key={`-${i}`} aria-hidden className="h-9 rounded-md bg-white/[0.04]" />;
          const won = g.score[0] > g.score[1];
          return (
            <li key={x.games - i} title={`${C.QUEUE[g.q]}, ${signed(C, g.mmr)} MMR`} className={cx("display grid h-9 place-items-center rounded-md text-base font-bold tabular-nums", i === 0 && "pop-in", won ? "bg-good/20 text-good" : "bg-white/[0.1] text-ink")}>
              {g.score[0]}:{g.score[1]}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** What a run gave, once it is over. */
function Tally({ C, s, x, className }: { C: PlayerCopy; s: PlayerSave; x: LiveRun; className?: string }) {
  const D = C.DAY;
  const { gained } = growthOf({ ...s, idle: { ...s.idle, live: x } });
  const list: [string, string, boolean][] = [
    ...(x.games
      ? ([
          ["MMR", signed(C, total(x)), total(x) > 0],
          [D.liveWins, `${num(C, x.won)}/${num(C, x.games)}`, false],
        ] as [string, string, boolean][])
      : []),
    ...(x.trains ? ([[D.liveTrains, num(C, x.trains), false]] as [string, string, boolean][]) : []),
    [C.UI.overall, signed(C, gained, gained < 0.1 ? 3 : 2), gained >= 0.0005],
  ];
  return (
    <dl className={cx("flex items-end justify-between gap-3", className)}>
      {list.map(([k, v, good]) => (
        <div key={k} className="min-w-0">
          <dt className="truncate text-[13px] text-sub">{k}</dt>
          <dd className={cx("display text-2xl font-bold tabular-nums leading-none", good ? "text-good" : "text-ink")}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
