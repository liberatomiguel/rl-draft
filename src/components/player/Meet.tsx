"use client";

/** Player Career: somebody from ranked wants to start a team. The third player and the name are his to choose, and the lineup shows both at once. */

import { useState, type ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { mmrAtLevel } from "@/engine/player/profileView";
import { topMmr } from "@/engine/player/ranked";
import type { Meet, PlayerSave, ScenePlayer } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RankBadge } from "@/components/ui/RankBadge";
import { proceduralCrestFor } from "@/components/career/OrgMark";
import { clubColorOf } from "@/lib/orgColor";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Field } from "./profile/Field";
import { TeamMark, go, ovrText, rankOf, rankText } from "./shared";

const colorOfName = (name: string) => clubColorOf({ colors: proceduralCrestFor(name, name).colors });

/** A seat of the lineup, on the team's colour. */
function Seat({ role, ovr, name, country, foot }: { role: string; ovr: ReactNode; name: string; country?: string; foot: string }) {
  return (
    <li className="club-day flex min-w-0 items-center gap-3 rounded-lg p-2.5 sm:flex-col sm:items-start sm:gap-2 sm:p-4">
      <span className="display w-11 shrink-0 text-[2rem] font-bold tabular-nums leading-none sm:text-[2.75rem]">{ovr}</span>
      <span className="min-w-0 flex-1 sm:w-full">
        <span className="flex items-center gap-2 text-[17px] font-bold leading-tight">
          {country ? <CountryChip code={country} /> : null}
          <span className="min-w-0 truncate">{name}</span>
        </span>
        <span className="block truncate text-[13px]">{foot}</span>
      </span>
      <span className="shrink-0 text-[13px] font-semibold sm:order-first">{role}</span>
    </li>
  );
}

/** Where he is and how far he could go, on the same bar. */
function Room({ C, p }: { C: PlayerCopy; p: ScenePlayer }) {
  const at = (v: number) => `${Math.min(100, Math.max(4, ((v - 30) / 69) * 100))}%`;
  return (
    <span className="mt-3 block">
      <span className="block text-[13px] text-sub">{C.SELF.meet.grows}</span>
      <span aria-hidden className="relative mt-1.5 block h-2 overflow-hidden rounded-full bg-white/8">
        <span className="absolute inset-y-0 left-0 rounded-full bg-good/45" style={{ width: at(p.p) }} />
        <span className="absolute inset-y-0 left-0 rounded-full bg-blue-bright" style={{ width: at(p.o) }} />
      </span>
    </span>
  );
}

export function MeetPanel({ C, s, m, onLater }: { C: PlayerCopy; s: PlayerSave; m: Meet; onLater: () => void }) {
  const [third, setThird] = useState(1);
  const [name, setName] = useState(0);
  const T = C.MEET;
  const S = C.SELF.meet;
  const him = m.thirds[third];
  const rank = (p: ScenePlayer) => rankOf(mmrAtLevel(p.o));
  return (
    <section className="space-y-4">
      <Field c={colorOfName(m.names[name])} className="p-4 sm:p-5">
        <div className="flex items-center gap-4">
          <span className="grid size-20 shrink-0 place-items-center rounded-xl bg-[#0b1020] sm:size-24">
            <TeamMark id={null} name={m.names[name]} size="lg" className="!size-14 sm:!size-[4.5rem]" />
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-semibold">{S.lineup}</p>
            <h2 className="display mt-1 text-balance text-[2rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{m.names[name]}</h2>
          </div>
        </div>
        <ol className="mt-4 grid gap-2 sm:grid-cols-3">
          <Seat role={S.you} ovr={ovrText(s.me.attrs)} name={s.me.name} country={s.me.country} foot={rankText(C, rankOf(topMmr(s)).index)} />
          <Seat role={S.him} ovr={Math.floor(m.partner.o)} name={m.partner.n} country={m.partner.c} foot={rankText(C, rank(m.partner).index)} />
          <Seat role={S.third} ovr={Math.floor(him.o)} name={him.n} country={him.c} foot={rankText(C, rank(him).index)} />
        </ol>
      </Field>

      <div className="panel p-4 sm:p-5">
        <h3 className="card-title">{T.third}</h3>
        <div role="radiogroup" aria-label={T.third} className="mt-3 grid gap-2 md:grid-cols-3 md:gap-3">
          {m.thirds.map((p, i) => (
            <button key={p.id} type="button" role="radio" aria-checked={third === i} onClick={() => (sfx.pick(), setThird(i))} className={cx("flex flex-col rounded-xl p-3.5 text-left transition-colors", third === i ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
              <span className="flex w-full items-center gap-3">
                <RankBadge rank={rank(p).badge} variant="menu" className="!size-14 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-[17px] font-semibold leading-tight text-ink">
                    {p.c ? <CountryChip code={p.c} /> : null}
                    <span className="truncate">{p.n}</span>
                  </span>
                  <span className="block truncate text-[13px] text-sub">{C.ARCH[p.k].n}</span>
                </span>
                <span className="display text-3xl font-bold tabular-nums leading-none text-ink">{Math.floor(p.o)}</span>
              </span>
              <span className="mt-3 block text-[15px] font-semibold text-ink">{T.kind[i].n}</span>
              <span className="block text-[13px] leading-snug text-sub">{T.kind[i].d}</span>
              <span className="mt-auto block w-full">
                <Room C={C} p={p} />
              </span>
            </button>
          ))}
        </div>
        <h3 className="card-title mt-6">{T.name}</h3>
        <div role="radiogroup" aria-label={T.name} className="mt-3 grid grid-cols-3 gap-2 md:gap-3">
          {m.names.map((x, i) => {
            const c = colorOfName(x);
            return (
              <button key={x} type="button" role="radio" aria-checked={name === i} onClick={() => (sfx.click(), setName(i))} className={cx("flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-center text-[15px] font-bold leading-tight transition-opacity sm:flex-row sm:gap-3 sm:px-4 sm:text-left sm:text-[17px]", name === i ? "outline outline-2 outline-offset-2 outline-ink" : "opacity-75 hover:opacity-100")} style={{ background: c.field, color: c.ink }}>
                <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
                  <TeamMark id={null} name={x} size="md" />
                </span>
                {x}
              </button>
            );
          })}
        </div>
      </div>
      <div className="action-dock flex flex-wrap items-center gap-2">
        <Button
          variant="primary"
          size="lg"
          className="max-sm:flex-1"
          onClick={() => {
            sfx.unlock();
            playerActions.formTrio(third, name);
            go("home");
          }}
        >
          {T.go}
        </Button>
        <Button size="lg" variant="ghost" onClick={onLater}>
          {T.later}
        </Button>
      </div>
    </section>
  );
}
