"use client";

/**
 * Road to Worlds: the training pieces. A plan is four choices: objective,
 * focus, intensity, scrims (changed on Training's `PlanDesk`).
 *  - `planFactsOf` / `PackageChips`: a plan as labelled facts;
 *  - `CycleReportBody`: a finished cycle, player by player;
 *  - `TrainingProposalCard`: rc.34's waiting proposal (HQ's queue).
 */

import { useMemo } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { scrimChoiceOf } from "@/engine/career/training";
import type {
  CareerSave,
  SquadFocus,
  TrainingObjective,
  TrainingPackage,
  TrainingSummary,
  TrainingWorkload,
} from "@/engine/career/types";
import type { StatKey } from "@/engine/types";
import { cx } from "@/lib/util";
import { projectTrainingPackage, trainingOf, type TrainingDecision } from "@/store/careerTraining";
import { growthRoadOf } from "@/components/career/training/growthRoad";
import { GrowthRoadBar } from "@/components/career/training/GrowthRoadBar";
import { Button } from "@/components/ui/Button";
import {
  BaseDotIcon,
  BoltIcon,
  FlameIcon,
  HandshakeIcon,
  HeartPulseIcon,
  MindIcon,
  ScaleIcon,
  ShieldIcon,
  SwordsIcon,
  TargetIcon,
  TrendUpIcon,
} from "@/components/ui/icons";

const fmt2 = (n: number): string => n.toFixed(2);

/** The label of a squad focus (rc.36: by its attribute: Balanced, Mechanics, Defense...). */
export function focusLabel(C: CareerCopy, focus: SquadFocus): string {
  return C.training.cycle.focuses[focus] ?? C.training.drills[focus] ?? focus;
}

/** What a squad player trains this cycle (his tweak, else the squad focus, else the base): the player sheet's line. */
export function playerFocusLabel(save: CareerSave, playerId: string, C: CareerCopy, statLabels: Record<string, string>): string {
  const pkg = trainingOf(save).plan?.package ?? null;
  if (!pkg) return C.training.plan.base;
  const tweak = pkg.tweaks?.[playerId];
  if (tweak?.rest) return C.training.plan.rest;
  if (tweak?.focus) return statLabels[tweak.focus] ?? tweak.focus;
  return focusLabel(C, pkg.focus);
}

// ---------------------------------------------------------------------------
// Icons per choice
// ---------------------------------------------------------------------------

export function ObjectiveIcon({ objective, className }: { objective: TrainingObjective | null; className?: string }) {
  if (objective === "development") return <TrendUpIcon className={className} />;
  if (objective === "preparation") return <HandshakeIcon className={className} />;
  if (objective === "recovery") return <HeartPulseIcon className={className} />;
  return <BaseDotIcon className={className} />;
}

/** rc.36: one icon per squad focus (the attribute it sharpens). */
export function FocusIcon({ focus, className }: { focus: SquadFocus; className?: string }) {
  if (focus === "mechanics-lab") return <BoltIcon className={className} />;
  if (focus === "rotations") return <ShieldIcon className={className} />;
  if (focus === "set-plays") return <TargetIcon className={className} />;
  if (focus === "film-room") return <MindIcon className={className} />;
  if (focus === "clutch-sets") return <FlameIcon className={className} />;
  return <ScaleIcon className={className} />;
}

/** The intensity as a mark: a 20px box that holds the gauge. */
export function IntensityMark({ workload }: { workload: TrainingWorkload }) {
  return (
    <span className="flex h-5 w-5 items-end justify-center">
      <IntensityBars workload={workload} />
    </span>
  );
}

/** A gauge with 1-3 filled bars for the intensity. */
function IntensityBars({ workload, className }: { workload: TrainingWorkload; className?: string }) {
  const n = workload === "light" ? 1 : workload === "normal" ? 2 : 3;
  return (
    <span className={cx("inline-flex items-end gap-0.5", className)} aria-hidden>
      {[1, 2, 3].map((i) => (
        <span key={i} className={cx("w-1 rounded-sm", i <= n ? "bg-current" : "opacity-25 bg-current")} style={{ height: `${4 + i * 3}px` }} />
      ))}
    </span>
  );
}

/** The three choices behind an objective, each with its icon: focus, intensity, scrims. */
export function planFactsOf(pkg: TrainingPackage, C: CareerCopy): { label: string; value: string; icon: React.ReactNode }[] {
  const Y = C.training.cycle;
  return [
    { label: Y.steps.focus, value: focusLabel(C, pkg.focus), icon: <FocusIcon focus={pkg.focus} className="size-5" /> },
    { label: Y.steps.intensity, value: Y.intensities[pkg.workload], icon: <IntensityMark workload={pkg.workload} /> },
    { label: Y.steps.scrims, value: Y.scrimChoices[scrimChoiceOf(pkg)], icon: <SwordsIcon className="size-5" /> },
  ];
}

/** A plan at a glance: its objective, then its three choices. */
export function PackageChips({ pkg, C, className }: { pkg: TrainingPackage | null; C: CareerCopy; className?: string }) {
  const Y = C.training.cycle;
  if (!pkg) return <p className={cx("text-sm text-sub", className)}>{Y.by.base}</p>;
  return (
    <dl className={cx("flex flex-wrap gap-x-8 gap-y-3", className)}>
      {[{ label: Y.steps.objective, value: Y.objectives[pkg.objective] }, ...planFactsOf(pkg, C)].map((f) => (
        <div key={f.label}>
          <dt className="kicker">{f.label}</dt>
          <dd className="mt-0.5 text-[15px] font-semibold text-ink">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// ---------------------------------------------------------------------------
// Reports
// ---------------------------------------------------------------------------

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

/**
 * rc.34's coach proposal waiting for approval (HQ-CONTRACT H1). rc.35 never
 * raises one (a hired coach runs his plan; nothing holds the clock): kept
 * for an older save's queue until it loads through the repair.
 */
export function TrainingProposalCard({
  save,
  decision,
  C,
  onApprove,
  onAdjust,
  onKeepBase,
}: {
  save: CareerSave;
  decision: TrainingDecision;
  C: CareerCopy;
  onApprove: () => void;
  onAdjust: () => void;
  onKeepBase: () => void;
}) {
  const P = C.training.plan;
  const Y = C.training.cycle;
  const proj = useMemo(() => projectTrainingPackage(save, decision.proposal, { unsupervised: false }), [save, decision]);
  return (
    <div className="rounded-lg bg-white/[0.04] p-4">
      <div className="flex items-baseline justify-between gap-3">
        <p className="card-title">{P.proposalTitle(decision.coachName)}</p>
        <p className="display shrink-0 text-xl font-bold leading-none tabular-nums text-good">{Y.expectedGain(fmt2(proj.startersAvg))}</p>
      </div>
      <PackageChips pkg={decision.proposal} C={C} className="mt-4" />
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="primary" className="min-h-11" onClick={onApprove}>
          {P.approve}
        </Button>
        <Button className="min-h-11" onClick={onAdjust}>
          {Y.adjust}
        </Button>
        <Button variant="ghost" className="min-h-11" onClick={onKeepBase}>
          {Y.useBase}
        </Button>
      </div>
    </div>
  );
}
