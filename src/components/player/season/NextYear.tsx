"use client";

/** Player Career: what the next season brings, and the trait he takes into it. */

import type { ReactNode } from "react";
import { PC_TIME, type AmbitionId, type TraitId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { CHAPTERS, chapterGoals } from "@/engine/player/chapters";
import { declineAt, overallOf } from "@/engine/player/growth";
import { matesOf } from "@/engine/player/team";
import type { PlayerSave } from "@/engine/player/types";
import { Hint } from "@/components/ui/Hint";
import { CheckIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { AmbitionPick, ambitionText } from "../Ambition";
import { GoalList } from "../Chapter";
import { TraitArt } from "../profile/art";
import { Field } from "../profile/Field";
import { LegacyBoard } from "../Record";
import { ItemArt } from "../room/ItemArt";
import { TeamMark, colorOf, signed } from "../shared";

function Fact({ art, title, line }: { art: ReactNode; title: ReactNode; line?: ReactNode }) {
  return (
    <li className="club-day flex min-w-0 items-center gap-3.5 rounded-xl p-3 sm:p-4">
      <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#0b1020] text-[#f4f6fc]">{art}</span>
      <span className="min-w-0">
        <span className="block text-[17px] font-bold leading-tight">{title}</span>
        {line ? <span className="mt-0.5 block text-[15px] leading-snug">{line}</span> : null}
      </span>
    </li>
  );
}

export function NextYear({ C, s, trait, onTrait, ambition, onAmbition }: { C: PlayerCopy; s: PlayerSave; trait: TraitId | null; onTrait: (t: TraitId) => void; ambition: AmbitionId | null; onAmbition: (id: AmbitionId) => void }) {
  const R = C.REVIEW;
  const S = C.SELF.review;
  const next = s.clock.s + 1;
  const age = ageAt(next);
  const t = s.team;
  const ends = t?.kind === "org" && t.endSeason !== null && t.endSeason < next;
  const off = declineAt(s, age);
  const loss = overallOf(s.me.attrs) - overallOf(Object.fromEntries(Object.entries(s.me.attrs).map(([k, v]) => [k, v - off[k as keyof typeof off]])) as typeof s.me.attrs);
  const exit = chapterGoals(s).find((g) => !g.done && g.id !== "move");
  const { traits, ambitions, ambition: was } = s.review!;
  const joins = s.promise?.from === next ? s.promise : null;
  return (
    <div className="space-y-4">
      <Field c={colorOf(s)} className="grid gap-5 p-4 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center">
        <div>
          <h2 className="display text-[2.75rem] font-bold uppercase leading-[0.9] whitespace-nowrap sm:text-[4rem] lg:text-[3.5rem] xl:text-[4rem]">{seasonLabel(next)}</h2>
          {exit ? (
            <p className="mt-4 text-[17px] leading-snug">
              <span className="block text-[15px]">{s.path.ch === CHAPTERS.length ? C.CHAPTER.goals : S.chapterGoal}</span>
              <span className="font-bold">{C.GOAL[exit.id]}</span>
            </p>
          ) : null}
        </div>
        <ul className="grid gap-2">
          <Fact art={<span className="display text-3xl font-bold tabular-nums">{age}</span>} title={S.age(age)} line={loss >= 0.05 ? S.decline(signed(C, -loss, 1)) : S.ageLine} />
          {was?.done ? <Fact art={<CheckIcon className="size-8" />} title={C.GOLDEN.met} line={ambitionText(C, was.id)} /> : null}
          {joins ? (
            <Fact art={<TeamMark id={joins.org} name={joins.name} size="md" />} title={joins.name} line={C.GOLDEN.promised(joins.name, seasonLabel(next))} />
          ) : t ? (
            <Fact
              art={<TeamMark id={t.org} name={t.name} size="md" />}
              title={ends ? S.free : S.stays(t.name)}
              line={ends ? S.freeLine(t.name) : t.kind !== "org" ? S.trio(matesOf(s).map((m) => m.n)) : [t.goal ? S.goal(C.OBJECTIVE[t.goal.id]) : null, t.endSeason !== null ? S.until(seasonLabel(t.endSeason)) : null].filter(Boolean).map((x) => <span key={x} className="block">{x}</span>)}
            />
          ) : (
            <Fact art={<ItemArt id="agent" className="absolute inset-0 size-full p-1" />} title={S.noTeam} line={S.noTeamLine} />
          )}
          {age === PC_TIME.rlcsAge ? <Fact art={<ItemArt id="circuit" className="absolute inset-0 size-full p-1" />} title={S.eligible} line={S.eligibleLine} /> : null}
        </ul>
      </Field>
      {ambitions?.length ? <AmbitionPick C={C} list={ambitions} value={ambition} onPick={onAmbition} /> : null}
      {traits.length ? (
        <section>
          <h2 className="section-title mb-3 mt-6 flex items-center gap-1.5">
            {R.pick}
            <Hint label={R.pick}>{R.pickNote}</Hint>
          </h2>
          <div role="radiogroup" aria-label={R.pick} className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {traits.map((x) => (
              <button key={x} type="button" role="radio" aria-checked={trait === x} onClick={() => (sfx.pick(), onTrait(x))} className={cx("panel flex items-center gap-4 p-4 text-left transition-colors sm:flex-col sm:items-start sm:gap-3 sm:p-5", trait === x ? "picked" : "hover:border-line-strong")}>
                <TraitArt t={x} className="size-20 shrink-0 sm:size-32 sm:self-center" />
                <span className="min-w-0">
                  <span className="display block text-xl font-bold leading-tight text-ink sm:text-2xl">{C.TRAIT[x].n}</span>
                  <span className="mt-1 block text-[15px] leading-snug text-sub">{C.TRAIT[x].d}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title mb-3">{C.CHAPTER.list[s.path.ch - 1].n}</h2>
            <GoalList C={C} s={s} />
          </section>
          <LegacyBoard C={C} s={s} />
        </div>
      )}
    </div>
  );
}
