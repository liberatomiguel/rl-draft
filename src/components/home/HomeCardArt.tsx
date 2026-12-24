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

export function HomeCardArt() {
  return (
    <div className="pointer-events-none flex h-full items-center pr-3 sm:pr-5" aria-hidden>
      {/* Each card lies over the edge of the one before it, so every overall and name stays whole. */}
      {HOME_CARDS.map((card, i) => (
        <div key={card.id} className={cx("relative min-w-0 flex-1", i > 0 && "-ml-[12%]", i === 1 && "-translate-y-[5%]")}><Face card={card} main={i === 1} /></div>
      ))}
    </div>
  );
}
