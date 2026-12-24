"use client";

/** Player Career: where he stands in a queue. The emblem, the way to the next rank, and what tonight did to it. */

import type { QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { PC_RANKS } from "@/config/playerCareer";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { Delta, num, rankOf, rankText } from "../shared";

export function Ladder({ C, q, mmr, from }: { C: PlayerCopy; q: QueueId; mmr: number; /** Before the night. */ from: number }) {
  const r = rankOf(mmr);
  const next = r.next === null ? null : PC_RANKS[r.index + 1];
  return (
    <div className="flex items-center gap-4">
      <RankBadge key={r.id} rank={r.badge} variant="menu" size="sm" className="rise-in !size-16 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className="card-title truncate">{rankText(C, r.index)}</h2>
          <span className="flex items-baseline gap-2">
            <span className="display text-2xl font-bold tabular-nums leading-none text-ink">{num(C, mmr)}</span>
            <span className="text-[15px] font-semibold">
              <Delta v={mmr - from} digits={0} />
            </span>
          </span>
        </div>
        <ProgressBar value={r.progress} tone="blue" className="mt-2.5" label={rankText(C, r.index)} />
        <div className="mt-1.5 flex justify-between text-[13px] text-sub">
          <span>{C.QUEUE[q]}</span>
          <span className="tabular-nums">{next ? C.LIVE.toNext(num(C, next.min - mmr), rankText(C, r.index + 1)) : C.LIVE.top}</span>
        </div>
      </div>
    </div>
  );
}
