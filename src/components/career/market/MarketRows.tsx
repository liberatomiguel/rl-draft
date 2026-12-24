"use client";

/**
 * The Market's rows. A deal (a bid, an offer, a listing, a trade) is a
 * wide player card with its figure and its actions. `OfferFact` is one
 * fact of an offer or a sheet.
 */

import type { ReactNode } from "react";
import { baseRarityOf } from "@/engine/cards";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { PlayerSlab } from "@/components/career/PlayerCardTile";

/** One fact of an offer (the fee, the balance after): the label on the left, the value on the right. */
export function OfferFact({ label, value, tone }: { label: string; value: string; tone?: "good" | "bad" }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-1.5 text-sm">
      <dt className="text-sub">{label}</dt>
      <dd className={cx("text-right font-semibold tabular-nums", tone === "good" ? "text-good" : tone === "bad" ? "text-bad" : "text-ink")}>{value}</dd>
    </div>
  );
}

/**
 * A deal, on the player's card: the overall, who and his club with what stands
 * now, its figure, then its actions (their own line on a phone).
 */
export function DealRow({
  overall,
  on,
  title,
  club,
  tags,
  lines,
  figure,
  actions,
}: {
  overall?: number;
  /** The club on the slab: where he plays, or the other side of a trade. */
  on?: { save: CareerSave; orgRef: string };
  title: ReactNode;
  club?: ReactNode;
  tags?: ReactNode;
  /** What stands now, in short facts. */
  lines?: (string | null)[];
  figure?: { value: string; label: string } | null;
  actions?: ReactNode;
}) {
  const facts = (lines ?? []).filter((l): l is string => Boolean(l));
  return (
    <li className={cx("flex overflow-hidden rounded-xl border bg-white/[0.04]", overall === undefined ? "border-line" : `tier-edge tier-${baseRarityOf(Math.round(overall))}`)}>
      <PlayerSlab overall={overall} club={on} />
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-3 py-3.5 pl-2.5 pr-3.5 sm:flex-nowrap">
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold leading-tight text-ink">{title}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] leading-snug text-sub">
            {club}
            {tags}
            {facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
        </div>
        {figure ? (
          <div className="shrink-0 text-right">
            <p className="text-[13px] leading-tight text-sub">{figure.label}</p>
            <p className="display mt-1 text-xl font-bold leading-none tabular-nums text-ink">{figure.value}</p>
          </div>
        ) : null}
        {actions ? <div className="flex gap-2 whitespace-nowrap max-sm:w-full max-sm:[&>*]:flex-auto max-sm:[&>*]:!px-2 max-[359px]:[&>*]:!text-[13px] sm:shrink-0">{actions}</div> : null}
      </div>
    </li>
  );
}
