"use client";

/** Player Career: what he comes back to (PC60): a pop-up over the home that says it was his player on his own, how the night went, and what stayed with him. */

import { useEffect, useState } from "react";
import { QUEUES, STATS, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { nightOf } from "@/engine/player/idle";
import type { IdleReport } from "@/engine/player/types";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { RankBadge } from "@/components/ui/RankBadge";
import { ChevronRightIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Nights } from "../compete/Nights";
import { Gains, compact, num, rankOf, rankText, signed } from "../shared";

const COUNT_MS = 900;

/** 0 to 1 once, when it opens. */
function useCount(still: boolean): number {
  const [k, setK] = useState(still ? 1 : 0);
  useEffect(() => {
    if (still) return;
    const from = performance.now();
    let id = 0;
    const step = (t: number) => {
      const x = Math.min(1, (t - from) / COUNT_MS);
      setK(1 - (1 - x) ** 3);
      if (x < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [still]);
  return still ? 1 : k;
}

function Rank({ C, q, mmr }: { C: PlayerCopy; q: QueueId; mmr: number }) {
  const r = rankOf(q, mmr);
  return (
    <span className="flex min-w-0 flex-col items-center gap-1 text-center text-[13px] leading-tight text-sub">
      <RankBadge rank={r.badge} variant="menu" size="md" className="!size-14" />
      {rankText(C, r.index)}
    </span>
  );
}

export function AwayModal({ C, r }: { C: PlayerCopy; r: IdleReport }) {
  const D = C.DAY;
  const I = C.AWAY;
  const k = useCount(useMatchReducedMotion());
  useEffect(() => {
    sfx.unlock();
  }, []);
  const close = () => playerActions.closeIdle();
  const minutes = Math.round(r.ms / 60_000);
  const night = r.ranked ? nightOf(r.ranked.q, r.ranked.line) : null;
  const q = r.ranked?.q ?? null;
  const [from, to] = q ? [r.before.q[q], r.after.q[q]] : [0, 0];
  const up = q ? rankOf(q, from).index !== rankOf(q, to).index : false;
  const gained = Object.fromEntries(STATS.map((x) => [x, r.after.attrs[x] - r.before.attrs[x]]));
  const ovr = r.after.ovr - r.before.ovr;
  const trains = r.train.reduce((a, t) => a + t.min, 0);
  const others = QUEUES.filter((x) => x !== q && r.after.q[x] !== r.before.q[x]);
  const fans = r.after.fans - r.before.fans;
  const lines = [
    ...r.mechs.filter((m) => m.level).map((m) => C.DONE.mech(C.MECH[m.id].n, C.MECH_LEVEL[m.level!])),
    ...r.goals.map((g) => C.GOAL[g as keyof PlayerCopy["GOAL"]]),
    ...(r.met ? [I.met(r.met)] : []),
    ...others.map((x) => `${C.QUEUE[x]}: ${signed(C, r.after.q[x] - r.before.q[x])} MMR`),
    ...(fans > 0 ? [`+${compact(C, fans)} ${C.UI.fans.toLowerCase()}`] : []),
  ].filter(Boolean);
  const figures: [string, string, boolean][] = [
    ...(night ? ([[D.liveGames, num(C, Math.round(night.games * k)), false], [D.liveWins, num(C, Math.round(night.won * k)), false]] as [string, string, boolean][]) : []),
    ...(trains ? ([[I.train, I.minutes(Math.round(trains * k)), false]] as [string, string, boolean][]) : []),
    [C.UI.overall, signed(C, ovr * k, 2), ovr > 0],
  ];
  return (
    <Modal
      open
      wide
      title={D.awayTitle}
      onClose={close}
      actions={
        <Button variant="primary" onClick={close}>
          {I.go}
        </Button>
      }
    >
      <p className="text-[17px] leading-snug text-ink">{D.awayFor(I.minutes(minutes))}</p>
      <p className="mt-1 text-[15px] text-sub">{D.awayNote}</p>
      {q ? (
        <div className="mt-5 rounded-xl bg-[#0b1020] p-4">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div>
              <p className={cx("display text-[4rem] font-bold tabular-nums leading-[0.8]", to > from ? "text-good" : to < from ? "text-bad" : "text-ink")}>{signed(C, Math.round((to - from) * k))}</p>
              <p className="mt-2.5 text-[15px] font-semibold text-ink">
                {C.QUEUE[q]}, {num(C, Math.round(from + (to - from) * k))} MMR
              </p>
            </div>
            <div className="flex items-center gap-3">
              {up ? (
                <>
                  <Rank C={C} q={q} mmr={from} />
                  <ChevronRightIcon aria-hidden className="size-5 shrink-0 text-faint" />
                </>
              ) : null}
              <Rank C={C} q={q} mmr={to} />
            </div>
          </div>
          {r.ranked!.line.length >= 3 ? <Nights C={C} q={q} line={r.ranked!.line} label={I.line} height={96} className="mt-4 text-blue-bright" /> : null}
        </div>
      ) : null}
      <dl className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-3">
        {figures.map(([t, v, good]) => (
          <div key={t}>
            <dt className="text-[13px] text-sub">{t}</dt>
            <dd className={cx("display mt-0.5 text-2xl font-bold tabular-nums leading-none", good ? "text-good" : "text-ink")}>{v}</dd>
          </div>
        ))}
      </dl>
      <Gains C={C} g={gained} className="mt-4 !text-[15px]" />
      {lines.length ? (
        <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-[15px] leading-snug text-ink">
          {lines.slice(0, 5).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      ) : null}
    </Modal>
  );
}
