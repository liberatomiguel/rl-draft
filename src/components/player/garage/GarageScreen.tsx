"use client";

/**
 * Player Career: the garage. The car on its turntable; every item is a render of
 * the thing, his first, then for sale, then to be earned (PC65, PC75).
 * What he owns goes on with a tap; what he does not is tried on the car first,
 * and one button buys all of it. Every colour is on one tab (#446): the car's own
 * are free, an item's are bought one by one (PC73).
 */

import { useEffect, useState } from "react";
import { COLOR_PRICE, GARAGE_WAYS, type Milestone } from "@/config/playerGarage";
import { COLOR_SLOTS, Colors, GarageFrame, ITEM_OF, KINDS, nameOf, RarityWord, Shelves, SLOT, stageClass, Targets, DECALS_OF, Tile, Turntable, viewOf, type Kind, type Slot, type Tab, type Target } from "@/components/garage/Shop";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { CloseIcon } from "@/components/ui/icons";
import type { PlayerCopy } from "@/content/playerCopy";
import { carOn, costOf, freshInGarage, itemOf, owns, wayOf } from "@/engine/player/garage";
import type { PlayerSave } from "@/engine/player/types";
import { BOOST_IDS, CAR_IDS, FINISH_IDS, GOAL_IDS, isTeamDecal, LEGENDARY, SIDE_PAINTS, WHEEL_IDS, type CarConfig, type GarageHandle } from "@/lib/garage/config";
import { rarityRank } from "@/lib/garage/rarity";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { useCarLook } from "./look";

type ColorSlot = "primary" | "secondary" | "wheelColor" | "boostColor" | "goalColor";

const money = (v: number) => formatMoney(v, { compact: v >= 10_000 });
/** His, then for sale from cheap to dear, then what only a moment of the career gives. */
const rank = (s: PlayerSave, id: string) => {
  const way = GARAGE_WAYS.get(id);
  return owns(s, id) ? -1 : typeof way === "number" ? way : Infinity;
};
const priced = (s: PlayerSave, slot: Slot, ids: readonly string[]): string[] => {
  const by = (id: string) => rank(s, `${slot}:${id}`);
  return [...ids].sort((a, b) => (by(a) === by(b) ? rarityRank(`${slot}:${a}`) - rarityRank(`${slot}:${b}`) : by(a) - by(b)));
};
const IDS: Record<Exclude<Tab, "decal">, readonly string[]> = { car: CAR_IDS, paint: FINISH_IDS, wheels: WHEEL_IDS, boost: BOOST_IDS, goal: GOAL_IDS };

export function GarageScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const G = C.GARAGE;
  const [tab, setTab] = useState<Tab>("car");
  /** What the palette paints. */
  const [target, setTarget] = useState<Target>("primary");
  const [kind, setKind] = useState<Kind>("plain");
  /** On the car and not his: items, and colours of items. */
  const [trial, setTrial] = useState<Partial<Record<Slot | ColorSlot, string>>>({});
  const [handle, setHandle] = useState<GarageHandle | null>(null);
  // What he earned since he was last here, marked until he leaves.
  const [fresh] = useState<readonly Milestone[]>(() => freshInGarage(s));
  useEffect(() => {
    if (fresh.length) playerActions.seeGarage();
  }, [fresh]);

  /** The side of the pitch the car is seen on: orange while its colours there are being picked. */
  const side = tab === "paint" && (target === "orange" || target === "orangeSecond") ? "orange" : "blue";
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

  const list = priced(s, slot, tab === "decal" ? DECALS_OF[kind] : IDS[tab]);
  /** The part of the car the palette paints, on the side it is on. */
  const spot: ColorSlot = target === "orange" ? "primary" : target === "orangeSecond" ? "secondary" : target;
  const item = target in ITEM_OF ? ITEM_OF[target as keyof typeof ITEM_OF] : null;
  const orange = carOn(s.garage, "orange");
  const blue = carOn(s.garage, "blue");
  const T = G.targets;
  const groups = [
    { label: C.DAY.sideBlue, list: [{ id: "primary" as const, label: T.primary, value: blue.primary }, { id: "secondary" as const, label: T.secondary, value: blue.secondary }] },
    { label: C.DAY.sideOrange, list: [{ id: "orange" as const, label: T.primary, value: orange.primary }, { id: "orangeSecond" as const, label: T.secondary, value: orange.secondary }] },
    { label: G.items, list: COLOR_SLOTS.map((k) => ({ id: k, label: T[k], value: config[k] })) },
  ];
  const tile = (at: Slot, id: string) => {
    const key = `${at}:${id}`;
    const way = wayOf(key);
    const his = owns(s, key);
    return (
      <Tile
        key={id} G={G} slot={at} id={id} on={config[at] === id} his={his} fresh={his && fresh.includes(way as Milestone)} handle={handle} look={look} onPick={() => pick(at, id)}
        price={!his && typeof way === "number" ? { text: formatMoney(way, { compact: true }), can: way <= s.me.money } : undefined}
        how={typeof way === "string" ? G.earn[way] : undefined}
      />
    );
  };
  /** A long list in groups: his, for sale, to be earned. */
  const shelves = (at: Slot, ids: readonly string[]) => {
    const kindOf = (id: string) => (owns(s, `${at}:${id}`) ? "his" : typeof wayOf(`${at}:${id}`) === "number" ? "sale" : "earn");
    const groups = ids.length > 6 ? (["his", "sale", "earn"] as const).map((k) => ({ title: G.groups[k], items: ids.filter((id) => kindOf(id) === k) })) : [{ title: G.tabs[tab], items: ids }];
    return <Shelves four={at === "wheels" || at === "finish"} groups={groups.map((g) => ({ title: g.title, items: g.items.map((id) => tile(at, id)) }))} />;
  };
  const shown = tab === "paint" && !tried.length ? null : tried.length === 1 && !colorNames[tried[0][0]] ? `${tried[0][0]}:${tried[0][1]}` : tried.length ? null : `${slot}:${own[slot]}`;
  return (
    <GarageFrame
      G={G}
      tab={tab}
      onTab={setTab}
      look={look}
      handle={handle}
      stage={<Turntable G={G} look={look} view={viewOf(tab, target)} onHandle={setHandle} className={stageClass()} />}
      info={
        <>
          <div className="min-w-0 flex-1">
            <p className="flex items-baseline gap-2">
              <span className="truncate text-[17px] font-semibold leading-snug text-ink">{tried.length ? names.join(", ") : tab === "paint" ? T[spot] : nameOf(G, slot, own[slot])}</span>
              {shown ? <RarityWord G={G} id={shown} /> : null}
            </p>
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
          ) : (
            <span className="display shrink-0 text-xl font-bold tabular-nums text-ink">{money(s.me.money)}</span>
          )}
        </>
      }
      sub={
        tab === "paint" ? (
          <Targets G={G} look={look} handle={handle} groups={groups} on={target} onPick={setTarget} />
        ) : tab === "decal" ? (
          <Tabs size="sm" label={G.tabs.decal} items={KINDS.map((k) => ({ value: k, label: G.kinds[k] }))} value={kind} onChange={setKind} />
        ) : null
      }
    >
      {tab !== "paint" ? (
        <>
          {shelves(slot, list)}
          {tab === "car" ? (
            <>
              <h3 className="mb-1.5 mt-4 text-[15px] font-semibold text-ink">{G.finish}</h3>
              {shelves("finish", priced(s, "finish", FINISH_IDS))}
            </>
          ) : null}
        </>
      ) : item && LEGENDARY.has(config[item]) ? (
        <p className="text-[15px] text-sub">{G.legendary}</p>
      ) : item ? (
        <Colors key={target} G={G} label={T[spot]} original sold={{ price: money(COLOR_PRICE), has: (c) => owns(s, `${spot}:${c}`) }} value={config[spot]} onPick={(v) => pick(spot, v)} />
      ) : (
        <>
          <Colors key={target} G={G} label={T[spot]} of={spot === "primary" ? SIDE_PAINTS[side] : undefined} value={config[spot]} onPick={(v) => pick(spot, v)} />
          {isTeamDecal(config.decal) ? <p className="mt-2 text-[13px] leading-snug text-sub">{G.fixed}</p> : null}
        </>
      )}
    </GarageFrame>
  );
}
