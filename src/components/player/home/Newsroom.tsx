"use client";

/** Player Career: the newsroom of the RLCS on the home. One story leads with its teams; the others are lines. */

import { wireText } from "@/content/player/wireText";
import type { PlayerCopy } from "@/content/playerCopy";
import { PC_RANKS } from "@/config/playerCareer";
import { leadStory, wireOf, type WireStory } from "@/engine/player/wire";
import type { PlayerSave } from "@/engine/player/types";
import { clubColorOf } from "@/lib/orgColor";
import { orgById } from "@/data";
import { proceduralCrestFor } from "@/components/career/OrgMark";
import { TrophyIcon } from "@/components/ui/icons";
import { RankBadge } from "@/components/ui/RankBadge";
import { cx } from "@/lib/util";
import { Head, TeamMark } from "../shared";

/** The ground of a story: the colour of the team it is about; about no team, the blue of the stage. */
function groundOf(x: WireStory): { background: string; color: string } {
  const r = x.refs[0];
  if (!r) return { background: "#1f52e0", color: "#ffffff" };
  const c = clubColorOf(r.id && orgById.has(r.id) ? { realOrgRef: r.id, colors: { primary: "#1f2a4d" } } : { colors: proceduralCrestFor(r.n, r.n).colors });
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
    </section>
  );
}
