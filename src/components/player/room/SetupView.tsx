"use client";

import { useState } from "react";
import { GEAR, GEAR_IDS, type GearId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { gearChapter, gearLevel, gearOpen, gearPrice, lentLevel } from "@/engine/player/life";
import type { PlayerSave } from "@/engine/player/types";
import { playerActions } from "@/store/playerStore";
import { Pips } from "../programLock";
import { go, num } from "../shared";
import type { RoomThing } from "./roomApi";
import { Lock, Showroom, Tile, price, showRoom, type Effect, type Pick, type Step } from "./Showroom";

const DESK = GEAR_IDS.filter((id) => id !== "home");
/** Nothing of these stands in the room until the first is bought. */
const BARE: readonly GearId[] = ["screen2", "studio", "center"];
const ROOM = "life-room";

const pct = (C: PlayerCopy, id: GearId, step: number): string => `${step === 0 || id === "chair" ? "" : "+"}${num(C, Math.round(step * 100))}%`;

/** What buying the next level of a piece changes, and how to buy it. */
export function gearPick(C: PlayerCopy, s: PlayerSave, id: GearId): Pick {
  const G = C.GEAR[id];
  const own = s.gear[id];
  const use = gearLevel(s, id);
  const cost = gearPrice(s, id);
  const step = GEAR[id].step;
  const to = Math.max(use, own + 1);
  const effects: Effect[] = [];
  if (id === "studio" && own === 0) effects.push({ label: G.d, to: C.ROOM.opensContent });
  else if (cost === null || to === use) effects.push({ label: G.d, to: pct(C, id, step[use]) });
  else effects.push({ label: G.d, from: pct(C, id, step[use]), to: pct(C, id, step[to]) });
  const steps = G.steps.map((name, i): Step => {
    const later = GEAR[id].chapter[i] > s.path.ch;
    return {
      name,
      state: i < own ? "had" : i === own ? "now" : i === own + 1 ? "next" : "later",
      note: i > own ? (later ? C.LIFE.chapter(GEAR[id].chapter[i]) : price(GEAR[id].price[i])) : undefined,
    };
  });
  return {
    id,
    level: cost === null ? own : own + 1,
    steps,
    title: G.n,
    effects,
    note: cost !== null && own + 1 <= lentLevel(s, id) ? C.ROOM.lentNote : undefined,
    price: cost ?? undefined,
    lock: cost !== null && !gearOpen(s, id) ? C.LIFE.chapter(gearChapter(s, id) ?? 0) : undefined,
    done: cost === null ? C.ROOM.best : undefined,
    buy: () => playerActions.buy(id),
  };
}

/** The upgrade worth looking at first: one he can pay for and the club does not lend, else the cheapest on sale. */
function first(s: PlayerSave): GearId {
  const open = DESK.filter((id) => gearOpen(s, id)).sort((a, b) => gearPrice(s, a)! - gearPrice(s, b)!);
  return open.find((id) => s.gear[id] + 1 > lentLevel(s, id) && gearPrice(s, id)! <= s.me.money) ?? open.find((id) => s.gear[id] + 1 > lentLevel(s, id)) ?? open[0] ?? "controller";
}

export function SetupView({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [on, setOn] = useState<GearId>(() => first(s));
  const [focus, setFocus] = useState<RoomThing | null>("desk");
  const pick = (id: GearId) => {
    setOn(id);
    setFocus(gearLevel(s, id) || !BARE.includes(id) ? id : "desk");
    showRoom(ROOM);
  };
  return (
    <div className="space-y-4">
      <Showroom id={ROOM} C={C} s={s} focus={focus} pick={gearPick(C, s, on)} onPick={(x) => ((DESK as string[]).includes(x) ? pick(x as GearId) : go("life", "home"))} />
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 sm:gap-3">
        {DESK.map((id) => {
          const cost = gearPrice(s, id);
          const open = gearOpen(s, id);
          const use = gearLevel(s, id);
          return (
            <Tile
              key={id}
              art={id}
              level={use || (BARE.includes(id) ? 1 : 0)}
              dim={!use && !open}
              title={C.GEAR[id].n}
              sub={use > s.gear[id] ? `${C.GEAR[id].steps[use]}, ${C.LIFE.lent.toLowerCase()}` : C.GEAR[id].steps[use]}
              on={on === id}
              onClick={() => pick(id)}
              right={
                <>
                  <Pips v={use} of={C.GEAR[id].steps.length - 1} />
                  {cost === null ? null : open ? <span className={s.me.money >= cost ? "font-semibold text-ink" : "text-sub"}>{price(cost)}</span> : <Lock className="whitespace-nowrap max-sm:[&>svg]:hidden">{C.LIFE.chapter(gearChapter(s, id) ?? 0)}</Lock>}
                </>
              }
            />
          );
        })}
      </div>
    </div>
  );
}
