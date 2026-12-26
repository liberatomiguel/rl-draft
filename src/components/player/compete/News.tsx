"use client";

/** Player Career: the newsroom as a front page. One story leads on its team's colour, a few stand beside it, the rest go by week. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useEffect, useState, type ReactNode } from "react";
import { PC_RANKS } from "@/config/playerCareer";
import { wireText } from "@/content/player/wireText";
import type { PlayerCopy } from "@/content/playerCopy";
import { weekNo } from "@/engine/player/calendar";
import { frontPage } from "@/engine/player/competeView";
import type { PlayerSave } from "@/engine/player/types";
import { isFresh, leadStory, wireOf, type WireStory } from "@/engine/player/wire";
import { NewDot } from "@/components/ui/NewDot";
import { TrophyIcon } from "@/components/ui/icons";
import { RankBadge } from "@/components/ui/RankBadge";
import { clubColorOf, type ClubColor } from "@/lib/orgColor";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { TeamMark, colorOf } from "../shared";
import { Crest, Ground, colorOfTeam } from "./bits";

const STAGE: ClubColor = { ...clubColorOf({ colors: { primary: "#1f52e0" } }), field: "#1f52e0", ink: "#ffffff", tone: "light" };
/** A story stands on the colour of the team it is about; one about him, on his; about nobody, on the stage's blue. */
const groundOf = (s: PlayerSave, x: WireStory): ClubColor => (x.refs[0] ? colorOfTeam(x.refs[0]) : x.me ? colorOf(s) : STAGE);
const rankOfStory = (x: WireStory) => (x.refs.length || x.p.rank === undefined ? null : PC_RANKS[Number(x.p.rank)]);

/** When it happened, and a mark on the ones about him. */
function When({ C, x, now, className }: { C: PlayerCopy; x: WireStory; now: number; className?: string }) {
  return (
    <p className={cx("flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px]", className)}>
      {x.me ? <span className="rounded bg-ink px-1.5 py-0.5 font-semibold text-bg">{C.WIRE.you}</span> : null}
      <span>{C.WIRE.weeksAgo(now - weekNo(x.s, x.w))}</span>
    </p>
  );
}

/** Who is in it: the crests, a rank emblem or the trophy. */
function Art({ x, big }: { x: WireStory; big?: boolean }): ReactNode {
  const rank = rankOfStory(x);
  if (rank) return <span className={cx("grid place-items-center rounded-2xl bg-[#0b1020]", big ? "size-32 sm:size-48" : "size-24")}><RankBadge rank={{ id: rank.art, label: rank.art }} variant={big ? "profile" : "menu"} size="lg" className={big ? "!size-28 sm:!size-40" : "!size-20"} /></span>;
  if (!x.refs.length) return <TrophyIcon className={big ? "size-24 sm:size-36" : "size-14"} />;
  const two = x.refs.length > 1;
  if (!big) return <span className="flex gap-2">{x.refs.slice(0, 2).map((t) => <Crest key={t.n} t={t} size={two ? "md" : "lg"} />)}</span>;
  if (x.refs.length > 4)
    return (
      <span className="grid w-fit grid-cols-4 gap-1.5">
        {x.refs.slice(0, 8).map((t) => (
          <Crest key={t.n} t={t} size="md" className="sm:!size-16" />
        ))}
      </span>
    );
  return (
    <span className="flex items-end gap-2">
      <Crest t={x.refs[0]} size="xl" className="sm:!size-44" />
      {two ? <Crest t={x.refs[1]} size="lg" /> : null}
    </span>
  );
}

function LeadStory({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: WireStory }) {
  const t = wireText(C, x);
  const c = groundOf(s, x);
  return (
    <Ground c={c} className="rise-in on-club">
      <article className="grid items-center gap-x-8 gap-y-5 p-4 sm:min-h-72 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-7">
        <div className="min-w-0 max-sm:order-2">
          <h2 className="display text-balance text-[1.6rem] font-bold leading-[1] [overflow-wrap:anywhere] sm:text-[3.25rem]">{t.title}</h2>
          <p className="mt-3 text-[17px] leading-snug">{t.body}</p>
          <When C={C} x={x} now={weekNo(s.clock.s, s.clock.w)} className="mt-3" />
        </div>
        <Art x={x} big />
      </article>
    </Ground>
  );
}

function MidStory({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: WireStory }) {
  const t = wireText(C, x);
  const c = groundOf(s, x);
  return (
    <li className="panel flex min-w-0 overflow-hidden max-sm:items-stretch sm:flex-col">
      <span className="grid w-20 shrink-0 place-items-center sm:h-32 sm:w-full" style={{ background: c.field, color: c.ink }}>
        <span className="max-sm:[&_span:nth-child(2)]:hidden">
          <Art x={x} />
        </span>
      </span>
      <article className="min-w-0 flex-1 p-4 max-sm:p-3">
        <h2 className="display text-balance text-xl max-sm:text-lg font-bold leading-[1.1] text-ink">{t.title}</h2>
        <p className="mt-1.5 text-[15px] leading-snug text-sub">{t.body}</p>
        <When C={C} x={x} now={weekNo(s.clock.s, s.clock.w)} className="mt-2 text-faint" />
      </article>
    </li>
  );
}

const WEEKS = 6;

export function News({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  // What was new when he opened it stays marked while he reads.
  const [from] = useState(s.readNews);
  const [all, setAll] = useState(false);
  const phone = usePhoneView(["news", "weeks"] as const);
  useEffect(() => {
    playerActions.readNews();
  }, []);
  const A = C.ARENA;
  const list = wireOf(s);
  const lead = leadStory(s, list);
  if (!lead) return <section className="panel p-5 text-[15px] text-sub">{C.WIRE.empty}</section>;
  const { mid, weeks } = frontPage(s, list, lead, 3);
  const now = weekNo(s.clock.s, s.clock.w);
  const shown = all ? weeks : weeks.slice(0, WEEKS);
  return (
    <div className="space-y-4">
      {weeks.length ? <PhoneTabs label={C.NAV.page.news} value={phone.view} onChange={phone.setView} items={[{ value: "news", label: C.PHONE.news }, { value: "weeks", label: C.PHONE.weeks }]} /> : null}
      <div className={phone.only("news")}><LeadStory C={C} s={s} x={lead} /></div>
      {mid.length ? (
        <ul className={cx("grid gap-4 max-sm:gap-2", phone.only("news"), mid.length > 2 ? "sm:grid-cols-3" : mid.length === 2 && "sm:grid-cols-2")}>
          {mid.map((x) => (
            <MidStory key={x.id} C={C} s={s} x={x} />
          ))}
        </ul>
      ) : null}
      {shown.length ? (
        <section className={cx("panel p-4 sm:p-5", phone.only("weeks"))}>
          <h2 className="card-title max-sm:hidden">{A.moreNews}</h2>
          <div className="mt-2 divide-y divide-line max-sm:-mt-2">
            {shown.map((k) => (
              <div key={`${k.s}:${k.w}`} className="grid gap-x-6 py-3 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <h3 className="py-1.5 text-[15px] font-semibold text-ink">{C.WIRE.weeksAgo(now - weekNo(k.s, k.w))}</h3>
                <ul>
                  {k.list.map((x) => {
                    const t = wireText(C, x);
                    const rank = rankOfStory(x);
                    return (
                      <li key={x.id} className="flex min-h-11 items-start gap-3 py-1.5">
                        <span className="grid size-8 shrink-0 place-items-center">{rank ? <RankBadge rank={{ id: rank.art, label: rank.art }} variant="menu" size="sm" className="!size-8" /> : x.refs[0] ? <TeamMark id={x.refs[0].id} name={x.refs[0].n} size="sm" /> : <TrophyIcon className="size-5 text-faint" />}</span>
                        <span className="min-w-0 flex-1">
                          <span className={cx("text-[15px] leading-snug", x.me ? "font-semibold text-ink" : "text-ink")}>{t.title}</span>
                          <span className="block text-[13px] leading-snug text-sub">{t.body}</span>
                        </span>
                        {isFresh(x, from) ? (
                          <span className="flex h-6 shrink-0 items-center">
                            <NewDot label={A.fresh} />
                          </span>
                        ) : null}
                        {x.me ? <span className="mt-0.5 shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[13px] font-semibold leading-tight text-ink">{C.WIRE.you}</span> : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          {weeks.length > WEEKS && !all ? (
            <button type="button" onClick={() => setAll(true)} className="mt-1 min-h-11 text-[15px] font-semibold text-ink hover:underline">
              {A.older}
            </button>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
