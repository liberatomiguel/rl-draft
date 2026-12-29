"use client";

/**
 * What the player shows. The special cards: the best one owned, whole, beside
 * how far each rarity's album is (`SpecialsBoard`; the lead card is the place
 * a card picked by the player would take). Then the badges. A third board can
 * join the grid without moving these two.
 */

import { useMemo } from "react";
import { useCopy } from "@/content/copy";
import { specialCards } from "@/data";
import { isNationalSpecialId } from "@/data/counts";
import { isSpecialPersonRarity, resolveSpecial } from "@/engine/cards";
import { lockerItems } from "@/engine/cosmetics";
import type { SpecialRarity } from "@/engine/types";
import { GameCard } from "@/components/cards/GameCard";
import { BadgeEmblem, useCosmeticCopy } from "@/components/cosmetics/CosmeticViews";
import { AppLink } from "@/components/ui/AppLink";
import { Button, buttonClass } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

/** The album's rarities, the rarest first; it is also the order in which a card leads. */
const ORDER: readonly SpecialRarity[] = ["hall_of_fame", "hof_contender", "legendary", "mythic", "specialist", "epic", "breakout", "rare", "legacy"];
const rankOf = (r: SpecialRarity) => { const i = ORDER.indexOf(r); return i < 0 ? ORDER.length : i; };

/** The badges a board shows before the locker takes over: rows of four, two at least. */
const BADGES_SHOWN = 12;
const BADGE_PLACES = 8;

export function SpecialsBoard({ unlocked, total }: { unlocked: Readonly<Record<string, unknown>>; total: number }) {
  const { PROFILE_UI: P, RARITY_LABELS } = useCopy();
  const { owned, best, rows } = useMemo(() => {
    const own = specialCards.filter((s) => unlocked[s.id] && !isNationalSpecialId(s.id));
    return {
      owned: own.length,
      best: [...own].sort((a, b) => rankOf(a.rarity) - rankOf(b.rarity) || b.overall - a.overall)[0] ?? null,
      rows: ORDER.map((r) => ({
        r,
        have: own.filter((s) => s.rarity === r).length,
        of: specialCards.filter((s) => s.rarity === r && !isSpecialPersonRarity(s.rarity)).length,
      })).filter((x) => x.of > 0),
    };
  }, [unlocked]);
  return (
    <section className="panel flex flex-col p-4 sm:p-5">
      <BoardHead title={P.specialCards} have={owned} total={total} />
      <div className="mt-4 flex flex-1 items-start gap-5 max-sm:mt-3 max-sm:flex-col max-sm:gap-3 sm:gap-7">
        {best ? (
          <div className="w-52 shrink-0 max-sm:mx-auto max-sm:w-36">
            <GameCard card={resolveSpecial(best)} showOverall fluid size="md" />
          </div>
        ) : (
          <p className="flex w-52 shrink-0 self-stretch rounded-2xl border border-dashed border-line-strong p-5 text-sm leading-relaxed text-sub max-sm:w-full max-sm:p-3 max-sm:leading-snug sm:min-h-72 sm:items-center">{P.specialsEmpty}</p>
        )}
        <div className="flex w-full min-w-0 flex-1 flex-col self-stretch">
          <ul className="mb-5 space-y-2.5 max-sm:mb-3 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6 max-sm:gap-y-1.5 max-sm:space-y-0">
            {rows.map((x) => (
              <li key={x.r} className="grid grid-cols-[7.5rem_minmax(0,1fr)_3.25rem] items-center gap-3 text-sm max-sm:flex max-sm:justify-between max-sm:gap-2">
                <span className="truncate text-sub">{RARITY_LABELS[x.r]}</span>
                <span aria-hidden className="h-2 overflow-hidden rounded-sm bg-white/[0.07] max-sm:hidden">
                  <span className="block h-full bg-ink/80" style={{ width: `${(x.have / x.of) * 100}%` }} />
                </span>
                <span className="text-right tabular-nums text-ink">{x.have}/{x.of}</span>
              </li>
            ))}
          </ul>
          <AppLink href="/collection" className={`${buttonClass("secondary", "md")} mt-auto self-start max-sm:w-full`}>{P.openCollection}</AppLink>
        </div>
      </div>
    </section>
  );
}

export function BadgesBoard({ owned, onOpen }: { owned: Record<string, string>; onOpen: () => void }) {
  const { PROFILE_UI: P } = useCopy();
  const copy = useCosmeticCopy();
  const { owned: badges, locked } = lockerItems(owned, "badge");
  const shown = badges.slice(0, BADGES_SHOWN);
  const more = badges.length - shown.length;
  const places = Math.min(shown.length > BADGE_PLACES ? BADGES_SHOWN : BADGE_PLACES, badges.length + locked.length);
  return (
    <section className="panel flex flex-col p-4 sm:p-5">
      <BoardHead title={P.showcaseTitle} have={badges.length} total={badges.length + locked.length} />
      {badges.length === 0 ? <p className="mt-4 text-sm text-sub">{P.showcaseEmpty}</p> : null}
      <ul className="mb-5 mt-4 grid grid-cols-4 gap-2 max-sm:mb-3 max-sm:mt-3">
        {/* The empty places are badges left to win. */}
        {Array.from({ length: places }, (_, i) => {
          const b = shown[i];
          return (
            // A phone shows one row of the places still empty.
            <li key={b?.id ?? i} className={!b && i >= 4 ? "max-sm:hidden" : undefined}>
              {b ? (
                <button type="button" onClick={onOpen} title={`${copy.name(b.id)}, ${copy.tier(b.tier)}`} className="flex aspect-square w-full items-center justify-center rounded-lg bg-white/[0.04] transition-colors hover:bg-white/[0.09]">
                  <BadgeEmblem badge={b} size={56} sparkles={false} />
                </button>
              ) : (
                <span aria-hidden className="block aspect-square rounded-lg bg-white/[0.025]" />
              )}
            </li>
          );
        })}
      </ul>
      <Button onClick={onOpen} aria-haspopup="dialog" className="mt-auto self-start max-sm:w-full">
        {more > 0 ? P.showcaseMore(more) : P.openLocker}
      </Button>
    </section>
  );
}

function BoardHead({ title, have, total }: { title: string; have: number; total: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="card-title">{title}</h3>
        <p className="display text-xl font-bold leading-none tabular-nums text-ink">{have}<span className="text-base text-sub">/{total}</span></p>
      </div>
      <div className="mt-3"><ProgressBar value={total > 0 ? have / total : 0} tone="orange" label={title} /></div>
    </div>
  );
}
