"use client";

/**
 * Road to Worlds: the training pieces other screens share.
 *  - `playerFocusLabel`: what a player works on, for his sheet;
 *  - `CycleReportBody`: a finished period, player by player.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, TrainingSummary } from "@/engine/career/types";
import type { StatKey } from "@/engine/types";
import { cx } from "@/lib/util";
import { autoFocusOf, trainingOf } from "@/store/careerTraining";
import { growthRoadOf } from "@/components/career/training/growthRoad";
import { GrowthRoadBar } from "@/components/career/training/GrowthRoadBar";

const fmt2 = (n: number): string => n.toFixed(2);

/** What a squad player works on: his own attribute, the staff's pick, or rest. */
export function playerFocusLabel(save: CareerSave, playerId: string, C: CareerCopy, statLabels: Record<string, string>): string {
  const tweak = trainingOf(save).tweaks?.[playerId];
  if (tweak?.rest) return C.training.plan.rest;
  const p = save.squad.find((x) => x.id === playerId);
  const stat = tweak?.focus ?? (p ? autoFocusOf(save, p) : null);
  return stat ? (statLabels[stat] ?? stat) : C.training.plan.base;
}

/** The squad average of a filed cycle. */
export function reportAvgOf(summary: TrainingSummary): number {
  const gains = summary.players.map((p) => p.after - p.before);
  return gains.length > 0 ? gains.reduce((s, g) => s + g, 0) / gains.length : 0;
}

/** A finished cycle, player by player: where it left him, his gain on the road to his next point, and the attributes it raised. */
export function CycleReportBody({ summary, C, statLabels }: { summary: TrainingSummary; C: CareerCopy; statLabels: Record<string, string> }) {
  return (
    <ul>
      {summary.players.map((p) => {
        const gain = p.after - p.before;
        const attrs = (Object.entries(p.attrs) as [StatKey, number][]).filter(([, v]) => v >= 0.05);
        const ovr = Math.round(p.after);
        return (
          <li key={p.id} className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-x-3 border-t border-line py-4 first:border-t-0 first:pt-0 sm:gap-x-4">
            <span title={C.player.overall} className="display text-4xl font-bold leading-none tabular-nums text-ink">{ovr}</span>
            <div className="min-w-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="display min-w-0 truncate text-lg font-bold uppercase leading-tight text-ink">{p.name}</span>
                <span className={cx("display shrink-0 text-2xl font-bold leading-none tabular-nums", gain > 0.004 ? "text-good" : gain < -0.004 ? "text-bad" : "text-sub")}>
                  {Math.abs(gain) > 0.004 ? `${gain > 0 ? "+" : "−"}${fmt2(Math.abs(gain))}` : "0.00"}
                </span>
              </div>
              <GrowthRoadBar road={{ ...growthRoadOf({ now: p.before, end: p.after, band: { min: ovr + 1, max: ovr + 1 } }), bandFrom: 1 }} label={C.training.nextPoint(ovr + 1)} className="mt-2" />
              {attrs.length > 0 ? (
                <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[13px] text-sub">
                  {attrs.map(([k, v]) => (
                    <span key={k}>
                      {statLabels[k] ?? k} <span className="font-semibold tabular-nums text-good">+{v.toFixed(1)}</span>
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
