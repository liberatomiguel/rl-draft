"use client";

/** Player Career: how he plays. His style, his signature move, the traits he picked and the card he looks up to. */

import { MECHS, PC_SEASON, type ProgramId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { specialCardById } from "@/data";
import { mentorStats } from "@/engine/player/programs";
import type { ArchetypeId, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { ChevronRightIcon, StarIcon } from "@/components/ui/icons";
import { MentorCard } from "../Mentor";
import { Pips } from "../programLock";
import { colorOf, go } from "../shared";
import { TraitArt } from "./art";
import { DrillArt } from "./DrillArt";

/** The training that looks the most like each way of playing. */
export const STYLE_PROGRAM: Record<ArchetypeId, ProgramId> = { mechanical: "freeplay", anchor: "defending", playmaker: "teamplay", icecold: "pressure", veteranmind: "rotation", allround: "shooting" };

export function StyleBoard({ C, s, className = "" }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const S = C.SELF;
  const { traits, sign, archetype } = s.me;
  const move = sign ? MECHS.find((m) => m.id === sign) : null;
  return (
    <section className={`panel overflow-hidden ${className}`}>
      <div className="grid sm:grid-cols-[17.5rem_minmax(0,1fr)]">
        <DrillArt p={STYLE_PROGRAM[archetype]} tone={colorOf(s).accent} className="aspect-[16/8] w-full sm:aspect-auto sm:h-full sm:min-h-60" />
        <div className="min-w-0 p-4 sm:p-5">
          <h2 className="display text-3xl font-bold uppercase leading-[0.95] text-ink">
            <span className="sr-only">{S.style}: </span>
            {C.ARCH[archetype].n}
          </h2>
          <p className="mt-2 text-[15px] leading-snug text-sub">{C.ARCH[archetype].d}</p>
          <button type="button" onClick={() => go("player", "mechanics")} className="mt-3 flex min-h-11 w-full items-center gap-3 border-y border-line py-2.5 text-left transition-colors hover:text-ink">
            <StarIcon className={`size-6 shrink-0 ${move ? "text-amber-300" : "text-faint"}`} />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-ink">{move ? C.MECH[move.id].n : S.sign}</span>
              <span className="block text-[13px] text-sub">{move ? S.signed : S.signNone}</span>
            </span>
            <ChevronRightIcon className="size-4 shrink-0 text-faint" />
          </button>
          <div className="mt-3 flex items-center justify-between gap-3">
            <h3 className="text-[15px] font-semibold text-ink">{S.traits}</h3>
            {traits.length ? <Pips v={traits.length} of={PC_SEASON.maxTraits} /> : null}
          </div>
          {traits.length ? (
            <ul className="mt-2 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {traits.map((x) => (
                <li key={x} className="flex min-w-0 items-center gap-3">
                  <TraitArt t={x} className="size-12 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold text-ink">{C.TRAIT[x].n}</span>
                    <span className="block text-[13px] leading-snug text-sub">{C.TRAIT[x].d}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-[15px] text-sub">{S.traitsNone}</p>
          )}
        </div>
      </div>
    </section>
  );
}

/** The card, and what it speeds up. */
export function InspirationBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const S = C.SELF;
  const card = s.mentor ? specialCardById.get(s.mentor) : undefined;
  return (
    <section className="panel flex flex-col p-4 sm:p-5">
      <h2 className="card-title">{C.PLAYER.inspiration}</h2>
      {card ? (
        <div className="mt-3 flex items-center gap-4">
          <div className="w-32 shrink-0">
            <MentorCard id={card.id} />
          </div>
          <div className="min-w-0">
            <ul className="space-y-1">
              {mentorStats(card.id).map((k) => (
                <li key={k} className="text-[15px] text-ink">
                  <span className="display block text-2xl font-bold leading-none text-good">+10%</span>
                  {C.ATTR[k]}
                </li>
              ))}
            </ul>
            <Button size="sm" className="mt-3" onClick={() => go("player", "inspiration")}>
              {S.swap}
            </Button>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-2 text-[15px] leading-snug text-sub">{S.noInspiration}</p>
          <Button className="mt-4 self-start" onClick={() => go("player", "inspiration")}>
            {S.pick}
          </Button>
        </>
      )}
    </section>
  );
}
