"use client";

/** The coach in detail: what he does for the squad, then his contract, renewed or ended here. */

import { useCopy } from "@/content/copy";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, CoachState } from "@/engine/career/types";
import { useCareerStore } from "@/store/careerStore";
import { CoachRenewal, coachEndOf } from "@/components/career/market/CoachContract";
import { useCoachFacts } from "@/components/career/market/CoachCard";
import { PlayerCardTile } from "@/components/career/PlayerCardTile";
import { CoachDevelopment } from "@/components/career/training/CoachHireCard";
import { AppLink } from "@/components/ui/AppLink";
import { Button, buttonClass } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export function CoachSheet({ save, coach, C, onClose, onRelease }: { save: CareerSave; coach: CoachState; C: CareerCopy; onClose: () => void; onRelease: () => void }) {
  const t = useCopy();
  const lastError = useCareerStore((s) => s.lastError);
  const facts = useCoachFacts(save, coach, C, t.STAT_LABELS);
  const end = coachEndOf(save, C);
  return (
    <Modal
      open
      onClose={onClose}
      title={coach.name}
      wide
      actions={
        <>
          <Button variant="danger" onClick={onRelease}>
            {C.market.releaseCoach}
          </Button>
          <AppLink href="/career/market?tab=coaches" className={buttonClass("secondary", "md")}>
            {C.market.coaches}
          </AppLink>
        </>
      }
    >
      <div className="grid gap-3 pr-1.5 sm:grid-cols-2">
        {lastError ? (
          <p role="alert" className="text-sm font-semibold text-bad sm:col-span-full">
            {(C.market.errors as Record<string, string>)[lastError] ?? C.market.errors.unknown}
          </p>
        ) : null}
        <PlayerCardTile
          name={C.hub.squadCoach}
          overall={coach.overall}
          role={C.launch.coachTypes[coach.source]}
          foot={<CoachDevelopment coach={coach} C={C} />}
        />
        <dl className="divide-y divide-line rounded-xl border border-line bg-white/[0.03] px-4 py-2">
          {[...facts, { key: "end", label: C.squad.until, value: <span className={end.due ? "text-orange-bright" : undefined}>{end.text ?? C.squad.undated}</span> }].map((f) => (
            <div key={f.key} className="flex items-center justify-between gap-4 py-2.5 text-sm leading-snug">
              <dt className="shrink-0 text-sub">{f.label}</dt>
              <dd className="min-w-0 text-right font-semibold text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="rounded-xl border border-line bg-white/[0.03] p-4 sm:col-span-full">
          <CoachRenewal save={save} C={C} />
        </div>
      </div>
    </Modal>
  );
}
