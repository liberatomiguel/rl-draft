"use client";

/** Player Career: himself. His attributes and programmes, the mechanics, the card that inspires him, and what he leaves behind. */

import { useState } from "react";
import { MECHS, PC_MECH, PC_TIME, PROGRAMS, type MechDef, type MechKind } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { mechLevel, mechOpen, mentorStats, programKnown, programLevel, programNext, programOpen } from "@/engine/player/programs";
import type { PlayerSave, StatKey } from "@/engine/player/types";
import { MENTOR_FROM } from "@/engine/player/programs";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Tabs } from "@/components/ui/Tabs";
import { LockIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { useProfileStore } from "@/store/profileStore";
import { Pips, lockText } from "./BlockPanel";
import { Line } from "./Line";
import { MentorCard, MentorPicker } from "./Mentor";
import { CardsBoard, HistoryBoard, LegacyBoard, NumbersBoard, RecordsBoard, TitlesBoard } from "./Record";
import { AttrBars, go, num, ovrText, viewOf } from "./shared";

const VIEWS = ["skills", "mechanics", "inspiration", "legacy"] as const;

function Skills({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const P = C.PLAYER;
  const ends = [...new Set(s.curve.map(([w]) => Math.floor(w / PC_TIME.weeks)))];
  const last = s.curve[s.curve.length - 1]?.[0] ?? 0;
  const span = last - (s.curve[0]?.[0] ?? 0);
  // Labels far enough apart to be read.
  const every = Math.max(1, Math.ceil(ends.length / 4));
  const marks = ends.slice(1).filter((x) => x % every === 0 && last - x * PC_TIME.weeks > span * 0.14).map((x) => ({ x: x * PC_TIME.weeks, t: seasonLabel(x).replace("RLCS ", "") }));
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="min-w-0 space-y-4">
        <section className="panel p-4 sm:p-5">
          <div className="card-head">
            <h2 className="card-title">{P.attributes}</h2>
            <span className="text-[15px] text-sub">
              {C.UI.overall} <span className="display ml-1 text-2xl font-bold tabular-nums text-ink">{ovrText(s.me.attrs)}</span>
            </span>
          </div>
          <AttrBars C={C} attrs={s.me.attrs} gold={s.path.ch >= MENTOR_FROM && s.mentor ? (mentorStats(s.mentor) as StatKey[]) : []} />
        </section>
        <section className="panel p-4 sm:p-5">
          <div className="card-head">
            <h2 className="card-title flex items-center gap-1.5">
              {P.programs}
              <Hint label={P.programs}>{P.programsNote}</Hint>
            </h2>
          </div>
          <ul className="divide-y divide-line">
            {PROGRAMS.map((x) => {
              const open = programOpen(s, x.id);
              const k = s.known.prog[x.id];
              const next = programNext(s, x.id);
              return (
                <li key={x.id} className={cx("flex items-center gap-4 py-2.5", open ? "" : "text-faint")}>
                  <span className="min-w-0 flex-1">
                    <span className={cx("block text-[15px] font-semibold", open ? "text-ink" : "")}>{C.PROGRAM[x.id].n}</span>
                    <span className="block text-[13px] text-sub">
                      {open
                        ? Object.keys(x.stats)
                            .map((a) => C.ATTR[a as StatKey])
                            .join(", ")
                        : lockText(C, s, x.id)}
                    </span>
                  </span>
                  {open ? (
                    <>
                      {k ? <span className="hidden text-[13px] text-sub sm:block">{P.best(C.DRILL.grade[k.best])}</span> : null}
                      <span className="w-20 text-right">
                        <span className="flex justify-end">
                          <Pips v={programLevel(s, x.id)} of={5} />
                        </span>
                        <span className="mt-1 block text-[13px] tabular-nums text-sub">{next && programKnown(s, x.id) ? C.UI.of(next.at, next.of) : k ? P.runs(k.n) : ""}</span>
                      </span>
                    </>
                  ) : (
                    <LockIcon className="size-4 shrink-0" />
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
      <div className="min-w-0 space-y-4">
        {s.curve.length > 1 ? (
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title">{P.curve}</h2>
            <Line points={s.curve} label={P.curve} marks={marks} format={(v) => num(C, v, 1)} className="mr-1.5 mt-3" height={120} />
          </section>
        ) : null}
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title">{C.CREATE.archetype}</h2>
          <p className="mt-3 text-[15px] font-semibold text-ink">{C.ARCH[s.me.archetype].n}</p>
          <p className="text-[13px] text-sub">{C.ARCH[s.me.archetype].d}</p>
          <h3 className="mt-4 border-t border-line pt-4 text-[15px] font-semibold text-ink">{P.traits}</h3>
          {s.me.traits.length ? (
            <ul className="mt-2 space-y-2.5">
              {s.me.traits.map((t) => (
                <li key={t}>
                  <span className="block text-[15px] text-ink">{C.TRAIT[t].n}</span>
                  <span className="block text-[13px] text-sub">{C.TRAIT[t].d}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-[15px] text-sub">{P.noTraits}</p>
          )}
        </section>
      </div>
    </div>
  );
}

const KINDS: readonly MechKind[] = ["ground", "aerial", "defence", "team", "pressure"];

function Mechanic({ C, s, m }: { C: PlayerCopy; s: PlayerSave; m: MechDef }) {
  const P = C.PLAYER;
  const open = mechOpen(s, m.id);
  const lv = mechLevel(s, m.id);
  const on = s.plan.mech === m.id;
  const pts = s.me.mechs[m.id] ?? 0;
  const part = lv >= PC_MECH.levels ? 1 : (pts % m.cost) / m.cost;
  return (
    <li className={cx("flex flex-col rounded-lg p-3.5", on ? "picked" : "bg-white/[0.04]")}>
      <div className="flex items-start justify-between gap-2">
        <h3 className={cx("text-[15px] font-semibold", open ? "text-ink" : "text-sub")}>{C.MECH[m.id].n}</h3>
        {s.me.sign === m.id ? <Badge tone="gold">{P.sign}</Badge> : open ? null : <LockIcon className="mt-0.5 size-4 shrink-0 text-faint" />}
      </div>
      <p className="mt-0.5 text-[13px] text-sub">{C.MECH[m.id].d}</p>
      <p className="mt-0.5 text-[13px] text-sub">{P.serves(C.PRIO[m.serves].n)}</p>
      <div className="mt-auto pt-3">
        {open ? (
          <>
            <div className="flex items-center justify-between gap-2 text-[13px]">
              <span className="font-semibold text-ink">{C.MECH_LEVEL[lv]}</span>
              <Pips v={lv} of={PC_MECH.levels} />
            </div>
            <ProgressBar value={part} tone={lv >= PC_MECH.levels ? "gold" : "blue"} className="mt-2 !h-1.5" label={C.MECH[m.id].n} />
            {lv >= PC_MECH.levels ? null : (
              <Button
                size="sm"
                variant={on ? "ghost" : "secondary"}
                className="mt-3"
                full
                onClick={() => {
                  sfx.pick();
                  playerActions.learn(on ? null : m.id);
                }}
              >
                {on ? P.learnStop : P.learn}
              </Button>
            )}
          </>
        ) : (
          <p className="text-[13px] text-sub">
            {Object.entries(m.need)
              .map(([k, v]) => P.needs(C.ATTR[k as StatKey], v as number))
              .join(", ")}
          </p>
        )}
      </div>
    </li>
  );
}

function Mechanics({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const P = C.PLAYER;
  const ready = MECHS.filter((m) => mechLevel(s, m.id) >= PC_MECH.signature);
  const now = s.plan.mech ? MECHS.find((m) => m.id === s.plan.mech) : null;
  const programs = now ? PROGRAMS.filter((p) => p.mechs.includes(now.kind) && programOpen(s, p.id)) : [];
  return (
    <div className="space-y-4">
      <section className="panel grid gap-5 p-4 sm:p-5 md:grid-cols-2 md:gap-8">
        <div>
          <h2 className="card-title">{P.learning}</h2>
          <p className="mt-2 text-[17px] font-semibold text-ink">{now ? C.MECH[now.id].n : MECHS.every((m) => mechLevel(s, m.id) >= PC_MECH.levels) ? P.learnDone : C.HOME.learningAuto}</p>
          {now && programs.length ? <p className="text-[15px] text-sub">{P.worksIn(programs.map((p) => C.PROGRAM[p.id].n).join(", "))}</p> : null}
        </div>
        <div>
          <h2 className="card-title flex items-center gap-1.5">
            {P.sign}
            <Hint label={P.sign}>{P.signNote}</Hint>
          </h2>
          {ready.length ? (
            <div role="radiogroup" aria-label={P.sign} className="mt-2 flex flex-wrap gap-1.5">
              {ready.map((m) => (
                <button key={m.id} type="button" role="radio" aria-checked={s.me.sign === m.id} onClick={() => (sfx.pick(), playerActions.sign(m.id))} className={cx("min-h-11 rounded-lg px-3 text-[15px] font-semibold", s.me.sign === m.id ? "picked text-ink" : "bg-white/[0.04] text-sub hover:text-ink")}>
                  {C.MECH[m.id].n}
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-[15px] text-sub">{P.signNone}</p>
          )}
        </div>
      </section>
      {KINDS.map((k) => (
        <section key={k} className="panel p-4 sm:p-5">
          <h2 className="card-title">{C.MECH_KIND[k]}</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {MECHS.filter((m) => m.kind === k).map((m) => (
              <Mechanic key={m.id} C={C} s={s} m={m} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Inspiration({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const P = C.PLAYER;
  const unlocked = useProfileStore((x) => x.unlockedSpecials);
  const [picking, setPicking] = useState(false);
  if (s.path.ch < MENTOR_FROM) return <p className="panel p-4 text-[15px] text-sub sm:p-5">{P.inspirationLock}</p>;
  const pick = !s.mentor || picking;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{P.inspiration}</h2>
        {pick ? null : (
          <Button size="sm" variant="ghost" onClick={() => setPicking(true)}>
            {C.UI.all}
          </Button>
        )}
      </div>
      <p className="text-[15px] text-sub">{P.inspirationNote}</p>
      <div className="mt-4">
        {pick ? (
          <MentorPicker
            C={C}
            value={s.mentor}
            unlocked={unlocked}
            onPick={(id) => {
              sfx.pick();
              playerActions.setMentor(id);
              setPicking(false);
            }}
          />
        ) : (
          <div className="flex flex-wrap items-center gap-6">
            <div className="w-52">
              <MentorCard id={s.mentor!} />
            </div>
            <ul className="space-y-1.5 text-[17px] font-semibold text-ink">
              {mentorStats(s.mentor!).map((k) => (
                <li key={k}>
                  {C.ATTR[k]} <span className="text-good">+10%</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function Legacy({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <LegacyBoard C={C} s={s} />
          <TitlesBoard C={C} s={s} />
        </div>
        <div className="min-w-0 space-y-4">
          <NumbersBoard C={C} s={s} />
          <RecordsBoard C={C} s={s} />
        </div>
      </div>
      <HistoryBoard C={C} s={s} />
      <CardsBoard C={C} s={s} />
    </div>
  );
}

export function PlayerArea({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const v = viewOf(view, VIEWS);
  return (
    <div className="space-y-4">
      <Tabs label={C.NAV.player} items={VIEWS.map((x) => ({ value: x, label: C.PLAYER.tabs[x] }))} value={v} onChange={(x) => go("player", x)} />
      {v === "skills" ? <Skills C={C} s={s} /> : v === "mechanics" ? <Mechanics C={C} s={s} /> : v === "inspiration" ? <Inspiration C={C} s={s} /> : <Legacy C={C} s={s} />}
    </div>
  );
}
