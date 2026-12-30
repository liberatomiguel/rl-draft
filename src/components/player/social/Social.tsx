"use client";

/** Player Career: his profile (PC137). Followers and reputation on his colour, what to post this week, and what the last ones did. */

import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek } from "@/engine/player/calendar";
import { postFx, postsNow, repLevel, repNext } from "@/engine/player/social";
import type { EventKind, PlayerSave, Post, PostId } from "@/engine/player/types";
import { PC_TIME } from "@/config/playerCareer";
import { feedOf, type FeedPost } from "@/engine/player/feed";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { HeartIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { CarStage } from "../garage/CarStage";
import { Ground, InkBar } from "../compete/bits";
import { colorOf, compact, eventName, num, signed } from "../shared";

const textOf = (C: PlayerCopy, x: Post): string => {
  const p = { ...x.p, eventName: x.p.event ? eventName(C, x.p.event as EventKind) : "" };
  const list = C.SOCIAL.text[x.k](p);
  return list[Number(x.p.v ?? 0) % list.length];
};

/** Posts on the page before he asks for the rest. */
const FEW = 10;

function Profile({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.SOCIAL;
  const level = repLevel(s.me.rep);
  const next = repNext(s.me.rep);
  return (
    <Ground c={colorOf(s)} className="rise-in">
      <div className="grid items-center gap-x-8 gap-y-5 p-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:p-6">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <span className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-full bg-[#0b1020] sm:size-28">
            <CarStage s={s} className="h-full w-full" />
          </span>
          <div className="min-w-0">
            <h2 className="display truncate text-[1.75rem] font-bold leading-none sm:text-[2.5rem]">{s.me.name}</h2>
            <p className="mt-3">
              <span className="display text-[2.5rem] font-bold tabular-nums leading-none sm:text-[3.5rem]">{compact(C, s.me.fans)}</span> <span className="text-[15px] font-semibold">{K.followers(s.me.fans)}</span>
            </p>
          </div>
        </div>
        <div className="min-w-0">
          <p className="flex items-baseline justify-between gap-4">
            <span className="text-[15px] font-semibold">{K.rep}</span>
            <span className="display text-2xl font-bold tabular-nums leading-none">{Math.floor(s.me.rep)}</span>
          </p>
          <InkBar value={s.me.rep / 100} label={K.rep} className="mt-2" />
          <p className="display mt-3 text-xl font-bold leading-tight">{K.repName[level]}</p>
          <p className="mt-0.5 text-[15px] leading-snug">{next === null ? K.repTop : K.repNext(K.repName[level + 1], Math.max(1, Math.ceil(next - s.me.rep)))}</p>
        </div>
      </div>
    </Ground>
  );
}

function Option({ C, s, k }: { C: PlayerCopy; s: PlayerSave; k: PostId }) {
  const K = C.SOCIAL;
  const fx = postFx(s, k);
  const more = (["rep", "mood", "chem", "trust"] as const).filter((x) => fx[x]);
  return (
    <button type="button" onClick={() => (sfx.pick(), playerActions.post(k))} className="flex min-w-0 flex-col rounded-xl bg-white/[0.05] p-4 text-left transition-colors hover:bg-white/[0.09] max-sm:p-3">
      <span className="display text-balance text-xl font-bold leading-tight text-ink">{K.kind[k]}</span>
      <span className="mt-2 block text-[15px] leading-snug text-ink">{K.range(compact(C, fx.fans[0]), compact(C, fx.fans[1]))}</span>
      {more.map((x) => (
        <span key={x} className={cx("mt-0.5 block text-[15px] leading-snug", fx[x] > 0 ? "text-good" : "text-bad")}>
          {signed(C, fx[x], fx[x] % 1 ? 1 : 0)} {K.fx[x]}
        </span>
      ))}
      {fx.later ? <span className="mt-2 block border-t border-line pt-2 text-[13px] leading-snug text-sub">{K.later[k as "call" | "rival"]}</span> : null}
    </button>
  );
}

/** A post in the feed: who, when, what, and how many liked it. */
function Card({ C, w, name, mine, art, likes, tail, children }: { C: PlayerCopy; w: number; name: string; mine?: boolean; art: ReactNode; likes: number; tail?: ReactNode; children: ReactNode }) {
  const day = dateOfWeek(Math.floor((w - 1) / PC_TIME.weeks), ((w - 1) % PC_TIME.weeks) + 1, 2).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" });
  return (
    <li className={cx("flex gap-3 px-4 py-4 sm:gap-4 sm:px-5", mine && "bg-white/[0.04]")}>
      {art}
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline gap-2 text-[15px] leading-tight">
          <span className="min-w-0 truncate font-semibold text-ink">{name}</span>
          <span className="shrink-0 text-[13px] text-sub">{day}</span>
        </p>
        {children}
        <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] tabular-nums text-sub">
          <span className="flex items-center gap-1.5">
            <HeartIcon className="size-4" />
            <span className="sr-only">{C.SOCIAL.likes(compact(C, likes))}</span>
            <span aria-hidden>{compact(C, likes)}</span>
          </span>
          {tail}
        </p>
      </div>
    </li>
  );
}

function Posted({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: Post }) {
  const K = C.SOCIAL;
  const v = Number(x.p.v ?? 0);
  const pool = x.end && !x.end.won ? K.bitter : K.comments[x.tier];
  const seed = x.w * 7 + v;
  const said = x.end && !x.end.won ? K.bitter.slice(0, 2) : [pool[seed % pool.length], pool[(seed + 1 + v) % pool.length]].filter((t, i, l) => l.indexOf(t) === i);
  const gain = (n: number) => (n < 0 ? K.down(num(C, -n)) : K.up(num(C, n)));
  return (
    <Card
      C={C}
      w={x.w}
      mine
      name={s.me.name}
      likes={x.likes}
      art={
        <span aria-hidden className="display grid size-11 shrink-0 place-items-center rounded-full text-xl font-bold uppercase leading-none" style={{ background: colorOf(s).field, color: colorOf(s).ink, boxShadow: "inset 0 0 0 1.5px rgb(255 255 255 / 0.35)" }}>
          {s.me.name[0]}
        </span>
      }
      tail={
        <>
          <span className={x.fans < 0 ? "text-bad" : "text-good"}>{gain(x.fans)}</span>
          {x.tier === 1 ? null : <span className={x.tier === 2 ? "font-semibold text-good" : undefined}>{K.tier[x.tier]}</span>}
        </>
      }
    >
      <p className="mt-1.5 text-[17px] leading-snug text-ink">{textOf(C, x)}</p>
      {x.open ? <p className="mt-1.5 text-[13px] font-semibold text-ink">{K.waiting[x.k as "call" | "rival"]}</p> : null}
      {x.end ? (
        <p className={cx("mt-1.5 text-[15px] font-semibold", x.end.won ? "text-good" : "text-bad")}>
          {x.end.won ? K.won : K.lost}. {gain(x.end.fans)}
          {x.end.rep ? `, ${signed(C, x.end.rep, 1)} ${K.fx.rep}` : ""}
        </p>
      ) : null}
      <ul className="mt-2.5 space-y-1 border-l-2 border-line pl-3">
        {said.map((t, i) => (
          <li key={t} className="text-[15px] leading-snug text-sub">
            <span className="font-semibold text-ink">{K.names[(seed * 5 + i * 3) % K.names.length]}</span> {t}
          </li>
        ))}
      </ul>
    </Card>
  );
}

const DISC = ["#1f4fd8", "#b4412a", "#16735a", "#6b3fa8", "#8a5a12", "#0f6f8f", "#a02c5a"];
function Theirs({ C, x }: { C: PlayerCopy; x: FeedPost }) {
  const K = C.SOCIAL;
  const name = K.names[x.who % K.names.length];
  const list = K.feed[x.k]({ ...x.p, eventName: x.p.kind ? eventName(C, x.p.kind as EventKind, Number(x.p.split ?? 0)) : "" });
  return (
    <Card
      C={C}
      w={x.w}
      name={name}
      likes={x.likes}
      art={
        <span aria-hidden className="display grid size-11 shrink-0 place-items-center rounded-full text-xl font-bold uppercase leading-none text-white" style={{ background: DISC[x.who % DISC.length] }}>
          {name[0]}
        </span>
      }
    >
      <p className="mt-1.5 text-[17px] leading-snug text-ink">{list[x.v % list.length]}</p>
    </Card>
  );
}

export function Social({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.SOCIAL;
  const [mine, setMine] = useState(false);
  const [more, setMore] = useState(false);
  const fresh = Boolean(s.social?.fresh);
  useEffect(() => {
    if (fresh) playerActions.seeSocial();
  }, [fresh]);
  const list = postsNow(s);
  const posts = s.social?.posts ?? [];
  const feed = useMemo(() => feedOf(s), [s]);
  const since = feed.at(-1)?.w ?? 0;
  // His own first in its week; older than the feed, only under his own.
  const all: { w: number; id: string; el: ReactNode }[] = [
    ...posts.filter((x) => mine || x.w >= since).map((x) => ({ w: x.w + 0.5, id: `me:${x.w}:${x.k}`, el: <Posted key={`me:${x.w}:${x.k}`} C={C} s={s} x={x} /> })),
    ...(mine ? [] : feed.map((x) => ({ w: x.w, id: x.id, el: <Theirs key={x.id} C={C} x={x} /> }))),
  ].sort((a, b) => b.w - a.w);
  const shown = more ? all : all.slice(0, FEW);
  return (
    <div className="space-y-4">
      <Profile C={C} s={s} />
      <div className="mx-auto max-w-3xl space-y-4">
        {list.length ? (
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title">{K.write}</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-3">
              {list.map((k) => (
                <Option key={k} C={C} s={s} k={k} />
              ))}
            </div>
          </section>
        ) : null}
        <section className="panel overflow-hidden">
          <div className="border-b border-line px-4 py-3 sm:px-5">
            <Tabs
              label={K.title}
              value={mine ? "mine" : "all"}
              onChange={(v) => (setMine(v === "mine"), setMore(false))}
              items={[
                { value: "all", label: K.all },
                { value: "mine", label: K.yours },
              ]}
            />
          </div>
          {all.length ? <ul className="divide-y divide-line">{shown.map((x) => x.el)}</ul> : <p className="p-5 text-[15px] text-sub">{K.empty}</p>}
          {shown.length < all.length ? (
            <div className="border-t border-line p-3">
              <Button variant="ghost" full onClick={() => setMore(true)}>
                {K.older}
              </Button>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
