"use client";

/** What multiplies the squad's training: the coach and the club's upgrades, each opening the screen that changes it. */

import type { CareerCopy } from "@/content/careerCopy";
import { coachEffectsFor } from "@/engine/career/development";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { coachTrainingProfileOf } from "@/store/careerTraining";
import { AppLink } from "@/components/ui/AppLink";
import { ChevronRightIcon, MonitorIcon, CoachIcon } from "@/components/ui/icons";

function Boost({ href, mark, name, line, pct, warn }: { href: string; mark: React.ReactNode; name: string; line?: string; pct?: number; warn?: boolean }) {
  return (
    <AppLink href={href} className="row-link -mx-2 !w-[calc(100%+1rem)] rounded-lg px-2 py-2 max-sm:py-1">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-sub">{mark}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-ink">{name}</span>
        {line ? <span className={cx("block text-[13px] leading-snug", warn ? "text-orange-bright" : "text-sub")}>{line}</span> : null}
      </span>
      {pct !== undefined ? <span className={cx("display shrink-0 text-xl font-bold leading-none tabular-nums", pct > 0 ? "text-good" : "text-sub")}>+{pct}%</span> : null}
      <ChevronRightIcon className="row-chevron size-4 !ml-0" />
    </AppLink>
  );
}

export function TrainingBoosts({ save, C, gearPct }: { save: CareerSave; C: CareerCopy; gearPct: number }) {
  const Y = C.training.cycle;
  const coach = save.coach;
  const profile = coachTrainingProfileOf(coach);
  return (
    <section data-tour="training-coach" className="panel p-4 sm:p-5">
      <h2 className="card-title mb-2">{C.training.boosts}</h2>
      {coach && profile ? (
        <Boost
          href="/career/market?tab=coaches"
          mark={<span className="display text-xl font-bold leading-none tabular-nums text-ink">{Math.round(coach.overall)}</span>}
          name={coach.name}
          line={Y.coach.specialist(Y.objectives[profile.specialty])}
          pct={coachEffectsFor(coach).trainingPct}
        />
      ) : (
        <Boost href="/career/market?tab=coaches" mark={<CoachIcon className="size-6" />} name={Y.hireCoach} line={Y.noCoach} warn />
      )}
      <Boost href="/career/finances?part=build" mark={<MonitorIcon className="size-6" />} name={C.training.gear} pct={gearPct} />
    </section>
  );
}
