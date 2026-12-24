"use client";

/** Player Career: brands. Two write at a time; he signs one, or neither. */

import { BRANDS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { dealCount } from "@/engine/player/life";
import type { Deal, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";

const goalText = (C: PlayerCopy, d: Deal) => C.LIFE.dealGoal[d.goal](d.to);

export function DealsCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const L = C.LIFE;
  if (!s.deals.offers.length) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{L.sponsors}</h2>
      <ul className="mt-3 space-y-2">
        {s.deals.offers.map((d) => (
          <li key={d.id} className="rounded-lg bg-white/[0.04] p-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[15px] font-semibold text-ink">{BRANDS[d.brand].name}</span>
              <span className="shrink-0 text-[15px] font-semibold tabular-nums text-good">
                {formatMoney(d.pay)} <span className="text-[13px] font-normal text-sub">{C.UI.perWeek}</span>
              </span>
            </div>
            <p className="mt-1 text-[13px] text-sub">
              {C.UI.weeks(d.weeks)}. {goalText(C, d)}: {L.bonus(formatMoney(d.bonus))}
            </p>
            <Button
              size="sm"
              className="mt-2"
              onClick={() => {
                sfx.pick();
                playerActions.signDeal(d.id);
              }}
            >
              {L.sign}
            </Button>
          </li>
        ))}
      </ul>
      <Button size="sm" variant="ghost" className="mt-2" onClick={playerActions.passDeals}>
        {L.pass}
      </Button>
    </section>
  );
}

export function LiveDeals({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <ul className="divide-y divide-line">
      {s.deals.live.map((d) => {
        const v = Math.min(d.to, dealCount(s, d));
        return (
          <li key={d.id} className="py-3 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-3 text-[15px]">
              <span className="font-semibold text-ink">{BRANDS[d.brand].name}</span>
              <span className="tabular-nums text-ink">
                {formatMoney(d.pay)} <span className="text-[13px] text-sub">{C.UI.perWeek}</span>
              </span>
            </div>
            <div className="mt-1 flex justify-between gap-3 text-[13px] text-sub">
              <span>
                {goalText(C, d)}: {C.LIFE.bonus(formatMoney(d.bonus))}
              </span>
              <span className="shrink-0">{C.LIFE.weeksLeft(d.left)}</span>
            </div>
            <ProgressBar value={d.done ? 1 : v / d.to} tone={d.done ? "good" : "blue"} className="mt-2 !h-1.5" label={goalText(C, d)} />
          </li>
        );
      })}
    </ul>
  );
}
