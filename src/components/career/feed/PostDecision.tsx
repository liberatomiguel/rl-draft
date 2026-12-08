"use client";

/**
 * rc9 STORIES (#288, R254): the post after a big moment, as one of HQ's
 * decisions (DecisionBlock's "post" kind). Miguel on rc.8: "ser uma decisão
 * dedicada junto com as decisões principais, e não um card a mais".
 *
 * The moment leads: its tag, the headline (the title, the final, the exit),
 * and the series as the block's figure between the two crests. Then one line
 * of ask and the answers: write the post (the sheet with the preview and the
 * effects) or let it pass.
 *
 * rc.5 (Miguel: "está meio confuso, pode melhorar o visual da decisão"): the club's profile
 * (followers, posts) under the moment, then the answers as four cards, like every decision:
 * the three tones, each with its followers move (a card opens the sheet on that tone, where the
 * post shows on the profile), and staying quiet. It holds the clock like every decision (R437).
 */

import { localEventName } from "@/components/career/clubEraUi";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { FanTone, FeedOffer } from "@/engine/career/fanFeedTypes";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { followersOf, pendingFeedPostOf, postEffectsOf } from "@/store/fanFeedFlow";
import { useUiLocale } from "@/content/copy";
import { compactCount } from "./FanFeedView";
import { ProfileHeader } from "./FeedPostParts";
import { DECISION_TITLE } from "@/components/career/hub/hubShared";
import { OrgMark } from "@/components/career/OrgMark";
import { Badge } from "@/components/ui/Badge";
import { PostSheet } from "./PostSheet";

const TONES: FanTone[] = ["humble", "confident", "provocative"];
const pctOf = (p: number): string => `${p > 0 ? "+" : "−"}${Math.round(Math.abs(p) * 1000) / 10}%`;

/** The decision's headline: the event for a title, a final or an exit; the opponent for an upset; the length for a streak. */
export function postHeadlineOf(C: CareerCopy, o: FeedOffer): string {
  const H = C.feed.ui.headline;
  if (o.moment === "streak") return H.streak(o.streak ?? 0);
  if (o.moment === "upsetWin" || o.moment === "upsetLoss") return H[o.moment](o.opponentName);
  return H[o.moment](localEventName(C, o.event));
}

export function PostDecision({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const router = useRouter();
  const post = useCareerStore((s) => s.postToFeed);
  const [open, setOpen] = useState<FanTone | null>(null);
  const lang = useUiLocale();
  const offer = pendingFeedPostOf(save);
  const effects = useMemo(() => Object.fromEntries(TONES.map((t) => [t, postEffectsOf(save, t)])), [save]) as Record<FanTone, ReturnType<typeof postEffectsOf>>;
  if (!offer) return null;
  const U = C.feed.ui;
  const F = C.feed;
  const tagTone = offer.moment === "title" ? "gold" : offer.won ? "good" : "bad";

  const publish = (tone: FanTone) => {
    setOpen(null);
    post(tone);
    router.push("/career/news#fans");
    // The News screen picks its view from the hash on mount or on "hashchange"; a client push fires neither
    // once the screen is up, so it is told when the new page is there.
    let tries = 0;
    const nudge = () => {
      if (window.location.pathname.startsWith("/career/news")) window.dispatchEvent(new HashChangeEvent("hashchange"));
      else if (++tries < 20) window.setTimeout(nudge, 50);
    };
    window.setTimeout(nudge, 50);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0 flex-1 basis-60">
          <Badge tone={tagTone}>{U.tag[offer.moment]}</Badge>
          <h2 className={cx(DECISION_TITLE, "mt-2.5")}>{postHeadlineOf(C, offer)}</h2>
          {/* The event is in the headline for a title, a final or an exit; the line under it says the series. */}
          <p className="mt-2 text-sm text-sub">
            {U.result(offer.won, `${Math.max(offer.us, offer.them)}-${Math.min(offer.us, offer.them)}`, offer.opponentName)}
            {offer.moment === "upsetWin" || offer.moment === "upsetLoss" || offer.moment === "streak" ? ` · ${localEventName(C, offer.event)}` : ""}
          </p>
        </div>
        {/* The series as the block's figure: our crest, the score (ours first), theirs. */}
        <div className="flex shrink-0 items-center gap-3" aria-label={U.result(offer.won, `${offer.us}-${offer.them}`, offer.opponentName)}>
          <OrgMark save={save} orgRef="user" size="md" />
          <span className="display text-4xl font-bold leading-none tabular-nums" aria-hidden>
            <span className={offer.won ? "text-ink" : "text-sub"}>{offer.us}</span>
            <span className="px-1.5 text-faint">-</span>
            <span className={offer.won ? "text-sub" : "text-ink"}>{offer.them}</span>
          </span>
          <OrgMark save={save} orgRef={offer.opponentRef} size="md" />
        </div>
      </div>

      {/* rc.5: the profile the post goes on. */}
      <div className="mt-5 rounded-xl border border-line bg-bg p-3.5 sm:p-4">
        <ProfileHeader save={save} C={C} followers={compactCount(followersOf(save) ?? 0, lang)} posts={save.fanFeed?.posts.length ?? 0} />
      </div>

      <p className="mt-4 max-w-prose text-sm text-sub">{U.pick}</p>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label={U.tone}>
        {TONES.map((t) => {
          const e = effects[t];
          return (
            <button
              key={t}
              type="button"
              onClick={() => setOpen(t)}
              className="flex min-h-24 min-w-0 flex-col items-start rounded-[7px] border border-line px-3.5 py-3 text-left transition-colors hover:border-orange"
            >
              <span className="display text-[13px] font-semibold uppercase tracking-[0.05em] text-ink">{F.tones[t].label}</span>
              {e ? <span className={cx("mt-1 text-sm font-semibold tabular-nums", e.followers >= 0 ? "text-good" : "text-bad")}>{pctOf(e.followersPct)} {U.followersLabel}</span> : null}
              <span className="mt-1.5 text-xs leading-snug text-sub">{F.tones[t].hint}</span>
              <span className="mt-auto pt-2 text-xs text-orange-bright">{U.seePost} →</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => post("skip")}
          className="flex min-h-24 min-w-0 flex-col items-start rounded-[7px] border border-line px-3.5 py-3 text-left transition-colors hover:border-line-strong"
        >
          <span className="display text-[13px] font-semibold uppercase tracking-[0.05em] text-ink">{U.quiet}</span>
          <span className="mt-1.5 text-xs leading-snug text-sub">{U.quietHint}</span>
        </button>
      </div>

      <PostSheet key={open ?? "closed"} save={save} C={C} offer={offer} open={open !== null} initialTone={open ?? undefined} onClose={() => setOpen(null)} onPublish={publish} />
    </div>
  );
}
