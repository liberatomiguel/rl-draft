"use client";

/** Player Career: what the time by himself gave (PC120), the same board for the autopilot he was left at and for the time away. */

import { useEffect, useState, type ReactNode } from "react";
import { STATS, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { growthOf, ovrClimb, rankClimb } from "@/engine/player/idle";
import type { Attrs, LiveRun, PlayerSave } from "@/engine/player/types";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { RankBadge } from "@/components/ui/RankBadge";
import { ChevronRightIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions, usePlayerStore } from "@/store/playerStore";
import { Field } from "../profile/Field";
import { colorOf, nextStep, num, RankBar, rankBadge, rankFull, rankOf, signed } from "../shared";

const COUNT_MS = 900;

/** 0 to 1 once, when it opens. */
export function useCount(): number {
  const still = useMatchReducedMotion();
  const [k, setK] = useState(still ? 1 : 0);
  useEffect(() => {
    if (still) return;
    const from = performance.now();
    let id = 0;
    const step = (t: number) => {
      const x = Math.min(1, Math.max(0, (t - from) / COUNT_MS));
      setK(1 - (1 - x) ** 3);
      if (x < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [still]);
  return still ? 1 : k;
}

export interface QueueMove {
  q: QueueId;
  from: number;
  to: number;
}

/** A line that fills towards the next step: what he had, and what this put on it. */
export function Fill({ from, to, label }: { from: number; to: number; label: string }) {
  const pct = Math.round(to * 100);
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className="relative h-2.5 overflow-hidden rounded-full bg-white/[0.08]">
      <span className="absolute inset-0 origin-left bg-good transition-transform duration-700 motion-reduce:transition-none" style={{ transform: `scaleX(${to})` }} />
      <span className="absolute inset-0 origin-left bg-blue-bright transition-transform duration-700 motion-reduce:transition-none" style={{ transform: `scaleX(${Math.min(from, to)})` }} />
    </div>
  );
}

const toneOf = (v: number) => (v > 0 ? "text-good" : v < 0 ? "text-bad" : "text-ink");

/** A queue: its badge (the old one first when it changed), what it moved and what is left to the next step. */
function QueueTile({ C, x, k, wide }: { C: PlayerCopy; x: QueueMove; k: number; wide: boolean }) {
  const D = C.DAY;
  const was = rankOf(x.q, x.from);
  const r = rankOf(x.q, x.to);
  const c = rankClimb(x.q, x.from, x.to);
  const step = nextStep(C, r, x.to);
  const v = x.to - x.from;
  const moved = was.index !== r.index;
  return (
    <li className={cx("flex min-w-0 items-center gap-4 rounded-xl bg-white/[0.04] p-4", !wide && "sm:flex-col sm:items-stretch sm:gap-3")}>
      <span className={cx("flex shrink-0 items-center gap-1", !wide && "sm:h-20 sm:justify-center")}>
        {moved ? (
          <>
            <RankBadge rank={rankBadge(was.index)} variant="menu" size="sm" className="!size-9 opacity-60 sm:!size-11" />
            <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-faint" />
          </>
        ) : null}
        <RankBadge rank={r.badge} variant="menu" size="md" className={cx("!size-14 sm:!size-20", c.ups > 0 && "pop-in")} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="display text-2xl font-bold leading-none text-ink">{C.QUEUE[x.q]}</span>
          <span className={cx("display text-2xl font-bold tabular-nums leading-none", toneOf(v))}>{signed(C, Math.round(v * k))}</span>
        </div>
        <p className="mt-1.5 truncate text-[15px] font-semibold text-ink">{rankFull(C, r)}</p>
        <RankBar C={C} r={{ ...r, progress: c.from + (c.to - c.from) * k }} from={c.from} className="mt-2 !h-2.5" />
        <p className="mt-1.5 text-[13px] tabular-nums leading-tight text-sub">
          {c.divs > 0 ? <span className="font-semibold text-good">{c.ups > 0 ? D.rankUp : D.divUp}</span> : step ? D.toRank(num(C, step.v), step.to) : `${num(C, x.to)} MMR`}
        </p>
      </div>
    </li>
  );
}

export function RunResult({
  C,
  s,
  k,
  queues,
  figures,
  ovr,
  gained,
  children,
}: {
  C: PlayerCopy;
  s: PlayerSave;
  k: number;
  queues: QueueMove[];
  figures: [string, string][];
  ovr: [number, number];
  gained: Partial<Attrs>;
  children?: ReactNode;
}) {
  const mmr = queues.reduce((a, x) => a + x.to - x.from, 0);
  const up = ovrClimb(ovr[0], ovr[1]);
  const digits = up.gained < 0.1 ? 3 : 2;
  const best = Math.max(0, ...STATS.map((a) => gained[a] ?? 0));
  const attrs = STATS.filter((a) => (gained[a] ?? 0) >= Math.max(0.005, best * 0.1)).sort((a, b) => (gained[b] ?? 0) - (gained[a] ?? 0));
  const lead = queues.length ? { v: signed(C, Math.round(mmr * k)), t: "MMR" } : { v: signed(C, up.gained * k, digits), t: C.UI.overall };
  return (
    <div className="space-y-3 text-[15px]">
      <Field c={colorOf(s)} as="div" className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 p-4 sm:p-5">
        <p className="flex items-baseline gap-2.5">
          <span className="display text-[3.75rem] font-bold tabular-nums leading-[0.8] sm:text-[5rem]">{lead.v}</span>
          <span className="display text-2xl font-bold leading-none">{lead.t}</span>
        </p>
        {figures.length ? (
          <dl className="flex gap-x-7">
            {figures.map(([t, v]) => (
              <div key={t}>
                <dt className="text-[13px] font-semibold leading-tight">{t}</dt>
                <dd className="display mt-1 text-[1.75rem] font-bold tabular-nums leading-none">{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Field>
      {queues.length ? (
        <ul className={cx("grid gap-3", queues.length === 2 && "sm:grid-cols-2", queues.length === 3 && "sm:grid-cols-3")}>
          {queues.map((x) => (
            <QueueTile key={x.q} C={C} x={x} k={k} wide={queues.length === 1} />
          ))}
        </ul>
      ) : null}
      {children}
      <section aria-label={C.UI.overall} className="rounded-xl bg-white/[0.04] p-4">
        <div className="flex items-center gap-4">
          <span className="display grid size-14 shrink-0 place-items-center rounded-lg text-[1.75rem] font-bold tabular-nums" style={{ background: colorOf(s).field, color: colorOf(s).ink }}>
            {Math.floor(up.ovr)}
          </span>
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <span className="font-semibold text-ink">{C.UI.overall}</span>
              <span className={cx("display text-2xl font-bold tabular-nums leading-none", up.gained >= 0.0005 ? "text-good" : "text-ink")}>{signed(C, up.gained * k, digits)}</span>
            </div>
            <Fill from={up.from} to={up.from + (up.to - up.from) * k} label={C.UI.overall} />
            <p className="mt-1.5 text-[13px] tabular-nums leading-tight text-sub">
              {up.ups > 0 ? <span className="font-semibold text-good">{C.DAY.ovrUp(Math.floor(up.ovr))}</span> : C.DAY.toOvr(Math.round(up.to * 100), Math.floor(up.ovr) + 1)}
            </p>
          </div>
        </div>
        {attrs.length ? (
          <dl className="mt-4 grid grid-cols-3 gap-x-4 gap-y-3 border-t border-line pt-4 sm:grid-cols-6">
            {attrs.map((a) => (
              <div key={a} className="min-w-0">
                <dt className="truncate text-[13px] text-sub">{C.ATTR[a]}</dt>
                <dd className="display mt-0.5 text-xl font-bold tabular-nums leading-none text-good">{signed(C, (gained[a] ?? 0) * k, 2)}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </section>
    </div>
  );
}

/** The last games, newest first. */
function Games({ C, x }: { C: PlayerCopy; x: LiveRun }) {
  return (
    <ul className="grid grid-cols-4 gap-2 sm:grid-cols-8">
      {x.last.map((g, i) => {
        const won = g.score[0] > g.score[1];
        return (
          <li key={i} className={cx("rounded-lg py-2 text-center", won ? "bg-good/20" : "bg-white/[0.04]")}>
            <span className="block text-[13px] leading-none text-sub">{C.QUEUE[g.q]}</span>
            <span className={cx("display mt-1 block text-lg font-bold tabular-nums leading-none", won ? "text-good" : "text-ink")}>
              {g.score[0]}:{g.score[1]}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function Told({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: LiveRun }) {
  const D = C.DAY;
  const k = useCount();
  const close = () => playerActions.closeAlone();
  const { ovr, gained } = growthOf({ ...s, idle: { ...s.idle, live: x } });
  const queues = (Object.keys(x.mmr) as QueueId[]).sort().map((q): QueueMove => ({ q, from: s.me.q[q].mmr - (x.mmr[q] ?? 0), to: s.me.q[q].mmr }));
  const figures: [string, string][] = [
    ...(x.games ? ([[D.liveGames, num(C, x.games)], [D.liveWins, num(C, x.won)]] as [string, string][]) : []),
    ...(x.trains ? ([[D.liveTrains, num(C, x.trains)]] as [string, string][]) : []),
  ];
  return (
    <Modal
      open
      wide
      className="!max-w-3xl"
      title={D.liveTitle}
      onClose={close}
      actions={
        <Button variant="primary" size="lg" className="sm:min-w-48" onClick={close}>
          {C.AWAY.go}
        </Button>
      }
    >
      <RunResult C={C} s={s} k={k} queues={queues} figures={figures} ovr={[ovr - gained, ovr]} gained={x.g}>
        {x.last.length > 1 ? <Games C={C} x={x} /> : null}
      </RunResult>
    </Modal>
  );
}

/** When he is told to stop: what those games and trainings left. */
export function AloneReport({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const x = usePlayerStore((st) => st.aloneTold);
  useEffect(() => {
    if (x) sfx.unlock();
  }, [x]);
  return x ? <Told C={C} s={s} x={x} /> : null;
}
