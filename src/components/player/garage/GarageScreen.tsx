"use client";

/**
 * Player Career: the garage. The car on its turntable; every item is a render of
 * the thing, his first, then for sale, then to be earned (PC65, PC75).
 * What he owns goes on with a tap; what he does not is tried on the car first,
 * and one button buys all of it. The car's own colours are free, an item's are
 * bought one by one (PC73).
 */

import { useEffect, useState } from "react";
import { COLOR_PRICE, GARAGE_WAYS, type Milestone } from "@/config/playerGarage";
import { COLOR_OF, Colors, GarageFrame, Items, KINDS, nameOf, partsOf, RarityWord, SLOT, stageClass, TEAM_DECALS, Tile, Turntable, VIEW, type Kind, type Part, type Slot, type Tab } from "@/components/garage/Shop";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { CloseIcon } from "@/components/ui/icons";
import type { PlayerCopy } from "@/content/playerCopy";
import { carOn, costOf, freshInGarage, itemOf, owns, wayOf } from "@/engine/player/garage";
import type { PlayerSave } from "@/engine/player/types";
import { BOOST_IDS, CAR_IDS, DECAL_IDS, FINISH_IDS, GOAL_IDS, isTeamDecal, LEGENDARY, SIDE_PAINTS, WHEEL_IDS, type CarConfig, type GarageHandle } from "@/lib/garage/config";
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
const IDS: Record<Exclude<Tab, "team">, readonly string[]> = { car: CAR_IDS, paint: FINISH_IDS, decal: DECAL_IDS, wheels: WHEEL_IDS, boost: BOOST_IDS, goal: GOAL_IDS };

export function GarageScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const G = C.GARAGE;
  const [tab, setTab] = useState<Tab>("car");
  const [part, setPart] = useState<Part>("main");
  const [kind, setKind] = useState<Kind>(s.team ? "club" : "now");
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

  const list = priced(s, slot, tab === "team" ? TEAM_DECALS[kind] : IDS[tab]);
  const parts = partsOf(tab);
  const at = parts.includes(part) ? part : parts[0];
  const colorSlot = COLOR_OF[tab];
  const shown = tried.length === 1 && !colorNames[tried[0][0]] ? `${tried[0][0]}:${tried[0][1]}` : tried.length ? null : `${slot}:${own[slot]}`;
  return (
    <GarageFrame
      G={G}
      tab={tab}
      onTab={setTab}
      stage={<Turntable G={G} look={look} view={VIEW[tab]} onHandle={setHandle} className={stageClass()} />}
      info={
        <>
          <div className="min-w-0 flex-1">
            <p className="flex items-baseline gap-2">
              <span className="truncate text-[17px] font-semibold leading-snug text-ink">{tried.length ? names.join(", ") : nameOf(G, slot, own[slot])}</span>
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
        parts.length ? (
          <Tabs size="sm" label={G.tabs[tab]} items={parts.map((x) => ({ value: x, label: G.parts[x] }))} value={at} onChange={setPart} />
        ) : tab === "team" ? (
          <Tabs size="sm" label={G.tabs.team} items={KINDS.map((k) => ({ value: k, label: G.kinds[k] }))} value={kind} onChange={setKind} />
        ) : null
      }
    >
      {at === "main" || at === "second" ? (
        <div className="space-y-2">
          <Tabs size="sm" label={G.tabs.paint} items={[{ value: "blue", label: C.DAY.sideBlue }, { value: "orange", label: C.DAY.sideOrange }]} value={side} onChange={setSide} />
          <Colors key={at} G={G} label={G.parts[at]} of={at === "main" ? SIDE_PAINTS[side] : undefined} value={at === "main" ? config.primary : config.secondary} onPick={(v) => pick(at === "main" ? "primary" : "secondary", v)} />
          <p className="text-[13px] leading-snug text-sub">{isTeamDecal(config.decal) ? G.fixed : C.DAY.sideHint}</p>
        </div>
      ) : at === "color" && colorSlot ? (
        LEGENDARY.has(config[slot]) ? (
          <p className="text-[13px] text-sub">{G.legendary}</p>
        ) : (
          <Colors key={colorSlot} G={G} label={G.parts.color} original sold={{ price: money(COLOR_PRICE), has: (c) => owns(s, `${colorSlot}:${c}`) }} value={config[colorSlot]} onPick={(v) => pick(colorSlot, v)} />
        )
      ) : (
        <Items square={slot === "wheels"}>
          {list.map((id) => {
            const key = `${slot}:${id}`;
            const way = wayOf(key);
            const his = owns(s, key);
            return (
              <Tile
                key={id} G={G} slot={slot} id={id} on={config[slot] === id} his={his} fresh={his && fresh.includes(way as Milestone)} handle={handle} look={look} onPick={() => pick(slot, id)}
                price={!his && typeof way === "number" ? { text: formatMoney(way, { compact: true }), can: way <= s.me.money } : undefined}
              />
            );
          })}
        </Items>
      )}
    </GarageFrame>
  );
}
