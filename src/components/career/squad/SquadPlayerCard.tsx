"use client";

/**
 * A player of the club: his name on a band in the club's colour, cut at an
 * angle, with his overall in the frame of his rarity; who he is under it.
 * `children` close the card (the way to the next point, his attributes).
 */

import type { ElementType, ReactNode } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import type { ArchetypeId, PotentialBand } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { ClubField } from "@/components/career/ClubField";
import type { PhaseLabel } from "@/components/career/careerUi";
import type { UserOrgIdentity } from "@/components/career/OrgMark";
import { OverallTile } from "@/components/career/PlayerCardTile";
import { PhaseChip } from "@/components/career/PhaseChip";
import { CountryChip } from "@/components/ui/Badge";

export function SquadPlayerCard({
  identity,
  name,
  overall,
  age,
  archetype,
  country,
  region,
  band,
  phase,
  tag,
  selected,
  onClick,
  label,
  className,
  slim = false,
  dense = false,
  bare = false,
  phoneMeta,
  children,
}: {
  identity: UserOrgIdentity;
  name: string;
  overall: number;
  age: number;
  archetype: ArchetypeId;
  country?: string;
  region?: string;
  band?: PotentialBand;
  phase?: PhaseLabel;
  tag?: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  label?: string;
  className?: string;
  /** On a phone the three stand side by side: the overall over the name, and only his age and potential under it. */
  slim?: boolean;
  /** On a phone, one under the other: a lower band, his potential on it. */
  dense?: boolean;
  /** On a phone, his name, his overall and `children` alone: who he is opens with him. */
  bare?: boolean;
  /** On a phone, what else is said on the line of who he is. */
  phoneMeta?: ReactNode;
  children?: ReactNode;
}) {
  const C = useCareerCopy();
  const ovr = Math.round(overall);
  const pot = band ? (band.min === band.max ? C.player.potExact(band.max) : C.player.potBand(band.min, band.max)) : null;
  const Shell: ElementType = onClick ? "button" : "div";
  return (
    <Shell
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={label}
      className={cx(
        "group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-xl border bg-white/[0.04] text-left",
        selected ? "border-orange" : "border-line",
        onClick && "transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong",
        className,
      )}
    >
      <ClubField
        identity={identity}
        className="w-full !rounded-none [clip-path:polygon(0_0,100%_0,100%_calc(100%-12px),0_100%)]"
        markClassName="-right-5 -top-7 size-32 transition-transform duration-300 group-hover:scale-110"
      >
        <span className={cx("flex items-center gap-2.5 px-3 pb-5 pt-3", slim && "max-sm:flex-col max-sm:items-start max-sm:gap-1.5 max-sm:px-2 max-sm:pb-4 max-sm:pt-2", dense && "max-sm:pb-3.5 max-sm:pt-1.5")}>
          <OverallTile overall={ovr} className={cx("!size-10 !text-xl", dense && "max-sm:!size-9")} />
          <span className={cx("display min-w-0 flex-1 truncate text-lg font-bold leading-tight", slim && "max-sm:w-full max-sm:text-[15px]")}>{name}</span>
          {dense && band ? <span className="shrink-0 text-[13px] font-semibold tabular-nums sm:hidden">{pot}</span> : null}
          {tag ? <span className={cx("shrink-0", slim && "max-sm:absolute max-sm:right-1.5 max-sm:top-1.5")}>{tag}</span> : null}
        </span>
      </ClubField>
      <span className={cx("flex w-full flex-1 flex-col px-3 pb-3 pt-1.5", slim && "max-sm:px-2 max-sm:pb-2.5 max-sm:pt-1", dense && "max-sm:pb-2.5 max-sm:pt-1")}>
        <span className={cx("flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-snug text-sub", bare && "max-sm:hidden")}>
          {country ? <CountryChip code={country} /> : region ? <span>{region}</span> : null}
          <span>{C.player.age(age)}</span>
          <span className={slim ? "max-sm:hidden" : undefined}>{C.player.archetype[archetype]}</span>
          {phoneMeta ? <span className="contents sm:hidden">{phoneMeta}</span> : null}
        </span>
        {phase || band ? (
          <span className={cx("mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]", slim && "max-sm:mt-0.5", (dense || bare) && "max-sm:hidden")}>
            {phase && phase !== "unknown" ? <span className={slim ? "max-sm:hidden" : "contents"}><PhaseChip phase={phase} /></span> : null}
            {band ? <span className="font-medium tabular-nums text-blue-bright">{pot}</span> : null}
          </span>
        ) : null}
        {children ? <span className={cx("mt-auto block pt-3", slim && "max-sm:pt-2", bare && "max-sm:pt-1", dense && "max-sm:pt-1.5")}>{children}</span> : null}
      </span>
    </Shell>
  );
}
