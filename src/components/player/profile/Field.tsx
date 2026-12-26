"use client";

/** Player Career: his colour as the ground of a page's lead. */

import type { CSSProperties, ReactNode } from "react";
import type { ClubColor } from "@/lib/orgColor";
import { cx } from "@/lib/util";

export function Field({ c, className, children, as: As = "section" }: { c: Pick<ClubColor, "field" | "ink" | "tone">; className?: string; children: ReactNode; as?: "section" | "div" | "header" }) {
  return (
    <As className={cx("club-field club-lead rounded-2xl", className)} data-club-ink={c.tone} style={{ "--club": c.field, "--club-ink": c.ink } as CSSProperties}>
      {children}
    </As>
  );
}
