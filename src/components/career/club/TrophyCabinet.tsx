/** What the club has won, as cups on a shelf: Worlds the largest, a cup not won yet as its shape alone. */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerLifetimeStats } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { BoardHead } from "@/components/ui/BoardHead";

const CUPS = [
  { key: "major", tint: "text-amber-400", size: "h-20 sm:h-28" },
  { key: "regional", tint: "text-[#c9d3e0]", size: "h-16 sm:h-24" },
  { key: "t2", tint: "text-[#d09a66]", size: "h-14 sm:h-20" },
  { key: "t3", tint: "text-[#a97a4e]", size: "h-12 sm:h-16" },
] as const;

function Cup({ won, star, className }: { won: boolean; star?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 64 72" fill="currentColor" className={cx("w-auto", won ? "" : "!text-white opacity-[0.09]", className)} aria-hidden>
      <path d="M18 12H7c0 10 5 17 14 18M46 12h11c0 10-5 17-14 18" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M16 4h32v18c0 11-6 18-16 18S16 33 16 22V4Z" />
      <path d="M28 38h8v12h-8zM19 50h26v6H19zM13 58h38v10H13z" />
      {won ? <path d="M21 8h5v15c0 5 1 8 4 11-6-2-9-7-9-13V8Z" fill="#fff" opacity="0.4" /> : null}
      {won && star ? <path d="m34 11 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8Z" fill="#0b0d12" opacity="0.75" /> : null}
    </svg>
  );
}

function Shelf({ label, count, tint, size, star, className }: { label: string; count: number; tint: string; size: string; star?: boolean; className?: string }) {
  return (
    <li className={cx("flex min-w-0 flex-col items-center text-center", className)}>
      {/* One height for every cup's room, so the shelf is one line whatever the label under it wraps to. */}
      <span className={cx("flex items-end", star ? "h-28 sm:h-36" : "h-20 sm:h-36")}><Cup won={count > 0} star={star} className={cx(size, tint)} /></span>
      <span aria-hidden className="h-1 w-full bg-white/12" />
      <span className={cx("display mt-3 text-2xl font-bold leading-none tabular-nums", count > 0 ? "text-ink" : "text-faint")}>{count}</span>
      <span className="mt-1 text-[13px] leading-tight text-sub">{label}</span>
    </li>
  );
}

export function TrophyCabinet({ stats, C, right }: { stats: CareerLifetimeStats; C: CareerCopy; right?: React.ReactNode }) {
  const count = { major: stats.titlesMajor, regional: stats.titlesRegional, t2: stats.titlesT2, t3: stats.titlesT3 };
  return (
    <section data-tour="club-trophies" className="panel p-4 sm:p-5">
      <BoardHead title={C.club.trophies} right={right} />
      <ul className="grid grid-cols-4 gap-y-6 sm:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <Shelf label={C.common.tier.worlds} count={stats.titlesWorlds} tint="text-amber-300" size="h-28 sm:h-36" star className="max-sm:col-span-4" />
        {CUPS.map((c) => (
          <Shelf key={c.key} label={C.common.tier[c.key]} count={count[c.key]} tint={c.tint} size={c.size} />
        ))}
      </ul>
    </section>
  );
}
