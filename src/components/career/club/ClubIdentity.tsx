"use client";

/**
 * The club itself, on its own field: the crest, the name, who runs it, and how
 * the scene sees it (a founded club's reputation with the next thing it opens,
 * an established org's standing among the four tiers).
 */

import type { CareerCopy } from "@/content/careerCopy";
import { STANDING_TIERS, standingSenseOf } from "@/engine/career/established";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { unlockTrack } from "@/components/career/careerUi";
import { ClubField } from "@/components/career/ClubField";
import { UserOrgMark } from "@/components/career/OrgMark";

const SOFT = "color-mix(in srgb, var(--club-ink) 18%, transparent)";

function Reputation({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const rep = Math.round(save.reputation);
  const next = unlockTrack(save).filter((e) => !e.unlocked && !e.future).sort((a, b) => a.gate - b.gate)[0];
  const label = next ? ((C.club.unlockables as Record<string, string>)[next.key] ?? next.key) : null;
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <p className="text-[15px] font-semibold">{C.club.reputation}</p>
        <p className="display text-3xl sm:text-5xl font-bold leading-[0.85] tabular-nums">{rep}</p>
      </div>
      <div role="progressbar" aria-label={C.club.reputation} aria-valuenow={rep} aria-valuemin={0} aria-valuemax={100} className="relative mt-3 h-2 rounded-full max-sm:mt-2" style={{ background: SOFT }}>
        <div className="h-full rounded-full" style={{ width: `${Math.min(100, rep)}%`, background: "var(--club-ink)" }} />
        {next ? <span aria-hidden className="absolute -inset-y-1 w-0.5" style={{ left: `${next.gate}%`, background: "var(--club-ink)" }} /> : null}
      </div>
      {next && label ? <p className="mt-2.5 text-[15px] leading-snug max-sm:mt-2 max-sm:text-sm">{C.club.repNext(next.gate, label)}</p> : null}
    </div>
  );
}

function Standing({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const sense = standingSenseOf(save);
  if (!sense) return null;
  const S = C.board.standing;
  const at = STANDING_TIERS.indexOf(sense.tier);
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <p className="text-[15px] font-semibold">{S.title}</p>
        <p className="display text-xl font-bold leading-[0.85] sm:text-4xl">{S.tier[sense.tier] ?? sense.tier}</p>
      </div>
      <ol aria-label={S.title} className="mt-3 flex gap-1 max-sm:mt-2">
        {STANDING_TIERS.map((t, i) => (
          <li key={t} title={S.tier[t]} aria-current={i === at ? "true" : undefined} className="h-2 flex-1 rounded-full" style={{ background: i <= at ? "var(--club-ink)" : SOFT }}>
            <span className="sr-only">{S.tier[t]}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2.5 text-[15px] leading-snug max-sm:mt-2 max-sm:text-sm">{C.orgmode.sense.pull(sense.signCap)}</p>
    </div>
  );
}

export function ClubIdentity({ save, C, established }: { save: CareerSave; C: CareerCopy; established: boolean }) {
  const { identity } = save;
  return (
    <ClubField identity={identity} className="rise-in" markClassName="-right-16 -top-12 size-72 sm:left-[38%] sm:right-auto sm:-top-20 sm:size-[26rem]">
      <div className="grid gap-x-10 gap-y-8 p-4 max-sm:gap-y-3 sm:p-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-bg sm:size-32 sm:rounded-2xl [&>*]:!size-10 sm:[&>*]:!size-24">
            <UserOrgMark identity={identity} seasonIndex={save.clock.seasonIndex} size="xl" />
          </span>
          <div className="min-w-0">
            <h2 className={cx("display font-bold uppercase leading-[0.95] [overflow-wrap:anywhere]", identity.orgName.length > 14 ? "text-2xl leading-none sm:text-[2.75rem]" : "text-[1.75rem] leading-none sm:text-[3.25rem]")}>{identity.orgName}</h2>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-semibold max-sm:mt-1 max-sm:text-sm">
              <span>{identity.managerName}</span>
              <span>{identity.region}</span>
            </p>
          </div>
        </div>
        <div data-tour="club-progress">{established ? <Standing save={save} C={C} /> : <Reputation save={save} C={C} />}</div>
      </div>
    </ClubField>
  );
}
