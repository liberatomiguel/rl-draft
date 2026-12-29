"use client";

/**
 * The players on the market: search and filters in one line, then the career's
 * player card for each, three in a row. It carries what decides a signing and opens the
 * player's sheet. The exceptions: how far he is above the weakest starter, a
 * price over the board's budget, and why he cannot be signed. Whatever the
 * order, the players the club can sign today come first, then the ones it
 * cannot pay for, then the ones out of its reach, each under its own head.
 */

import { Fragment, useMemo, useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, FeeOffer } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { formatMoney } from "@/lib/format";
import { useUrlState } from "@/lib/urlState";
import { cx } from "@/lib/util";
import { feeOffersOf, nameOfRef } from "@/store/careerFlow";
import { REGION_BADGE } from "@/components/regionStyle";
import { phaseLabelOf, phaseOfView, wageLabel, weeklyWage } from "@/components/career/careerUi";
import { FeeOfferTag } from "@/components/career/market/FeeOfferPanel";
import { beyondMeans, boardRoomOf, gainOver, lockTextOf, weakestStarterOf, type MarketRow } from "@/components/career/market/marketRow";
import { PlayerCardTile } from "@/components/career/PlayerCardTile";
import { Button } from "@/components/ui/Button";
import { ChevronRightIcon, LockIcon } from "@/components/ui/icons";

/** Six rows of cards on a desktop. */
const PAGE = 18;
/** A phone shows fewer at a time: the best ones come first, and the filters find the rest. */
const PHONE_PAGE = 8;
const pageSize = () => (typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches ? PHONE_PAGE : PAGE);
const REGIONS = Object.keys(REGION_BADGE) as Region[];
const REGION_VALUES = ["all", ...REGIONS] as const;
const SORTS = ["ovr", "pot", "young", "old", "cheap", "dear"] as const;
type SortKey = (typeof SORTS)[number];
/** Everyone, the ones the club can sign, the ones of them who beat a starter. */
const SHOW = ["0", "1", "2"] as const;

const ORDER: Record<SortKey, (a: MarketRow, b: MarketRow) => number> = {
  ovr: () => 0,
  pot: (a, b) => b.band.max - a.band.max,
  young: (a, b) => a.view.age - b.view.age,
  old: (a, b) => b.view.age - a.view.age,
  cheap: (a, b) => a.price - b.price,
  dear: (a, b) => b.price - a.price,
};

/** 0 he can be signed today, 1 he cannot be paid for, 2 he will not sign yet. */
const reachOf = (p: { lock: string | null; broke: boolean }) => (p.lock !== null ? 2 : p.broke ? 1 : 0);

const FIELD = "h-11 rounded-lg border border-line bg-surface text-sm font-semibold text-ink";

function FilterSelect<T extends string>({ label, value, onChange, options, className }: { label: string; value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; className?: string }) {
  return (
    <span className={cx("relative block min-w-0", className)}>
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value as T)} className={cx(FIELD, "w-full cursor-pointer appearance-none truncate pl-3 pr-9 hover:bg-surface-strong [&>option]:bg-surface-strong")}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronRightIcon className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 rotate-90 text-sub" />
    </span>
  );
}

export function PlayerGrid({ save, C, rows, onOpen }: { save: CareerSave; C: CareerCopy; rows: MarketRow[]; onOpen: (r: MarketRow) => void }) {
  const M = C.market;
  const [search, setSearch] = useState("");
  const [region, setRegion] = useUrlState("region", REGION_VALUES, "all");
  const [sort, setSort] = useUrlState("sort", SORTS, "ovr");
  const [show, setShow] = useUrlState("available", SHOW, "0");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [shown, setShown] = useState(pageSize);
  // Render-phase reset, so a new filter never carries a stale page.
  const sig = `${search}|${region}|${sort}|${show}`;
  const [prevSig, setPrevSig] = useState(sig);
  if (sig !== prevSig) {
    setPrevSig(sig);
    setShown(pageSize());
  }
  const players = useMemo(() => {
    const starter = weakestStarterOf(save);
    const offers = feeOffersOf(save);
    const room = boardRoomOf(save);
    return rows.map((r) => {
      const offer = offers.find((o) => o.playerId === r.view.id) ?? null;
      const lock = lockTextOf(save, C, r, true);
      return {
        r,
        offer,
        lock,
        broke: lock === null && beyondMeans(save, r, offer),
        feeOver: room.spend !== null && r.orgRef !== null && (offer?.fee ?? r.fee) + r.bonus > room.spend,
        wageOver: room.wages !== null && weeklyWage(r.salary) > room.wages,
        gain: lock === null ? gainOver(starter, r) : 0,
      };
    });
  }, [rows, save, C]);
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return players
      .filter((p) => (!q || p.r.view.name.toLowerCase().includes(q)) && (region === "all" || p.r.view.region === region) && (show === "0" || (p.lock === null && (show === "1" || p.gain > 0))))
      .sort((a, b) => reachOf(a) - reachOf(b) || ORDER[sort](a.r, b.r) || b.r.view.overall - a.r.view.overall);
  }, [players, search, region, sort, show]);
  const filtered = Boolean(search) || region !== "all" || show !== "0";

  return (
    <div>
      <div data-tour="market-search" className="mb-3 flex sm:mb-4 flex-wrap gap-2 sm:flex-nowrap">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={M.searchPlaceholder}
          aria-label={M.searchPlaceholder}
          className={cx(FIELD, "min-w-0 flex-1 px-3 font-normal placeholder:text-sub")}
        />
        <button type="button" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((v) => !v)} className={cx(FIELD, "flex shrink-0 items-center gap-2 px-4 sm:hidden", filtersOpen && "bg-picked")}>
          {M.filters}
          {region !== "all" || show !== "0" || sort !== "ovr" ? <span aria-hidden className="size-2 rounded-full bg-orange" /> : null}
        </button>
        <div className={cx("grid w-full grid-cols-2 gap-2 max-[359px]:grid-cols-1 sm:flex sm:w-auto", !filtersOpen && "max-sm:hidden")}>
          <FilterSelect label={M.filterShow} value={show} onChange={setShow} options={SHOW.map((v) => ({ value: v, label: M.showOptions[v] }))} className="max-sm:col-span-full sm:w-64" />
          <FilterSelect label={M.filterRegion} value={region} onChange={setRegion} options={REGION_VALUES.map((v) => ({ value: v, label: v === "all" ? M.allRegions : v }))} className="sm:w-44" />
          <FilterSelect label={M.sortBy} value={sort} onChange={setSort} options={SORTS.map((v) => ({ value: v, label: M.sortOptions[v] }))} className="sm:w-44" />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="panel px-4 py-12 text-center">
          <p className="text-[15px] text-ink">{M.noResults}</p>
          {filtered ? (
            <Button
              className="mt-4 min-h-11"
              onClick={() => {
                setSearch("");
                setRegion("all");
                setShow("0");
              }}
            >
              {M.clearFilters}
            </Button>
          ) : null}
        </div>
      ) : (
        <>
          <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-3">
            {visible.slice(0, shown).map((p, i, list) => {
              const reach = reachOf(p);
              return (
                <Fragment key={p.r.view.id}>
                  {reach > 0 && (i === 0 || reachOf(list[i - 1]) !== reach) ? (
                    <li className={cx("col-span-full flex items-center gap-4 text-[15px] font-semibold text-sub after:h-px after:flex-1 after:bg-line", i > 0 && "mt-3")}>
                      {reach === 1 ? M.cannotAfford : M.cannotSign}
                    </li>
                  ) : null}
                  <li className="min-w-0">
                    <PlayerCard save={save} C={C} {...p} onOpen={() => onOpen(p.r)} />
                  </li>
                </Fragment>
              );
            })}
          </ul>
          {visible.length > shown ? (
            <div className="mt-4 flex justify-center">
              <Button className="min-h-11 max-sm:w-full" onClick={() => setShown((n) => n + pageSize())}>
                {C.common.showMore}
              </Button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

interface ItemProps {
  save: CareerSave;
  C: CareerCopy;
  r: MarketRow;
  offer: FeeOffer | null;
  /** Why he cannot be signed. */
  lock: string | null;
  /** What he asks is more than the club can pay. */
  broke: boolean;
  /** Over what the board leaves to spend, and to add to the wages. */
  feeOver: boolean;
  wageOver: boolean;
  /** Points of overall above the weakest starter. */
  gain: number;
  onOpen: () => void;
}

/** A price: red when it cannot be paid, amber when it breaks the board's budget. */
function Price({ C, broke, over, className, children }: { C: CareerCopy; broke?: boolean; over: boolean; className?: string; children: string }) {
  return (
    <span title={over && !broke ? C.market.overBudget : undefined} className={cx("whitespace-nowrap tabular-nums", broke ? "!text-bad" : over && "!text-orange-bright", className)}>
      {children}
      {over && !broke ? <span className="sr-only"> ({C.market.overBudget})</span> : null}
    </span>
  );
}

function PlayerCard({ save, C, r, offer, lock, broke, feeOver, wageOver, gain, onOpen }: ItemProps) {
  const starter = gain > 0 ? weakestStarterOf(save) : null;
  return (
    <PlayerCardTile
      row
      name={r.view.name}
      overall={r.view.overall}
      age={r.view.age}
      band={r.band}
      phase={phaseLabelOf(phaseOfView(save, r.view))}
      archetype={r.view.archetype}
      country={r.view.country}
      region={r.view.region}
      dim={lock !== null}
      onClick={onOpen}
      club={r.orgRef ? { save, orgRef: r.orgRef } : null}
      aside={
        starter ? (
          <span title={C.market.comparedWith(starter.name)} className="text-[15px] font-semibold leading-none tabular-nums text-good">
            +{gain}
          </span>
        ) : null
      }
      side={
        lock ? (
          <>
            <LockIcon className="size-3.5" />
            <span className="max-w-24 truncate" title={lock}>{lock}</span>
          </>
        ) : (
          <>
            {offer ? <FeeOfferTag C={C} offer={offer} /> : null}
            {r.orgRef ? (
              <Price C={C} broke={broke} over={feeOver} className="text-[15px] font-semibold leading-tight text-ink">
                {formatMoney(offer?.fee ?? r.fee, { compact: true })}
              </Price>
            ) : null}
            <Price C={C} broke={broke && !r.orgRef} over={wageOver} className={r.orgRef ? undefined : "text-sm font-semibold text-ink"}>
              {wageLabel(C, r.salary)}
            </Price>
          </>
        )
      }
      foot={
        <>
          {lock ? (
            <span className="flex min-w-0 items-center gap-1.5 max-sm:flex-1">
              <LockIcon className="size-3.5 shrink-0" />
              <span className="min-w-0 truncate" title={lock}>
                {lock}
              </span>
            </span>
          ) : r.orgRef ? (
            <span className="flex items-baseline justify-between gap-2 max-sm:shrink-0">
              <span className="flex items-baseline gap-1.5">
                {C.rc4Offers.card.fee}
                <Price C={C} broke={broke} over={feeOver} className="text-sm font-semibold text-ink">
                  {formatMoney(offer?.fee ?? r.fee, { compact: true })}
                </Price>
              </span>
              <Price C={C} over={wageOver}>
                {wageLabel(C, r.salary)}
              </Price>
            </span>
          ) : (
            <Price C={C} broke={broke} over={wageOver} className="text-sm font-semibold text-ink">
              {wageLabel(C, r.salary)}
            </Price>
          )}
          <span className={cx("mt-1 flex min-h-5 min-w-0 items-center gap-1.5 max-sm:mt-0", lock && "opacity-45")}>
            <span className="min-w-0 flex-1 truncate max-sm:text-right">{r.orgRef ? nameOfRef(save, r.orgRef) : C.market.freeAgentTag}</span>
            {offer ? <FeeOfferTag C={C} offer={offer} /> : null}
          </span>
        </>
      }
    />
  );
}
