"use client";

/**
 * A coach on the market, on the players' card: his overall, what he
 * adds to training, his specialty and his wage. Every number comes from the
 * functions that run it (`coachEffectsFor`, `coachImpactFor`).
 */

import { useMemo, type ReactNode } from "react";
import { CAREER_PLAN } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { coachEffectsFor } from "@/engine/career/development";
import type { CareerSave, CoachState } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { coachImpactFor } from "@/store/careerTraining";
import { wageLabel } from "@/components/career/careerUi";
import { PlayerCardTile } from "@/components/career/PlayerCardTile";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { LockIcon } from "@/components/ui/icons";

type StatLabels = Record<string, string>;

/** Everything a coach does, for the "?" beside his training effect. */
function CoachEffects({ impact, coach, C, statLabels }: { impact: ReturnType<typeof coachImpactFor>; coach: CoachState; C: CareerCopy; statLabels: StatLabels }) {
  const K = C.training.cycle.coach;
  const M = C.market;
  const fx = coachEffectsFor(coach);
  return (
    <span className="grid gap-1.5">
      <span className="tabular-nums">
        {M.gainPerStarter}: +{impact.perStarter.toFixed(2)}
      </span>
      <span>{K.qualityEffect(impact.efficiencyPct)}</span>
      <span>{K.experienceHint(impact.planQualityPct, impact.wearCutPct)}</span>
      <span>
        {C.training.cycle.objectives[impact.specialty]}: {K.specialtyEffect(Math.round(CAREER_PLAN.coach.specialtyBoost * 100))}
      </span>
      <span>{M.coachBonus(statLabels[coach.bonusType] ?? coach.bonusType)}</span>
      {fx.ratingMod > 0 ? <span>{M.coachRating(fx.ratingMod)}</span> : null}
      {coach.bestCard ? <span>{M.coachBestCard(coach.bestCard)}</span> : null}
    </span>
  );
}

/** What a coach is judged by, as label and value pairs: the card, and the coach in post, lay them out. */
export function useCoachFacts(save: CareerSave, coach: CoachState, C: CareerCopy, statLabels: StatLabels): { key: string; label: ReactNode; value: ReactNode }[] {
  const impact = useMemo(() => coachImpactFor(save, coach), [save, coach]);
  const training = coachEffectsFor(coach).trainingPct;
  return [
    {
      key: "training",
      label: (
        <span className="flex items-center gap-1.5">
          {C.training.title}
          <Hint label={C.market.coachEffects}>
            <CoachEffects impact={impact} coach={coach} C={C} statLabels={statLabels} />
          </Hint>
        </span>
      ),
      // Green when he trains the squad better than the coach in post.
      value: <span className={cx("tabular-nums", training > (save.coach ? coachEffectsFor(save.coach).trainingPct : 0) && "text-good")}>+{training}%</span>,
    },
    {
      key: "specialty",
      label: C.training.cycle.coach.specialty,
      value: C.training.cycle.objectives[impact.specialty],
    },
    { key: "wage", label: C.squad.wage, value: <span className="whitespace-nowrap tabular-nums">{wageLabel(C, coach.salaryPerSplit)}</span> },
  ];
}

export function CoachCard({
  save,
  coach,
  C,
  statLabels,
  lockedNote,
  onHire,
}: {
  save: CareerSave;
  coach: CoachState;
  C: CareerCopy;
  statLabels: StatLabels;
  /** rc.35: the ladder gate this coach waits on (an ex-pro before his rung): Hire stays off. */
  lockedNote: string | null;
  onHire: () => void;
}) {
  const facts = useCoachFacts(save, coach, C, statLabels);
  const [wage] = facts.filter((f) => f.key === "wage");
  return (
    <article className="h-full" data-coach-locked={Boolean(lockedNote)}>
      <PlayerCardTile
        row
        // On a phone the wage joins his facts and the button his name; only a lock keeps the line under them.
        baseClassName={lockedNote ? "max-sm:py-1" : "max-sm:hidden"}
        aside={lockedNote ? null : <Button size="sm" className="-my-1 !px-3 sm:hidden" onClick={onHire}>{C.market.hireCoach}</Button>}
        name={coach.name}
        overall={coach.overall}
        role={C.launch.coachTypes[coach.source]}
        dim={lockedNote !== null}
        foot={
          <span className={cx("grid gap-y-1 max-sm:flex max-sm:flex-wrap max-sm:gap-x-4 max-sm:gap-y-0", lockedNote && "opacity-45")}>
            {facts
              .filter((f) => f !== wage)
              .map((f) => (
                <span key={f.key} className="flex items-center justify-between gap-2 max-sm:gap-1.5">
                  <span className={f.key === "specialty" ? "max-sm:hidden" : undefined}>{f.label}</span>
                  <span className="min-w-0 truncate font-semibold text-ink">{f.value}</span>
                </span>
              ))}
            {lockedNote ? null : <span className="font-semibold text-ink sm:hidden">{wage?.value}</span>}
          </span>
        }
        base={
          <span className="flex min-h-8 items-center justify-between gap-3">
            <span className={cx("text-sm font-semibold text-ink", lockedNote && "opacity-45")}>{wage?.value}</span>
            {lockedNote ? (
              <span className="flex min-w-0 items-center gap-1.5 text-[13px] leading-snug text-sub">
                <LockIcon className="size-3.5 shrink-0" />
                {lockedNote}
              </span>
            ) : (
              <Button size="sm" onClick={onHire}>
                {C.market.hireCoach}
              </Button>
            )}
          </span>
        }
      />
    </article>
  );
}
