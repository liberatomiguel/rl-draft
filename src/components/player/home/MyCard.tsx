"use client";

/**
 * Player Career: his card on the home (PC59, PC65). A card like the ones of the draft: the metal of its frame follows
 * his overall, his car is the picture, and his team's colour is only the band under his name.
 */

import type { CSSProperties } from "react";
import { STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { baseRarityOf } from "@/engine/cards";
import { ageAt } from "@/engine/player/calendar";
import { overallOf } from "@/engine/player/growth";
import { repLevel } from "@/engine/player/social";
import { bestQueue } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { RankBadge } from "@/components/ui/RankBadge";
import { cx } from "@/lib/util";
import { CarStage } from "../garage/CarStage";
import { TeamMark, colorOf, compact, go, num, ovrText, rankOf, rankFull } from "../shared";

export function MyCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const c = colorOf(s);
  const q = bestQueue(s);
  const r = rankOf(q, s.me.q[q].mmr);
  const sign = s.me.sign;
  return (
    <section aria-label={D.card} className="mx-auto w-full sm:max-w-[20.5rem]">
      <button type="button" onClick={() => go("player")} aria-label={`${s.me.name}. ${D.profile}`} className={cx("card-frame card-metal block w-full p-3.5 text-left transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none", `card-${baseRarityOf(overallOf(s.me.attrs))}`)}>
        <span className="relative flex items-start justify-between gap-3">
          <span>
            <span className="display block text-[3.5rem] font-bold tabular-nums leading-[0.8] text-ink">{ovrText(s.me.attrs)}</span>
            <span className="mt-2.5 block text-[13px] font-semibold leading-none text-sub">{C.ARCH[s.me.archetype].n}</span>
          </span>
          <span className="flex items-center gap-2.5">
            <CountryChip code={s.me.country} />
            {s.team ? <TeamMark id={s.team.org} name={s.team.name} size="md" /> : null}
          </span>
        </span>
        <span className="card-texture relative -mt-5 block rounded-lg">
          <CarStage s={s} className="h-40 w-full" />
        </span>
        {/* His name, on the one stroke of his colour. */}
        <span className="relative flex items-center justify-between gap-3 rounded-md px-3 py-2" style={{ background: c.field, color: c.ink, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${c.ink} 18%, transparent)` } as CSSProperties}>
          <span className="display min-w-0 truncate text-2xl font-bold uppercase leading-none">{s.me.name}</span>
          <span className="shrink-0 text-[15px] font-semibold tabular-nums leading-none">{C.UI.age(ageAt(s.clock.s))}</span>
        </span>
        <span className="relative mt-3 grid grid-cols-3 gap-x-2 gap-y-2.5">
          {STATS.map((k) => (
            <span key={k} className="min-w-0 text-center">
              <span className="display block text-2xl font-bold tabular-nums leading-none text-ink">{Math.floor(s.me.attrs[k])}</span>
              <span className="mt-1 block truncate text-[13px] leading-tight text-sub">{C.ATTR[k]}</span>
            </span>
          ))}
        </span>
        <span className="relative mt-3 flex items-center gap-2.5 border-t border-white/10 pt-3">
          <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-10 shrink-0" />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[15px] font-semibold text-ink">{rankFull(C, r)}</span>
            <span className="block truncate text-[13px] tabular-nums text-sub">
              {C.QUEUE[q]}, {num(C, s.me.q[q].mmr)} MMR
            </span>
          </span>
          {sign ? (
            <span className="min-w-0 max-w-[45%] text-right leading-tight">
              <span className="block text-[13px] text-sub">{D.signature}</span>
              <span className="block truncate text-[15px] font-semibold text-ink">{C.MECH[sign].n}</span>
            </span>
          ) : null}
        </span>
      </button>
      <button type="button" onClick={() => go("player", "social")} className="panel mt-2 grid w-full grid-cols-2 px-4 py-2.5 text-left transition-colors hover:bg-white/[0.04] lg:hidden">
        <span>
          <span className="display block text-xl font-bold tabular-nums leading-none text-ink">{compact(C, s.me.fans)}</span>
          <span className="mt-1 block text-[13px] leading-tight text-sub">{C.SOCIAL.followers(s.me.fans)}</span>
        </span>
        <span>
          <span className="display block text-xl font-bold tabular-nums leading-none text-ink">{Math.floor(s.me.rep)}</span>
          <span className="mt-1 block text-[13px] leading-tight text-sub">{C.SOCIAL.repName[repLevel(s.me.rep)]}</span>
        </span>
      </button>
    </section>
  );
}
