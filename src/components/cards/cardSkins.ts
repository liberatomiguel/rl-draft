/**
 * Special-card skins (v2.4, design v8). Pure: no React, no dataset.
 *
 * A special card wears a PALETTE (colours + background art, the `.sc-p-*`
 * classes generated into src/app/cards.css with the SVGs in
 * public/cards/skins/ by scripts/build-card-skins.mjs) on a TIER (shape,
 * frame weight, border width and effects level, `.sc-t*` in globals.css).
 *
 * Palette and tier both come from the rarity (v2.4.2: the Worlds / Major /
 * Season MVP and Season Edition palettes were retired; an award is a label on
 * the card, not a different look). The rarer the card, the stronger its holo,
 * foil and polychrome (`fxLevel`).
 */

import type { SpecialCard, SpecialEffect, SpecialRarity } from "@/engine/types";

export type SkinTier = 1 | 2 | 3 | 4 | 5 | 6;
export type SkinShape = "std" | "apex" | "apex-sym";
export type SkinFrame = "minimal" | "brackets" | "chamfer" | "crown" | "royal";
/** Blend layer under the foil: holographic sheen, polychrome, or none. */
export type SkinFx = "holo" | "poly" | "foil";

export interface SkinSpec {
  palette: string;
  tier: SkinTier;
  shape: SkinShape;
  frame: SkinFrame;
  fx: SkinFx;
  /** Effects strength step (1 = Rare's foil only … 6 = Legendary, 7 = Hall of Fame).
   *  From 3 (Epic) up the card also wears a polychrome layer, stronger per step. */
  fxLevel: SkinTier | 7;
  /** The travelling border light. */
  orbit: boolean;
  /** The slow idle sway. */
  sway: boolean;
  /** Small star glints. */
  glints: number;
  /** White-gold Hall of Fame: light top, dark overall number. */
  light: boolean;
  /** Photos are transparent cutouts: the holo sits BEHIND the photo. */
  cutout: boolean;
}

type Base = Omit<SkinSpec, "palette" | "light" | "cutout"> & { light?: boolean; cutout?: boolean };

const T6: Base = { tier: 6, shape: "apex-sym", frame: "royal", fx: "holo", fxLevel: 6, orbit: true, sway: true, glints: 4 };
const T5: Base = { tier: 5, shape: "apex", frame: "crown", fx: "holo", fxLevel: 5, orbit: true, sway: true, glints: 3 };
const T5_POLY: Base = { ...T5, fx: "poly" };
const T4: Base = { tier: 4, shape: "std", frame: "chamfer", fx: "holo", fxLevel: 4, orbit: true, sway: false, glints: 2 };
const T3: Base = { tier: 3, shape: "std", frame: "chamfer", fx: "holo", fxLevel: 3, orbit: false, sway: false, glints: 2 };
const T2: Base = { tier: 2, shape: "std", frame: "brackets", fx: "holo", fxLevel: 2, orbit: false, sway: false, glints: 1 };
const T1: Base = { tier: 1, shape: "std", frame: "minimal", fx: "foil", fxLevel: 1, orbit: false, sway: false, glints: 0 };

/** Rarity → palette + tier, as the design file pairs them. */
const RARITY_SKIN: Record<SpecialRarity, SkinSpec> = {
  legendary: { ...T6, palette: "legendary", light: false, cutout: false },
  mythic: { ...T5, palette: "mythic", light: false, cutout: false },
  specialist: { ...T4, palette: "specialist", light: false, cutout: false },
  epic: { ...T3, palette: "epic", light: false, cutout: false },
  breakout: { ...T2, palette: "breakout", light: false, cutout: false },
  rare: { ...T1, palette: "rare", light: false, cutout: false },
  // v2.4.1: the Figma photos carry their own background, so no cutout layering,
  // and no light (bronze-ink) top: the corner may be photo or white-gold art, and
  // a bright overall with a dark shadow reads on both.
  hall_of_fame: { ...T6, palette: "hof", fxLevel: 7, light: false, cutout: false },
  hof_contender: { ...T6, palette: "hofc", light: false, cutout: false },
  national: { ...T5_POLY, palette: "national", light: false, cutout: false },
  wings: { ...T5_POLY, palette: "wings", light: false, cutout: false },
  // Not in the design file: the Creator wears the Wings tier in rose/violet.
  creator: { ...T5_POLY, palette: "creator", light: false, cutout: false },
  // Community: the chamfer frame without the orbit, at the epic effects step.
  community: { ...T4, palette: "community", orbit: false, fxLevel: 3, light: false, cutout: false },
  legacy: { ...T3, palette: "legacy", light: false, cutout: false },
};

export function skinOf(special: Pick<SpecialCard, "rarity"> & Partial<Pick<SpecialCard, "cardType">>): SkinSpec {
  return RARITY_SKIN[special.rarity] ?? RARITY_SKIN.rare;
}

/** Whether the card wears the polychrome layer: the FIFAe / Wings / Creator
 *  look, and every rarity from Epic up (progressive strength). */
export function hasPoly(skin: SkinSpec): boolean {
  return skin.fx === "poly" || skin.fxLevel >= 3;
}

/** The frame classes of a special card: palette, frame weight, tier, shape. */
export function skinClasses(skin: SkinSpec): string {
  return [
    "sc",
    `sc-p-${skin.palette}`,
    `sc-f-${skin.frame}`,
    `sc-t${skin.tier}`,
    `sc-fx${skin.fxLevel}`,
    skin.shape !== "std" && `sc-${skin.shape}`,
    skin.fx === "poly" && "sc-fxpoly",
    skin.light && "sc-light",
    skin.cutout && "sc-cutout",
  ]
    .filter(Boolean)
    .join(" ");
}

/** A stable 0-3 phase so a grid of cards never sways or sweeps in sync. */
export function skinPhase(id: string): 0 | 1 | 2 | 3 {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return (Math.abs(h) % 4) as 0 | 1 | 2 | 3;
}

/** Compact stat codes for the special-card buff pill (full names don't fit). */
const STAT_SHORT: Record<string, string> = {
  offense: "OFF",
  defense: "DEF",
  mechanics: "MEC",
  consistency: "CON",
  experience: "EXP",
  clutch: "CLT",
};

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
