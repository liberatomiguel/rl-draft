"use client";

/**
 * The account's garage (DESIGN-DECISIONS #437, #439): the car of the profile and of the online league. The same
 * screen as the player career's, with nothing for sale: every item says the feat that unlocks it, and
 * `Ways` says what each mode gives. `inside`: in a dialog, as in the league's lobby.
 */

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ONLINE_FEATS, type Feat, type GarageMode } from "@/config/onlineGarage";
import { useCopy, type Copy } from "@/content/copy";
import { usePlayerCopy } from "@/content/playerCopy";
import { orgById } from "@/data";
import { featProgress, modeShares, newItems, onlineCar, unlocked } from "@/engine/onlineGarage";
import { BOOST_IDS, CAR_IDS, FINISH_IDS, GOAL_IDS, isTeamDecal, LEGENDARY, SIDE_PAINTS, WHEEL_IDS, type CarConfig, type CarLook, type GarageHandle } from "@/lib/garage/config";
import { onSide } from "@/lib/garage/look";
import { rarityRank } from "@/lib/garage/rarity";
import { sfx } from "@/lib/sfx";
import { useProfileStore } from "@/store/profileStore";
import { useMounted } from "@/store/useMounted";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon, CloseIcon, LockIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { PageTitle } from "@/components/ui/PageTitle";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Tabs } from "@/components/ui/Tabs";
import { COLOR_SLOTS, Colors, GarageFrame, ITEM_OF, nameOf, RarityWord, Shelves, SLOT, stageClass, Targets, DECALS_OF, Tile, Turntable, viewOf, type Slot, type Tab, type Target } from "./Shop";

/** An account has no club of its own. */
const SHELVES = ["plain", "now", "past"] as const;
const IDS: Record<Exclude<Tab, "decal">, readonly string[]> = { car: CAR_IDS, paint: FINISH_IDS, wheels: WHEEL_IDS, boost: BOOST_IDS, goal: GOAL_IDS };
const TOTAL = ONLINE_FEATS.size;
const MODE_HREF: Record<GarageMode, string> = { draft: "/setup", challenges: "/challenges", manager: "/career", player: "/player", daily: "/quiz" };
/** The next things of each mode in the list of what unlocks. */
const NEXT = 2;

/** What unlocks an item, in words. */
export function featText({ GARAGE_UI: G, ACH_UI }: Copy, feat: Feat): string {
  if (!feat) return "";
  switch (feat.k) {
    case "either":
      return G.either[feat.what];
    case "manager":
      return `${G.modes.manager}: ${ACH_UI.careerItems[feat.mark]?.desc ?? feat.mark}`;
    case "player":
      return `${G.modes.player}: ${G.player[feat.what]}`;
    case "team": {
      const name = orgById.get(feat.org)?.name ?? feat.org;
      return G.team(name);
    }
    default:
      return G.counts[feat.k](feat.n);
  }
}

/** The same object while nothing on the car changes. */
function useLook(config: CarConfig): CarLook {
  const key = JSON.stringify(onSide(config, "blue"));
  return useMemo(() => JSON.parse(key) as CarLook, [key]);
}

/** What each mode gives, how far he is in it and what comes next. */
function Ways() {
  const copy = useCopy();
  const G = copy.GARAGE_UI;
  const S = usePlayerCopy().GARAGE;
  const p = useProfileStore();
  return (
    <ul className="divide-y divide-line">
      {modeShares(p, NEXT).map((m) => (
        <li key={m.mode} className="py-3 first:pt-0 last:pb-0">
          <AppLink href={MODE_HREF[m.mode]} className="flex min-h-8 items-baseline justify-between gap-3 hover:underline">
            <span className="text-[17px] font-semibold text-ink">{G.modes[m.mode]}</span>
            <span className="text-[15px] tabular-nums text-sub">{m.has}/{m.of}</span>
          </AppLink>
          <ProgressBar value={m.has / m.of} tone="blue" label={G.modes[m.mode]} />
          <ul className="mt-2 space-y-1">
            {m.next.map((x) => {
              const [slot, id] = x.id.split(":") as [Slot, string];
              // Under its mode's name, a career's feat does not say it again.
              const words = m.mode === x.feat?.k ? featText(copy, x.feat).slice(G.modes[m.mode].length + 2) : featText(copy, x.feat);
              const text = words.charAt(0).toUpperCase() + words.slice(1);
              return (
                <li key={x.id} className="flex items-baseline justify-between gap-3 text-[15px] leading-snug">
                  <span className="min-w-0 text-sub"><span className="text-ink">{nameOf(S, slot, id)}</span>: {text}</span>
                  {x.need > 1 ? <span className="shrink-0 tabular-nums text-sub">{x.now}/{x.need}</span> : null}
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}

/** How many items he has, and the way to the rest. */
function Count() {
  const copy = useCopy();
  const G = copy.GARAGE_UI;
  const p = useProfileStore();
  const [open, setOpen] = useState(false);
  const count = [...ONLINE_FEATS.keys()].filter((id) => unlocked(p, id)).length;
  return (
    <div className="flex items-center gap-3 max-sm:flex-row-reverse max-sm:gap-0">
      <span className="whitespace-nowrap text-[15px] font-semibold tabular-nums text-sub max-sm:text-[13px]">{G.count(count, TOTAL)}</span>
      <Button variant="ghost" size="sm" className="whitespace-nowrap max-sm:!px-2" onClick={() => setOpen(true)}>{G.ways}</Button>
      <Modal open={open} title={G.ways} onClose={() => setOpen(false)}>
        <Ways />
      </Modal>
    </div>
  );
}

export function GarageEditor({ inside }: { inside?: boolean }) {
  const copy = useCopy();
  const S = usePlayerCopy().GARAGE;
  const p = useProfileStore();
  const { fitOnlineCar, seeOnlineGarage } = p;
  const [tab, setTab] = useState<Tab>("car");
  /** What the palette paints. */
  const [target, setTarget] = useState<Exclude<Target, "orange" | "orangeSecond">>("primary");
  const [shelf, setShelf] = useState<(typeof SHELVES)[number]>("plain");
  /** Something on the car that is still locked. */
  const [trial, setTrial] = useState<{ slot: Slot; id: string } | null>(null);
  const [handle, setHandle] = useState<GarageHandle | null>(null);
  // What was unlocked since the last visit, marked until he leaves.
  const [fresh] = useState<readonly string[]>(() => newItems(p, p.garage));
  useEffect(() => {
    if (fresh.length) seeOnlineGarage();
  }, [fresh, seeOnlineGarage]);

  const own = onlineCar(p, p.garage);
  const config = (trial ? { ...own, [trial.slot]: trial.id } : own) as CarConfig;
  const look = useLook(config);

  const slot = SLOT[tab];
  const has = (at: Slot, id: string) => unlocked(p, `${at}:${id}`);
  const pick = (at: Slot, id: string) => {
    sfx.pick();
    if (has(at, id)) {
      fitOnlineCar({ [at]: id });
      setTrial(null);
    } else setTrial({ slot: at, id });
  };
  /** A long list in groups: his, to be earned. */
  const shelves = (at: Slot, ids: readonly string[]) => {
    const sorted = [...ids].sort((a, b) => Number(has(at, b)) - Number(has(at, a)) || rarityRank(`${at}:${a}`) - rarityRank(`${at}:${b}`));
    const tile = (id: string) => <Tile key={id} G={S} slot={at} id={id} on={config[at] === id} his={has(at, id)} how={featText(copy, ONLINE_FEATS.get(`${at}:${id}`) ?? null)} fresh={fresh.includes(`${at}:${id}`)} handle={handle} look={look} onPick={() => pick(at, id)} />;
    const groups = ids.length > 6 ? [{ title: S.groups.his, items: sorted.filter((id) => has(at, id)) }, { title: S.groups.earn, items: sorted.filter((id) => !has(at, id)) }] : [{ title: S.tabs[tab], items: sorted }];
    return <Shelves four={at === "wheels" || at === "finish"} groups={groups.map((g) => ({ title: g.title, items: g.items.map(tile) }))} />;
  };
  const paint = (patch: Partial<CarConfig>) => {
    sfx.pick();
    fitOnlineCar(patch);
  };
  const item = target in ITEM_OF ? ITEM_OF[target as keyof typeof ITEM_OF] : null;
  const groups = [
    { label: S.body, list: (["primary", "secondary"] as const).map((k) => ({ id: k, label: S.targets[k], value: config[k] })) },
    { label: S.items, list: COLOR_SLOTS.map((k) => ({ id: k, label: S.targets[k], value: config[k] })) },
  ];
  const at = trial?.slot ?? slot;
  const shown = trial?.id ?? own[slot];
  const feat = trial ? (ONLINE_FEATS.get(`${trial.slot}:${trial.id}`) ?? null) : null;
  const [now, need] = featProgress(p, feat);

  return (
    <GarageFrame
      G={S}
      tab={tab}
      inside={inside}
      look={look}
      handle={handle}
      onTab={(x) => {
        setTab(x);
        setTrial(null);
      }}
      stage={<Turntable G={S} look={look} view={viewOf(tab, target)} onHandle={setHandle} className={stageClass(inside)} />}
      info={
        <>
          {trial ? <LockIcon className="size-5 shrink-0 text-sub" /> : null}
          <div className="min-w-0 flex-1">
            <p className="flex items-baseline gap-2">
              <span className="truncate text-[17px] font-semibold leading-snug text-ink">{tab === "paint" ? S.targets[target] : nameOf(S, at, shown)}</span>
              {tab === "paint" ? null : <RarityWord G={S} id={`${at}:${shown}`} />}
            </p>
            <p className="text-[13px] leading-snug text-sub">{trial ? featText(copy, feat) : S.on}</p>
            {trial && need > 1 ? (
              <span className="mt-1 flex max-w-xs items-center gap-2 text-[13px] tabular-nums text-sub">
                <ProgressBar value={now / need} tone="blue" label={featText(copy, feat)} className="h-1.5 flex-1" />
                {now}/{need}
              </span>
            ) : null}
          </div>
          {trial ? (
            <Button variant="ghost" aria-label={S.back} className="size-11 shrink-0 !px-0" onClick={() => setTrial(null)}>
              <CloseIcon className="size-5" />
            </Button>
          ) : null}
        </>
      }
      sub={
        tab === "paint" ? (
          <Targets G={S} look={look} handle={handle} groups={groups} on={target} onPick={(x) => setTarget(x as typeof target)} />
        ) : tab === "decal" ? (
          <Tabs size="sm" label={S.tabs.decal} items={SHELVES.map((x) => ({ value: x, label: S.kinds[x] }))} value={shelf} onChange={setShelf} />
        ) : null
      }
    >
      {tab !== "paint" ? (
        <>
          {shelves(slot, tab === "decal" ? DECALS_OF[shelf] : IDS[tab])}
          {tab === "car" ? (
            <>
              <h3 className="mb-1.5 mt-4 text-[15px] font-semibold text-ink">{S.finish}</h3>
              {shelves("finish", FINISH_IDS)}
            </>
          ) : null}
        </>
      ) : item && LEGENDARY.has(config[item]) ? (
        <p className="text-[15px] text-sub">{S.legendary}</p>
      ) : (
        <>
          <Colors key={target} G={S} label={S.targets[target]} original={item !== null} of={target === "primary" ? SIDE_PAINTS.blue : undefined} value={config[target]} onPick={(v) => paint({ [target]: v })} />
          {!item && isTeamDecal(config.decal) ? <p className="mt-2 text-[13px] leading-snug text-sub">{S.fixed}</p> : null}
        </>
      )}
    </GarageFrame>
  );
}

export function OnlineGarage() {
  const copy = useCopy();
  const mounted = useMounted();
  let body: ReactNode = <div className="h-[60svh] animate-pulse rounded-2xl bg-white/5" aria-busy />;
  if (mounted) body = <GarageEditor />;
  return (
    <div className="rise-in">
      <PageTitle
        className="!mb-3 max-sm:!flex-nowrap max-sm:!gap-x-2"
        title={copy.GARAGE_UI.title}
        right={
          <div className="flex flex-wrap items-center gap-x-4">
            {mounted ? <Count /> : null}
            <AppLink href="/profile" className="inline-flex min-h-11 items-center gap-1.5 text-sm max-sm:hidden font-semibold text-sub hover:text-ink">
              <ArrowLeftIcon className="size-4" />
              {copy.NAV.profile}
            </AppLink>
          </div>
        }
      />
      {body}
    </div>
  );
}
