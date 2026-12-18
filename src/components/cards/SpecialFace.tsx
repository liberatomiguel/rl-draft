"use client";

/**
 * The face of a SPECIAL card (v2.4, design "blank canvas v8"): the skin's
 * border and art, the photo (or the org crest) behind a plate fade, a floating
 * left rail (overall, role, flag, org) and the name plate with the rarity and
 * buff pills. Base cards never come here (GameCard keeps their v3 face).
 *
 * Weight: every colour is a CSS class (cardSkins.ts → `.sc-*`), the art is a
 * static SVG file behind a CSS background, and `lite` (dense grids) renders
 * only the border, art, photo, plate, one foil sweep and the text.
 */

import { useState } from "react";
import Image from "next/image";
import { useCopy } from "@/content/copy";
import type { ResolvedCard } from "@/engine/cards";
import type { SpecialEffect } from "@/engine/types";
import { hasSpecialPhoto } from "@/lib/assets";
import { cx, initials } from "@/lib/util";
import { CountryChip } from "@/components/ui/Badge";
import { TeamLogo } from "@/components/ui/TeamLogo";
import { REGION_BADGE } from "@/components/regionStyle";
import { frameOf } from "./cardFrame";
import { hasPoly, skinOf, skinPhase } from "./cardSkins";

/** Compact stat codes for the special-card buff pill (full names don't fit). */
const STAT_SHORT: Record<string, string> = {
  offense: "OFF",
  defense: "DEF",
  mechanics: "MEC",
  consistency: "CON",
  experience: "EXP",
  clutch: "CLT",
};

const GLINTS = ["sc-g0", "sc-g1", "sc-g2", "sc-g3"] as const;

/**
 * Short label for a special card's buff, shown as a pill on the card (v1.2.1).
 * Whole-team boosts read "Team"; otherwise the (up to two) boosted stats. On
 * hidden-overall runs the value is masked to "+??" but the stat still shows —
 * e.g. "+?? CLT" — so the player knows WHAT it buffs, not how much.
 */
export function specialBuffLabel(effect: SpecialEffect, showOverall: boolean): string | null {
  const attrs = effect.attributes ?? [];
  const value = showOverall ? `+${effect.value}` : "+??";
  // A direct overall lift (Creator card) is the headline buff — show it as OVR.
  if (effect.overallBonus) {
    return showOverall ? `+${effect.overallBonus} OVR` : "+?? OVR";
  }
  // A team_attribute_boost lifts the WHOLE team — read "Team" regardless of how
  // many stats it lists (and it doubles as less of an identity tell on Hard).
  if (effect.type === "team_attribute_boost") return `${value} Team`;
  if (attrs.length === 0) return null; // legacy situational effects → no stat pill
  const stats = attrs
    .slice(0, 2)
    .map((a) => STAT_SHORT[a] ?? a.slice(0, 3).toUpperCase())
    .join("·");
  return `${value} ${stats}`;
}

export interface SpecialFaceProps {
  card: ResolvedCard;
  showOverall: boolean;
  specialCollected: boolean;
  size: "sm" | "md" | "lg";
  fluid?: boolean;
  lite?: boolean;
  priority?: boolean;
  interactive: boolean;
  selected?: boolean;
  disabled?: boolean;
  disabledLabel?: string;
  className?: string;
}

/** The base card's role tints (GameCard KIND_TAG), on a dark plate so they
 *  read on a photo. Same colours, so the set reads as one. */
const ROLE_TAG: Record<ResolvedCard["kind"], string> = {
  player: "border-blue-400/50 text-blue-200",
  coach: "border-amber-400/50 text-amber-200",
  sub: "border-emerald-400/50 text-emerald-200",
  org: "border-white/25 text-white/85",
};

export function SpecialFace({
  card,
  showOverall,
  specialCollected,
  size,
  fluid,
  lite,
  priority,
  interactive,
  selected,
  disabled,
  disabledLabel,
  className,
}: SpecialFaceProps) {
  const { RARITY_LABELS, SPECIAL_TYPE_LABELS, DRAFT_UI, NATIONAL_UI } = useCopy();
  const special = card.special!;
  const skin = skinOf(special);
  const isOrg = card.kind === "org";
  const isNational = special.rarity === "national";
  const roleLabel =
    card.kind === "player"
      ? DRAFT_UI.player
      : card.kind === "coach"
        ? DRAFT_UI.slotCoach
        : card.kind === "sub"
          ? DRAFT_UI.slotSub
          : DRAFT_UI.slotOrg;

  // The rail figure: a player's overall, or a Legacy Org's buff (+5).
  const railFigure = !showOverall ? "??" : isOrg ? `+${special.effect.value}` : String(card.overall);
  // v1.3: every special advertises its full buff, collected or not.
  const buffLabel = specialBuffLabel(special.effect, true);
  const shortType = SPECIAL_TYPE_LABELS[`${special.cardType}_short`];
  const typeLabel = shortType ?? SPECIAL_TYPE_LABELS[special.cardType];
  const rarityLabel = RARITY_LABELS[special.rarity];
  // Hidden runs keep the art and the type; only the rarity word hides.
  const hideRarity = !showOverall;

  const title = !specialCollected
    ? "???"
    : isNational
      ? NATIONAL_UI.teamName(card.orgId ?? "", special.title)
      : special.title;
  // National: the team is the title already. Legacy Org: the org is the name.
  const sideOrg = !isOrg && !isNational ? card.orgName : undefined;

  const pill = !specialCollected ? (
    "?? · ??"
  ) : special.rarity === "creator" ? (
    RARITY_LABELS.creator
  ) : isNational ? (
    SPECIAL_TYPE_LABELS.national
  ) : // v2.3 (#325): a family and a rarity of the same name (Specialist,
  // Breakout, Legacy Org) say it once.
  special.cardType === special.rarity || SPECIAL_TYPE_LABELS[special.cardType] === rarityLabel ? (
    rarityLabel
  ) : // v2.4 (#379): the Hall of Fame tiers are their own family.
  !hideRarity && (special.rarity === "hall_of_fame" || special.rarity === "hof_contender") ? (
    rarityLabel
  ) : (
    <>
      {typeLabel}
      <span className={shortType ? "hidden sm:inline" : undefined}>{` · ${hideRarity ? "??" : rarityLabel}`}</span>
    </>
  );

  const sizeClasses = fluid
    ? "w-full [--sc-pad:0.5rem] md:[--sc-pad:0.75rem]"
    : size === "lg"
      ? "w-44 md:w-52 [--sc-pad:0.875rem]"
      : size === "sm"
        ? "w-32 [--sc-pad:0.625rem]"
        : "w-36 md:w-44 [--sc-pad:0.75rem]";

  return (
    <div
      className={cx(
        frameOf(card, showOverall),
        `sc-ph${skinPhase(special.id)}`,
        lite && "sc-lite",
        skin.sway && !lite && "sc-sway",
        "transition-[translate,filter,opacity] duration-200",
        sizeClasses,
        interactive && "cursor-pointer hover:-translate-y-1.5 hover:brightness-110",
        selected && "-translate-y-1.5 !shadow-[0_0_30px_rgba(249,115,22,0.45)] ring-2 ring-orange",
        disabled && "opacity-40 saturate-50",
        className,
      )}
    >
      <div className="sc-frame">
        {skin.orbit && !lite ? <div className="sc-orbit" aria-hidden /> : null}
        <div className="sc-body">
          {/* Photos remain visible even when ratings are hidden. */}
          <SpecialArt card={card} priority={priority} size={size} lite={lite} />
          {!isOrg ? <div className="sc-artover" aria-hidden /> : null}

          {!lite && skin.fx === "holo" ? <div className="sc-holo" aria-hidden /> : null}
          {/* Polychrome: progressive from Epic up. In `lite` (collection grid) only
              the rarest wear it, still and unblended-cheap (no cursor tracking). */}
          {hasPoly(skin) && (!lite || skin.fxLevel >= 4) ? <div className="sc-poly" aria-hidden /> : null}
          <div className="sc-plate" aria-hidden />
          {!lite ? <div className="sc-foil" aria-hidden /> : null}
          <div className="sc-sweep" aria-hidden />
          {!lite && skin.glints > 0 ? (
            <div className="sc-glints" aria-hidden>
              {GLINTS.slice(0, skin.glints).map((g) => (
                <span key={g} className={cx("sc-glint", g)} />
              ))}
            </div>
          ) : null}

          {/* Top row (design option 2): overall + role left, flag + crest right. */}
          <div className="sc-hud sc-top">
            <div className="sc-left">
              <span
                className={cx(
                  "ovr-num display font-bold",
                  size === "sm" ? "text-2xl" : "text-xl sm:text-2xl md:text-3xl",
                )}
              >
                {railFigure}
              </span>
              {/* Same role tag as a base card (GameCard), so the set reads as one. */}
              <span
                className={cx(
                  "sc-role-tag display mt-1 inline-flex items-center rounded border px-1 py-px text-[8px] font-bold uppercase leading-none tracking-[0.12em]",
                  ROLE_TAG[card.kind],
                )}
              >
                {roleLabel}
              </span>
            </div>
            {card.country || (isOrg && card.region) || (!isOrg && !isNational && card.orgId) ? (
              <div className="sc-corner">
                {card.country ? (
                  <CountryChip code={card.country} />
                ) : isOrg && card.region ? (
                  <CountryChip code={card.region} className={REGION_BADGE[card.region]} />
                ) : null}
                {!isOrg && !isNational && card.orgId ? (
                  <TeamLogo orgId={card.orgId} seasonId={card.seasonId} size={size === "sm" ? "xs" : "sm"} />
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="flex-1" />

          {/* Name plate (design v6): name and season, the accent line, title and
              org, then the pills. Two text rows, not three. */}
          <div className="sc-hud min-w-0">
            <div className="flex items-baseline justify-between gap-1.5">
              <p
                className={cx(
                  "sc-name display min-w-0 truncate font-bold uppercase tracking-wide text-white",
                  size === "sm" ? "text-xs" : "text-xs md:text-sm",
                )}
              >
                {card.name}
              </p>
              {!isOrg && card.seasonShort ? (
                <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wider text-white/55">
                  {card.seasonShort}
                </span>
              ) : null}
            </div>
            <div className="sc-divider" />
            <div className="flex items-center justify-between gap-1.5">
              <p className="sc-title min-w-0 truncate text-[10px] font-semibold uppercase">{title}</p>
              {sideOrg ? (
                <span className="max-w-[45%] shrink-0 truncate text-[9px] text-white/45">{sideOrg}</span>
              ) : null}
            </div>
            <div className="mt-1.5 flex min-w-0 items-center justify-between gap-1">
              <span className={cx("sc-pill display", specialCollected ? "sc-pill-r" : "sc-pill-n")}>{pill}</span>
              {buffLabel ? <span className="sc-pill sc-pill-b display">{buffLabel}</span> : null}
            </div>
          </div>

          {/* Disabled overlay */}
          {disabled && disabledLabel ? (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/55">
              <span className="display rotate-[-8deg] rounded border border-line-strong bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sub">
                {disabledLabel}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/**
 * Photo layer: the real image, or the org crest. A Legacy Org card always
 * shows its crest (it has no photo by design).
 */
function SpecialArt({
  card,
  priority,
  size,
  lite,
}: {
  card: ResolvedCard;
  priority?: boolean;
  size: "sm" | "md" | "lg";
  lite?: boolean;
}) {
  const special = card.special;
  const isOrg = card.kind === "org";
  // An explicit imageUrl wins; otherwise the local photo, but only when the asset
  // manifest lists one — a special without a photo renders the fallback straight
  // away instead of requesting a guaranteed 404. The src stays the raw
  // "/cards/specials/<id>.png" path: in production the next/image loader
  // (src/lib/imageLoader.ts) maps it to the pre-built 256/512 px WebP.
  const src = isOrg
    ? null
    : special?.imageUrl ||
      (special && hasSpecialPhoto(special.id) ? `/cards/specials/${special.id}.png` : null);
  // The URL that failed to load (onError safety net). Derived reset: a different
  // card means a different src, so its photo is tried again.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || src === failedSrc) {
    // No photo → the crest of the team this card was DRAFTED with
    // (resolvePlayerCard sets card.orgId/seasonId to the drafted lineup in-game,
    // and to the base card's lineup in the Collection).
    return (
      <div className="sc-fallback">
        {card.orgId ? (
          <TeamLogo
            orgId={card.orgId}
            seasonId={card.seasonId}
            size={isOrg && size !== "sm" ? "xl" : "lg"}
          />
        ) : (
          <span className="display select-none text-6xl font-bold text-white/10">{initials(card.name)}</span>
        )}
      </div>
    );
  }

  return (
    // next/image: the custom loader (static export, no optimizer) points the
    // srcset at the pre-built 256/512 px WebP, alpha preserved (Hall of Fame
    // cutouts). `fill` => absolute inset-0 inside the card body. `preload` is
    // Next 16's name for the deprecated `priority`.
    <>
      {/* v2.4.1 (design v6): the faint ghost of the same file under the art. */}
      {lite ? null : (
        <Image
          src={src}
          alt=""
          aria-hidden
          fill
          sizes="(max-width: 639px) 50vw, 256px"
          decoding="async"
          className="sc-ghost object-cover object-[center_16%]"
        />
      )}
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        sizes="(max-width: 639px) 50vw, 256px"
        decoding="async"
        preload={priority}
        onError={() => setFailedSrc(src)}
        className="sc-photo object-cover object-[center_15%]"
      />
    </>
  );
}
