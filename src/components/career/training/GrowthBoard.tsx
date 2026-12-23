"use client";

/**
 * Who is growing: one horizontal card a player. His overall, what the cycle
 * gives him, the road to his next point and his potential, and the attributes
 * the plan raises. "All attributes" opens the six of every card at once.
 */

import { useState } from "react";
import { useCopy } from "@/content/copy";
import type { CareerCopy } from "@/content/careerCopy";
import { baseRarityOf } from "@/engine/cards";
import { focusAttrsOf } from "@/engine/career/training";
import type { CareerSave, SquadPlayer } from "@/engine/career/types";
import type { StatKey } from "@/engine/types";
import { cx } from "@/lib/util";
import { trainingOf, type PlayerProjection } from "@/store/careerTraining";
import { agePhase, potBandOfSquad, squadAge, squadTrainingEta, squadTrainingProjection, statsOfSquad } from "@/components/career/careerUi";
import { PhaseChip } from "@/components/career/PhaseChip";
import { growthRoadOf } from "@/components/career/training/growthRoad";
import { GrowthRoadBar } from "@/components/career/training/GrowthRoadBar";
import { Hint } from "@/components/ui/Hint";
import { ChevronRightIcon } from "@/components/ui/icons";

export const STAT_ORDER: readonly StatKey[] = ["offense", "defense", "mechanics", "consistency", "experience", "clutch"];
const HIGH = 99;

const signed = (v: number, digits: number): string => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(digits)}`;

export function GrowthBoard({
  save,
  view,
  projected,
  C,
}: {
  save: CareerSave;
  /** The career under the picked plan (`save` itself while nothing changed). */
  view: CareerSave;
  /** What the rest of the cycle gives each player under that plan. */
  projected: PlayerProjection[];
  C: CareerCopy;
}) {
  const [all, setAll] = useState(false);
  // The starters in their seats, then the reserve.
  const squad = [
    ...save.starterIds.map((id) => save.squad.find((p) => p.id === id)).filter((p): p is SquadPlayer => Boolean(p)),
    ...save.squad.filter((p) => !save.starterIds.includes(p.id)),
  ];
  return (
    <section data-tour="training-growth">
      <div className="mb-3 flex min-h-11 items-center justify-between gap-3">
        <h2 className="card-title flex items-center gap-2">
          {C.training.growth}
          <Hint label={C.training.growth}>{C.training.matchXpHint}</Hint>
        </h2>
        <button type="button" aria-expanded={all} onClick={() => setAll((v) => !v)} className="-mr-2 flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-sub transition-colors hover:text-ink">
          {C.training.allAttributes}
          <ChevronRightIcon className={cx("size-4 transition-transform", all ? "-rotate-90" : "rotate-90")} />
        </button>
      </div>
      <ul className={cx("grid gap-3", squad.length % 3 === 1 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3")}>
        {squad.map((p) => (
          <GrowthCard key={p.id} save={save} view={view} p={p} next={projected.find((x) => x.id === p.id) ?? null} all={all} C={C} />
        ))}
      </ul>
    </section>
  );
}

function GrowthCard({ save, view, p, next, all, C }: { save: CareerSave; view: CareerSave; p: SquadPlayer; next: PlayerProjection | null; all: boolean; C: CareerCopy }) {
  const t = useCopy();
  const ovr = Math.round(p.overall);
  const reserve = !save.starterIds.includes(p.id);
  const planned = view.squad.find((x) => x.id === p.id) ?? p;
  const eta = squadTrainingEta(view, planned);
  const decline = eta.splitCapped ? 0 : squadTrainingProjection(view, planned).weeklyDecline;
  const plan = trainingOf(view).plan;
  const pkg = plan?.package ?? null;
  const soFar = plan?.players[p.id];
  const end = next?.overallEnd ?? p.overall;
  // What the cycle gave him plus what is left of it; past his prime, net of the decline.
  const had = pkg ? (soFar?.cycleGain ?? 0) : 0;
  const gain = decline > 0 ? had - (soFar?.declined ?? 0) + (end - p.overall) : had + (next?.gain ?? 0);
  const band = potBandOfSquad(save, p);
  const road = growthRoadOf({ now: p.overall, end, band });
  const state =
    decline > 0
      ? C.training.declineLine(decline.toFixed(2))
      : eta.atPotential
        ? eta.splitCapped
          ? C.training.etaAtPotential
          : C.training.etaAtPeak
        : eta.daysToNext !== null
          ? C.training.cycle.nextIn(eta.nextPoint, eta.daysToNext)
          : C.training.etaNone;

  const stats = statsOfSquad(p);
  const focused = pkg ? focusAttrsOf(pkg.focus) : [];
  /** The attribute's rise over the cycle: his overall's, plus what the plan adds to it alone. */
  const riseOf = (k: StatKey): number => {
    if (stats[k] >= HIGH || !(focused.includes(k) || (next?.offsets[k] ?? 0) > 0)) return 0;
    const own = (soFar ? (p.attrOffsets[k] ?? 0) - (soFar.offsetsStart[k] ?? 0) : 0) + (next?.offsets[k] ?? 0);
    return Math.max(0, own + gain);
  };
  const rises = STAT_ORDER.map((k) => ({ k, rise: riseOf(k) }));
  const shown = all ? rises : rises.filter((r) => r.rise >= 0.05);

  return (
    <li className={cx("card-frame flex min-w-0 flex-col p-3.5", `card-${baseRarityOf(ovr)}`)}>
      <div className="relative flex items-center gap-3">
        <span className="w-9 shrink-0 text-center leading-none" title={C.player.overall}>
          <span className={cx("display block text-[1.4rem] font-bold leading-none tabular-nums", ovr >= 90 ? "text-blue-bright" : ovr >= 80 ? "text-amber-200" : "text-ink")}>{ovr}</span>
          <span className="display mt-1 block text-[11px] font-semibold uppercase text-faint">{C.common.ovr}</span>
        </span>
        <span className="h-10 w-px shrink-0 bg-line" aria-hidden />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold leading-tight text-ink">{p.name}</h3>
          <p className="mt-1 flex flex-wrap gap-x-3 text-[13px] text-sub">
            <PhaseChip phase={agePhase(save, p)} />
            <span>{reserve ? C.hub.cardReserve : C.player.age(squadAge(save, p))}</span>
          </p>
        </div>
        <span title={C.training.cycle.gainCycle} className={cx("display shrink-0 text-xl font-bold leading-none tabular-nums", gain > 0.004 ? "text-good" : gain < -0.004 ? "text-bad" : "text-sub")}>
          {Math.abs(gain) > 0.004 ? signed(gain, 2) : "0.00"}
        </span>
      </div>

      <GrowthRoadBar road={road} peak={eta.atPotential && decline <= 0} label={C.training.nextPoint(eta.nextPoint)} className="relative mt-4" />
      <div className="relative mt-1.5 flex flex-wrap justify-between gap-x-3 gap-y-0.5 text-[13px] text-sub">
        <span className={decline > 0 ? "text-bad" : undefined}>{state}</span>
        {eta.atPotential || band.max <= ovr ? null : (
          <span className="tabular-nums text-blue-bright">{band.min === band.max ? C.player.potExact(band.max) : C.player.potBand(band.min, band.max)}</span>
        )}
      </div>

      {shown.length > 0 ? (
        <dl className={cx("relative mt-3 border-t border-line pt-3", all ? "grid grid-cols-2 gap-x-5 gap-y-1.5" : "flex flex-wrap gap-x-5 gap-y-1")}>
          {shown.map(({ k, rise }) => (
            <div key={k} className={cx("flex min-w-0 items-baseline gap-2 text-[13px]", all && "justify-between")}>
              <dt className={cx("truncate", rise >= 0.05 ? "text-ink" : "text-sub")}>{t.STAT_LABELS[k]}</dt>
              <dd className="flex shrink-0 items-baseline gap-1.5 tabular-nums">
                {rise >= 0.05 ? <span className="font-semibold text-good">{signed(rise, 1)}</span> : null}
                <span className="font-semibold text-ink">{stats[k]}</span>
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </li>
  );
}
