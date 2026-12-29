"use client";

/**
 * The Fans view of the inbox: the club's profile with its followers, then the
 * feed, newest first. The club's own post is a thread, with the fans' replies
 * under it; a post that quotes an old one of ours shows it. Derived on every
 * render (`fanFeedFor`), never stored. Nothing with FEATURES.fanFeed off.
 */

import { useState } from "react";
import { FEATURES } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { fanFeedFor } from "@/engine/career/fanFeed";
import { feedTextOf } from "@/engine/career/fanFeedText";
import type { FeedManagerPost, FeedPost } from "@/engine/career/fanFeedTypes";
import type { CareerSave } from "@/engine/career/types";
import { INTL_LOCALE, type UiLocale } from "@/lib/locale";
import { usePhone } from "@/lib/usePhone";
import { followersOf } from "@/store/fanFeedFlow";
import { ClubField } from "@/components/career/ClubField";
import { localEventName, localFeedPost } from "@/components/career/clubEraUi";
import { ShowMore } from "@/components/career/news/ReadingDesk";
import { FanPostBody, Likes, ManagerPostBody, handleOf, type PostMomentView } from "./FeedPostParts";

const FIRST = 10;
const FIRST_PHONE = 5;

export function compactCount(n: number, lang: UiLocale): string {
  return new Intl.NumberFormat(INTL_LOCALE[lang], { notation: "compact", maximumFractionDigits: 1 }).format(n);
}

/** A manager's post and the fans' replies to it; any other post stands alone. */
interface Thread {
  post: FeedPost;
  replies: FeedPost[];
}

const postOf = (reply: FeedPost): string => `post:${reply.id.slice(reply.id.indexOf(":") + 1)}`;

function threadsOf(posts: FeedPost[]): Thread[] {
  const replies = new Map<string, FeedPost[]>();
  for (const p of posts) if (p.kind === "managerReply") replies.set(postOf(p), [...(replies.get(postOf(p)) ?? []), p]);
  const ids = new Set(posts.map((p) => p.id));
  return posts
    // A reply whose post is out of the window still shows, on its own.
    .filter((p) => p.kind !== "managerReply" || !ids.has(postOf(p)))
    .map((post) => ({ post, replies: post.kind === "managerPost" ? [...(replies.get(post.id) ?? [])].reverse() : [] }));
}

const momentOf = (C: CareerCopy, stored: FeedManagerPost | undefined): PostMomentView | undefined => {
  const r = stored?.result;
  if (!stored || !r) return undefined;
  return { moment: stored.moment, event: localEventName(C, r.event), opponentRef: stored.opponentRef, opponentName: stored.opponentName, us: r.us, them: r.them, won: r.won };
};

export function FanFeedView({ save, C, lang }: { save: CareerSave; C: CareerCopy; lang: UiLocale }) {
  const [more, setMore] = useState(0);
  const limit = (usePhone() ? FIRST_PHONE : FIRST) + more;
  if (!FEATURES.fanFeed) return null;
  const F = C.feed;
  const U = F.ui;
  const followers = followersOf(save);
  const posts = fanFeedFor(save, { followers }); // rc4 F5 (R414): likes read today's followers, as the figure does
  const threads = threadsOf(posts);
  const stored = new Map((save.fanFeed?.posts ?? []).map((p) => [`post:${p.seriesN}`, p]));
  const byId = new Map(posts.map((p) => [p.id, p]));
  const textOf = (p: FeedPost) => feedTextOf(localFeedPost(C, p), F);
  const likes = (p: FeedPost) => <Likes>{U.likes(compactCount(p.likes, lang))}</Likes>;
  const loudest = posts.reduce<FeedPost | null>((top, p) => (p.author.type === "fan" && (!top || p.likes > top.likes) ? p : top), null);

  return (
    <div className="grid grid-cols-1 gap-3 sm:gap-4">
      <ClubField identity={save.identity} className="flex items-center justify-between gap-4 px-4 py-3 sm:min-h-32 sm:gap-6 sm:px-6 sm:py-5" markClassName="-right-6 -top-10 size-56 sm:right-56 sm:-top-14 sm:size-64">
        <div className="min-w-0">
          <p className="display truncate text-xl font-bold uppercase leading-none sm:text-[2rem]">{save.identity.orgName}</p>
          <p className="mt-1 truncate text-[13px] sm:mt-1.5 sm:text-[15px]">@{handleOf(save)}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="display text-[1.75rem] font-bold leading-none tabular-nums sm:text-5xl">{compactCount(followers ?? 0, lang)}</p>
          <p className="mt-1 text-[13px] sm:mt-1.5 sm:text-[15px]">{F.followers}</p>
        </div>
      </ClubField>

      {threads.length === 0 ? (
        <section className="panel px-4 py-12 text-center">
          <h2 className="card-title">{U.empty}</h2>
          <p className="mt-1.5 text-[15px] text-sub">{U.emptyHint}</p>
        </section>
      ) : (
        <div className="grid items-start gap-3 sm:gap-4 lg:grid-cols-3">
        {loudest && loudest.author.type === "fan" ? (
          <aside className="grid gap-4 lg:sticky lg:top-20 lg:order-last">
            <section className="rounded-xl bg-[#1f52e0] p-4 text-white sm:p-5">
              <h2 className="display text-[15px] font-bold uppercase">{U.mostLiked}</h2>
              <p className="mt-1.5 text-balance text-[17px] font-semibold leading-snug sm:mt-3 sm:text-xl">{textOf(loudest)}</p>
              <p className="mt-2 flex items-center justify-between gap-3 text-[13px] text-white/85 sm:mt-4">
                <span className="truncate">@{loudest.author.handle}</span>
                <span className="shrink-0 tabular-nums">{U.likes(compactCount(loudest.likes, lang))}</span>
              </p>
            </section>
          </aside>
        ) : null}
        <section className="panel p-4 sm:p-5 lg:col-span-2">
          <ul className="divide-y divide-line [&>li]:py-2.5 sm:[&>li]:py-4 [&>li:first-child]:!pt-0 [&>li:last-child]:!pb-0">
            {threads.slice(0, limit).map(({ post, replies }) => {
              if (post.author.type === "manager") {
                return (
                  <li key={post.id}>
                    <ManagerPostBody save={save} C={C} text={textOf(post)} time={U.week(post.week)} moment={momentOf(C, stored.get(post.id))}>
                      {likes(post)}
                      {replies.length > 0 ? (
                        <ul className="mt-4 space-y-4">
                          {replies.map((r) => (
                            <li key={r.id}>
                              <FanPostBody small handle={r.author.type === "fan" ? r.author.handle : ""} time={U.week(r.week)} text={textOf(r)}>{likes(r)}</FanPostBody>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </ManagerPostBody>
                  </li>
                );
              }
              const quoted = post.kind === "receipt" ? byId.get(post.id.replace("receipt:", "post:")) : undefined;
              return (
                <li key={post.id}>
                  <FanPostBody handle={post.author.handle} time={U.week(post.week)} text={textOf(post)}>
                    {quoted ? (
                      <div className="mt-2 rounded-lg bg-white/[0.04] px-3 py-2.5 text-[13px] leading-relaxed">
                        <p className="text-faint">{U.quoting(quoted.week)}</p>
                        <p className="text-sub">{textOf(quoted)}</p>
                      </div>
                    ) : null}
                    {likes(post)}
                  </FanPostBody>
                </li>
              );
            })}
          </ul>
          {threads.length > limit ? <div className="pt-2"><ShowMore onClick={() => setMore(more + 20)} /></div> : null}
        </section>
        </div>
      )}
    </div>
  );
}
