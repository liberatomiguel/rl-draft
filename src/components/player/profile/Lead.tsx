"use client";

/** Player Career: himself, on his colour. His name, his overall and its whole line, his car, and what his game asks for now. */

import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt } from "@/engine/player/calendar";
import { overallOf } from "@/engine/player/growth";
import { attrsAtStart, nextWork } from "@/engine/player/profileView";
import type { PlayerSave } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { CarStage } from "../garage/CarStage";
import { TeamMark, colorOf, go, num, ovrText, signed } from "../shared";
import { useCountryNames } from "./country";
import { Curve } from "./Curve";
import { Field } from "./Field";
import type { Train } from "./useTrain";

export function ProfileLead({ C, s, train }: { C: PlayerCopy; s: PlayerSave; train: Train }) {
  const S = C.SELF;
  const country = useCountryNames();
  const { me, team } = s;
  const now = overallOf(me.attrs);
  const up = Number((now - overallOf(attrsAtStart(s))).toFixed(1));
  const work = nextWork(s);
  return (
    <Field c={colorOf(s)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden sm:h-80">
        <CarStage s={s} className="!absolute inset-y-0 right-0 w-[70%] max-sm:right-[-18%] sm:w-[56%]" />
      </div>
      <div className="relative p-4 sm:min-h-80 sm:p-6">
        <h1 className="display text-[2.5rem] font-bold leading-[0.9] sm:max-w-[50%] sm:text-[3.5rem]">{me.name}</h1>
        <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[15px] font-semibold max-sm:max-w-[52%] sm:max-w-[46%]">
          <span className="flex items-center gap-2">
            <CountryChip code={me.country} />
            {country(me.country)}
          </span>
          <span>{C.UI.age(ageAt(s.clock.s))}</span>
          {team ? (
            <span className="flex min-w-0 items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded bg-[#0b1020]">
                <TeamMark id={team.org} name={team.name} size="xs" />
              </span>
              <span className="truncate">{team.name}</span>
            </span>
          ) : null}
        </p>
        <div className="mt-4 flex items-end gap-4 sm:mt-6 sm:gap-6">
          <span className="display text-[6.5rem] font-bold tabular-nums leading-[0.76] sm:text-[9.5rem]">{ovrText(me.attrs)}</span>
          <span className="pb-0.5">
            <span className="block text-[15px] font-semibold">{C.UI.overall}</span>
            {up ? (
              <span className="mt-1 block text-[15px]">
                <span className="display block text-3xl font-bold tabular-nums leading-none">{signed(C, up, 1)}</span>
                {S.season}
              </span>
            ) : null}
            {me.peakOvr - now > 0.5 ? <span className="block text-[15px]">{S.bestOvr(num(C, Math.floor(me.peakOvr)))}</span> : null}
          </span>
        </div>
        <p className="mt-5 text-[15px] leading-snug sm:max-w-[52%]">{train.lock ?? S.needs(C.ATTR[work.k], C.PROGRAM[work.p].n)}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {train.lock ? null : (
            <button type="button" className="club-button max-sm:flex-1 sm:min-w-40" onClick={() => train.open(work.p)}>
              {S.train}
            </button>
          )}
          <button type="button" className="club-button club-button-quiet max-sm:flex-1" onClick={() => go("player", "training")}>
            {S.programs}
          </button>
        </div>
      </div>
      {s.curve.length > 2 ? (
        <div className="px-3 pb-3 sm:px-4 sm:pb-4">
          <Curve C={C} s={s} className="club-day !bg-transparent" />
        </div>
      ) : null}
    </Field>
  );
}
