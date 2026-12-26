"use client";

/** The coach in post, with his contract, then the coaches on the market. */

import { useMemo, useState } from "react";
import { CAREER_LADDER, CAREER_UNLOCKS } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { CareerCopy } from "@/content/careerCopy";
import { gateRepOf } from "@/engine/career/established";
import { coachHireRefusalFor } from "@/engine/career/ladder";
import type { CareerSave, CoachState } from "@/engine/career/types";
import { useUrlState } from "@/lib/urlState";
import { coachCandidatesFor } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { CoachCard, useCoachFacts } from "@/components/career/market/CoachCard";
import { CoachReleaseModal, CoachRenewal, coachEndOf } from "@/components/career/market/CoachContract";
import { CoachDevelopment } from "@/components/career/training/CoachHireCard";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { LockIcon } from "@/components/ui/icons";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Tabs } from "@/components/ui/Tabs";

const TYPES = ["all", "generated", "dataset", "real"] as const;

/** The coach in post on the club's colour, his contract, and what can be done with it. */
function CoachInPost({ save, coach, C, statLabels, onRelease }: { save: CareerSave; coach: CoachState; C: CareerCopy; statLabels: Record<string, string>; onRelease: () => void }) {
  const end = coachEndOf(save, C);
  const facts = useCoachFacts(save, coach, C, statLabels);
  const M = C.market;
  return (
    <section className="panel overflow-hidden">
      <div className="flex max-sm:flex-col">
        <h2 aria-label={`${M.currentCoach}: ${coach.name}`} className="flex min-w-0 items-center gap-3 bg-club px-4 py-2.5 text-club-ink sm:py-3 sm:pl-5 sm:pr-11 sm:[clip-path:polygon(0_0,100%_0,calc(100%-1rem)_100%,0_100%)]">
          <span className="display text-xl font-semibold leading-none tabular-nums">{Math.round(coach.overall)}</span>
          <span className="display min-w-0 truncate text-lg font-bold uppercase leading-tight">{coach.name}</span>
        </h2>
        <dl className="grid min-w-0 flex-1 grid-cols-2 gap-x-8 gap-y-2 px-4 py-2.5 sm:gap-y-3 sm:py-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-12 sm:px-6">
          {[
            ...facts,
            {
              key: "contract",
              label: (
                <span className="flex items-center gap-1.5">
                  {M.coachEnds}
                  <Hint label={C.launch.coachDetails}>
                    <CoachDevelopment coach={coach} C={C} />
                  </Hint>
                </span>
              ),
              value: (
                <span className={end.due ? "text-orange-bright" : undefined}>{end.text ?? C.launch.coachDealOpen}</span>
              ),
            },
          ].map((f) => (
            <div key={f.key} className="min-w-0">
              <dt className="text-[13px] leading-snug text-sub">{f.label}</dt>
              <dd className="mt-0.5 text-[15px] font-semibold leading-snug text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-line p-4 max-sm:gap-2 max-sm:p-3 sm:px-5 sm:py-3">
        <CoachRenewal save={save} C={C} />
        <Button variant="danger" className="max-sm:w-full sm:ml-auto" onClick={onRelease}>
          {M.releaseCoach}
        </Button>
      </div>
    </section>
  );
}

export function CoachesTab({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const t = useCopy();
  const hireCoach = useCareerStore((s) => s.hireCoach);
  const [type, setType] = useUrlState("type", TYPES, "all");
  const [confirmFire, setConfirmFire] = useState(false);
  const coaches = useMemo(() => coachCandidatesFor(save), [save]);
  const M = C.market;
  const coach = save.coach;

  // v0.3: a coach is earned. The tab stays visible, the door is locked.
  if (gateRepOf(save) < CAREER_UNLOCKS.coachRep) {
    return (
      <section className="panel px-5 py-12 text-center">
        <LockIcon className="mx-auto size-6 text-sub" />
        <p className="mt-3 text-[15px] font-semibold text-ink">{M.coachLockedAt(CAREER_UNLOCKS.coachRep)}</p>
        <ProgressBar value={save.reputation / CAREER_UNLOCKS.coachRep} className="mx-auto mt-4 h-2 max-w-60" label={C.common.reputation} />
      </section>
    );
  }

  const shown = coaches.filter((c) => c.id !== coach?.id && (type === "all" || c.source === type)).sort((a, b) => b.overall - a.overall);
  return (
    <div className="space-y-3 sm:space-y-4">
      {coach ? <CoachInPost save={save} coach={coach} C={C} statLabels={t.STAT_LABELS} onRelease={() => setConfirmFire(true)} /> : null}

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-2 max-sm:gap-y-0 max-sm:pt-0">
        <h2 className="section-title flex items-center gap-2">
          {C.launch.coachShortlist}
          {coach ? <Hint label={C.launch.coachShortlist}>{M.replaceWarning}</Hint> : null}
        </h2>
        <Tabs
          size="sm"
          className="max-sm:flex-wrap"
          label={C.launch.coachShortlist}
          value={type}
          onChange={setType}
          items={TYPES.filter((v) => v === "all" || coaches.some((c) => c.source === v)).map((v) => ({ value: v, label: v === "all" ? C.news.filter.all : C.launch.coachTypes[v] }))}
        />
      </div>
      <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-3">
        {shown.map((c) => (
          <li key={c.id} className="min-w-0">
            <CoachCard
              save={save}
              coach={c}
              C={C}
              statLabels={t.STAT_LABELS}
              lockedNote={coachHireRefusalFor(gateRepOf(save), c) === "exProGate" ? M.exProLockedAt(CAREER_LADDER.exProCoachRep) : null}
              onHire={() => hireCoach(c)}
            />
          </li>
        ))}
      </ul>

      <CoachReleaseModal save={save} C={C} coach={confirmFire ? coach : null} onClose={() => setConfirmFire(false)} />
    </div>
  );
}
