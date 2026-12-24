"use client";

/** Player Career: the three careers, and day one of a new one. */

import { useMemo, useState } from "react";
import { ORIGINS, PC_CREATE, REGIONS_PC, type OriginId } from "@/config/playerCareer";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { cleanName, nameOk } from "@/engine/player/create";
import { ARCHETYPE_STATS, startAttrs } from "@/engine/player/growth";
import { buildScene } from "@/engine/player/scene";
import type { ArchetypeId, PcDifficulty, PlayerSave, Region, StatKey } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { PageTitle } from "@/components/ui/PageTitle";
import { Tabs } from "@/components/ui/Tabs";
import { CloseIcon } from "@/components/ui/icons";
import { useSettings } from "@/store/settingsStore";
import { PLAYER_SLOTS, playerActions, usePlayerStore } from "@/store/playerStore";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { Slab } from "./Rail";
import { Choice, PlayerCard, TeamMark } from "./shared";

const COUNTRIES: Record<Region, readonly string[]> = {
  NA: ["US", "CA", "MX", "PR"],
  EU: ["FR", "GB", "DE", "ES", "NL", "BE", "IT", "PT", "SE", "NO", "DK", "FI", "PL", "CZ", "AT", "CH", "IE", "IS"],
  SAM: ["BR", "AR", "CL"],
  MENA: ["SA", "MA"],
  OCE: ["AU", "NZ"],
  APAC: ["JP", "SG", "MY", "TH", "ID"],
  SSA: ["ZA"],
};
const COLORS = ["#ff6a1a", "#3b82f6", "#34d399", "#f43f5e", "#a78bfa", "#facc15", "#67c5fb", "#e9eef8"];
const ARCHES = Object.keys(ARCHETYPE_STATS) as ArchetypeId[];
const ORIGIN_IDS = Object.keys(ORIGINS) as OriginId[];
const DIFFS: readonly PcDifficulty[] = ["easy", "normal", "hard"];
const NAMES = ["Vortz", "kaidan", "Nyx", "Rayo", "zeph", "Miro", "Tavi", "Lumen", "dash9", "Orbit", "Kest", "Juno"];

function useCountryNames(): (code: string) => string {
  const lang = useSettings((s) => s.lang);
  return useMemo(() => {
    let names: Intl.DisplayNames | null = null;
    try {
      names = new Intl.DisplayNames([lang === "pt" ? "pt-BR" : lang], { type: "region" });
    } catch {
      names = null;
    }
    return (code) => names?.of(code) ?? code;
  }, [lang]);
}

function SlotCard({ C, save, slot, onNew }: { C: PlayerCopy; save: PlayerSave | null; slot: number; onNew: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!save) {
    return (
      <button type="button" onClick={onNew} className="flex min-h-36 w-full items-center justify-center rounded-xl border border-dashed border-line-strong p-4 text-[17px] font-semibold text-sub transition-colors hover:bg-white/[0.04] hover:text-ink">
        {C.CREATE.empty}
      </button>
    );
  }
  const { me, clock } = save;
  return (
    <div className="panel p-4">
      <div className="flex items-center gap-3">
        <Slab s={save} className="size-12 text-2xl" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[17px] font-semibold text-ink">
            <span className="truncate">{me.name}</span>
            <CountryChip code={me.country} />
          </div>
          <div className="mt-0.5 truncate text-[15px] text-sub">{save.retired ? C.CREATE.retired : C.CREATE.line(seasonLabel(clock.s), ageAt(clock.s))}</div>
        </div>
        {save.team ? <TeamMark id={save.team.org} name={save.team.name} size="sm" /> : null}
      </div>
      <div className="mt-2 truncate text-[15px] text-sub">{C.CHAPTER.list[save.path.ch - 1].n}</div>
      <div className="mt-3 flex items-center gap-2">
        <Button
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
    </div>
  );
}

function Group({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div>
      <h2 className="mb-2.5 text-[15px] font-semibold text-ink">{label}</h2>
      <div role="radiogroup" aria-label={label} className={className}>
        {children}
      </div>
    </div>
  );
}

const cell = (on: boolean) => cx("min-h-11 rounded-lg px-3 text-[15px] font-semibold transition-colors", on ? "picked text-ink" : "bg-white/[0.04] text-sub hover:bg-white/[0.07] hover:text-ink");

export function CreateScreen() {
  const C = usePlayerCopy();
  const slots = usePlayerStore((s) => s.slots);
  const nameOf = useCountryNames();
  const [slot, setSlot] = useState<number | null>(slots.some(Boolean) ? null : 0);
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [region, setRegion] = useState<Region>("SAM");
  const [country, setCountry] = useState("BR");
  const [color, setColor] = useState(COLORS[0]);
  const [archetype, setArchetype] = useState<ArchetypeId>("mechanical");
  const [origin, setOrigin] = useState<OriginId>("grinder");
  const [diff, setDiff] = useState<PcDifficulty>("normal");
  const [dream, setDream] = useState<string | null>(null);
  // The clubs of RLCS X are the same in every career: any seed names them.
  const clubs = useMemo(() => Object.values(buildScene(1).orgs).filter((o) => o.real), []);

  if (slot === null) {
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
                setStep(0);
                setSlot(i);
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  const attrs = startAttrs(archetype);
  for (const [k, v] of Object.entries(ORIGINS[origin].stat ?? {})) attrs[k as StatKey] += v ?? 0;
  const ok = nameOk(name);
  const last = step === 2;
  const local = clubs.filter((o) => o.r === region);
  const surprise = () => {
    const pick = <T,>(l: readonly T[]): T => l[Math.floor(Math.random() * l.length)];
    sfx.reroll();
    if (!ok) setName(pick(NAMES));
    setArchetype(pick(ARCHES));
    setOrigin(pick(ORIGIN_IDS));
    setColor(pick(COLORS));
    setStep(2);
  };
  const start = () => {
    sfx.start();
    playerActions.create(slot, { name: cleanName(name), country, region, archetype, origin, color, diff, mentor: null, dream });
  };
  const move = (i: number) => {
    setStep(i);
    window.scrollTo(0, 0);
  };

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <PageTitle title={C.CREATE.title} className="sm:!mb-3" />
      <p className="mb-5 text-[17px] text-sub">{C.CREATE.lead}</p>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <section className="panel min-w-0 p-4 sm:p-6">
          <Tabs label={C.CREATE.title} items={C.CREATE.steps.map((t, i) => ({ value: String(i), label: t, disabled: i > 0 && !ok }))} value={String(step)} onChange={(v) => move(Number(v))} />
          <div className="mt-5 space-y-6">
            {step === 0 ? (
              <>
                <label className="block">
                  <span className="mb-2.5 block text-[15px] font-semibold text-ink">{C.CREATE.name}</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value.slice(0, PC_CREATE.nameMax))}
                    placeholder={C.CREATE.namePlaceholder}
                    maxLength={PC_CREATE.nameMax}
                    autoComplete="off"
                    spellCheck={false}
                    className="display min-h-12 w-full max-w-md rounded-lg border border-line-strong bg-raised px-3.5 text-xl font-semibold text-ink placeholder:text-faint focus:border-blue focus:outline-none"
                  />
                </label>
                <Group label={C.CREATE.region} className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {REGIONS_PC.map((r) => (
                    <button
                      key={r}
                      type="button"
                      role="radio"
                      aria-checked={region === r}
                      onClick={() => {
                        setRegion(r);
                        setCountry(COUNTRIES[r][0]);
                      }}
                      className={cell(region === r)}
                    >
                      {r}
                    </button>
                  ))}
                </Group>
                <Group label={C.CREATE.country} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {COUNTRIES[region].map((c) => (
                    <button key={c} type="button" role="radio" aria-checked={country === c} onClick={() => setCountry(c)} className={cx(cell(country === c), "flex items-center gap-2.5 text-left")}>
                      <CountryChip code={c} />
                      <span className="truncate">{nameOf(c)}</span>
                    </button>
                  ))}
                </Group>
                <Group label={C.CREATE.color} className="flex flex-wrap gap-2">
                  {COLORS.map((c) => (
                    <button key={c} type="button" role="radio" aria-checked={color === c} aria-label={c} onClick={() => setColor(c)} className={cx("size-11 rounded-lg", color === c && "outline outline-2 outline-offset-2 outline-ink")} style={{ background: c }} />
                  ))}
                </Group>
              </>
            ) : step === 1 ? (
              <>
                <Group label={C.CREATE.archetype} className="grid gap-2 sm:grid-cols-2">
                  {ARCHES.map((a) => (
                    <Choice key={a} on={archetype === a} onClick={() => (sfx.click(), setArchetype(a))} title={C.ARCH[a].n} desc={C.ARCH[a].d} />
                  ))}
                </Group>
                <Group label={C.CREATE.origin} className="grid gap-2 sm:grid-cols-2">
                  {ORIGIN_IDS.map((o) => (
                    <Choice key={o} on={origin === o} onClick={() => (sfx.click(), setOrigin(o))} title={C.ORIGIN[o].n} desc={C.ORIGIN[o].d} />
                  ))}
                </Group>
              </>
            ) : (
              <>
                <Group label={C.CREATE.difficulty} className="grid gap-2 sm:grid-cols-3">
                  {DIFFS.map((d) => (
                    <Choice key={d} on={diff === d} onClick={() => (sfx.click(), setDiff(d))} title={C.DIFF[d].n} desc={C.DIFF[d].d} />
                  ))}
                </Group>
                <Group label={C.CREATE.dream} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  <button type="button" role="radio" aria-checked={dream === null} onClick={() => setDream(null)} className={cx(cell(dream === null), "text-left")}>
                    {C.CREATE.dreamNone}
                  </button>
                  {local.map((o) => (
                    <button key={o.ref} type="button" role="radio" aria-checked={dream === o.ref} onClick={() => (sfx.pick(), setDream(o.ref))} className={cx(cell(dream === o.ref), "flex items-center gap-2.5 text-left")}>
                      <TeamMark id={o.ref} name={o.n} size="xs" />
                      <span className="truncate">{o.n}</span>
                    </button>
                  ))}
                </Group>
              </>
            )}
          </div>
          <div className="action-dock mt-6 flex flex-wrap items-center gap-2">
            {step > 0 || slots.some(Boolean) ? (
              <Button variant="ghost" size="lg" onClick={() => (step > 0 ? move(step - 1) : setSlot(null))}>
                {C.CREATE.back}
              </Button>
            ) : null}
            {last ? null : (
              <Button size="lg" onClick={surprise} className="max-sm:flex-1">
                {C.CREATE.quick}
              </Button>
            )}
            <Button variant="primary" size="lg" disabled={!ok} onClick={last ? start : () => move(step + 1)} className="ml-auto max-sm:ml-0 max-sm:flex-1">
              {last ? C.CREATE.start : C.CREATE.next}
            </Button>
          </div>
        </section>
        <aside className="hidden lg:block">
          <PlayerCard C={C} me={{ name: cleanName(name) || C.CREATE.name, country, region, archetype, color, attrs }} foot={C.CREATE.line(seasonLabel(0), ageAt(0))} />
        </aside>
      </div>
    </div>
  );
}
