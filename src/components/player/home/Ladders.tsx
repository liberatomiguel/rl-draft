"use client";

/** Player Career: his three queues on the home. The emblem, the way to the next rank and where the last nights took him. */

import { PC_RANKS, QUEUES } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave } from "@/engine/player/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { Line } from "../Line";
import { Head, num, rankOf, rankText } from "../shared";

export function Ladders({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const D = C.DESK;
  return (
    <section className={`panel p-4 sm:p-5 ${className ?? ""}`}>
      <Head title={D.ladder} to="compete" view="ranked" />
      <ul className="divide-y divide-line">
        {QUEUES.map((q) => {
          const m = s.me.q[q];
          const r = rankOf(m.mmr);
          const next = PC_RANKS[r.index + 1];
          return (
            <li key={q} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
              <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-12 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 truncate text-[15px] text-sub">
                    <span className="font-semibold text-ink">{C.QUEUE[q]}</span> {rankText(C, r.index)}
                  </span>
                  <span className="display text-xl font-bold tabular-nums leading-none text-ink">{num(C, m.mmr)}</span>
                </div>
                <ProgressBar value={r.progress} tone="blue" className="mt-2 !h-1.5" label={rankText(C, r.index)} />
                <span className="mt-1 block text-[13px] tabular-nums text-sub">{next ? D.toRank(next.min - m.mmr, rankText(C, r.index + 1)) : D.atTop}</span>
              </div>
              {m.trail.length > 2 ? <Line points={m.trail.map((v, i) => [i, v] as const)} label={C.QUEUE[q]} height={44} className="w-24 shrink-0 max-[420px]:hidden sm:w-32" /> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
