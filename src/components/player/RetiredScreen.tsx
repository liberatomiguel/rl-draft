"use client";

/** Player Career: the last day. The whole career on one page. */

import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { playerActions } from "@/store/playerStore";
import { CardsBlock, HistoryBlock, LegacyBlock, RecordBlock, TitlesBlock } from "./TeamTab";
import { PlayerCard } from "./shared";

export function RetiredScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const end = s.retired!;
  const last = s.cards[s.cards.length - 1];
  const best = [...s.cards].sort((a, b) => b.ovr - a.ovr)[0] ?? last;
  return (
    <div className="space-y-6 px-3 pb-6 pt-4 md:px-0">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[17rem_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-64">
          <PlayerCard C={C} me={s.me} attrs={best?.attrs} ovr={s.me.peakOvr} team={best?.team} org={best?.org} kicker={C.RETIRED.peak} />
        </div>
        <div className="min-w-0 space-y-4">
          <div>
            <h1 className="title-slab text-xl md:text-2xl">{C.RETIRED.title}</h1>
            <div className="display mt-4 text-4xl font-bold leading-none text-ink">{s.me.name}</div>
            <p className="mt-2 text-sm text-sub">{C.RETIRED.line(seasonLabel(0), seasonLabel(end.s), end.age)}</p>
          </div>
          <LegacyBlock C={C} s={s} />
          <RecordBlock C={C} s={s} />
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
        <TitlesBlock C={C} s={s} />
        <HistoryBlock C={C} s={s} />
      </div>
      <CardsBlock C={C} s={s} />
      <Button variant="primary" size="lg" onClick={() => playerActions.select(null)}>
        {C.RETIRED.new}
      </Button>
    </div>
  );
}
