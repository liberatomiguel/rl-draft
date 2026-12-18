/**
 * Special-card skins (v2.4, design v8). Pure: no React, no dataset.
 *
 * A special card wears a PALETTE (colours + background art, the `.sc-p-*`
 * classes generated into src/app/cards.css with the SVGs in
 * public/cards/skins/ by scripts/build-card-skins.mjs) on a TIER (shape,
 * frame weight, border width and effects level, `.sc-t*` in globals.css).
 *
 * The palette comes from the rarity, or from the card's EDITION (Worlds MVP,
 * Major MVP, Season MVP, Season Edition) when one applies; the tier always
 * comes from the rarity, so an edition recolours a card inside its own rank.
 */

import type { SpecialCard, SpecialCardType, SpecialRarity } from "@/engine/types";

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
  /** Effects strength step (1 = Rare's foil only … 6 = Legendary). */
  fxLevel: SkinTier;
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
  hall_of_fame: { ...T6, palette: "hof", light: false, cutout: false },
  hof_contender: { ...T6, palette: "hofc", light: false, cutout: false },
  national: { ...T5_POLY, palette: "national", light: false, cutout: false },
  wings: { ...T5_POLY, palette: "wings", light: false, cutout: false },
  // Not in the design file: the Creator wears the Wings tier in rose/violet.
  creator: { ...T5_POLY, palette: "creator", light: false, cutout: false },
  // Community: the chamfer frame without the orbit, at the epic effects step.
  community: { ...T4, palette: "community", orbit: false, fxLevel: 3, light: false, cutout: false },
  legacy: { ...T3, palette: "legacy", light: false, cutout: false },
};

/** Card type → edition palette (design section 3). */
const EDITION_PALETTE: Partial<Record<SpecialCardType, string>> = {
  worlds_mvp: "worlds",
  major_mvp: "major",
  tournament_mvp: "major",
  season_mvp: "season-mvp",
  season_edition: "season-ed",
};

/** Rarities an edition may recolour. The others own their look outright. */
const EDITION_RARITIES: ReadonlySet<SpecialRarity> = new Set([
  "rare",
  "breakout",
  "epic",
  "specialist",
  "mythic",
  "legendary",
]);

export function skinOf(special: Pick<SpecialCard, "rarity" | "cardType">): SkinSpec {
  const base = RARITY_SKIN[special.rarity] ?? RARITY_SKIN.rare;
  const edition = EDITION_RARITIES.has(special.rarity) ? EDITION_PALETTE[special.cardType] : undefined;
  return edition ? { ...base, palette: edition } : base;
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
