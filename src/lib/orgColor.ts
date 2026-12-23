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

export interface ClubColor {
  field: string;
  ink: string;
  /** Which ink the field takes, for the mark drawn on it. */
  tone: "dark" | "light";
  /** "drawn": a logo of two tones or more, printed as it is (a flat shape would lose what is inside it). */
  mark: "flat" | "drawn";
}

export function clubColorOf(identity: { realOrgRef?: string; colors: { primary: string } }): ClubColor {
  const raw = identity.realOrgRef ? COLORS[identity.realOrgRef] : identity.colors.primary;
  const field = raw && /^#[0-9a-f]{6}$/i.test(raw) ? raw : PAPER;
  const l = luminance(field);
  // The ink with the better contrast on this field.
  const light = 1.05 / (l + 0.05) > (l + 0.05) / (luminance(DARK_INK) + 0.05);
  return { field, ink: light ? LIGHT_INK : DARK_INK, tone: light ? "light" : "dark", mark: identity.realOrgRef && INK.has(identity.realOrgRef) ? "drawn" : "flat" };
}

/** An org's own colour by its id, or null for a black or white logo. */
export function orgColorOf(orgId: string): string | null {
  return COLORS[orgId] ?? null;
}
