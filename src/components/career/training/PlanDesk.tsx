"use client";

/**
 * The plan of the cycle, the lead of Training: the cycle's days, then its four
 * choices, each in the shape that suits it (three large cards, a row of six
 * attributes, two short scales), and at the foot what the picked plan gives,
 * beside the button that applies it. A change is a draft until it is applied.
 * On a phone each choice is a row that opens its options.
 */

import { useState } from "react";
import { CAREER_PLAN } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { focusAttrsOf, OBJECTIVES, SCRIM_CHOICES, SQUAD_FOCI, WORKLOADS } from "@/engine/career/training";
import type { SquadFocus, TrainingObjective, TrainingWorkload } from "@/engine/career/types";
import { cx } from "@/lib/util";
import type { TrainingBlockView } from "@/store/careerTraining";
import { CycleDays } from "@/components/career/training/CycleDays";
import { packageOfPicks, samePicks, type Picks } from "@/components/career/training/planDraft";
import { FocusIcon, focusLabel, IntensityMark, ObjectiveIcon, PackageChips } from "@/components/career/training/TrainingPackageParts";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ChevronRightIcon, StarIcon } from "@/components/ui/icons";

type Step = keyof Picks;
const STEPS: readonly Step[] = ["objective", "focus", "workload", "scrims"];

/** card: icon, name and effect side by side. tile: icon over name and figure. scale: a short button, its effect under the row. */
type Shape = "card" | "tile" | "scale";

function Option({ on, recommended, onPick, title, effect, icon, shape, C }: { on: boolean; recommended: boolean; onPick: () => void; title: string; effect?: string; icon?: React.ReactNode; shape: Shape; C: CareerCopy }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onPick}
      className={cx(
        "relative flex min-w-0 rounded-xl border transition-colors",
        shape === "card" && "min-h-20 items-center gap-3.5 p-3.5 text-left @xl:flex-col @xl:items-start @xl:gap-2.5 @3xl:flex-row @3xl:items-center @3xl:gap-3.5",
        shape === "tile" && "min-h-24 flex-col items-center justify-center gap-1 px-1.5 py-3 text-center",
        shape === "scale" && "min-h-12 items-center justify-center gap-2 px-1.5 text-center",
        on ? "border-blue-bright bg-picked text-ink" : "border-line bg-white/[0.03] text-sub hover:border-line-strong hover:bg-white/[0.07] hover:text-ink",
      )}
    >
      {icon && shape === "card" ? (
        <span aria-hidden className={cx("flex size-11 shrink-0 items-center justify-center rounded-lg transition-colors", on ? "bg-blue text-white" : "bg-white/[0.06]")}>{icon}</span>
      ) : icon ? (
        <span aria-hidden className={cx(shape === "tile" && "mb-0.5", on && "text-blue-bright")}>{icon}</span>
      ) : null}
      <span className={cx("min-w-0", shape === "card" && "flex-1 pr-3 @xl:pr-0 @3xl:pr-3", shape !== "card" && "max-w-full")}>
        <span className={cx("block font-semibold leading-tight", shape === "card" ? "text-base text-ink" : "truncate text-sm")}>{title}</span>
        {effect ? <span className={cx("mt-0.5 block text-balance text-[13px] leading-snug tabular-nums", on ? "text-ink/80" : "text-sub")}>{effect}</span> : null}
      </span>
      {recommended ? (
        <span title={C.training.cycle.recommended} className="absolute right-1.5 top-1.5 text-amber-300">
          <StarIcon className="size-3" />
          <span className="sr-only">{C.training.cycle.recommended}</span>
        </span>
      ) : null}
    </button>
  );
}

/** One choice of the plan. `open` only matters in a narrow column, where the options sit behind the row. */
function Choice<T extends string>({
  label,
  shape,
  options,
  value,
  recommended,
  open,
  onToggle,
  onPick,
  titleOf,
  effectOf,
  iconOf,
  cols,
  className,
  C,
}: {
  label: string;
  shape: Shape;
  options: readonly T[];
  value: T | null;
  recommended: T | null;
  open: boolean;
  onToggle: () => void;
  onPick: (v: T) => void;
  titleOf: (v: T) => string;
  effectOf: (v: T) => string;
  iconOf?: (v: T) => React.ReactNode;
  cols: string;
  className?: string;
  C: CareerCopy;
}) {
  return (
    <div className={cx("min-w-0 border-t border-line first:border-t-0 @xl:border-t-0", className)}>
      <button type="button" aria-expanded={open} onClick={onToggle} className="row-link @xl:!hidden">
        <span className="text-sm text-sub">{label}</span>
        <span className="ml-auto flex min-w-0 items-center gap-2 font-semibold text-ink">
          {value && iconOf ? <span aria-hidden className="shrink-0">{iconOf(value)}</span> : null}
          <span className="truncate">{value ? titleOf(value) : C.training.cycle.pick}</span>
        </span>
        <ChevronRightIcon className={cx("size-4 shrink-0 text-faint transition-transform", open ? "-rotate-90" : "rotate-90")} />
      </button>
      <p className="mb-2 hidden text-sm font-semibold text-ink @xl:block">{label}</p>
      <div className={cx("pb-3 @xl:block @xl:pb-0", !open && "hidden")}>
        <div className={cx("grid gap-2", cols)} role="radiogroup" aria-label={label}>
          {options.map((o) => (
            <Option key={o} C={C} shape={shape} on={value === o} recommended={recommended === o} onPick={() => onPick(o)} title={titleOf(o)} effect={shape === "scale" ? undefined : effectOf(o)} icon={iconOf?.(o)} />
          ))}
        </div>
        {shape === "scale" ? <p className="mt-2 min-h-10 text-[13px] leading-5 text-sub @3xl:min-h-5">{value ? effectOf(value) : null}</p> : null}
      </div>
    </div>
  );
}

export function PlanDesk({
  block,
  after,
  running,
  startsTomorrow,
  endDate,
  picks,
  current,
  recommended,
  onPicks,
  onReset,
  onSubmit,
  onRestart,
  openFirst,
  statLabels,
  C,
}: {
  /** The cycle as it runs. */
  block: TrainingBlockView;
  /** The cycle under the picked plan (the same object while nothing changed). */
  after: TrainingBlockView;
  running: boolean;
  startsTomorrow: boolean;
  endDate: string;
  picks: Picks;
  current: Picks;
  recommended: Picks;
  onPicks: (p: Picks) => void;
  onReset: () => void;
  onSubmit: () => void;
  /** Start last cycle's plan again, when nothing runs. */
  onRestart: (() => void) | null;
  /** A phone opens on the first choice (nothing runs, or the report sent the player here to change it). */
  openFirst: boolean;
  statLabels: Record<string, string>;
  C: CareerCopy;
}) {
  const Y = C.training.cycle;
  const [open, setOpen] = useState<Step | null>(openFirst ? "objective" : null);
  const changed = !samePicks(picks, current);
  const complete = packageOfPicks(picks) !== null;
  const canRecommend = recommended.objective !== null && !samePicks(picks, recommended);
  const days = block.cycle ?? block.period;
  const total = after.promise?.total ?? null;
  const earned = after.promise ? after.promise.paid + after.promise.held : 0;
  const atEnd = after.promise ? after.promise.held + after.promise.restHeld : 0;
  const delta = changed && total !== null && block.promise ? total - block.promise.total : 0;

  const choiceOf = (step: Step) => ({ C, open: open === step, onToggle: () => setOpen((o) => (o === step ? null : step)) });
  /** With no plan yet, a pick opens the next empty choice (phone). */
  const pick = (part: Partial<Picks>) => {
    const next = { ...picks, ...part };
    onPicks(next);
    if (!block.running) setOpen(STEPS.find((s) => next[s] === null) ?? null);
  };
  /** What a focus sharpens a week; the first attribute is its name. */
  const focusEffect = (f: SquadFocus) => {
    if (f === "balanced") return Y.focusBalanced;
    const others = focusAttrsOf(f).map((a) => statLabels[a] ?? a).filter((a) => a !== focusLabel(C, f));
    const v = CAREER_PLAN.focusOffsetPerWeek.toFixed(2);
    return others.length === 0 ? C.training.perWeek(v) : C.training.perWeekWith(v, others.join(" + "));
  };

  return (
    <section data-tour="training-cycle" data-training-editor={changed ? "adjust" : undefined} aria-label={Y.title} className="panel @container overflow-hidden">
      <div className="flex flex-col gap-x-8 gap-y-3 border-b border-line px-4 py-3.5 @xl:flex-row @xl:items-center sm:px-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="display min-w-0 text-xl font-bold uppercase leading-none tabular-nums text-ink">
            {!block.running ? Y.choosePlan : startsTomorrow ? Y.startsTomorrow : Y.daysLeft(days.daysLeft)}
          </h2>
          <span className="shrink-0 text-sm tabular-nums text-sub">{Y.endsOn(endDate)}</span>
        </div>
        <CycleDays length={days.length} dayOf={days.dayOf} label={Y.title} className="min-w-0 flex-1 text-blue-bright" />
      </div>

      {running ? (
        <>
          <div className="px-4 py-1.5 @xl:grid @xl:grid-cols-2 @xl:gap-x-6 @xl:gap-y-5 @xl:py-5 sm:px-5">
            <Choice<TrainingObjective> {...choiceOf("objective")} shape="card" className="@xl:col-span-2" label={Y.steps.objective} options={OBJECTIVES} value={picks.objective} recommended={recommended.objective} onPick={(objective) => pick({ objective })} titleOf={(o) => Y.objectives[o]} effectOf={(o) => Y.objectiveEffect[o]} iconOf={(o) => <ObjectiveIcon objective={o} className="size-5" />} cols="@xl:grid-cols-3" />
            <Choice<SquadFocus> {...choiceOf("focus")} shape="tile" className="@xl:col-span-2" label={Y.steps.focus} options={SQUAD_FOCI} value={picks.focus} recommended={recommended.focus} onPick={(focus) => pick({ focus })} titleOf={(f) => focusLabel(C, f)} effectOf={focusEffect} iconOf={(f) => <FocusIcon focus={f} className="size-5" />} cols="grid-cols-2 @xl:grid-cols-3 @3xl:grid-cols-6" />
            <Choice<TrainingWorkload> {...choiceOf("workload")} shape="scale" label={Y.steps.intensity} options={WORKLOADS} value={picks.workload} recommended={recommended.workload} onPick={(workload) => pick({ workload })} titleOf={(w) => Y.intensities[w]} effectOf={(w) => Y.intensityEffect[w]} iconOf={(w) => <IntensityMark workload={w} />} cols="grid-cols-3" />
            <Choice {...choiceOf("scrims")} shape="scale" label={Y.steps.scrims} options={SCRIM_CHOICES} value={picks.scrims} recommended={recommended.scrims} onPick={(scrims) => pick({ scrims })} titleOf={(x) => Y.scrimChoices[x]} effectOf={(x) => Y.scrimEffect[x]} cols="grid-cols-4" />
          </div>

          <div className="flex flex-col gap-x-6 gap-y-3 border-t border-line bg-white/[0.03] px-4 py-4 @xl:flex-row @xl:items-center sm:px-5">
            {total !== null ? (
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-1">
                <span className="flex items-baseline gap-2">
                  <span className={cx("display text-3xl font-bold leading-none tabular-nums", total >= 0.005 ? "text-good" : "text-ink")}>+{total.toFixed(2)}</span>
                  {Math.abs(delta) >= 0.005 ? (
                    <span className={cx("text-sm font-semibold tabular-nums", delta > 0 ? "text-good" : "text-bad")}>
                      {delta > 0 ? "+" : "−"}
                      {Math.abs(delta).toFixed(2)}
                    </span>
                  ) : null}
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm text-sub">
                    {Y.startersAvg}
                    <Hint label={Y.promiseTitle}>
                      <span className="grid gap-1">
                        <span>{Y.earnedSoFar(earned.toFixed(2))}</span>
                        {atEnd > 0.004 ? <span>{Y.onCompletion(atEnd.toFixed(2))}</span> : null}
                        <span>{Y.adjustHint}</span>
                      </span>
                    </Hint>
                  </span>
                  {after.unavailabilityPts > 0 ? <span className="block text-[13px] leading-5 text-orange-bright">{Y.riskLine(after.unavailabilityPts.toFixed(1))}</span> : null}
                </span>
              </div>
            ) : (
              <p className="flex-1 text-sm text-sub">{Y.pickAll}</p>
            )}
            <div className={cx("flex flex-wrap items-center gap-2 max-sm:[&>*]:flex-1", block.running && !changed && !canRecommend && "max-sm:hidden")}>
              {block.running && changed ? (
                <Button variant="ghost" className="!min-h-11" onClick={onReset}>
                  {Y.cancel}
                </Button>
              ) : canRecommend ? (
                <Button className="!min-h-11" onClick={() => { onPicks(recommended); setOpen(null); }}>
                  <StarIcon className="size-3.5 text-amber-300" />
                  {Y.useRecommended}
                </Button>
              ) : null}
              {onRestart ? (
                <Button className="!min-h-11" onClick={onRestart}>
                  {Y.restart}
                </Button>
              ) : null}
              <Button variant="primary" className={cx("!min-h-11", block.running && !changed && "max-sm:hidden")} disabled={!changed || !complete} onClick={onSubmit}>
                {block.running ? Y.applyChanges : Y.start}
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className="p-4 sm:p-5">
          {block.package ? <PackageChips pkg={block.package} C={C} className="mb-4" /> : null}
          <p className="text-sm text-sub">{Y.paused}</p>
        </div>
      )}
    </section>
  );
}
