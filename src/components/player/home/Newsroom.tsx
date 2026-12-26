"use client";

/** Player Career: the newsroom of the RLCS on the home. One story leads with its teams; the others are lines. */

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

export function StoryLine({ C, x, fresh }: { C: PlayerCopy; x: WireStory; fresh?: boolean }) {
  const r = x.refs[0];
  return (
    <li className="flex min-h-11 items-center gap-3 py-2 text-[15px] leading-snug">
      <span className="grid size-6 shrink-0 place-items-center">{r ? <TeamMark id={r.id} name={r.n} size="xs" /> : <TrophyIcon className="size-5 text-faint" />}</span>
      <span className={cx("min-w-0", fresh ? "text-ink" : "text-sub")}>{wireText(C, x).title}</span>
    </li>
  );
}

/** Who stands behind the newsroom, as in the manager's career. */
export function NewsBy({ C, className }: { C: PlayerCopy; className?: string }) {
  const src = partnerLogoSrc("fiftyfifty");
  if (!src) return null;
  return (
    <AppLink href={SITE.partnerUrl} target="_blank" rel="noopener noreferrer" className={cx("flex min-h-11 shrink-0 items-center gap-2.5 text-[13px] text-sub transition-colors hover:text-ink sm:min-h-9", className)}>
      {C.DAY.by}
      {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts (WebP in production) */}
      <img src={src} alt="50/50" width={72} height={28} className="h-5 w-auto object-contain" />
    </AppLink>
  );
}

export function Newsroom({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const D = C.DESK;
  const list = wireOf(s);
  const lead = leadStory(s, list);
  const rest = list.filter((x) => x.id !== lead?.id).slice(0, 3);
  return (
    <section className={cx("panel p-4 sm:p-5", className)}>
      <Head title={D.news} to="compete" view="news" />
      {lead ? <Story C={C} x={lead} /> : <p className="text-[15px] text-sub">{D.noNews}</p>}
      {rest.length ? (
        <ul className="mt-2 divide-y divide-line">
          {rest.map((x) => (
            <StoryLine key={x.id} C={C} x={x} fresh />
          ))}
        </ul>
      ) : null}
      <NewsBy C={C} className="mt-3 w-fit" />
    </section>
  );
}
