/**
 * A special card's look without its dataset: the skin (`cardSkins`), an
 * overall, whatever stands for the art, and a name plate. For screens that may
 * not load the cards (the Home) and for cards the dataset does not hold (a
 * player's own career). The width is the parent's.
 */

import type { ReactNode } from "react";
import { cx } from "@/lib/util";
import { hasPoly, skinClasses, skinOf, skinPhase } from "./cardSkins";
import type { SpecialRarity } from "@/engine/types";

export function SkinCard({ id, rarity, overall, under, art, corner, name, plateClassName, foot, className }: {
  /** Seeds the card's phase, so a row never sweeps in step. */
  id: string;
  rarity: SpecialRarity;
  overall: number;
  /** Under the overall. */
  under?: ReactNode;
  art: ReactNode;
  corner?: ReactNode;
  name?: string;
  /** On the name plate. */
  plateClassName?: string;
  foot?: ReactNode;
  className?: string;
}) {
  const skin = skinOf({ rarity });
  return (
    <div className={cx(skinClasses(skin), `sc-ph${skinPhase(id)}`, "w-full [--sc-pad:0.4rem] sm:[--sc-pad:0.65rem]", className)}>
      <div className="sc-glow" aria-hidden />
      <div className="sc-frame">
        <div className="sc-body">
          {art}
          <div className="sc-artover" aria-hidden />
          {hasPoly(skin) && skin.fxLevel >= 4 ? <div className="sc-poly" aria-hidden /> : null}
          <div className="sc-plate" aria-hidden />
          <div className="sc-sweep" aria-hidden />
          <div className="sc-hud sc-top">
            <div className="sc-left"><span className="ovr-num display text-xl font-bold sm:text-[1.75rem]">{overall}</span>{under}</div>
            {corner ? <div className="sc-corner">{corner}</div> : null}
          </div>
          <div className="flex-1" />
          {name ? (
            <div className={cx("sc-hud min-w-0", plateClassName)}>
              <p className="sc-name display truncate text-[10px] font-bold uppercase text-white sm:text-sm">{name}</p>
              <div className="sc-divider" />
              {foot}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
