"use client";

/** Player Career: money and what it buys. Gear, people, time off, the statement. */

import { useState } from "react";
import { GEAR, GEAR_IDS, PC_LIFE, STAFF, STAFF_IDS, TRIPS, type TripId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { gearPrice, staffOpen, staffWage, tripPrice, tripUsed, weekMoney } from "@/engine/player/life";
import type { MoneyLine, PlayerSave } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Fig, compact } from "./shared";

function Balance({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const w = weekMoney(s);
  const max = Math.max(1, w.in, w.out);
  return (
    <section className="panel-strong p-4 sm:p-5">
      <div className="grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-10">
        <div>
          <div className="display text-4xl font-bold tabular-nums leading-none text-ink sm:text-5xl">{formatMoney(s.me.money)}</div>
          <div className="mt-1.5 text-xs text-faint">{C.LIFE.balance}</div>
        </div>
        <div className="space-y-2.5">
          {(
            [
              [C.LIFE.in, w.in, "bg-good"],
              [C.LIFE.out, w.out, "bg-bad"],
            ] as const
          ).map(([label, v, tone]) => (
            <div key={label} className="flex items-center gap-3 text-sm">
              <span className="w-20 shrink-0 text-sub">{label}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-sm bg-white/8" aria-hidden>
                <span className={cx("block h-full origin-left", tone)} style={{ transform: `scaleX(${v / max})` }} />
              </span>
              <span className="display w-28 shrink-0 text-right font-semibold tabular-nums text-ink">
                {formatMoney(v)} <span className="text-xs font-normal text-faint">{C.UI.perWeek}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      {s.me.fans < PC_LIFE.sponsorFrom ? <p className="mt-4 border-t border-line pt-3 text-xs text-sub">{C.LIFE.sponsorNote(PC_LIFE.sponsorFrom)}</p> : null}
    </section>
  );
}

function Gear({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section>
      <h2 className="title-slab text-xl md:text-2xl">{C.LIFE.gear}</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GEAR_IDS.map((id) => {
          const lv = s.gear[id];
          const price = gearPrice(s, id);
          const step = GEAR[id].step;
          return (
            <div key={id} className="panel flex flex-col p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="kicker">{C.GEAR[id].n}</div>
                  <div className="display mt-0.5 text-lg font-semibold leading-tight text-ink">{C.GEAR[id].steps[lv]}</div>
                </div>
                <Fig label={C.GEAR[id].d} value={C.LIFE.gives(Math.round(step[lv] * 100))} tone={lv ? "good" : undefined} className="max-w-28 text-right" />
              </div>
              <div className="mt-3 flex gap-1" aria-hidden>
                {step.slice(1).map((_, i) => (
                  <span key={i} className={cx("h-1.5 flex-1 rounded-sm", i < lv ? "bg-good" : "bg-white/10")} />
                ))}
              </div>
              <div className="mt-auto pt-3">
                {price === null ? (
                  <Badge tone="good">{C.UI.max}</Badge>
                ) : (
                  <>
                    <p className="mb-2 text-xs text-sub">
                      {C.LIFE.next}: <span className="text-ink">{C.GEAR[id].steps[lv + 1]}</span>, {C.LIFE.gives(Math.round(step[lv + 1] * 100))}
                    </p>
                    <Button size="sm" full disabled={s.me.money < price} onClick={() => (playerActions.buy(id) ? sfx.unlock() : undefined)}>
                      {C.LIFE.upgrade(formatMoney(price))}
                    </Button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Staff({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section>
      <h2 className="title-slab text-xl md:text-2xl">{C.LIFE.staff}</h2>
      <ul className="panel mt-4 divide-y divide-line px-4">
        {STAFF_IDS.map((id) => {
          const has = s.staff.includes(id);
          const open = staffOpen(s, id);
          const wage = staffWage(s, id);
          return (
            <li key={id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
              <div className="min-w-0 flex-1 basis-48">
                <div className="display text-[15px] font-semibold text-ink">{C.STAFF[id].n}</div>
                <div className="text-xs text-sub">{C.STAFF[id].d}</div>
              </div>
              <span className="text-sm tabular-nums text-sub">{open ? C.LIFE.wage(wage) : C.LIFE.needFans(STAFF[id].fansNeed)}</span>
              {has ? (
                <Button size="sm" variant="ghost" onClick={() => playerActions.fire(id)}>
                  {C.LIFE.fire}
                </Button>
              ) : (
                <Button size="sm" disabled={!open || s.me.money < wage * 2} onClick={() => (playerActions.hire(id) ? sfx.pick() : undefined)}>
                  {C.LIFE.hire}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Trips({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const used = tripUsed(s);
  return (
    <section>
      <h2 className="title-slab text-xl md:text-2xl">{C.LIFE.trips}</h2>
      {used ? <p className="mt-2 text-sm text-sub">{C.LIFE.tripUsed}</p> : null}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {(Object.keys(TRIPS) as TripId[]).map((id) => {
          const price = tripPrice(s, id);
          return (
            <div key={id} className="panel flex flex-col p-4">
              <div className="display text-base font-semibold text-ink">{C.TRIP[id].n}</div>
              <div className="mt-0.5 text-xs text-sub">{C.TRIP[id].d}</div>
              <div className="mt-2 flex flex-wrap gap-x-3 text-xs">
                <span className={TRIPS[id].energy > 0 ? "text-good" : "text-bad"}>{C.LIFE.energyFx(TRIPS[id].energy)}</span>
                <span className="text-good">{C.LIFE.formFx}</span>
                {id === "camp" ? <span className="text-good">{C.LIFE.chemFx}</span> : null}
              </div>
              <Button size="sm" className="mt-3" disabled={used || s.me.money < price || (id === "camp" && !s.team)} onClick={() => (playerActions.trip(id) ? sfx.pick() : undefined)}>
                {C.LIFE.book(formatMoney(price))}
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function refText(C: PlayerCopy, l: MoneyLine): string {
  if (!l.ref) return "";
  if (l.k === "gear") return C.GEAR[l.ref as keyof PlayerCopy["GEAR"]]?.n ?? "";
  if (l.k === "staff") return C.STAFF[l.ref as keyof PlayerCopy["STAFF"]]?.n ?? "";
  if (l.k === "trip") return C.TRIP[l.ref as keyof PlayerCopy["TRIP"]]?.n ?? "";
  if (l.k === "prize") return C.EVENT[l.ref as keyof PlayerCopy["EVENT"]] ?? "";
  if (l.k === "goal") return C.ROAD.ch[l.ref]?.n ?? "";
  if (l.k === "wage" || l.k === "signing") return l.ref;
  return "";
}

function Ledger({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [all, setAll] = useState(false);
  const list = all ? s.ledger : s.ledger.slice(0, 8);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.LIFE.ledger}</h2>
      {list.length ? (
        <ul className="mt-1.5 divide-y divide-line">
          {list.map((l, i) => (
            <li key={i} className="flex items-baseline gap-3 py-2 text-sm">
              <span className="w-8 shrink-0 text-xs tabular-nums text-faint">{C.UI.weekShort(l.w)}</span>
              <span className="min-w-0 flex-1 truncate text-sub">
                {C.LIFE.line[l.k]}
                {refText(C, l) ? <span className="text-faint">, {refText(C, l)}</span> : null}
              </span>
              <span className={cx("display font-semibold tabular-nums", l.v > 0 ? "text-good" : "text-bad")}>{formatMoneyDelta(l.v)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-sub">{C.LIFE.noLedger}</p>
      )}
      {s.ledger.length > 8 && !all ? (
        <Button variant="ghost" size="sm" onClick={() => setAll(true)}>
          {C.UI.all}
        </Button>
      ) : null}
    </section>
  );
}

export function LifeTab({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <div className="space-y-8">
      <div>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h1 className="title-slab text-xl md:text-2xl">{C.NAV.life}</h1>
          <span className="text-sm text-sub">
            <span className="display font-semibold tabular-nums text-ink">{compact(C, s.me.fans)}</span> {C.UI.fans.toLowerCase()}
          </span>
        </div>
        <Balance C={C} s={s} />
      </div>
      <Gear C={C} s={s} />
      <Trips C={C} s={s} />
      <Staff C={C} s={s} />
      <Ledger C={C} s={s} />
    </div>
  );
}
