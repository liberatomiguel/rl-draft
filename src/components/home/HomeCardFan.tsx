"use client";

/**
 * Three special cards, fanned: what the draft is about. The same skins and
 * layers as a card in the collection grid (`SpecialFace` in its light form),
 * without the dataset the live card needs for its crest.
 */

import Image from "next/image";
import { CountryChip } from "@/components/ui/Badge";
import { skinClasses, skinOf, skinPhase, specialBuffLabel, hasPoly } from "@/components/cards/cardSkins";
import { useCopy } from "@/content/copy";
import { orgLogoSrc } from "@/lib/assets";
import { cx } from "@/lib/util";
import { HOME_CARDS, type HomeCard } from "./homeCards";

const PLACE = [
  "-mr-[13%] rotate-[-7deg] translate-y-[5%] sm:-mr-[21%]",
  "z-10",
  "-ml-[13%] rotate-[7deg] translate-y-[5%] sm:-ml-[21%]",
] as const;

export function HomeCardFan({ className }: { className?: string }) {
  return (
    <div className={cx("pointer-events-none flex items-center justify-center", className)} aria-hidden>
      {HOME_CARDS.map((card, i) => (
        <div key={card.id} className={cx("w-[36%] shrink-0 sm:w-[48%]", PLACE[i])}>
          <Face card={card} first={i === 1} />
        </div>
      ))}
    </div>
  );
}

function Face({ card, first }: { card: HomeCard; first: boolean }) {
  const { RARITY_LABELS, DRAFT_UI } = useCopy();
  const skin = skinOf(card.special);
  const buff = specialBuffLabel(card.special.effect, true);
  const crest = orgLogoSrc(card.logo, 24);
  return (
    <div className={cx(skinClasses(skin), `sc-ph${skinPhase(card.id)}`, "sc-lite w-full [--sc-pad:0.5rem] md:[--sc-pad:0.75rem]")}>
      <div className="sc-glow" />
      <div className="sc-frame">
        <div className="sc-body">
          <Image
            src={`/cards/specials/${card.id}.png`}
            alt=""
            fill
            sizes="(max-width: 639px) 40vw, 256px"
            decoding="async"
            preload={first}
            className="sc-photo object-cover object-[center_15%]"
          />
          <div className="sc-artover" />
          {hasPoly(skin) && skin.fxLevel >= 4 ? <div className="sc-poly" /> : null}
          <div className="sc-plate" />
          <div className="sc-sweep" />
          <div className="sc-hud sc-top">
            <div className="sc-left">
              <span className="ovr-num display text-2xl font-bold md:text-3xl">{card.special.overall}</span>
              <span className="sc-role-tag display mt-1 inline-flex items-center rounded border border-blue-400/50 px-1 py-px text-[8px] font-bold uppercase leading-none tracking-[0.12em] text-blue-200">
                {DRAFT_UI.player}
              </span>
            </div>
            <div className="sc-corner">
              <CountryChip code={card.country} />
              {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts */}
              {crest ? <img src={crest} alt="" width={24} height={24} decoding="async" className="h-6 w-6 object-contain" /> : null}
            </div>
          </div>
          <div className="flex-1" />
          <div className="sc-hud min-w-0">
            <div className="flex items-baseline justify-between gap-1.5">
              <p className="sc-name display min-w-0 truncate text-xs font-bold uppercase tracking-wide text-white md:text-sm">{card.name}</p>
              <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wider text-white/55 max-sm:hidden">{card.season}</span>
            </div>
            <div className="sc-divider" />
            <p className="sc-title min-w-0 truncate text-[10px] font-semibold uppercase">{card.special.title}</p>
            <div className="mt-1.5 flex min-w-0 items-center justify-between gap-1 max-sm:hidden">
              <span className="sc-pill sc-pill-r display">{RARITY_LABELS[card.special.rarity]}</span>
              {buff ? <span className="sc-pill sc-pill-b display">{buff}</span> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
