"use client";

/** Player Career: his three queues on the home. The emblem and the way to the next rank. */

import { QUEUES } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave } from "@/engine/player/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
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
          return (
            <li key={q} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-11 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 truncate text-[15px] text-sub">
                    <span className="font-semibold text-ink">{C.QUEUE[q]}</span> {rankText(C, r.index)}
                  </span>
                  <span className="display text-xl font-bold tabular-nums leading-none text-ink">{num(C, m.mmr)}</span>
                </div>
                <ProgressBar value={r.progress} tone="blue" className="mt-2 !h-1.5" label={rankText(C, r.index)} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
