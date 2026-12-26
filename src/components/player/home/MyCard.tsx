"use client";

/** Player Career: his card on the home (PC59): who he is, his car, the six attributes, the best rank and the move he is known for, on the colour he plays in. */

import type { CSSProperties } from "react";
import { STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt } from "@/engine/player/calendar";
import { bestQueue } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { RankBadge } from "@/components/ui/RankBadge";
import { CarStage } from "../garage/CarStage";
import { InkBar } from "../compete/bits";
import { TeamMark, colorOf, go, num, ovrText, rankOf, rankText } from "../shared";

export function MyCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const c = colorOf(s);
  const q = bestQueue(s);
  const r = rankOf(q, s.me.q[q].mmr);
  const sign = s.me.sign;
  return (
    <section aria-label={D.card} className="club-field club-lead rounded-2xl" data-club-ink={c.tone} style={{ "--club": c.field, "--club-ink": c.ink } as CSSProperties}>
      <div className="flex items-start gap-3 px-4 pt-4">
        <span className="display text-[4rem] font-bold tabular-nums leading-[0.78]">{ovrText(s.me.attrs)}</span>
        <span className="min-w-0 flex-1">
          <span className="display block truncate text-2xl font-bold uppercase leading-none">{s.me.name}</span>
          <span className="mt-1.5 flex items-center gap-2 text-[13px] leading-tight">
            <CountryChip code={s.me.country} />
            <span className="min-w-0 truncate">
              {C.ARCH[s.me.archetype].n}, {ageAt(s.clock.s)}
            </span>
          </span>
        </span>
        {s.team ? (
          <button type="button" title={s.team.name} aria-label={s.team.name} onClick={() => go("team")} className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
            <TeamMark id={s.team.org} name={s.team.name} size="md" />
          </button>
        ) : null}
      </div>
      <CarStage s={s} className="-mb-2 h-36 w-full" />
      <dl className="grid grid-cols-2 gap-x-5 gap-y-2.5 px-4">
        {STATS.map((k) => (
          <div key={k}>
            <div className="flex items-baseline justify-between gap-2">
              <dt className="min-w-0 truncate text-[13px]">{C.ATTR[k]}</dt>
              <dd className="display text-lg font-bold tabular-nums leading-none">{Math.floor(s.me.attrs[k])}</dd>
            </div>
            <InkBar value={(s.me.attrs[k] - 30) / 69} label={C.ATTR[k]} className="mt-1 !h-1" />
          </div>
        ))}
      </dl>
      <div className="mt-4 flex items-center gap-3 border-t border-[color-mix(in_srgb,var(--club-ink)_18%,transparent)] px-4 py-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
          <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-10" />
        </span>
        <span className="min-w-0 flex-1 text-[15px] leading-tight">
          <span className="block truncate font-semibold">{rankText(C, r.index)}</span>
          <span className="block truncate text-[13px] tabular-nums">
            {C.QUEUE[q]}, {num(C, s.me.q[q].mmr)} MMR
          </span>
        </span>
        {sign ? (
          <span className="min-w-0 text-right text-[15px] leading-tight">
            <span className="block text-[13px]">{D.signature}</span>
            <span className="block truncate font-semibold">{C.MECH[sign].n}</span>
          </span>
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-1.5 px-3 pb-3">
        <button type="button" className="club-button club-button-quiet !min-h-11" onClick={() => go("player")}>
          {D.profile}
        </button>
        <button type="button" className="club-button club-button-quiet !min-h-11" onClick={() => go("life", "garage")}>
          {D.garage}
        </button>
      </div>
    </section>
  );
}
