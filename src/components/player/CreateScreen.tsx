"use client";

/** Player Career: the three careers, and day one of a new one. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useRef, useState, type ReactNode } from "react";
import { ORIGINS, PC_CREATE, REGIONS_PC, STATS, type OriginId } from "@/config/playerCareer";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { cleanName, nameOk } from "@/engine/player/create";
import { ARCHETYPE_STATS, startAttrs } from "@/engine/player/growth";
import type { ArchetypeId, PcDifficulty, PlayerSave, Region, StatKey } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { PageTitle } from "@/components/ui/PageTitle";
import { ChatIcon, CloseIcon, MonitorIcon, SwordsIcon, TargetIcon, TrendUpIcon } from "@/components/ui/icons";
import { CountrySelect } from "@/components/career/wizard/CountrySelect";
import { regionForCountry } from "@/components/career/wizard/countries";
import { PLAYER_SLOTS, playerActions, usePlayerStore } from "@/store/playerStore";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { Preview, type Draft } from "./create/Preview";
import { CarStill } from "./garage/CarStage";
import { TeamMark, colorOf, num, ovrText } from "./shared";

const COLORS = ["#ff6a1a", "#3b82f6", "#34d399", "#f43f5e", "#a78bfa", "#facc15", "#67c5fb", "#e9eef8"];
const ARCHES = Object.keys(ARCHETYPE_STATS) as ArchetypeId[];
const ORIGIN_IDS = Object.keys(ORIGINS) as OriginId[];
const DIFFS: readonly PcDifficulty[] = ["easy", "normal", "hard"];
const NAMES = ["Vortz", "kaidan", "Nyx", "Rayo", "zeph", "Miro", "Tavi", "Lumen", "dash9", "Orbit", "Kest", "Juno"];

/** A career on the shelf: his colour, his car, and where he is. */
function SlotCard({ C, save, slot, onNew }: { C: PlayerCopy; save: PlayerSave | null; slot: number; onNew: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!save) {
    return (
      <button type="button" onClick={onNew} className="flex min-h-40 w-full items-center justify-center rounded-2xl border border-dashed border-line-strong p-4 text-[17px] font-semibold text-sub transition-colors hover:bg-white/[0.04] hover:text-ink">
        {C.CREATE.empty}
      </button>
    );
  }
  const { me, clock, team } = save;
  const c = colorOf(save);
  return (
    <article className="panel flex flex-col overflow-hidden !rounded-2xl">
      <div className="relative h-44 overflow-hidden p-4" style={{ background: c.field, color: c.ink }}>
        <div className="absolute inset-y-0 right-[-4%] flex w-[78%] items-center">
          <CarStill s={save} className="w-full" />
        </div>
        <h2 className="display relative text-[1.75rem] font-bold leading-none">{me.name}</h2>
        <span className="display absolute bottom-3 left-4 text-[4rem] font-bold tabular-nums leading-[0.8]">{ovrText(me.attrs)}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="flex items-center gap-2.5 text-[17px] font-semibold text-ink">
          {team ? <TeamMark id={team.org} name={team.name} size="sm" /> : <CountryChip code={me.country} />}
          <span className="min-w-0 truncate">{team ? team.name : C.CHAPTER.list[save.path.ch - 1].n}</span>
        </p>
        <p className="mt-1 text-[15px] text-sub">{save.retired ? C.CREATE.retired : C.CREATE.line(seasonLabel(clock.s), ageAt(clock.s))}</p>
        <div className="mt-4 flex items-center gap-2">
          <Button
            variant="primary"
            onClick={() => {
              sfx.click();
              playerActions.select(slot);
            }}
            className="flex-1"
          >
            {save.retired ? C.CREATE.see : C.CREATE.open}
          </Button>
          <Button variant="ghost" aria-label={C.CREATE.remove} onClick={() => setAsking(true)}>
            <CloseIcon className="size-4" />
          </Button>
        </div>
      </div>
      <Modal
        open={asking}
        title={C.CREATE.remove}
        onClose={() => setAsking(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setAsking(false)}>
              {C.UI.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setAsking(false);
                playerActions.remove(slot);
              }}
            >
              {C.CREATE.remove}
            </Button>
          </>
        }
      >
        <p className="text-[15px] text-sub">{C.CREATE.removeAsk(me.name)}</p>
      </Modal>
    </article>
  );
}

function Group({ label, title, hint, children, className }: { label: string; title?: boolean; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <div>
      <h2 className={cx("flex items-center gap-1.5", title ? "card-title mb-3" : "mb-2 text-[15px] font-semibold text-sub")}>
        {label}
        {hint ? <Hint label={label}>{hint}</Hint> : null}
      </h2>
      <div role="radiogroup" aria-label={label} className={className}>
        {children}
      </div>
    </div>
  );
}

const cell = (on: boolean) => cx("min-h-11 rounded-lg px-3 text-[15px] font-semibold transition-colors", on ? "picked text-ink" : "bg-white/[0.04] text-sub hover:bg-white/[0.07] hover:text-ink");
/** What a choice gives him, in a few marks. */
function Perks({ list }: { list: readonly string[] }) {
  return (
    <span className="mt-2 flex flex-wrap gap-1.5">
      {list.map((x) => (
        <span key={x} className="inline-flex items-center gap-1 rounded-md bg-good/10 px-1.5 py-0.5 text-[13px] font-semibold leading-5 text-good">
          <TrendUpIcon className="size-3.5 shrink-0" />
          {x}
        </span>
      ))}
    </span>
  );
}
/** The six attributes of day one as bars: what he is ahead in stands out. */
function Shape({ a }: { a: ArchetypeId }) {
  const attrs = startAttrs(a);
  return (
    <span aria-hidden className="flex h-7 shrink-0 items-end gap-[3px]">
      {STATS.map((k) => (
        <span key={k} className={cx("w-1.5 rounded-sm", attrs[k] > PC_CREATE.base ? "bg-good" : "bg-white/20")} style={{ height: attrs[k] > PC_CREATE.base ? "100%" : attrs[k] === PC_CREATE.base ? "60%" : "42%" }} />
      ))}
    </span>
  );
}
const ORIGIN_ICON: Record<OriginId, (p: { className?: string }) => ReactNode> = { grinder: SwordsIcon, prodigy: TargetIcon, student: MonitorIcon, creator: ChatIcon };
function originPerks(C: PlayerCopy, id: OriginId): string[] {
  const P = C.SELF.create.perks;
  const o = ORIGINS[id];
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  return [
    ...(o.mmr ? [P.mmr(o.mmr)] : []),
    ...Object.entries(o.stat ?? {}).map(([k, v]) => P.stat(C.ATTR[k as StatKey], num(C, v ?? 0))),
    ...(o.fans ? [P.fans(o.fans)] : []),
    ...(o.ranked ? [P.ranked(pct(o.ranked))] : []),
    ...(o.mech ? [P.mech(pct(o.mech))] : []),
    ...(o.replay ? [P.replay(pct(o.replay))] : []),
    ...(o.content ? [P.content(pct(o.content))] : []),
  ];
}
const any = <T,>(l: readonly T[]): T => l[Math.floor(Math.random() * l.length)];

function NewCareer({ C, onStart, onBack }: { C: PlayerCopy; onStart: (d: Draft, diff: PcDifficulty) => void; onBack?: () => void }) {
  const T = C.SELF.create;
  const field = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [short, setShort] = useState(false);
  const [region, setRegion] = useState<Region>("SAM");
  const [country, setCountry] = useState("BR");
  const [color, setColor] = useState(COLORS[0]);
  const [archetype, setArchetype] = useState<ArchetypeId>("mechanical");
  const [origin, setOrigin] = useState<OriginId>("grinder");
  const [diff, setDiff] = useState<PcDifficulty>("normal");
  const phone = usePhoneView(["who", "play"] as const);

  const attrs = startAttrs(archetype);
  for (const [k, v] of Object.entries(ORIGINS[origin].stat ?? {})) attrs[k as StatKey] += v ?? 0;
  const draft: Draft = { name, country, region, color, archetype, origin, attrs };

  const surprise = () => {
    sfx.reroll();
    if (!nameOk(name)) setName(any(NAMES));
    setShort(false);
    setArchetype(any(ARCHES));
    setOrigin(any(ORIGIN_IDS));
    setColor(any(COLORS));
  };
  const start = () => {
    if (nameOk(name)) return onStart(draft, diff);
    setShort(true);
    field.current?.focus();
    field.current?.scrollIntoView({ block: "center" });
  };

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <PageTitle title={C.CREATE.title} className="sm:!mb-2" />
          <p className="text-[17px] text-sub max-sm:text-[15px]">{C.CREATE.lead}</p>
        </div>
        {onBack ? (
          <Button variant="ghost" onClick={onBack}>
            {C.CREATE.back}
          </Button>
        ) : null}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[23.5rem_minmax(0,1fr)]">
        <Preview
          C={C}
          d={draft}
          short={short}
          input={field}
          onName={(v) => {
            setName(v.slice(0, PC_CREATE.nameMax));
            if (short) setShort(!nameOk(v));
          }}
          actions={
            <div className="mt-3 hidden gap-2 lg:grid">
              <Button variant="primary" size="lg" full className="min-h-14 !text-[1.125rem]" onClick={start}>
                {C.CREATE.start}
              </Button>
              <Button variant="ghost" full onClick={surprise}>
                {C.CREATE.quick}
              </Button>
            </div>
          }
        />
        <div className="min-w-0 space-y-4">
          <PhoneTabs keepScroll label={C.CREATE.title} value={phone.view} onChange={phone.setView} items={(["who", "play"] as const).map((x) => ({ value: x, label: C.PHONE[x] }))} />
          <section className={cx("panel space-y-5 p-4 max-sm:space-y-3 sm:p-5", phone.only("who"))}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <span className="mb-2 block text-[15px] font-semibold text-sub">{C.CREATE.country}</span>
                <CountrySelect
                  label={C.CREATE.country}
                  value={country}
                  onChange={(c) => {
                    setCountry(c);
                    setRegion(regionForCountry(c) ?? region);
                  }}
                />
              </div>
              <Group label={C.CREATE.color} hint={T.colorHint} className="grid grid-cols-8 gap-1.5 sm:gap-2">
                {COLORS.map((c) => (
                  <button key={c} type="button" role="radio" aria-checked={color === c} aria-label={c} onClick={() => (sfx.click(), setColor(c))} className={cx("h-11 !min-w-0 rounded-lg", color === c && "outline outline-2 outline-offset-[3px] outline-ink")} style={{ background: c }} />
                ))}
              </Group>
            </div>
            <Group label={C.CREATE.region} className="grid grid-cols-7 gap-1 max-[374px]:grid-cols-4 sm:gap-2">
              {REGIONS_PC.map((r) => (
                <button
                  key={r}
                  type="button"
                  role="radio"
                  aria-checked={region === r}
                  onClick={() => {
                    sfx.click();
                    setRegion(r);
                  }}
                  className={cx(cell(region === r), "!px-0 text-center max-sm:!text-[13px] max-[374px]:!text-xs sm:!px-1")}
                >
                  {r}
                </button>
              ))}
            </Group>
          </section>

          <section className={cx("panel p-4 sm:p-5", phone.only("play"))}>
            <Group title label={C.CREATE.archetype} hint={T.archHint(PC_CREATE.archetypeUp + PC_CREATE.archetypeDown)} className="grid grid-cols-2 gap-2 lg:grid-cols-3">
              {ARCHES.map((a) => (
                <button key={a} type="button" role="radio" aria-checked={archetype === a} onClick={() => (sfx.pick(), setArchetype(a))} className={cx("rounded-lg px-3.5 py-3 text-left transition-colors", archetype === a ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-[17px] font-semibold leading-tight text-ink">{C.ARCH[a].n}</span>
                    <Shape a={a} />
                  </span>
                  {ARCHETYPE_STATS[a].length ? <Perks list={ARCHETYPE_STATS[a].map((k) => C.ATTR[k])} /> : <span className="mt-2 block text-[13px] leading-6 text-sub">{T.even}</span>}
                </button>
              ))}
            </Group>
          </section>

          <section className={cx("panel p-4 sm:p-5", phone.only("play"))}>
            <Group title label={C.CREATE.origin} className="grid gap-2 sm:grid-cols-2">
              {ORIGIN_IDS.map((o) => {
                const Icon = ORIGIN_ICON[o];
                return (
                  <button key={o} type="button" role="radio" aria-checked={origin === o} onClick={() => (sfx.click(), setOrigin(o))} className={cx("flex gap-3 rounded-lg px-3.5 py-3 text-left transition-colors", origin === o ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-ink">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[17px] font-semibold leading-tight text-ink">{C.ORIGIN[o].n}</span>
                      <Perks list={originPerks(C, o)} />
                    </span>
                  </button>
                );
              })}
            </Group>
          </section>

          <section className={cx("panel p-4 sm:p-5", phone.only("who"))}>
            <Group title label={C.CREATE.difficulty} className="grid grid-cols-3 gap-2">
              {DIFFS.map((d) => (
                <button key={d} type="button" role="radio" aria-checked={diff === d} onClick={() => (sfx.click(), setDiff(d))} className={cx(cell(diff === d), "max-[374px]:!px-0 max-[374px]:!text-[13px]")}>
                  {C.DIFF[d].n}
                </button>
              ))}
            </Group>
            <p className="mt-2.5 text-[15px] text-sub">{C.DIFF[diff].d}</p>
          </section>
        </div>
      </div>
      <div className="action-dock mt-4 flex gap-2 lg:hidden">
        <Button size="lg" className="flex-1 !px-2 !text-[15px]" onClick={surprise}>
          {C.CREATE.quick}
        </Button>
        <Button variant="primary" size="lg" className="flex-[1.45] !px-2 !text-[15px]" onClick={start}>
          {C.CREATE.start}
        </Button>
      </div>
    </div>
  );
}

export function CreateScreen() {
  const C = usePlayerCopy();
  const slots = usePlayerStore((s) => s.slots);
  const taken = slots.some(Boolean);
  const [slot, setSlot] = useState<number | null>(taken ? null : 0);
  if (slot !== null) {
    return (
      <NewCareer
        C={C}
        onBack={taken ? () => setSlot(null) : undefined}
        onStart={(d, diff) => {
          sfx.start();
          playerActions.create(slot, { name: cleanName(d.name), country: d.country, region: d.region, archetype: d.archetype, origin: d.origin, color: d.color, diff, mentor: null });
        }}
      />
    );
  }
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <PageTitle title={C.CREATE.slots} />
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: PLAYER_SLOTS }, (_, i) => (
          <SlotCard
            key={i}
            C={C}
            save={slots[i]}
            slot={i}
            onNew={() => {
              sfx.click();
              setSlot(i);
              window.scrollTo(0, 0);
            }}
          />
        ))}
      </div>
    </div>
  );
}
