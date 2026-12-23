"use client";

/** Player Career: the three careers, and day one of a new one. */

import { useMemo, useState } from "react";
import { ORIGINS, PC_CREATE, REGIONS_PC, type OriginId } from "@/config/playerCareer";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { cleanName, nameOk } from "@/engine/player/create";
import { ARCHETYPE_STATS, overallOf, startAttrs } from "@/engine/player/growth";
import type { ArchetypeId, PcDifficulty, PlayerSave, Region, StatKey } from "@/engine/player/types";
import { Badge, CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { SectionTitle } from "@/components/ui/Panel";
import { CloseIcon } from "@/components/ui/icons";
import { useSettings } from "@/store/settingsStore";
import { useProfileStore } from "@/store/profileStore";
import { PLAYER_SLOTS, playerActions, usePlayerStore } from "@/store/playerStore";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { MentorPicker, mentorChoices } from "./Mentor";
import { PlayerCard, TeamMark } from "./shared";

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
      <button type="button" onClick={onNew} className="panel flex min-h-28 w-full flex-col items-start justify-center p-4 text-left transition-colors hover:border-line-strong">
        <span className="display text-lg font-semibold text-ink">{C.CREATE.empty}</span>
        <span className="mt-1 text-xs text-faint">{C.CREATE.lead}</span>
      </button>
    );
  }
  const { me, clock } = save;
  return (
    <div className="panel relative p-4">
      <div className="flex items-center gap-3">
        <div className="display text-3xl font-bold tabular-nums leading-none text-ink">{Math.floor(overallOf(me.attrs))}</div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <CountryChip code={me.country} />
            <span className="display truncate text-lg font-semibold text-ink">{me.name}</span>
          </div>
          <div className="mt-0.5 truncate text-xs text-sub">{save.retired ? C.CREATE.retired : C.CREATE.line(seasonLabel(clock.s), ageAt(clock.s))}</div>
        </div>
        {save.team ? <TeamMark id={save.team.org} name={save.team.name} size="sm" /> : null}
      </div>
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
          <CloseIcon className="h-4 w-4" />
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
        <p className="text-sm text-sub">{C.CREATE.removeAsk(me.name)}</p>
      </Modal>
    </div>
  );
}

function Pick({ on, onClick, title, desc, tag }: { on: boolean; onClick: () => void; title: string; desc?: string; tag?: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={() => {
        sfx.click();
        onClick();
      }}
      className={cx("panel flex h-full w-full flex-col items-start p-3.5 text-left transition-colors", on ? "!border-orange" : "hover:border-line-strong")}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="display text-base font-semibold text-ink">{title}</span>
        {tag ? <Badge>{tag}</Badge> : null}
      </span>
      {desc ? <span className="mt-1 block text-xs leading-snug text-sub">{desc}</span> : null}
    </button>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => <div className="kicker mb-2">{children}</div>;

export function CreateScreen() {
  const C = usePlayerCopy();
  const slots = usePlayerStore((s) => s.slots);
  const unlocked = useProfileStore((s) => s.unlockedSpecials);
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
  const [mentor, setMentor] = useState<string | null>(null);

  if (slot === null) {
    return (
      <div className="px-3 pt-4 md:px-0 md:pt-0">
        <SectionTitle as="h1" title={C.CREATE.title} kicker={C.CREATE.lead} />
        <h2 className="card-title mt-6">{C.CREATE.slots}</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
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
    playerActions.create(slot, { name: cleanName(name), country, region, archetype, origin, color, diff, mentor });
  };

  return (
    <div className="px-3 pt-4 md:px-0 md:pt-0">
      <SectionTitle as="h1" title={C.CREATE.title} kicker={C.CREATE.lead} />
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="min-w-0">
          <ol className="flex gap-5 border-b border-line" aria-label={C.CREATE.title}>
            {C.CREATE.steps.map((t, i) => (
              <li key={t}>
                <button
                  type="button"
                  disabled={i > 0 && !ok}
                  aria-current={i === step ? "step" : undefined}
                  onClick={() => setStep(i)}
                  className={cx(
                    "display min-h-11 border-b-2 text-sm font-semibold uppercase tracking-[0.05em] disabled:opacity-40",
                    i === step ? "border-orange text-ink" : "border-transparent text-sub hover:text-ink",
                  )}
                >
                  {t}
                </button>
              </li>
            ))}
          </ol>

          {step === 0 ? (
            <div className="mt-5 space-y-6">
              <label className="block">
                <Label>{C.CREATE.name}</Label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, PC_CREATE.nameMax))}
                  placeholder={C.CREATE.namePlaceholder}
                  maxLength={PC_CREATE.nameMax}
                  autoComplete="off"
                  spellCheck={false}
                  className="display min-h-12 w-full max-w-md rounded-lg border border-line-strong bg-surface px-3.5 text-xl font-semibold text-ink placeholder:text-faint focus:border-blue focus:outline-none"
                />
              </label>
              <div>
                <Label>{C.CREATE.region}</Label>
                <div role="radiogroup" aria-label={C.CREATE.region} className="grid grid-cols-4 gap-2 sm:grid-cols-7">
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
                      className={cx("display min-h-11 rounded-lg border bg-surface text-sm font-semibold", region === r ? "border-orange text-ink" : "border-line text-sub hover:border-line-strong")}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label>{C.CREATE.country}</Label>
                <div role="radiogroup" aria-label={C.CREATE.country} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {COUNTRIES[region].map((c) => (
                    <button
                      key={c}
                      type="button"
                      role="radio"
                      aria-checked={country === c}
                      onClick={() => setCountry(c)}
                      className={cx("flex min-h-11 items-center gap-2 rounded-lg border bg-surface px-3 text-left text-sm", country === c ? "border-orange text-ink" : "border-line text-sub hover:border-line-strong")}
                    >
                      <CountryChip code={c} />
                      <span className="truncate">{nameOf(c)}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label>{C.CREATE.color}</Label>
                <div role="radiogroup" aria-label={C.CREATE.color} className="flex flex-wrap gap-2">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      role="radio"
                      aria-checked={color === c}
                      aria-label={c}
                      onClick={() => setColor(c)}
                      className={cx("h-11 w-11 rounded-lg border-2", color === c ? "border-ink" : "border-transparent")}
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="mt-5 space-y-6">
              <div>
                <Label>{C.CREATE.archetype}</Label>
                <div role="radiogroup" aria-label={C.CREATE.archetype} className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {ARCHES.map((a) => (
                    <Pick key={a} on={archetype === a} onClick={() => setArchetype(a)} title={C.ARCH[a].n} desc={C.ARCH[a].d} />
                  ))}
                </div>
              </div>
              <div>
                <Label>{C.CREATE.origin}</Label>
                <div role="radiogroup" aria-label={C.CREATE.origin} className="grid gap-2 sm:grid-cols-2">
                  {ORIGIN_IDS.map((o) => (
                    <Pick key={o} on={origin === o} onClick={() => setOrigin(o)} title={C.ORIGIN[o].n} desc={C.ORIGIN[o].d} />
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {last ? (
            <div className="mt-5 space-y-6">
              <div>
                <Label>{C.CREATE.difficulty}</Label>
                <div role="radiogroup" aria-label={C.CREATE.difficulty} className="grid gap-2 sm:grid-cols-3">
                  {DIFFS.map((d) => (
                    <Pick key={d} on={diff === d} onClick={() => setDiff(d)} title={C.DIFF[d].n} desc={C.DIFF[d].d} />
                  ))}
                </div>
              </div>
              {mentorChoices(unlocked).length ? (
                <div>
                  <Label>{C.CREATE.mentor}</Label>
                  <MentorPicker C={C} value={mentor} onPick={setMentor} unlocked={unlocked} />
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="action-dock mt-6 flex flex-wrap items-center gap-2">
            <Button
              variant="ghost"
              onClick={() => (step > 0 ? setStep(step - 1) : slots.some(Boolean) ? setSlot(null) : undefined)}
              className={step === 0 && !slots.some(Boolean) ? "hidden" : ""}
            >
              {C.CREATE.back}
            </Button>
            {last ? null : (
              <Button onClick={surprise} className="max-sm:flex-1">
                {C.CREATE.quick}
              </Button>
            )}
            <Button variant="primary" size="lg" disabled={!ok} onClick={last ? start : () => setStep(step + 1)} className="ml-auto max-sm:ml-0 max-sm:flex-1">
              {last ? C.CREATE.start : C.CREATE.next}
            </Button>
          </div>
        </div>
        <aside className="hidden lg:block">
          <PlayerCard C={C} me={{ name: cleanName(name) || C.CREATE.name, country, region, archetype, color, attrs }} foot={`${seasonLabel(0)}, ${C.UI.age(13)}`} />
        </aside>
      </div>
    </div>
  );
}
