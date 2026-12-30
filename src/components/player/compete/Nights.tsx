"use client";

/** Player Career: his nights in a queue as a line, over the ranks it crosses and the MMR his level holds. */

import { PC_RANKS, PC_RANK_MIN, rankEmblem, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { RankBadge } from "@/components/ui/RankBadge";
import { cx } from "@/lib/util";
import { num, rankText } from "../shared";

export function Nights({ C, q, line, held, label, height = 132, className }: { C: PlayerCopy; q: QueueId; line: readonly number[]; /** Where his level holds; absent: not drawn. */ held?: number; label: string; height?: number; className?: string }) {
  if (line.length < 3) return null;
  const all = held === undefined ? line : [...line, held];
  const [lo, hi] = [Math.min(...all), Math.max(...all)];
  const pad = Math.max(12, (hi - lo) * 0.14);
  const Y = (v: number) => (1 - (v - lo + pad) / (hi - lo + pad * 2)) * 100;
  const X = (i: number) => (i / (line.length - 1)) * 100;
  // The ranks the line lives among: a new emblem where there is one, its divisions otherwise, far enough apart to be read.
  const near = PC_RANKS.map((r, i) => ({ ...r, i, min: PC_RANK_MIN[q][i], fresh: r.art !== PC_RANKS[i - 1]?.art })).filter((r) => r.i > 0 && r.min > lo - pad * 0.7 && r.min < hi + pad * 0.7);
  const room = (30 / height) * 100;
  const shown = (near.some((r) => r.fresh) ? near.filter((r) => r.fresh) : near).reduce<typeof near>((a, r) => (a.length && Math.abs(Y(r.min) - Y(a[a.length - 1].min)) < room ? a : [...a, r]), []);
  const last = line[line.length - 1];
  const heldY = held === undefined ? 0 : Y(held);
  return (
    <figure className={cx("min-w-0", className)}>
      <div className="relative pl-9" style={{ height }}>
        {shown.map((r) => (
          <span key={r.id} title={rankText(C, r.i)} aria-hidden className="absolute left-0 grid size-7 -translate-y-1/2 place-items-center rounded-md bg-[#0b1020]" style={{ top: `${Y(r.min)}%` }}>
            <RankBadge rank={{ id: rankEmblem(r), label: rankText(C, r.i) }} variant="menu" size="sm" className="!size-6" />
          </span>
        ))}
        <div className="relative h-full">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" role="img" aria-label={`${label}: ${num(C, line[0])}, ${num(C, last)}`}>
            {shown.map((r) => (
              <path key={r.id} d={`M0 ${Y(r.min)}H100`} stroke="currentColor" strokeOpacity="0.22" vectorEffect="non-scaling-stroke" />
            ))}
            {held === undefined ? null : <path d={`M0 ${heldY}H100`} stroke="currentColor" strokeOpacity="0.8" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />}
            <polyline points={line.map((v, i) => `${X(i).toFixed(2)},${Y(v).toFixed(2)}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span aria-hidden className="absolute right-0 size-3 -translate-y-1/2 translate-x-1/3 rounded-full bg-current" style={{ top: `${Y(last)}%` }} />
        </div>
      </div>
    </figure>
  );
}
