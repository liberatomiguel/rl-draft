"use client";

/** Player Career: a special card of the collection as mentor (its attributes are learned 10% faster). */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { specialCardById } from "@/data";
import { resolveSpecial } from "@/engine/cards";
import { mentorStats } from "@/engine/player/programs";
import { AppLink } from "@/components/ui/AppLink";
import { GameCard } from "@/components/cards/GameCard";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/util";

const FIRST = 8;
/** The best four that teach something, for a collection that has none yet. */
const SAMPLES = [...specialCardById.values()]
  .filter((c) => mentorStats(c.id).length > 0)
  .sort((a, b) => b.overall - a.overall || a.id.localeCompare(b.id))
  .slice(0, 4)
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

export function MentorPicker({ C, value, onPick, unlocked }: { C: PlayerCopy; value: string | null; onPick: (id: string | null) => void; unlocked: Record<string, string> }) {
  const [all, setAll] = useState(false);
  const list = mentorChoices(unlocked);
  const shown = all ? list : list.slice(0, FIRST);
  if (!list.length)
    return (
      <div>
        <p className="text-[15px] text-sub">{C.PLAYER.inspirationEmpty}</p>
        {/* What he could be learning from: a few of the cards still to unlock. */}
        <ul className="mt-4 grid grid-cols-2 gap-3 opacity-60 sm:grid-cols-4" aria-hidden>
          {SAMPLES.map((id) => (
            <li key={id} className="pointer-events-none p-2">
              <MentorCard id={id} />
              <span className="mt-1.5 block px-1 text-[13px] text-sub">{mentorStats(id).map((k) => C.ATTR[k]).join(", ")}</span>
            </li>
          ))}
        </ul>
        <AppLink href="/collection" className="mt-3 inline-flex min-h-11 items-center text-[15px] font-semibold text-ink underline underline-offset-4">
          {C.PLAYER.inspirationGo}
        </AppLink>
      </div>
    );
  return (
    <div>
      <div role="radiogroup" aria-label={C.PLAYER.inspiration} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {shown.map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={value === id}
            aria-label={specialCardById.get(id)?.title}
            onClick={() => onPick(value === id ? null : id)}
            className={cx("rounded-xl p-2 text-left transition-colors", value === id ? "picked" : "hover:bg-white/[0.04]")}
          >
            <span className="pointer-events-none block">
              <MentorCard id={id} />
            </span>
            <span className="mt-1.5 block px-1 text-[13px] text-sub">{mentorStats(id).map((k) => C.ATTR[k]).join(", ")}</span>
          </button>
        ))}
      </div>
      {list.length > FIRST && !all ? (
        <Button variant="ghost" className="mt-3" onClick={() => setAll(true)}>
          {C.UI.all}
        </Button>
      ) : null}
    </div>
  );
}
