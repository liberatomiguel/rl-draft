"use client";

/** Player Career: the ten programmes. The one the coach would pick leads, each shows its game, and what is closed says what opens it. */

import { MECHS, PROGRAMS, type ProgramDef, type ProgramId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { mechNow, nextWork } from "@/engine/player/profileView";
import { mechLevel, mechTarget, programKnown, programLevel, programNext, programOpen, programPart, variantNow, variantsOf } from "@/engine/player/programs";
import type { PlayerSave, StatKey } from "@/engine/player/types";
import { blockCost } from "@/engine/player/week";
import { PhoneTabs } from "@/components/ui/PhoneTabs";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ChevronRightIcon, LockIcon, DumbbellIcon, TreeIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { lockText } from "../programLock";
import { InkBar } from "../compete/bits";
import { colorOf, go } from "../shared";
import { DrillArt } from "./DrillArt";
import { TreeMap, TreeStrip } from "./TreeStrip";
import { Field } from "./Field";
import type { Train } from "./useTrain";

/** The grades wear the same colours as at the end of the game (`DrillHost`). */
const GRADE = ["bg-surface-picked text-ink", "bg-blue text-white", "bg-good text-paper-ink", "bg-amber-300 text-paper-ink"];

const statsText = (C: PlayerCopy, p: ProgramDef) =>
  Object.keys(p.stats)
    .map((k) => C.ATTR[k as StatKey])
    .join(", ");

/** How far the next level is, in sessions. */
function toNext(C: PlayerCopy, s: PlayerSave, id: ProgramId): string {
  const next = programNext(s, id);
  return next ? C.SELF.toLevel(next.of - next.at, programLevel(s, id) + 1) : C.SELF.topLevel;
}

/** The level he is on, and the bar to the next one filling up with every session. */
function Level({ C, s, p, long }: { C: PlayerCopy; s: PlayerSave; p: ProgramId; long?: boolean }) {
  const part = programPart(s, p);
  return (
    <span className={cx("block w-full", long && "mt-3")}>
      <span className="flex items-baseline justify-between gap-2 text-[13px] tabular-nums leading-tight text-sub">
        <span className="font-semibold text-ink">{C.SELF.level(programLevel(s, p))}</span>
        {long ? <span>{toNext(C, s, p)}</span> : null}
      </span>
      <span aria-hidden className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/10">
        <span className={cx("block h-full rounded-full", part >= 1 ? "bg-amber-300" : "bg-blue-bright")} style={{ width: `${Math.round(part * 100)}%` }} />
      </span>
    </span>
  );
}

function Lead({ C, s, train, p, k }: { C: PlayerCopy; s: PlayerSave; train: Train; p: ProgramDef; /** What it is for. */ k: StatKey }) {
  const S = C.SELF;
  const c = colorOf(s);
  const known = s.known.prog[p.id];
  const mech = mechTarget(s, p);
  const cost = Math.round(blockCost(s, { a: "train", p: p.id }));
  return (
    <Field c={c} className="sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <DrillArt p={p.id} tone={c.accent} className="aspect-[16/5] w-full sm:order-2 sm:aspect-auto sm:h-full sm:min-h-72" />
      <div className="flex flex-col justify-center p-4 sm:p-6">
        <h2 className="display text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{C.PROGRAM[p.id].n}</h2>
        <p className="mt-2 text-[15px] leading-snug">{S.needs(C.ATTR[k])}</p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-semibold">
          <span>{statsText(C, p)}</span>
          {mech ? <span>{S.practises(C.MECH[mech].n)}</span> : null}
        </p>
        {known ? (
          <div className="mt-3">
            <p className="flex items-baseline justify-between gap-4 text-[15px] tabular-nums">
              <span className="font-semibold">{S.level(programLevel(s, p.id))}</span>
              <span className="text-[13px]">{toNext(C, s, p.id)}</span>
            </p>
            <InkBar value={programPart(s, p.id)} label={S.level(programLevel(s, p.id))} className="mt-1.5" />
          </div>
        ) : null}
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
          {known ? (
            <>
              {variantsOf(s, p.id) > 1 ? <span>{C.LAB.today(C.LAB.variant[p.drill][variantNow(s, p.id)])}</span> : null}
              <span>{S.grade(C.DRILL.grade[known.best])}</span>
            </>
          ) : (
            <span>{S.freshNote}</span>
          )}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2 max-sm:mt-3">
          {train.lock ? (
            <p className="text-[15px] font-semibold">{train.lock}</p>
          ) : (
            <>
              <button type="button" className="club-button max-sm:w-full max-sm:!justify-between sm:min-w-40" onClick={() => train.open(p.id)}>
                {S.trainIn(C.PROGRAM[p.id].n)}
                <span className="font-sans text-[13px] font-semibold tabular-nums sm:hidden">{C.DAY.cost(-cost)}</span>
              </button>
              <span className="px-2 text-[15px] tabular-nums max-sm:hidden">{C.ARENA.cost(cost)}</span>
            </>
          )}
        </div>
      </div>
    </Field>
  );
}

function Card({ C, s, train, p, tone }: { C: PlayerCopy; s: PlayerSave; train: Train; p: ProgramDef; tone: string }) {
  const S = C.SELF;
  const known = s.known.prog[p.id];
  return (
    <button type="button" disabled={Boolean(train.lock)} onClick={() => train.open(p.id)} className="panel group flex w-full flex-col overflow-hidden text-left transition-colors enabled:hover:border-line-strong">
      {/* A phone has two to a row: the name, the grade, what it trains and the level. */}
      <span className="flex min-h-16 w-full flex-col justify-center gap-1 px-3 py-2 sm:hidden">
        <span className="flex items-center justify-between gap-2">
          <span className="display min-w-0 text-[15px] font-bold leading-tight text-ink">{C.PROGRAM[p.id].n}</span>
          {known ? <span className={cx("display grid size-6 shrink-0 place-items-center rounded-md text-sm font-bold leading-none", GRADE[known.best])}>{C.DRILL.grade[known.best]}</span> : <span className="shrink-0 rounded-md bg-ink px-1.5 py-1 text-[11px] font-bold leading-none text-bg">{S.fresh}</span>}
        </span>
        <span className="truncate text-xs leading-tight text-sub">{statsText(C, p)}</span>
        {known ? <Level C={C} s={s} p={p.id} /> : null}
      </span>
      <span className="relative block w-full max-sm:hidden">
        <DrillArt p={p.id} tone={tone} className="aspect-[16/8] w-full" />
        {known ? (
          <span title={S.grade(C.DRILL.grade[known.best])} className={cx("display absolute right-2.5 top-2.5 grid size-9 place-items-center rounded-lg text-xl font-bold leading-none", GRADE[known.best])}>
            {C.DRILL.grade[known.best]}
          </span>
        ) : (
          <span className="absolute right-2.5 top-2.5 rounded-lg bg-ink px-2.5 py-1.5 text-[13px] font-bold leading-none text-bg">{S.fresh}</span>
        )}
      </span>
      <span className="flex w-full min-w-0 flex-1 items-start justify-between gap-3 p-4 max-sm:hidden">
        <span className="min-w-0 flex-1">
          <span className="display block text-xl font-bold leading-tight text-ink">{C.PROGRAM[p.id].n}</span>
          <span className="mt-0.5 block text-[15px] leading-snug text-sub">{statsText(C, p)}</span>
          {known ? <Level C={C} s={s} p={p.id} long /> : <span className="mt-3 block text-[13px] text-sub">{S.freshNote}</span>}
        </span>
        <ChevronRightIcon className="mt-1 size-5 shrink-0 text-faint transition-colors group-enabled:group-hover:text-ink" />
      </span>
    </button>
  );
}

/** The page's two halves, in the open (PC72): the programmes he sits down for, and the tree of mechanics they fill. */
export function TwoWays({ C, s, value, onChange }: { C: PlayerCopy; s: PlayerSave; value: "training" | "mechanics"; onChange: (v: "training" | "mechanics") => void }) {
  const S = C.SELF;
  const known = PROGRAMS.filter((p) => programKnown(s, p.id)).length;
  const learned = MECHS.filter((m) => mechLevel(s, m.id) > 0).length;
  const id = mechNow(s);
  const items = [
    { v: "training" as const, Icon: DumbbellIcon, t: S.ways.training, d: S.ways.trainingD, n: known, of: PROGRAMS.length },
    { v: "mechanics" as const, Icon: TreeIcon, t: S.ways.mechanics, d: id ? C.DAY.learning(C.MECH[id].n) : S.ways.mechanicsD, n: learned, of: MECHS.length },
  ];
  return (
    <>
    <PhoneTabs label={C.NAV.page.training} value={value} onChange={onChange} items={items.map(({ v, n, of }) => ({ value: v, label: `${C.PHONE[v === "training" ? "programs" : "mechs"]} ${n}/${of}` }))} />
    <div role="tablist" aria-label={C.NAV.page.training} className="grid grid-cols-2 gap-3 max-sm:hidden">
      {items.map(({ v, Icon, t, d, n, of }) => (
        <button key={v} type="button" role="tab" aria-selected={value === v} onClick={() => onChange(v)} className={cx("min-w-0 rounded-xl p-3 text-left transition-colors sm:p-4", value === v ? "picked" : "panel hover:border-line-strong")}>
          <span className="flex items-center gap-3">
            <Icon className={cx("size-7 shrink-0 max-sm:hidden", value === v ? "text-ink" : "text-blue-bright")} />
            <span className="min-w-0 flex-1">
              <span className="display block text-lg font-bold leading-[1.05] text-ink max-sm:text-base sm:text-2xl">{t}</span>
              <span className="mt-1 block truncate text-[13px] text-sub max-sm:hidden">{d}</span>
            </span>
            <span className="shrink-0 text-[15px] font-semibold tabular-nums text-sub max-sm:text-[13px]">{`${n}/${of}`}</span>
          </span>
          {v === "mechanics" ? <TreeMap s={s} className="mt-3 h-10" /> : <ProgressBar value={n / of} tone="blue" className="mt-3" label={t} />}
        </button>
      ))}
    </div>
    </>
  );
}

export function TrainingView({ C, s, train }: { C: PlayerCopy; s: PlayerSave; train: Train }) {
  const S = C.SELF;
  const { accent } = colorOf(s);
  const { p: pick, k } = nextWork(s);
  const open = PROGRAMS.filter((p) => programOpen(s, p.id));
  const shut = PROGRAMS.filter((p) => !programOpen(s, p.id));
  const known = open.filter((p) => programKnown(s, p.id)).length;
  return (
    <div className="space-y-4">
      <Lead C={C} s={s} train={train} p={open.find((p) => p.id === pick) ?? open[0]} k={k} />
      {/* On a wide screen the tab above already draws it. */}
      <TreeStrip C={C} s={s} className="sm:hidden" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1 pt-2 max-sm:pt-0">
        <h2 className="section-title">{S.others}</h2>
        <span className="text-[15px] text-sub max-sm:hidden">{S.knows(known, PROGRAMS.length)}</span>
      </div>
      <ul className="grid grid-cols-2 gap-1.5 sm:gap-4 lg:grid-cols-3">
        {open
          .filter((p) => p.id !== pick)
          .map((p) => (
            <li key={p.id} className="flex min-w-0">
              <Card C={C} s={s} train={train} p={p} tone={accent} />
            </li>
          ))}
      </ul>
      {shut.length ? (
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title">{S.later}</h2>
          <ul className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {shut.map((p) => {
              const shop = p.need.gear && s.path.ch >= 2;
              const text = (
                <>
                  <span className="relative w-24 shrink-0 overflow-hidden rounded-lg">
                    <DrillArt p={p.id} tone="#55607d" className="aspect-[16/9] w-full opacity-60" />
                    <LockIcon className="absolute inset-0 m-auto size-5 text-ink" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold text-ink">{C.PROGRAM[p.id].n}</span>
                    <span className="block text-[13px] leading-snug text-sub">{lockText(C, s, p.id)}</span>
                  </span>
                </>
              );
              return (
                <li key={p.id}>
                  {shop ? (
                    <button type="button" onClick={() => go("life")} className="group flex w-full items-center gap-3 text-left">
                      {text}
                      <ChevronRightIcon className="size-4 shrink-0 text-faint group-hover:text-ink" />
                    </button>
                  ) : (
                    <span className="flex items-center gap-3">{text}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
