"use client";

/**
 * The missions: what to do for XP, today and this week. `compact` is the
 * Home's board (both periods side by side, its head opens /missions); full is the page,
 * a board per period. Rolls the periods on mount, so a new day's set appears
 * without a run.
 */

import { useEffect, useState } from "react";
import { MISSIONS } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { missionById, type MissionPeriod, type MissionSlotState } from "@/engine/missions";
import { gameNow } from "@/lib/gameClock";
import { cx } from "@/lib/util";
import { useMounted } from "@/store/useMounted";
import { useProfileStore } from "@/store/profileStore";
import { AppLink } from "@/components/ui/AppLink";
import { BoardHead } from "@/components/ui/BoardHead";
import { Hint } from "@/components/ui/Hint";
import { CheckIcon, ChevronRightIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Tabs } from "@/components/ui/Tabs";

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

export function MissionsPanel() {
  const mounted = useMounted();
  const missions = useProfileStore((s) => s.missions);
  useRollMissions();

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

/** The Home's card: one quiet line per mission, daily or weekly. */
export function MissionsCard() {
  const { MISSIONS_UI: M } = useCopy();
  const mounted = useMounted();
  const missions = useProfileStore((s) => s.missions);
  const [period, setPeriod] = useState<MissionPeriod>("daily");
  useRollMissions();
  const slot = mounted ? missions[period] : null;
  return (
    <section className="panel flex min-h-[9.5rem] min-w-0 flex-col px-4 pb-2 pt-1 sm:min-h-[10.5rem] sm:px-5 sm:pb-3 sm:pt-3">
      <div className="flex items-center justify-between gap-3">
        <h2>
          <AppLink href="/missions" className="group !flex min-h-11 items-center !justify-start gap-1.5 text-[15px] font-semibold text-ink sm:min-h-8 sm:text-base">
            {M.title}
            <ChevronRightIcon className="size-4 text-sub transition-colors group-hover:text-ink" />
          </AppLink>
        </h2>
        <Tabs size="sm" label={M.title} value={period} onChange={setPeriod} items={[{ value: "daily", label: M.tabDaily }, { value: "weekly", label: M.tabWeekly }]} />
      </div>
      <ul className="mt-1 flex flex-1 flex-col justify-around">
        {slot?.ids.map((id) => {
          const def = missionById.get(id);
          if (!def) return null;
          const done = !!slot.completedAt[id];
          const value = done ? def.target : Math.min(def.target, slot.progress[id] ?? 0);
          return (
            <li key={id} className="flex min-h-8 items-center gap-2.5 text-sm text-sub">
              <ProgressRing value={value / def.target} done={done} width={5} className="size-[1.125rem]">{done ? <CheckIcon className="size-2.5 text-good" /> : null}</ProgressRing>
              <span className="min-w-0 flex-1 leading-tight">{M.items[id]?.title ?? id}</span>
              <span className="shrink-0 tabular-nums">{M.progress(value, def.target)}</span>
              <span className="w-16 shrink-0 text-right tabular-nums">{M.xp(MISSIONS[period].xp[def.tier])}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** One line each: the mission, its XP, and how far along it is. */
function MissionList({ slot, period, bonus }: { slot: MissionSlotState; period: MissionPeriod; bonus?: boolean; }) {
  const { MISSIONS_UI: M } = useCopy();
  const done = slot.ids.filter((id) => slot.completedAt[id]).length;
  return (
    <ul className="space-y-4 max-sm:space-y-2.5">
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
