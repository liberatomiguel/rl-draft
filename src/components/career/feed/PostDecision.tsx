"use client";

/**
 * The post after a big moment, as one of HQ's decisions (DecisionBlock's
 * "post" kind): the moment and its series, then the answers. A tone opens the
 * sheet with the post as it will look; staying quiet answers at once.
 */

import { localEventName } from "@/components/career/clubEraUi";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { FanTone, FeedOffer } from "@/engine/career/fanFeedTypes";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { pendingFeedPostOf, postEffectsOf } from "@/store/fanFeedFlow";
import { DECISION_TITLE } from "@/components/career/hub/hubShared";
import { OrgMark } from "@/components/career/OrgMark";
import { ChevronRightIcon } from "@/components/ui/icons";
import { openDesk } from "@/components/career/news/deskLink";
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
  const offer = pendingFeedPostOf(save);
  const effects = useMemo(() => Object.fromEntries(TONES.map((t) => [t, postEffectsOf(save, t)])), [save]) as Record<FanTone, ReturnType<typeof postEffectsOf>>;
  if (!offer) return null;
  const U = C.feed.ui;
  const F = C.feed;

  const publish = (tone: FanTone) => {
    setOpen(null);
    post(tone);
    openDesk((href) => router.push(href), "fans");
  };

  const strip = offer.moment === "upsetWin" || offer.moment === "upsetLoss" || offer.moment === "streak";
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="min-w-0 flex-1 basis-60">
          <h2 className={DECISION_TITLE}>{postHeadlineOf(C, offer)}</h2>
          {/* A title, a final or an exit names its event; an upset or a streak does not. */}
          {strip ? <p className="mt-1.5 text-[15px] text-sub">{localEventName(C, offer.event)}</p> : null}
        </div>
        <div className="flex shrink-0 items-center gap-3" role="img" aria-label={U.result(offer.won, `${Math.max(offer.us, offer.them)}-${Math.min(offer.us, offer.them)}`, offer.opponentName)}>
          <span className="own-mark"><OrgMark save={save} orgRef="user" size="md" /></span>
          <span className="display text-4xl font-bold leading-none tabular-nums text-ink">{offer.us}-{offer.them}</span>
          <OrgMark save={save} orgRef={offer.opponentRef} size="md" />
        </div>
      </div>

      <p className="mt-5 text-[15px] text-ink">{U.sheetTitle}</p>
      <div className="mt-2 grid grid-cols-2 gap-1.5 sm:gap-2 lg:grid-cols-4" role="group" aria-label={U.tone}>
        {TONES.map((t) => {
          const e = effects[t];
          return (
            <button key={t} type="button" onClick={() => setOpen(t)} className="group flex min-h-12 min-w-0 items-center justify-between gap-3 rounded-lg bg-ink/[0.08] px-3 py-2 sm:min-h-16 sm:px-4 sm:py-3 text-left transition-colors hover:bg-ink/[0.15]">
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-ink">{F.tones[t].label}</span>
                {e ? <span className={cx("block text-[13px] tabular-nums", e.followers >= 0 ? "text-good" : "text-bad")}>{pctOf(e.followersPct)} {U.followersLabel}</span> : null}
              </span>
              <ChevronRightIcon className="size-4 shrink-0 text-faint group-hover:text-ink" />
            </button>
          );
        })}
        <button type="button" onClick={() => post("skip")} className="flex min-h-11 min-w-0 items-center rounded-lg bg-ink/[0.08] px-3 py-2 max-sm:odd:col-span-2 sm:min-h-16 sm:px-4 sm:py-3 text-left text-[15px] font-semibold text-ink transition-colors hover:bg-ink/[0.15]">
          {U.quiet}
        </button>
      </div>

      <PostSheet key={open ?? "closed"} save={save} C={C} offer={offer} open={open !== null} initialTone={open ?? undefined} onClose={() => setOpen(null)} onPublish={publish} />
    </div>
  );
}
