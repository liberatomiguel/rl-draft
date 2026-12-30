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
  CLUB_DECAL_IDS, DECAL_IDS, ORG_DECALS_NOW, ORG_DECALS_PAST, PAINTS,
  type CarLook, type DecalId, type GarageHandle, type Thumb, type ViewId,
} from "@/lib/garage/config";
import { drawsNow, drawThumb, dropEngine, enterStage, garageOptions, garageSupported, loadGarage, watchGarage } from "@/lib/garage/engine";
import { rarityOf, type Rarity } from "@/lib/garage/rarity";
import { cx } from "@/lib/util";
import { CheckIcon, LockIcon } from "@/components/ui/icons";
import { NewDot } from "@/components/ui/NewDot";
import { LookStill } from "./Car";

export type GarageCopy = PlayerCopy["GARAGE"];

export const TABS = ["car", "paint", "decal", "wheels", "boost", "goal"] as const;
export type Tab = (typeof TABS)[number];
export type Slot = "car" | "finish" | "decal" | "wheels" | "boost" | "goal";
export const SLOT: Record<Tab, Slot> = { car: "car", paint: "finish", decal: "decal", wheels: "wheels", boost: "boost", goal: "goal" };
/** The body and its paint are seen on the turntable. */
export const VIEW: Record<Tab, ViewId> = { car: "hero", paint: "hero", decal: "decal", wheels: "wheels", boost: "boost", goal: "goal" };
/** The shelves of the decals: the general ones, his own team's (a player career), who plays RLCS 2027, the past. */
export const KINDS = ["plain", "club", "now", "past"] as const;
export type Kind = (typeof KINDS)[number];
export const DECALS_OF: Record<Kind, readonly DecalId[]> = { plain: DECAL_IDS, club: CLUB_DECAL_IDS, now: ORG_DECALS_NOW, past: ORG_DECALS_PAST };
/** Everything on the car that takes a colour, on one tab (DESIGN-DECISIONS #446): the car's two, once more for the orange side in a player career, then the items'. */
export const COLOR_SLOTS = ["wheelColor", "boostColor", "goalColor"] as const;
export type Target = "primary" | "secondary" | "orange" | "orangeSecond" | (typeof COLOR_SLOTS)[number];
/** The item whose colour it is; the car's own have none. */
export const ITEM_OF = { wheelColor: "wheels", boostColor: "boost", goalColor: "goal" } as const;
export const viewOf = (tab: Tab, target: Target): ViewId => (tab === "paint" && target in ITEM_OF ? ITEM_OF[target as keyof typeof ITEM_OF] : VIEW[tab]);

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
        // The whole garage is an engine of its own: the parked one gives its memory.
        dropEngine();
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
export function Render({ handle, look, thumb, square, close, className }: { handle: GarageHandle | null; look: CarLook; thumb: Thumb; square: boolean; /** Nearer to the car: a decal is read on its side. */ close?: boolean; className?: string }) {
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
  return <canvas ref={ref} aria-hidden width={square ? 240 : 368} height={square ? 240 : 207} className={cx("pointer-events-none w-full", square ? "aspect-square" : "aspect-video", close && "scale-[1.12]", className)} />;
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

/** An item: its render over a line in the colour of its rarity, its name, and what it takes to have it: the price, or the feat. */
export function Tile({ G, slot, id, on, his, fresh, price, how, handle, look, onPick }: { G: GarageCopy; slot: Slot; id: string; on: boolean; his: boolean; fresh?: boolean; /** For sale. */ price?: { text: string; can: boolean }; /** What unlocks it. */ how?: string; handle: GarageHandle | null; look: CarLook; onPick: () => void }) {
  const rarity = rarityOf(`${slot}:${id}`);
  const mark = "absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full";
  return (
    <li className="min-w-0">
      <button type="button" aria-pressed={on} onClick={onPick} className={cx("relative flex h-full w-full flex-col overflow-hidden rounded-lg text-left transition-colors", on ? "picked" : "bg-white/[0.07] hover:bg-white/[0.12]")}>
        <span className="block w-full overflow-hidden">
          <Render handle={handle} look={look} thumb={{ kind: slot, id } as Thumb} square={slot === "wheels"} close={slot === "decal"} />
        </span>
        <span aria-hidden className={cx("h-0.5 w-full shrink-0", RARITY[rarity].line)} />
        <span className="block w-full px-2 pb-2 pt-1.5">
          <span className="block truncate text-[13px] font-semibold leading-snug text-ink">{nameOf(G, slot, id)}</span>
          {price ? <span className={cx("block text-[13px] tabular-nums leading-snug", price.can ? "text-ink" : "text-sub")}>{price.text}</span> : null}
          {!his && how ? <span className="line-clamp-4 text-[13px] leading-snug text-sub">{how}</span> : null}
        </span>
        <span className="sr-only">{G.rarities[rarity]}</span>
        {fresh ? <NewDot label={G.fresh} className="absolute right-1.5 top-1.5" /> : his ? on ? <span className={cx(mark, "bg-ink text-[#0d1322]")}><CheckIcon className="size-3.5" /></span> : null : price ? null : <span className={cx(mark, "bg-black/60 text-ink")}><LockIcon className="size-3" /></span>}
      </button>
    </li>
  );
}

/** Items under what they have in common: his, for sale, to be earned. A single group needs no title. */
export function Shelves({ four, groups }: { /** Four a row. */ four: boolean; groups: readonly { title: string; items: readonly ReactNode[] }[] }) {
  const full = groups.filter((g) => g.items.length);
  return (
    <div className="space-y-4">
      {full.map((g) => (
        <section key={g.title} aria-label={g.title}>
          {full.length > 1 ? <h3 className="mb-1.5 text-[15px] font-semibold text-ink">{g.title}</h3> : null}
          <ul className={cx("grid gap-1.5 sm:gap-2", four ? "grid-cols-4" : "grid-cols-3")}>{g.items}</ul>
        </section>
      ))}
    </div>
  );
}

/** What is on the car, as the way in to each kind of item: its picture over its name. */
function Loadout({ G, tab, onTab, look, handle }: { G: GarageCopy; tab: Tab; onTab: (t: Tab) => void; look: CarLook; handle: GarageHandle | null }) {
  return (
    <div role="group" aria-label={G.title} className="grid grid-cols-6 gap-1 sm:gap-1.5">
      {TABS.map((x) => (
        <button key={x} type="button" aria-pressed={x === tab} onClick={() => onTab(x)} className={cx("min-w-0 overflow-hidden rounded-lg px-0.5 pb-1.5 pt-1 text-center transition-colors", x === tab ? "picked" : "bg-white/[0.05] hover:bg-white/[0.1]")}>
          <span aria-hidden className="grid h-9 place-items-center overflow-hidden sm:h-11">
            {x === "paint" ? (
              <span className="flex h-6 w-10 overflow-hidden rounded-md border border-white/20 sm:h-7 sm:w-12">
                <span className="flex-1" style={{ background: look.primary }} />
                <span className="flex-1" style={{ background: look.secondary }} />
              </span>
            ) : (
              <Render handle={handle} look={look} thumb={{ kind: SLOT[x], id: look[SLOT[x]] } as Thumb} square={x === "wheels"} close={x !== "wheels"} className={x === "wheels" ? "!w-9 sm:!w-11" : undefined} />
            )}
          </span>
          <span className="mt-0.5 block truncate text-[13px] font-semibold leading-snug text-ink">{G.tabs[x]}</span>
        </button>
      ))}
    </div>
  );
}

/**
 * The garage's one screen (DESIGN-DECISIONS #439, #446): one board, the car with what is said about the item on it, and
 * beside it what is on the car as the way in to each list. The list scrolls by itself, so the page stands still. A phone
 * keeps the car and the way in on top and the list runs under them; `inside` (a dialog) keeps the list in its own box there too.
 */
export function GarageFrame({ G, tab, onTab, look, handle, stage, info, sub, inside, children }: { G: GarageCopy; tab: Tab; onTab: (t: Tab) => void; look: CarLook; handle: GarageHandle | null; stage: ReactNode; /** On the bar under the car. */ info: ReactNode; /** The shelves of the tab. */ sub?: ReactNode; inside?: boolean; children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  return (
    <div className={cx("lg:grid lg:rounded-xl lg:border lg:border-line lg:bg-[#0d1530] lg:grid-cols-[minmax(0,1fr)_29rem] lg:grid-rows-[auto_minmax(0,1fr)] lg:overflow-hidden", inside ? "flex h-[min(78svh,44rem)] flex-col lg:h-[min(74svh,40rem)] lg:grid-cols-[minmax(0,1fr)_26rem]" : "lg:h-[calc(100svh-11.5rem)] lg:min-h-[32rem]")}>
      <div className={cx("z-10 lg:contents", inside ? "shrink-0" : "sticky top-14 -mx-3 bg-[var(--bg)] px-3 pb-2 sm:-mx-4 sm:px-4")}>
        <section className="flex flex-col overflow-hidden bg-[#0d1530] max-lg:rounded-xl max-lg:border max-lg:border-line lg:row-span-2 lg:min-h-0 lg:border-r lg:border-line">
          {stage}
          <div aria-live="polite" className="flex min-h-16 shrink-0 items-center gap-3 border-t border-line px-3 py-2 sm:px-4">
            {info}
          </div>
        </section>
        <div className="mt-2 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:px-3 lg:pt-3">
          <Loadout
            G={G}
            tab={tab}
            onTab={(x) => {
              onTab(x);
              if (list.current) list.current.scrollTop = 0;
            }}
            look={look}
            handle={handle}
          />
          {sub ? <div className="mt-2">{sub}</div> : null}
        </div>
      </div>
      <div ref={list} className={cx("min-h-0 min-w-0 lg:col-start-2 lg:row-start-2 lg:mt-3 lg:overflow-y-auto lg:overscroll-contain lg:px-3 lg:pb-3 lg:[scrollbar-width:thin]", inside && "mt-2 flex-1 overflow-y-auto overscroll-contain")}>{children}</div>
    </div>
  );
}

/** The height of the car on the page, and in a dialog. */
export const stageClass = (inside?: boolean) => cx("min-h-36 lg:h-auto lg:min-h-0 lg:flex-1", inside ? "h-[22svh]" : "h-[25svh] sm:h-[36svh]");

/** What takes a colour, each with the one it has, or its picture while it keeps its own: a tap opens its palette. */
export function Targets({ G, look, handle, groups, on, onPick }: { G: GarageCopy; look: CarLook; handle: GarageHandle | null; groups: readonly { label: string; list: readonly { id: Target; label: string; value: string | null }[] }[]; on: Target; onPick: (t: Target) => void }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2.5">
      {groups.map((g) => (
        <div key={g.label} role="group" aria-label={g.label} className="min-w-0" style={{ flex: `${g.list.length} 1 ${g.list.length * 4.25}rem` }}>
          <p className="mb-1 text-[13px] text-sub">{g.label}</p>
          <div className="flex gap-1.5">
            {g.list.map((x) => (
              <button key={x.id} type="button" aria-pressed={on === x.id} onClick={() => onPick(x.id)} className={cx("min-w-0 flex-1 rounded-lg p-1.5 text-left transition-colors", on === x.id ? "picked" : "bg-white/[0.05] hover:bg-white/[0.1]")}>
                {x.value || !(x.id in ITEM_OF) ? (
                  <span aria-hidden className="block h-7 w-full rounded-md border border-white/15" style={{ background: x.value ?? undefined }} />
                ) : (
                  <span aria-hidden className="grid h-7 w-full place-items-center overflow-hidden">
                    <Render handle={handle} look={look} thumb={{ kind: ITEM_OF[x.id as keyof typeof ITEM_OF], id: look[ITEM_OF[x.id as keyof typeof ITEM_OF]] } as Thumb} square={x.id === "wheelColor"} className={x.id === "wheelColor" ? "!w-8" : "!w-14"} />
                  </span>
                )}
                <span className="mt-1 block truncate text-[13px] font-semibold leading-snug text-ink">{x.label}</span>
                {x.value ? null : <span className="sr-only">{G.original}</span>}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** The colours, a hue a column and light to dark: all of them on one screen, on a phone too. `sold`: they are bought one by one, and a dot marks the ones he has. */
export function Colors({ G, label, of = PAINTS, value, original, sold, onPick }: { G: GarageCopy; label: string; of?: readonly string[]; value: string | null; original?: boolean; sold?: { price: string; has: (c: string) => boolean }; onPick: (v: string | null) => void }) {
  return (
    <div>
      {sold || original ? (
        <div className="mb-2 flex min-h-11 items-center gap-3 sm:min-h-9">
          {original ? (
            <button type="button" aria-pressed={value === null} onClick={() => onPick(null)} className={cx("min-h-11 rounded-lg px-3 text-[13px] font-semibold sm:min-h-9", value === null ? "picked text-ink" : "bg-white/[0.05] text-sub hover:text-ink")}>
              {G.original}
            </button>
          ) : null}
          {sold ? <span className="ml-auto text-[13px] tabular-nums text-sub">{G.each(sold.price)}</span> : null}
        </div>
      ) : null}
      <div role="radiogroup" aria-label={label} className={cx("grid gap-1 sm:gap-1.5", of === PAINTS ? "grid-cols-11" : "grid-cols-6")}>
        {of.map((c) => {
          const has = sold?.has(c);
          return (
            <button key={c} type="button" role="radio" aria-checked={value === c} aria-label={has ? `${G.color(c)}, ${G.has}` : G.color(c)} onClick={() => onPick(c)} className={cx("relative h-9 min-w-0 rounded-md border border-white/10 sm:h-8", value === c && "z-[1] outline outline-2 outline-offset-2 outline-ink")} style={{ background: c }}>
              {has ? <span aria-hidden className="absolute right-0.5 top-0.5 size-2 rounded-full border border-black/50 bg-white" /> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
