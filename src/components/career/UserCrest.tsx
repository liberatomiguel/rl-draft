"use client";

/**
 * Road to Worlds — the org crest renderer (v2).
 *
 * A crest is composed from three layers encoded in ONE string so the save
 * schema stays frozen (CareerIdentity.crestId is still a plain string):
 *
 *   crestId = "shape[:symbol[:pattern]]"
 *     "shield"              → legacy crest (base + accent + monogram)
 *     "shield:wolf"         → shape + center symbol (no monogram)
 *     "shield:wolf:stripes" → shape + clipped pattern + symbol
 *     "shield::stripes"     → shape + pattern, monogram kept
 *
 * Unknown/absent parts fall back gracefully, so legacy saves render exactly
 * as they always did. Colors stay {primary, secondary} (CareerColors).
 *
 * All geometry is hand-authored on a 64×64 grid: 14 base silhouettes,
 * 18 center symbols (~24–30px, centered ≈(32,34)), 7 clipped patterns.
 * v0.3: classic-tone palette (22 swatches — the length is load-bearing:
 * contrastingSecondaryIndex steps +5, coprime with 22) + badge/banner shapes,
 * lion/comet/anchor/trident symbols, sash/quarters patterns.
 *
 * rc.36 (UX-04, R88): six more shapes, eight more symbols (a battle car, the
 * ball, a wheel, a trophy…), four more patterns and a LAYOUT — a fourth part,
 * "shape:symbol:pattern:layout": the emblem alone (the default, omitted),
 * the emblem over the letters ("stacked") or a band carrying them ("band").
 * The new ids live in their own lists: the procedural filler crests
 * (OrgMark.proceduralCrestFor) index CREST_IDS / SYMBOL_IDS / PATTERN_IDS
 * by hash, so those three stay exactly as they were — every filler org keeps
 * its crest — and every saved id renders as it always did.
 */

import { useId } from "react";
import type { CareerColors } from "@/engine/career/types";
import { FIELD_BUILD2, LETTER_LIFT_BUILD2, PATTERNS_BUILD2, SHAPES_BUILD2, SYMBOLS_BUILD2 } from "./crest/crestBuild2";

// ---------------------------------------------------------------------------
// Catalogue ids
// ---------------------------------------------------------------------------

// Legacy procedural order (strong classics first). Ids are the contract —
// never rename; appending is always safe (parse falls back on unknowns).
// FROZEN for the procedural pool (its hash indexes this length): append new
// ids to CREST_IDS_RC36 instead.
export const CREST_IDS = [
  "shield", "badge", "banner", "crown", "hex", "circle", "diamond",
  "star", "blade", "flame", "wing", "bolt", "orbit", "wave",
] as const;
/** rc.36 (UX-04): the wizard's further shapes (never in the procedural pool). */
export const CREST_IDS_RC36 = ["heater", "notch", "squircle", "octagon", "pentagon", "arch"] as const;
/** Club-inspired silhouettes are new ids: no saved geometry is reinterpreted. */
export const CREST_IDS_CLUB = ["triangular", "roundshield", "tapered", "diamondshield", "laurel"] as const;
/** Every supported shape, including older options hidden from the picker. */
export const ALL_CREST_IDS = [...CREST_IDS, ...CREST_IDS_RC36, ...CREST_IDS_CLUB, "classic", "swiss", "seal", "kite", "oval", "horned", "plaque", "jousting", "talon", "quatrefoil", "gothic", "cog", "crowned", "slant"] as const;
/** Keep the first row; curate the following rows without changing legacy ids. */
export const WIZARD_CREST_IDS = [
  "shield", "classic", "swiss", "heater", "badge", "roundshield", "laurel", "tapered",
  "triangular", "circle", "seal", "hex", "diamond", "pentagon", "banner",
  "kite", "oval", "horned", "plaque", "jousting", "talon", "quatrefoil", "gothic", "cog", "crowned", "slant",
] as const;
export type CrestId = (typeof ALL_CREST_IDS)[number];

/** FROZEN for the procedural pool — append to SYMBOL_IDS_RC36. */
export const SYMBOL_IDS = [
  "lion", "wolf", "dragon", "phoenix", "falcon", "crown", "blade",
  "trident", "anchor", "star", "comet", "bolt", "flame", "wave",
  "rocket", "gear", "orb", "arrow",
] as const;
/** rc.36 (UX-04): the wizard's further symbols. */
export const SYMBOL_IDS_RC36 = ["car", "ball", "wheel", "trophy", "wings", "peak", "gem", "chevrons"] as const;
export const SYMBOL_IDS_CLUB = ["bull", "jaguar", "sunburst", "maltese-cross"] as const;
export const ALL_SYMBOL_IDS = [...SYMBOL_IDS, ...SYMBOL_IDS_RC36, ...SYMBOL_IDS_CLUB, "lion-head", "eagle", "ball-solid", "castle", "fleur", "sun", "cross", "southern-cross"] as const;
/** Retired picker options still render in saved crests. */
export const WIZARD_SYMBOL_IDS = [
  "lion-head", "wolf", "jaguar", "bull", "eagle", "phoenix",
  "crown", "blade", "trident", "anchor", "castle", "fleur",
  "star", "southern-cross", "sun", "cross", "bolt", "flame",
  "rocket", "ball-solid", "trophy", "gear", "orb", "gem", "wings", "arrow", "chevrons",
] as const;
export type SymbolId = (typeof ALL_SYMBOL_IDS)[number];

/** FROZEN for the procedural pool — append to PATTERN_IDS_RC36. */
export const PATTERN_IDS = [
  "stripes", "sash", "split", "quarters", "chevron", "rays", "ring",
] as const;
/** rc.36 (UX-04): the wizard's further patterns. */
export const PATTERN_IDS_RC36 = ["hoops", "halves", "cross", "border"] as const;
export const PATTERN_IDS_CLUB = ["club-hoops", "club-stripes", "tricolor", "yoke", "club-ring"] as const;
export const ALL_PATTERN_IDS = [...PATTERN_IDS, ...PATTERN_IDS_RC36, ...PATTERN_IDS_CLUB, "vee", "club-tri", "ball"] as const;
export const WIZARD_PATTERN_IDS = [
  "club-hoops", "club-stripes", "stripes", "sash", "split", "halves", "quarters",
  "tricolor", "club-tri", "yoke", "vee", "chevron", "cross", "ring", "ball", "border",
] as const;
export type PatternId = (typeof ALL_PATTERN_IDS)[number];

/**
 * rc.36 (UX-04): how the emblem and the letters sit — the emblem alone (the
 * default; the letters on a symbol-less crest, as ever), the emblem over the
 * letters, or a band across the crest carrying the letters.
 */
export const LAYOUT_IDS = ["emblem", "stacked", "band"] as const;
export type LayoutId = (typeof LAYOUT_IDS)[number];

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

/**
 * Single swatches for independent primary/secondary picks (wizard v2 +
 * procedural filler crests). v0.3: CLASSIC CLUB TONES (navies, forest,
 * burgundy, gold, ivory…) replacing the neon Tailwind brights — Miguel's
 * "tons mais clássicos". EXACTLY 22 entries: contrastingSecondaryIndex steps
 * +5 (coprime with 22) and procedural filler crests index by hash, so the
 * length is a compatibility surface — swap hexes, never the count.
 */
export const CREST_PALETTE: { id: string; hex: string }[] = [
  { id: "navy", hex: "#1f3a5f" },
  { id: "gold", hex: "#c9a227" },
  { id: "burgundy", hex: "#7f1d2d" },
  { id: "ivory", hex: "#f2efe3" },
  { id: "royal", hex: "#1d4ed8" },
  { id: "silver", hex: "#cbd5e1" },
  { id: "forest", hex: "#1d5c3a" },
  { id: "cream", hex: "#e8dfc8" },
  { id: "scarlet", hex: "#c81e2e" },
  { id: "sky", hex: "#4da3e8" },
  { id: "charcoal", hex: "#262b33" },
  { id: "amber", hex: "#d97706" },
  { id: "petrol", hex: "#155e75" },
  { id: "white", hex: "#f5f7fa" },
  { id: "plum", hex: "#6d2f6b" },
  { id: "steel", hex: "#7c8aa0" },
  { id: "wine", hex: "#5c1a2e" },
  { id: "olive", hex: "#5c6b2f" },
  { id: "indigo", hex: "#4338ca" },
  { id: "burnt-orange", hex: "#c2540a" },
  { id: "teal", hex: "#0f766e" },
  { id: "slate", hex: "#475569" },
];

/**
 * Picker-only palette, in neighbouring strong/light pairs. The procedural
 * palette above is frozen: reorganising this list never recolours old orgs.
 * Saved custom hex colours also remain untouched until a new swatch is picked.
 */
export const CREST_WIZARD_PALETTE: { id: string; hex: string }[] = [
  { id: "black", hex: "#000000" }, { id: "graphite", hex: "#737373" },
  { id: "white", hex: "#f5f7fa" }, { id: "silver", hex: "#cbd5e1" },
  { id: "navy", hex: "#17345d" }, { id: "navy-light", hex: "#82bef0" },
  { id: "azure", hex: "#1682c4" }, { id: "azure-light", hex: "#a5dcf5" },
  { id: "royal", hex: "#234fd1" }, { id: "royal-light", hex: "#abc2ff" },
  { id: "scarlet", hex: "#b51f35" }, { id: "scarlet-light", hex: "#ee8d9e" },
  { id: "burgundy", hex: "#631e38" }, { id: "burgundy-light", hex: "#c98ca2" },
  { id: "forest", hex: "#16633e" }, { id: "forest-light", hex: "#8ed3ad" },
  { id: "teal", hex: "#0d7475" }, { id: "teal-light", hex: "#83d6d0" },
  { id: "plum", hex: "#6635a5" }, { id: "plum-light", hex: "#b7a0e2" },
  { id: "burnt-orange", hex: "#c85b17" }, { id: "orange-light", hex: "#f0b281" },
  { id: "gold", hex: "#c5a12a" }, { id: "gold-light", hex: "#ead886" },
  { id: "olive", hex: "#67762d" }, { id: "olive-light", hex: "#c7d59a" },
];

export const CREST_WIZARD_KITS = [
 { id: "navy-gold", primary: "#17345d", secondary: "#c5a12a" },
 { id: "black-scarlet", primary: "#000000", secondary: "#b51f35" },
 { id: "forest-white", primary: "#16633e", secondary: "#f5f7fa" },
 { id: "sky-black", primary: "#82bef0", secondary: "#000000" },
 { id: "burgundy-forest", primary: "#631e38", secondary: "#16633e" },
 { id: "black-white", primary: "#000000", secondary: "#f5f7fa" },
 { id: "black-gold", primary: "#000000", secondary: "#c5a12a" },
 { id: "plum-gold", primary: "#6635a5", secondary: "#ead886" },
 { id: "royal-white", primary: "#234fd1", secondary: "#f5f7fa" },
 { id: "orange-black", primary: "#c85b17", secondary: "#000000" },
];

/** Legacy curated pairs — kept for old call sites; every color is in CREST_PALETTE. */
/**
 * v2.0 (R34) curated KITS — harmonious primary/secondary pairs with names,
 * the wizard's first choice (custom swatches stay one tap away). Every hex is
 * in CREST_PALETTE so crests, kits and procedural fillers share one palette.
 */
export const CREST_KITS: { id: string; primary: string; secondary: string }[] = [
  { id: "navy-gold", primary: "#1f3a5f", secondary: "#c9a227" },
  { id: "burgundy-ivory", primary: "#7f1d2d", secondary: "#f2efe3" },
  { id: "forest-cream", primary: "#1d5c3a", secondary: "#e8dfc8" },
  { id: "royal-silver", primary: "#1d4ed8", secondary: "#cbd5e1" },
  { id: "charcoal-amber", primary: "#262b33", secondary: "#d97706" },
  { id: "scarlet-ivory", primary: "#c81e2e", secondary: "#f2efe3" },
  { id: "petrol-sky", primary: "#155e75", secondary: "#4da3e8" },
  { id: "plum-silver", primary: "#6d2f6b", secondary: "#cbd5e1" },
  { id: "teal-cream", primary: "#0f766e", secondary: "#e8dfc8" },
  { id: "slate-white", primary: "#475569", secondary: "#f5f7fa" },
  { id: "indigo-gold", primary: "#4338ca", secondary: "#c9a227" },
  { id: "wine-gold", primary: "#5c1a2e", secondary: "#c9a227" },
  { id: "olive-ivory", primary: "#5c6b2f", secondary: "#f2efe3" },
  { id: "orange-charcoal", primary: "#c2540a", secondary: "#262b33" },
  { id: "white-royal", primary: "#f5f7fa", secondary: "#1d4ed8" },
  { id: "steel-scarlet", primary: "#7c8aa0", secondary: "#c81e2e" },
];

/** WCAG-ish relative luminance of a #rrggbb hex (0 = black, 1 = white). */
export function crestLuminance(hex: string): number {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return 0.5;
  const n = parseInt(m[1], 16);
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin((n >>> 16) & 255) + 0.7152 * lin((n >>> 8) & 255) + 0.0722 * lin(n & 255);
}

/**
 * Pick a secondary CREST_PALETTE index that reads against the given primary
 * index: never the same swatch, and luminance-separated enough for the symbol
 * layer to stay legible. Deterministic (no RNG) — safe for procedural crests.
 */
export function contrastingSecondaryIndex(primaryIndex: number, preferredIndex: number): number {
  const n = CREST_PALETTE.length;
  const pi = ((primaryIndex % n) + n) % n;
  let si = ((preferredIndex % n) + n) % n;
  const pLum = crestLuminance(CREST_PALETTE[pi].hex);
  for (let guard = 0; guard < n; guard++) {
    if (si !== pi && Math.abs(pLum - crestLuminance(CREST_PALETTE[si].hex)) >= 0.18) return si;
    si = (si + 5) % n; // gcd(5, 22) = 1 → visits every swatch
  }
  return si === pi ? (si + 1) % n : si;
}

// ---------------------------------------------------------------------------
// crestId encoding — "shape[:symbol[:pattern[:layout[:iconColor[:build]]]]]"
// ---------------------------------------------------------------------------

export interface CrestConfig {
  shape: CrestId;
  symbol?: SymbolId;
  pattern?: PatternId;
  /** rc.36: absent = "emblem" (every id saved before rc.36). */
  layout?: LayoutId;
  iconColor?: "primary" | "tertiary";
  /** Crest build 2 (crestBuild2.ts): centred patterns, an even margin, the symbol parted from its pattern. */
  build?: 2;
}

/** Parse any crestId string; unknown/absent parts fall back (legacy-safe). */
export function parseCrestId(raw: string): CrestConfig {
  const [s, sy, pt, ly, ic, bd] = (raw ?? "").split(":");
  const shape = (ALL_CREST_IDS as readonly string[]).includes(s) ? (s as CrestId) : "shield";
  const symbol = (ALL_SYMBOL_IDS as readonly string[]).includes(sy) ? (sy as SymbolId) : undefined;
  const pattern = (ALL_PATTERN_IDS as readonly string[]).includes(pt) ? (pt as PatternId) : undefined;
  const layout = ly && ly !== "emblem" && (LAYOUT_IDS as readonly string[]).includes(ly) ? (ly as LayoutId) : undefined;
  return { shape, symbol, pattern, layout, ...(ic === "primary" || ic === "tertiary" ? { iconColor: ic } : {}), ...(bd === "2" ? { build: 2 as const } : {}) };
}

/**
 * Compose the compact crestId string ("shield" stays "shield" — legacy-stable;
 * the default layout is never written, so every pre-rc.36 id composes as before).
 */
export function composeCrestId(cfg: {
  shape: string;
  symbol?: string | null;
  pattern?: string | null;
  layout?: string | null;
  iconColor?: "primary" | "secondary" | "tertiary";
  build?: 2;
}): string {
  if (cfg.build === 2) return [cfg.shape, cfg.symbol ?? "", cfg.pattern ?? "", cfg.layout ?? "emblem", cfg.iconColor ?? "secondary", 2].join(":");
  if (cfg.iconColor === "primary" || cfg.iconColor === "tertiary") return `${cfg.shape}:${cfg.symbol ?? ""}:${cfg.pattern ?? ""}:${cfg.layout ?? "emblem"}:${cfg.iconColor}`;
  if (cfg.layout && cfg.layout !== "emblem") return `${cfg.shape}:${cfg.symbol ?? ""}:${cfg.pattern ?? ""}:${cfg.layout}`;
  if (cfg.pattern) return `${cfg.shape}:${cfg.symbol ?? ""}:${cfg.pattern}`;
  if (cfg.symbol) return `${cfg.shape}:${cfg.symbol}`;
  return cfg.shape;
}

// ---------------------------------------------------------------------------
// Geometry — base silhouettes (64×64, primary fill)
// ---------------------------------------------------------------------------

const SIZE: Record<"xs" | "sm" | "md" | "lg" | "xl", number> = {
  xs: 20, sm: 28, md: 40, lg: 64, xl: 112,
};

/** Base silhouette per crest id (drawn in a 64x64 box, primary fill). */
const BASE_PATH: Record<CrestId, string> = {
  ...SHAPES_BUILD2,
  shield: "M32 4 L56 12 V32 C56 46 46 56 32 60 C18 56 8 46 8 32 V12 Z",
  hex: "M32 4 L54 17 V47 L32 60 L10 47 V17 Z",
  circle: "M32 6 A26 26 0 1 1 31.99 6 Z",
  diamond: "M32 4 L58 32 L32 60 L6 32 Z",
  wing: "M6 44 C14 20 34 8 58 10 C50 22 46 26 44 34 C36 34 24 38 6 44 Z M14 50 C26 44 36 42 46 40 C42 48 34 54 20 56 Z",
  bolt: "M36 4 L14 36 H28 L24 60 L50 26 H34 Z",
  star: "M32 4 L39 24 H60 L43 36 L49 58 L32 45 L15 58 L21 36 L4 24 H25 Z",
  flame: "M32 4 C40 16 50 22 50 38 A18 18 0 0 1 14 38 C14 28 20 24 22 16 C26 22 28 24 32 24 C30 16 30 10 32 4 Z",
  orbit: "M32 6 A26 26 0 1 1 31.99 6 Z M32 18 A14 14 0 1 0 32.01 18 Z",
  blade: "M20 4 L44 4 L54 32 L44 60 L20 60 L10 32 Z",
  crown: "M8 22 L20 32 L32 12 L44 32 L56 22 L52 48 H12 Z",
  wave: "M6 40 C14 28 22 28 30 36 C38 44 46 44 58 32 L58 48 C46 58 34 58 26 50 C18 42 12 44 6 52 Z",
  // v0.3 — the classic football-club badge (rounded top, tapered bottom).
  badge:
    "M14 6 H50 A6 6 0 0 1 56 12 V36 C56 49 46 57 32 60 C18 57 8 49 8 36 V12 A6 6 0 0 1 14 6 Z",
  // v0.3 — hanging pennant banner with a swallowtail bottom.
  banner: "M14 4 H50 V54 L32 45 L14 54 Z",
  // rc.36 (UX-04) — the classic heater: flat top, straight flanks, a long curve to the point.
  heater: "M8 6 H56 V22 C56 40 46 53 32 60 C18 53 8 40 8 22 Z",
  // rc.36 — a heraldic shield with a notched top.
  notch: "M8 6 H22 L26 11 H38 L42 6 H56 V30 C56 46 45 56 32 60 C19 56 8 46 8 30 Z",
  // rc.36 — the modern esports tile (a squircle).
  squircle: "M32 5 C52 5 59 12 59 32 C59 52 52 59 32 59 C12 59 5 52 5 32 C5 12 12 5 32 5 Z",
  // rc.36 — octagon.
  octagon: "M22 5 H42 L59 22 V42 L42 59 H22 L5 42 V22 Z",
  // rc.36 — pentagon, point up.
  pentagon: "M32 4 L59 24 L49 59 H15 L5 24 Z",
  // rc.36 — the arch (a domed top on a flat base).
  arch: "M8 59 V30 A24 24 0 0 1 56 30 V59 Z",
  // Original club silhouettes: broad triangle, rounded shield, slim taper,
  // shouldered diamond and scalloped shield. No licensed club marks.
  triangular: "M5 7 H59 V20 L32 60 L5 20 Z",
  roundshield: "M9 12 Q32 0 55 12 V34 C55 49 45 59 32 60 C19 59 9 49 9 34 Z",
  tapered: "M12 5 H52 L49 33 Q46 52 32 61 Q18 52 15 33 Z",
  diamondshield: "M17 5 H47 L58 20 L50 44 L32 60 L14 44 L6 20 Z",
  laurel: "M10 7 Q20 11 32 5 Q44 11 54 7 L57 20 L53 29 L55 39 Q49 54 32 60 Q15 54 9 39 L11 29 L7 20 Z",
};

/** Legacy accent detail (secondary fill) — rendered ONLY on symbol-less, pattern-less crests. */
const ACCENT_PATH: Partial<Record<CrestId, string>> = {
  shield: "M32 10 L50 16 V31 C50 42 42 50 32 53 V10 Z",
  hex: "M32 10 L48 20 V44 L32 53 Z",
  circle: "M32 12 A20 20 0 0 1 52 32 L32 32 Z",
  diamond: "M32 12 L52 32 L32 52 Z",
  wing: "M24 30 C32 20 42 16 52 14 C46 22 44 26 42 32 C36 32 30 32 24 30 Z",
  bolt: "M33 10 L22 32 H30 L28 46 L41 28 H32 Z",
  star: "M32 14 L37 27 H50 L39 35 L43 49 L32 41 Z",
  flame: "M32 16 C36 24 42 28 42 38 A10 10 0 0 1 32 48 Z",
  orbit: "M46 14 A6 6 0 1 1 45.9 14 Z",
  blade: "M24 10 L40 10 L47 32 L40 54 L32 54 L40 32 Z",
  crown: "M32 20 L40 34 L48 27 L45 44 H32 Z",
  wave: "M6 48 C14 40 20 40 26 46 C34 52 44 52 58 42 L58 48 C46 58 34 58 26 50 C18 42 12 44 6 52 Z",
  badge: "M32 12 L50 12 V36 C50 46 43 52 32 55 Z",
  banner: "M32 10 L44 10 V45 L32 40 Z",
  heater: "M32 12 L50 12 V23 C50 37 43 48 32 54 Z",
  notch: "M32 15 H39 L42 12 H50 V30 C50 42 43 50 32 54 Z",
  squircle: "M32 11 C47 11 53 17 53 32 C53 47 47 53 32 53 Z",
  octagon: "M32 11 H40 L53 24 V40 L40 53 H32 Z",
  pentagon: "M32 11 L52 26 L45 53 H32 Z",
  arch: "M32 12 A18 18 0 0 1 50 30 V53 H32 Z",
  triangular: "M32 13 H52 V19 L32 49 Z",
  roundshield: "M32 11 Q43 11 49 16 V34 Q49 48 32 54 Z",
  tapered: "M32 11 H45 L43 32 Q41 46 32 53 Z",
  diamondshield: "M32 11 H44 L51 21 L45 41 L32 52 Z",
  laurel: "M32 12 Q42 17 49 14 L50 21 L47 29 L49 38 Q44 48 32 54 Z",
};

// ---------------------------------------------------------------------------
// Geometry — center symbols
// ---------------------------------------------------------------------------

/**
 * Hand-authored center emblems. Each entry is a list of path `d` strings
 * (rendered as separate <path fillRule="evenodd">, so subpath holes work and
 * overlapping groups just paint over each other). Drawn for the 64×64 grid,
 * centered ≈(32,34), ~24–30px tall — strong silhouettes, readable at 20px.
 */
const SYMBOL_PATHS: Record<SymbolId, readonly string[]> = {
  ...SYMBOLS_BUILD2,
  "maltese-cross": ["M23 17L32 22L41 17L37 29L49 25L44 34L49 43L37 39L41 51L32 46L23 51L27 39L15 43L20 34L15 25L27 29Z"],
  // Upright rocket: nose cone + window hole, side fins, exhaust flick.
  rocket: [
    "M32 16.5 C36.6 20.8 38.6 26.2 38.6 32.4 L38.6 41 L25.4 41 L25.4 32.4 C25.4 26.2 27.4 20.8 32 16.5 Z " +
      "M32 25.2 A3.4 3.4 0 1 1 31.99 25.2 Z " +
      "M25.4 33.5 L18.6 44.5 L25.4 42.7 Z " +
      "M38.6 33.5 L45.4 44.5 L38.6 42.7 Z " +
      "M28.6 43.2 L32 49.5 L35.4 43.2 L32 45.1 Z",
  ],
  // Front-facing angular wolf mask, ears up, eye notches cut out.
  wolf: ["M18 17 L28 23 L36 23 L46 17 L43 36 L38 46 L32 51 L26 46 L21 36 Z M23 28 L29 31 L25 34 Z M41 28 L35 31 L39 34 Z M28 39 L36 39 L32 44 Z"],
  // Dragon head in profile (facing right): swept horn, snout, jaw barbs.
  dragon: [
    "M23.5 18.5 C29.8 18.7 34.2 21.8 36.2 26.2 L46.5 30.2 L38.2 32.6 L45 39.2 L35 36.8 L31.6 45.5 L28.8 37.8 L20.5 41 " +
      "C19.6 35 21 29.8 25 27 C26.2 23.8 25.4 20.8 23.5 18.5 Z " +
      "M31.2 27.6 L35.4 29.2 L31.6 31.4 Z",
  ],
  // Rising fire-bird: two up-swept crescent wings, head orb, leaf body.
  phoenix: [
    "M16 19.5 C24 22.5 29.2 29.5 30.2 40.5 C25 37.2 20.4 33 18.3 27.2 C17.2 24.4 16.3 22 16 19.5 Z " +
      "M48 19.5 C40 22.5 34.8 29.5 33.8 40.5 C39 37.2 43.6 33 45.7 27.2 C46.8 24.4 47.7 22 48 19.5 Z " +
      "M32 17.6 A3 3 0 1 1 31.99 17.6 Z",
    "M32 23.5 C34.6 27.8 35.8 32 35.8 36.6 C35.8 41.6 34.4 45.4 32 49.5 C29.6 45.4 28.2 41.6 28.2 36.6 C28.2 32 29.4 27.8 32 23.5 Z",
  ],
  // Sword point-up: blade, crossguard, grip; pommel painted over the grip.
  blade: [
    "M32 15 L35.4 21 L35.4 40.5 L28.6 40.5 L28.6 21 Z " +
      "M23.4 40.5 L40.6 40.5 L40.6 43.6 L23.4 43.6 Z " +
      "M30.2 43.6 L33.8 43.6 L33.8 47 L30.2 47 Z",
    "M32 46.4 A2.2 2.2 0 1 1 31.99 46.4 Z",
  ],
  // Three-point crown over a band.
  crown: [
    "M19.5 23 L26.5 31.5 L32 21.5 L37.5 31.5 L44.5 23 L42.4 39.5 L21.6 39.5 Z " +
      "M21.6 41.7 L42.4 41.7 L42.4 45 L21.6 45 Z",
  ],
  // Five-point star (outer r 14.5 / inner r 5.8, center 32,33).
  star: [
    "M32 18.5 L35.4 28.3 L45.8 28.5 L37.5 34.8 L40.5 44.7 L32 38.8 L23.5 44.7 L26.5 34.8 L18.2 28.5 L28.6 28.3 Z",
  ],
  // Lightning strike.
  bolt: ["M35.5 15.5 L21.5 35.5 L29.7 35.5 L27 49.5 L42.5 28.8 L33.7 28.8 Z"],
  // Twin-tongue flame with an inner ember hole.
  flame: [
    "M32 16.5 C36.4 22.4 41.2 26.4 41.2 34.4 A9.2 9.2 0 0 1 22.8 34.4 C22.8 29.2 25.6 26 27.2 21.4 C29 24.6 30.4 26 32.4 26.6 C31.2 22.8 31.2 19.6 32 16.5 Z " +
      "M32 30 C34 33 36 34.5 36 37.6 A4 4 0 0 1 28 37.6 C28 34.8 30.4 33.2 32 30 Z",
  ],
  // Curling breaker wave.
  wave: [
    "M17.5 42.5 C17.5 30.5 25.5 22.5 38 22.5 C34 25.6 32.2 28.8 32.8 32.8 C36.4 29.2 42.6 30 45.8 34 C41.6 33.4 38.8 35 37.6 38.8 C35 45.6 26.6 48.4 17.5 42.5 Z",
  ],
  // 8-tooth gear with hub hole (outer 15 / valley 10.8 / hub 4.6, center 32,33).
  gear: [
    "M29.1 18.3 L34.9 18.3 L35.2 22.7 L37.1 23.5 L40.4 20.6 L44.4 24.6 L41.5 27.9 L42.3 29.8 L46.7 30.1 L46.7 35.9 L42.3 36.2 " +
      "L41.5 38.1 L44.4 41.4 L40.4 45.4 L37.1 42.5 L35.2 43.3 L34.9 47.7 L29.1 47.7 L28.8 43.3 L26.9 42.5 L23.6 45.4 L19.6 41.4 " +
      "L22.5 38.1 L21.7 36.2 L17.3 35.9 L17.3 30.1 L21.7 29.8 L22.5 27.9 L19.6 24.6 L23.6 20.6 L26.9 23.5 L28.8 22.7 Z " +
      "M32 28.4 A4.6 4.6 0 1 1 31.99 28.4 Z",
  ],
  // Falcon head in profile (facing right): hooked beak, eye cut, cheek sweep.
  falcon: [
    "M23.5 21 C33 17.5 41.5 21.5 44 29 L47.5 32.5 L43.2 33.6 C43.6 39.4 39.8 44.8 32.5 47.5 C35.2 43.2 35.8 39.4 33.6 36.2 " +
      "C26.8 35.8 22.8 31.2 23.5 21 Z " +
      "M34.6 24.4 A2 2 0 1 1 34.59 24.4 Z",
  ],
  // Ringed planet: disc + tilted orbit band (annulus, painted over the disc).
  orb: [
    "M32 22.5 A10.5 10.5 0 1 1 31.99 22.5 Z",
    "M49.1 27.4 A18 6.2 -18 1 1 14.9 38.6 A18 6.2 -18 1 1 49.1 27.4 Z " +
      "M45.9 28.5 A14.6 3.4 -18 1 1 18.1 37.5 A14.6 3.4 -18 1 1 45.9 28.5 Z",
  ],
  // Bold ascent arrow.
  arrow: ["M32 15.5 L45 31 L37.6 31 L37.6 47 L26.4 47 L26.4 31 L19 31 Z"],
  // v0.3 — heraldic lion: 8-lobe mane ring (face hole) + eyes and muzzle.
  lion: [
    "M32 18.5 C36 18.5 38.2 20.6 41.6 21.2 C43.2 24.2 46.6 25.2 46.8 28.8 C48.8 31.4 48.8 36.6 46.8 39.2 C46.6 42.8 43.2 43.8 41.6 46.8 " +
      "C38.2 47.4 36 49.5 32 49.5 C28 49.5 25.8 47.4 22.4 46.8 C20.8 43.8 17.4 42.8 17.2 39.2 C15.2 36.6 15.2 31.4 17.2 28.8 " +
      "C17.4 25.2 20.8 24.2 22.4 21.2 C25.8 20.6 28 18.5 32 18.5 Z " +
      "M32 25.5 A8.5 8.5 0 1 0 32.01 25.5 Z",
    "M28.9 31 A1.9 1.9 0 1 1 28.89 31 Z M37 31 A1.9 1.9 0 1 1 36.99 31 Z " +
      "M32 34.8 L28.4 38.2 C29.6 40.6 34.4 40.6 35.6 38.2 Z",
  ],
  // v0.3 — comet: head disc low-right, tail wedges sweeping to upper-left.
  comet: [
    "M38.2 31 A7.2 7.2 0 1 1 38.19 31 Z",
    "M31.8 33.8 L14.5 22 L27.9 37.2 Z M35 29.8 L22.5 13.8 L31.7 32 Z M42.2 30 L38.8 14.5 L37.5 30.3 Z",
  ],
  // v0.3 — anchor: ring, shank + stock, curved flukes.
  anchor: [
    "M32 13.4 A4.6 4.6 0 1 1 31.99 13.4 Z M32 15.8 A2.2 2.2 0 1 0 32.01 15.8 Z",
    "M30.4 22.4 L33.6 22.4 L33.6 44.5 L30.4 44.5 Z M24 26.8 L40 26.8 L40 29.8 L24 29.8 Z",
    "M32 49.5 C24.6 49 19.6 44.6 18 37.6 L23 40.6 L22.2 34.8 C24.9 40 27.7 43 30.4 43.9 L33.6 43.9 C36.3 43 39.1 40 41.8 34.8 " +
      "L41 40.6 L46 37.6 C44.4 44.6 39.4 49 32 49.5 Z",
  ],
  // rc.36 (UX-04) — a battle car in profile (facing right): body with a window cut, two wheels with hubs.
  car: [
    "M11 39.5 C11 36.6 12.8 34.6 15.6 33.8 L23.4 28.2 C25.2 26.9 27.3 26.3 29.6 26.3 L38.4 26.3 C40.8 26.3 42.8 27.3 44.3 29.1 L47.2 32.6 L51.6 33.4 C54.2 33.9 55.8 35.9 55.8 38.4 L55.8 41 L11 41 Z " +
      "M26.6 31.6 L30.6 28.8 L37.6 28.8 L40.6 32.4 Z",
    "M21 36.4 A5.6 5.6 0 1 1 20.99 36.4 Z M21 39.8 A2.2 2.2 0 1 0 21.01 39.8 Z " +
      "M46.4 36.4 A5.6 5.6 0 1 1 46.39 36.4 Z M46.4 39.8 A2.2 2.2 0 1 0 46.41 39.8 Z",
  ],
  // rc.36 — the ball: a ring, a pentagon panel and five seams.
  ball: [
    "M32 20.5 A13.5 13.5 0 1 1 31.99 20.5 Z M32 23.2 A10.8 10.8 0 1 0 32.01 23.2 Z",
    "M32 28.6 L37.2 32.4 L35.2 38.5 L28.8 38.5 L26.8 32.4 Z " +
      "M31 23.2 H33 V29.3 H31 Z " +
      "M36.7 31.5 L42.6 29.7 L43.2 31.6 L37.3 33.4 Z " +
      "M34.9 37.5 L38.6 42.5 L37 43.7 L33.3 38.7 Z " +
      "M29.1 37.5 L30.7 38.7 L27 43.7 L25.4 42.5 Z " +
      "M27.3 31.5 L26.7 33.4 L20.8 31.6 L21.4 29.7 Z",
  ],
  // rc.36 — a wheel: rim, six spokes, the hub.
  wheel: [
    "M32 20.5 A13.5 13.5 0 1 1 31.99 20.5 Z M32 23.6 A10.4 10.4 0 1 0 32.01 23.6 Z",
    "M22 32.6 H42 V35.4 H22 Z " +
      "M35.79 43.36 L37.21 41.96 L28.21 24.64 L26.79 26.04 Z " +
      "M25.79 41.96 L28.21 43.36 L38.21 26.04 L35.79 24.64 Z",
    "M32 29.6 A4.4 4.4 0 1 1 31.99 29.6 Z",
  ],
  // rc.36 — a trophy: the cup with its handles, the stem, the base.
  trophy: [
    "M23 18.5 H41 V27 C41 33 37.2 37 32 37 C26.8 37 23 33 23 27 Z " +
      "M23 20.6 H19.2 C17 20.6 15.8 22.2 15.8 24.4 C15.8 27.9 18.9 30.2 23.2 30.6 V28 C20.4 27.6 18.6 26.4 18.6 24.6 C18.6 23.8 19 23.4 19.8 23.4 H23 Z " +
      "M41 20.6 H44.8 C47 20.6 48.2 22.2 48.2 24.4 C48.2 27.9 45.1 30.2 40.8 30.6 V28 C43.6 27.6 45.4 26.4 45.4 24.6 C45.4 23.8 45 23.4 44.2 23.4 H41 Z",
    "M30 36.4 H34 V43 H30 Z M23.5 43 H40.5 V47.6 H23.5 Z",
  ],
  // rc.36 — wings spread around a gem.
  wings: [
    "M30.6 30.2 C25.2 22.6 17.2 20.4 10.6 22 C13.6 23.8 14.8 25.8 15 27.8 C12.2 28.4 10.2 30 9.2 32.2 C13 32 15.2 33 16.4 34.4 C14.4 35.6 13.2 37.2 13.2 39.4 C19.2 37.4 26 36.4 30.6 38.4 Z " +
      "M33.4 30.2 C38.8 22.6 46.8 20.4 53.4 22 C50.4 23.8 49.2 25.8 49 27.8 C51.8 28.4 53.8 30 54.8 32.2 C51 32 48.8 33 47.6 34.4 C49.6 35.6 50.8 37.2 50.8 39.4 C44.8 37.4 38 36.4 33.4 38.4 Z",
    "M32 26.6 L35.2 33.4 L32 41.2 L28.8 33.4 Z",
  ],
  // rc.36 — a peak: two summits, a snowcap cut into the tall one.
  peak: [
    "M11.5 46.5 L25.5 25 L31.5 33 L38.5 21.5 L52.5 46.5 Z " +
      "M38.5 21.5 L43 29 L40.2 27.6 L38 30.4 L35.6 28.2 L34.2 29 Z",
  ],
  // rc.36 — a cut gem: the girdle and a pavilion facet cut out.
  gem: [
    "M21 26.5 L27 19 H37 L43 26.5 L32 47.5 Z " +
      "M22.6 26.2 H41.4 L40.4 28 H23.6 Z " +
      "M30 30 H34 L32 41 Z",
  ],
  // rc.36 — three rising chevrons (a rank climb).
  chevrons: [
    "M20 26.5 L32 17.5 L44 26.5 V31.5 L32 22.5 L20 31.5 Z " +
      "M20 35.5 L32 26.5 L44 35.5 V40.5 L32 31.5 L20 40.5 Z " +
      "M20 44.5 L32 35.5 L44 44.5 V49.5 L32 40.5 L20 49.5 Z",
  ],
  // Club mascots: angular silhouettes with negative-space eyes/details.
  bull: [
    "M21 25 C14 25 12 19 13 14 L20 19 L25 20 L32 18 L39 20 L44 19 L51 14 C52 19 50 25 43 25 L43 36 L38 46 L26 46 L21 36 Z M24 29 L29 31 L25 33 Z M40 29 L35 31 L39 33 Z M28 39 H36 V42 H28 Z",
  ],
  jaguar: [
    "M17 26 L18 17 L27 22 L32 20 L37 22 L46 17 L47 26 L45 37 L38 46 L32 49 L26 46 L19 37 Z M22 29 L29 31 L25 34 Z M42 29 L35 31 L39 34 Z M28 37 H36 L32 41 Z M25 42 L32 44 L39 42 L36 47 H28 Z",
    "M23 24 L25 25 L24 27 L22 26 Z M39 24 L41 25 L40 27 L38 26 Z",
  ],
  sunburst: [
    "M32 13 L35 22 L41 17 L41 27 L50 26 L44 34 L51 40 L41 42 L42 51 L34 46 L28 54 L26 44 L17 47 L20 38 L12 34 L21 30 L17 22 L27 24 Z M32 27 A7 7 0 1 0 32.01 27 Z",
  ],
  // v0.3 — trident: three prongs over a crossbar, shaft down.
  trident: [
    "M32 13.5 L36.2 20.5 L33.6 20.5 L33.6 32 L30.4 32 L30.4 20.5 L27.8 20.5 Z " +
      "M22.5 17.5 L26.3 23.8 L24.1 23.8 L24.1 32 L20.9 32 L20.9 23.8 L18.7 23.8 Z " +
      "M41.5 17.5 L45.3 23.8 L43.1 23.8 L43.1 32 L39.9 32 L39.9 23.8 L37.7 23.8 Z " +
      "M20.9 32 L43.1 32 L43.1 35 L20.9 35 Z " +
      "M30.4 35 L33.6 35 L33.6 49.5 L30.4 49.5 Z",
  ],
};

/**
 * Per-shape symbol fit (scale + center) so emblems sit inside narrow or
 * off-center silhouettes (bolt, wing, wave…) instead of spilling out.
 * Symbols are authored around (32,34); the transform re-centers to (cx,cy).
 */
const SYMBOL_FIT: Record<CrestId, { s: number; cx: number; cy: number }> = {
  classic: { s: 0.82, cx: 32, cy: 31.5 },
  swiss: { s: 0.82, cx: 32, cy: 32 },
  seal: { s: 0.8, cx: 32, cy: 32 },
  kite: { s: 0.74, cx: 32, cy: 28 },
  oval: { s: 0.76, cx: 32, cy: 32 },
  horned: { s: 0.8, cx: 32, cy: 33 },
  plaque: { s: 0.8, cx: 32, cy: 32 },
  jousting: { s: 0.76, cx: 32, cy: 33 },
  talon: { s: 0.76, cx: 32, cy: 31 },
  quatrefoil: { s: 0.68, cx: 32, cy: 32 },
  gothic: { s: 0.82, cx: 32, cy: 35 },
  cog: { s: 0.72, cx: 32, cy: 32 },
  crowned: { s: 0.78, cx: 32, cy: 34 },
  slant: { s: 0.72, cx: 32, cy: 32 },
  shield: { s: 0.82, cx: 32, cy: 31.5 },
  hex: { s: 0.85, cx: 32, cy: 32.5 },
  circle: { s: 0.8, cx: 32, cy: 32.5 },
  diamond: { s: 0.76, cx: 32, cy: 32.5 },
  wing: { s: 0.6, cx: 31, cy: 31 },
  bolt: { s: 0.6, cx: 32, cy: 32 },
  star: { s: 0.56, cx: 32, cy: 33.5 },
  flame: { s: 0.66, cx: 32, cy: 38 },
  orbit: { s: 0.6, cx: 32, cy: 32.5 },
  blade: { s: 0.8, cx: 32, cy: 32.5 },
  crown: { s: 0.62, cx: 32, cy: 34.5 },
  wave: { s: 0.6, cx: 32, cy: 42 },
  badge: { s: 0.82, cx: 32, cy: 31.5 },
  banner: { s: 0.7, cx: 32, cy: 28.5 },
  heater: { s: 0.8, cx: 32, cy: 29.5 },
  notch: { s: 0.78, cx: 32, cy: 32.5 },
  squircle: { s: 0.86, cx: 32, cy: 32.5 },
  octagon: { s: 0.84, cx: 32, cy: 32.5 },
  pentagon: { s: 0.78, cx: 32, cy: 35 },
  arch: { s: 0.82, cx: 32, cy: 35 },
  triangular: { s: 0.66, cx: 32, cy: 28 },
  roundshield: { s: 0.82, cx: 32, cy: 32 },
  tapered: { s: 0.73, cx: 32, cy: 29 },
  diamondshield: { s: 0.77, cx: 32, cy: 30 },
  laurel: { s: 0.79, cx: 32, cy: 32 },
};

// ---------------------------------------------------------------------------
// Geometry — patterns (clipped to the base silhouette, secondary fill)
// ---------------------------------------------------------------------------

/**
 * One path per pattern (evenodd), oversized past the 64×64 box — the base
 * shape clipPath crops them. Rays use explicit wedge paths (the project's
 * conic-gradient pitfall: plain conic segments do not repeat).
 */
const PATTERN_DEFS: Record<PatternId, string> = {
  // Three rising diagonal bands.
  stripes:
    "M24 -20 L-20 24 L-20 38 L38 -20 Z " +
    "M50 -20 L-20 50 L-20 64 L64 -20 Z " +
    "M76 -20 L-20 76 L-20 90 L90 -20 Z",
  // Diagonal half fill (lower-right).
  split: "M-2 66 L66 -2 L66 66 Z",
  // Two stacked chevron bands pointing up.
  chevron:
    "M-4 34 L32 16 L68 34 L68 45 L32 27 L-4 45 Z " +
    "M-4 56 L32 38 L68 56 L68 67 L32 49 L-4 67 Z",
  // Pinwheel of four 45° wedges from center (explicit wedges, not conic).
  rays:
    "M32 32 L-38 32 L-17.5 -17.5 Z " +
    "M32 32 L32 -38 L81.5 -17.5 Z " +
    "M32 32 L102 32 L81.5 81.5 Z " +
    "M32 32 L32 102 L-17.5 81.5 Z",
  // Annulus ring around center.
  ring: "M32 11 A21 21 0 1 1 31.99 11 Z M32 18 A14 14 0 1 1 31.99 18 Z",
  // One thick heraldic sash (top-right → bottom-left).
  sash: "M64 -12 L76 0 L0 76 L-12 64 Z",
  // v0.3 — quartered field (two opposite quarters filled).
  quarters: "M-2 -2 H32 V32 H-2 Z M32 32 H66 V66 H32 Z",
  // rc.36 (UX-04) — three horizontal hoops.
  hoops: "M-2 13 H66 V21 H-2 Z M-2 29 H66 V37 H-2 Z M-2 45 H66 V53 H-2 Z",
  // rc.36 — a vertical half.
  halves: "M32 -2 H66 V66 H32 Z",
  // rc.36 — a centred cross.
  cross: "M27 -2 H37 V66 H27 Z M-2 27 H66 V37 H-2 Z",
  // rc.36 — "border" is drawn as a thick inner outline of the shape itself (the renderer).
  border: "",
  vee: PATTERNS_BUILD2.vee,
  "club-tri": PATTERNS_BUILD2["club-tri"],
  ball: PATTERNS_BUILD2.ball,
  // Strong fields use secondary colour, with a third field only for tricolor/yoke.
  "club-hoops": "M-2 10 H66 V20 H-2 Z M-2 30 H66 V40 H-2 Z M-2 50 H66 V60 H-2 Z",
  "club-stripes": "M8 -2 H16 V66 H8 Z M24 -2 H32 V66 H24 Z M40 -2 H48 V66 H40 Z M56 -2 H64 V66 H56 Z",
  tricolor: "M42 -2 H66 V66 H42 Z",
  yoke: "M32 21 H66 V66 H32 Z",
  "club-ring": "M-2 22 Q32 39 66 22 V34 Q32 51 -2 34 Z",
};

// ---------------------------------------------------------------------------
// Renderer
// ---------------------------------------------------------------------------

const DARK_INK = "rgba(5,8,15,0.88)";
const LIGHT_INK = "rgba(245,248,255,0.92)";
/** Opaque neutral field for new club patterns; legacy text ink stays unchanged. */
const CLUB_TRIM = "#f5f7fa";
/** Primaries darker than this get a light monogram (dark ink vanished on them). */
const INK_LUMINANCE_THRESHOLD = 0.16;
/** rc.36 (UX-04): the stacked / band letters need this many pixels to read (smaller: the emblem alone). */
const LAYOUT_LETTERS_MIN_PX = 40;
/** Build 2: a touch more symbol, the pattern's distance from the edge, the gap that parts the symbol from it. */
const BUILD2_SYMBOL = 1.14;
const BUILD2_MARGIN = 4;
const BUILD2_GAP = 4;
/** The ball pattern brings its own inner line, so its base-colour edge is thinner. */
const BALL_MARGIN = 2.4;
/** rc.36: the emblem's size and rise when it shares the crest with the letters. */
const LAYOUT_SYMBOL_SCALE = 0.82;
const LAYOUT_SYMBOL_LIFT = 8;

/** The "ball" pattern: two mirrored sets of panels around the belt, and the third colour's thin line inside the edge. */
function BallPanels({ accent, trim, outline }: { accent: string; trim: string; outline: string }) {
  const half = (
    <>
      <path d="M32 -35.2A30 30 0 1 1 31.99 -35.2Z" fill={accent} stroke={trim} strokeWidth={1.8} />
      <path d="M27.4 2Q22.4 13 23.8 23.7A30 30 0 0 0 40.2 23.7Q41.6 13 36.6 2Z" fill={trim} />
      <path d="M19 4Q32 22.5 45 4Z" fill={accent} stroke={trim} strokeWidth={1.8} />
    </>
  );
  return (
    <>
      {half}
      <g transform="translate(0 64) scale(1 -1)">{half}</g>
      <path d={outline} fill="none" stroke={trim} strokeWidth={(BALL_MARGIN + 1.4) * 2} />
    </>
  );
}

export function UserCrest({
  crestId,
  colors: picked,
  abbrev,
  size = "md",
  className,
}: {
  crestId: string;
  colors: CareerColors;
  abbrev?: string;
  size?: keyof typeof SIZE;
  className?: string;
}) {
  const uid = useId();
  const { shape, symbol, pattern, layout = "emblem", iconColor, build } = parseCrestId(crestId);
  // The old ball is known by its panels: they wear the main colour, the belt and the ring the second one.
  const panelled = build === 2 && pattern === "ball";
  const colors = panelled ? { ...picked, primary: picked.secondary, secondary: picked.primary } : picked;
  const px = SIZE[size];
  // rc.36 (UX-04): stacked / band letters only where they read (the band itself always shows).
  const layoutLetters = Boolean(abbrev) && px >= LAYOUT_LETTERS_MIN_PX;
  const stacked = layout === "stacked" && Boolean(symbol) && layoutLetters;
  const band = layout === "band";
  // Symbol crests drop the monogram at every size — the emblem IS the mark.
  const showTag = Boolean(abbrev) && px >= 28 && !symbol && !band;
  // Letters over a pattern stand in the base colour; the chief and the belt already are that colour.
  const parted = build && pattern && pattern !== "club-tri" && pattern !== "ball";
  const legacy = !symbol && !pattern && !band && !build;
  const trim = colors.tertiary ?? CLUB_TRIM;
  const clipId = `crest-clip-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const centerColor = build ? colors.primary : pattern === "tricolor" ? trim : pattern === "club-ring" || pattern === "club-stripes" ? colors.secondary : colors.primary;
  const ink = crestLuminance(centerColor) >= INK_LUMINANCE_THRESHOLD ? DARK_INK : LIGHT_INK;
  const bandInk = crestLuminance(colors.secondary) >= INK_LUMINANCE_THRESHOLD ? DARK_INK : LIGHT_INK;
  const fit = build && !pattern ? { ...SYMBOL_FIT[shape], s: SYMBOL_FIT[shape].s * BUILD2_SYMBOL } : SYMBOL_FIT[shape];
  // The emblem shrinks and rises to make room for the letters / the band.
  const lifted = stacked || (band && Boolean(symbol));
  const letterLift = build ? (LETTER_LIFT_BUILD2[shape] ?? 0) : 0;
  const symbolScale = lifted ? fit.s * LAYOUT_SYMBOL_SCALE * (letterLift >= 3 ? 0.84 : 1) : fit.s;
  const symbolY = lifted ? fit.cy - LAYOUT_SYMBOL_LIFT - letterLift / 4 : fit.cy;
  const symbolTransform = `translate(${fit.cx} ${symbolY}) scale(${symbolScale}) translate(-32 -34)`;
  const bandHeight = build && !symbol ? 17 : 13;
  const bandY = fit.cy + (symbol ? 8 - letterLift : build ? -8.5 : -6);
  const field = FIELD_BUILD2[shape] ?? BASE_PATH[shape];
  const letters = abbrev ?? "";
  const letterSize = letters.length > 3 ? 9 : 10.5;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label={abbrev ? `${abbrev} crest` : "Org crest"}
    >
      {pattern || band ? (
        <defs>
          <clipPath id={clipId}>
            <path d={field} transform={build ? undefined : "translate(32 32) scale(.88) translate(-32 -32)"} />
          </clipPath>
        </defs>
      ) : null}

      {/* 1 — base silhouette */}
      <path d={BASE_PATH[shape]} fill={colors.primary} opacity={build ? 1 : 0.92} />

      {/* 2 — pattern, clipped inside the base (rc.36 "border": a thick inner outline) */}
      {pattern ? (
        <g clipPath={`url(#${clipId})`}>
          {pattern === "border" ? <path d={field} fill="none" stroke={colors.secondary} strokeWidth={build ? (BUILD2_MARGIN + 2.6) * 2 : 7} /> :
            <path d={(build && PATTERNS_BUILD2[pattern]) || PATTERN_DEFS[pattern]} fill={colors.secondary} fillRule="evenodd" />}
          {pattern === "tricolor" ? <path d="M22 -2 H42 V66 H22 Z" fill={trim} /> : null}
          {pattern === "club-tri" ? (
            <>
              <path d="M24.5 22H39.5V66H24.5Z" fill={trim} />
              <path d="M-2 20.5H66V22.5H-2Z" fill={trim} />
            </>
          ) : null}
          {pattern === "ball" ? <BallPanels accent={colors.secondary} trim={trim} outline={field} /> : null}
          {pattern === "yoke" ? <path d="M-2 -2 H66 V21 H-2 Z" fill={trim} /> : null}
        </g>
      ) : null}

      {/* legacy accent — only on plain shape crests (old saves render unchanged) */}
      {legacy ? <path d={ACCENT_PATH[shape]} fill={colors.secondary} opacity={0.55} /> : null}

      {/* rc.36 (UX-04): the band layout — a secondary band across the crest, the letters on it */}
      {band ? (
        <g clipPath={`url(#${clipId})`}>
          <rect x={-2} y={bandY} width={68} height={bandHeight} fill={colors.secondary} opacity={0.92} />
          {build ? null : <rect x={-2} y={bandY} width={68} height={1.2} fill="rgba(255,255,255,0.35)" />}
        </g>
      ) : null}
      {band && layoutLetters ? (
        <text
          x="32"
          y={bandY + (bandHeight > 13 ? 13 : 10)}
          textAnchor="middle"
          fontSize={bandHeight > 13 ? letterSize + 3 : letterSize}
          fontWeight={700}
          fill={bandInk}
          style={{ fontFamily: "var(--font-rajdhani), sans-serif", letterSpacing: 0.6 }}
        >
          {letters}
        </text>
      ) : null}
      {/* Build 2: the same margin all the way round, whatever the silhouette. */}
      {build && (pattern || band) ? (
        <path d={field} fill="none" stroke={colors.primary} strokeWidth={(pattern === "ball" ? BALL_MARGIN : BUILD2_MARGIN) * 2} clipPath={`url(#${clipId})`} />
      ) : null}

      {/* 3 — clean center symbol in the chosen colour role */}
      {symbol ? (
        <g transform={symbolTransform}>
          {/* Build 2: over a pattern the symbol stands in a gap of the base colour, so it never melts into it. */}
          {build && pattern && pattern !== "border" && (panelled || iconColor !== "primary")
            ? SYMBOL_PATHS[symbol].map((d, i) => <path key={`gap${i}`} d={d} fill={colors.primary} stroke={colors.primary} strokeWidth={BUILD2_GAP} strokeLinejoin="round" />)
            : null}
          {SYMBOL_PATHS[symbol].map((d, i) => (
            <path key={i} d={d} fill={iconColor === "tertiary" ? trim : iconColor === "primary" && !panelled ? colors.primary : colors.secondary} fillRule="evenodd" />
          ))}
        </g>
      ) : null}

      {/* rc.36 (UX-04): the stacked layout's letters under the raised emblem */}
      {stacked ? (
        <g>
        {build ? null : <rect x={letters.length > 3 ? 18 : 21} y={Math.min(52, fit.cy + 17) - 9} width={letters.length > 3 ? 28 : 22} height={12} rx={2} fill={DARK_INK} />}
        <text
          x="32"
          y={Math.min(52, fit.cy + 17) - letterLift}
          textAnchor="middle"
          fontSize={build ? letterSize + 1 : letterSize}
          fontWeight={700}
          fill={build ? ink : LIGHT_INK}
          stroke={parted ? colors.primary : undefined}
          strokeWidth={parted ? 3.5 : undefined}
          strokeLinejoin={parted ? "round" : undefined}
          paintOrder={parted ? "stroke" : undefined}
          style={{ fontFamily: "var(--font-rajdhani), sans-serif", letterSpacing: 0.6 }}
        >
          {letters}
        </text>
        </g>
      ) : null}

      {/* 4 — outline */}
      <path d={BASE_PATH[shape]} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={2} />

      {/* 5 — monogram (no-symbol crests only), luminance-aware ink */}
      {showTag ? (
        <text
          x="32"
          // Under a chief the letters go up into it; over any other pattern they stand in the base colour's gap.
          y={pattern === "club-tri" ? 17.5 : pattern === "ball" ? 36.6 : build ? fit.cy + 5.5 : 38}
          textAnchor="middle"
          fontSize={pattern === "club-tri" ? 11.5 : pattern === "ball" ? (letters.length > 3 ? 12 : 14) : abbrev && abbrev.length > 3 ? 13 : 16}
          fontWeight={700}
          fill={ink}
          stroke={parted ? colors.primary : undefined}
          strokeWidth={parted ? 4 : undefined}
          strokeLinejoin={parted ? "round" : undefined}
          paintOrder={parted ? "stroke" : undefined}
          style={{ fontFamily: "var(--font-rajdhani), sans-serif", letterSpacing: 0.5 }}
        >
          {abbrev}
        </text>
      ) : null}
    </svg>
  );
}
