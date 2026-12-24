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
import { ItemArt } from "./room/ItemArt";

const goalText = (C: PlayerCopy, d: Deal) => C.LIFE.dealGoal[d.goal](d.to);

function Offer({ C, d }: { C: PlayerCopy; d: Deal }) {
  return (
    <li className="@container min-w-0 rounded-lg bg-white/[0.04] p-4">
      <div className="flex items-center gap-4">
        <ItemArt id={d.brand} className="size-20 shrink-0 @sm:size-28" />
        <div className="min-w-0">
          <h3 className="text-[17px] font-semibold leading-snug text-ink">{BRANDS[d.brand].name}</h3>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="display text-2xl font-bold tabular-nums leading-none text-ink">{formatMoney(d.pay)}</span>
            <span className="text-[13px] text-sub">{C.UI.perWeek}</span>
          </div>
          <div className="mt-1 text-[13px] text-sub">{C.UI.weeks(d.weeks)}</div>
        </div>
      </div>
      <dl className="mt-3 space-y-1 border-t border-line pt-3 text-[15px]">
        <div className="flex justify-between gap-4">
          <dt className="text-sub">{C.ROOM.goal}</dt>
          <dd className="text-right text-ink">{goalText(C, d)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-sub">{C.ROOM.bonusFor}</dt>
          <dd className="font-semibold tabular-nums text-good">{formatMoney(d.bonus)}</dd>
        </div>
      </dl>
      <Button
        full
        className="mt-3"
        onClick={() => {
          sfx.pick();
          playerActions.signDeal(d.id);
        }}
      >
        {C.LIFE.sign}
      </Button>
    </li>
  );
}

export function DealsCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  if (!s.deals.offers.length) return null;
  return (
    <section className="@container panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{C.ROOM.offers(s.deals.offers.length)}</h2>
        <Button size="sm" variant="ghost" className="-mr-3.5 shrink-0" onClick={playerActions.passDeals}>
          {C.LIFE.pass(s.deals.offers.length)}
        </Button>
      </div>
      <ul className="grid gap-3 @2xl:grid-cols-2">
        {s.deals.offers.map((d) => (
          <Offer key={d.id} C={C} d={d} />
        ))}
      </ul>
    </section>
  );
}

export function LiveDeals({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <ul className="divide-y divide-line">
      {s.deals.live.map((d) => {
        const v = Math.min(d.to, dealCount(s, d));
        return (
          <li key={d.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
            <ItemArt id={d.brand} className="size-16 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[15px]">
                <span className="font-semibold text-ink">{BRANDS[d.brand].name}</span>
                <span className="font-semibold tabular-nums text-ink">
                  {formatMoney(d.pay)} <span className="text-[13px] font-normal text-sub">{C.UI.perWeek}</span>
                </span>
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-3 text-[13px] text-sub">
                <span className="min-w-0">{goalText(C, d)}</span>
                <span className="shrink-0 font-semibold tabular-nums text-ink">
                  {v}/{d.to}
                </span>
              </div>
              <ProgressBar value={d.done ? 1 : v / d.to} tone={d.done ? "good" : "blue"} className="mt-1.5 !h-1.5" label={goalText(C, d)} />
              <div className="mt-1.5 flex flex-wrap justify-between gap-x-3 text-[13px] text-sub">
                <span>{C.LIFE.bonus(formatMoney(d.bonus))}</span>
                <span>{C.LIFE.weeksLeft(d.left)}</span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
