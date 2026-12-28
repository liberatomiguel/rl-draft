/** The draft's picture on the Home: a roster of three special cards, straight on the board. */

import Image from "next/image";
import { cx } from "@/lib/util";
import { SkinCard } from "@/components/cards/SkinCard";
import { HOME_CARDS, type HomeCard } from "./homeCards";

function Face({ card, main }: { card: HomeCard; main: boolean }) {
  return (
    <SkinCard
      id={card.id}
      rarity={card.rarity}
      overall={card.overall}
      name={card.name}
      plateClassName="max-sm:hidden"
      art={<Image src={`/cards/specials/${card.id}.png`} alt="" fill sizes="(max-width: 639px) 90px, 180px" decoding="async" preload={main} className="sc-photo object-cover object-[center_15%]" />}
    />
  );
}

/** A hand held open: each card turned a little more than the one before it, and lying over its edge, so every overall and name stays whole. */
const HAND = ["-rotate-[7deg] translate-y-[4%]", "-ml-[13%] -translate-y-[4%]", "-ml-[13%] rotate-[7deg] translate-y-[4%]"];

export function HomeCardArt() {
  return (
    <div className="pointer-events-none flex h-full items-center pr-3 sm:pr-6" aria-hidden>
      {HOME_CARDS.map((card, i) => (
        <div key={card.id} className={cx("relative min-w-0 flex-1", HAND[i])}><Face card={card} main={i === 1} /></div>
      ))}
    </div>
  );
}
