"use client";

/** Player Career: the ambition of the season: how far it is, and the three to choose from (PC106). */

import { useMemo } from "react";
import { AMBITIONS, type AmbitionId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ambitionAt, ambitionGain } from "@/engine/player/ambitions";
import { topPlace } from "@/engine/player/board";
import type { PlayerSave } from "@/engine/player/types";
import { worldBest } from "@/engine/player/vote";
import { Hint } from "@/components/ui/Hint";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { num, signed } from "./shared";

export const ambitionText = (C: PlayerCopy, id: AmbitionId): string => C.GOLDEN.k[id](AMBITIONS[id].of);

/** What the row of the home says beside it: a count, or his place in the vote today. */
export function useAmbition(C: PlayerCopy, s: PlayerSave): { text: string; done: boolean; tail?: string; note?: string; at?: number } | null {
  const id = s.ambition?.id;
  const place = useMemo(() => (id === "goldenBoost" || id === "worldBest" ? worldBest(s).place : id === "ladderTop" ? (topPlace(s)?.place ?? null) : null), [id, s]);
  const now = ambitionAt(s);
  if (!s.ambition || !id || !now) return null;
  const { v, of, late } = now;
  const tail = place ? C.GOLDEN.placeNow(place) : id === "goodYear" ? C.UI.of(num(C, v, 1), num(C, of, 1)) : of > 1 && id !== "ladderTop" && !late ? C.UI.of(num(C, v), num(C, of)) : undefined;
  return { text: ambitionText(C, id), done: s.ambition.done === true, tail, note: late ? C.GOLDEN.atEnd : undefined, at: !late && of > 1 && v > 0 && id !== "ladderTop" ? Math.min(1, v / of) : undefined };
}

export function AmbitionPick({ C, list, value, onPick }: { C: PlayerCopy; list: readonly AmbitionId[]; value: AmbitionId | null; onPick: (id: AmbitionId) => void }) {
  const G = C.GOLDEN;
  return (
    <section>
      <h2 className="section-title mb-3 mt-6 flex items-center gap-1.5">
        {G.pick}
        <Hint label={G.pick}>{G.ambitionHint}</Hint>
      </h2>
      <div role="radiogroup" aria-label={G.pick} className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {list.map((id) => (
          <button key={id} type="button" role="radio" aria-checked={value === id} onClick={() => (sfx.pick(), onPick(id))} className={cx("panel flex flex-col p-4 text-left transition-colors sm:p-5", value === id ? "picked" : "hover:border-line-strong")}>
            <span className="text-[13px] text-sub">{G.tier[AMBITIONS[id].tier]}</span>
            <span className="display mt-1 block text-xl font-bold leading-tight text-ink sm:text-2xl">{ambitionText(C, id)}</span>
            <span className="mt-auto pt-3 text-[15px] font-semibold text-ink">{G.gives(signed(C, ambitionGain(id), 1))}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
