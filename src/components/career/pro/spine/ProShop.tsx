"use client";

/** Pro shop: the money he has, and what it buys. Gear for good, help for the season, a bootcamp, the milestones of a career. */

import { CAREER_PRO_SHOP } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { GEAR_IDS, MILESTONE_IDS, SERVICE_IDS, gearLevelOf, shopPriceOf, type GearId, type ShopItemId } from "@/engine/career/pro/shop";
import type { ProSave } from "@/engine/career/pro/types";
import { Button } from "@/components/ui/Button";
import { formatMoney } from "@/lib/format";
import { buyProItemFlow, shopBlockOf, shopCtxOf } from "@/store/proFlow";
import { useProStore } from "@/store/proStore";

const GROUPS: { id: "gear" | "services" | "bootcamp" | "milestones"; items: ShopItemId[] }[] = [
  { id: "gear", items: GEAR_IDS },
  { id: "services", items: SERVICE_IDS },
  { id: "bootcamp", items: ["bootcamp"] },
  { id: "milestones", items: MILESTONE_IDS },
];

export function ProShop({ save }: { save: ProSave }) {
  const S = useCareerCopy().proWorld.shop;
  const built = save.player.milestones?.length ?? 0;
  return (
    <div className="space-y-6">
      <div>
        <span className="display block text-4xl font-bold leading-none text-ink">{formatMoney(save.player.money)}</span>
        <span className="mt-1 block text-xs text-sub">{S.balance}</span>
        <p className="mt-3 text-sm leading-snug text-sub">{S.intro}</p>
      </div>
      {GROUPS.map((g) => (
        <section key={g.id} aria-label={S.groups[g.id]}>
          <div className="mb-2 flex items-baseline justify-between gap-3">
            <p className="kicker">{S.groups[g.id]}</p>
            {g.id === "milestones" ? <span className="text-xs text-sub">{S.built(built, MILESTONE_IDS.length)}</span> : null}
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {g.items.map((id) => (
              <ShopRow key={id} save={save} id={id} group={g.id} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function ShopRow({ save, id, group }: { save: ProSave; id: ShopItemId; group: (typeof GROUPS)[number]["id"] }) {
  const S = useCareerCopy().proWorld.shop;
  const apply = useProStore((s) => s.apply);
  const p = save.player;
  const price = shopPriceOf(p, id, shopCtxOf(save));
  const block = shopBlockOf(save, id);
  const level = group === "gear" ? gearLevelOf(p, id as GearId) : 0;
  const done = price === null;
  const label = done ? "" : group === "services" ? S.hire(formatMoney(price)) : level > 0 ? S.upgrade(formatMoney(price)) : S.buy(formatMoney(price));
  const why = done || !block ? null : block === "money" ? S.missing(formatMoney(price - p.money)) : (S.blocked[block] ?? null);
  return (
    <li className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">
          {S.names[id]}
          {group === "gear" ? <span className="ml-2 text-xs font-normal text-sub">{S.level(level, CAREER_PRO_SHOP.gear[id as GearId].levels.length)}</span> : null}
        </p>
        <p className="mt-0.5 text-xs leading-snug text-sub">{S.about[id]}</p>
      </div>
      {done ? (
        <span className="shrink-0 text-sm font-semibold text-good">{group === "gear" ? S.maxed : group === "services" ? S.hired : S.owned}</span>
      ) : (
        <div className="flex shrink-0 items-center gap-3 sm:flex-row-reverse">
          <Button variant="secondary" size="sm" disabled={block !== null} onClick={() => apply((s) => buyProItemFlow(s, id))}>
            {label}
          </Button>
          {why ? <span className="text-xs text-sub">{why}</span> : null}
        </div>
      )}
    </li>
  );
}
