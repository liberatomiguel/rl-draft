"use client";

/**
 * A story's picture: the clubs it is about, on their own colours. Two clubs
 * split the frame at the game's angle, with what happened between them (a fee,
 * a win); one club fills it; a story about no club takes the ground and
 * the logo of the outlet that signs it.
 */

import type { CSSProperties, ReactNode } from "react";
import { isLegendRef } from "@/engine/career/endless";
import { isLocalRef } from "@/engine/career/localScene";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, NewsItem } from "@/engine/career/types";
import { hasOrgLogo, partnerLogoSrc } from "@/lib/assets";
import { formatMoney } from "@/lib/format";
import { clubColorOf } from "@/lib/orgColor";
import { logoRefOf } from "@/lib/orgRef";
import { cx } from "@/lib/util";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { EventBrand, eventBrandIdOf } from "@/components/career/event/EventBrand";
import { nameOfRef } from "@/components/career/careerUi";
import { OrgMark, orgCrestFor } from "@/components/career/OrgMark";
import { BrandMark, NewsTypeIcon, outletOf, STREET_GROUND } from "./newsMarks";
import { storyClubsOf } from "./newsView";

const NIGHT = "#22325f";
const STRIPES = "repeating-linear-gradient(125deg, rgba(255, 255, 255, 0.05) 0 2px, transparent 2px 9px)";

interface Ground {
  field: string;
  tone: "dark" | "light";
  mark: "flat" | "drawn" | "crest" | "none";
}

/** The colour a club stands on. A crest keeps its own colours and takes an ink edge; a club with no logo stands on night blue. */
function groundOf(save: CareerSave, ref: string): Ground {
  if (ref === "user") return logoRefOf(save.identity) ? clubColorOf(save.identity) : { ...clubColorOf(save.identity), mark: "crest" };
  if (ref.startsWith("fill:") || isLocalRef(ref)) return { ...clubColorOf({ colors: orgCrestFor(save, ref, nameOfRef(save, ref)).colors }), mark: "crest" };
  if (isLegendRef(ref) || !hasOrgLogo(ref)) return { field: NIGHT, tone: "light", mark: "none" };
  return clubColorOf({ realOrgRef: ref, colors: { primary: "" } });
}

const MARK = { lead: "!size-16 sm:!size-28", card: "!size-14", tile: "!size-9 sm:!size-14", thumb: "!size-8" } as const;
type ArtSize = keyof typeof MARK;

/** One club on its colour. `size` sets the mark; the caller sets the box. `children` sit before the mark, in the ink that reads on the colour. */
export function ClubTile({ save, orgRef, size = "thumb", className, style, children }: { save: CareerSave; orgRef: string; size?: ArtSize; className?: string; style?: CSSProperties; children?: ReactNode }) {
  const g = groundOf(save, orgRef);
  return (
    <span
      className={cx("club-tile relative flex items-center justify-center overflow-hidden", className)}
      data-club-ink={g.tone}
      data-mark={g.mark}
      style={{ "--club": g.field, color: g.tone === "dark" ? "#0b0c0f" : "#fff", ...style } as CSSProperties}
    >
      {children}
      {size === "thumb" ? null : (
        <span aria-hidden className="pointer-events-none absolute -right-[12%] top-1/2 aspect-square h-[190%] -translate-y-1/2 opacity-[0.13] [&>*]:!size-full">
          <OrgMark save={save} orgRef={orgRef} size="lg" />
        </span>
      )}
      <OrgMark save={save} orgRef={orgRef} size={size === "thumb" ? "sm" : "lg"} loading={size === "lead" ? "eager" : undefined} className={cx("relative", MARK[size], g.mark === "crest" && "[filter:drop-shadow(0_0_1.5px_#fff)_drop-shadow(0_0_1.5px_#fff)]", g.mark === "none" && "![filter:none]")} />
    </span>
  );
}

const CUT: CSSProperties = { width: "calc(50% + 1.5rem)", paddingRight: "1.5rem", clipPath: "polygon(0 0, 100% 0, calc(100% - 3rem) 100%, 0 100%)" };

/** The other side runs under the cut. */
const REST: CSSProperties = { width: "calc(50% + 1.5rem)", paddingLeft: "1.5rem" };

/** A player's move: the club they leave and the club they join. */
export function MoveArt({ save, from, to, className }: { save: CareerSave; from: string; to: string; className?: string }) {
  return (
    <span aria-hidden className={cx("relative isolate block overflow-hidden", className)}>
      <ClubTile save={save} orgRef={to} size="card" className="!absolute inset-y-0 right-0" style={REST} />
      <ClubTile save={save} orgRef={from} size="card" className="!absolute inset-y-0 left-0" style={CUT} />
    </span>
  );
}

/** What happened, in a word or a figure: the fee, the place, the win. */
export function storyFactOf(item: NewsItem, C: CareerCopy): { text: string; tone: "good" | "bad" | "plain" } | null {
  const p = item.params ?? {};
  if (item.titleKey === "clubMatchdayWon") return { text: C.news.feed.won, tone: "good" };
  if (item.titleKey === "clubMatchdayLost") return { text: C.news.feed.lost, tone: "bad" };
  if (item.type === "transfer" && Number(p.fee) > 0) return { text: formatMoney(Number(p.fee), { compact: true }), tone: "plain" };
  if (item.titleKey === "transferFa") return { text: C.hub.transfersFa, tone: "plain" };
  if (item.titleKey === "seasonChampion" || item.titleKey === "rsRegionalRecap") return { text: C.common.placement.champion, tone: "good" };
  if (item.titleKey === "resultUser" && typeof p.placement === "string") {
    const out = p.placement === "swiss_exit";
    if (p.tier === "qualifier") return { text: out ? C.common.qualifierOutcome.eliminated : C.common.qualifierOutcome.qualified, tone: out ? "bad" : "good" };
    const label = (C.common.placement as Record<string, string>)[p.placement];
    return label ? { text: label, tone: p.placement === "champion" ? "good" : out ? "bad" : "plain" } : null;
  }
  return null;
}

const SLAB = "display absolute -skew-x-[10deg] rounded-[3px] whitespace-nowrap bg-paper font-bold uppercase leading-none text-paper-ink shadow-lg";

/** Is the outlet's own logo the picture? Then nothing else repeats it. */
export function artIsOutlet(item: NewsItem, save: CareerSave, orgRefs?: readonly string[]): boolean {
  const event = typeof item.params?.event === "string" ? item.params.event : null;
  const cup = event ? eventBrandIdOf(event) : null;
  return storyClubsOf(item, save, orgRefs).refs.length === 0 && !(cup && partnerLogoSrc(cup)) && !(Number(item.params?.n) > 0);
}

/** `enter`: the picture slides in from its two sides (the breaking pop-up). */
export function StoryArt({ item, save, C, size, orgRefs, enter, className }: { item: NewsItem; save: CareerSave; C: CareerCopy; size: ArtSize; orgRefs?: readonly string[]; enter?: boolean; className?: string }) {
  const { refs, kind } = storyClubsOf(item, save, orgRefs);
  const event = typeof item.params?.event === "string" ? item.params.event : null;
  const cup = event ? eventBrandIdOf(event) : null;
  const cupArt = event && cup && partnerLogoSrc(cup) ? event : null;
  const outlet = outletOf(item, C);
  const ground = cupArt && cup === "rocketstreet" ? STREET_GROUND : outlet.ground;

  if (size === "thumb") {
    return (
      <span aria-hidden className={cx("relative flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg text-white", className)} style={{ background: ground }}>
        {cupArt ? (
          <EventBrand name={cupArt} size="sm" />
        ) : refs.length > 0 ? (
          <ClubTile save={save} orgRef={kind === "move" ? refs[refs.length - 1] : refs[0]} className="size-full" />
        ) : (
          <BrandMark brand={outlet.brand} name={outlet.name} size="sm" />
        )}
      </span>
    );
  }

  const fact = storyFactOf(item, C);
  const lead = size === "lead";
  const tile = size === "tile";
  const brandSide = cupArt && refs.length < 2;
  const two = refs.length === 2 || (brandSide && refs.length === 1);
  const count = refs.length === 0 && Number(item.params?.n) > 0 ? Number(item.params?.n) : null;
  return (
    <div aria-hidden className={cx("relative isolate overflow-hidden text-white", className)} style={{ background: ground }}>
      {refs.length === 0 && !brandSide ? (
        <div className="flex size-full items-center justify-center gap-6">
          <NewsTypeIcon type={item.type} className={cx("absolute -right-6 top-1/2 -translate-y-1/2 opacity-15", lead ? "size-72" : "size-40")} />
          {count ? <span className={cx("display relative font-bold leading-none", lead ? "text-7xl sm:text-8xl" : tile ? "text-3xl sm:text-5xl" : "text-5xl")}>{count}</span> : <span className="relative [&_img]:max-sm:max-w-20"><BrandMark brand={outlet.brand} name={outlet.name} size={tile ? "md" : "lg"} /></span>}
        </div>
      ) : two ? (
        <>
          {brandSide ? (
            <span className={cx("absolute inset-y-0 right-0 flex w-1/2 items-center justify-center", enter && "brk-right")}><EventBrand name={cupArt} size={lead ? "lg" : tile ? "sm" : "md"} /></span>
          ) : (
            <ClubTile save={save} orgRef={refs[1]} size={size} className={cx("!absolute inset-y-0 right-0", enter && "brk-right")} style={REST} />
          )}
          <ClubTile save={save} orgRef={refs[0]} size={size} className={cx("!absolute inset-y-0 left-0", enter && "brk-left")} style={CUT} />
        </>
      ) : refs.length === 1 ? (
        <ClubTile save={save} orgRef={refs[0]} size={size} className={cx("size-full", enter && "brk-left")} />
      ) : (
        <span className="flex size-full items-center justify-center"><EventBrand name={cupArt!} size="lg" /></span>
      )}
      <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: STRIPES }} />
      {kind === "move" && refs.length === 2 ? (
        <span className={cx(SLAB, tile && "max-sm:hidden", "left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2", lead ? "px-2 py-1.5 text-sm sm:px-4 sm:py-2.5 sm:text-3xl" : "px-2.5 py-1.5 text-base")}>
          {fact?.text}
          <ArrowLeftIcon className={cx("rotate-180", lead ? "size-6" : "size-4")} />
        </span>
      ) : fact ? (
        <span className={cx(SLAB, tile && "max-sm:hidden", "bottom-3 left-4", lead ? "px-4 py-2.5 text-xl sm:text-2xl" : "px-2.5 py-1.5 text-sm")}>{fact.text}</span>
      ) : null}
    </div>
  );
}
