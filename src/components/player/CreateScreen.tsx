"use client";

/** Player Career: day one of a new career. The careers themselves are on `/career/saves`, with the manager's. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ORIGINS, PC_CREATE, REGIONS_PC, STATS, type OriginId } from "@/config/playerCareer";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import { cleanName, nameOk } from "@/engine/player/create";
import { ARCHETYPE_STATS, startAttrs } from "@/engine/player/growth";
import type { ArchetypeId, PcDifficulty, Region, StatKey } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { PageTitle } from "@/components/ui/PageTitle";
import { ChatIcon, MonitorIcon, SwordsIcon, TargetIcon } from "@/components/ui/icons";
import { CountrySelect } from "@/components/career/wizard/CountrySelect";
import { regionForCountry } from "@/components/career/wizard/countries";
import { playerActions, usePlayerStore } from "@/store/playerStore";
import { askedNewPlayer, newPlayerSeen } from "@/lib/openCareer";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { Preview, type Draft } from "./create/Preview";
import { num } from "./shared";
import { freePlace } from "@/lib/homeCareers";
import { randomSeed } from "@/lib/rng";
import { SAGA } from "@/config/sagas";
import { ageAt } from "@/engine/player/calendar";
import { storyRegions } from "@/engine/sagas";
import { SagaStartScreen } from "@/components/saga/SagaStartScreen";
import { useSagaStart } from "@/components/saga/useSagaStart";

const COLORS = ["#ff6a1a", "#3b82f6", "#34d399", "#f43f5e", "#a78bfa", "#facc15", "#67c5fb", "#e9eef8"];
const ARCHES = Object.keys(ARCHETYPE_STATS) as ArchetypeId[];
const ORIGIN_IDS = Object.keys(ORIGINS) as OriginId[];
const DIFFS: readonly PcDifficulty[] = ["easy", "normal", "hard"];
const NAMES = ["Vortz", "kaidan", "Nyx", "Rayo", "zeph", "Miro", "Tavi", "Lumen", "dash9", "Orbit", "Kest", "Juno"];

/** A question and its answers as one board: hairlines between them, and only the picked one filled. */
function Group({ label, title, hint, children, className }: { label: string; title?: boolean; hint?: string; children: ReactNode; className?: string }) {
  return (
    <div className="min-w-0">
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
const BOARD = "grid gap-px overflow-hidden rounded-xl border border-line bg-line";
const cell = (on: boolean) => cx("min-h-11 text-[15px] transition-colors focus-visible:!-outline-offset-2", on ? "bg-picked font-semibold text-ink" : "bg-surface font-semibold text-sub hover:bg-surface-strong hover:text-ink");

/** The attributes of day one as a small radar, in the shape the big one takes. */
function Shape({ a }: { a: ArchetypeId }) {
  const attrs = startAttrs(a);
  const at = (i: number, r: number) => {
    const w = (i / STATS.length) * Math.PI * 2 - Math.PI / 2;
    return `${(16 + Math.cos(w) * r).toFixed(1)},${(16 + Math.sin(w) * r).toFixed(1)}`;
  };
  const reach = STATS.map((k) => (attrs[k] > PC_CREATE.base ? 14 : attrs[k] === PC_CREATE.base ? 9.5 : 6.5));
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="size-9 shrink-0">
      <polygon points={STATS.map((_, i) => at(i, 14.5)).join(" ")} fill="none" stroke="currentColor" strokeOpacity="0.28" />
      <polygon points={reach.map((r, i) => at(i, r)).join(" ")} fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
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

function NewCareer({ C, late, onStart, onBack, regions }: { /** He starts at 16, already a decent player. */ late: boolean; C: PlayerCopy; onStart: (d: Draft, diff: PcDifficulty) => void; onBack?: () => void; /** Where his story may start; null: anywhere. */ regions: readonly Region[] | null }) {
  const T = C.SELF.create;
  const field = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [short, setShort] = useState(false);
  const [picked, setRegion] = useState<Region>("SAM");
  const region = regions && !regions.includes(picked) ? regions[0] : picked;
  const [country, setCountry] = useState("BR");
  const [color, setColor] = useState(COLORS[0]);
  const [archetype, setArchetype] = useState<ArchetypeId>("mechanical");
  const [origin, setOrigin] = useState<OriginId>("grinder");
  const [diff, setDiff] = useState<PcDifficulty>("normal");
  const phone = usePhoneView(["who", "play"] as const);

  const attrs = startAttrs(archetype);
  for (const [k, v] of Object.entries(ORIGINS[origin].stat ?? {})) attrs[k as StatKey] += v ?? 0;
  if (late) for (const k of STATS) attrs[k] += SAGA.story.lateLift;
  const draft: Draft = { name, country, region, color, archetype, origin, attrs, from: late ? SAGA.story.lateAge - ageAt(0) : 0 };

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
          <p className="text-[17px] text-sub max-sm:text-[15px]">{late ? C.CREATE.leadLate : C.CREATE.lead}</p>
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
              <Button heavy variant="primary" size="lg" full className="min-h-14 !text-[1.125rem]" onClick={start}>
                {C.CREATE.start}
              </Button>
              <Button variant="ghost" full onClick={surprise}>
                {C.CREATE.quick}
              </Button>
            </div>
          }
        />
        <div className="min-w-0">
          <PhoneTabs keepScroll label={C.CREATE.title} value={phone.view} onChange={phone.setView} items={(["who", "play"] as const).map((x) => ({ value: x, label: C.PHONE[x] }))} />
          <div className="panel divide-y divide-line max-sm:mt-3">
            <section className={cx("grid gap-x-6 gap-y-5 p-4 sm:grid-cols-2 sm:p-5", phone.only("who"))}>
              <div className="min-w-0">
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
              <Group label={C.CREATE.color} hint={T.colorHint} className="flex justify-between">
                {COLORS.map((c) => (
                  <button key={c} type="button" role="radio" aria-checked={color === c} aria-label={c} onClick={() => (sfx.click(), setColor(c))} className="grid h-11 !min-w-0 flex-1 place-items-center rounded-lg">
                    <span className={cx("size-7 rounded-full transition-transform", color === c ? "outline outline-2 outline-offset-[3px] outline-ink" : "hover:scale-110")} style={{ background: c }} />
                  </button>
                ))}
              </Group>
              <div className="sm:col-span-2">
                <Group label={C.CREATE.region} className={cx(BOARD, regions ? "grid-cols-4" : "grid-cols-7")}>
                  {(regions ?? REGIONS_PC).map((r) => (
                    <button
                      key={r}
                      type="button"
                      role="radio"
                      aria-checked={region === r}
                      onClick={() => {
                        sfx.click();
                        setRegion(r);
                      }}
                      className={cx(cell(region === r), "!min-w-0 text-center max-sm:!text-[13px] max-[374px]:!text-xs")}
                    >
                      {r}
                    </button>
                  ))}
                </Group>
              </div>
            </section>

            <section className={cx("p-4 sm:p-5", phone.only("play"))}>
              <Group title label={C.CREATE.archetype} hint={T.archHint(PC_CREATE.archetypeUp + PC_CREATE.archetypeDown)} className={cx(BOARD, "grid-cols-2 lg:grid-cols-3")}>
                {ARCHES.map((a) => (
                  <button key={a} type="button" role="radio" aria-checked={archetype === a} onClick={() => (sfx.pick(), setArchetype(a))} className={cx(cell(archetype === a), "flex min-h-[4.5rem] items-center gap-3 px-3.5 py-3 text-left max-sm:gap-2.5 max-sm:px-2.5")}>
                    <Shape a={a} />
                    <span className="min-w-0">
                      <span className="block leading-tight text-ink sm:text-[17px]">{C.ARCH[a].n}</span>
                      <span className="mt-1 block text-[13px] font-normal leading-tight text-sub">{ARCHETYPE_STATS[a].length ? ARCHETYPE_STATS[a].map((k) => C.ATTR[k]).join(", ") : T.even}</span>
                    </span>
                  </button>
                ))}
              </Group>
            </section>

            <section className={cx("p-4 sm:p-5", phone.only("play"))}>
              <Group title label={C.CREATE.origin} className={cx(BOARD, "grid-cols-2 lg:grid-cols-4")}>
                {ORIGIN_IDS.map((o) => {
                  const Icon = ORIGIN_ICON[o];
                  return (
                    <button key={o} type="button" role="radio" aria-checked={origin === o} onClick={() => (sfx.click(), setOrigin(o))} className={cx(cell(origin === o), "flex flex-col p-3.5 text-left max-sm:p-2.5")}>
                      <Icon className="size-6" />
                      <span className="mt-2.5 block leading-tight text-ink">{C.ORIGIN[o].n}</span>
                      <span className="mt-1.5 block text-[13px] font-normal leading-snug text-sub">
                        {originPerks(C, o).map((x) => (
                          <span key={x} className="block">
                            {x}
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </Group>
            </section>

            <section className={cx("p-4 sm:p-5", phone.only("who"))}>
              <Group title label={C.CREATE.difficulty} className={cx(BOARD, "grid-cols-3")}>
                {DIFFS.map((d) => (
                  <button key={d} type="button" role="radio" aria-checked={diff === d} onClick={() => (sfx.click(), setDiff(d))} className={cx(cell(diff === d), "!min-w-0 text-center max-[374px]:!text-[13px]")}>
                    {C.DIFF[d].n}
                  </button>
                ))}
              </Group>
              <p className="mt-2.5 text-[13px] text-sub">{C.DIFF[diff].d}</p>
            </section>
          </div>
        </div>
      </div>
      <div className="action-dock mt-4 flex gap-2 lg:hidden">
        <Button size="lg" className="flex-1 !px-2 !text-[15px]" onClick={surprise}>
          {C.CREATE.quick}
        </Button>
        <Button heavy variant="primary" size="lg" className="flex-[1.45] !px-2 !text-[15px]" onClick={start}>
          {C.CREATE.start}
        </Button>
      </div>
    </div>
  );
}

export function CreateScreen() {
  const C = usePlayerCopy();
  const router = useRouter();
  const slots = usePlayerStore((s) => s.slots);
  const taken = slots.some(Boolean);
  // Sent here to start one (`openNewPlayer`), or with none yet, he is asked nothing first; else his careers are on the shared screen.
  const [slot] = useState<number | null>(() => {
    const free = freePlace(slots);
    return free >= 0 && (!taken || askedNewPlayer()) ? free : null;
  });
  useEffect(() => newPlayerSeen, []);
  useEffect(() => {
    if (slot === null) router.replace("/career/saves");
  }, [slot, router]);
  // What makes this career another one (docs/SAGAS.md): asked first, of whoever has finished one before.
  const [seed] = useState(randomSeed);
  const start = useSagaStart("player", seed);
  const [started, setStarted] = useState(false);
  useEffect(() => playerActions.file(), []);
  const leave = taken ? () => router.push("/career/saves") : undefined;
  if (slot === null) return <div aria-hidden className="min-h-[80svh]" />;
  if (start.ask && !started) return <SagaStartScreen mode="player" start={start} back={C.CREATE.back} onBack={() => router.push(taken ? "/career/saves" : "/career")} onNext={() => (setStarted(true), window.scrollTo({ top: 0 }))} />;
  return (
    <NewCareer
      C={C}
      late={start.ask && start.draft.story === "lateStart"}
      onBack={start.ask ? () => setStarted(false) : leave}
      regions={storyRegions(start.ask ? start.draft.story : undefined)}
      onStart={(d, diff) => {
        sfx.start();
        playerActions.create(slot, { name: cleanName(d.name), country: d.country, region: d.region, archetype: d.archetype, origin: d.origin, color: d.color, diff, mentor: null, ...(start.ask ? { saga: start.draft } : {}) }, seed);
      }}
    />
  );
}
