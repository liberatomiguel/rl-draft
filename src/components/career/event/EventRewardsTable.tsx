import type { CareerCopy } from "@/content/careerCopy";
import type { CareerEventDef, CareerSave } from "@/engine/career/types";
import type { Placement } from "@/engine/types";
import { prizeScheduleFor, prizeShapeOf, pointsFor } from "@/engine/career/economy";
import { formatMoney } from "@/lib/format";
import { BoardHead } from "@/components/ui/BoardHead";
import { cx } from "@/lib/util";
import { prizeOf } from "@/store/sagaFlow";
import { clubRewardRowsOf } from "@/components/career/clubEraUi";

/** Whether the event pays anything to list. */
export function hasRewards(save: CareerSave, def: CareerEventDef): boolean {
  if (def.club) return Boolean(clubRewardRowsOf(def, save.difficulty));
  return def.tier === "regional" || def.tier === "major" || Object.values(prizeScheduleFor(def.tier, prizeShapeOf(def), save.difficulty, def.seasonIndex)).some((p) => p > 0);
}

/** The payout table settlement uses (difficulty and season growth included): the prize and the points of each place. */
export function EventRewardsTable({ save, def, C, compact = false, className }: { save: CareerSave; def: CareerEventDef; C: CareerCopy; compact?: boolean; className?: string }) {
  // Club era: the club tables settlement pays (clubEventPrize, Club Points); a league round pays at the table's end.
  const club = def.club ? clubRewardRowsOf(def, save.difficulty) : null;
  if (def.club && !club) return null;
  const schedule = prizeScheduleFor(def.tier, prizeShapeOf(def), save.difficulty, def.seasonIndex);
  const hasPoints = club ? club.some((r) => r.points !== null) : def.tier === "regional" || def.tier === "major";
  const rows = club ? club.map((r) => [r.placement, r.prize] as [Placement, number]) : (Object.entries(schedule) as [Placement, number][]);
  const pointsOf = (placement: Placement) =>
    club ? (club.find((r) => r.placement === placement)?.points ?? 0) : pointsFor(def.tier, placement, prizeShapeOf(def));
  if (!hasPoints && rows.every(([, prize]) => prize === 0)) return null;
  return (
    <div className={cx(compact ? "mt-4" : "panel min-w-0 p-4 sm:p-5", className)}>
      <BoardHead
        title={C.event.rewardsTable}
        right={hasPoints ? <span className="whitespace-nowrap text-right text-[13px] text-faint">{def.club ? C.clubEra.race.tabs.points : C.common.seasonPoints}</span> : undefined}
      />
      <ol>
        {rows.map(([placement, prize], i) => (
          <li key={placement} className={cx("flex min-h-9 items-center gap-3 border-line text-[15px] sm:min-h-10", i > 0 && "border-t")}>
            <span className="min-w-0 flex-1 truncate text-sub">{placement === "swiss_exit" && def.layout ? C.event.formats.stageExit[def.layout.stage] : C.common.placement[placement]}</span>
            <span className="display font-bold tabular-nums text-ink">{formatMoney(prizeOf(save, prize))}</span>
            {hasPoints ? <span className="display w-14 shrink-0 text-right font-bold tabular-nums text-ink">{pointsOf(placement)}</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
