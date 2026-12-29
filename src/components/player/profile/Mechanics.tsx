"use client";

/** Player Career: the mechanics as a tree, one row per family. The one he is on leads, with how often he does it in a match; a tap on any other shows it there. */

import { Tabs } from "@/components/ui/Tabs";
import { useRef, useState, type CSSProperties } from "react";
import { MECHS, PC_MECH, PLAY_OF, type MechDef, type MechId, type MechKind } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { mechNow, mechProgram } from "@/engine/player/profileView";
import { mechDef, mechLevel, mechOpen } from "@/engine/player/programs";
import { hasCoach } from "@/engine/player/team";
import type { PlayerSave, StatKey } from "@/engine/player/types";
import { Hint } from "@/components/ui/Hint";
import { LockIcon, StarIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { colorOf } from "../shared";
import { Field } from "./Field";
import type { Train } from "./useTrain";

const KINDS: readonly MechKind[] = ["ground", "aerial", "defence", "team", "pressure"];

/** A mechanic's place in its family: the column on a wide screen, the indent on a phone, and how far up the one it grows from is. */
interface Place {
  m: MechDef;
  /** Column from 0, and line of the family. */
  col: number;
  row: number;
  /** Lines between it and its parent, on the wide board and in the phone's list. */
  up: number;
  upList: number;
  child: boolean;
}

function placesOf(kind: MechKind): Place[] {
  const out: Place[] = [];
  let row = 0;
  const own = MECHS.filter((m) => m.kind === kind);
  const add = (m: MechDef, col: number, from: number | null) => {
    const parent = from === null ? null : out[from];
    const at = out.length;
    out.push({ m, col, row, up: parent ? row - parent.row : 0, upList: from === null ? 0 : at - from, child: !!parent });
    own.filter((x) => x.after === m.id).forEach((x, i) => {
      if (i) row++;
      add(x, col + 1, at);
    });
  };
  // The ones that grow from nothing and lead nowhere sit side by side.
  own.filter((m) => !m.after).forEach((m, i) => add(m, i, null));
  return out;
}
const TREE = KINDS.map((k) => ({ k, places: placesOf(k) }));

/** What still closes a mechanic: the one before it, then his attributes. */
const missing = (C: PlayerCopy, s: PlayerSave, m: MechDef): string[] => [
  ...(m.after && mechLevel(s, m.after) < PC_MECH.after ? [C.MECH_AFTER(C.MECH[m.after].n)] : []),
  ...Object.entries(m.need)
    .filter(([k, v]) => s.me.attrs[k as StatKey] < (v as number))
    .map(([k, v]) => C.SELF.has(C.ATTR[k as StatKey], Math.floor(s.me.attrs[k as StatKey]), v as number)),
];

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
  const open = mechOpen(s, m.id);
  const lv = mechLevel(s, m.id);
  const done = lv >= PC_MECH.levels;
  const signed = s.me.sign === m.id;
  const p = mechProgram(s, m.id);
  const play = PLAY_OF[m.serves];
  return (
    <Field c={colorOf(s)} className="grid gap-5 p-4 max-sm:gap-3 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
      <div className="min-w-0">
        <h2 className="display text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{C.MECH[m.id].n}</h2>
        <p className="mt-2 text-[15px] leading-snug">{C.MECH[m.id].d}</p>
        <p className="mt-3 text-[17px] font-semibold leading-snug">{C.MECH_USE[lv]}</p>
        {play ? <p className="mt-1 text-[15px] leading-snug">{S.helps(C.PRIO[play].n)}</p> : null}
        {signed ? (
          <p className="mt-2 flex items-center gap-1.5 text-[15px] font-semibold">
            <StarIcon className="size-4" />
            {S.signed}
          </p>
        ) : null}
      </div>
      <div className="min-w-0">
        <p className="mb-2 text-[15px] font-semibold">{done ? S.mastered : !open ? S.closed : now ? S.learning : lv || (s.me.mechs[m.id] ?? 0) ? S.known : S.open}</p>
        {open ? (
          <Steps C={C} lv={lv} part={partOf(s, m, lv)} />
        ) : (
          <ul className="space-y-1 text-[15px] tabular-nums">
            {missing(C, s, m).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-2 empty:hidden max-sm:mt-3">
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
              {hasCoach(s) ? S.auto : C.MECH_AUTO}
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
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onPick}
      className={cx("flex min-h-[4.25rem] w-full flex-col justify-center gap-1.5 rounded-lg px-3 py-2 text-left transition-colors max-sm:min-h-[3.25rem]", on ? "picked" : open ? "bg-white/[0.06] hover:bg-white/[0.1]" : "bg-white/[0.025] hover:bg-white/[0.06]")}
    >
      <span className="flex w-full items-center justify-between gap-2">
        <span className={cx("text-[15px] font-semibold leading-tight", open ? "text-ink" : "text-sub")}>{C.MECH[m.id].n}</span>
        {open ? <span className={cx("ml-auto text-[13px] leading-none sm:hidden", now ? "font-semibold text-ink" : "text-sub")}>{now ? C.SELF.learning : done ? C.SELF.mastered : C.MECH_LEVEL[lv]}</span> : null}
        {s.me.sign === m.id ? <StarIcon className="size-4 shrink-0 text-amber-300" /> : open ? null : <LockIcon className="size-4 shrink-0 text-faint" />}
      </span>
      {open ? (
        <>
          <span className={cx("text-[13px] leading-none max-sm:hidden", now ? "font-semibold text-ink" : "text-sub")}>{now ? C.SELF.learning : done ? C.SELF.mastered : C.MECH_LEVEL[lv]}</span>
          <span className="flex w-full gap-0.5" aria-hidden>
            {Array.from({ length: PC_MECH.levels }, (_, i) => (
              <span key={i} className="h-1 flex-1 overflow-hidden rounded-sm bg-white/12">
                <span className={cx("block h-full origin-left", done ? "bg-amber-300" : "bg-blue-bright")} style={{ transform: `scaleX(${i < lv ? 1 : i === lv ? part : 0})` }} />
              </span>
            ))}
          </span>
        </>
      ) : (
        <span className="text-[13px] leading-snug tabular-nums text-sub">{missing(C, s, m)[0]}</span>
      )}
    </button>
  );
}

/** The line from the one it grows from: down and across in the phone's list, straight or down and across on the wide board. */
function Branch({ lit }: { lit: boolean }) {
  const ink = lit ? "border-white/45" : "border-white/15";
  return (
    <span aria-hidden>
      <span className={cx("absolute -left-3 bottom-1/2 h-[calc((var(--up-list)-1)*(100%+0.5rem)+0.5rem+50%)] w-3 border-b border-l lg:hidden", ink)} />
      <span className={cx("absolute bottom-1/2 right-full hidden h-[calc(var(--up)*(100%+0.5rem))] border-b lg:block", "w-[var(--reach)]", ink)} style={{ borderLeftWidth: "var(--side)" }} />
    </span>
  );
}

export function MechanicsView({ C, s, train }: { C: PlayerCopy; s: PlayerSave; train: Train }) {
  const S = C.SELF;
  const now = mechNow(s);
  const [seen, setSeen] = useState<MechId | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const id = seen ?? now ?? s.me.sign ?? MECHS[0].id;
  // A phone shows one family at a time, the one on the field above first.
  const [family, setFamily] = useState<MechKind>(mechDef(id).kind);
  const pick = (x: MechId) => {
    sfx.click();
    setSeen(x);
    const box = top.current?.getBoundingClientRect();
    if (box && box.top < 0) top.current?.scrollIntoView({ block: "start", behavior: "auto" });
  };
  return (
    <div className="space-y-4">
      <div ref={top} className="scroll-mt-16">
        <Detail C={C} s={s} m={mechDef(id)} now={now === id} train={train} />
      </div>
      <section className="panel p-4 sm:p-5">
        <div className="card-head">
          <h2 className="card-title">{S.mechs}</h2>
          <span className="text-[15px] tabular-nums text-sub">{S.mastery(MECHS.filter((m) => mechLevel(s, m.id) >= PC_MECH.levels).length, MECHS.length)}</span>
        </div>
        <Tabs label={S.mechs} full className="mb-3 sm:hidden [&>button]:flex-auto [&>button]:px-1.5 [&>button]:text-[13px]" items={TREE.map(({ k }) => ({ value: k, label: C.MECH_KIND[k] }))} value={family} onChange={setFamily} />
        <div role="radiogroup" aria-label={S.mechs} className="divide-y divide-white/[0.08]">
          {TREE.map(({ k, places }) => (
            <div key={k} role="group" aria-label={C.MECH_KIND[k]} className={cx("py-4 first:pt-0 last:pb-0 max-sm:!border-0 max-sm:!py-0 lg:grid lg:grid-cols-[8.5rem_minmax(0,1fr)] lg:gap-4", k !== family && "max-sm:hidden")}>
              <h3 className="mb-2 max-sm:sr-only text-[15px] font-semibold leading-tight text-ink lg:mb-0 lg:flex lg:h-[4.25rem] lg:items-center">{C.MECH_KIND[k]}</h3>
              <ul className="grid auto-rows-fr gap-2 max-sm:gap-1.5 lg:grid-cols-4 lg:gap-x-6">
                {places.map((x) => (
                  <li
                    key={x.m.id}
                    className="relative ml-[calc(var(--in)*1.25rem)] flex lg:ml-0 lg:[grid-column:var(--col)] lg:[grid-row:var(--row)]"
                    style={{ "--in": x.child ? x.col : 0, "--col": x.col + 1, "--row": x.row + 1, "--up": x.up, "--up-list": x.upList, "--reach": x.up ? "0.75rem" : "1.5rem", "--side": x.up ? "1px" : "0px" } as CSSProperties}
                  >
                    {x.child ? <Branch lit={mechLevel(s, x.m.after!) >= PC_MECH.after} /> : null}
                    <Node C={C} s={s} m={x.m} on={x.m.id === id} now={x.m.id === now} onPick={() => pick(x.m.id)} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
