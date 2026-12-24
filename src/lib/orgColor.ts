/**
 * The colour a club wears on screen: a real org's from its logo
 * (`src/generated/org-colors.json`, `scripts/build-org-colors.mjs`), a founded
 * club's own primary. A black or white logo has none and reads as paper.
 */

import orgColors from "@/generated/org-colors.json";
import orgInk from "@/generated/org-ink.json";

const PAPER = "#e6e7ea";
const DARK_INK = "#0b0c0f";
const LIGHT_INK = "#ffffff";

const COLORS = orgColors as Record<string, string>;
const INK = new Set<string>(orgInk);

function luminance(hex: string): number {
  const n = Number.parseInt(hex.slice(1), 16);
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

/** Darker than this, a colour sinks into the game's own floor. */
const SUNK = 0.02;
/** Paler than this, a crest in the club's own colour cannot be seen on it. */
const PALE = 0.8;
/** The least contrast a club's second colour needs to be the ink on its first. */
const READABLE = 4.5;

const HEX = /^#[0-9a-f]{6}$/i;

const contrast = (a: number, b: number): number => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

export interface ClubColor {
  field: string;
  ink: string;
  /** The club's colour as a small mark on the game's dark boards. */
  accent: string;
  /** Which ink the field takes, for the mark drawn on it. */
  tone: "dark" | "light";
  /** "drawn": a logo of two tones or more, printed as it is (a flat shape would lose what is inside it). */
  mark: "flat" | "drawn";
}

export function clubColorOf(identity: { realOrgRef?: string; colors: { primary: string; secondary?: string } }): ClubColor {
  const raw = identity.realOrgRef ? COLORS[identity.realOrgRef] : identity.colors.primary;
  const own = raw && HEX.test(raw) ? raw : PAPER;
  const mark = identity.realOrgRef && INK.has(identity.realOrgRef) ? "drawn" : "flat";
  // A black club stays black and writes in its second colour.
  if (luminance(own) < SUNK) {
    const field = own;
    const second = identity.realOrgRef ? undefined : identity.colors.secondary;
    const ink = second && HEX.test(second) && contrast(luminance(second), luminance(field)) >= READABLE ? second : LIGHT_INK;
    return { field, ink, accent: ink, tone: "light", mark };
  }
  const l = luminance(own);
  // The ink with the better contrast on this field.
  const light = contrast(1, l) > contrast(l, luminance(DARK_INK));
  return { field: own, ink: light ? LIGHT_INK : DARK_INK, accent: own, tone: light ? "light" : "dark", mark };
}

/** The colours a founded club's crest is drawn in on its own field: a black or a white club's turns to the field's ink. */
export function crestColorsOnField<T extends { primary: string; secondary: string }>(colors: T): T {
  const { field, ink } = clubColorOf({ colors });
  const l = luminance(field);
  return l < SUNK || l > PALE ? { ...colors, primary: ink, secondary: field, tertiary: ink } : colors;
}

/** An org's own colour by its id, or null for a black or white logo. */
export function orgColorOf(orgId: string): string | null {
  return COLORS[orgId] ?? null;
}
