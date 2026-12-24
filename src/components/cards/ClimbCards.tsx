/** The picture of a player's career: the same card at three moments, from an unknown to the top rank. */

import { rankSrc } from "@/lib/assets";
import { cx } from "@/lib/util";
import type { SpecialRarity } from "@/engine/types";
import { SkinCard } from "./SkinCard";

const STEPS: readonly { rarity: SpecialRarity; overall: number; rank: string; seat: string }[] = [
  { rarity: "rare", overall: 58, rank: "platinum", seat: "translate-y-[17%] scale-[0.88]" },
  { rarity: "epic", overall: 80, rank: "champion", seat: "z-[1] -ml-[5%] translate-y-[3%]" },
  { rarity: "legendary", overall: 99, rank: "supersonic-legend", seat: "z-[2] -ml-[5%] -translate-y-[9%] scale-[1.1]" },
];

export function RankArt({ rank, className }: { rank: string; className?: string }) {
  const src = rankSrc("menu", rank);
  // eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts
  return <div className="sc-fallback !pb-[8%]">{src ? <img src={src} alt="" decoding="async" className={cx("w-[62%] object-contain", className)} /> : null}</div>;
}

export function ClimbCards({ className }: { className?: string }) {
  return (
    <div className={cx("pointer-events-none flex items-center", className)} aria-hidden>
      {STEPS.map((s) => (
        <div key={s.rank} className={cx("relative min-w-0 flex-1", s.seat)}><SkinCard id={s.rank} rarity={s.rarity} overall={s.overall} art={<RankArt rank={s.rank} />} /></div>
      ))}
    </div>
  );
}
