"use client";

/** Player Career: the pieces the Compete and Team screens and the reports share. A ground in a team's colour, and what stands on it. */

import type { CSSProperties, ReactNode } from "react";
import { proceduralCrestFor } from "@/components/career/OrgMark";
import { orgById } from "@/data";
import type { WireRef } from "@/engine/player/types";
import { clubColorOf, type ClubColor } from "@/lib/orgColor";
import { cx } from "@/lib/util";
import { TeamMark } from "../shared";

/** Red, green and blue closer than this read as a grey. */
const DULL = 42;
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const dull = (hex: string) => Math.max(...channels(hex)) - Math.min(...channels(hex)) < DULL;
/** The grounds of the crests that have no colour of their own: they stand on any. */
const LENT = ["#1d4ed8", "#1d5c3a", "#7f1d2d", "#155e75", "#6d2f6b"] as const;

/** The colours of a team without a logo: its crest's, the livelier of the two first. A crest of two greys is lent a ground by its name. */
export function crestColors(n: string): { primary: string; secondary: string } {
  const { primary, secondary } = proceduralCrestFor(n, n).colors;
  if (!dull(primary)) return { primary, secondary };
  if (!dull(secondary)) return { primary: secondary, secondary: primary };
  return { primary: LENT[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % LENT.length], secondary };
}

/** The colour of a team: its org's, or the one of the crest its name draws. */
export const colorOfTeam = (t: WireRef): ClubColor => clubColorOf(t.id && orgById.has(t.id) ? { realOrgRef: t.id, colors: { primary: "#1f2a4d" } } : { colors: crestColors(t.n) });

const rgb = (hex: string): number[] => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
const close = (a: string, b: string): boolean => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i])) < 70;
/** For a team whose own colour cannot be told from the one beside it. */
const NEUTRAL: readonly Pick<ClubColor, "field" | "ink">[] = [
  { field: "#e6e7ea", ink: "#0b0c0f" },
  { field: "#26345f", ink: "#ffffff" },
];

/** The colours of two teams side by side: the first keeps its own, and the second goes neutral when the two are alike. */
export function pairOf(a: WireRef, b: WireRef): readonly [Pick<ClubColor, "field" | "ink">, Pick<ClubColor, "field" | "ink">] {
  const [x, y] = [colorOfTeam(a), colorOfTeam(b)];
  return [x, close(x.field, y.field) ? NEUTRAL.find((n) => !close(n.field, x.field))! : y];
}

/** A team's colour as a bar on the dark panels: a navy or a bottle green would sink into them. */
export const barOf = (t: WireRef): string => `color-mix(in oklab, ${colorOfTeam(t).accent} 80%, white)`;

const fieldStyle = (c: ClubColor) => ({ "--club": c.field, "--club-ink": c.ink }) as CSSProperties;

/** A board on a team's colour. */
export function Ground({ c, className, children, label }: { c: ClubColor; className?: string; children: ReactNode; label?: string }) {
  return (
    <section aria-label={label} className={cx("club-field club-lead rounded-2xl", className)} data-club-ink={c.tone} style={fieldStyle(c)}>
      {children}
    </section>
  );
}

const TILE = { xs: "size-7 rounded-md", sm: "size-10 rounded-lg", md: "size-14 rounded-lg", lg: "size-20 rounded-xl", xl: "size-24 rounded-2xl sm:size-32" } as const;
const MARK = { xs: "xs", sm: "sm", md: "md", lg: "lg", xl: "lg" } as const;

/** A crest on a dark tile: it keeps its own colours on any ground. */
export function Crest({ t, size = "sm", className }: { t: WireRef; size?: keyof typeof TILE; className?: string }) {
  return (
    <span title={t.n} className={cx("grid shrink-0 place-items-center bg-[#0b1020]", TILE[size], className)}>
      <TeamMark id={t.id} name={t.n} size={MARK[size]} className={size === "xl" ? "sm:!size-24" : undefined} />
    </span>
  );
}

/** A bar cut in the ink of the field it stands on. */
export function InkBar({ value, label, className }: { value: number; label: string; className?: string }) {
  const v = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <span role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} className={cx("block h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--club-ink)_18%,transparent)]", className)}>
      <span className="block h-full rounded-full bg-[var(--club-ink)]" style={{ width: `${v}%` }} />
    </span>
  );
}

/** The way on, always at hand on a phone. It is a child of the page: a field clips what sticks to its edge. On the page's ground the button is the one in the team's colour. */
export function Dock({ c, children }: { c: ClubColor; children: ReactNode }) {
  return (
    <div className="action-dock sm:hidden" style={{ "--club": c.ink, "--club-ink": c.field } as CSSProperties}>
      {children}
    </div>
  );
}
