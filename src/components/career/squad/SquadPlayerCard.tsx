"use client";

/**
 * A player of the club: his name on a band in the club's colour, cut at an
 * angle, with his overall in the frame of his rarity; who he is under it.
 * `children` close the card (the way to the next point, his attributes).
 */

import type { ElementType, ReactNode } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import { baseRarityOf } from "@/engine/cards";
import type { ArchetypeId, PotentialBand } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { ClubField } from "@/components/career/ClubField";
import type { PhaseLabel } from "@/components/career/careerUi";
import type { UserOrgIdentity } from "@/components/career/OrgMark";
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
  children?: ReactNode;
}) {
  const C = useCareerCopy();
  const ovr = Math.round(overall);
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
        <span className="flex items-center gap-2.5 px-3 pb-5 pt-3">
          <span title={C.player.overall} className={cx("card-frame grid size-10 shrink-0 place-items-center !rounded-lg", `card-${baseRarityOf(ovr)}`)}>
            <span className="display relative text-xl font-bold leading-none tabular-nums text-white">{ovr}</span>
          </span>
          <span className="display min-w-0 flex-1 truncate text-lg font-bold leading-tight">{name}</span>
          {tag ? <span className="shrink-0">{tag}</span> : null}
        </span>
      </ClubField>
      <span className="flex w-full flex-1 flex-col px-3 pb-3 pt-1.5">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-snug text-sub">
          {country ? <CountryChip code={country} /> : region ? <span>{region}</span> : null}
          <span>{C.player.age(age)}</span>
          <span>{C.player.archetype[archetype]}</span>
        </span>
        {phase || band ? (
          <span className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]">
            {phase && phase !== "unknown" ? <PhaseChip phase={phase} /> : null}
            {band ? <span className="font-medium tabular-nums text-blue-bright">{band.min === band.max ? C.player.potExact(band.max) : C.player.potBand(band.min, band.max)}</span> : null}
          </span>
        ) : null}
        {children ? <span className="mt-auto block pt-3">{children}</span> : null}
      </span>
    </Shell>
  );
}
