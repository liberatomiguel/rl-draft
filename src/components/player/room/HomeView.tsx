"use client";

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useState } from "react";
import { GEAR, HOME_COMFORT, LUX, LUX_IDS, PC_MOOD, TRIPS, type LuxId, type TripId } from "@/config/playerCareer";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CheckIcon } from "@/components/ui/icons";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt } from "@/engine/player/calendar";
import { comfortOf, gearChapter, gearOpen, gearPrice, luxOpen, tripMood, tripPrice, tripUsed } from "@/engine/player/life";
import type { PlayerSave } from "@/engine/player/types";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { go, num } from "../shared";
import { ItemArt } from "./ItemArt";
import type { RoomThing } from "./roomApi";
import { gearPick } from "./SetupView";
import { Lock, Showroom, Tile, price, showRoom, type Effect, type Pick } from "./Showroom";

const ROOM = "life-home";
const settles = (s: PlayerSave): number => Math.round(PC_MOOD.base + comfortOf(s));
const isLux = (x: string): x is LuxId => (LUX_IDS as string[]).includes(x);

function luxLock(C: PlayerCopy, s: PlayerSave, id: LuxId): string | undefined {
  const L = LUX[id];
  if (luxOpen(s, id)) return undefined;
  if (L.chapter > s.path.ch) return C.LIFE.chapter(L.chapter);
  if (s.gear.home < (L.home ?? 0)) return C.ROOM.needs(C.GEAR.home.steps[L.home ?? 0]);
  return ageAt(s.clock.s) < (L.age ?? 0) ? C.LIFE.age(L.age ?? 0) : undefined;
}

function luxPick(C: PlayerCopy, s: PlayerSave, id: LuxId): Pick {
  const L = LUX[id];
  const own = s.lux.includes(id);
  const now = settles(s);
  const then = own ? now : settles({ ...s, lux: [...s.lux, id] });
  const effects: Effect[] = [];
  if (then !== now) effects.push({ label: C.ROOM.settles, from: String(now), to: String(then) });
  if (!own) effects.push({ label: C.ROOM.onDay, to: `+${L.comfort * 2}` });
  if (L.adds?.home) effects.push({ label: C.GEAR.home.d, to: `+${num(C, L.adds.home * 100)}%` });
  if (L.adds?.chair) effects.push({ label: C.GEAR.chair.d, to: `+${num(C, L.adds.chair * 100)}%` });
  if (id === "yacht") {
    const with_ = { ...s, lux: [...s.lux, id] };
    const without = { ...s, lux: s.lux.filter((x) => x !== id) };
    effects.push(
      { label: C.ROOM.weekOff, from: price(tripPrice(without, "beach")), to: price(tripPrice(with_, "beach")) },
      { label: C.ROOM.weekOffMood, from: `+${tripMood(without, "beach")}`, to: `+${tripMood(with_, "beach")}` },
    );
  }
  if (!effects.length) effects.push({ label: C.LIFE.comfort, to: `+${num(C, L.comfort, L.comfort % 1 ? 1 : 0)}` });
  return { id, title: C.LUX[id], effects, price: L.price, lock: own ? undefined : luxLock(C, s, id), done: own ? C.LIFE.owned : undefined, buy: () => playerActions.buyLux(id) };
}

function homePick(C: PlayerCopy, s: PlayerSave): Pick {
  // The homes stand in a row below: the panel shows the next one alone.
  const p = { ...gearPick(C, s, "home"), steps: undefined };
  p.title = C.GEAR.home.steps[Math.min(HOME_COMFORT.length - 1, s.gear.home + 1)];
  const next = { ...s, gear: { ...s.gear, home: Math.min(HOME_COMFORT.length - 1, s.gear.home + 1) } };
  if (settles(next) !== settles(s)) p.effects.push({ label: C.ROOM.settles, from: String(settles(s)), to: String(settles(next)) });
  return p;
}

function Homes({ C, s, on, onPick }: { C: PlayerCopy; s: PlayerSave; on: boolean; onPick: () => void }) {
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.ROOM.homes}</h2>
      <ol className="-mx-1 mt-3 flex snap-x gap-1 overflow-x-auto pb-1 [scrollbar-width:none] lg:grid lg:grid-cols-6">
        {C.GEAR.home.steps.map((name, i) => {
          const here = i === s.gear.home;
          const next = i === s.gear.home + 1;
          const body = (
            <>
              <ItemArt id="home" level={i} className={cx("aspect-[760/500] w-full", !here && !next && "opacity-70")} />
              <span className={cx("mt-1.5 line-clamp-2 text-[15px] leading-tight max-[1400px]:min-h-[2.5em]", here || next ? "font-semibold text-ink" : "text-sub")}>{name}</span>
              <span className="mt-0.5 flex min-h-5 items-center text-[13px]">
                {here ? (
                  <span className="flex items-center gap-1 text-good">
                    <CheckIcon className="size-4" />
                    {C.ROOM.here}
                  </span>
                ) : i < s.gear.home ? null : GEAR.home.chapter[i] > s.path.ch ? (
                  <Lock>{C.LIFE.chapter(GEAR.home.chapter[i])}</Lock>
                ) : (
                  <span className="tabular-nums text-sub">{price(GEAR.home.price[i])}</span>
                )}
              </span>
            </>
          );
          const box = "block w-36 shrink-0 snap-start rounded-lg p-1.5 text-left lg:w-auto";
          return (
            <li key={name} className="contents">
              {next ? (
                <button type="button" aria-pressed={on} onClick={onPick} className={cx(box, "transition-colors", on ? "bg-picked" : "hover:bg-white/[0.04]")}>
                  {body}
                </button>
              ) : (
                <div className={box}>{body}</div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Mood({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const v = comfortOf(s);
  const full = v >= PC_MOOD.comfortMax;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title flex items-center gap-1.5">
        {C.LIFE.comfort}
        <Hint label={C.LIFE.comfort}>{C.LIFE.comfortHint}</Hint>
      </h2>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <span className="text-[15px] text-sub">{C.ROOM.settles}</span>
        <span className="display text-3xl font-bold tabular-nums leading-none text-ink">{settles(s)}</span>
      </div>
      <ProgressBar value={v / PC_MOOD.comfortMax} tone={full ? "good" : "blue"} className="mt-3" label={C.LIFE.comfort} />
      {full ? <p className="mt-2 text-[13px] text-sub">{C.ROOM.comfortFull}</p> : null}
    </section>
  );
}

function TimeOff({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const used = tripUsed(s);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title flex items-center gap-1.5">
        {C.LIFE.trips}
        <Hint label={C.LIFE.trips}>{C.LIFE.tripUsed}</Hint>
      </h2>
      <ul className="mt-2 divide-y divide-line">
        {(Object.keys(TRIPS) as TripId[]).map((id) => {
          const cost = tripPrice(s, id);
          return (
            <li key={id} className="flex items-center gap-3 py-3 last:pb-0">
              <ItemArt id={id} className="size-20 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-semibold leading-snug text-ink">{C.TRIP[id].n}</div>
                <p className="mt-0.5 text-[13px] text-sub">
                  {C.ROOM.energy(TRIPS[id].energy)}, {C.ROOM.mood(tripMood(s, id))}
                </p>
                <Button size="sm" className="mt-2" disabled={used || s.me.money < cost} onClick={() => (sfx.pick(), playerActions.trip(id))}>
                  {formatMoney(cost)}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function HomeView({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [on, setOn] = useState<"home" | LuxId>(() => {
    const cost = gearPrice(s, "home");
    if (cost !== null && gearOpen(s, "home") && cost <= s.me.money) return "home";
    return LUX_IDS.find((id) => !s.lux.includes(id) && luxOpen(s, id) && LUX[id].price <= s.me.money) ?? (cost !== null && (gearChapter(s, "home") ?? 99) <= s.path.ch + 1 ? "home" : (LUX_IDS.find((id) => !s.lux.includes(id)) ?? "home"));
  });
  const [focus, setFocus] = useState<RoomThing | null>(null);
  const phone = usePhoneView(["things", "homes", "rest"] as const);
  const pick = (id: "home" | LuxId) => {
    setOn(id);
    setFocus(id !== "home" && s.lux.includes(id) ? id : null);
    showRoom(ROOM);
  };
  const near = LUX_IDS.filter((id) => s.lux.includes(id) || LUX[id].chapter <= s.path.ch);
  // What comes next closes the last row of three.
  near.push(...LUX_IDS.filter((id) => !near.includes(id)).slice(0, (3 - (near.length % 3)) % 3));
  const later = LUX_IDS.length - near.length;
  return (
    <div className="space-y-4">
      <PhoneTabs label={C.LIFE.tabs.home} value={phone.view} onChange={phone.setView} items={[{ value: "things", label: C.PHONE.things }, { value: "homes", label: C.PHONE.homes }, { value: "rest", label: C.PHONE.rest }]} />
      <div className={phone.only("things", "homes")}><Showroom id={ROOM} C={C} s={s} focus={focus} pick={on === "home" ? homePick(C, s) : luxPick(C, s, on)} onPick={(x) => (isLux(x) ? pick(x) : go("life", "setup"))} /></div>
      <div className={phone.only("homes")}><Homes C={C} s={s} on={on === "home"} onPick={() => pick("home")} /></div>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,1fr)_19.5rem]", phone.only("things", "rest"))}>
        <section className={cx("min-w-0", phone.only("things"))}>
          <h2 className="card-title">{C.ROOM.things}</h2>
          <div className="mt-3 grid grid-cols-3 gap-1.5 max-sm:mt-2 sm:gap-3">
            {near.map((id) => {
              const own = s.lux.includes(id);
              const lock = own ? undefined : luxLock(C, s, id);
              return (
                <Tile
                  key={id}
                  art={id}
                  title={C.LUX[id]}
                  dim={Boolean(lock)}
                  on={on === id}
                  onClick={() => pick(id)}
                  right={
                    own ? (
                      <span className="flex items-center gap-1 text-good">
                        <CheckIcon className="size-4" />
                        {C.LIFE.owned}
                      </span>
                    ) : lock ? (
                      <Lock className="min-w-0">{lock}</Lock>
                    ) : (
                      <span className={s.me.money >= LUX[id].price ? "font-semibold text-ink" : "text-sub"}>{price(LUX[id].price)}</span>
                    )
                  }
                />
              );
            })}
          </div>
          {later ? <p className="mt-3 text-[13px] text-sub">{C.ROOM.later(later)}</p> : null}
        </section>
        <div className={cx("min-w-0 space-y-4", phone.only("rest"))}>
          <Mood C={C} s={s} />
          <TimeOff C={C} s={s} />
        </div>
      </div>
    </div>
  );
}
