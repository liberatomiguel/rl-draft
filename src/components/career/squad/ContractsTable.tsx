"use client";

/**
 * Everyone on the payroll in one table: the players, the contracts that end
 * first at the top, then the coach. A row opens his sheet; its button goes
 * straight to the renewal.
 */

import type { ReactNode } from "react";
import { CAREER_CONTRACT, FEATURES } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { careerNewSummary, contractNewKey, contractWarnsFor } from "@/engine/career/careerNew";
import { coachEffectsFor } from "@/engine/career/development";
import { weeklyWageBill } from "@/engine/career/economy";
import type { CareerSave, SquadPlayer } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { transferListOf } from "@/store/careerFlow";
import { contractClockOf } from "@/store/careerHq";
import { seasonLabelFor, squadAge, wageLabel } from "@/components/career/careerUi";
import { PlayerFace, TileMood } from "@/components/career/locker/lockerUi";
import { coachEndOf } from "@/components/career/market/CoachContract";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NewTag } from "@/components/ui/NewDot";

const COLS = "grid-cols-[2.25rem_minmax(0,1fr)_auto] sm:grid-cols-[2.25rem_minmax(0,1.3fr)_minmax(0,0.9fr)_minmax(0,1fr)_7rem_auto]";

/** When a contract ends, in the words of its row: the season, or what is left of this one. */
function endOf(save: CareerSave, p: SquadPlayer, C: CareerCopy): { text: string; due: boolean } {
  if (p.contractEndSeason !== save.clock.seasonIndex) return { text: seasonLabelFor(p.contractEndSeason), due: false };
  return { text: contractWarnsFor(save, p) ? C.squad.weeksLeft(contractClockOf(save, p).weeksLeft ?? 0) : C.squad.thisSeason, due: true };
}

/** The seasons a contract still covers, this one included, a mark each. */
function SeasonsLeft({ seasons, due }: { seasons: number; due: boolean }) {
  return (
    <span aria-hidden className="mt-1.5 flex gap-1 max-sm:hidden">
      {Array.from({ length: Math.min(Math.max(seasons, 1), 5) }, (_, i) => (
        <span key={i} className={cx("h-1 w-5 rounded-full", due ? "bg-orange" : "bg-blue-bright/70")} />
      ))}
    </span>
  );
}

function Row({
  overall,
  name,
  tags,
  sub,
  state,
  end,
  seasons,
  wage,
  renewLabel,
  C,
  onOpen,
  onRenew,
}: {
  overall: number;
  name: string;
  tags?: ReactNode;
  sub: ReactNode;
  state: ReactNode;
  end: { text: string; due: boolean };
  /** Seasons left, this one included (null: not dated yet). */
  seasons: number | null;
  wage: string;
  renewLabel: string;
  C: CareerCopy;
  onOpen: () => void;
  onRenew: () => void;
}) {
  return (
    <li className={cx("relative grid items-center gap-x-3 border-t border-line px-3 py-2.5 transition-colors hover:bg-white/[0.035] max-sm:min-h-14 max-sm:py-1.5 sm:gap-x-4", COLS)}>
      <PlayerFace overall={overall} size="sm" />
      <span className="min-w-0">
        <span className="flex min-w-0 items-center gap-2">
          {/* The name is the row's button: its target is the whole row. */}
          <button type="button" onClick={onOpen} className="min-w-0 truncate text-left max-sm:!min-h-0 text-[15px] font-semibold text-ink after:absolute after:inset-0">
            {name}
          </button>
          {tags}
        </span>
        <span className="block truncate text-[13px] leading-snug text-sub max-sm:hidden">{sub}</span>
        <span className={cx("block text-[13px] leading-snug sm:hidden", end.due ? "text-orange-bright" : "text-sub")}>{end.text}</span>
      </span>
      <span className="min-w-0 truncate text-[13px] text-sub max-sm:hidden">{state}</span>
      <span className="min-w-0 max-sm:hidden">
        <span className={cx("block text-sm leading-snug", end.due ? "font-semibold text-orange-bright" : "text-ink")}>{end.text}</span>
        {seasons !== null ? <SeasonsLeft seasons={seasons} due={end.due} /> : null}
      </span>
      <span className="text-right text-sm tabular-nums text-ink max-sm:text-[13px]">{wage}</span>
      <Button size="sm" aria-label={renewLabel} className="relative max-sm:hidden" onClick={onRenew}>
        {C.squad.renew}
      </Button>
    </li>
  );
}

export function ContractsTable({
  save,
  C,
  onOpen,
  onRenew,
  onCoach,
}: {
  save: CareerSave;
  C: CareerCopy;
  onOpen: (p: SquadPlayer) => void;
  onRenew: (p: SquadPlayer) => void;
  /** The coach's sheet holds his renewal and his release. */
  onCoach: () => void;
}) {
  const listed = new Set(transferListOf(save).map((l) => l.playerId));
  const fresh = careerNewSummary(save).keys;
  const rows = [...save.squad].sort((a, b) => a.contractEndSeason - b.contractEndSeason || Number(a.role === "sub") - Number(b.role === "sub"));
  const coach = save.coach;
  const coachEnd = coachEndOf(save, C);
  const now = save.clock.seasonIndex;
  const bill = weeklyWageBill(save.squad.map((p) => p.salaryPerSplit), coach?.salaryPerSplit ?? null);
  return (
    <div>
      <div className="card-head !mb-0 !border-b-0 max-sm:!pb-2">
        <h2 className="card-title">{C.squad.contracts}</h2>
        <span className="flex items-baseline gap-4 text-sm text-sub">
          <span className="tabular-nums max-sm:hidden">
            {C.squad.title} {save.squad.length}/{CAREER_CONTRACT.squadCap}
          </span>
          <span className="font-semibold tabular-nums text-ink">{C.squad.perWeek(formatMoney(bill, { compact: true }))}</span>
        </span>
      </div>
      <ul className="-mx-3">
        {rows.map((p) => (
          <Row
            key={p.id}
            overall={p.overall}
            name={p.name}
            tags={
              <>
                {p.finalSeasonAnnounced ? <Badge tone="bad" className="shrink-0">{C.squad.finalSeason}</Badge> : null}
                {listed.has(p.id) ? <Badge tone="blue" className="shrink-0">{C.market.transferList.listedTag}</Badge> : null}
                {fresh.has(contractNewKey(p.id, p.contractEndSeason)) ? <NewTag className="shrink-0">{C.toolbox.newTag}</NewTag> : null}
              </>
            }
            sub={
              <span className="flex gap-3">
                <span>{save.starterIds.includes(p.id) ? C.squad.starter : C.hub.cardReserve}</span>
                <span>{C.player.age(squadAge(save, p))}</span>
              </span>
            }
            state={FEATURES.lockerRoom ? <TileMood save={save} C={C} playerId={p.id} /> : null}
            end={endOf(save, p, C)}
            seasons={p.contractEndSeason - now + 1}
            wage={wageLabel(C, p.salaryPerSplit)}
            renewLabel={`${C.squad.renew} ${p.name}`}
            C={C}
            onOpen={() => onOpen(p)}
            onRenew={() => onRenew(p)}
          />
        ))}
        {coach ? (
          <Row
            overall={coach.overall}
            name={coach.name}
            sub={C.hub.squadCoach}
            state={
              <span>
                {C.training.title} <span className="font-semibold tabular-nums text-good">+{coachEffectsFor(coach).trainingPct}%</span>
              </span>
            }
            end={{ text: coachEnd.text ?? C.squad.undated, due: coachEnd.due }}
            seasons={coach.contractEndSeason === undefined ? null : coach.contractEndSeason - now + 1}
            wage={wageLabel(C, coach.salaryPerSplit)}
            renewLabel={`${C.squad.renew} ${coach.name}`}
            C={C}
            onOpen={onCoach}
            onRenew={onCoach}
          />
        ) : null}
      </ul>
    </div>
  );
}
