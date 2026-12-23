"use client";

/** Player Career: his game. Attributes (and what training works on), the ladder, the mechanics lab, traits, the mentor. */

import { useState } from "react";
import { MECHS, PC_LAB, PC_RANKS, STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { coachFocus } from "@/engine/player/growth";
import { boardPlace, heldMmr } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { labTarget, mechLevel, mechOpen, mentorStats } from "@/engine/player/week";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { LockIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { useProfileStore } from "@/store/profileStore";
import { PC_PERSONA, PERSONAS } from "@/config/playerPlays";
import { personaLevel } from "@/engine/player/persona";
import { MentorCard, MentorPicker } from "./Mentor";
import { AttrBars, num, rankOf, rankText } from "./shared";

function Ladder({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const r = rankOf(s.me.mmr);
  const next = PC_RANKS[r.index + 1];
  const place = boardPlace(s.me.mmr);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.TRAIN.ladder}</h2>
      <div className="mt-3 flex items-center gap-4">
        <RankBadge rank={{ id: r.art, label: rankText(C, r.index) }} variant="profile" size="md" />
        <div className="min-w-0 flex-1">
          <div className="display text-xl font-bold leading-tight text-ink">{rankText(C, r.index)}</div>
          <div className="display mt-0.5 text-sm font-semibold tabular-nums text-sub">{num(C, s.me.mmr)} MMR</div>
          <ProgressBar value={r.progress} className="mt-2" label={C.TRAIN.ladder} />
          <div className="mt-1.5 text-xs text-faint">{place ? C.TRAIN.top(place) : next ? C.TRAIN.toNext(next.min - s.me.mmr, rankText(C, r.index + 1)) : ""}</div>
        </div>
      </div>
      <p className="mt-3 border-t border-line pt-3 text-xs text-sub">{C.TRAIN.held(Math.round(heldMmr(s) / 10) * 10)}</p>
    </section>
  );
}

function Lab({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const target = labTarget(s);
  const load = s.me.loadout;
  const open = MECHS.filter((m) => mechOpen(s, m.id) || (s.me.mechs[m.id] ?? 0) > 0);
  const locked = MECHS.filter((m) => !open.includes(m));
  const [all, setAll] = useState(false);
  return (
    <section id="lab" className="scroll-mt-20">
      <h2 className="title-slab text-xl md:text-2xl">{C.TRAIN.lab}</h2>
      <p className="mt-2 text-sm text-sub">{C.TRAIN.labNote}</p>
      {s.plan.blocks.includes("lab") ? null : (
        <div className="panel mt-3 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <span className="text-sm text-ink">{C.TRAIN.labOut}</span>
          <Button
            size="sm"
            onClick={() => {
              sfx.pick();
              playerActions.setBlock(1, "lab");
            }}
          >
            {C.TRAIN.labPut}
          </Button>
        </div>
      )}
      <div className="kicker mt-4">{C.TRAIN.loadout}</div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {Array.from({ length: PC_LAB.slots }, (_, i) => {
          const id = load[i];
          return id ? (
            <div key={id} className="panel p-3">
              <div className="display truncate text-[15px] font-semibold text-ink">{C.MECH[id].n}</div>
              <div className="mt-0.5 text-xs text-sub">{C.UI.level(mechLevel(s, id))}</div>
            </div>
          ) : (
            <div key={i} className="grid min-h-16 place-items-center rounded-xl border border-dashed border-line-strong p-3 text-center text-xs text-faint">
              {C.TRAIN.slot}
            </div>
          );
        })}
      </div>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
        {open.map((m) => {
          const level = mechLevel(s, m.id);
          const pts = s.me.mechs[m.id] ?? 0;
          const top = level >= PC_LAB.levels;
          const into = top ? 1 : (pts - level * m.cost) / m.cost;
          const on = load.includes(m.id);
          return (
            <div key={m.id} className={cx("panel flex flex-col p-3.5", target === m.id ? "!border-orange" : "")}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="display text-base font-semibold leading-tight text-ink">{C.MECH[m.id].n}</div>
                  <div className="mt-0.5 text-xs text-sub">{C.MECH[m.id].d}</div>
                </div>
                <div className="display text-2xl font-bold tabular-nums leading-none text-ink">{level}</div>
              </div>
              <div className="mt-3 flex gap-1" aria-hidden>
                {Array.from({ length: PC_LAB.levels }, (_, i) => (
                  <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-sm bg-white/10">
                    <span className={cx("block h-full origin-left", top ? "bg-good" : "bg-blue")} style={{ transform: `scaleX(${i < level ? 1 : i === level ? into : 0})` }} />
                  </span>
                ))}
              </div>
              <div className="mt-2 text-xs text-faint">{C.TRAIN.serves(C.PRIO[m.serves].n)}</div>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                {top ? (
                  <Badge tone="good">{C.UI.max}</Badge>
                ) : target === m.id ? (
                  <Badge tone="orange">{C.TRAIN.working}</Badge>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => {
                      sfx.click();
                      playerActions.setLab(m.id);
                    }}
                  >
                    {C.TRAIN.work}
                  </Button>
                )}
                {level > 0 ? (
                  <Button size="sm" variant="ghost" disabled={!on && load.length >= PC_LAB.slots} onClick={() => playerActions.setLoadout(on ? load.filter((x) => x !== m.id) : [...load, m.id])}>
                    {on ? C.TRAIN.unequip : C.TRAIN.equip}
                  </Button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
      {locked.length ? (
        <ul className="panel mt-3 divide-y divide-line px-4">
          {(all ? locked : locked.slice(0, 3)).map((m) => (
            <li key={m.id} className="flex items-center gap-3 py-2.5 text-sm">
              <LockIcon className="h-4 w-4 shrink-0 text-faint" />
              <span className="min-w-0 flex-1 truncate text-sub">{C.MECH[m.id].n}</span>
              <span className="text-right text-xs text-faint">
                {STATS.filter((k) => m.need[k])
                  .map((k) => C.TRAIN.needs(C.ATTR[k], m.need[k]!))
                  .join(", ")}
              </span>
            </li>
          ))}
          {locked.length > 3 && !all ? (
            <li className="py-1">
              <Button variant="ghost" size="sm" onClick={() => setAll(true)}>
                {C.UI.all}
              </Button>
            </li>
          ) : null}
        </ul>
      ) : null}
    </section>
  );
}

function Persona({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section className="panel p-4">
      <h2 className="card-title">{C.PERSONA.title}</h2>
      <p className="mt-1 text-xs text-faint">{C.PERSONA.note}</p>
      <ul className="mt-3 space-y-3">
        {PERSONAS.map((id) => {
          const level = personaLevel(s, id);
          const [from, to] = [level ? PC_PERSONA.levels[level - 1] : 0, PC_PERSONA.levels[level] ?? PC_PERSONA.levels[2]];
          return (
            <li key={id}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="display text-[15px] font-semibold text-ink">{C.PERSONA[id].n}</span>
                <span className="text-xs text-sub">{C.UI.level(level)}</span>
              </div>
              <ProgressBar value={to > from ? (s.persona[id] - from) / (to - from) : 1} tone={level ? "good" : "blue"} className="mt-1.5 !h-1" />
              <p className="mt-1 text-xs text-sub">{C.PERSONA[id].d}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function MentorBox({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const unlocked = useProfileStore((p) => p.unlockedSpecials);
  const [open, setOpen] = useState(false);
  return (
    <section className="panel p-4">
      <h2 className="card-title">{C.TRAIN.mentor}</h2>
      <div className="mt-3 flex items-center gap-4">
        {s.mentor ? (
          <div className="w-24 shrink-0">
            <MentorCard id={s.mentor} />
          </div>
        ) : null}
        <div className="min-w-0">
          <p className="text-sm text-sub">{s.mentor ? mentorStats(s.mentor).map((k) => `${C.ATTR[k]} +10%`).join(", ") : C.TRAIN.mentorNote}</p>
          <Button size="sm" className="mt-3" onClick={() => setOpen(true)}>
            {C.TRAIN.mentorPick}
          </Button>
        </div>
      </div>
      <Modal open={open} title={C.TRAIN.mentorPick} onClose={() => setOpen(false)} wide>
        <MentorPicker C={C} value={s.mentor} onPick={playerActions.setMentor} unlocked={unlocked} />
      </Modal>
    </section>
  );
}

export function TrainingTab({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const focus = s.plan.focus;
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section>
          <h1 className="title-slab text-xl md:text-2xl">{C.TRAIN.title}</h1>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-sub">{C.TRAIN.focusNote}</p>
            <Button size="sm" aria-pressed={focus === "auto"} className={focus === "auto" ? "!border-orange" : ""} onClick={() => playerActions.setFocus("auto")}>
              {C.HOME.coach}: {C.ATTR[coachFocus(s)]}
            </Button>
          </div>
          <div className="mt-3">
            <AttrBars C={C} attrs={s.me.attrs} gold={mentorStats(s.mentor)} grades={s.drills} picked={focus} pick={(k) => playerActions.setFocus(focus === k ? "auto" : k)} />
          </div>
        </section>
        <div className="space-y-4">
          <Ladder C={C} s={s} />
          <Persona C={C} s={s} />
          <section className="panel p-4">
            <h2 className="card-title">{C.TRAIN.traits}</h2>
            {s.me.traits.length ? (
              <ul className="mt-1.5 divide-y divide-line">
                {s.me.traits.map((t) => (
                  <li key={t} className="py-2">
                    <div className="display text-[15px] font-semibold text-ink">{C.TRAIT[t].n}</div>
                    <div className="text-xs text-sub">{C.TRAIT[t].d}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-sub">{C.TRAIN.noTraits}</p>
            )}
          </section>
          <MentorBox C={C} s={s} />
        </div>
      </div>
      <Lab C={C} s={s} />
    </div>
  );
}
