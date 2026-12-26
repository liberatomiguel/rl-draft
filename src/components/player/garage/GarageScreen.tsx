"use client";

/**
 * Player Career: the garage. The car on its turntable; every item is a render of
 * the thing, and they stand in three groups (PC65): his, for sale, to be earned.
 * What he owns goes on with a tap; what he does not is tried on the car first,
 * and one button buys all of it. Colours are free.
 */

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { GARAGE_WAYS, type Milestone } from "@/config/playerGarage";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { CheckIcon, CloseIcon, LockIcon } from "@/components/ui/icons";
import type { PlayerCopy } from "@/content/playerCopy";
import { orgById } from "@/data";
import { carOn, costOf, freshInGarage, itemOf, owns, wayOf } from "@/engine/player/garage";
import type { PlayerSave } from "@/engine/player/types";
import {
  BOOST_IDS, CAR_IDS, CLUB_DECAL_IDS, DECAL_IDS, FINISH_IDS, GOAL_IDS, isTeamDecal, LEGENDARY, ORG_DECALS_NOW, ORG_DECALS_PAST, PAINTS, WHEEL_IDS,
  type CarConfig, type CarLook, type DecalId, type GarageHandle, type Thumb, type ViewId,
} from "@/lib/garage/config";
import { drawsNow, drawThumb, enterStage, garageOptions, garageSupported, loadGarage, watchGarage } from "@/lib/garage/engine";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { CarStill } from "./CarStage";
import { useCarLook } from "./look";

const TABS = ["car", "paint", "decal", "wheels", "boost", "goal"] as const;
type Tab = (typeof TABS)[number];
type Slot = "car" | "finish" | "decal" | "wheels" | "boost" | "goal";
type ColorSlot = "primary" | "secondary" | "wheelColor" | "boostColor" | "goalColor";
const SLOT: Record<Tab, Slot> = { car: "car", paint: "finish", decal: "decal", wheels: "wheels", boost: "boost", goal: "goal" };
/** The body and its paint are seen on the turntable. */
const VIEW: Record<Tab, ViewId> = { car: "hero", paint: "hero", decal: "decal", wheels: "wheels", boost: "boost", goal: "goal" };
const KINDS = ["plain", "club", "now", "past"] as const;
type Kind = (typeof KINDS)[number];
const DECALS: Record<Kind, readonly DecalId[]> = { plain: DECAL_IDS, club: CLUB_DECAL_IDS, now: ORG_DECALS_NOW, past: ORG_DECALS_PAST };

const money = (v: number) => formatMoney(v, { compact: v >= 10_000 });
const rank = (id: string) => {
  const way = GARAGE_WAYS.get(id);
  return typeof way === "number" ? way : Infinity;
};
/** Cheap to dear, what is earned last. */
const priced = (slot: Slot, ids: readonly string[]): string[] => [...ids].sort((a, b) => rank(`${slot}:${a}`) - rank(`${slot}:${b}`));

function nameOf(C: PlayerCopy, slot: Slot, id: string): string {
  const G = C.GARAGE;
  if (id.startsWith("org:")) return orgById.get(id.slice(4))?.name ?? id.slice(4);
  const names: Record<Slot, Record<string, string>> = { car: G.cars, finish: G.finishes, decal: G.decals, wheels: G.wheels, boost: G.boosts, goal: G.goals };
  return names[slot][id];
}

// ---- the stage ------------------------------------------------------------------

function Turntable({ C, s, look, view, onHandle }: { C: PlayerCopy; s: PlayerSave; look: CarLook; view: ViewId; onHandle: (h: GarageHandle | null) => void }) {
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
    <div role="img" aria-label={C.GARAGE.stage} className="relative h-[30svh] min-h-52 overflow-hidden bg-[#0d1322] sm:h-[44svh] lg:h-[clamp(20rem,calc(100svh-19rem),36rem)]">
      <div className="absolute inset-0 grid place-items-center p-6">
        <CarStill s={s} className="w-full max-w-xl" />
        {state === "ready" ? null : <p className="absolute inset-x-4 bottom-3 text-center text-[13px] text-sub">{state === "failed" ? C.GARAGE.failed : C.GARAGE.loading}</p>}
      </div>
      <div ref={host} className={cx("absolute inset-0 transition-opacity duration-300 [&_canvas]:!touch-pan-y", state === "ready" ? "opacity-100" : "opacity-0")} />
    </div>
  );
}

// ---- the shop --------------------------------------------------------------------

/** An item's render, drawn when it comes near the screen. */
function Render({ handle, look, thumb, square }: { handle: GarageHandle | null; look: CarLook; thumb: Thumb; square: boolean }) {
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

type Group = "yours" | "shop" | "prizes";
/** His, for sale, or only for who earns it. */
const groupOf = (s: PlayerSave, id: string): Group => (owns(s, id) ? "yours" : typeof wayOf(id) === "number" ? "shop" : "prizes");

/** What stands under an item's name: on the car, his, its price, or how it is earned. */
function Status({ C, s, id, on, fresh }: { C: PlayerCopy; s: PlayerSave; id: string; on: boolean; fresh: boolean }) {
  const G = C.GARAGE;
  const way = wayOf(id);
  const group = groupOf(s, id);
  if (group === "yours")
    return fresh ? (
      <Badge className="self-start">{G.fresh}</Badge>
    ) : (
      <span className="flex items-center gap-1 text-[13px] font-semibold leading-tight text-good">
        <CheckIcon className="size-3.5 shrink-0" />
        {on ? G.on : G.has}
      </span>
    );
  if (group === "shop")
    return (
      <span className={cx("text-[15px] font-semibold tabular-nums leading-tight", (way as number) <= s.me.money ? "text-ink" : "text-sub")}>
        {formatMoney(way as number, { compact: true })}
      </span>
    );
  return (
    <span className="flex items-start gap-1 text-[13px] leading-tight text-sub">
      <LockIcon className="mt-px size-3.5 shrink-0" />
      {G.earn[way as Milestone]}
    </span>
  );
}

/** The colours, all of them his: a hue a column, light to dark; a phone turns it on its side. */
function Colors({ C, label, value, original, onPick }: { C: PlayerCopy; label?: string; value: string | null; original?: boolean; onPick: (v: string | null) => void }) {
  return (
    <div>
      {label ? (
        <div className="mb-2.5 flex min-h-9 items-center justify-between gap-3">
          <h3 className="text-[17px] font-semibold text-ink">{label}</h3>
          {original ? (
            <button type="button" aria-pressed={value === null} onClick={() => onPick(null)} className={cx("min-h-11 rounded-lg px-3 text-[13px] font-semibold sm:min-h-9", value === null ? "picked text-ink" : "bg-white/[0.04] text-sub hover:text-ink")}>
              {C.GARAGE.original}
            </button>
          ) : null}
        </div>
      ) : null}
      <div role="radiogroup" aria-label={label ?? C.GARAGE.tabs.paint} className="grid gap-1.5 max-sm:grid-flow-col max-sm:grid-cols-6 max-sm:grid-rows-11 sm:grid-cols-11">
        {PAINTS.map((c) => (
          <button key={c} type="button" role="radio" aria-checked={value === c} aria-label={C.GARAGE.color(c)} onClick={() => onPick(c)} className={cx("h-11 min-w-0 rounded-lg border border-white/10 sm:h-8", value === c && "outline outline-2 outline-offset-2 outline-ink")} style={{ background: c }} />
        ))}
      </div>
    </div>
  );
}

/** One of the three groups. */
function Shelf({ title, note, bar, square, children }: { title: string; note?: string; bar?: ReactNode; square: boolean; children: ReactNode[] }) {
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

export function GarageScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const G = C.GARAGE;
  const [tab, setTab] = useState<Tab>("car");
  const [kind, setKind] = useState<Kind>("plain");
  const [part, setPart] = useState<"blue" | "orange" | "secondary">("blue");
  /** The side of the pitch the car is seen on. */
  const [side, setSide] = useState<"blue" | "orange">("blue");
  /** On the car and not his. Never a colour: those are free. */
  const [trial, setTrial] = useState<Partial<Record<Slot, string>>>({});
  const [handle, setHandle] = useState<GarageHandle | null>(null);
  // What he earned since he was last here, marked until he leaves.
  const [fresh] = useState<readonly Milestone[]>(() => freshInGarage(s));
  useEffect(() => {
    if (fresh.length) playerActions.seeGarage();
  }, [fresh]);

  const own = carOn(s.garage, side);
  const config = { ...own, ...trial } as CarConfig;
  const look = useCarLook(s, side, config);
  const slot = SLOT[tab];

  const pick = (at: Slot | ColorSlot, v: string | null) => {
    sfx.pick();
    const rest = Object.fromEntries(Object.entries(trial).filter(([k]) => k !== at));
    const id = itemOf(at, v);
    if (id === null || owns(s, id)) {
      if (at === "primary" && v) playerActions.paintSide(side, v);
      else playerActions.fitCar({ [at]: v });
      setTrial(rest);
      return;
    }
    // Something he can only earn is tried alone: it is not for sale.
    const sold = (k: string, x: unknown) => typeof wayOf(itemOf(k as Slot, x as string) ?? "") === "number";
    const others = Object.fromEntries(Object.entries(rest).filter(([k, x]) => sold(k, x)));
    setTrial(sold(at, v) ? { ...others, [at]: v } : { [at]: v });
  };

  const tried = Object.entries(trial) as [Slot, string][];
  const cost = costOf(s, trial as Partial<CarConfig>);
  const lock = cost === null ? tried.map(([k, v]) => wayOf(itemOf(k, v) ?? "")).find((w) => typeof w === "string") : undefined;
  const names = tried.map(([k, v]) => nameOf(C, k, v));

  const ids: Record<Slot, readonly string[]> = { car: CAR_IDS, finish: FINISH_IDS, decal: KINDS.flatMap((k) => DECALS[k]), wheels: WHEEL_IDS, boost: BOOST_IDS, goal: GOAL_IDS };
  const list = priced(slot, ids[slot]);
  const inGroup = (g: Group) => list.filter((id) => groupOf(s, `${slot}:${id}`) === g);
  // Of the decals, the ones he does not have are shown a kind at a time.
  const sold = inGroup("shop").filter((id) => tab !== "decal" || (DECALS[kind] as readonly string[]).includes(id));
  const square = slot === "wheels";
  const [colorSlot, colorName] = tab === "wheels" ? (["wheelColor", G.rim] as const) : tab === "boost" ? (["boostColor", G.flame] as const) : tab === "goal" ? (["goalColor", G.blast] as const) : [null, ""];

  const item = (id: string) => {
    const on = config[slot] === id;
    const key = `${slot}:${id}`;
    const his = owns(s, key);
    return (
      <li key={id}>
        <button type="button" aria-pressed={on} onClick={() => pick(slot, id)} className={cx("flex h-full w-full flex-col overflow-hidden rounded-lg text-left transition-colors", on ? "picked" : his ? "bg-white/[0.06] hover:bg-white/[0.1]" : "border border-dashed border-line-strong hover:bg-white/[0.04]")}>
          <span className={cx("block w-full", !his && !on && "opacity-60")}>
            <Render handle={handle} look={look} thumb={{ kind: slot, id } as Thumb} square={square} />
          </span>
          <span className="flex flex-col gap-1 px-2.5 pb-2.5">
            <span className="min-w-0 max-w-full truncate text-[14px] font-semibold leading-tight text-ink">{nameOf(C, slot, id)}</span>
            <Status C={C} s={s} id={key} on={own[slot] === id} fresh={fresh.includes(wayOf(key) as Milestone)} />
          </span>
        </button>
      </li>
    );
  };
  return (
    <div className="grid items-start gap-x-6 gap-y-4 lg:grid-cols-[minmax(0,1fr)_25rem]">
      <section className="panel z-10 overflow-hidden sticky top-14 lg:top-20">
        <Turntable C={C} s={s} look={look} view={VIEW[tab]} onHandle={setHandle} />
        <div aria-live="polite" className="flex min-h-[4.5rem] items-center gap-3 border-t border-line px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[17px] font-semibold leading-snug text-ink">{tried.length ? names.join(", ") : nameOf(C, slot, own[slot])}</p>
            <p className="text-[13px] leading-snug text-sub">
              {!tried.length ? G.on : `${G.trying} ${cost === null ? G.earn[lock as Milestone] : cost > s.me.money ? G.short(money(cost - s.me.money)) : G.left(money(s.me.money - cost))}.`}
            </p>
          </div>
          {tried.length ? (
            <>
              <Button variant="ghost" aria-label={G.back} className="size-11 shrink-0 !px-0" onClick={() => setTrial({})}>
                <CloseIcon className="size-5" />
              </Button>
              {cost !== null ? (
                <Button
                  variant="primary"
                  className="shrink-0 max-sm:!px-3"
                  disabled={cost > s.me.money}
                  onClick={() => {
                    sfx.unlock();
                    playerActions.fitCar(trial as Partial<CarConfig>);
                    setTrial({});
                  }}
                >
                  {G.buy(money(cost))}
                </Button>
              ) : null}
            </>
          ) : null}
        </div>
      </section>

      <div className="min-w-0 space-y-4">
        <Tabs size="sm" label={G.title} items={TABS.map((x) => ({ value: x, label: G.tabs[x] }))} value={tab} onChange={setTab} />
        {tab === "paint" ? (
          <Tabs size="sm" label={G.tabs.paint} items={[{ value: "blue", label: C.DAY.sideBlue }, { value: "orange", label: C.DAY.sideOrange }, { value: "secondary", label: G.second }]}
            value={part}
            onChange={(v) => {
              setPart(v);
              if (v !== "secondary") setSide(v);
            }}
          />
        ) : null}

        {tab === "paint" ? (
          <div className="space-y-3">
            <p className="text-[13px] leading-snug text-sub">
              {G.colors} {part === "secondary" ? null : C.DAY.sideHint}
            </p>
            {isTeamDecal(config.decal) ? <p className="text-[13px] leading-snug text-sub">{G.fixed}</p> : null}
            <Colors key={part} C={C} value={config[part === "secondary" ? part : "primary"]} onPick={(v) => pick(part === "secondary" ? part : "primary", v)} />
            <h2 className="card-title pt-3">{G.finish}</h2>
          </div>
        ) : null}

        <Shelf square={square} title={G.yours}>{inGroup("yours").map(item)}</Shelf>
        {colorSlot ? (
          LEGENDARY.has(config[slot]) ? (
            <p className="text-[13px] text-sub">{G.legendary}</p>
          ) : (
            <Colors key={colorSlot} C={C} label={colorName} original value={config[colorSlot]} onPick={(v) => pick(colorSlot, v)} />
          )
        ) : null}
        <Shelf
          square={square}
          title={G.shop}
          note={G.balance(money(s.me.money))}
          bar={tab === "decal" ? <Tabs size="sm" label={G.shop} items={KINDS.map((k) => ({ value: k, label: G.kinds[k] }))} value={kind} onChange={setKind} /> : null}
        >
          {sold.map(item)}
        </Shelf>
        <Shelf square={square} title={G.prizes}>{inGroup("prizes").map(item)}</Shelf>
      </div>
    </div>
  );
}
