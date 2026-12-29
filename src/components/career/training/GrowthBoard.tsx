"use client";

/**
 * Who is growing: one horizontal card a player. His overall, what four weeks
 * like this one give him, the road to his next point and his potential, how
 * well he knows the game plan, and the attribute he works on, set in place.
 * "All attributes" opens the six of every card at once.
 */

import { useMemo, useState } from "react";
import { useCopy } from "@/content/copy";
import type { CareerCopy } from "@/content/careerCopy";
import { baseRarityOf } from "@/engine/cards";
import { playerFits } from "@/engine/career/gamePlan";
import type { CareerSave, PlayerTweak, SquadPlayer } from "@/engine/career/types";
import type { StatKey, StylePick } from "@/engine/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { autoFocusOf, projectTrainingPackage, runningPackageOf, trainingOf, type PlayerProjection } from "@/store/careerTraining";
import { agePhase, potBandOfSquad, squadAge, squadTrainingEta, squadTrainingProjection, statsOfSquad } from "@/components/career/careerUi";
import { PhaseChip } from "@/components/career/PhaseChip";
import { growthRoadOf } from "@/components/career/training/growthRoad";
import { GrowthRoadBar } from "@/components/career/training/GrowthRoadBar";
import { Hint } from "@/components/ui/Hint";
import { ChevronRightIcon } from "@/components/ui/icons";

export const STAT_ORDER: readonly StatKey[] = ["offense", "defense", "mechanics", "consistency", "experience", "clutch"];
/** The cards look four weeks ahead. */
const AHEAD_DAYS = 28;

const signed = (v: number, digits: number): string => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(digits)}`;

export function GrowthBoard({ save, plan, C }: { save: CareerSave; plan: StylePick; C: CareerCopy }) {
  const [all, setAll] = useState(false);
  const running = save.phase === "running";
  const projected = useMemo(
    () => (running ? projectTrainingPackage(save, runningPackageOf(save), { toDay: save.clock.day + AHEAD_DAYS - 1 }).players : []),
    [running, save],
  );
  // The starters in their seats, then the reserve.
  const squad = [
    ...save.starterIds.map((id) => save.squad.find((p) => p.id === id)).filter((p): p is SquadPlayer => Boolean(p)),
    ...save.squad.filter((p) => !save.starterIds.includes(p.id)),
  ];
  return (
    <section data-tour="training-growth">
      <div className="mb-3 flex min-h-11 items-center justify-between gap-3 max-sm:-my-1 max-sm:mb-0">
        <h2 className="card-title flex items-center gap-2">
          {C.training.growth}
          <Hint label={C.training.growth}>{C.training.matchXpHint}</Hint>
        </h2>
        <button type="button" aria-expanded={all} onClick={() => setAll((v) => !v)} className="-mr-2 flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-sub transition-colors hover:text-ink">
          {C.training.allAttributes}
          <ChevronRightIcon className={cx("size-4 transition-transform", all ? "-rotate-90" : "rotate-90")} />
        </button>
      </div>
      <ul className={cx("grid gap-3 max-sm:gap-2", squad.length % 3 === 1 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3")}>
        {squad.map((p) => (
          <GrowthCard key={p.id} save={save} p={p} plan={plan} next={projected.find((x) => x.id === p.id) ?? null} all={all} C={C} />
        ))}
      </ul>
    </section>
  );
}

/** The attribute he works on: the staff's pick, one of the six, or a rest. */
function FocusSelect({ save, p, C }: { save: CareerSave; p: SquadPlayer; C: CareerCopy }) {
  const t = useCopy();
  const W = C.training.week;
  const setPlayerWork = useCareerStore((s) => s.setPlayerWork);
  const tweak = trainingOf(save).tweaks?.[p.id];
  const value = tweak?.rest ? "rest" : (tweak?.focus ?? "staff");
  const pick = (v: string) => {
    const kept: PlayerTweak = tweak?.workload ? { workload: tweak.workload } : {};
    if (v === "staff") setPlayerWork(p.id, Object.keys(kept).length > 0 ? kept : null);
    else setPlayerWork(p.id, v === "rest" ? { rest: true } : { ...kept, focus: v as StatKey });
  };
  return (
    <label className="flex min-w-0 items-center justify-between gap-3 text-[13px] text-sub">
      <span className="shrink-0">{W.focus}</span>
      <span className="relative block min-w-0">
        <select
          aria-label={`${p.name}: ${W.focus}`}
          value={value}
          disabled={save.phase !== "running"}
          onChange={(e) => pick(e.target.value)}
          className="h-11 w-full cursor-pointer appearance-none truncate rounded-lg border border-line bg-surface pl-3 pr-8 text-sm font-semibold text-ink enabled:hover:bg-surface-strong disabled:cursor-default disabled:opacity-60 sm:h-9 [&>option]:bg-surface-strong"
        >
          <option value="staff">{W.focusStaff(t.STAT_LABELS[autoFocusOf(save, p)])}</option>
          {STAT_ORDER.map((k) => <option key={k} value={k}>{t.STAT_LABELS[k]}</option>)}
          <option value="rest">{W.focusRest}</option>
        </select>
        <ChevronRightIcon className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 rotate-90 text-sub" />
      </span>
    </label>
  );
}

function GrowthCard({ save, p, plan, next, all, C }: { save: CareerSave; p: SquadPlayer; plan: StylePick; next: PlayerProjection | null; all: boolean; C: CareerCopy }) {
  const t = useCopy();
  const ovr = Math.round(p.overall);
  const reserve = !save.starterIds.includes(p.id);
  const eta = squadTrainingEta(save, p);
  const decline = eta.splitCapped ? 0 : squadTrainingProjection(save, p).weeklyDecline;
  const end = next?.overallEnd ?? p.overall;
  // Past his prime the four weeks count the decline too.
  const gain = decline > 0 ? end - p.overall : (next?.gain ?? 0);
  const band = potBandOfSquad(save, p);
  const road = growthRoadOf({ now: p.overall, end, band });
  const fits = playerFits(p);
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

  return (
    <li className={cx("card-frame flex min-w-0 flex-col p-3.5 max-sm:p-3", `card-${baseRarityOf(ovr)}`)}>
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
        <span className="shrink-0 text-right">
          <span className={cx("display block text-xl font-bold leading-none tabular-nums", gain > 0.004 ? "text-good" : gain < -0.004 ? "text-bad" : "text-sub")}>
            {Math.abs(gain) > 0.004 ? signed(gain, 2) : "0.00"}
          </span>
          <span className="mt-1 block text-[13px] leading-tight text-sub">{C.training.week.fourWeeks}</span>
        </span>
      </div>

      <GrowthRoadBar road={road} peak={eta.atPotential && decline <= 0} label={C.training.nextPoint(eta.nextPoint)} className="relative mt-4 max-sm:mt-2.5" />
      <div className="relative mt-1.5 flex max-sm:mt-0.5 flex-wrap justify-between gap-x-3 gap-y-0.5 text-[13px] text-sub">
        <span className={decline > 0 ? "text-bad" : undefined}>{state}</span>
        {eta.atPotential || band.max <= ovr ? null : (
          <span className="tabular-nums text-blue-bright">{band.min === band.max ? C.player.potExact(band.max) : C.player.potBand(band.min, band.max)}</span>
        )}
      </div>

      <dl className="relative mt-3 grid grid-cols-2 gap-x-5 border-t border-line pt-3 text-[13px] max-sm:mt-2 max-sm:pt-2" aria-label={C.training.week.knows}>
        {([plan.game, plan.plays] as const).map((k) => {
          const share = Math.round(fits[k] * 100);
          return (
            <div key={k} className="min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <dt className="truncate text-sub">{C.gamePlan.styles[k]}</dt>
                <dd className="shrink-0 font-semibold tabular-nums text-ink">{share}%</dd>
              </div>
              <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/10 max-sm:hidden" aria-hidden>
                <span className="block h-full rounded-full bg-blue-bright" style={{ width: `${share}%` }} />
              </span>
            </div>
          );
        })}
      </dl>

      <div className="relative mt-3 max-sm:mt-1.5"><FocusSelect save={save} p={p} C={C} /></div>

      {all ? (
        <dl className="relative mt-3 grid grid-cols-2 gap-x-5 gap-y-1.5 border-t border-line pt-3">
          {STAT_ORDER.map((k) => {
            // The attribute's rise in four weeks: his overall's, plus what his own work adds to it alone.
            const own = next?.offsets[k] ?? 0;
            const rise = own > 0.005 ? Math.max(0, own + gain) : 0;
            return (
              <div key={k} className="flex min-w-0 items-baseline justify-between gap-2 text-[13px]">
                <dt className={cx("truncate", rise >= 0.05 ? "text-ink" : "text-sub")}>{t.STAT_LABELS[k]}</dt>
                <dd className="flex shrink-0 items-baseline gap-1.5 tabular-nums">
                  {rise >= 0.05 ? <span className="font-semibold text-good">{signed(rise, 1)}</span> : null}
                  <span className="font-semibold text-ink">{stats[k]}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      ) : null}
    </li>
  );
}
