"use client";

/**
 * The account's garage (DESIGN-DECISIONS #437): the car of the profile and of the online league. The same
 * turntable and tiles as the player career's, with nothing for sale: every item says the feat that unlocks it.
 */

import { useEffect, useMemo, useState } from "react";
import { ONLINE_FEATS, type Feat } from "@/config/onlineGarage";
import { useCopy, type Copy } from "@/content/copy";
import { usePlayerCopy } from "@/content/playerCopy";
import { orgById } from "@/data";
import { featProgress, newItems, onlineCar, unlocked } from "@/engine/onlineGarage";
import { BOOST_IDS, CAR_IDS, DECAL_IDS, FINISH_IDS, GOAL_IDS, isTeamDecal, LEGENDARY, ORG_DECALS_NOW, ORG_DECALS_PAST, SIDE_PAINTS, WHEEL_IDS, type CarConfig, type CarLook, type GarageHandle } from "@/lib/garage/config";
import { onSide } from "@/lib/garage/look";
import { rarityRank } from "@/lib/garage/rarity";
import { sfx } from "@/lib/sfx";
import { useProfileStore } from "@/store/profileStore";
import { useMounted } from "@/store/useMounted";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon, CheckIcon, CloseIcon, LockIcon } from "@/components/ui/icons";
import { PageTitle } from "@/components/ui/PageTitle";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Tabs } from "@/components/ui/Tabs";
import { Colors, nameOf, Shelf, SLOT, TABS, Tile, Turntable, VIEW, type Slot, type Tab } from "./Shop";

const KINDS = ["plain", "now", "past"] as const;
type Kind = (typeof KINDS)[number];
const DECALS = { plain: DECAL_IDS, now: ORG_DECALS_NOW, past: ORG_DECALS_PAST } as const;
const IDS: Record<Slot, readonly string[]> = { car: CAR_IDS, finish: FINISH_IDS, decal: KINDS.flatMap((k) => DECALS[k] as readonly string[]), wheels: WHEEL_IDS, boost: BOOST_IDS, goal: GOAL_IDS };
const TOTAL = ONLINE_FEATS.size;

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
      return feat.draft ? G.teamPast(name) : G.team(name);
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

export function OnlineGarage() {
  const copy = useCopy();
  const G = copy.GARAGE_UI;
  const S = usePlayerCopy().GARAGE;
  const mounted = useMounted();
  const p = useProfileStore();
  const { fitOnlineCar, seeOnlineGarage } = p;
  const [tab, setTab] = useState<Tab>("car");
  const [kind, setKind] = useState<Kind>("plain");
  /** Something on the car that is still locked. */
  const [trial, setTrial] = useState<{ slot: Slot; id: string } | null>(null);
  const [handle, setHandle] = useState<GarageHandle | null>(null);
  // What was unlocked since the last visit, marked until he leaves.
  const [fresh, setFresh] = useState<readonly string[] | null>(null);
  if (mounted && fresh === null) setFresh(newItems(p, p.garage));
  useEffect(() => {
    if (fresh?.length) seeOnlineGarage();
  }, [fresh, seeOnlineGarage]);

  const own = onlineCar(p, p.garage);
  const config = (trial ? { ...own, [trial.slot]: trial.id } : own) as CarConfig;
  const look = useLook(config);
  if (!mounted) return <div className="h-[60svh] animate-pulse rounded-2xl bg-white/5" aria-busy />;

  const slot = SLOT[tab];
  const has = (id: string, at: Slot = slot) => unlocked(p, `${at}:${id}`);
  const list = [...IDS[slot]].sort((a, b) => rarityRank(`${slot}:${a}`) - rarityRank(`${slot}:${b}`));
  const locked = list.filter((id) => !has(id) && (tab !== "decal" || (DECALS[kind] as readonly string[]).includes(id)));
  const count = [...ONLINE_FEATS.keys()].filter((id) => unlocked(p, id)).length;
  const pick = (id: string) => {
    sfx.pick();
    if (has(id)) {
      fitOnlineCar({ [slot]: id });
      setTrial(null);
    } else setTrial({ slot, id });
  };
  const paint = (patch: Partial<CarConfig>) => {
    sfx.pick();
    fitOnlineCar(patch);
  };
  const [colorSlot, colorName] = tab === "wheels" ? (["wheelColor", S.rim] as const) : tab === "boost" ? (["boostColor", S.flame] as const) : tab === "goal" ? (["goalColor", S.blast] as const) : [null, ""];

  const item = (id: string) => {
    const key = `${slot}:${id}`;
    const his = has(id);
    const feat = ONLINE_FEATS.get(key) ?? null;
    const [now, need] = featProgress(p, feat);
    return (
      <Tile key={id} G={S} slot={slot} id={id} on={config[slot] === id} his={his} handle={handle} look={look} onPick={() => pick(id)}>
        {his ? (
          fresh?.includes(key) ? (
            <Badge className="self-start">{S.fresh}</Badge>
          ) : own[slot] === id ? (
            <span className="flex items-center gap-1 text-[13px] font-semibold leading-tight text-ink">
              <CheckIcon className="size-3.5 shrink-0" />
              {S.on}
            </span>
          ) : null
        ) : (
          <>
            <span className="text-[13px] leading-snug text-sub">{featText(copy, feat)}</span>
            {need > 1 ? (
              <span className="mt-0.5 flex items-center gap-2 text-[13px] tabular-nums text-sub">
                <ProgressBar value={now / need} tone="blue" label={featText(copy, feat)} className="h-1.5 flex-1" />
                {now}/{need}
              </span>
            ) : null}
          </>
        )}
      </Tile>
    );
  };

  return (
    <div className="rise-in">
      <AppLink href="/profile" className="mb-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sub hover:text-ink">
        <ArrowLeftIcon className="size-4" />
        {copy.NAV.profile}
      </AppLink>
      <PageTitle title={G.title} right={<span className="text-[15px] font-semibold tabular-nums text-sub">{G.count(count, TOTAL)}</span>} />
      <div className="mt-4 grid items-start gap-x-6 gap-y-4 lg:grid-cols-[minmax(0,1fr)_25rem]">
        <section className="panel sticky top-14 z-10 overflow-hidden lg:top-20">
          <Turntable G={S} look={look} view={VIEW[tab]} onHandle={setHandle} />
          <div aria-live="polite" className="flex min-h-[4.5rem] items-center gap-3 border-t border-line px-4 py-3">
            {trial ? <LockIcon className="size-5 shrink-0 text-sub" /> : null}
            <div className="min-w-0 flex-1">
              <p className="truncate text-[17px] font-semibold leading-snug text-ink">{nameOf(S, slot, trial?.slot === slot ? trial.id : own[slot])}</p>
              <p className="text-[13px] leading-snug text-sub">{trial ? featText(copy, ONLINE_FEATS.get(`${trial.slot}:${trial.id}`) ?? null) : S.on}</p>
            </div>
            {trial ? (
              <Button variant="ghost" aria-label={S.back} className="size-11 shrink-0 !px-0" onClick={() => setTrial(null)}>
                <CloseIcon className="size-5" />
              </Button>
            ) : null}
          </div>
        </section>

        <div className="min-w-0 space-y-4">
          <Tabs
            size="sm"
            label={G.title}
            items={TABS.map((x) => ({ value: x, label: S.tabs[x] }))}
            value={tab}
            onChange={(x) => {
              setTab(x);
              setTrial(null);
            }}
          />
          {tab === "paint" ? (
            <div className="space-y-3">
              {isTeamDecal(config.decal) ? <p className="text-[13px] leading-snug text-sub">{S.fixed}</p> : null}
              <Colors G={S} label={S.main} of={SIDE_PAINTS.blue} value={config.primary} onPick={(v) => paint({ primary: v! })} />
              <Colors G={S} label={S.second} value={config.secondary} onPick={(v) => paint({ secondary: v! })} />
              <h2 className="card-title pt-3">{S.finish}</h2>
            </div>
          ) : null}
          <Shelf square={slot === "wheels"} title={S.yours}>{list.filter((id) => has(id)).map(item)}</Shelf>
          {colorSlot ? (
            LEGENDARY.has(config[slot]) ? (
              <p className="text-[13px] text-sub">{S.legendary}</p>
            ) : (
              <Colors key={colorSlot} G={S} label={colorName} original value={config[colorSlot]} onPick={(v) => paint({ [colorSlot]: v })} />
            )
          ) : null}
          <Shelf
            square={slot === "wheels"}
            title={G.locked}
            bar={tab === "decal" ? <Tabs size="sm" label={G.locked} items={KINDS.map((k) => ({ value: k, label: S.kinds[k] }))} value={kind} onChange={setKind} /> : null}
          >
            {locked.map(item)}
          </Shelf>
        </div>
      </div>
    </div>
  );
}
