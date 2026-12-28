"use client";

/** Player Career: the newsroom of the RLCS on the home (PC71): the story of the moment open, and two more a press away. The one pressed opens where it stands. */

import { useState } from "react";

import { wireText } from "@/content/player/wireText";
import type { PlayerCopy } from "@/content/playerCopy";
import { PC_RANKS } from "@/config/playerCareer";
import { leadStory, wireOf, type WireStory } from "@/engine/player/wire";
import type { PlayerSave } from "@/engine/player/types";
import { TrophyIcon } from "@/components/ui/icons";
import { RankBadge } from "@/components/ui/RankBadge";
import { AppLink } from "@/components/ui/AppLink";
import { SITE } from "@/config/site";
import { partnerLogoSrc } from "@/lib/assets";
import { cx } from "@/lib/util";
import { colorOfTeam } from "../compete/bits";
import { Head, TeamMark } from "../shared";

/** The ground of a story: the colour of the team it is about; about no team, the blue of the stage. */
function groundOf(x: WireStory): { background: string; color: string } {
  const r = x.refs[0];
  if (!r) return { background: "#1f52e0", color: "#ffffff" };
  const c = colorOfTeam(r);
  return { background: c.field, color: c.ink };
}

export function Story({ C, x, className }: { C: PlayerCopy; x: WireStory; className?: string }) {
  const t = wireText(C, x);
  const rank = x.refs.length || x.p.rank === undefined ? null : PC_RANKS[Number(x.p.rank)];
  return (
    <article className={cx("flex min-h-36 items-stretch overflow-hidden rounded-lg bg-white/[0.04]", className)}>
      <div className="grid w-24 shrink-0 place-items-center content-center gap-2 p-3 sm:w-36" style={groundOf(x)}>
        {rank ? <RankBadge rank={{ id: rank.art, label: rank.art }} variant="menu" size="lg" className="!size-20 sm:!size-24" /> : x.refs.length ? null : <TrophyIcon className="size-12 sm:size-16" />}
        {x.refs.slice(0, 2).map((r) => (
          <span key={r.n} className={cx("grid place-items-center rounded-lg bg-[#0b1020]", x.refs.length > 1 ? "size-12" : "size-16 sm:size-20")}>
            <TeamMark id={r.id} name={r.n} size={x.refs.length > 1 ? "sm" : "lg"} />
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center p-4">
        <h3 className="display text-balance text-xl font-bold leading-[1.1] text-ink sm:text-2xl">{t.title}</h3>
        <p className="mt-2 text-[15px] leading-snug text-sub">{t.body}</p>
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
                <Story C={C} x={x} className="rise-in" />
              ) : (
                <button type="button" aria-expanded={false} onClick={() => setPicked(x.id)} className="flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-left text-[15px] leading-snug text-ink transition-colors hover:bg-white/[0.05]">
                  <span className="grid size-7 shrink-0 place-items-center">{x.refs[0] ? <TeamMark id={x.refs[0].id} name={x.refs[0].n} size="sm" /> : <TrophyIcon className="size-5 text-faint" />}</span>
                  <span className="min-w-0 flex-1 truncate font-semibold">{wireText(C, x).title}</span>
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
