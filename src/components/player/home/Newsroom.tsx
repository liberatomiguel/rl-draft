"use client";

/** Player Career: the newsroom of the RLCS on the home (PC71): the story of the moment open, and two more a press away. The one pressed opens where it stands. */

import { useState } from "react";

import { wireText } from "@/content/player/wireText";
import type { PlayerCopy } from "@/content/playerCopy";
import { leadStory, wireOf, type WireStory } from "@/engine/player/wire";
import type { PlayerSave } from "@/engine/player/types";
import { AppLink } from "@/components/ui/AppLink";
import { SITE } from "@/config/site";
import { partnerLogoSrc } from "@/lib/assets";
import { cx } from "@/lib/util";
import { NewsArt } from "../NewsArt";
import { Head } from "../shared";

/** The story that is open: its picture, and the words under it. */
export function Story({ C, s, x, className }: { C: PlayerCopy; s: PlayerSave; x: WireStory; className?: string }) {
  const t = wireText(C, x);
  return (
    <article className={cx("overflow-hidden rounded-lg bg-white/[0.04]", className)}>
      <NewsArt C={C} s={s} x={x} size="lead" className="h-36 w-full sm:h-52" />
      <div className="p-4">
        <h3 className="display text-balance text-xl font-bold leading-[1.1] text-ink sm:text-[1.75rem]">{t.title}</h3>
        <p className="mt-1.5 text-[15px] leading-snug text-sub">{t.body}</p>
      </div>
    </article>
  );
}

/** Who stands behind the newsroom, as in the manager's career. */
export function NewsBy({ C, className }: { C: PlayerCopy; className?: string }) {
  const src = partnerLogoSrc("fiftyfifty");
  if (!src) return null;
  return (
    <AppLink href={SITE.partnerUrl} target="_blank" rel="noopener noreferrer" className={cx("flex min-h-11 shrink-0 items-center gap-2.5 text-[13px] text-sub transition-colors hover:text-ink sm:min-h-9", className)}>
      <span className="max-sm:sr-only">{C.DAY.by}</span>
      {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts (WebP in production) */}
      <img src={src} alt="50/50" width={72} height={28} className="h-6 w-auto object-contain" />
    </AppLink>
  );
}

/** The open one and the ones beside it. */
const ROWS = 3;

export function Newsroom({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const D = C.DESK;
  const [picked, setPicked] = useState<string | null>(null);
  const all = wireOf(s);
  const lead = leadStory(s, all);
  // The order never changes with what is open.
  const list = lead ? [lead, ...all.filter((x) => x.id !== lead.id)].slice(0, ROWS) : [];
  const open = list.find((x) => x.id === picked) ?? lead;
  return (
    <section className={cx("panel p-4 sm:p-5", className)}>
      <Head title={D.news} to="compete" view="news" right={<NewsBy C={C} />} />
      {open ? (
        <ul className="space-y-1.5">
          {list.map((x) => (
            <li key={x.id}>
              {x.id === open.id ? (
                <Story C={C} s={s} x={x} className="rise-in" />
              ) : (
                <button type="button" aria-expanded={false} onClick={() => setPicked(x.id)} className="flex min-h-14 w-full items-center gap-3 rounded-lg p-1.5 text-left text-[15px] leading-snug text-ink transition-colors hover:bg-white/[0.05]">
                  <NewsArt C={C} s={s} x={x} size="thumb" />
                  <span className="line-clamp-2 min-w-0 flex-1 font-semibold">{wireText(C, x).title}</span>
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[15px] text-sub">{D.noNews}</p>
      )}
    </section>
  );
}
