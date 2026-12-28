"use client";

/**
 * The garage's parts, for the player career's (`GarageScreen`) and the account's
 * (`OnlineGarage`): the turntable, an item's tile with its rarity, the colours and the shelves.
 */

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import type { PlayerCopy } from "@/content/playerCopy";
import { orgById } from "@/data";
import {
  CLUB_DECAL_IDS, ORG_DECALS_NOW, ORG_DECALS_PAST, PAINTS,
  type CarLook, type DecalId, type GarageHandle, type Thumb, type ViewId,
} from "@/lib/garage/config";
import { drawsNow, drawThumb, enterStage, garageOptions, garageSupported, loadGarage, watchGarage } from "@/lib/garage/engine";
import { rarityOf, type Rarity } from "@/lib/garage/rarity";
import { cx } from "@/lib/util";
import { CheckIcon, LockIcon } from "@/components/ui/icons";
import { NewDot } from "@/components/ui/NewDot";
import { Tabs } from "@/components/ui/Tabs";
import { LookStill } from "./Car";

export type GarageCopy = PlayerCopy["GARAGE"];

export const TABS = ["car", "paint", "decal", "team", "wheels", "boost", "goal"] as const;
export type Tab = (typeof TABS)[number];
export type Slot = "car" | "finish" | "decal" | "wheels" | "boost" | "goal";
export type ColorSlot = "primary" | "secondary" | "wheelColor" | "boostColor" | "goalColor";
export const SLOT: Record<Tab, Slot> = { car: "car", paint: "finish", decal: "decal", team: "decal", wheels: "wheels", boost: "boost", goal: "goal" };
/** The body and its paint are seen on the turntable. */
export const VIEW: Record<Tab, ViewId> = { car: "hero", paint: "hero", decal: "decal", team: "decal", wheels: "wheels", boost: "boost", goal: "goal" };
/** The teams' decals stand apart from the general ones: his own team's (a player career), who plays RLCS 2027, the past. */
export const KINDS = ["club", "now", "past"] as const;
export type Kind = (typeof KINDS)[number];
export const TEAM_DECALS: Record<Kind, readonly DecalId[]> = { club: CLUB_DECAL_IDS, now: ORG_DECALS_NOW, past: ORG_DECALS_PAST };
/** The parts of a tab: the paints of the body, or an item and its colour. */
export const PARTS = ["main", "second", "finish", "model", "color"] as const;
export type Part = (typeof PARTS)[number];
export const partsOf = (tab: Tab): readonly Part[] => (tab === "paint" ? ["main", "second", "finish"] : tab === "wheels" || tab === "boost" || tab === "goal" ? ["model", "color"] : []);
export const COLOR_OF: Partial<Record<Tab, "wheelColor" | "boostColor" | "goalColor">> = { wheels: "wheelColor", boost: "boostColor", goal: "goalColor" };

export function nameOf(G: GarageCopy, slot: Slot, id: string): string {
  if (id.startsWith("org:")) return orgById.get(id.slice(4))?.name ?? id.slice(4);
  const names: Record<Slot, Record<string, string>> = { car: G.cars, finish: G.finishes, decal: G.decals, wheels: G.wheels, boost: G.boosts, goal: G.goals };
  return names[slot][id];
}

// ---- the stage ------------------------------------------------------------------

export function Turntable({ G, look, view, onHandle, className }: { G: GarageCopy; look: CarLook; view: ViewId; onHandle: (h: GarageHandle | null) => void; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const reduced = useMatchReducedMotion();
  const [handle, setHandle] = useState<GarageHandle | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [id] = useState(() => Symbol("garage"));
  const draws = useSyncExternalStore(watchGarage, () => drawsNow(id), () => false);
  useEffect(() => enterStage(id), [id]);
  const latest = useRef({ look, view, reduced });

  useEffect(() => {
    latest.current = { look, view, reduced };
    handle?.setReducedMotion(reduced);
    handle?.setLook(look);
    handle?.setView(view);
  }, [handle, look, view, reduced]);

  useEffect(() => {
    const el = host.current;
    if (!draws || !el) return;
    let gone = false;
    let h: GarageHandle | null = null;
    const fail = () => {
      if (!gone) setState("failed");
    };
    (garageSupported() ? loadGarage() : Promise.reject(new Error("no WebGL")))
      .then((create) => {
        if (gone) return;
        h = create(el, {
          ...garageOptions(),
          look: latest.current.look,
          spin: "turn",
          wheelZoom: false,
          thumbBackground: null,
          reducedMotion: latest.current.reduced,
          onReady: () => {
            if (!gone) setState("ready");
          },
          onError: fail,
        });
        setHandle(h);
        onHandle(h);
      })
      .catch(fail);
    return () => {
      gone = true;
      h?.dispose();
      setHandle(null);
      onHandle(null);
      setState("loading");
    };
  }, [draws, onHandle]);

  return (
    <div role="img" aria-label={G.stage} className={cx("relative overflow-hidden bg-[#0d1322]", className)}>
      <div className="absolute inset-0 grid place-items-center p-6">
        <LookStill look={look} className="w-full max-w-xl" />
        {state === "ready" ? null : <p className="absolute inset-x-4 bottom-3 text-center text-[13px] text-sub">{state === "failed" ? G.failed : G.loading}</p>}
      </div>
      <div ref={host} className={cx("absolute inset-0 transition-opacity duration-300 [&_canvas]:!touch-pan-y", state === "ready" ? "opacity-100" : "opacity-0")} />
    </div>
  );
}

// ---- the shop --------------------------------------------------------------------

/** An item's render, drawn when it comes near the screen. */
export function Render({ handle, look, thumb, square }: { handle: GarageHandle | null; look: CarLook; thumb: Thumb; square: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "160px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  const { kind, id } = thumb;
  useEffect(() => {
    if (near && handle && ref.current) drawThumb(handle, look, { kind, id } as Thumb, ref.current);
  }, [near, handle, look, kind, id]);
  return <canvas ref={ref} aria-hidden width={square ? 240 : 368} height={square ? 240 : 207} className={cx("pointer-events-none w-full", square ? "aspect-square" : "aspect-video")} />;
}

const RARITY: Record<Rarity, { text: string; line: string }> = {
  common: { text: "text-sub", line: "bg-white/25" },
  uncommon: { text: "text-[#5fd693]", line: "bg-[#35b871]" },
  rare: { text: "text-[#7db4ff]", line: "bg-[#3f86f5]" },
  epic: { text: "text-[#c39bff]", line: "bg-[#9a5cf2]" },
  legendary: { text: "text-[#f2c14e]", line: "bg-[#e3a92c]" },
};

/** The word of an item's rarity, in its colour. */
export function RarityWord({ G, id }: { G: GarageCopy; id: string }) {
  const rarity = rarityOf(id);
  return <span className={cx("shrink-0 text-[13px] font-medium", RARITY[rarity].text)}>{G.rarities[rarity]}</span>;
}

/** An item: its render over a line in the colour of its rarity, and its name. What it takes to have it is said beside the stage once it is on the car. */
export function Tile({ G, slot, id, on, his, fresh, price, handle, look, onPick }: { G: GarageCopy; slot: Slot; id: string; on: boolean; his: boolean; fresh?: boolean; /** For sale. */ price?: { text: string; can: boolean }; handle: GarageHandle | null; look: CarLook; onPick: () => void }) {
  const rarity = rarityOf(`${slot}:${id}`);
  const mark = "absolute right-1 top-1 grid size-5 place-items-center rounded-full";
  return (
    <li className="min-w-0">
      <button type="button" aria-pressed={on} onClick={onPick} className={cx("relative flex h-full w-full flex-col overflow-hidden rounded-lg text-left transition-colors", on ? "picked" : his ? "bg-white/[0.07] hover:bg-white/[0.11]" : "bg-white/[0.025] hover:bg-white/[0.06]")}>
        <span className={cx("block w-full", !his && !on && "opacity-55")}>
          <Render handle={handle} look={look} thumb={{ kind: slot, id } as Thumb} square={slot === "wheels"} />
        </span>
        <span aria-hidden className={cx("h-0.5 w-full shrink-0", RARITY[rarity].line)} />
        <span className="block w-full px-1.5 pb-1.5 pt-1">
          <span className="block truncate text-[13px] font-semibold leading-snug text-ink">{nameOf(G, slot, id)}</span>
          {price ? <span className={cx("block text-[13px] tabular-nums leading-snug", price.can ? "text-ink" : "text-sub")}>{price.text}</span> : null}
        </span>
        <span className="sr-only">{G.rarities[rarity]}</span>
        {fresh ? <NewDot label={G.fresh} className="absolute right-1.5 top-1.5" /> : his ? on ? <span className={cx(mark, "bg-ink text-[#0d1322]")}><CheckIcon className="size-3.5" /></span> : null : price ? null : <span className={cx(mark, "bg-black/45 text-sub")}><LockIcon className="size-3" /></span>}
      </button>
    </li>
  );
}

/** The items, close together: three or four a row. */
export function Items({ square, children }: { square: boolean; children: ReactNode }) {
  return <ul className={cx("grid gap-1.5", square ? "grid-cols-4" : "grid-cols-3")}>{children}</ul>;
}

/**
 * The garage's one screen (DESIGN-DECISIONS #439): the car with what is said about the item on it, and beside it the
 * tabs over a list that scrolls by itself, so the page stands still. A phone keeps the car and the tabs on top and the
 * list runs under them; `inside` (a dialog) keeps the list in its own box there too.
 */
export function GarageFrame({ G, tab, onTab, stage, info, sub, inside, children }: { G: GarageCopy; tab: Tab; onTab: (t: Tab) => void; stage: ReactNode; /** On the bar under the car. */ info: ReactNode; /** The parts of the tab. */ sub?: ReactNode; inside?: boolean; children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  return (
    <div className={cx("lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-x-5", inside ? "flex h-[min(78svh,44rem)] flex-col lg:h-[min(74svh,40rem)]" : "lg:h-[calc(100svh-11.5rem)] lg:min-h-[30rem]")}>
      <div className={cx("z-10 lg:contents", inside ? "shrink-0" : "sticky top-14 -mx-3 bg-[var(--bg)] px-3 pb-2 sm:-mx-4 sm:px-4")}>
        <section className="panel flex flex-col overflow-hidden lg:row-span-2 lg:min-h-0">
          {stage}
          <div aria-live="polite" className="flex min-h-16 shrink-0 items-center gap-3 border-t border-line px-3 py-2 sm:px-4">
            {info}
          </div>
        </section>
        <div className="mt-2 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:pb-2.5">
          <Tabs
            size="sm"
            label={G.title}
            items={TABS.map((x) => ({ value: x, label: G.tabs[x] }))}
            value={tab}
            onChange={(x) => {
              onTab(x);
              if (list.current) list.current.scrollTop = 0;
            }}
            className="lg:-mx-1 lg:justify-between lg:[&>button]:px-2.5"
          />
          {sub ? <div className="mt-1.5">{sub}</div> : null}
        </div>
      </div>
      <div ref={list} className={cx("min-h-0 min-w-0 lg:col-start-2 lg:row-start-2 lg:overflow-y-auto lg:overscroll-contain lg:pr-1.5 lg:[scrollbar-width:thin]", inside && "mt-2 flex-1 overflow-y-auto overscroll-contain lg:mt-0")}>{children}</div>
    </div>
  );
}

/** The height of the car on the page, and in a dialog. */
export const stageClass = (inside?: boolean) => cx("min-h-40 lg:h-auto lg:min-h-0 lg:flex-1", inside ? "h-[24svh]" : "h-[27svh] sm:h-[38svh]");

/** The colours: a hue a column, light to dark. A side's own are six wide; all of them, eleven, and a phone turns those on their side. `sold`: they are bought one by one, and a dot marks the ones he has. */
export function Colors({ G, label, of = PAINTS, value, original, sold, onPick }: { G: GarageCopy; label: string; of?: readonly string[]; value: string | null; original?: boolean; sold?: { price: string; has: (c: string) => boolean }; onPick: (v: string | null) => void }) {
  return (
    <div>
      <div className={cx("mb-1.5 flex min-h-9 items-center gap-3", !sold && !original && "hidden")}>
        {sold ? <span className="text-[13px] tabular-nums text-sub">{G.each(sold.price)}</span> : null}
        {original ? (
          <button type="button" aria-pressed={value === null} onClick={() => onPick(null)} className={cx("ml-auto min-h-11 rounded-lg px-3 text-[13px] font-semibold sm:min-h-9", value === null ? "picked text-ink" : "bg-white/[0.04] text-sub hover:text-ink")}>
            {G.original}
          </button>
        ) : null}
      </div>
      <div role="radiogroup" aria-label={label} className={cx("grid gap-1.5", of === PAINTS ? "max-sm:grid-flow-col max-sm:grid-cols-6 max-sm:grid-rows-11 sm:grid-cols-11" : "grid-cols-6")}>
        {of.map((c) => {
          const has = sold?.has(c);
          return (
            <button key={c} type="button" role="radio" aria-checked={value === c} aria-label={has ? `${G.color(c)}, ${G.has}` : G.color(c)} onClick={() => onPick(c)} className={cx("relative h-11 min-w-0 rounded-lg border border-white/10 sm:h-8", value === c && "outline outline-2 outline-offset-2 outline-ink")} style={{ background: c }}>
              {has ? <span aria-hidden className="absolute right-1 top-1 size-2 rounded-full border border-black/50 bg-white" /> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
