"use client";

/** Player Career: life off the pitch. The room he plays in, the people he pays, and the money. */

import { useState } from "react";
import { BIZ, BIZ_IDS, BRANDS, GEAR_IDS, LUX, LUX_IDS, PC_MOOD, STAFF, STAFF_IDS, TRIPS, type BrandId, type GearId, type TripId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { bizOpen, bizPrice, bizRange, bizWorth, comfortOf, dealSlots, gearChapter, gearLevel, gearOpen, gearPrice, lentLevel, luxOpen, patrimony, setupTier, staffOpen, staffWage, tripPrice, tripUsed, weekMoney } from "@/engine/player/life";
import type { MoneyLine, PlayerSave } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Tabs } from "@/components/ui/Tabs";
import { CheckIcon, LockIcon } from "@/components/ui/icons";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Pips } from "./BlockPanel";
import { DealsCard, LiveDeals } from "./Deals";
import { Room } from "./Room";
import { Fig, Meter, go, viewOf } from "./shared";

const VIEWS = ["room", "people", "money"] as const;

function Gear({ C, s, id }: { C: PlayerCopy; s: PlayerSave; id: GearId }) {
  const L = C.LIFE;
  const G = C.GEAR[id];
  const own = s.gear[id];
  const lent = lentLevel(s, id);
  const use = gearLevel(s, id);
  const price = gearPrice(s, id);
  const open = gearOpen(s, id);
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0">
      <div className="min-w-0 flex-1 basis-56">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="text-[15px] font-semibold text-ink">{G.steps[use]}</span>
          {lent > own ? <Badge>{L.lent}</Badge> : null}
          <Pips v={use} of={G.steps.length - 1} />
        </div>
        <p className="mt-0.5 text-[13px] text-sub">
          {G.n}: {G.d.charAt(0).toLowerCase() + G.d.slice(1)}
        </p>
      </div>
      {price === null ? (
        <span className="text-[13px] text-sub">{C.UI.max}</span>
      ) : open ? (
        <span className="flex items-center gap-3 max-sm:w-full max-sm:justify-between">
          <span className="text-right text-[13px] text-sub max-sm:text-left">
            <span className="block">{L.next}</span>
            <span className="block text-[15px] text-ink">{G.steps[own + 1]}</span>
          </span>
          <Button
            size="sm"
            disabled={s.me.money < price}
            onClick={() => {
              sfx.unlock();
              playerActions.buy(id);
            }}
            className="min-w-24"
          >
            {formatMoney(price, { compact: price >= 10_000 })}
          </Button>
        </span>
      ) : (
        <span className="flex items-center gap-1.5 text-[13px] text-sub">
          <LockIcon className="size-4 text-faint" />
          {L.chapter(gearChapter(s, id) ?? 0)}
        </span>
      )}
    </li>
  );
}

function RoomView({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const L = C.LIFE;
  // What is still a chapter away from opening does not fill the list.
  const near = (id: GearId) => s.gear[id] > 0 || lentLevel(s, id) > 0 || (gearChapter(s, id) ?? 99) <= s.path.ch + 1;
  const desk = GEAR_IDS.filter((id) => id !== "home" && near(id));
  const extras = LUX_IDS.filter((id) => s.lux.includes(id) || LUX[id].chapter <= s.path.ch + 1);
  const comfort = comfortOf(s);
  return (
    <div className="space-y-4">
      <section className="panel overflow-hidden">
        <Room C={C} s={s} />
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line p-4 sm:px-5">
          <div>
            <h2 className="section-title">{C.GEAR.home.steps[s.gear.home]}</h2>
            <p className="mt-1 text-[15px] text-sub">{L.tier(C.SETUP_TIER[setupTier(s)])}</p>
          </div>
          <Meter
            className="w-56"
            label={
              <>
                {L.comfort} <Hint label={L.comfort}>{L.comfortHint}</Hint>
              </>
            }
            value={(comfort / PC_MOOD.comfortMax) * 100}
          />
        </div>
      </section>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title">{L.setup}</h2>
          <ul className="mt-4 divide-y divide-line">
            {desk.map((id) => (
              <Gear key={id} C={C} s={s} id={id} />
            ))}
          </ul>
        </section>
        <div className="min-w-0 space-y-4">
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title">{L.home}</h2>
            <ul className="mt-4">
              <Gear C={C} s={s} id="home" />
            </ul>
          </section>
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title">{L.extras}</h2>
            <ul className="mt-3 divide-y divide-line">
              {extras.map((id) => {
                const own = s.lux.includes(id);
                const open = luxOpen(s, id);
                return (
                  <li key={id} className="flex min-h-12 items-center justify-between gap-3 py-1.5">
                    <span className={cx("text-[15px]", own || open ? "text-ink" : "text-sub")}>{C.LUX[id]}</span>
                    {own ? (
                      <span className="flex items-center gap-1.5 text-[13px] text-good">
                        <CheckIcon className="size-4" />
                        {L.owned}
                      </span>
                    ) : open ? (
                      <Button
                        size="sm"
                        disabled={s.me.money < LUX[id].price}
                        onClick={() => {
                          sfx.unlock();
                          playerActions.buyLux(id);
                        }}
                      >
                        {formatMoney(LUX[id].price, { compact: LUX[id].price >= 10_000 })}
                      </Button>
                    ) : (
                      <span className="flex items-center gap-1.5 text-[13px] text-sub">
                        <LockIcon className="size-4 text-faint" />
                        {LUX[id].chapter <= s.path.ch && ageAt(s.clock.s) < (LUX[id].age ?? 0) ? L.age(LUX[id].age ?? 0) : L.chapter(LUX[id].chapter)}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

function People({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const L = C.LIFE;
  const used = tripUsed(s);
  const staff = STAFF_IDS.filter((id) => staffOpen(s, id) || STAFF[id].chapter <= s.path.ch + 2);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <section className="panel p-4 sm:p-5">
        <h2 className="card-title flex items-center gap-1.5">
          {L.staff}
          <Hint label={L.staff}>{L.hireNeed}</Hint>
        </h2>
        <ul className="mt-3 divide-y divide-line">
          {staff.map((id) => {
            const on = s.staff.includes(id);
            const open = staffOpen(s, id);
            const wage = staffWage(s, id);
            return (
              <li key={id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                <div className="min-w-0 flex-1 basis-56">
                  <div className={cx("text-[15px] font-semibold", open ? "text-ink" : "text-sub")}>{C.STAFF[id].n}</div>
                  <p className="mt-0.5 text-[13px] text-sub">{C.STAFF[id].d}</p>
                </div>
                {open ? (
                  <>
                    <span className="text-[15px] tabular-nums text-ink">{C.TEAM.wage(wage)}</span>
                    <Button size="sm" variant={on ? "ghost" : "secondary"} disabled={!on && s.me.money < wage * 2} onClick={() => (sfx.pick(), on ? playerActions.fire(id) : playerActions.hire(id))}>
                      {on ? L.fire : L.hire}
                    </Button>
                  </>
                ) : (
                  <span className="flex items-center gap-1.5 text-[13px] text-sub">
                    <LockIcon className="size-4 text-faint" />
                    {L.chapter(STAFF[id].chapter)}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </section>
      <section className="panel self-start p-4 sm:p-5">
        <h2 className="card-title flex items-center gap-1.5">
          {L.trips}
          <Hint label={L.trips}>{L.tripUsed}</Hint>
        </h2>
        <ul className="mt-3 divide-y divide-line">
          {(Object.keys(TRIPS) as TripId[]).map((id) => {
            const price = tripPrice(s, id);
            return (
              <li key={id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                <div className="min-w-0 flex-1 basis-40">
                  <div className="text-[15px] font-semibold text-ink">{C.TRIP[id].n}</div>
                  <p className="mt-0.5 text-[13px] text-sub">{C.TRIP[id].d}</p>
                  <p className="mt-0.5 text-[13px] text-good">
                    {C.HOME.energy(TRIPS[id].energy)}, +{TRIPS[id].mood} {C.STORY.fx.mood}
                  </p>
                </div>
                <Button size="sm" disabled={used || s.me.money < price} onClick={() => (sfx.pick(), playerActions.trip(id))}>
                  {formatMoney(price)}
                </Button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

/** What a line of the statement was for. */
function refText(C: PlayerCopy, l: MoneyLine): string {
  if (!l.ref) return "";
  if (l.k === "gear" || (l.k === "home" && l.ref === "home")) return C.GEAR[l.ref as GearId]?.n ?? "";
  if (l.k === "home") return C.LUX[l.ref as keyof PlayerCopy["LUX"]] ?? "";
  if (l.k === "staff") return C.STAFF[l.ref as keyof PlayerCopy["STAFF"]]?.n ?? "";
  if (l.k === "sponsor") return BRANDS[l.ref as BrandId]?.name ?? "";
  if (l.k === "biz") return C.BIZ[l.ref as keyof PlayerCopy["BIZ"]]?.n ?? "";
  if (l.k === "trip") return C.TRIP[l.ref as TripId]?.n ?? C.ACT.camp.n;
  if (l.k === "prize") return C.EVENT[l.ref as keyof PlayerCopy["EVENT"]] ?? "";
  if (l.k === "goal" || l.k === "story" || l.k === "content" || l.k === "bonus") return "";
  return l.ref;
}

function Money({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const L = C.LIFE;
  const [all, setAll] = useState(false);
  const w = weekMoney(s);
  const slots = dealSlots(s);
  const biz = s.path.ch >= 6 || BIZ_IDS.some((id) => s.biz[id]);
  const lines = s.ledger;
  const net = w.wage + w.allowance + w.sponsors - w.staff;
  const week: [string, number][] = [[w.wage ? L.line.wage : L.allowance, w.wage || w.allowance], ...(w.sponsors ? ([[L.sponsors, w.sponsors]] as [string, number][]) : []), ...(w.staff ? ([[L.staff, -w.staff]] as [string, number][]) : [])];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
      <div className="min-w-0 space-y-4">
        <section className="panel p-4 sm:p-5">
          <div className="flex items-end gap-10">
            <Fig size="lg" label={L.balance} value={formatMoney(s.me.money)} />
            {biz ? <Fig label={L.worth} value={formatMoney(patrimony(s), { compact: true })} /> : null}
          </div>
          <h2 className="mt-5 border-t border-line pt-4 text-[15px] font-semibold text-ink">{L.week}</h2>
          <dl className="mt-1 text-[15px]">
            {week.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-1.5">
                <dt className="text-sub">{k}</dt>
                <dd className={cx("tabular-nums", v < 0 ? "text-bad" : "text-ink")}>{formatMoneyDelta(v)}</dd>
              </div>
            ))}
            {week.length > 1 ? (
              <div className="flex justify-end border-t border-line pt-2">
                <dd className={cx("font-bold tabular-nums", net < 0 ? "text-bad" : "text-good")}>{formatMoneyDelta(net)}</dd>
              </div>
            ) : null}
          </dl>
        </section>
        {s.deals.offers.length ? <DealsCard C={C} s={s} /> : null}
        <section className="panel p-4 sm:p-5">
          <div className="card-head">
            <h2 className="card-title">{L.sponsors}</h2>
            {slots ? <span className="text-[13px] text-sub">{L.slots(s.deals.live.length, slots)}</span> : null}
          </div>
          {s.deals.live.length ? <LiveDeals C={C} s={s} /> : <p className="text-[15px] text-sub">{L.noSponsors}</p>}
        </section>
        {biz ? (
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title flex items-center gap-1.5">
              {L.biz}
              <Hint label={L.biz}>{L.bizNote}</Hint>
            </h2>
            <ul className="mt-3 divide-y divide-line">
              {BIZ_IDS.map((id) => {
                const lv = s.biz[id] ?? 0;
                const price = bizPrice(s, id);
                const open = bizOpen(s, id);
                // The range he would get after this purchase, or what he gets now.
                const [lo, hi] = bizRange(lv ? bizWorth(s, id) : BIZ[id].price[0], id);
                return (
                  <li key={id} className="py-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <div className="min-w-0 flex-1 basis-52">
                        <div className="flex items-center gap-2.5 text-[15px] font-semibold text-ink">
                          {C.BIZ[id].n}
                          <Pips v={lv} of={BIZ[id].price.length} />
                        </div>
                        <p className="mt-0.5 text-[13px] text-sub">{C.BIZ[id].d}</p>
                        <p className={cx("mt-0.5 text-[13px] tabular-nums", lv ? "text-good" : "text-sub")}>{open || lv ? L.bizPays(formatMoney(lo, { compact: true }), formatMoney(hi, { compact: true })) : L.bizLock(BIZ[id].rep)}</p>
                      </div>
                      {price === null ? (
                        <span className="text-[13px] text-sub">{C.UI.max}</span>
                      ) : open ? (
                        <Button size="sm" disabled={s.me.money < price} onClick={() => (sfx.unlock(), playerActions.invest(id))}>
                          {(lv ? L.expand : L.invest)(formatMoney(price, { compact: true }))}
                        </Button>
                      ) : (
                        <LockIcon className="size-4 text-faint" />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </div>
      <section className="panel self-start p-4 sm:p-5">
        <h2 className="card-title">{L.ledger}</h2>
        {lines.length ? (
          <ul className="mt-2 divide-y divide-line">
            {lines.slice(0, all ? undefined : 14).map((l, i) => {
              const ref = refText(C, l);
              return (
                <li key={i} className="flex items-baseline gap-3 py-2 text-[15px]">
                  <span className="w-20 shrink-0 text-[13px] text-faint">
                    {seasonLabel(l.s)} {C.UI.weekShort(l.w)}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-ink">
                    {L.line[l.k]}
                    {ref ? <span className="text-sub">{`, ${ref}`}</span> : null}
                  </span>
                  <span className={cx("shrink-0 tabular-nums", l.v < 0 ? "text-bad" : "text-good")}>{formatMoneyDelta(l.v)}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-2 text-[15px] text-sub">{L.noLedger}</p>
        )}
        {lines.length > 14 && !all ? (
          <Button size="sm" variant="ghost" className="mt-2" onClick={() => setAll(true)}>
            {C.UI.all}
          </Button>
        ) : null}
      </section>
    </div>
  );
}

export function LifeArea({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  // Nobody to pay before the first contract.
  const views = VIEWS.filter((v) => v !== "people" || s.path.ch >= 3);
  const v = viewOf(view, views);
  return (
    <div className="space-y-4">
      <Tabs label={C.NAV.life} items={views.map((x) => ({ value: x, label: C.LIFE.tabs[x] }))} value={v} onChange={(x) => go("life", x)} />
      {v === "room" ? <RoomView C={C} s={s} /> : v === "people" ? <People C={C} s={s} /> : <Money C={C} s={s} />}
    </div>
  );
}
