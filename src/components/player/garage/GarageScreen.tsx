"use client";

/**
 * Player Career: the garage. The car on its turntable; every item is a render of
 * the thing, and they stand in three groups (PC65): his, for sale, to be earned.
 * What he owns goes on with a tap; what he does not is tried on the car first,
 * and one button buys all of it. The car's own colours are free, an item's are
 * bought one by one (PC73).
 */

import { useEffect, useState } from "react";
import { COLOR_PRICE, GARAGE_WAYS, type Milestone } from "@/config/playerGarage";
import { Colors, DECALS, KINDS, nameOf, Shelf, SLOT, TABS, Tile, Turntable, VIEW, type Kind, type Slot, type Tab } from "@/components/garage/Shop";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { CheckIcon, CloseIcon, LockIcon } from "@/components/ui/icons";
import type { PlayerCopy } from "@/content/playerCopy";
import { carOn, costOf, freshInGarage, itemOf, owns, wayOf } from "@/engine/player/garage";
import type { PlayerSave } from "@/engine/player/types";
import { BOOST_IDS, CAR_IDS, FINISH_IDS, GOAL_IDS, isTeamDecal, LEGENDARY, SIDE_PAINTS, WHEEL_IDS, type CarConfig, type GarageHandle } from "@/lib/garage/config";
import { rarityRank } from "@/lib/garage/rarity";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { useCarLook } from "./look";

type ColorSlot = "primary" | "secondary" | "wheelColor" | "boostColor" | "goalColor";

const money = (v: number) => formatMoney(v, { compact: v >= 10_000 });
const rank = (id: string) => {
  const way = GARAGE_WAYS.get(id);
  return typeof way === "number" ? way : Infinity;
};
/** Cheap to dear, what is earned last, common to legendary. */
const priced = (slot: Slot, ids: readonly string[]): string[] => {
  const by = (id: string) => rank(`${slot}:${id}`);
  return [...ids].sort((a, b) => (by(a) === by(b) ? rarityRank(`${slot}:${a}`) - rarityRank(`${slot}:${b}`) : by(a) - by(b)));
};

type Group = "yours" | "shop" | "prizes";
/** His, for sale, or only for who earns it. */
const groupOf = (s: PlayerSave, id: string): Group => (owns(s, id) ? "yours" : typeof wayOf(id) === "number" ? "shop" : "prizes");

/** What stands under an item's name: on the car, his, its price, or how it is earned. */
function Status({ C, s, id, on, fresh }: { C: PlayerCopy; s: PlayerSave; id: string; on: boolean; fresh: boolean }) {
  const G = C.GARAGE;
  const way = wayOf(id);
  const group = groupOf(s, id);
  if (group === "yours")
    return fresh ? (
      <Badge className="self-start">{G.fresh}</Badge>
    ) : (
      <span className="flex items-center gap-1 text-[13px] font-semibold leading-tight text-ink">
        <CheckIcon className="size-3.5 shrink-0" />
        {on ? G.on : G.has}
      </span>
    );
  if (group === "shop")
    return (
      <span className={cx("text-[15px] font-semibold tabular-nums leading-tight", (way as number) <= s.me.money ? "text-ink" : "text-sub")}>
        {formatMoney(way as number, { compact: true })}
      </span>
    );
  return (
    <span className="flex items-start gap-1 text-[13px] leading-tight text-sub">
      <LockIcon className="mt-px size-3.5 shrink-0" />
      {G.earn[way as Milestone]}
    </span>
  );
}

export function GarageScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const G = C.GARAGE;
  const [tab, setTab] = useState<Tab>("car");
  const [kind, setKind] = useState<Kind>("plain");
  /** The side of the pitch the car is seen on. */
  const [side, setSide] = useState<"blue" | "orange">("blue");
  /** On the car and not his: items, and colours of items. */
  const [trial, setTrial] = useState<Partial<Record<Slot | ColorSlot, string>>>({});
  const [handle, setHandle] = useState<GarageHandle | null>(null);
  // What he earned since he was last here, marked until he leaves.
  const [fresh] = useState<readonly Milestone[]>(() => freshInGarage(s));
  useEffect(() => {
    if (fresh.length) playerActions.seeGarage();
  }, [fresh]);

  const own = carOn(s.garage, side);
  const config = { ...own, ...trial } as CarConfig;
  const look = useCarLook(s, side, config);
  const slot = SLOT[tab];

  const pick = (at: Slot | ColorSlot, v: string | null) => {
    sfx.pick();
    const rest = Object.fromEntries(Object.entries(trial).filter(([k]) => k !== at));
    const id = itemOf(at, v);
    if (id === null || owns(s, id)) {
      if (at === "primary" || at === "secondary") playerActions.paintSide(side, at, v!);
      else playerActions.fitCar({ [at]: v });
      setTrial(rest);
      return;
    }
    // Something he can only earn is tried alone: it is not for sale.
    const sold = (k: string, x: unknown) => typeof wayOf(itemOf(k as Slot, x as string) ?? "") === "number";
    const others = Object.fromEntries(Object.entries(rest).filter(([k, x]) => sold(k, x)));
    setTrial(sold(at, v) ? { ...others, [at]: v } : { [at]: v });
  };

  const tried = Object.entries(trial) as [Slot | ColorSlot, string][];
  const cost = costOf(s, trial as Partial<CarConfig>);
  const lock = cost === null ? tried.map(([k, v]) => wayOf(itemOf(k, v) ?? "")).find((w) => typeof w === "string") : undefined;
  const colorNames: Partial<Record<string, string>> = { wheelColor: G.rim, boostColor: G.flame, goalColor: G.blast };
  const names = tried.map(([k, v]) => colorNames[k] ?? nameOf(G, k as Slot, v));

  const ids: Record<Slot, readonly string[]> = { car: CAR_IDS, finish: FINISH_IDS, decal: KINDS.flatMap((k) => DECALS[k]), wheels: WHEEL_IDS, boost: BOOST_IDS, goal: GOAL_IDS };
  const list = priced(slot, ids[slot]);
  const inGroup = (g: Group) => list.filter((id) => groupOf(s, `${slot}:${id}`) === g);
  // Of the decals, the ones he does not have are shown a kind at a time.
  const sold = inGroup("shop").filter((id) => tab !== "decal" || (DECALS[kind] as readonly string[]).includes(id));
  const square = slot === "wheels";
  const [colorSlot, colorName] = tab === "wheels" ? (["wheelColor", G.rim] as const) : tab === "boost" ? (["boostColor", G.flame] as const) : tab === "goal" ? (["goalColor", G.blast] as const) : [null, ""];

  const item = (id: string) => {
    const on = config[slot] === id;
    const key = `${slot}:${id}`;
    return (
      <Tile key={id} G={G} slot={slot} id={id} on={on} his={owns(s, key)} handle={handle} look={look} onPick={() => pick(slot, id)}>
        <Status C={C} s={s} id={key} on={own[slot] === id} fresh={fresh.includes(wayOf(key) as Milestone)} />
      </Tile>
    );
  };
  return (
    <div className="grid items-start gap-x-6 gap-y-4 lg:grid-cols-[minmax(0,1fr)_25rem]">
      <section className="panel z-10 overflow-hidden sticky top-14 lg:top-20">
        <Turntable G={G} look={look} view={VIEW[tab]} onHandle={setHandle} />
        <div aria-live="polite" className="flex min-h-[4.5rem] items-center gap-3 border-t border-line px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[17px] font-semibold leading-snug text-ink">{tried.length ? names.join(", ") : nameOf(G, slot, own[slot])}</p>
            <p className="text-[13px] leading-snug text-sub">
              {!tried.length ? G.on : `${G.trying} ${cost === null ? G.earn[lock as Milestone] : cost > s.me.money ? G.short(money(cost - s.me.money)) : G.left(money(s.me.money - cost))}.`}
            </p>
          </div>
          {tried.length ? (
            <>
              <Button variant="ghost" aria-label={G.back} className="size-11 shrink-0 !px-0" onClick={() => setTrial({})}>
                <CloseIcon className="size-5" />
              </Button>
              {cost !== null ? (
                <Button
                  variant="primary"
                  className="shrink-0 max-sm:!px-3"
                  disabled={cost > s.me.money}
                  onClick={() => {
                    sfx.unlock();
                    playerActions.fitCar(trial as Partial<CarConfig>);
                    setTrial({});
                  }}
                >
                  {G.buy(money(cost))}
                </Button>
              ) : null}
            </>
          ) : null}
        </div>
      </section>

      <div className="min-w-0 space-y-4">
        <Tabs size="sm" label={G.title} items={TABS.map((x) => ({ value: x, label: G.tabs[x] }))} value={tab} onChange={setTab} />
        {tab === "paint" ? (
          <Tabs size="sm" label={G.tabs.paint} items={[{ value: "blue", label: C.DAY.sideBlue }, { value: "orange", label: C.DAY.sideOrange }]}
            value={side}
            onChange={setSide}
          />
        ) : null}

        {tab === "paint" ? (
          <div className="space-y-3">
            <p className="text-[13px] leading-snug text-sub">{C.DAY.sideHint}</p>
            {isTeamDecal(config.decal) ? <p className="text-[13px] leading-snug text-sub">{G.fixed}</p> : null}
            <Colors G={G} label={G.main} of={SIDE_PAINTS[side]} value={config.primary} onPick={(v) => pick("primary", v)} />
            <Colors G={G} label={G.second} value={config.secondary} onPick={(v) => pick("secondary", v)} />
            <h2 className="card-title pt-3">{G.finish}</h2>
          </div>
        ) : null}

        <Shelf square={square} title={G.yours}>{inGroup("yours").map(item)}</Shelf>
        {colorSlot ? (
          LEGENDARY.has(config[slot]) ? (
            <p className="text-[13px] text-sub">{G.legendary}</p>
          ) : (
            <Colors key={colorSlot} G={G} label={colorName} original sold={{ price: money(COLOR_PRICE), has: (c) => owns(s, `${colorSlot}:${c}`) }} value={config[colorSlot]} onPick={(v) => pick(colorSlot, v)} />
          )
        ) : null}
        <Shelf
          square={square}
          title={G.shop}
          note={G.balance(money(s.me.money))}
          bar={tab === "decal" ? <Tabs size="sm" label={G.shop} items={KINDS.map((k) => ({ value: k, label: G.kinds[k] }))} value={kind} onChange={setKind} /> : null}
        >
          {sold.map(item)}
        </Shelf>
        <Shelf square={square} title={G.prizes}>{inGroup("prizes").map(item)}</Shelf>
      </div>
    </div>
  );
}
