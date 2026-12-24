"use client";

/**
 * R471, Training: the week leads (five days, one session each, and what a week
 * like it gives), then who grows with it, then the team in numbers and what
 * multiplies the work. Every change applies at once.
 */

import { useMemo } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import { gamePlanOf } from "@/engine/career/gamePlan";
import type { SquadPlayer } from "@/engine/career/types";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import { useSettings } from "@/store/settingsStore";
import { trainingWeekOf } from "@/store/careerTraining";
import { gearTrainingBonus, useCareerSave, userTeamPreview } from "@/components/career/careerUi";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { ErrorBanner } from "@/components/career/hub/hubShared";
import { MatchdayModeSetting } from "@/components/career/MatchdayModeSetting"; // rc9 MATCHDAY
import { GrowthBoard } from "@/components/career/training/GrowthBoard";
import { TeamAttributes } from "@/components/career/training/TeamAttributes";
import { TrainingBoosts } from "@/components/career/training/TrainingBoosts";
import { WeekBoard } from "@/components/career/training/WeekBoard";
import { WeeklyScrims, weekScrimsOf } from "@/components/career/training/WeeklyScrims";
import { Toggle } from "@/components/ui/Toggle";

export function TrainingScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  const C = useCareerCopy();
  const playingId = useCareerStore((s) => s.scrimPlayback?.id);
  const showReports = useSettings((s) => s.careerTrainingReports);
  const setSettings = useSettings((s) => s.set);
  const week = useMemo(() => (save ? trainingWeekOf(save) : null), [save]);

  if (!mounted || !save || !week) {
    return (
      <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6" aria-busy>
        <div className="mb-4 h-11 w-52 max-w-full animate-pulse rounded-lg bg-white/5 sm:mb-6" />
        <div className="h-[34rem] animate-pulse rounded-xl bg-white/5 sm:h-[28rem]" />
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[0, 1, 2].map((i) => <div key={i} className="h-56 animate-pulse rounded-xl bg-white/5" />)}
        </div>
      </div>
    );
  }

  const starters = save.starterIds.map((id) => save.squad.find((p) => p.id === id)).filter((p): p is SquadPlayer => Boolean(p));
  const plan = gamePlanOf(save.identity, starters);
  const scrims = weekScrimsOf(save, playingId);

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <CareerPageTitle />
      <ErrorBanner />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 lg:col-span-2">
          <WeekBoard save={save} week={week} plan={plan} C={C} />
        </div>

        {save.squad.length > 0 ? (
          <div className="min-w-0 lg:col-span-2">
            <GrowthBoard save={save} plan={plan} C={C} />
          </div>
        ) : null}

        <div className="mt-2 min-w-0">
          <TeamAttributes stats={userTeamPreview(save).stats} C={C} />
        </div>
        <div className="min-w-0 space-y-4 lg:mt-2">
          <TrainingBoosts save={save} C={C} gearPct={Math.round(gearTrainingBonus(save.finances.gear) * 100)} />
          {scrims.length > 0 ? <WeeklyScrims save={save} entries={scrims} C={C} title={C.training.weekScrims} /> : null}
        </div>
      </div>

      <section aria-label={C.training.options} className="mt-6 grid items-center gap-x-12 gap-y-4 border-t border-line pt-5 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
        <div className="[&_[role=radio]]:whitespace-normal [&_[role=radio]]:leading-tight">
          <MatchdayModeSetting save={save} />
        </div>
        <Toggle checked={showReports} onChange={(on) => setSettings("careerTrainingReports", on)} label={C.training.cycle.report.showAutomatic} />
      </section>
    </div>
  );
}
