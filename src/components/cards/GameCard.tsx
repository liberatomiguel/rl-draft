"use client";

/**
 * GameCard v3 — renders any card kind in any state.
 *
 * Base cards (player/coach/sub): org logo as the centerpiece (no player
 * photos on base cards by design). Org cards: logo + buff, framed by buff
 * rarity (~ common · + silver · ++ gold · +++ blue).
 * Special cards (v2.4, design v8): SpecialFace — the skin of their rarity or
 * edition (cardSkins.ts), the photo behind a plate fade, a floating left rail.
 * Hidden-overall runs keep ratings hidden; special photos remain visible,
 * independent of overall visibility or collection ownership (rc.38.3).
 */

import { useCopy } from "@/content/copy";
import type { ResolvedCard } from "@/engine/cards";
import { BUFF_LEVEL_VALUE } from "@/config/balance";
import { cx } from "@/lib/util";
import { Badge, CountryChip } from "@/components/ui/Badge";
import { NewTag } from "@/components/ui/NewDot";
import { TeamLogo } from "@/components/ui/TeamLogo";
import { TiltCard, type TiltIntensity } from "@/components/ui/TiltCard";
import { REGION_BADGE } from "@/components/regionStyle";
import { frameOf, isNationalOrgCard } from "./cardFrame";
import { SpecialFace } from "./SpecialFace";

export interface GameCardProps {
  card: ResolvedCard;
  /** Run-level visibility. Org cards always show their buff instead. */
  showOverall: boolean;
  /** Collection state — uncollected specials show "??" instead of rarity. */
  specialCollected?: boolean;
  size?: "sm" | "md" | "lg";
  /**
   * Fluid width: the card fills its parent (cap it with a max-w wrapper).
   * Required inside grid cells — fixed widths overflow small cells, and a
   * bare `w-full` collapses because the inner <button> is shrink-to-fit, so
   * fluid threads `w-full` through every wrapper level (v0.5.1 fix).
   */
  fluid?: boolean;
  /**
   * Lighter render for dense grids (e.g. the full collection): KEEPS the 3D tilt
   * and the one foil sweep, but a special renders no blend layers (holo, poly,
   * foil), no glints, no orbit border and no sway (v2.4: SpecialFace). Lets the
   * full collection scroll smoothly; the full effects still play on single-card
   * / detail views (v1.1.x perf).
   */
  lite?: boolean;
  /**
   * LCP hint for the few cards above the fold (e.g. the collection's first row):
   * loads the special photo eagerly, with a preload hint, instead of lazily
   * (maps to next/image `preload`, Next 16's replacement for `priority`).
   * Only meaningful for unlocked specials — pass it to a small N of leading
   * cards, never the whole grid (priority on everything defeats the purpose).
   */
  priority?: boolean;
  selected?: boolean;
  disabled?: boolean;
  disabledLabel?: string;
  /**
   * Org logo to show in place of the mystery "?" when a SPECIAL is masked on
   * a hidden-overall run (v0.7.0): pass the drawn lineup's org so the card
   * wears the same crest as the other cards in the offer — which also keeps
   * the special's own historical moment hidden. Falls back to the card's org.
   */
  maskOrgId?: string;
  maskSeasonId?: string;
  /**
   * 3D tilt: defaults to light on base cards and strong on specials;
   * "max" is for the collection detail view. "off" disables it.
   */
  tilt?: TiltIntensity | "off";
  /**
   * rc.33: a "NEW" pill on the card's top edge — the draft's "not in your
   * collection yet" (COL-02a) and the collection's "not opened yet" (COL-02c).
   * The caller decides; the card only draws it. `newTagText` replaces the
   * draft's wording (the collection says NEW for "not opened").
   */
  newTag?: boolean;
  newTagText?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Role tag tints (v0.7.0) — a small colored pill per card kind so the player
 * can tell players/coach/sub/org apart at a glance. Org cards are tinted by
 * their REGION instead (the same accent as the draft-draw region badge).
 */
const KIND_TAG: Record<ResolvedCard["kind"], string> = {
  player: "border-blue-400/40 bg-blue-400/10 text-blue-200",
  coach: "border-amber-400/40 bg-amber-400/10 text-amber-200",
  sub: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
  org: "border-line-strong bg-white/5 text-sub",
};

export function GameCard({
  card,
  showOverall,
  specialCollected = true,
  size = "md",
  fluid,
  lite,
  priority,
  selected,
  disabled,
  disabledLabel,
  tilt,
  newTag,
  newTagText,
  onClick,
  className,
}: GameCardProps) {
  const { RARITY_LABELS, STAT_LABELS, DRAFT_UI, NATIONAL_UI } = useCopy();
  const ROLE_LABEL: Record<ResolvedCard["kind"], string> = {
    player: DRAFT_UI.player,
    coach: DRAFT_UI.slotCoach,
    sub: DRAFT_UI.slotSub,
    org: DRAFT_UI.slotOrg,
  };
  const isOrg = card.kind === "org";
  const isSpecial = Boolean(card.special);
  // COL-02b (rc.33): a national team's org card wears the national visual.
  const isNationalOrg = isNationalOrgCard(card);
  // A national team's ORG card reads in the player's language too (data is EN).
  const displayName =
    isNationalOrg && card.orgId ? NATIONAL_UI.teamName(card.orgId, card.name) : card.name;
  const hiddenBase = !showOverall;
  const logoOrgId = card.orgId;
  const logoSeasonId = card.seasonId;
  // Role tag tint — a FIXED color per kind (v1.0: the org tag no longer
  // borrows the region color; only the org's region CHIP is region-tinted).
  const tagClass = KIND_TAG[card.kind];
  const frame = frameOf(card, showOverall);
  const overallText = isOrg ? null : showOverall ? String(card.overall) : "??";
  // `lite` (dense grids) keeps the 3D tilt — it's cheap now that TiltCard only
  // promotes a layer (will-change) while actually tilting. Only the heavier
  // special-card layers are dropped in lite (SpecialFace + globals.css).
  const tiltTier: TiltIntensity | "off" =
    tilt ?? (disabled ? "off" : isSpecial ? "strong" : "light");

  const sizeClasses = fluid
    ? "w-full p-2 md:p-3"
    : size === "lg"
      ? "w-44 md:w-52 p-3.5"
      : size === "sm"
        ? "w-32 p-2.5"
        : "w-36 md:w-44 p-3";

  const interactive = Boolean(onClick) && !disabled;

  const body = isSpecial ? (
    <SpecialFace
      card={card}
      showOverall={showOverall}
      specialCollected={specialCollected}
      size={size}
      fluid={fluid}
      lite={lite}
      priority={priority}
      interactive={interactive}
      selected={selected}
      disabled={disabled}
      disabledLabel={disabledLabel}
      className={className}
    />
  ) : (
    <div
      className={cx(
        "card-frame flex aspect-[3/4.3] flex-col text-left transition-all duration-200",
        frame,
        sizeClasses,
        interactive && "cursor-pointer hover:-translate-y-1.5 hover:brightness-110",
        selected && "-translate-y-1.5 !shadow-[0_0_30px_rgba(249,115,22,0.45)] ring-2 ring-orange",
        disabled && "opacity-40 saturate-50",
        className,
      )}
    >
      {/* Top row */}
      <div className="relative z-10 flex items-start justify-between">
        <div className="leading-none">
          {overallText ? (
            <span
              className={cx(
                "display block font-bold leading-none",
                // Mobile trims the overall a step so dense reveal/draft cards keep
                // every line inside the frame; desktop is unchanged (v1.2.1).
                size === "sm" ? "text-2xl" : "text-xl sm:text-2xl md:text-3xl",
                showOverall && (card.overall ?? 0) >= 90
                  ? "text-cyan"
                  : hiddenBase
                    ? "text-faint"
                    : "text-ink",
              )}
            >
              {overallText}
            </span>
          ) : (
            <span
              className={cx(
                "display block text-2xl font-bold leading-none",
                // Orange only when there's an actual boost; a neutral org reads as
                // a muted "—" so it's clearly "no buff", not a cryptic dot (v1.2.2).
                showOverall && card.buffLevel !== "~" ? "text-orange-bright" : "text-faint",
              )}
            >
              {!showOverall
                ? "??"
                : card.buffLevel === "~"
                  ? "-"
                  : `+${BUFF_LEVEL_VALUE[card.buffLevel ?? "~"]}`}
            </span>
          )}
          <span
            className={cx(
              "display mt-1 inline-flex items-center rounded border px-1 py-px text-[8px] font-bold uppercase leading-none tracking-[0.12em]",
              tagClass,
            )}
          >
            {ROLE_LABEL[card.kind]}
          </span>
        </div>
        {card.country ? (
          <CountryChip code={card.country} />
        ) : isOrg && card.region ? (
          // Org region wears the same region accent as the draft-draw badge.
          <CountryChip code={card.region} className={REGION_BADGE[card.region]} />
        ) : null}
      </div>

      {/* Centerpiece: org logo. Org logos stay visible on hidden runs
          (v0.5.1) — only ratings, buffs and rarity are secret. */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-1">
        <div className="card-texture flex h-full w-full items-center justify-center rounded-lg">
          {logoOrgId ? (
            <TeamLogo
              orgId={logoOrgId}
              seasonId={logoSeasonId}
              size={size === "sm" ? "md" : "lg"}
              // Mobile keeps the in-card logo a touch smaller so the nameplate
              // never clips after the v1.2.0 logo enlargement; desktop (md+)
              // restores the full "lg" size, so it's unchanged there (v1.2.1).
              // v2.3.1: a fluid card follows its own width, not the viewport's,
              // so a narrow column (the league's team view) never gets a crest
              // wider than the card; the caps keep every breakpoint's old size.
              className={
                fluid
                  ? size === "sm"
                    ? "!h-auto !w-[52%] aspect-square max-w-11"
                    : "!h-auto !w-[52%] aspect-square max-w-10 sm:max-w-14 md:max-w-[4.5rem]"
                  : size === "sm"
                    ? undefined
                    : "!h-10 !w-10 sm:!h-14 sm:!w-14 md:!h-[4.5rem] md:!w-[4.5rem]"
              }
            />
          ) : (
            <span className="display text-4xl font-bold text-white/15">?</span>
          )}
        </div>
      </div>

      {/* Name plate */}
      <div className="relative z-10 min-h-0">
        <p
          className={cx(
            "display truncate font-bold uppercase tracking-wide",
            size === "sm" ? "text-xs" : "text-xs md:text-sm",
            "text-ink",
          )}
        >
          {displayName}
        </p>
        <p className="mt-0.5 truncate text-[10px] text-sub">
          {isOrg
            ? showOverall
              ? card.buffLevel === "~"
                ? "No buff"
                : `${STAT_LABELS[card.buffType ?? ""] ?? ""} +${BUFF_LEVEL_VALUE[card.buffLevel ?? "~"]}`.trim()
              : "Buff hidden"
            : [card.orgName, card.seasonShort].filter(Boolean).join(" · ")}
        </p>

        {/* Bottom tag — ratings/buffs blacked out on hidden runs. min-w-0 +
            truncate keep the type·rarity pill inside the card on small sizes
            (it used to spill past the frame and clip mid-letter). */}
        <div className="mt-1.5 flex min-w-0 items-center justify-between gap-1">
          {card.kind === "coach" && card.buffType && showOverall ? (
            <Badge tone="blue" className="!block max-w-full truncate !text-[9px]">
              {/* Same clear +N notation as org cards (v1.2.2). */}
              {card.buffLevel === "~"
                ? "No buff"
                : `${STAT_LABELS[card.buffType]} +${BUFF_LEVEL_VALUE[card.buffLevel ?? "~"]}`}
            </Badge>
          ) : isNationalOrg ? (
            <Badge tone="gold" className="!block min-w-0 truncate !text-[9px]">
              {NATIONAL_UI.label}
            </Badge>
          ) : (
            <span className="text-[9px] uppercase tracking-widest text-faint">
              {hiddenBase
                ? "Hidden"
                : (card.baseRarity ?? "common") === "common"
                  ? ""
                  : RARITY_LABELS[card.baseRarity ?? ""]}
            </span>
          )}
        </div>
      </div>

      {/* Disabled overlay */}
      {disabled && disabledLabel ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-[13px] bg-black/55">
          <span className="display rotate-[-8deg] rounded border border-line-strong bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sub">
            {disabledLabel}
          </span>
        </div>
      ) : null}
    </div>
  );

  // rc.33: the NEW pill sits on the card's top edge, outside the frame (which
  // clips its overflow), so it never covers the overall or the flag.
  const newPill = newTag ? (
    <span className="pointer-events-none absolute left-1/2 top-0 z-30 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap">
      {/* Rides with the card's hover lift (the body moves up 1.5 on hover) —
          transform only. */}
      <NewTag
        className={cx(
          interactive && "transition-transform duration-200 group-hover/card:-translate-y-1.5 motion-reduce:transition-none",
        )}
      >
        {newTagText ?? DRAFT_UI.newTag}
        {/* The draft's NEW means "not owned yet": say so to screen readers. */}
        {newTagText ? null : <span className="sr-only"> · {DRAFT_UI.newTagHint}</span>}
      </NewTag>
    </span>
  ) : null;

  // Buttons are shrink-to-fit (unlike divs) — fluid must force w-full here
  // or pickable cards collapse while disabled ones render full size.
  const interactiveBody =
    onClick && !disabled ? (
      <button
        type="button"
        onClick={onClick}
        className={cx("group/card relative block focus-visible:outline-orange", fluid && "w-full")}
        aria-pressed={selected}
      >
        {body}
        {newPill}
      </button>
    ) : (
      <div className={cx("relative", fluid && "w-full")}>
        {body}
        {newPill}
      </div>
    );

  if (tiltTier === "off") return interactiveBody;
  return (
    <TiltCard intensity={tiltTier} className={fluid ? "w-full" : undefined}>
      {interactiveBody}
    </TiltCard>
  );
}
