"use client";

/**
 * The career's player card, on its side: his overall on a slab in the colour of
 * his club, cut at an angle, over the club's logo; then who he is. A player
 * with no club has a plain slab. The figure's tile and the card's edge say his level
 * (common, silver, gold, blue), as the draft's cards do. The squad's bench, the market and the coaches
 * use it. `foot` sits under a hairline; `base` takes the card's whole width
 * under everything.
 */

import type { ElementType, ReactNode } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import { baseRarityOf } from "@/engine/cards";
import type { ArchetypeId, CareerSave, PotentialBand } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { PhaseChip } from "@/components/career/PhaseChip";
import type { PhaseLabel } from "@/components/career/careerUi";
import { ClubTile } from "@/components/career/news/StoryArt";
import { CountryChip } from "@/components/ui/Badge";

const SLAB = "flex w-[4.75rem] shrink-0 flex-col items-center justify-center gap-1.5 self-stretch py-3 pr-2 [clip-path:polygon(0_0,100%_0,calc(100%-14px)_100%,0_100%)]";

/** His overall on the flat colour of his level. */
export function OverallTile({ overall, className }: { overall: number; className?: string }) {
  const C = useCareerCopy();
  const ovr = Math.round(overall);
  return (
    <span title={C.player.overall} className={cx("tier-tile display relative grid size-11 shrink-0 place-items-center rounded-lg text-2xl font-bold leading-none tabular-nums", `tier-${baseRarityOf(ovr)}`, className)}>
      {ovr}
    </span>
  );
}

/** The overall on the player's club. With no overall it is the club alone. */
export function PlayerSlab({ overall, club, className }: { overall?: number; club?: { save: CareerSave; orgRef: string } | null; className?: string }) {
  const C = useCareerCopy();
  const figure =
    overall === undefined ? null : (
      <OverallTile overall={overall} />
    );
  if (club) return <ClubTile save={club.save} orgRef={club.orgRef} className={cx(SLAB, className)}>{figure}</ClubTile>;
  return (
    <span className={cx(SLAB, "bg-[#22325f] text-white", className)}>
      {figure}
      <span className="display text-[11px] font-semibold uppercase leading-none text-white/70">{C.common.ovr}</span>
    </span>
  );
}

export function PlayerCardTile({
  name,
  overall,
  club,
  age,
  band,
  phase,
  archetype,
  role,
  country,
  region,
  aside,
  foot,
  base,
  baseClassName,
  selected,
  row,
  side,
  dim,
  onClick,
  label,
  className,
}: {
  name: string;
  overall: number;
  /** The club he plays for. */
  club?: { save: CareerSave; orgRef: string } | null;
  age?: number;
  band?: PotentialBand;
  phase?: PhaseLabel;
  archetype?: ArchetypeId;
  /** What he is when he is not a player (a coach's origin). */
  role?: string;
  country?: string;
  region?: string;
  /** On the right of the name. */
  aside?: ReactNode;
  foot?: ReactNode;
  base?: ReactNode;
  baseClassName?: string;
  selected?: boolean;
  /** A short row on a phone, for a long list: the foot is one line under who he is. */
  row?: boolean;
  /** On a phone, the right end of a two-line row (a price, a button) in place of `foot`. */
  side?: ReactNode;
  /** Out of reach: who he is steps back, `foot` stays readable. */
  dim?: boolean;
  onClick?: () => void;
  label?: string;
  className?: string;
}) {
  const C = useCareerCopy();
  const ovr = Math.round(overall);
  const pot = band ? (band.min === band.max ? C.player.potExact(band.max) : C.player.potBand(band.min, band.max)) : null;
  const hasSide = Boolean(side);
  const Shell: ElementType = onClick ? "button" : "div";
  return (
    <Shell
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={label}
      className={cx(
        "@container group flex h-full w-full min-w-0 flex-col tier-edge overflow-hidden rounded-xl border bg-white/[0.04] text-left",
        `tier-${baseRarityOf(ovr)}`,
        onClick && "transition-colors duration-150 hover:bg-white/[0.08]",
        selected && "!border-orange",
        className,
      )}
    >
      <span className="flex w-full flex-1">
        <PlayerSlab overall={ovr} club={club} className={cx(dim && "opacity-45", row && "max-sm:w-[4.25rem] max-sm:py-2 max-sm:[&>span:nth-child(2)]:hidden", hasSide && "max-sm:py-1.5 max-sm:[&>.tier-tile]:size-10", hasSide && Boolean(club) && "max-sm:!w-[5.75rem] max-sm:!flex-row max-sm:!gap-1 max-sm:!pr-3.5")} />
        <span className={cx("flex min-w-0 flex-1 flex-col justify-center py-3 pl-2.5 pr-3.5", row && "max-sm:py-2 max-sm:pl-1.5 max-sm:pr-3", hasSide && "max-sm:py-1.5 max-sm:pr-2")}>
          <span className={cx("block", dim && "opacity-45")}>
            <span className="flex items-center justify-between gap-2">
              <span className="min-w-0 truncate text-[15px] font-semibold leading-tight text-ink">{name}</span>
              {/* A narrow card moves the potential up here, so who he is stays on one line. */}
              {pot ? <span className="shrink-0 text-[13px] font-medium leading-tight tabular-nums text-blue-bright @min-[20rem]:hidden">{pot}</span> : null}
              {aside ? <span className="shrink-0">{aside}</span> : null}
            </span>
            <span className={cx("mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] leading-snug text-sub", hasSide && "max-sm:mt-0.5")}>
              {country ? <CountryChip code={country} /> : region ? <span>{region}</span> : null}
              {age !== undefined ? <span>{C.player.age(age)}</span> : null}
              {archetype ? <span className={side ? "max-sm:hidden" : undefined}>{C.player.archetype[archetype]}</span> : role ? <span className={side ? "max-sm:hidden" : undefined}>{role}</span> : null}
              {pot ? <span className="font-medium tabular-nums text-blue-bright @max-[20rem]:hidden">{pot}</span> : null}
              {phase && phase !== "unknown" ? <PhaseChip phase={phase} /> : null}
            </span>
          </span>
          {foot ? <span className={cx("mt-2 block border-t border-line pt-2 text-[13px] leading-snug text-sub", row && "max-sm:mt-1 max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-3 max-sm:border-0 max-sm:pt-0", hasSide && !role && "max-sm:hidden", hasSide && Boolean(role) && "max-sm:mt-0")}>{foot}</span> : null}
        </span>
        {side ? <span className="flex shrink-0 flex-col items-end justify-center gap-0.5 pr-3 text-[13px] leading-snug text-sub sm:hidden">{side}</span> : null}
      </span>
      {base ? <span className={cx("relative block w-full border-t border-line p-3", baseClassName)}>{base}</span> : null}
    </Shell>
  );
}
