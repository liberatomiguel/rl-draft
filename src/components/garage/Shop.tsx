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
import { drawsNow, drawThumb, enterStage, garageOptions, garageSupported, loadGarage, watchGarage } from "@/lib/garage/engine";
import { rarityOf, type Rarity } from "@/lib/garage/rarity";
import { cx } from "@/lib/util";
import { LookStill } from "./Car";

export type GarageCopy = PlayerCopy["GARAGE"];

export const TABS = ["car", "paint", "decal", "wheels", "boost", "goal"] as const;
export type Tab = (typeof TABS)[number];
export type Slot = "car" | "finish" | "decal" | "wheels" | "boost" | "goal";
export type ColorSlot = "primary" | "secondary" | "wheelColor" | "boostColor" | "goalColor";
export const SLOT: Record<Tab, Slot> = { car: "car", paint: "finish", decal: "decal", wheels: "wheels", boost: "boost", goal: "goal" };
/** The body and its paint are seen on the turntable. */
export const VIEW: Record<Tab, ViewId> = { car: "hero", paint: "hero", decal: "decal", wheels: "wheels", boost: "boost", goal: "goal" };
export const KINDS = ["plain", "club", "now", "past"] as const;
export type Kind = (typeof KINDS)[number];
export const DECALS: Record<Kind, readonly DecalId[]> = { plain: DECAL_IDS, club: CLUB_DECAL_IDS, now: ORG_DECALS_NOW, past: ORG_DECALS_PAST };

export function nameOf(G: GarageCopy, slot: Slot, id: string): string {
  if (id.startsWith("org:")) return orgById.get(id.slice(4))?.name ?? id.slice(4);
  const names: Record<Slot, Record<string, string>> = { car: G.cars, finish: G.finishes, decal: G.decals, wheels: G.wheels, boost: G.boosts, goal: G.goals };
  return names[slot][id];
}

// ---- the stage ------------------------------------------------------------------

export function Turntable({ G, look, view, onHandle }: { G: GarageCopy; look: CarLook; view: ViewId; onHandle: (h: GarageHandle | null) => void }) {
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
    <div role="img" aria-label={G.stage} className="relative h-[30svh] min-h-52 overflow-hidden bg-[#0d1322] sm:h-[44svh] lg:h-[clamp(20rem,calc(100svh-19rem),36rem)]">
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

/** An item: its render over a line in the colour of its rarity, its name, and what stands under it. */
export function Tile({ G, slot, id, on, his, handle, look, onPick, children }: { G: GarageCopy; slot: Slot; id: string; on: boolean; his: boolean; handle: GarageHandle | null; look: CarLook; onPick: () => void; children: ReactNode }) {
  const rarity = rarityOf(`${slot}:${id}`);
  return (
    <li>
      <button type="button" aria-pressed={on} onClick={onPick} className={cx("flex h-full w-full flex-col overflow-hidden rounded-lg text-left transition-colors", on ? "picked" : his ? "bg-white/[0.06] hover:bg-white/[0.1]" : "border border-dashed border-line-strong hover:bg-white/[0.04]")}>
        <span className={cx("block w-full", !his && !on && "opacity-60")}>
          <Render handle={handle} look={look} thumb={{ kind: slot, id } as Thumb} square={slot === "wheels"} />
        </span>
        <span aria-hidden className={cx("h-0.5 w-full shrink-0", RARITY[rarity].line)} />
        <span className="flex flex-col gap-1 px-2.5 pb-2.5 pt-2">
          <span className="min-w-0 max-w-full truncate text-[14px] font-semibold leading-tight text-ink">{nameOf(G, slot, id)}</span>
          <span className={cx("text-[13px] leading-tight", RARITY[rarity].text)}>{G.rarities[rarity]}</span>
          {children}
        </span>
      </button>
    </li>
  );
}

/** The colours: a hue a column, light to dark. A side's own are six wide; all of them, eleven, and a phone turns those on their side. `sold`: they are bought one by one, and a dot marks the ones he has. */
export function Colors({ G, label, of = PAINTS, value, original, sold, onPick }: { G: GarageCopy; label: string; of?: readonly string[]; value: string | null; original?: boolean; sold?: { price: string; has: (c: string) => boolean }; onPick: (v: string | null) => void }) {
  return (
    <div>
      <div className="mb-1.5 flex min-h-9 items-center gap-3">
        <h3 className="text-[17px] font-semibold text-ink">{label}</h3>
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

/** One of the three groups. */
export function Shelf({ title, note, bar, square, children }: { title: string; note?: string; bar?: ReactNode; square: boolean; children: ReactNode[] }) {
  if (!children.length && !bar) return null;
  return (
    <section aria-label={title} className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[17px] font-semibold text-ink">{title}</h3>
        {note ? <span className="text-[13px] tabular-nums text-sub">{note}</span> : null}
      </div>
      {bar}
      <ul className={cx("grid gap-2.5", square ? "grid-cols-3" : "grid-cols-2")}>{children}</ul>
    </section>
  );
}
