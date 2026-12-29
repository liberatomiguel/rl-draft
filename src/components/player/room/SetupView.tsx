"use client";

import { useState } from "react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cx } from "@/lib/util";
import { GEAR, GEAR_IDS, SETUP_TIERS, type GearId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { gearChapter, gearLevel, gearOpen, gearPrice, lentLevel, setupSum, setupTier } from "@/engine/player/life";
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

/** How far the desk is: the four grades, each filled by what he bought. */
function Grade({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const sum = setupSum(s);
  const tier = setupTier(s);
  const next = SETUP_TIERS[tier + 1];
  return (
    <section className="panel flex flex-wrap items-center gap-x-6 gap-y-3 p-4 max-sm:justify-between max-sm:gap-x-3 max-sm:gap-y-2 max-sm:!py-3 sm:px-5">
      <h2 className="card-title shrink-0">{C.ROOM.grade(C.SETUP_TIER[tier])}</h2>
      <ol className="grid min-w-0 flex-1 basis-64 grid-cols-3 gap-1.5 max-sm:order-1 max-sm:basis-full" aria-hidden>
        {SETUP_TIERS.slice(1).map((to, i) => {
          const from = SETUP_TIERS[i];
          return (
            <li key={to} className="min-w-0">
              <ProgressBar value={Math.min(1, Math.max(0, (sum - from) / (to - from)))} tone={sum >= to ? "good" : "blue"} />
              <span className={cx("mt-1.5 block truncate text-[13px]", sum >= to ? "text-ink" : "text-sub")}>{C.SETUP_TIER[i + 1]}</span>
            </li>
          );
        })}
      </ol>
      {next ? <p className="shrink-0 text-[15px] tabular-nums text-sub max-sm:text-[13px]">{C.ROOM.toGrade(next - sum)}</p> : null}
    </section>
  );
}

export function SetupView({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [on, setOn] = useState<GearId>(() => first(s));
  const [focus, setFocus] = useState<RoomThing | null>("desk");
  const shown = DESK.filter((id) => s.gear[id] || gearLevel(s, id) || GEAR[id].chapter[1] <= s.path.ch + 1);
  const later = DESK.length - shown.length;
  const pick = (id: GearId) => {
    setOn(id);
    setFocus(gearLevel(s, id) || !BARE.includes(id) ? id : "desk");
    showRoom(ROOM);
  };
  return (
    <div className="space-y-4">
      <Showroom id={ROOM} C={C} s={s} focus={focus} pick={gearPick(C, s, on)} onPick={(x) => ((DESK as string[]).includes(x) ? pick(x as GearId) : go("life", "home"))} />
      <Grade C={C} s={s} />
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 sm:gap-3">
        {shown.map((id) => {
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
      {later ? <p className="text-[13px] text-sub">{C.ROOM.later(later)}</p> : null}
    </div>
  );
}
