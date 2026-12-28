"use client";

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useState } from "react";
import { BIZ, BIZ_IDS, BRANDS, PC_DEALS, type BizId, type BrandId, type GearId, type TripId } from "@/config/playerCareer";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { bizOpen, bizPrice, bizRange, bizWorth, dealSlots, patrimony } from "@/engine/player/life";
import type { MoneyLine, PlayerSave } from "@/engine/player/types";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Pips } from "../programLock";
import { LiveDeals } from "../Deals";
import { Fig } from "../shared";
import { flowOf, weeksOf, type Flow } from "./flow";
import { ItemArt } from "./ItemArt";
import { Lock, Purse, price } from "./Showroom";

function Bars({ C, title, rows, top, tone }: { C: PlayerCopy; title: string; rows: Flow["in"]; top: number; tone: string }) {
  return (
    <div className="min-w-0">
      <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
      <dl className="mt-2 space-y-2">
        {rows.map((x) => (
          <div key={x.k} className="grid grid-cols-[7rem_minmax(0,1fr)_4rem] items-center gap-2 text-[13px]">
            <dt className="truncate text-sub">{x.k === "other" ? C.ROOM.other : C.LIFE.line[x.k]}</dt>
            <dd className="contents">
              <span aria-hidden className="h-3">
                <span className={cx("block h-full min-w-0.5 rounded-r", tone)} style={{ width: `${(x.v / top) * 100}%` }} />
              </span>
              <span className="text-right tabular-nums text-ink">{formatMoney(x.v, { compact: true })}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Balance({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const f = flowOf(s.ledger);
  const worth = patrimony(s);
  return (
    <section className="panel grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)]">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 p-4 sm:p-5 xl:flex-col xl:items-start">
        <Purse C={C} s={s} />
        {worth > s.me.money ? <Fig label={C.LIFE.worth} value={formatMoney(worth, { compact: true })} /> : null}
      </div>
      <div className="border-t border-line p-4 sm:p-5 xl:border-l xl:border-t-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="card-title">{C.ROOM.flow}</h2>
          {f.since ? <span className="text-[13px] text-sub">{C.ROOM.flowSince(seasonLabel(f.since.s), C.UI.weekShort(f.since.w))}</span> : null}
        </div>
        {f.since ? (
          <div className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-2">
            <Bars C={C} title={C.ROOM.in} rows={f.in} top={f.top} tone="bg-blue" />
            <Bars C={C} title={C.ROOM.out} rows={f.out} top={f.top} tone="bg-white/35" />
          </div>
        ) : (
          <p className="mt-3 text-[15px] text-sub">{C.LIFE.noLedger}</p>
        )}
      </div>
    </section>
  );
}

function Business({ C, s, id }: { C: PlayerCopy; s: PlayerSave; id: BizId }) {
  const lv = s.biz[id] ?? 0;
  const cost = bizPrice(s, id);
  const open = bizOpen(s, id);
  const range = (worth: number) => bizRange(worth, id).map((v) => formatMoney(v, { compact: true })) as [string, string];
  const [lo, hi] = range(lv ? bizWorth(s, id) : BIZ[id].price[0]);
  return (
    <li className="flex min-w-0 gap-4 py-4 sm:items-center">
      <ItemArt id={id} className={cx("size-24 shrink-0 sm:size-28", !open && !lv && "opacity-60")} />
      <div className="min-w-0 flex-1 gap-6 sm:flex sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[17px] font-semibold leading-snug text-ink">
            {C.BIZ[id].n}
            <Pips v={lv} of={BIZ[id].price.length} />
          </h3>
          <p className="mt-0.5 text-[15px] leading-snug text-sub">{C.BIZ[id].d}</p>
          {open || lv ? (
            <p className="mt-1 text-[15px] tabular-nums text-sub">
              {lv ? C.ROOM.paysNow : C.ROOM.wouldPay} <span className={cx("font-semibold", lv ? "text-good" : "text-ink")}>{C.LIFE.bizPays(lo, hi)}</span>
            </p>
          ) : null}
        </div>
        <div className="mt-2 shrink-0 sm:mt-0">
          {cost === null ? (
            <span className="text-[13px] text-sub">{C.UI.max}</span>
          ) : open ? (
            <Button size="sm" disabled={s.me.money < cost} onClick={() => (sfx.unlock(), playerActions.invest(id))}>
              {(lv ? C.LIFE.expand : C.LIFE.invest)(price(cost))}
            </Button>
          ) : (
            <Lock>{C.LIFE.bizLock(BIZ[id].rep)}</Lock>
          )}
        </div>
      </div>
    </li>
  );
}

/** The brands write from here on. */
const DEALS_FROM = Math.min(...Object.keys(PC_DEALS.slots).map(Number));

/** What a line of the statement was for. */
function refText(C: PlayerCopy, l: Pick<MoneyLine, "k" | "ref">): string {
  if (!l.ref) return "";
  if (l.k === "gear" || (l.k === "home" && l.ref === "home")) return C.GEAR[l.ref as GearId]?.n ?? "";
  if (l.k === "home") return C.LUX[l.ref as keyof PlayerCopy["LUX"]] ?? "";
  if (l.k === "staff") return C.STAFF[l.ref as keyof PlayerCopy["STAFF"]]?.n ?? "";
  if (l.k === "sponsor") return BRANDS[l.ref as BrandId]?.name ?? "";
  if (l.k === "biz") return C.BIZ[l.ref as BizId]?.n ?? "";
  if (l.k === "trip") return C.TRIP[l.ref as TripId]?.n ?? C.ACT.camp.n;
  if (l.k === "prize") return C.EVENT[l.ref as keyof PlayerCopy["EVENT"]] ?? "";
  return l.k === "wage" || l.k === "signing" ? l.ref : "";
}

function Statement({ C, s, show }: { C: PlayerCopy; s: PlayerSave; show: number }) {
  const [all, setAll] = useState(false);
  const weeks = weeksOf(s.ledger);
  if (!weeks.length) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.LIFE.ledger}</h2>
      {weeks.slice(0, all ? undefined : show).map((x) => (
        <div key={`${x.s}-${x.w}`} className="mt-3 border-t border-line pt-3">
          <h3 className="text-[13px] text-sub">
            {seasonLabel(x.s)}, {C.UI.weekShort(x.w)}
          </h3>
          <ul className="mt-1 space-y-1">
            {x.rows.map((l, i) => {
              const ref = refText(C, l);
              return (
                <li key={i} className="flex items-baseline justify-between gap-3 text-[15px]">
                  <span className="min-w-0 truncate text-ink">
                    {C.LIFE.line[l.k]}
                    {ref ? <span className="text-sub">{`, ${ref}`}</span> : null}
                  </span>
                  <span className={cx("shrink-0 tabular-nums", l.v < 0 ? "text-ink" : "text-good")}>{formatMoneyDelta(l.v)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {weeks.length > show && !all ? (
        <Button size="sm" variant="ghost" className="-ml-3.5 mt-2" onClick={() => setAll(true)}>
          {C.UI.all}
        </Button>
      ) : null}
    </section>
  );
}

export function BusinessView({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const L = C.LIFE;
  const slots = dealSlots(s);
  const biz = s.path.ch >= 6 || BIZ_IDS.some((id) => s.biz[id]);
  const phone = usePhoneView(["balance", "sponsors", "statement"] as const);
  return (
    <div className="space-y-4">
      <PhoneTabs label={C.NAV.page.money} value={phone.view} onChange={phone.setView} items={[{ value: "balance", label: C.PHONE.balance }, { value: "sponsors", label: C.PHONE.sponsors }, { value: "statement", label: C.PHONE.statement }]} />
      <div className={phone.only("balance")}><Balance C={C} s={s} /></div>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] gap-4", phone.only("sponsors", "statement"), biz ? "xl:grid-cols-[minmax(0,1fr)_21rem]" : "items-start lg:grid-cols-2")}>
        {biz ? (
          <section className={cx("panel self-start p-4 pb-1 sm:p-5 sm:pb-1", phone.only("sponsors"))}>
            <h2 className="card-title flex items-center gap-1.5">
              {L.biz}
              <Hint label={L.biz}>{L.bizNote}</Hint>
            </h2>
            <ul className="mt-1 divide-y divide-line">
              {BIZ_IDS.map((id) => (
                <Business key={id} C={C} s={s} id={id} />
              ))}
            </ul>
          </section>
        ) : null}
        <div className={cx("min-w-0", biz ? "space-y-4" : "contents")}>
          <section className={cx("panel p-4 sm:p-5", phone.only("sponsors"))}>
            <div className="card-head">
              <h2 className="card-title">{L.sponsors}</h2>
              {slots ? <span className="text-[13px] text-sub">{L.slots(s.deals.live.length, slots)}</span> : null}
            </div>
            {s.deals.live.length ? <LiveDeals C={C} s={s} /> : s.path.ch < DEALS_FROM ? <Lock>{L.chapter(DEALS_FROM)}</Lock> : <p className="text-[15px] leading-snug text-sub">{L.noSponsors}</p>}
            {biz ? null : (
              <p className="mt-4 border-t border-line pt-3">
                <Lock>{C.ROOM.bizSoon}</Lock>
              </p>
            )}
          </section>
          <div className={cx("min-w-0", phone.only("statement"))}><Statement C={C} s={s} show={biz ? 3 : 2} /></div>
        </div>
      </div>
    </div>
  );
}
