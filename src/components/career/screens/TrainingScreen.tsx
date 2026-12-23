"use client";

/**
 * Training: the plan of the cycle, and who grows with it.
 * The plan leads, its four choices changed in place; the players' cards answer
 * to a change before it is applied: the picked plan runs through the same flow that applies it
 * (`setTrainingPackageFlow`), on a copy of the career.
 */

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import { useSettings } from "@/store/settingsStore";
import { projectTrainingPackage, setTrainingPackageFlow, trainingBlockOf } from "@/store/careerTraining";
import { dateOfDay, gearTrainingBonus, useCareerSave, userTeamPreview } from "@/components/career/careerUi";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { formatDateTiny } from "@/components/career/dateText";
import { ErrorBanner } from "@/components/career/hub/hubShared";
import { MatchdayModeSetting } from "@/components/career/MatchdayModeSetting"; // rc9 MATCHDAY
import { GrowthBoard } from "@/components/career/training/GrowthBoard";
import { PlanDesk } from "@/components/career/training/PlanDesk";
import { packageOfPicks, picksOf, samePicks, type Picks } from "@/components/career/training/planDraft";
import { TeamAttributes } from "@/components/career/training/TeamAttributes";
import { TrainingBoosts } from "@/components/career/training/TrainingBoosts";
import { WeeklyScrims, weekScrimsOf } from "@/components/career/training/WeeklyScrims";
import { Toggle } from "@/components/ui/Toggle";

export function TrainingScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  const t = useCopy();
  const C = useCareerCopy();
  const setTrainingPackage = useCareerStore((s) => s.setTrainingPackage);
  const playingId = useCareerStore((s) => s.scrimPlayback?.id);
  const router = useRouter();
  const requestedEdit = useSearchParams().get("edit") === "1";
  const showReports = useSettings((s) => s.careerTrainingReports);
  const setSettings = useSettings((s) => s.set);
  const [draft, setDraft] = useState<{ cycle: string; picks: Picks } | null>(null);

  const block = useMemo(() => (save ? trainingBlockOf(save) : null), [save]);
  // A draft belongs to the plan it changes: a new cycle, or a plan the coach started, drops it.
  const cycle = save && block ? `${save.clock.seasonIndex}:${block.period.startDay}:${JSON.stringify(block.package)}` : "";
  const picks = useMemo(() => (draft?.cycle === cycle ? draft.picks : picksOf(block?.package ?? null)), [draft, cycle, block]);
  // The career as it would run on the picked plan, today's session included.
  const view = useMemo(() => {
    const pkg = packageOfPicks(picks);
    return save && block && pkg && !samePicks(picks, picksOf(block.package)) ? setTrainingPackageFlow(save, pkg).save : save;
  }, [save, block, picks]);
  const after = useMemo(() => (view === save || !view ? block : trainingBlockOf(view)), [view, save, block]);
  const projected = useMemo(() => (view && after ? projectTrainingPackage(view, after.package).players : []), [view, after]);

  if (!mounted || !save || !block || !view || !after) {
    return (
      <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6" aria-busy>
        <div className="mb-4 h-11 w-52 max-w-full animate-pulse rounded-lg bg-white/5 sm:mb-6" />
        <div className="h-[24rem] animate-pulse rounded-xl bg-white/5 sm:h-[36rem]" />
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[0, 1, 2].map((i) => <div key={i} className="h-44 animate-pulse rounded-xl bg-white/5" />)}
        </div>
      </div>
    );
  }

  const running = save.phase === "running";
  const current = picksOf(block.package);
  const pkg = packageOfPicks(picks);
  const scrims = weekScrimsOf(save, playingId);
  const lastPlan = block.lastPlan;
  const start = (next: NonNullable<typeof pkg>) => {
    setTrainingPackage(next);
    setDraft(null);
    if (requestedEdit) router.replace("/career/training");
  };

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <CareerPageTitle />
      <ErrorBanner />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 lg:col-span-2">
          <PlanDesk
            block={block}
            after={after}
            running={running}
            startsTomorrow={Boolean(block.cycle && save.clock.day < block.cycle.fromDay)}
            endDate={formatDateTiny(C.dates, dateOfDay(save.clock.seasonIndex, block.period.endDay, save))}
            picks={picks}
            current={current}
            recommended={picksOf(block.recommended)}
            onPicks={(next) => setDraft({ cycle, picks: next })}
            onReset={() => setDraft(null)}
            onSubmit={() => (pkg ? start(pkg) : undefined)}
            onRestart={!block.running && lastPlan ? () => start(lastPlan) : null}
            openFirst={!block.running || requestedEdit}
            statLabels={t.STAT_LABELS}
            C={C}
          />
        </div>

        {save.squad.length > 0 ? (
          <div className="min-w-0 lg:col-span-2">
            <GrowthBoard save={save} view={view} projected={projected} C={C} />
          </div>
        ) : null}

        <div className="mt-2 min-w-0">
          <TeamAttributes stats={userTeamPreview(save).stats} C={C} />
        </div>
        <div className="min-w-0 space-y-4 lg:mt-2">
          <TrainingBoosts save={save} C={C} coachPlans={block.coachPlans} gearPct={Math.round(gearTrainingBonus(save.finances.gear) * 100)} />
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
