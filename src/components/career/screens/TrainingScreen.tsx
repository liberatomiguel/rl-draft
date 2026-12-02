"use client";

// The cycle’s plan, staff and player development.

import { AppLink } from "@/components/ui/AppLink";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CAREER_CALENDAR, CAREER_TRAINING, SIMULATION } from "@/config/balance";
import { statEffectsFor } from "@/engine/statEffects";
import { useCopy } from "@/content/copy";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import type { CareerSave, SquadPlayer } from "@/engine/career/types";
import type { StatKey } from "@/engine/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import { useSettings } from "@/store/settingsStore";
import { coachTrainingProfileOf, playerEffectOf, trainingBlockOf } from "@/store/careerTraining";
import {
  agePhase,
  clockLabel,
  dateOfDay,
  gearTrainingBonus,
  potBandOfSquad,
  squadAge,
  squadTrainingEta,
  squadTrainingProjection,
  useCareerSave,
  userTeamPreview,
} from "@/components/career/careerUi";
import { formatDateShort, formatDateTiny } from "@/components/career/dateText";
import { ErrorBanner } from "@/components/career/hub/hubShared";
import { PlayerCardTile } from "@/components/career/PlayerCardTile";
import { CoachEffectLines } from "@/components/career/CoachEffects";
import { AlertIcon, BoltIcon, FlameIcon, ScaleIcon, ShieldIcon, StarCoachIcon, SwordsIcon, TargetIcon, WhistleIcon } from "@/components/ui/icons";
import {
  OBJECTIVE_TONE,
  ObjectiveIcon,
  PlanPicker,
  PlanRows,
  PromiseBar,
  WeeklyScrimRecap,
} from "@/components/career/training/TrainingPackageParts";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Toggle } from "@/components/ui/Toggle";
import { MatchdayModeSetting } from "@/components/career/MatchdayModeSetting"; // rc9 MATCHDAY

const ATTRIBUTE_ICONS = {
  mechanics: BoltIcon, consistency: ScaleIcon, clutch: FlameIcon,
  offense: TargetIcon, defense: ShieldIcon, experience: StarCoachIcon,
} as const;

export function TrainingScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  const t = useCopy();
  const C = useCareerCopy();
  const setTrainingPackage = useCareerStore((s) => s.setTrainingPackage);
  const setCoachPlans = useCareerStore((s) => s.setTrainingCoachPlans);
  const scrimPlaying = useCareerStore((s) => Boolean(s.scrimPlayback));
  const [editing, setEditing] = useState(false);
  const router = useRouter();
  const requestedEdit = useSearchParams().get("edit") === "1";
  const showEditor = editing || requestedEdit;
  const closeEditor = () => { setEditing(false); if (requestedEdit) router.replace("/career/training"); };
  const showReports = useSettings((s) => s.careerTrainingReports);
  const setSettings = useSettings((s) => s.set);

  const block = useMemo(() => (save ? trainingBlockOf(save) : null), [save]);

  if (!mounted || !save || !block) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-3 py-5 sm:px-4" aria-busy>
        <div className="h-10 w-52 animate-pulse rounded-lg bg-white/5" />
        <div className="h-40 animate-pulse rounded-2xl bg-white/5" />
        <div className="h-32 animate-pulse rounded-2xl bg-white/5" />
      </div>
    );
  }

  const D = C.dates;
  const Y = C.training.cycle;
  const clock = clockLabel(save);
  const coachProfile = coachTrainingProfileOf(save.coach);
  const running = save.phase === "running";
  const pkg = block.package;
  const objective = pkg?.objective ?? null;
  const tone = objective ? OBJECTIVE_TONE[objective] : { text: "text-sub" };

  // Engine truth: Mon-Fri sessions; a committed week trains at half load.
  const matchPrepWeek = save.pendingEventDef !== null;
  const trainingWeek = !matchPrepWeek && (clock.kind === "open" || clock.kind === "preseason");
  const trainingWeekPct = Math.round(CAREER_CALENDAR.trainingWeekBonus * 100);
  const sessionToday = running && clock.dow <= CAREER_TRAINING.trainingDaysPerWeek;
  const gearPct = Math.round(gearTrainingBonus(save.finances.gear) * 100);

  const teamNow = userTeamPreview(save);
  const effects = statEffectsFor(teamNow.stats);

  const endDate = formatDateTiny(D, dateOfDay(save.clock.seasonIndex, block.period.endDay, save));
  const soFar = block.promise ? block.promise.paid + block.promise.held : 0;
  const cycleNo = Y.cycleOf(block.period.index + 1, block.period.count);
  const sessionText = sessionToday && matchPrepWeek ? C.training.matchPrepWeek : sessionToday ? C.training.sessionToday : C.training.noSessionToday;

  const coachControls = (
    <section data-tour="training-coach" className="mt-3 border-t border-line pt-3">
      <div className="flex items-start gap-2.5">
        <WhistleIcon className="mt-0.5 size-5 shrink-0 text-blue-bright" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink">{coachProfile?.name ?? C.training.noCoachTitle}</p>
          {save.coach ? <CoachEffectLines coach={save.coach} compact className="mt-1" /> : null}
        </div>
        {save.coach ? (
          <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">{Math.round(save.coach.overall)} <span className="text-xs font-normal text-sub">{C.common.ovr}</span></span>
        ) : (
          <AppLink href="/career/market#coaches" className="shrink-0 text-xs font-medium text-blue-bright hover:underline">{Y.hireCoach}</AppLink>
        )}
      </div>
      {coachProfile ? <div className="mt-2.5"><Toggle checked={block.coachPlans} onChange={setCoachPlans} label={Y.coachPlans(coachProfile.name)} hint={Y.coachPlansHint} disabled={!running} /></div> : null}
      {gearPct > 0 ? (
        <AppLink href="/career/finances" className="mt-2 inline-block text-xs text-blue-bright hover:underline">{C.training.facilityEffect(gearPct)}</AppLink>
      ) : null}
    </section>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-5 sm:px-4">
      <SectionTitle title={C.training.title} right={<Badge tone="neutral">{formatDateShort(D, clock.date)}</Badge>} />

      <ErrorBanner />

      {/* The plan and what it does to the squad on the left; the coach, the week's scrims and the report switch on the right. */}
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          {/* 1: the lead block. A running plan (its gain as the figure, the cycle as a bar, the four choices as cards) or the picker. */}
          {block.running && block.cycle ? (
            <Panel data-tour="training-cycle" className="rise-in overflow-clip p-0">
              <div className="p-4 sm:p-[18px]">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="kicker">{cycleNo}</p>
                    <p className="display mt-2 flex items-center gap-2 text-2xl font-bold leading-none text-ink">
                      <span className={cx("shrink-0", tone.text)}>
                        <ObjectiveIcon objective={objective} className="size-6" />
                      </span>
                      <span className="truncate">{objective ? Y.objectives[objective] : Y.by.base}</span>
                    </p>
                    <p className="mt-2 text-[13px] text-faint">{Y.by[block.author] ?? ""}</p>
                  </div>
                  <p className="shrink-0 text-right text-[13px] tabular-nums text-sub">{Y.daysLeft(block.cycle.daysLeft)}</p>
                </div>
                <div
                  className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                  role="progressbar"
                  aria-label={Y.title}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(block.cycle.progress * 100)}
                >
                  <span className="block h-full rounded-full bg-blue-bright" style={{ width: `${Math.round(block.cycle.progress * 100)}%` }} />
                </div>
                <p className="mt-2 text-xs text-faint">
                  {save.clock.day < block.cycle.fromDay ? Y.startsTomorrow : Y.dayOf(block.cycle.dayOf, block.cycle.length)} · {Y.endsOn(endDate)}
                </p>
              </div>
              {block.promise ? (
                <div className="border-t border-line p-4 sm:p-[18px]">
                  <PromiseBar promise={block.promise} C={C} />
                </div>
              ) : null}
              <div className="border-t border-line p-4 sm:p-[18px]">
                <PlanRows pkg={pkg} C={C} statLabels={t.STAT_LABELS} />
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-sub">
                  <li className="flex items-center gap-1.5">
                    <span className={cx("h-1.5 w-1.5 rounded-full", sessionToday ? "bg-good" : "bg-white/25")} aria-hidden />
                    {sessionText}
                    {trainingWeek ? <span className="text-faint">· +{trainingWeekPct}% · {C.hub.trainingWeek}</span> : null}
                  </li>
                  {pkg && pkg.scrimsPerWeek > 0 ? (
                    <li className="flex items-center gap-1.5">
                      <SwordsIcon className="h-4 w-4" />
                      {Y.scrimsDone(block.scrims.done, block.scrims.planned)}
                      {block.scrims.done > 0 && !scrimPlaying ? <span className="text-faint">· {Y.record(block.scrims.won, block.scrims.lost)}</span> : null}
                    </li>
                  ) : null}
                  <li className={cx("flex items-center gap-1.5", block.unavailabilityPts > 0 ? "" : "text-faint")}>
                    <AlertIcon className="h-4 w-4" />
                    {block.unavailabilityPts > 0 ? Y.risk(block.unavailabilityPts.toFixed(1)) : Y.noRisk}
                  </li>
                </ul>
                {coachControls}
                {running && !showEditor ? (
                  <Button variant="secondary" size="md" className="mt-5 min-h-11 w-full sm:w-auto" onClick={() => setEditing(true)}>
                    {Y.adjust}
                  </Button>
                ) : null}
              </div>
              {running && showEditor ? (
                <div className="border-t border-line p-4 sm:p-[18px]" data-training-editor="adjust">
                  <PlanPicker
                    key={`adjust:${save.clock.seasonIndex}:${block.period.startDay}`}
                    save={save}
                    C={C}
                    statLabels={t.STAT_LABELS}
                    initial={pkg}
                    recommended={block.recommended}
                    lastPlan={null}
                    soFar={soFar}
                    onSubmit={(p) => {
                      setTrainingPackage(p);
                      closeEditor();
                    }}
                    onCancel={closeEditor}
                  />
                </div>
              ) : null}
            </Panel>
          ) : (
            <Panel data-tour="training-cycle" strong className="rise-in p-4">
              <div className="card-head">
                <h2 className="card-title">{Y.pickTitle}</h2>
                <span className="text-xs tabular-nums text-faint">
                  {cycleNo} · {Y.daysLeft(block.period.daysLeft)}
                </span>
              </div>
              {running ? (
                <>
                  <div className="mb-4">{coachControls}</div>
                  <PlanPicker
                    key={`start:${save.clock.seasonIndex}:${block.period.startDay}`}
                    save={save}
                    C={C}
                    statLabels={t.STAT_LABELS}
                    initial={null}
                    recommended={block.recommended}
                    lastPlan={block.lastPlan}
                    onSubmit={(p) => setTrainingPackage(p)}
                  />
                </>
              ) : (
                <div><p className="text-sm text-sub">{Y.paused}</p>{coachControls}</div>
              )}
            </Panel>
          )}

          {/* 2: the squad's growth, one card per player */}
          <section data-tour="training-growth" className="rise-in" style={{ animationDelay: "60ms" }}>
            <h2 className="card-title mb-3">{C.training.plan.squadGrowth}</h2>
            {save.squad.length === 0 ? (
              <Panel className="p-5 text-sm text-sub">{C.training.growthEmpty}</Panel>
            ) : (
              <div className="grid gap-2.5 min-[560px]:grid-cols-2">
                {save.squad.map((p) => (
                  <GrowthCard key={p.id} save={save} p={p} C={C} statLabels={t.STAT_LABELS} />
                ))}
              </div>
            )}
            <p className="mt-3 text-[13px] text-faint">{C.training.matchXpHint}</p>
          </section>
        </div>

        <aside className="min-w-0 space-y-4">
          <Panel className="p-4"><WeeklyScrimRecap save={save} C={C} /></Panel>
          <MatchdayModeSetting save={save} />
          <Panel className="p-4">
            <Toggle checked={showReports} onChange={(on) => setSettings("careerTrainingReports", on)} label={Y.report.showAutomatic} />
          </Panel>
        </aside>
      </div>

      <Panel className="p-4">
        <div className="card-head">
          <h2 className="card-title">{C.training.effectsTitle}</h2>
        </div>
        <p className="mb-3 text-xs text-sub">{C.training.effectBaseline(SIMULATION.statBaseline)}</p>
        <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {effects.map((e) => {
            const Icon = ATTRIBUTE_ICONS[e.key];
            const stat = Math.round(teamNow.stats[e.key]);
            return (
              <li key={e.key} className="flex min-w-0 flex-col rounded-lg border border-line bg-bg/45 p-3">
                <div className="flex items-center gap-2">
                  <Icon className="size-4 shrink-0 text-blue-bright" />
                  <h3 className="min-w-0 flex-1 text-sm font-semibold text-ink">{t.STAT_LABELS[e.key]}</h3>
                  <span className="display text-base font-bold tabular-nums text-ink">{stat}</span>
                </div>
                <ProgressBar value={stat / 100} tone="blue" className="mt-2 h-1" label={t.STAT_LABELS[e.key]} />
                <p className="mt-2 text-xs leading-relaxed text-sub">{C.training.effectDescription[e.key]}</p>
                <p className={cx("mt-auto pt-2 text-xs tabular-nums", e.value > 0 ? "text-good" : e.value < 0 ? "text-bad" : "text-faint")}>
                  {e.unit === "rating" ? C.training.effectRating(e.value) : C.training.effectPct(e.value)} · {C.training.effectWhen[e.when]}
                </p>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// A squad player's growth: his card, the next point, and the attributes that move
// ---------------------------------------------------------------------------

function GrowthCard({ save, p, C, statLabels }: { save: CareerSave; p: SquadPlayer; C: CareerCopy; statLabels: Record<string, string> }) {
  const band = potBandOfSquad(save, p);
  const phase = agePhase(save, p);
  const age = squadAge(save, p);
  const eta = squadTrainingEta(save, p);
  const proj = squadTrainingProjection(save, p);
  const weeklyDecline = eta.splitCapped ? 0 : proj.weeklyDecline;
  const offsets = (Object.entries(playerEffectOf(save, p.id).offsets) as [StatKey, number][]).filter(([, v]) => v > 0);
  const top = Math.max(0.01, ...offsets.map(([, v]) => v));
  return (
    <PlayerCardTile
      rarityFrame
      name={p.name}
      overall={p.overall}
      age={age}
      band={band}
      phase={phase}
      footer={
        <div>
          <div className="flex items-baseline justify-between gap-3 text-[13px]">
            <span className="text-ink">
              {eta.atPotential ? (eta.splitCapped ? C.training.etaAtPotential : C.training.etaAtPeak) : C.training.nextPoint(eta.nextPoint)}
            </span>
            <span className={cx("shrink-0 text-xs", eta.daysToNext !== null && !eta.atPotential ? "text-good" : "text-faint")}>
              {eta.atPotential ? "" : eta.daysToNext !== null ? C.training.etaDays(eta.daysToNext) : C.training.etaNone}
            </span>
          </div>
          <ProgressBar value={eta.progress} tone={eta.atPotential || phase === "prime" ? "gold" : eta.daysToNext !== null ? "good" : "blue"} className="mt-1.5 h-1.5" label={C.training.growth} />
          <p className="mt-1.5 text-xs text-faint">{C.training.perWeekOverall(proj.weeklyOverall.toFixed(2))}</p>
          {weeklyDecline > 0 ? <p className="mt-0.5 text-xs text-bad">{C.training.declineLine(weeklyDecline.toFixed(2))}</p> : null}
          {offsets.length > 0 ? (
            <ul className="mt-3 space-y-1.5 border-t border-line pt-2.5">
              {offsets.map(([k, v]) => (
                <li key={k} className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 text-xs">
                  <span className="truncate text-sub">{statLabels[k] ?? k}</span>
                  <span className="h-1 overflow-hidden rounded-full bg-white/10" aria-hidden>
                    <span className="block h-full rounded-full bg-blue-bright/70" style={{ width: `${Math.round((v / top) * 100)}%` }} />
                  </span>
                  <span className="text-right tabular-nums text-ink">+{v.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      }
    />
  );
}
