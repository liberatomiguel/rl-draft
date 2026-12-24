"use client";

/** Player Career: the last chapter. The whole career on one page. */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { legacyOf, legacyTier } from "@/engine/player/legacy";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { playerActions } from "@/store/playerStore";
import { CardsBoard, HistoryBoard, LegacyBoard, NumbersBoard, RecordsBoard, TitlesBoard } from "./Record";
import { PlayerCard } from "./shared";

export function RetiredScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const R = C.RETIRED;
  const [copied, setCopied] = useState(false);
  const end = s.retired!;
  const best = [...s.cards].sort((a, b) => b.ovr - a.ovr)[0];
  const won = (k: string) => s.titles.filter((t) => t.kind === k).length;
  const legacy = Math.round(legacyOf(s));
  const share = async () => {
    try {
      await navigator.clipboard.writeText(R.shareText({ name: s.me.name, ovr: Math.floor(s.me.peakOvr), worlds: won("worlds"), majors: won("major"), regionals: won("regional"), legacy, tier: C.PLAYER.tiers[legacyTier(legacy).tier] }));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="page-title">
            <span className="title-slab">{s.me.name}</span>
          </h1>
          <p className="mt-2 text-[17px] text-sub">{R.line(seasonLabel(0), seasonLabel(end.s), end.age)}</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => void share()}>{copied ? R.shared : R.share}</Button>
          <Button variant="primary" onClick={() => playerActions.select(null)}>
            {R.new}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[19rem_minmax(0,1fr)_minmax(0,1fr)]">
        <PlayerCard C={C} me={s.me} attrs={best?.attrs} ovr={s.me.peakOvr} team={best?.team} org={best?.org} kicker={R.peak} className="self-start max-lg:max-w-xs" />
        <div className="min-w-0 space-y-4">
          <LegacyBoard C={C} s={s} />
          <TitlesBoard C={C} s={s} />
        </div>
        <div className="min-w-0 space-y-4">
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title">{R.road}</h2>
            <ol className="mt-2 divide-y divide-line">
              {s.path.at.map((x) => (
                <li key={x.n} className="flex items-baseline justify-between gap-3 py-2 text-[15px]">
                  <span className="text-ink">{C.CHAPTER.list[x.n - 1].n}</span>
                  <span className="shrink-0 text-sub">
                    {seasonLabel(x.s)}, {C.COMPETE.weekOf(x.w).toLowerCase()}
                  </span>
                </li>
              ))}
            </ol>
          </section>
          <NumbersBoard C={C} s={s} />
          <RecordsBoard C={C} s={s} />
        </div>
      </div>
      <HistoryBoard C={C} s={s} />
      <CardsBoard C={C} s={s} />
    </div>
  );
}
