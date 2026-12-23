/**
 * The wizard's randomizer (pure TS): a crest by recipe, not by dice. Curated
 * colours, a pattern on fewer than half, and only under symbols plain enough
 * to stand on one. Now and then it deals a crest in the shape, pattern and
 * colours of a South American club: it recalls the club and never says so (no
 * club name, monogram or licensed mark). A player can build the same by hand.
 */

import type { CareerColors } from "@/engine/career/types";
import { composeCrestId, CREST_WIZARD_PALETTE, WIZARD_CREST_IDS, WIZARD_SYMBOL_IDS, type CrestId, type LayoutId, type PatternId, type SymbolId } from "../UserCrest";

type Kit = readonly [string, string, string];
export interface CrestDeal {
  shape: CrestId;
  symbol: SymbolId | null;
  pattern: PatternId | null;
  layout: LayoutId;
  iconColor: "primary" | "secondary" | "tertiary";
  colors: CareerColors;
}

const hex = (id: string) => CREST_WIZARD_PALETTE.find((c) => c.id === id)!.hex;
const colorsOf = ([p, s, t]: Kit): CareerColors => ({ primary: hex(p), secondary: hex(s), tertiary: hex(t) });

/** Field, accent and third colour that sit well together, the accent always readable on the field. */
export const DEAL_KITS: readonly Kit[] = [
  ["navy", "gold", "white"], ["black", "scarlet", "white"], ["forest", "white", "gold-light"], ["black", "gold", "white"],
  ["burgundy", "gold-light", "white"], ["royal", "white", "gold-light"], ["plum", "gold-light", "white"], ["burnt-orange", "black", "white"],
  ["teal", "teal-light", "white"], ["navy", "navy-light", "white"], ["scarlet", "white", "black"], ["white", "navy", "scarlet"],
  ["black", "silver", "scarlet"], ["forest", "gold", "white"], ["navy-light", "navy", "white"], ["burgundy", "burgundy-light", "white"],
];

const C = (shape: CrestId, symbol: SymbolId | null, pattern: PatternId | null, layout: LayoutId, kit: Kit, iconColor: CrestDeal["iconColor"] = "secondary"): CrestDeal => ({ shape, symbol, pattern, layout, iconColor, colors: colorsOf(kit) });
export const TRIBUTES: readonly CrestDeal[] = [
  C("heater", null, "club-hoops", "emblem", ["black", "scarlet", "white"]),
  C("shield", "cross", "sash", "emblem", ["black", "white", "scarlet"], "tertiary"),
  C("classic", "star", "border", "emblem", ["black", "white", "white"]),
  C("classic", null, "split", "emblem", ["burgundy", "forest", "white"]),
  C("circle", null, "ball", "emblem", ["black", "azure", "white"]),
  C("circle", null, "border", "emblem", ["scarlet", "white", "white"]),
  C("circle", null, "border", "emblem", ["forest", "white", "white"]),
  C("triangular", null, "club-tri", "emblem", ["black", "scarlet", "white"]),
  C("triangular", null, "club-tri", "emblem", ["royal", "scarlet", "white"]),
  C("circle", "anchor", "border", "emblem", ["black", "scarlet", "white"], "tertiary"),
  C("circle", "southern-cross", null, "emblem", ["royal", "white", "white"]),
  C("classic", "ball-solid", "club-stripes", "emblem", ["black", "white", "white"]),
  C("swiss", "lion-head", "stripes", "emblem", ["black", "scarlet", "gold-light"], "tertiary"),
  C("laurel", null, null, "band", ["navy", "gold", "white"]),
  C("shield", null, "sash", "emblem", ["white", "scarlet", "black"]),
  C("badge", null, "club-stripes", "emblem", ["navy-light", "white", "white"]),
  C("swiss", null, "club-stripes", "emblem", ["navy", "scarlet", "white"]),
  C("tapered", null, "vee", "emblem", ["white", "royal", "white"]),
  C("swiss", null, "club-stripes", "emblem", ["black", "gold", "white"]),
  C("seal", null, null, "band", ["black", "white", "white"]),
];

/** Symbols plain enough to stand on a pattern. */
const PLAIN: readonly SymbolId[] = ["star", "bolt", "crown", "anchor", "cross", "wolf", "bull", "rocket", "castle", "flame"];
/** Wide or scattered symbols: any field change behind them breaks the drawing, so only the border goes with them. */
const LOOSE: readonly SymbolId[] = ["wings", "southern-cross", "phoenix", "orb"];
const QUIET: readonly PatternId[] = ["split", "halves", "border"];
const STRONG: readonly PatternId[] = ["split", "halves", "sash", "club-stripes", "club-hoops", "vee", "chevron", "quarters"];
/** Shapes that narrow where the letter band sits. */
const NO_BAND: readonly CrestId[] = ["quatrefoil", "kite", "talon", "triangular", "diamond"];
const TRIBUTE_ODDS = 0.12;

/** `rnd` is 0..1: UI randomness, never the career's seed. */
export function dealCrest(rnd: () => number): CrestDeal {
  const pick = <T>(list: readonly T[]): T => list[Math.min(list.length - 1, Math.floor(rnd() * list.length))];
  if (rnd() < TRIBUTE_ODDS) return pick(TRIBUTES);
  const shape = pick(WIZARD_CREST_IDS);
  const symbol = pick(WIZARD_SYMBOL_IDS);
  const pattern = rnd() < 0.42 ? (LOOSE.includes(symbol) ? "border" : pick(PLAIN.includes(symbol) ? STRONG : QUIET)) : null;
  // Over a pattern the third colour keeps the symbol apart from it; on a plain field the accent is the look.
  return { shape, symbol, pattern, layout: !pattern && !NO_BAND.includes(shape) && rnd() < 0.18 ? "band" : "emblem", iconColor: pattern && pattern !== "border" ? "tertiary" : "secondary", colors: colorsOf(pick(DEAL_KITS)) };
}

export const dealId = (d: CrestDeal): string => composeCrestId({ ...d, build: 2 });
