"use client";

/**
 * Player Career: the network (PC154). His profile, a box to write in, and the feed under it: his posts, what people say about
 * the week, and nonsense. He likes, and answers some of them with one of two ready lines.
 */

import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { weekNo } from "@/engine/player/calendar";
import { clipsOf } from "@/engine/player/clip";
import { canReply, feedOf, trendsOf, type FeedPost } from "@/engine/player/feed";
import { draftOf, photosOf, postFx, postsNow, repLevel, repNext, type PostExtra } from "@/engine/player/social";
import type { Clip, EventKind, PlayerSave, Post, PostId } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { ChatIcon, CheckIcon, CloseIcon, DumbbellIcon, FlagIcon, HeartIcon, ImageIcon, MegaphoneIcon, PcIcon, SwapIcon, SwordsIcon, TeamIcon, TrophyIcon, VideoIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { FriendCar } from "../friend/FriendCar";
import { CarStill } from "../garage/CarStage";
import { clockText } from "../match/script";
import { colorOf, compact, eventName, num, signed } from "../shared";
import { Avatar } from "./Avatar";
import { Photo, PostArt, TheirArt } from "./PostArt";

const textsOf = (C: PlayerCopy, x: Pick<Post, "k" | "p">): readonly string[] => C.SOCIAL.text[x.k]({ ...x.p, eventName: x.p.event ? eventName(C, x.p.event as EventKind) : "" });
const textOf = (C: PlayerCopy, x: Pick<Post, "k" | "p">): string => {
  const list = textsOf(C, x);
  return list[Number(x.p.v ?? 0) % list.length];
};
const handle = (name: string) => `@${name.toLowerCase().replace(/[^a-z0-9_.]/g, "")}`;

/** Posts on the page before he asks for the rest. */
const FEW = 10;
/** The level of his name that has the mark. */
const KNOWN = 4;

const Mark = () => (
  <span aria-hidden className="grid size-4 shrink-0 place-items-center rounded-full bg-blue">
    <CheckIcon className="size-3 text-white" />
  </span>
);

/** His picture: his car, on his colour. */
const Me = ({ s, className = "size-11" }: { s: PlayerSave; className?: string }) => (
  <span aria-hidden className={cx("grid shrink-0 place-items-center overflow-hidden rounded-full", className)} style={{ background: `radial-gradient(circle at 50% 25%, color-mix(in srgb, ${colorOf(s).field} 70%, white), ${colorOf(s).field} 75%)` }}>
    <CarStill s={s} className="w-[94%]" />
  </span>
);
const Pal = ({ name, className = "size-11" }: { name: string; className?: string }) => (
  <span aria-hidden className={cx("grid shrink-0 place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_25%,#8fb8ff,#2456c9_75%)]", className)}>
    <FriendCar name={name} className="w-[94%]" />
  </span>
);

function Profile({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.SOCIAL;
  const c = colorOf(s);
  const level = repLevel(s.me.rep);
  const next = repNext(s.me.rep);
  const n = s.social?.posts.length ?? 0;
  return (
    <section className="panel overflow-hidden">
      <div aria-hidden className="relative h-16 overflow-hidden sm:h-24" style={{ background: `repeating-linear-gradient(115deg, ${c.field} 0 46px, color-mix(in srgb, ${c.field} 86%, white) 46px 92px)` }} />
      <div className="px-4 pb-4">
        <Me s={s} className="relative -mt-9 size-[4.5rem] border-4 border-[#0d1530] sm:-mt-12 sm:size-24" />
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 lg:block">
          <div className="min-w-0">
            <h2 className="flex min-w-0 items-center gap-1.5 text-xl font-bold leading-tight text-ink">
              <span className="truncate">{s.me.name}</span>
              {level >= KNOWN ? <Mark /> : null}
            </h2>
            <p className="text-[15px] leading-tight text-sub">{handle(s.me.name)}</p>
          </div>
          <p className="flex gap-4 text-[15px] text-sub lg:mt-3">
            <span>
              <span className="font-bold tabular-nums text-ink">{compact(C, s.me.fans)}</span> {K.followers(s.me.fans)}
            </span>
            {n ? <span className="max-sm:hidden lg:hidden xl:inline">{K.posts(num(C, n))}</span> : null}
          </p>
        </div>
        <div className="mt-3 border-t border-line pt-3">
          <p className="flex items-baseline justify-between gap-3 text-[15px]">
            <span className="font-semibold text-ink">{K.repName[level]}</span>
            <span className="text-[13px] tabular-nums text-sub">
              {K.rep} {Math.floor(s.me.rep)}
            </span>
          </p>
          <span role="progressbar" aria-label={K.rep} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(s.me.rep)} className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full rounded-full" style={{ width: `${Math.max(2, s.me.rep)}%`, background: c.accent }} />
          </span>
          <p className="mt-1.5 text-[13px] leading-snug text-sub">{next === null ? K.repTop : K.repNext(K.repName[level + 1], Math.max(1, Math.ceil(next - s.me.rep)))}</p>
        </div>
      </div>
    </section>
  );
}

function Trends({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const list = useMemo(() => trendsOf(s), [s]);
  if (!list.length) return null;
  return (
    <section className="panel p-4 max-lg:hidden">
      <h2 className="card-title">{C.SOCIAL.trends}</h2>
      <ol className="mt-3 space-y-3">
        {list.map((x) => (
          <li key={x.kind ?? x.n}>
            <p className="truncate text-[15px] font-semibold leading-tight text-ink">{x.kind ? eventName(C, x.kind as EventKind, x.split ?? 0) : x.n}</p>
            <p className="mt-0.5 text-[13px] tabular-nums leading-tight text-sub">{C.SOCIAL.posts(compact(C, x.posts))}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const MARK: Record<PostId, typeof VideoIcon> = { win: TrophyIcon, learn: FlagIcon, call: MegaphoneIcon, rival: SwordsIcon, clip: VideoIcon, team: TeamIcon, thanks: HeartIcon, setup: PcIcon, rant: ChatIcon, day: DumbbellIcon };
const chip = "flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-ink transition-colors";
const clipName = (C: PlayerCopy, x: Clip) => `${x.score[0]}:${x.score[1]}, ${x.foe ?? (x.q ? C.QUEUE[x.q] : clockText(x.t))}`;

/** Where he writes: an idea fills the box, the words can be others, and a clip or a photo goes with them. */
function Compose({ C, s, list }: { C: PlayerCopy; s: PlayerSave; list: readonly PostId[] }) {
  const K = C.SOCIAL;
  const [pick, setPick] = useState<PostId | null>(null);
  const [extra, setExtra] = useState<PostExtra>({});
  const [tray, setTray] = useState<"clip" | "photo" | null>(null);
  const k = pick && list.includes(pick) ? pick : null;
  const clips = clipsOf(s);
  if (!list.length)
    return (
      <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 sm:gap-4 sm:px-5">
        <Me s={s} />
        <p className="text-[15px] text-sub">{K.sent}</p>
      </div>
    );
  const draft = k ? draftOf(s, k, extra) : null;
  const fx = k ? postFx(s, k, extra) : null;
  const shows = Boolean(draft && (draft.clip || (draft.art && draft.art !== "none")));
  const tool = (on: boolean) => cx("flex min-h-11 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold transition-colors", on ? "bg-white/[0.12] text-ink" : "text-blue-bright hover:bg-white/[0.06]");
  return (
    <div className="border-b border-line px-4 pb-3 pt-4 sm:px-5">
      <div className="flex gap-3 sm:gap-4">
        <Me s={s} />
        <div aria-live="polite" className="min-h-[4.5rem] min-w-0 flex-1 pt-2">
          <p className={cx("text-[19px] leading-snug", draft ? "text-ink" : "text-faint")}>
            {draft ? textOf(C, draft) : K.ask}
            <span aria-hidden className="write-caret" />
          </p>
          {draft && shows ? (
            <div className="relative">
              <PostArt key={`${k}:${draft.clip?.t ?? draft.art}`} C={C} s={s} x={draft} />
              <button type="button" aria-label={K.drop} onClick={() => (sfx.click(), setExtra({ v: extra.v, art: "none" }))} className="absolute right-2 top-5 grid size-11 place-items-center">
                <span className="grid size-8 place-items-center rounded-full bg-black/75 text-white">
                  <CloseIcon className="size-4" />
                </span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
      <div role="radiogroup" aria-label={K.ask} className="mt-2 flex flex-wrap gap-1.5 sm:pl-[3.75rem]">
        {list.map((x) => {
          const Icon = MARK[x];
          return (
            <button key={x} type="button" role="radio" aria-checked={x === k} onClick={() => (sfx.click(), setPick(x), setExtra({}), setTray(null))} className={cx(chip, x === k ? "picked" : "bg-white/[0.06] hover:bg-white/[0.1]")}>
              <Icon className="size-4 shrink-0" />
              {K.kind[x]}
            </button>
          );
        })}
      </div>
      {k && draft && fx ? (
        <>
          {tray === "clip" ? (
            <div role="group" aria-label={K.pickClip} className="mt-3 flex flex-wrap gap-1.5 sm:pl-[3.75rem]">
              {clips.map((x, i) => (
                <button key={i} type="button" aria-pressed={draft.clip?.t === x.t && draft.clip.foe === x.foe} onClick={() => (sfx.click(), setExtra({ v: extra.v, clip: x }), setTray(null))} className={cx(chip, "max-w-full tabular-nums", draft.clip?.t === x.t && draft.clip.foe === x.foe ? "picked" : "bg-white/[0.06] hover:bg-white/[0.1]")}>
                  <VideoIcon className="size-4 shrink-0" />
                  <span className="truncate">{clipName(C, x)}</span>
                </button>
              ))}
            </div>
          ) : tray === "photo" ? (
            <div role="group" aria-label={K.pickPhoto} className="mt-3 grid grid-cols-3 gap-2 sm:pl-[3.75rem]">
              {photosOf(s).map((a) => (
                <button key={a} type="button" aria-pressed={!draft.clip && draft.art === a} onClick={() => (sfx.click(), setExtra({ v: extra.v, art: a }), setTray(null))} className="min-w-0 text-left">
                  <Photo C={C} s={s} a={a} className={cx("w-full rounded-lg", !draft.clip && draft.art === a && "outline-2 outline-offset-2 outline-blue-bright")} />
                  <span className="mt-1 block truncate text-[13px] font-semibold leading-tight text-ink">{K.photo[a]}</span>
                </button>
              ))}
            </div>
          ) : null}
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-0.5 text-[13px] leading-snug text-sub sm:pl-[3.75rem]">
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
        </>
      ) : null}
      <div className="mt-2 flex items-center gap-0.5 border-t border-line pt-2 sm:ml-[3.75rem]">
        {k && draft ? (
          <>
            {clips.length ? (
              <button type="button" aria-expanded={tray === "clip"} onClick={() => (sfx.click(), setTray(tray === "clip" ? null : "clip"))} className={tool(tray === "clip")}>
                <VideoIcon className="size-5" />
                {K.clipBtn}
              </button>
            ) : null}
            <button type="button" aria-expanded={tray === "photo"} onClick={() => (sfx.click(), setTray(tray === "photo" ? null : "photo"))} className={tool(tray === "photo")}>
              <ImageIcon className="size-5" />
              {K.photoBtn}
            </button>
            <button type="button" aria-label={K.words} title={K.words} onClick={() => (sfx.click(), setExtra({ ...extra, v: (Number(draft.p.v) + 1) % textsOf(C, draft).length }))} className={tool(false)}>
              <SwapIcon className="size-5" />
              <span className="max-sm:hidden">{K.words}</span>
            </button>
          </>
        ) : null}
        <Button variant="primary" disabled={!k} onClick={() => k && (sfx.pick(), playerActions.post(k, extra))} className="ml-auto !rounded-full">
          {K.send}
        </Button>
      </div>
    </div>
  );
}

/** A post in the feed: who, when, what, and what people did with it. */
function Card({ C, ago, name, mine, known, art, likes, liked, onLike, onReply, replying, children, under }: { C: PlayerCopy; ago: number; name: string; mine?: boolean; /** A name the scene knows has the mark. */ known?: boolean; art: ReactNode; likes: number; liked?: boolean; onLike?: () => void; onReply?: () => void; replying?: boolean; children: ReactNode; /** Below its row: what people said, or his answer. */ under?: ReactNode }) {
  const K = C.SOCIAL;
  const n = likes + (liked ? 1 : 0);
  const act = "flex min-h-11 min-w-14 items-center gap-1.5";
  return (
    <li className="px-4 pb-1 pt-3.5 sm:px-5">
      <div className="flex gap-3 sm:gap-4">
        {art}
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-[15px] leading-tight">
            <span className="min-w-0 truncate font-semibold text-ink">{name}</span>
            {known ? <Mark /> : null}
            <span className="min-w-0 truncate text-[13px] text-sub">{handle(name)}</span>
            <span className="ml-auto shrink-0 text-[13px] text-sub">{ago > 0 ? K.ago(ago) : K.now}</span>
          </p>
          {children}
          <div className="mt-1 flex max-w-sm items-center justify-between text-[13px] tabular-nums text-sub">
            {onReply ? (
              <button type="button" aria-expanded={replying} aria-label={K.answer} onClick={onReply} className={cx(act, "font-semibold text-blue-bright")}>
                <ChatIcon className="size-[1.125rem]" />
                {K.answer}
              </button>
            ) : (
              <span aria-hidden className={act}>
                <ChatIcon className="size-[1.125rem]" />
                {compact(C, Math.round(likes * 0.06))}
              </span>
            )}
            <span aria-hidden className={act}>
              <SwapIcon className="size-[1.125rem]" />
              {compact(C, Math.round(likes * 0.11))}
            </span>
            {mine || !onLike ? (
              <span className={act}>
                <HeartIcon className="size-[1.125rem]" />
                <span className="sr-only">{K.likes(compact(C, n))}</span>
                <span aria-hidden>{compact(C, n)}</span>
              </span>
            ) : (
              <button type="button" aria-pressed={liked} aria-label={K.like} onClick={onLike} className={cx(act, "transition-colors", liked ? "text-[#ff5d8f]" : "hover:text-ink")}>
                <HeartIcon key={String(liked)} className={cx("size-[1.125rem]", liked && "pop-in fill-current")} />
                {compact(C, n)}
              </button>
            )}
          </div>
          {under}
        </div>
      </div>
    </li>
  );
}

/** A line under a post, with the face of who wrote it. */
const Said = ({ art, name, children }: { art: ReactNode; name: string; children: ReactNode }) => (
  <li className="flex items-start gap-2.5">
    {art}
    <p className="min-w-0 pt-0.5 text-[15px] leading-snug text-sub">
      <span className="font-semibold text-ink">{name}</span> {children}
    </p>
  </li>
);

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
      under={
        <>
          <p className="flex flex-wrap gap-x-4 text-[13px] tabular-nums text-sub">
            <span className={x.fans < 0 ? "text-bad" : "text-good"}>{gain(x.fans)}</span>
            {x.tier === 1 ? null : <span className={x.tier === 2 ? "font-semibold text-good" : undefined}>{K.tier[x.tier]}</span>}
          </p>
          <ul className="mb-3 mt-2.5 space-y-2">
            {said.map((t, i) => {
              const who = (seed * 5 + i * 3) % K.names.length;
              return (
                <Said key={t} art={<Avatar n={who} className="size-7" />} name={K.names[who]}>
                  {t}
                </Said>
              );
            })}
          </ul>
        </>
      }
    >
      <p className="mt-1 text-[17px] leading-snug text-ink">{textOf(C, x)}</p>
      <PostArt C={C} s={s} x={x} />
      {x.open ? <p className="mt-1.5 text-[13px] font-semibold text-ink">{K.waiting[x.k as "call" | "rival"]}</p> : null}
      {x.end ? (
        <p className={cx("mt-1.5 text-[15px] font-semibold", x.end.won ? "text-good" : "text-bad")}>
          {x.end.won ? K.won : K.lost}. {gain(x.end.fans)}
          {x.end.rep ? `, ${signed(C, x.end.rep, 1)} ${K.fx.rep}` : ""}
        </p>
      ) : null}
    </Card>
  );
}

function Theirs({ C, s, x, now }: { C: PlayerCopy; s: PlayerSave; x: FeedPost; now: number }) {
  const K = C.SOCIAL;
  const [asks, setAsks] = useState(false);
  const pal = x.k === "pal" && s.friend ? s.friend.name : null;
  const who = x.who % K.names.length;
  const name = pal ?? K.names[who];
  const face = (size?: string) => (pal ? <Pal name={pal} className={size} /> : <Avatar n={who} className={size ?? "size-11"} />);
  const list = K.feed[x.k]({ ...x.p, eventName: x.p.kind ? eventName(C, x.p.kind as EventKind, Number(x.p.split ?? 0)) : "" });
  const lines = K.replies[x.k];
  const mine = s.social?.replies?.find((r) => r.id === x.id);
  const liked = s.social?.liked?.includes(x.id) ?? false;
  return (
    <Card
      C={C}
      ago={now - x.w}
      name={name}
      likes={x.likes}
      art={face()}
      liked={liked}
      onLike={() => (sfx.click(), playerActions.like(x.id))}
      onReply={mine || !canReply(x) ? undefined : () => (sfx.click(), setAsks(!asks))}
      replying={asks}
      under={
        mine ? (
          <ul className="mb-3 mt-1 space-y-2">
            <Said art={<Me s={s} className="size-7" />} name={s.me.name}>
              {lines[mine.r][0]}
              {mine.fans ? <span className="ml-2 whitespace-nowrap text-[13px] text-good">+{compact(C, mine.fans)} {K.followers(mine.fans)}</span> : null}
            </Said>
            <Said art={face("size-7")} name={name}>
              {lines[mine.r][1]}
            </Said>
          </ul>
        ) : asks ? (
          <div role="group" aria-label={K.to(name)} className="mb-3 flex flex-wrap gap-1.5">
            {lines.map(([t], r) => (
              <button key={t} type="button" onClick={() => (sfx.pick(), playerActions.reply(x.id, r as 0 | 1))} className={cx(chip, "bg-white/[0.08] text-left leading-tight hover:bg-white/[0.14]")}>
                {t}
              </button>
            ))}
          </div>
        ) : null
      }
    >
      <p className="mt-1 text-[17px] leading-snug text-ink">{list[x.v % list.length]}</p>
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
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-3 sm:gap-4 lg:grid-cols-[16.5rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)_15.5rem]">
      <div className="space-y-4 lg:sticky lg:top-4">
        <Profile C={C} s={s} />
        <div className="xl:hidden">
          <Trends C={C} s={s} />
        </div>
      </div>
      <section className="panel overflow-hidden">
        <div role="tablist" aria-label={K.title} className="grid grid-cols-2 border-b border-line">
          {([false, true] as const).map((v) => (
            <button key={String(v)} type="button" role="tab" aria-selected={mine === v} onClick={() => (sfx.click(), setMine(v), setMore(false))} className={cx("relative min-h-12 text-[15px] font-semibold transition-colors", mine === v ? "text-ink" : "text-sub hover:text-ink")}>
              {v ? K.yours : K.all}
              <span aria-hidden className={cx("absolute inset-x-0 bottom-0 mx-auto h-1 w-14 rounded-full bg-blue-bright", mine !== v && "opacity-0")} />
            </button>
          ))}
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
      <div className="max-xl:hidden xl:sticky xl:top-4">
        <Trends C={C} s={s} />
      </div>
    </div>
  );
}
