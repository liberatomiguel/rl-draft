"use client";

/**
 * HQ's squad: the three starters as the club's cards, the reserve and the
 * coach under them, the chemistry, the game plan and today's session. A card opens the
 * player's sheet, where the lineup is changed.
 */

import { useState } from "react";
import { useCopy } from "@/content/copy";
import type { CareerCopy } from "@/content/careerCopy";
import { careerNewSummary, contractNewKey, contractWarnsFor } from "@/engine/career/careerNew";
import type { CareerSave, SquadPlayer } from "@/engine/career/types";
import type { TournamentTeam } from "@/engine/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { contractClockOf } from "@/store/careerHq";
import { Button } from "@/components/ui/Button";
import {
  agePhase,
  potBandOfSquad,
  seasonLabelFor,
  squadAge,
  squadTrainingEta,
} from "@/components/career/careerUi";
import { PlayerSheet, squadSheetData, type PlayerSheetData } from "@/components/career/PlayerSheet";
import { SquadPlayerCard } from "@/components/career/squad/SquadPlayerCard";
import { AppLink } from "@/components/ui/AppLink";
import { NewTag } from "@/components/ui/NewDot";
import { ChevronRightIcon } from "@/components/ui/icons";
import { BoardHead } from "@/components/ui/BoardHead";
import { trainingWeekOf } from "@/store/careerTraining";
import { gamePlanOf } from "@/engine/career/gamePlan";
import { pickText } from "@/components/career/plan/planParts";
import { ProgressBar } from "@/components/ui/ProgressBar";

/** A player's contract as his card and row print it (UX-06b): the season it runs to, or its time left once it warns. */
function contractLabelOf(save: CareerSave, p: SquadPlayer, C: CareerCopy): { text: string; warns: boolean } {
  const clock = contractClockOf(save, p);
  const warns = contractWarnsFor(save, p);
  const text =
    clock.seasonsAfter > 0
      ? C.hub.cardUntil(seasonLabelFor(p.contractEndSeason))
      : warns
        ? C.hub.cardEndsIn(clock.weeksLeft ?? 0)
        : C.hub.cardFinalSeason;
  return { text, warns };
}

const SEAT = "row-link min-h-14 rounded-xl border border-line bg-white/[0.03] px-3 py-2 max-sm:min-h-12 max-sm:!gap-2 max-sm:px-2 max-sm:py-1.5 max-sm:text-sm";

function Seat({ mark, name, role, onOpen, href, isNew, C }: { mark: React.ReactNode; name: string; role?: string; onOpen?: () => void; href?: string; isNew?: boolean; C: CareerCopy }) {
  const body = (
    <>
      <span className="flex w-9 shrink-0 justify-center max-sm:w-7">{mark}</span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="truncate font-semibold leading-tight text-ink max-sm:line-clamp-2 max-sm:whitespace-normal">{name}</span>
          {isNew ? <NewTag className="shrink-0">{C.toolbox.newTag}</NewTag> : null}
        </span>
        {role ? <span className="block truncate text-[13px] text-sub">{role}</span> : null}
      </span>
      <ChevronRightIcon className="row-chevron size-4 max-sm:hidden" />
    </>
  );
  return href ? <AppLink href={href} className={SEAT}>{body}</AppLink> : <button type="button" onClick={onOpen} className={SEAT}>{body}</button>;
}

const Figure = ({ value }: { value: number }) => <span className="display text-xl font-bold leading-none tabular-nums text-ink">{Math.round(value)}</span>;

/**
 * A player of the squad as a card. With no `onOpen` it is a plain face (the
 * takeover's dossier and arrival show the org's starters with it).
 */
export function SquadCard({
  save,
  p,
  C,
  isNew = false,
  onOpen,
  className,
}: {
  save: CareerSave;
  p: SquadPlayer;
  C: CareerCopy;
  isNew?: boolean;
  onOpen?: () => void;
  className?: string;
}) {
  const eta = squadTrainingEta(save, p);
  const band = potBandOfSquad(save, p);
  const ovr = Math.round(p.overall);
  const { text: contract, warns } = contractLabelOf(save, p, C);
  return (
    <SquadPlayerCard
      identity={save.identity}
      name={p.name}
      overall={ovr}
      age={squadAge(save, p)}
      archetype={p.archetype}
      country={p.country}
      region={p.region}
      band={band.max > ovr ? band : undefined}
      phase={agePhase(save, p)}
      tag={isNew ? <NewTag>{C.toolbox.newTag}</NewTag> : null}
      onClick={onOpen}
      label={onOpen ? `${p.name}, ${ovr}` : undefined}
      className={className}
      slim
      bare={Boolean(onOpen)}
    >
      {(onOpen && !eta.atPotential) || warns ? (
        <>
          {onOpen && !eta.atPotential ? (
            <span className="flex items-center gap-2">
              <ProgressBar value={eta.progress} tone="good" className="h-1.5 flex-1" label={C.training.nextPoint(eta.nextPoint)} />
              <span aria-hidden className="text-xs font-semibold tabular-nums text-sub">{eta.nextPoint}</span>
            </span>
          ) : null}
          {warns ? <span className="mt-1.5 block text-[13px] text-orange-bright">{contract}</span> : null}
        </>
      ) : null}
    </SquadPlayerCard>
  );
}

function EmptySeat({ C }: { C: CareerCopy }) {
  return (
    <AppLink href="/career/market" className="card-frame card-hidden flex min-h-24 flex-col items-center justify-center gap-2 p-3 text-center">
      <span className="relative text-sm font-semibold text-ink underline underline-offset-4">{C.hub.cardSignHint}</span>
    </AppLink>
  );
}

export function SquadBlock({ save, C, team, chemTiers, className }: { className?: string; save: CareerSave; C: CareerCopy; team: TournamentTeam; chemTiers: Record<string, string> }) {
  const t = useCopy();
  const markCareerSeen = useCareerStore((s) => s.markCareerSeen);
  const setStarters = useCareerStore(s => s.setStarters);
  const [sheetPlayerId, setSheetPlayerId] = useState<string | null>(null);
  const [sheet, setSheet] = useState<PlayerSheetData | null>(null);
  const starters = save.starterIds
    .map((id) => save.squad.find((p) => p.id === id))
    .filter((p): p is SquadPlayer => Boolean(p));
  const sub = save.squad.find((p) => !save.starterIds.includes(p.id)) ?? null;
  const coach = save.coach;
  const fresh = careerNewSummary(save).keys;
  const today = trainingWeekOf(save).days.find((d) => d.when === "today") ?? null;
  const plan = gamePlanOf(save.identity, starters);
  // Three starter seats; an empty seat (R67) shows the way to the Market.
  const slots: (SquadPlayer | null)[] = [starters[0] ?? null, starters[1] ?? null, starters[2] ?? null];
  const cardOf = (p: SquadPlayer) => (
    <SquadCard
      key={p.id}
      save={save}
      p={p}
      C={C}
      isNew={fresh.has(contractNewKey(p.id, p.contractEndSeason))}
      onOpen={() => open(p)}
    />
  );

  const open = (p: SquadPlayer) => {
    setSheetPlayerId(p.id);
    // UX-06: opening the player is opening his contract — its "New" mark clears.
    markCareerSeen([contractNewKey(p.id, p.contractEndSeason)]);
    setSheet(squadSheetData(save, p, C, t.STAT_LABELS));
  };

  return (
    <section className={cx("panel flex flex-col p-4 sm:p-5", className)}>
      <BoardHead title={C.hub.squadTitle} href="/career/squad" tight right={<span title={C.common.ovr}><Figure value={team.rating.total} /></span>} />
      <div className="flex flex-1 flex-col gap-3 max-sm:gap-1.5">
        <div className="grid flex-1 grid-cols-3 gap-1.5 sm:gap-3">
          {slots.map((p, i) => (p ? cardOf(p) : <EmptySeat key={`empty:${i}`} C={C} />))}
        </div>
        {/* On a phone the reserve and the coach are on Squad; only an empty coach's seat asks here. */}
        <div className={cx("grid grid-cols-2 gap-1.5 sm:gap-3", coach && "max-sm:hidden")}>
        {sub ? (
          <Seat C={C} mark={<Figure value={sub.overall} />} name={sub.name} role={C.hub.cardReserve} isNew={fresh.has(contractNewKey(sub.id, sub.contractEndSeason))} onOpen={() => open(sub)} />
        ) : (
          <Seat C={C} mark={<span className="text-xl leading-none text-faint">+</span>} name={C.hub.signReserve} href="/career/market" />
        )}
        {coach ? (
          <Seat C={C} mark={<Figure value={coach.overall} />} name={coach.name} role={C.hub.squadCoach} href="/career/training" />
        ) : (
          <Seat C={C} mark={<span className="text-xl leading-none text-faint">+</span>} name={C.hub.hireCoach} href="/career/market#coaches" />
        )}
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-2 items-center gap-x-3 gap-y-1 max-sm:-mb-2.5 max-sm:mt-1 max-sm:flex max-sm:flex-wrap max-sm:justify-between max-sm:gap-y-0">
        <div className="flex min-w-0 items-center gap-3 sm:col-span-2">
          <dt className="shrink-0 text-sm text-sub">{C.hub.chemistry}</dt>
          <dd className="flex min-w-0 flex-1 items-center gap-3">
            <ProgressBar value={team.chemistry.percent / 100} tone="blue" className="flex-1 max-sm:hidden" label={C.hub.chemistry} />
            <span className="shrink-0 text-sm font-semibold text-ink">{chemTiers[team.chemistry.tier] ?? team.chemistry.tier}</span>
          </dd>
        </div>
        {starters.length > 0 ? (
          <div className="flex min-w-0 items-center gap-3 max-sm:hidden">
            <dt className="text-sm text-sub">{C.gamePlan.title}</dt>
            <dd className="text-sm font-semibold text-ink">
              <AppLink href="/career/squad?part=plan" className="inline-flex min-h-9 items-center gap-1 underline-offset-4 hover:underline">
                {pickText(C, plan)}
                <ChevronRightIcon className="size-4 text-faint" />
              </AppLink>
            </dd>
          </div>
        ) : null}
        <div data-tour="hub-training" className="flex items-center gap-3 max-sm:justify-end">
          <dt className={cx("text-sm text-sub", !today && "max-sm:sr-only")}>{C.hub.trainingTitle}</dt>
          <dd className="text-sm font-semibold text-ink max-sm:whitespace-nowrap">
            <AppLink href="/career/training" className="inline-flex min-h-9 items-center gap-1 underline-offset-4 hover:underline">
              {today ? (today.session ? C.training.week.sessions[today.session] : C.training.week.match) : C.training.week.title}
              <ChevronRightIcon className="size-4 text-faint" />
            </AppLink>
          </dd>
        </div>
      </dl>
      <PlayerSheet data={sheet} onClose={() => setSheet(null)} actions={sheetPlayerId ? (
        <div className="w-full space-y-2">
          <h3 className="card-title">{C.launch.lineup}</h3>
          {save.activeEvent ? <p className="text-xs text-orange-bright">{C.event.lineupLocked}</p> : null}
          <div className="flex flex-wrap gap-2">{save.squad.filter(p => p.id !== sheetPlayerId && (save.starterIds.includes(p.id) || save.starterIds.includes(sheetPlayerId))).map(p => (
            <Button key={p.id} size="sm" variant="secondary" className="min-h-11" disabled={Boolean(save.activeEvent) || save.phase === "ended"} onClick={() => {
              const next = [...save.starterIds] as [string, string, string];
              const from = next.indexOf(sheetPlayerId); const to = next.indexOf(p.id);
              if (from >= 0 && to >= 0) [next[from], next[to]] = [next[to], next[from]];
              else if (from >= 0) next[from] = p.id;
              else if (to >= 0) next[to] = sheetPlayerId;
              setStarters(next); setSheet(null);
            }}>{C.launch.swapWith(p.name)}</Button>
          ))}</div>
        </div>
      ) : undefined} />
    </section>
  );
}
