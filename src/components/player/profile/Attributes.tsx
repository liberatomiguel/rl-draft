"use client";

/** Player Career: the attributes. Where each one is, where the season began, what the last weeks gave it and what trains it. */

import { STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ARCHETYPE_STATS } from "@/engine/player/growth";
import { attrsAtStart, lastGains, trainerOf } from "@/engine/player/profileView";
import { MENTOR_FROM, mentorStats } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { BoltIcon, ChevronRightIcon, StarIcon } from "@/components/ui/icons";
import { Delta, colorOf, go } from "../shared";
import { Radar } from "./Radar";
import type { Train } from "./useTrain";

const at = (v: number) => `${Math.min(100, Math.max(0, ((v - 30) / 69) * 100)).toFixed(1)}%`;
const ROW = "lg:grid lg:grid-cols-[8.5rem_minmax(0,1fr)_2.75rem_5rem_5rem_10.5rem] lg:items-center lg:gap-x-4";

export function Attributes({ C, s, train }: { C: PlayerCopy; s: PlayerSave; train: Train }) {
  const S = C.SELF;
  const { attrs } = s.me;
  const from = attrsAtStart(s);
  const last = lastGains(s);
  const own = ARCHETYPE_STATS[s.me.archetype];
  const card = s.path.ch >= MENTOR_FROM ? mentorStats(s.mentor) : [];
  const { accent } = colorOf(s);
  const moved = STATS.some((k) => Math.abs(attrs[k] - from[k]) >= 0.5);
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{S.attrs}</h2>
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-sub">
          {own.length ? (
            <span className="flex items-center gap-1.5">
              <BoltIcon className="size-4 text-amber-300" />
              {S.fast}
            </span>
          ) : null}
          {card.length ? (
            <span className="flex items-center gap-1.5">
              <StarIcon className="size-4 text-blue-bright" />
              {S.inspired}
            </span>
          ) : null}
        </span>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-6 gap-y-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <figure className="mx-auto w-full max-w-80">
          <Radar C={C} attrs={attrs} from={moved ? from : undefined} tone={accent} className="w-full" />
          {moved ? (
            <figcaption className="flex items-center justify-center gap-2 text-[13px] text-sub">
              <span aria-hidden className="w-6 border-t-2 border-dashed border-ink/75" />
              {S.before}
            </figcaption>
          ) : null}
        </figure>
        <div className="min-w-0">
          <div aria-hidden className={`hidden pb-2 text-[13px] text-sub ${ROW}`}>
            <span className="col-start-3 text-right">{S.cols.now}</span>
            <span className="text-right">{S.cols.weeks}</span>
            <span className="text-right">{S.cols.season}</span>
            <span className="pl-3">{S.cols.by}</span>
          </div>
          <ul className="divide-y divide-line border-line lg:border-t">
            {STATS.map((k) => {
              const p = trainerOf(s, k);
              const up = attrs[k] - from[k];
              return (
                <li key={k} title={C.ATTR_DESC[k]} className={`max-lg:py-2.5 lg:min-h-[3.25rem] ${ROW}`}>
                  <div className="flex items-center justify-between gap-3 lg:contents">
                    <span className="flex min-w-0 items-center gap-1.5 text-[15px] font-semibold text-ink">
                      <span className="truncate">{C.ATTR[k]}</span>
                      {own.includes(k) ? <BoltIcon className="size-4 shrink-0 text-amber-300" /> : null}
                      {card.includes(k) ? <StarIcon className="size-4 shrink-0 text-blue-bright" /> : null}
                    </span>
                    <span className="flex items-baseline gap-3 lg:contents">
                      <span className="text-right text-[13px] font-semibold tabular-nums lg:order-5 lg:text-[15px]">{Math.abs(up) >= 0.1 ? <Delta v={up} /> : <span className="text-faint max-lg:hidden">0</span>}</span>
                      <span className="display text-right text-2xl font-bold tabular-nums leading-none text-ink lg:order-3">{Math.floor(attrs[k])}</span>
                    </span>
                  </div>
                  <div className="relative h-2 overflow-hidden rounded-full bg-white/8 max-lg:mt-2 lg:order-2">
                    <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: at(attrs[k]), background: accent }} />
                    {up >= 0.5 ? <span className="absolute inset-y-0 w-0.5 bg-ink" style={{ left: at(from[k]) }} /> : null}
                  </div>
                  <span className="hidden text-right text-[15px] font-semibold tabular-nums lg:order-4 lg:block">{Math.abs(last[k]) >= 0.005 ? <Delta v={last[k]} digits={2} /> : <span className="text-faint">0</span>}</span>
                  <button type="button" onClick={() => (!p ? go("compete", "ranked") : train.lock ? go("player", "training") : train.open(p))} className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg text-left text-[15px] text-sub transition-colors hover:text-ink lg:order-6 lg:min-h-9 lg:bg-white/[0.04] lg:px-3 lg:hover:bg-white/[0.08]">
                    <span className="min-w-0 truncate">
                      <span className="lg:sr-only">{S.cols.by} </span>
                      <span className="font-semibold text-ink">{p ? C.PROGRAM[p].n : C.ACT.ranked.n}</span>
                    </span>
                    <ChevronRightIcon className="size-4 shrink-0" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
