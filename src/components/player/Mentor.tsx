"use client";

/** Player Career: a special card of the collection as mentor (its attributes are learned 10% faster). */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { specialCardById } from "@/data";
import { resolveSpecial } from "@/engine/cards";
import { mentorStats } from "@/engine/player/week";
import { GameCard } from "@/components/cards/GameCard";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/util";

const FIRST = 8;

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
  if (!list.length) return <p className="text-sm text-sub">{C.TRAIN.mentorEmpty}</p>;
  return (
    <div>
      <p className="mb-3 text-xs text-sub">{C.TRAIN.mentorNote}</p>
      <div role="radiogroup" aria-label={C.TRAIN.mentor} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {shown.map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={value === id}
            aria-label={specialCardById.get(id)?.title}
            onClick={() => onPick(value === id ? null : id)}
            className={cx("rounded-[14px] border-2 p-1 text-left transition-colors", value === id ? "border-orange" : "border-transparent hover:border-line-strong")}
          >
            <span className="pointer-events-none block">
              <MentorCard id={id} />
            </span>
            <span className="mt-1.5 block px-1 text-xs text-sub">{mentorStats(id).map((k) => C.ATTR[k]).join(", ")}</span>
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
