"use client";

/**
 * The pieces a post is made of, shared by the Fans view and the post sheet's
 * preview, so the preview is the post as the feed shows it: the author's mark,
 * the name, the time, the text, and under a manager's post the series it
 * answers. Fans have no pictures: their mark is the handle's initial.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { PostMoment } from "@/engine/career/fanFeedTypes";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { OrgMark } from "@/components/career/OrgMark";

/** What a manager's post refers to: the series and the moment, when known. */
export interface PostMomentView {
  moment?: PostMoment;
  event: string;
  opponentRef?: string;
  opponentName: string;
  us: number;
  them: number;
  won: boolean;
}

/** A fan's mark keeps one colour, picked from the handle. */
const FAN_TONES = ["bg-[#2a63ff] text-white", "bg-[#ff8b47] text-paper-ink", "bg-[#2fb9a8] text-paper-ink", "bg-[#7b5cf0] text-white", "bg-[#e0557f] text-white", "bg-[#f3c64b] text-paper-ink", "bg-[#4fa3e0] text-paper-ink"];
const toneOf = (handle: string): string => FAN_TONES[[...handle].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % FAN_TONES.length];

export function Likes({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-1 flex items-center gap-1.5 text-[13px] tabular-nums text-faint sm:mt-2">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" className="size-4" aria-hidden><path d="M12 20S4 15.2 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15.2 12 20 12 20Z" /></svg>
      {children}
    </p>
  );
}

function FanMark({ handle, small }: { handle: string; small?: boolean }) {
  return (
    <span aria-hidden className={cx("display flex shrink-0 items-center justify-center rounded-full font-semibold uppercase", toneOf(handle), small ? "size-7 text-[13px]" : "size-9 text-[15px]")}>
      {handle.replace(/[^a-z]/gi, "").charAt(0) || "#"}
    </span>
  );
}

/** The series under a manager's post: both crests, the score, the event. */
function SeriesStrip({ save, C, m }: { save: CareerSave; C: CareerCopy; m: PostMomentView }) {
  return (
    <div className="mt-3 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-line bg-white/[0.03] px-3 py-2.5">
      <span className="flex shrink-0 items-center gap-2.5" role="img" aria-label={C.feed.ui.result(m.won, `${Math.max(m.us, m.them)}-${Math.min(m.us, m.them)}`, m.opponentName)}>
        <OrgMark save={save} orgRef="user" size="sm" />
        <span className="display text-2xl font-bold leading-none tabular-nums text-ink">{m.us}-{m.them}</span>
        {m.opponentRef ? <OrgMark save={save} orgRef={m.opponentRef} size="sm" /> : null}
      </span>
      <span className="min-w-0 truncate text-[13px] text-sub">{m.event}</span>
    </div>
  );
}

/** The club's own post: its crest and name, the time, the text, the series, then whatever follows. */
export function ManagerPostBody({ save, C, text, time, moment, children }: { save: CareerSave; C: CareerCopy; text: string; time: string; moment?: PostMomentView; children?: React.ReactNode }) {
  return (
    <article className="flex min-w-0 items-start gap-3">
      <OrgMark save={save} orgRef="user" size="md" className="shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="min-w-0 truncate text-[15px] font-semibold text-ink">{save.identity.orgName}</span>
          <span className="shrink-0 text-[13px] tabular-nums text-faint">{time}</span>
        </div>
        <p className="mt-1 text-[15px] leading-relaxed text-ink">{text}</p>
        {moment ? <SeriesStrip save={save} C={C} m={moment} /> : null}
        {children}
      </div>
    </article>
  );
}

/** A fan's post: the mark, the handle, the time, the text, then whatever follows. */
export function FanPostBody({ handle, time, text, small, children }: { handle: string; time: string; text: string; small?: boolean; children?: React.ReactNode }) {
  return (
    <article className="flex min-w-0 items-start gap-3">
      <FanMark handle={handle} small={small} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="min-w-0 truncate text-[15px] font-semibold text-ink">@{handle}</span>
          <span className="shrink-0 text-[13px] tabular-nums text-faint">{time}</span>
        </div>
        <p className="mt-0.5 text-[15px] leading-snug text-sub sm:leading-relaxed">{text}</p>
        {children}
      </div>
    </article>
  );
}

export function handleOf(save: CareerSave): string {
  return save.identity.orgName.toLowerCase().replace(/[^a-z0-9]/g, "") || save.identity.abbrev.toLowerCase();
}

/** The club's profile over a post: crest, name, followers. `after` is what a draft would reach. */
export function ProfileHeader({ save, C, followers, after }: { save: CareerSave; C: CareerCopy; followers: string; after?: { text: string; good: boolean } | null }) {
  return (
    <div className="flex items-center gap-3">
      <OrgMark save={save} orgRef="user" size="md" className="shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold text-ink">{save.identity.orgName}</p>
        <p className="truncate text-[13px] text-faint">@{handleOf(save)}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="display text-xl font-bold leading-none tabular-nums text-ink">{followers}</p>
        <p className={cx("mt-1 text-[13px]", after ? (after.good ? "text-good" : "text-bad") : "text-faint")}>{after?.text ?? C.feed.ui.followersLabel}</p>
      </div>
    </div>
  );
}
