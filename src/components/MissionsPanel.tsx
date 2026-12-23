"use client";

/**
 * The missions: what to do for XP, today and this week. `compact` is the
 * Home's board (today's three, its head opens /missions); full is the page,
 * a board per period. Rolls the periods on mount, so a new day's set appears
 * without a run.
 */

import { useEffect } from "react";
import { MISSIONS } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { missionById, type MissionPeriod, type MissionSlotState } from "@/engine/missions";
import { gameNow } from "@/lib/gameClock";
import { cx } from "@/lib/util";
import { useMounted } from "@/store/useMounted";
import { useProfileStore } from "@/store/profileStore";
import { BoardHead } from "@/components/ui/BoardHead";
import { Hint } from "@/components/ui/Hint";
import { CheckIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { ProgressBar } from "@/components/ui/ProgressBar";

function hoursToMidnightUtc(): number {
  const now = gameNow();
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  return Math.max(0, Math.ceil((next - now.getTime()) / 3_600_000));
}

function daysToNextMondayUtc(): number {
  const now = gameNow();
  const day = now.getUTCDay() || 7; // Mon=1 … Sun=7
  return 8 - day;
}

export function useRollMissions(): void {
  const roll = useProfileStore((s) => s.rollMissions);
  useEffect(() => roll(), [roll]);
}

export function MissionsPanel({ compact }: { compact?: boolean }) {
  const { MISSIONS_UI: M } = useCopy();
  const mounted = useMounted();
  const missions = useProfileStore((s) => s.missions);
  useRollMissions();

  if (compact) {
    return (
      <Panel className="h-full min-h-[14rem] p-4 sm:min-h-[9.5rem] sm:p-5">
        <BoardHead title={M.title} href="/missions" />
        {mounted && missions.daily ? <MissionList slot={missions.daily} period="daily" across /> : null}
        {mounted && missions.weekly ? <div className="mt-6 max-sm:hidden"><MissionList slot={missions.weekly} period="weekly" across /></div> : null}
      </Panel>
    );
  }

  if (!mounted) return <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">{[0, 1].map((i) => <div key={i} className="panel h-[18.5rem] animate-pulse" aria-busy />)}</div>;
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
      <PeriodPanel slot={missions.daily} period="daily" />
      <PeriodPanel slot={missions.weekly} period="weekly" />
    </div>
  );
}

function PeriodPanel({ slot, period }: { slot: MissionSlotState | null; period: MissionPeriod }) {
  const { MISSIONS_UI: M } = useCopy();
  if (!slot) return null;
  const daily = period === "daily";
  return (
    <Panel className="p-4 sm:p-5">
      <BoardHead
        title={daily ? M.tabDaily : M.tabWeekly}
        right={<span className="text-[13px] text-sub">{daily ? M.resetsIn(hoursToMidnightUtc()) : M.resetsInDays(daysToNextMondayUtc())}</span>}
      />
      <MissionList slot={slot} period={period} bonus />
    </Panel>
  );
}

/** One line each: the mission, its XP, and how far along it is. */
function MissionList({ slot, period, bonus, across }: { slot: MissionSlotState; period: MissionPeriod; bonus?: boolean; across?: boolean }) {
  const { MISSIONS_UI: M } = useCopy();
  const done = slot.ids.filter((id) => slot.completedAt[id]).length;
  return (
    <ul className={across ? "grid gap-x-8 gap-y-4 sm:grid-cols-3" : "space-y-4"}>
      {slot.ids.map((id) => {
        const def = missionById.get(id);
        if (!def) return null;
        const item = M.items[id] ?? { title: id, desc: "" };
        return (
          <MissionRow
            key={id}
            title={item.title}
            hint={item.desc}
            xp={M.xp(MISSIONS[period].xp[def.tier])}
            value={Math.min(def.target, slot.progress[id] ?? 0)}
            target={def.target}
            done={!!slot.completedAt[id]}
          />
        );
      })}
      {bonus ? (
        <MissionRow title={M.allThree} xp={M.xp(MISSIONS[period].allBonus)} value={done} target={slot.ids.length} done={!!slot.bonusAt} />
      ) : null}
    </ul>
  );
}

function MissionRow({ title, hint, xp, value, target, done }: { title: string; hint?: string; xp: string; value: number; target: number; done: boolean }) {
  const { MISSIONS_UI: M } = useCopy();
  return (
    <li>
      <div className="flex items-center justify-between gap-3">
        <span className={cx("flex min-w-0 items-center gap-2 text-[15px] font-semibold", done ? "text-sub" : "text-ink")}>
          <span className="truncate">{title}</span>
          {hint ? <Hint label={title}>{hint}</Hint> : null}
        </span>
        <span className="display shrink-0 text-sm font-bold tabular-nums text-ink">{xp}</span>
      </div>
      <div className="mt-2 flex h-4 items-center gap-3">
        <ProgressBar value={value / target} tone={done ? "good" : "blue"} className="flex-1" />
        <span className="flex w-10 justify-end text-[13px] tabular-nums text-sub">
          {done ? <CheckIcon className="size-4 text-good" /> : M.progress(value, target)}
        </span>
      </div>
    </li>
  );
}
