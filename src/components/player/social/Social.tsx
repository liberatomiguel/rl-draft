"use client";

/** Player Career: his profile (PC137). Followers and reputation on his colour, what to post this week, and what the last ones did. */

import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { weekNo } from "@/engine/player/calendar";
import { draftOf, postFx, postsNow, repLevel, repNext } from "@/engine/player/social";
import type { EventKind, PlayerSave, Post, PostId } from "@/engine/player/types";
import { feedOf, type FeedPost } from "@/engine/player/feed";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { ChatIcon, CheckIcon, DumbbellIcon, FlagIcon, HeartIcon, MegaphoneIcon, PcIcon, SwapIcon, SwordsIcon, TeamIcon, TrophyIcon, VideoIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { CarStill } from "../garage/CarStage";
import { Ground, InkBar } from "../compete/bits";
import { colorOf, compact, eventName, num, signed } from "../shared";
import { PostArt, TheirArt } from "./PostArt";

const textOf = (C: PlayerCopy, x: Pick<Post, "k" | "p">): string => {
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
            <CarStill s={s} className="w-full" />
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

const MARK: Record<PostId, typeof VideoIcon> = { win: TrophyIcon, learn: FlagIcon, call: MegaphoneIcon, rival: SwordsIcon, clip: VideoIcon, team: TeamIcon, thanks: HeartIcon, setup: PcIcon, rant: ChatIcon, day: DumbbellIcon };

/** His face on the network: the first letter, on his colour. */
const Me = ({ s }: { s: PlayerSave }) => (
  <span aria-hidden className="display grid size-11 shrink-0 place-items-center rounded-full text-xl font-bold uppercase leading-none" style={{ background: colorOf(s).field, color: colorOf(s).ink, boxShadow: "inset 0 0 0 1.5px rgb(255 255 255 / 0.35)" }}>
    {s.me.name[0]}
  </span>
);

/** Where he posts: an idea fills the box with its words and its picture, and he sends it. */
function Compose({ C, s, list }: { C: PlayerCopy; s: PlayerSave; list: readonly PostId[] }) {
  const K = C.SOCIAL;
  const [pick, setPick] = useState<PostId | null>(null);
  const k = pick && list.includes(pick) ? pick : null;
  const draft = k ? draftOf(s, k) : null;
  const fx = k ? postFx(s, k) : null;
  if (!list.length)
    return (
      <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 sm:gap-4 sm:px-5">
        <Me s={s} />
        <p className="text-[15px] text-sub">{K.sent}</p>
      </div>
    );
  return (
    <div className="flex gap-3 border-b border-line px-4 py-4 sm:gap-4 sm:px-5">
      <Me s={s} />
      <div className="min-w-0 flex-1">
        <div aria-live="polite" className="min-h-11">
          {draft ? <p className="pt-2 text-[17px] leading-snug text-ink">{textOf(C, draft)}</p> : <p className="pt-2.5 text-[17px] leading-snug text-faint">{K.ask}</p>}
          {draft ? <div className="max-w-md max-sm:w-4/5"><PostArt key={k} C={C} s={s} x={draft} /></div> : null}
        </div>
        {fx ? (
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-0.5 text-[13px] leading-snug text-sub">
            <span>{K.range(compact(C, fx.fans[0]), compact(C, fx.fans[1]))}</span>
            {(["rep", "mood", "chem", "trust"] as const)
              .filter((x) => fx[x])
              .map((x) => (
                <span key={x} className={fx[x] > 0 ? "text-good" : "text-bad"}>
                  {signed(C, fx[x], fx[x] % 1 ? 1 : 0)} {K.fx[x]}
                </span>
              ))}
            {fx.later ? <span className="basis-full">{K.later[k as "call" | "rival"]}</span> : null}
          </p>
        ) : null}
        {/* On a phone the row starts under his face, so three fit in one line. */}
        <div className="mt-3 flex flex-wrap items-center gap-2 max-sm:-ml-14">
          <div role="radiogroup" aria-label={K.ask} className="flex min-w-0 flex-1 flex-wrap gap-1.5">
            {list.map((x) => {
              const Icon = MARK[x];
              return (
                <button key={x} type="button" role="radio" aria-checked={x === k} onClick={() => (sfx.click(), setPick(x))} className={cx("flex min-h-11 items-center gap-1.5 rounded-full px-2.5 sm:px-3 text-[13px] font-semibold text-ink transition-colors", x === k ? "picked" : "bg-white/[0.06] hover:bg-white/[0.1]")}>
                  <Icon className="size-4 shrink-0" />
                  {K.kind[x]}
                </button>
              );
            })}
          </div>
          <Button variant="primary" disabled={!k} onClick={() => k && (sfx.pick(), playerActions.post(k))} className="max-sm:w-full">
            {K.send}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** A post in the feed: who, when, what, and what people did with it. */
function Card({ C, ago, name, mine, known, art, likes, tail, children }: { C: PlayerCopy; ago: number; name: string; mine?: boolean; /** A name the scene knows has the mark. */ known?: boolean; art: ReactNode; likes: number; tail?: ReactNode; children: ReactNode }) {
  const K = C.SOCIAL;
  const did = [
    [ChatIcon, Math.round(likes * 0.06)],
    [SwapIcon, Math.round(likes * 0.11)],
    [HeartIcon, likes],
  ] as const;
  return (
    <li className={cx("flex gap-3 px-4 py-4 sm:gap-4 sm:px-5", mine && "bg-white/[0.04]")}>
      {art}
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-[15px] leading-tight">
          <span className="min-w-0 truncate font-semibold text-ink">{name}</span>
          {known ? (
            <span aria-hidden className="grid size-4 shrink-0 place-items-center rounded-full bg-blue">
              <CheckIcon className="size-3 text-white" />
            </span>
          ) : null}
          <span className="min-w-0 truncate text-[13px] text-sub">@{name.toLowerCase().replace(/[^a-z0-9_.]/g, "")}</span>
          <span className="ml-auto shrink-0 text-[13px] text-sub">{ago > 0 ? K.ago(ago) : K.now}</span>
        </p>
        {children}
        <div className="mt-3 flex max-w-xs items-center justify-between text-[13px] tabular-nums text-sub">
          {did.map(([Icon, n], i) => (
            <span key={i} className="flex items-center gap-1.5" aria-hidden={i < 2}>
              <Icon className="size-4" />
              {i === 2 ? <span className="sr-only">{K.likes(compact(C, n))}</span> : null}
              <span aria-hidden>{compact(C, n)}</span>
            </span>
          ))}
        </div>
        {tail ? <p className="mt-2 flex flex-wrap gap-x-4 text-[13px] tabular-nums text-sub">{tail}</p> : null}
      </div>
    </li>
  );
}

/** The level of his name that has the mark. */
const KNOWN = 4;

function Posted({ C, s, x, now }: { C: PlayerCopy; s: PlayerSave; x: Post; now: number }) {
  const K = C.SOCIAL;
  const v = Number(x.p.v ?? 0);
  const pool = x.end && !x.end.won ? K.bitter : K.comments[x.tier];
  const seed = x.w * 7 + v;
  const said = x.end && !x.end.won ? K.bitter.slice(0, 2) : [pool[seed % pool.length], pool[(seed + 1 + v) % pool.length]].filter((t, i, l) => l.indexOf(t) === i);
  const gain = (n: number) => (n < 0 ? K.down(num(C, -n)) : K.up(num(C, n)));
  return (
    <Card
      C={C}
      ago={now - x.w}
      mine
      known={repLevel(s.me.rep) >= KNOWN}
      name={s.me.name}
      likes={x.likes}
      art={<Me s={s} />}
      tail={
        <>
          <span className={x.fans < 0 ? "text-bad" : "text-good"}>{gain(x.fans)}</span>
          {x.tier === 1 ? null : <span className={x.tier === 2 ? "font-semibold text-good" : undefined}>{K.tier[x.tier]}</span>}
        </>
      }
    >
      <p className="mt-1.5 text-[17px] leading-snug text-ink">{textOf(C, x)}</p>
      <PostArt C={C} s={s} x={x} />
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
function Theirs({ C, s, x, now }: { C: PlayerCopy; s: PlayerSave; x: FeedPost; now: number }) {
  const K = C.SOCIAL;
  const name = K.names[x.who % K.names.length];
  const list = K.feed[x.k]({ ...x.p, eventName: x.p.kind ? eventName(C, x.p.kind as EventKind, Number(x.p.split ?? 0)) : "" });
  return (
    <Card
      C={C}
      ago={now - x.w}
      name={name}
      likes={x.likes}
      art={
        <span aria-hidden className="display grid size-11 shrink-0 place-items-center rounded-full text-xl font-bold uppercase leading-none text-white" style={{ background: DISC[x.who % DISC.length] }}>
          {name[0]}
        </span>
      }
    >
      <p className="mt-1.5 text-[17px] leading-snug text-ink">{list[x.v % list.length]}</p>
      <TheirArt C={C} s={s} x={x} />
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
  const now = weekNo(s.clock.s, s.clock.w);
  const posts = s.social?.posts ?? [];
  const feed = useMemo(() => feedOf(s), [s]);
  const since = feed.at(-1)?.w ?? 0;
  // His own first in its week; older than the feed, only under his own.
  const all: { w: number; id: string; el: ReactNode }[] = [
    ...posts.filter((x) => mine || x.w >= since).map((x) => ({ w: x.w + 0.5, id: `me:${x.w}:${x.k}`, el: <Posted key={`me:${x.w}:${x.k}`} C={C} s={s} x={x} now={now} /> })),
    ...(mine ? [] : feed.map((x) => ({ w: x.w, id: x.id, el: <Theirs key={x.id} C={C} s={s} x={x} now={now} /> }))),
  ].sort((a, b) => b.w - a.w);
  const shown = more ? all : all.slice(0, FEW);
  return (
    <div className="space-y-4">
      <Profile C={C} s={s} />
      <div className="mx-auto max-w-3xl space-y-4">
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
          <Compose C={C} s={s} list={list} />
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
