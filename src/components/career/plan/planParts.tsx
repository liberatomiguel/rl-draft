"use client";

/** R470: the pieces the game plan is shown with on Squad, Training and before a series. */

import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { fitLevelOf } from "@/engine/career/styles";
import type { SquadPlayer } from "@/engine/career/types";
import type { StylePick } from "@/engine/types";
import { cx } from "@/lib/util";
import { statsOfSquad } from "@/components/career/careerUi";

/** Both choices in one line of a sentence: "Pressure and Passing". */
export function pickText(C: CareerCopy, pick: Partial<StylePick>): string {
  const names = [pick.game, pick.plays].filter((k) => k !== undefined).map((k) => C.gamePlan.styles[k]);
  return names.join(` ${C.seriesDesk.and} `);
}

/** The starting three in the board's order: the most forward man first, the best defender last. */
export function fieldOrderOf(starters: readonly SquadPlayer[]): string[] {
  const rows = starters.map((p) => ({ name: p.name, s: statsOfSquad(p) }));
  const last = [...rows].sort((a, b) => b.s.defense - b.s.offense - (a.s.defense - a.s.offense))[0];
  const rest = rows.filter((r) => r !== last).sort((a, b) => b.s.offense + b.s.mechanics - a.s.offense - a.s.mechanics);
  return [...rest, ...(last ? [last] : [])].map((r) => r.name);
}

const pct = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 100);

/**
 * How well a style is known: its level in a word and its share. `after` is
 * what the week makes of it (Training); `was` where it started (the report).
 */
export function FitMeter({ fit, after, was, label, onPicked, className }: { fit: number; after?: number; was?: number; label?: string; onPicked?: boolean; className?: string }) {
  const C = useCareerCopy();
  const now = pct(fit);
  const start = was === undefined ? now : pct(was);
  const end = after === undefined ? now : pct(after);
  const change = end - start;
  const level = C.gamePlan.levels[fitLevelOf(fit)];
  return (
    <span className={cx("block", className)} role="img" aria-label={`${label ?? C.gamePlan.proficiency}: ${level}, ${now}%`}>
      <span className="flex items-baseline justify-between gap-2 text-[13px] leading-tight">
        <span className="min-w-0 truncate text-sub">{level}</span>
        <span className="shrink-0 tabular-nums">
          {change !== 0 ? <span className={cx("mr-1.5 font-semibold", change > 0 ? "text-good" : "text-bad")}>{change > 0 ? "+" : "−"}{Math.abs(change)}</span> : null}
          <span className="font-semibold text-ink">{now}%</span>
        </span>
      </span>
      <span className="relative mt-1.5 block h-2 overflow-hidden rounded-full bg-white/10" aria-hidden>
        {change > 0 ? <span className="absolute inset-y-0 left-0 rounded-full bg-good" style={{ width: `${end}%` }} /> : null}
        <span className={cx("absolute inset-y-0 left-0 rounded-full", onPicked ? "bg-ink" : "bg-blue-bright")} style={{ width: `${Math.min(start, end)}%` }} />
      </span>
    </span>
  );
}
