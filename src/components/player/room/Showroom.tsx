"use client";

/** The hero of Setup and Home: his home live, what he has in the bank on it, and the thing he is looking at beside it. */

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { CheckIcon, ChevronRightIcon, LockIcon } from "@/components/ui/icons";
import type { PlayerCopy } from "@/content/playerCopy";
import { setupTier, weekMoney } from "@/engine/player/life";
import type { PlayerSave } from "@/engine/player/types";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { ItemArt } from "./ItemArt";
import { RoomStage } from "./RoomStage";
import type { RoomThing } from "./roomApi";

export const weekNet = (s: PlayerSave): number => {
  const w = weekMoney(s);
  return w.wage + w.sponsors - w.staff;
};
export const price = (v: number): string => formatMoney(v, { compact: v >= 10_000 });

/** What he has, and what a week does to it. */
export function Purse({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const net = weekNet(s);
  return (
    <div className={cx("flex flex-wrap items-baseline gap-x-3 gap-y-1.5", className)}>
      <span className="display text-3xl font-bold tabular-nums leading-none text-ink">{formatMoney(s.me.money, { compact: s.me.money >= 10_000_000 })}</span>
      <span className={cx("text-[15px] tabular-nums", net < 0 ? "text-bad" : "text-good")}>{C.ROOM.weekly(formatMoneyDelta(net))}</span>
    </div>
  );
}

export interface Effect {
  label: string;
  from?: string;
  to: string;
}
export interface Step {
  name: string;
  state: "had" | "now" | "next" | "later";
  note?: string;
}
export interface Pick {
  id: string;
  level?: number;
  /** Several levels of it, from the first to the last. */
  steps?: Step[];
  title: string;
  effects: Effect[];
  note?: string;
  /** Absent when there is nothing left to buy. */
  price?: number;
  lock?: string;
  done?: string;
  buy?: () => void;
}

/** The lock of a thing that is not on sale yet. */
export function Lock({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 text-[13px] text-sub max-sm:gap-1", className)}>
      <LockIcon className="size-4 shrink-0 text-faint" />
      {children}
    </span>
  );
}

function Panel({ C, s, pick }: { C: PlayerCopy; s: PlayerSave; pick: Pick }) {
  const wide = pick.id === "home";
  const poor = pick.price !== undefined && s.me.money < pick.price;
  return (
    <div className="flex min-w-0 flex-col p-4 max-sm:py-3 sm:p-5">
      <div className={cx("flex items-center gap-4 lg:block", !pick.steps && "lg:flex lg:flex-1 lg:flex-col lg:items-start lg:justify-between")}>
        <ItemArt key={`${pick.id}${pick.level}`} id={pick.id} level={pick.level} className={cx("rise-in shrink-0 lg:mx-auto", wide ? "h-14 w-20 lg:my-auto lg:h-56 lg:w-full" : pick.steps ? "size-14 lg:size-40" : "size-14 lg:my-auto lg:size-60")} />
        <h2 className="card-title min-w-0 lg:mt-3">{pick.title}</h2>
      </div>
      {pick.steps ? (
        <ol className="mt-3 hidden lg:block">
          {pick.steps.map((x) => (
            <li key={x.name} className={cx("-mx-2 flex min-h-7 items-center justify-between gap-3 rounded-md px-2 text-[15px]", x.state === "next" && "bg-picked", x.state === "had" || x.state === "later" ? "text-sub" : "font-semibold text-ink")}>
              <span className="truncate">{x.name}</span>
              {x.state === "had" || x.state === "now" ? <CheckIcon className="size-4 shrink-0 text-good" /> : x.note ? <span className="shrink-0 text-[13px] font-normal text-sub">{x.note}</span> : null}
            </li>
          ))}
        </ol>
      ) : null}
      <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-[15px] max-sm:mt-2 max-sm:pt-2">
        {pick.effects.map((e) => (
          <div key={e.label} className="flex items-baseline justify-between gap-4">
            <dt className="min-w-0 text-sub">{e.label}</dt>
            <dd className="flex shrink-0 items-baseline gap-2 tabular-nums">
              {e.from ? (
                <span className="flex items-center gap-1 text-sub">
                  {e.from}
                  <ChevronRightIcon className="size-3.5 text-faint" />
                </span>
              ) : null}
              <span className="font-semibold text-good">{e.to}</span>
            </dd>
          </div>
        ))}
      </dl>
      {pick.note ? <p className="mt-2 text-[13px] leading-snug text-sub">{pick.note}</p> : null}
      <div className={cx("pt-4 max-sm:pt-2.5", pick.steps && "mt-auto")}>
        {pick.done ? (
          <p className="flex min-h-11 items-center gap-2 text-[15px] text-good">
            <CheckIcon className="size-5" />
            {pick.done}
          </p>
        ) : pick.lock ? (
          <p className="flex min-h-11 items-center">
            <Lock className="!text-[15px]">{pick.lock}</Lock>
          </p>
        ) : (
          <Button
            variant="primary"
            full
            disabled={poor}
            onClick={() => {
              sfx.unlock();
              pick.buy?.();
            }}
          >
            {poor ? C.ROOM.short(price(pick.price! - s.me.money)) : C.LIFE.buy(price(pick.price!))}
          </Button>
        )}
      </div>
    </div>
  );
}

export function Showroom({ C, s, focus, onPick, pick, id }: { C: PlayerCopy; s: PlayerSave; focus: RoomThing | null; onPick: (x: RoomThing) => void; pick: Pick; id: string }) {
  return (
    <section id={id} className="panel grid scroll-mt-16 grid-cols-[minmax(0,1fr)] overflow-hidden lg:grid-cols-[minmax(0,1fr)_19.5rem]">
      <RoomStage s={s} focus={focus} onPick={onPick} label={C.ROOM.stage(C.GEAR.home.steps[s.gear.home], C.SETUP_TIER[setupTier(s)])} className="h-36 sm:h-[26rem] lg:h-full lg:min-h-[31rem]" />
      <div className="grid border-t border-line lg:border-l lg:border-t-0">
        <Panel C={C} s={s} pick={pick} />
      </div>
    </section>
  );
}

/** Brings the room back on screen when a card further down is picked. */
export function showRoom(id: string): void {
  const el = document.getElementById(id);
  if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

/** A thing on the shelf: its render, its name, and what it takes to have it. */
export function Tile({ art, level, title, sub, right, on, dim, onClick, className }: { art: string; level?: number; title: ReactNode; sub?: ReactNode; right: ReactNode; on: boolean; dim?: boolean; onClick: () => void; className?: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={cx("group panel flex min-w-0 flex-col p-3 max-sm:p-2 text-left transition-colors", on ? "!bg-picked" : "hover:bg-surface-strong", className)}>
      <ItemArt id={art} level={level} className={cx("mx-auto h-11 w-full transition-transform duration-200 group-hover:scale-[1.04] motion-reduce:transform-none sm:h-28", dim && "opacity-60")} />
      <span className="mt-2 block truncate text-[15px] font-semibold text-ink max-sm:mt-1 max-sm:text-[13px]">{title}</span>
      {sub ? <span className="mt-0.5 block truncate text-[13px] text-sub max-sm:text-xs">{sub}</span> : null}
      <span className="mt-2 flex min-h-5 items-center justify-between gap-2 text-[13px] tabular-nums max-sm:mt-1 max-sm:flex-wrap max-sm:gap-x-1 max-sm:gap-y-0.5 max-sm:text-xs">{right}</span>
    </button>
  );
}
