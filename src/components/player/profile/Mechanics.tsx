"use client";

/** Player Career: the seventeen mechanics as five ladders. The one he is on leads; a tap on any other shows it there. */

import { useRef, useState } from "react";
import { MECHS, PC_MECH, type MechDef, type MechId, type MechKind } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { KIND_PROGRAM, mechNow, mechProgram } from "@/engine/player/profileView";
import { mechLevel, mechOpen } from "@/engine/player/programs";
import type { PlayerSave, StatKey } from "@/engine/player/types";
import { Hint } from "@/components/ui/Hint";
import { LockIcon, StarIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { colorOf } from "../shared";
import { DrillArt } from "./DrillArt";
import { Field } from "./Field";
import type { Train } from "./useTrain";

/** The board's columns: the two short families share one. */
const COLUMNS: readonly (readonly MechKind[])[] = [["ground"], ["aerial"], ["defence", "team"], ["pressure"]];

const partOf = (s: PlayerSave, m: MechDef, lv: number) => (lv >= PC_MECH.levels ? 1 : ((s.me.mechs[m.id] ?? 0) % m.cost) / m.cost);

/** The four levels in a row, the one under way filling up. */
function Steps({ C, lv, part }: { C: PlayerCopy; lv: number; part: number }) {
  return (
    <ol className="grid grid-cols-4 gap-1.5">
      {Array.from({ length: PC_MECH.levels }, (_, i) => (
        <li key={i} aria-current={i === lv ? "step" : undefined}>
          <span className="block h-2.5 overflow-hidden rounded-sm bg-[color-mix(in_srgb,var(--club-ink)_18%,transparent)]">
            <span className="block h-full origin-left bg-current" style={{ transform: `scaleX(${i < lv ? 1 : i === lv ? part : 0})` }} />
          </span>
          <span className={cx("mt-1.5 block text-[13px] leading-tight", i < lv || (i === lv && part > 0) ? "font-semibold" : "opacity-75")}>{C.MECH_LEVEL[i + 1]}</span>
        </li>
      ))}
    </ol>
  );
}

function Detail({ C, s, m, now, train }: { C: PlayerCopy; s: PlayerSave; m: MechDef; now: boolean; train: Train }) {
  const S = C.SELF;
  const c = colorOf(s);
  const open = mechOpen(s, m.id);
  const lv = mechLevel(s, m.id);
  const done = lv >= PC_MECH.levels;
  const signed = s.me.sign === m.id;
  const p = mechProgram(s, m.id);
  return (
    <Field c={c} className="sm:grid sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <DrillArt p={KIND_PROGRAM[m.kind]} tone={c.accent} className="aspect-[16/7] w-full sm:order-2 sm:aspect-auto sm:h-full sm:min-h-72" />
      <div className="flex min-w-0 flex-col justify-center p-4 sm:p-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] font-semibold">
          <span>{done ? S.mastered : !open ? S.closed : now ? S.learning : lv || (s.me.mechs[m.id] ?? 0) ? S.known : S.open}</span>
          {signed ? (
            <span className="flex items-center gap-1.5">
              <StarIcon className="size-4" />
              {S.signed}
            </span>
          ) : null}
        </p>
        <h1 className="display mt-1.5 text-[2.25rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{C.MECH[m.id].n}</h1>
        <p className="mt-2 text-[15px] leading-snug">{C.MECH[m.id].d}</p>
        <p className="mt-1 text-[15px] leading-snug">{S.helps(C.PRIO[m.serves].n)}</p>
        <div className="mt-4">
          {open ? (
            <Steps C={C} lv={lv} part={partOf(s, m, lv)} />
          ) : (
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold tabular-nums">
              {Object.entries(m.need).map(([k, v]) => (
                <li key={k}>{S.has(C.ATTR[k as StatKey], Math.floor(s.me.attrs[k as StatKey]), v as number)}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {open && !done && p ? (
            now ? (
              train.lock ? (
                <p className="text-[15px] font-semibold">{train.lock}</p>
              ) : (
                <button type="button" className="club-button max-sm:w-full" onClick={() => train.open(p)}>
                  {S.trainIn(C.PROGRAM[p].n)}
                </button>
              )
            ) : (
              <button type="button" className="club-button max-sm:w-full" onClick={() => (sfx.pick(), playerActions.learn(m.id))}>
                {S.learn}
              </button>
            )
          ) : null}
          {now && s.plan.mech === m.id ? (
            <button type="button" className="club-button club-button-quiet max-sm:flex-1" onClick={() => (sfx.click(), playerActions.learn(null))}>
              {S.auto}
            </button>
          ) : null}
          {lv >= PC_MECH.signature && !signed ? (
            <span className="flex items-center gap-2">
              <button type="button" className={cx("club-button", !done && "club-button-quiet")} onClick={() => (sfx.pick(), playerActions.sign(m.id))}>
                {S.signIt}
              </button>
              <Hint label={S.signIt}>{S.signHint}</Hint>
            </span>
          ) : null}
        </div>
      </div>
    </Field>
  );
}

function Node({ C, s, m, on, now, onPick }: { C: PlayerCopy; s: PlayerSave; m: MechDef; on: boolean; now: boolean; onPick: () => void }) {
  const open = mechOpen(s, m.id);
  const lv = mechLevel(s, m.id);
  const done = lv >= PC_MECH.levels;
  const part = partOf(s, m, lv);
  return (
    <button type="button" role="radio" aria-checked={on} onClick={onPick} className={cx("relative flex min-h-[4.5rem] w-full flex-col justify-between gap-2 rounded-lg px-3 py-2.5 text-left transition-colors", on ? "picked" : open ? "bg-white/[0.06] hover:bg-white/[0.1]" : "bg-white/[0.025] hover:bg-white/[0.06]")}>
      <span className="flex w-full items-start justify-between gap-2">
        <span className={cx("text-[15px] font-semibold leading-tight", open ? "text-ink" : "text-sub")}>{C.MECH[m.id].n}</span>
        {s.me.sign === m.id ? <StarIcon className="size-4 shrink-0 text-amber-300" /> : open ? null : <LockIcon className="size-4 shrink-0 text-faint" />}
      </span>
      {open ? (
        <span className="block w-full">
          <span className={cx("block text-[13px] leading-none", now ? "font-semibold text-ink" : "text-sub")}>{now ? C.SELF.learning : done ? C.SELF.mastered : C.MECH_LEVEL[lv]}</span>
          <span className="mt-2 flex gap-0.5" aria-hidden>
            {Array.from({ length: PC_MECH.levels }, (_, i) => (
              <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-sm bg-white/12">
                <span className={cx("block h-full origin-left", done ? "bg-amber-300" : "bg-blue-bright")} style={{ transform: `scaleX(${i < lv ? 1 : i === lv ? part : 0})` }} />
              </span>
            ))}
          </span>
        </span>
      ) : (
        <span className="block text-[13px] leading-snug tabular-nums text-sub">
          {Object.entries(m.need)
            .map(([k, v]) => C.PLAYER.needs(C.ATTR[k as StatKey], v as number))
            .join(", ")}
        </span>
      )}
    </button>
  );
}

export function MechanicsView({ C, s, train }: { C: PlayerCopy; s: PlayerSave; train: Train }) {
  const S = C.SELF;
  const now = mechNow(s);
  const [seen, setSeen] = useState<MechId | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const id = seen ?? now ?? s.me.sign ?? MECHS[0].id;
  const { accent } = colorOf(s);
  const pick = (x: MechId) => {
    sfx.click();
    setSeen(x);
    const box = top.current?.getBoundingClientRect();
    if (box && box.top < 0) top.current?.scrollIntoView({ block: "start", behavior: "auto" });
  };
  return (
    <div className="space-y-4">
      <div ref={top} className="scroll-mt-16">
        <Detail C={C} s={s} m={MECHS.find((m) => m.id === id)!} now={now === id} train={train} />
      </div>
      <section className="panel p-4 sm:p-5">
        <div className="card-head">
          <h2 className="card-title">{S.mechs}</h2>
          <span className="text-[15px] tabular-nums text-sub">{S.mastery(MECHS.filter((m) => mechLevel(s, m.id) >= PC_MECH.levels).length, MECHS.length)}</span>
        </div>
        <div role="radiogroup" aria-label={S.mechs} className="grid gap-x-3 gap-y-6 lg:grid-cols-4">
          {COLUMNS.map((kinds) => (
            <div key={kinds[0]} className="min-w-0 space-y-6 lg:space-y-4">
              {kinds.map((k) => (
                <div key={k} role="group" aria-label={C.MECH_KIND[k]}>
                  <span className="relative block overflow-hidden rounded-lg">
                    <DrillArt p={KIND_PROGRAM[k]} tone={accent} className="aspect-[16/5] w-full lg:aspect-[16/7]" />
                    <span className="absolute inset-x-0 bottom-0 bg-bg/75 px-3 py-1.5 text-[15px] font-semibold leading-tight text-ink">{C.MECH_KIND[k]}</span>
                  </span>
                  <ol className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-1">
                    {MECHS.filter((m) => m.kind === k).map((m) => (
                      <li key={m.id} className="flex">
                        <Node C={C} s={s} m={m} on={m.id === id} now={m.id === now} onPick={() => pick(m.id)} />
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
