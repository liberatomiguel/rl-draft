"use client";

/** Player Career: a special card of the collection as his inspiration (its attributes are learned 10% faster). */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { specialCardById } from "@/data";
import { resolveSpecial } from "@/engine/cards";
import { mentorStats } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { AppLink } from "@/components/ui/AppLink";
import { GameCard } from "@/components/cards/GameCard";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { useProfileStore } from "@/store/profileStore";
import { Field } from "./profile/Field";
import { colorOf } from "./shared";

const FIRST = 10;
/** Of those, the rows of two a phone opens with. */
const PHONE_FIRST = 4;
/** The best ones that teach something, for a collection that has none yet. */
const SAMPLES = [...specialCardById.values()]
  .filter((c) => mentorStats(c.id).length > 0)
  .sort((a, b) => b.overall - a.overall || a.id.localeCompare(b.id))
  .slice(0, 5)
  .map((c) => c.id);

/** The cards that can teach: unlocked, and with an attribute to give. Best first. */
export function mentorChoices(unlocked: Record<string, string>): string[] {
  return Object.keys(unlocked)
    .filter((id) => mentorStats(id).length > 0)
    .sort((a, b) => (specialCardById.get(b)?.overall ?? 0) - (specialCardById.get(a)?.overall ?? 0) || a.localeCompare(b));
}

export function MentorCard({ id }: { id: string }) {
  const card = specialCardById.get(id);
  return card ? <GameCard card={resolveSpecial(card)} showOverall fluid lite tilt="off" size="sm" /> : null;
}

const Teaches = ({ C, id }: { C: PlayerCopy; id: string }) => (
  <span className="mt-2 block px-1 text-[13px] leading-snug">
    {mentorStats(id).map((k) => (
      <span key={k} className="flex justify-between gap-2 text-sub">
        {C.ATTR[k]}
        <span className="font-semibold text-good">+10%</span>
      </span>
    ))}
  </span>
);

const GRID = "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 min-[1400px]:grid-cols-5";

export function InspirationView({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const M = C.SELF.mentor;
  const unlocked = useProfileStore((x) => x.unlockedSpecials);
  const [all, setAll] = useState(false);
  const list = mentorChoices(unlocked);
  const shown = all ? list : list.slice(0, FIRST);
  const card = s.mentor ? specialCardById.get(s.mentor) : undefined;
  const pick = (id: string | null) => {
    sfx.pick();
    playerActions.setMentor(id);
  };
  return (
    <div className="space-y-4">
      <Field c={colorOf(s)} className="flex items-center gap-4 p-4 sm:gap-8 sm:p-6">
        <div className={cx("w-32 shrink-0 sm:w-48", !card && "opacity-70")}>
          <MentorCard id={card?.id ?? SAMPLES[0]} />
        </div>
        <div className="min-w-0">
          <h2 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{card ? card.title : M.none}</h2>
          {card ? (
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {mentorStats(card.id).map((k) => (
                <li key={k}>
                  <span className="display block text-3xl font-bold leading-none">+10%</span>
                  <span className="mt-1 block text-[15px] font-semibold">{C.ATTR[k]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2.5 text-[15px] leading-snug">{list.length ? C.PLAYER.inspirationNote : C.PLAYER.inspirationEmpty}</p>
          )}
          {card ? (
            <button type="button" className="club-button club-button-quiet mt-4" onClick={() => pick(null)}>
              {M.drop}
            </button>
          ) : list.length ? null : (
            <AppLink href="/collection" className="club-button mt-4">
              {C.PLAYER.inspirationGo}
            </AppLink>
          )}
        </div>
      </Field>
      <section className="panel p-4 sm:p-5">
        <h2 className="card-title">{list.length ? M.yours : M.samples}</h2>
        {list.length ? (
          <div role="radiogroup" aria-label={C.PLAYER.inspiration} className={cx("mt-3", GRID)}>
            {shown.map((id, i) => (
              <button key={id} type="button" role="radio" aria-checked={s.mentor === id} aria-label={specialCardById.get(id)?.title} onClick={() => pick(s.mentor === id ? null : id)} className={cx("rounded-xl p-2 text-left transition-colors", s.mentor === id ? "picked" : "hover:bg-white/[0.05]", !all && i >= PHONE_FIRST && "max-sm:hidden")}>
                <span className="pointer-events-none block">
                  <MentorCard id={id} />
                </span>
                <Teaches C={C} id={id} />
              </button>
            ))}
          </div>
        ) : (
          <ul className={cx("mt-3", GRID)}>
            {SAMPLES.map((id) => (
              <li key={id} className="p-2 max-[1399px]:nth-[n+5]:hidden sm:max-xl:nth-[n+4]:hidden max-sm:nth-[n+3]:hidden">
                <MentorCard id={id} />
                <Teaches C={C} id={id} />
              </li>
            ))}
          </ul>
        )}
        {list.length > PHONE_FIRST && !all ? (
          <Button className={cx("mt-4 max-sm:w-full", list.length <= FIRST && "sm:hidden")} onClick={() => setAll(true)}>
            {M.more(list.length)}
          </Button>
        ) : null}
      </section>
    </div>
  );
}
