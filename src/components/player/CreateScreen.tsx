"use client";

/** Player Career: the three careers, and day one of a new one. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useMemo, useRef, useState } from "react";
import { ORIGINS, PC_CREATE, REGIONS_PC, type OriginId } from "@/config/playerCareer";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { cleanName, nameOk } from "@/engine/player/create";
import { ARCHETYPE_STATS, startAttrs } from "@/engine/player/growth";
import { buildScene } from "@/engine/player/scene";
import type { ArchetypeId, PcDifficulty, PlayerSave, Region, StatKey } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { PageTitle } from "@/components/ui/PageTitle";
import { CloseIcon } from "@/components/ui/icons";
import { PLAYER_SLOTS, playerActions, usePlayerStore } from "@/store/playerStore";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { Preview, type Draft } from "./create/Preview";
import { CarStill } from "./garage/CarStage";
import { useCountryNames } from "./profile/country";
import { Choice, TeamMark, colorOf, ovrText } from "./shared";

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
const any = <T,>(l: readonly T[]): T => l[Math.floor(Math.random() * l.length)];

function NewCareer({ C, onStart, onBack }: { C: PlayerCopy; onStart: (d: Draft, diff: PcDifficulty, dream: string | null) => void; onBack?: () => void }) {
  const T = C.SELF.create;
  const nameOf = useCountryNames();
  const field = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [short, setShort] = useState(false);
  const [region, setRegion] = useState<Region>("SAM");
  const [country, setCountry] = useState("BR");
  const [color, setColor] = useState(COLORS[0]);
  const [archetype, setArchetype] = useState<ArchetypeId>("mechanical");
  const [origin, setOrigin] = useState<OriginId>("grinder");
  const [diff, setDiff] = useState<PcDifficulty>("normal");
  const [dream, setDream] = useState<string | null>(null);
  // The clubs of RLCS X are the same in every career: any seed names them.
  const clubs = useMemo(() => Object.values(buildScene(1).orgs).filter((o) => o.real), []);
  const local = clubs.filter((o) => o.r === region);
  const phone = usePhoneView(["who", "play", "goal"] as const);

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
    setDream(any(local)?.ref ?? null);
  };
  const start = () => {
    if (nameOk(name)) return onStart(draft, diff, dream);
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
          onStart={start}
          onSurprise={surprise}
        />
        <div className="min-w-0 space-y-4">
          <PhoneTabs keepScroll label={C.CREATE.title} value={phone.view} onChange={phone.setView} items={(["who", "play", "goal"] as const).map((x) => ({ value: x, label: C.PHONE[x] }))} />
          <section className={cx("panel space-y-5 p-4 max-sm:space-y-3 sm:p-5", phone.only("who"))}>
            <Group label={C.CREATE.region} className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {REGIONS_PC.map((r) => (
                <button
                  key={r}
                  type="button"
                  role="radio"
                  aria-checked={region === r}
                  onClick={() => {
                    sfx.click();
                    setRegion(r);
                    setCountry(COUNTRIES[r][0]);
                    setDream(null);
                  }}
                  className={cx(cell(region === r), "!px-1 text-center")}
                >
                  {r}
                </button>
              ))}
            </Group>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[15px] font-semibold text-sub">{C.CREATE.country}</span>
                <select className="min-h-11 w-full rounded-lg border border-line-strong bg-raised px-3 text-[15px] font-semibold text-ink" value={country} onChange={(e) => setCountry(e.target.value)}>
                  {COUNTRIES[region].map((c) => (
                    <option key={c} value={c}>
                      {nameOf(c)}
                    </option>
                  ))}
                </select>
              </label>
              <Group label={C.CREATE.color} hint={T.colorHint} className="grid grid-cols-8 gap-1.5 sm:gap-2">
                {COLORS.map((c) => (
                  <button key={c} type="button" role="radio" aria-checked={color === c} aria-label={c} onClick={() => (sfx.click(), setColor(c))} className={cx("h-11 !min-w-0 rounded-lg", color === c && "outline outline-2 outline-offset-[3px] outline-ink")} style={{ background: c }} />
                ))}
              </Group>
            </div>
          </section>

          <section className={cx("panel p-4 sm:p-5", phone.only("play"))}>
            <Group title label={C.CREATE.archetype} className="grid grid-cols-2 gap-2 lg:grid-cols-3">
              {ARCHES.map((a) => (
                <button key={a} type="button" role="radio" aria-checked={archetype === a} onClick={() => (sfx.pick(), setArchetype(a))} className={cx("rounded-lg px-3.5 py-3 text-left transition-colors", archetype === a ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
                  <span className="block text-[17px] font-semibold leading-tight text-ink">{C.ARCH[a].n}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-sub">{ARCHETYPE_STATS[a].length ? ARCHETYPE_STATS[a].map((k) => C.ATTR[k]).join(", ") : T.even}</span>
                </button>
              ))}
            </Group>
          </section>

          <section className={cx("panel p-4 sm:p-5", phone.only("play"))}>
            <Group title label={C.CREATE.origin} className="grid gap-2 sm:grid-cols-2">
              {ORIGIN_IDS.map((o) => (
                <Choice key={o} on={origin === o} onClick={() => (sfx.click(), setOrigin(o))} title={C.ORIGIN[o].n} desc={C.ORIGIN[o].d} />
              ))}
            </Group>
          </section>

          <section className={cx("panel p-4 sm:p-5", phone.only("goal"))}>
            <Group title label={C.CREATE.difficulty} className="grid grid-cols-3 gap-2">
              {DIFFS.map((d) => (
                <button key={d} type="button" role="radio" aria-checked={diff === d} onClick={() => (sfx.click(), setDiff(d))} className={cell(diff === d)}>
                  {C.DIFF[d].n}
                </button>
              ))}
            </Group>
            <p className="mt-2.5 text-[15px] text-sub">{C.DIFF[diff].d}</p>
          </section>

          <section className={cx("panel p-4 sm:p-5", phone.only("goal"))}>
            <Group title label={C.CREATE.dream} hint={T.dreamHint} className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {local.map((o) => (
                <button key={o.ref} type="button" role="radio" aria-checked={dream === o.ref} onClick={() => (sfx.pick(), setDream(dream === o.ref ? null : o.ref))} className={cx("flex flex-col items-center gap-2 rounded-xl px-1.5 py-3 text-center transition-colors", dream === o.ref ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
                  <TeamMark id={o.ref} name={o.n} size="lg" />
                  <span className="w-full truncate text-[13px] font-semibold text-ink">{o.n}</span>
                </button>
              ))}
            </Group>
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
        onStart={(d, diff, dream) => {
          sfx.start();
          playerActions.create(slot, { name: cleanName(d.name), country: d.country, region: d.region, archetype: d.archetype, origin: d.origin, color: d.color, diff, mentor: null, dream });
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
