"use client";

/**
 * The newsroom: every story as a card on its clubs' colours, signed by the
 * partner that reports it (the 50/50; Rocket Street on some of South America's). One story is open at a time,
 * in its own place in the grid: the lead at first, then the one that was
 * pressed or that the URL names (`/career/news#<news id>`). The headlines are
 * the game's own.
 */

import { useLayoutEffect, useRef, useState } from "react";
import { CAREER_NEWS } from "@/config/balance";
import { newsChannelOf } from "@/engine/career/communications";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, NewsItem, NewsType } from "@/engine/career/types";
import type { UiLocale } from "@/lib/locale";
import { useUrlState } from "@/lib/urlState";
import { usePhone } from "@/lib/usePhone";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { AppLink } from "@/components/ui/AppLink";
import { Button, buttonClass } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { ArrowLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { dateOfDay, nameOfRef, seasonLabelFor } from "@/components/career/careerUi";
import { formatDateShort, formatDateTiny } from "@/components/career/dateText";
import { withMoneyParams } from "@/components/career/hub/hubShared";
import { BrandMark, deskOutlet, outletOf, OutletTag } from "./newsMarks";
import { resolveNews } from "./newsText";
import { leadStoryOf, newsActionOf, newsCrestsOf, newsRegionOf, storyClubsOf } from "./newsView";
import { ShowMore } from "./ReadingDesk";
import { artIsOutlet, ClubTile, StoryArt } from "./StoryArt";

const FILTERS = ["all", "mine", "region", "world", "deals"] as const;
type FilterKey = (typeof FILTERS)[number];

/** "My org" = notices about the user org itself (contracts, training, rep). */
const MINE_TYPES: NewsType[] = ["org", "training", "rep"];

function matchesFilter(item: NewsItem, filter: FilterKey, save: CareerSave): boolean {
  switch (filter) {
    case "all":
      return true;
    case "mine":
      return newsCrestsOf(item, save).includes("user");
    case "deals":
      return item.type === "transfer";
    case "region":
      // Region relevance rides on the params (event names carry the region
      // code, e.g. "EU Regional 2"; rookie classes carry params.region).
      return Object.values(item.params ?? {}).some((v) => String(v).includes(save.identity.region));
    case "world":
      return !MINE_TYPES.includes(item.type) && item.type !== "transfer";
  }
}

/** The open story, then four rows of three. */
const FIRST = 13;
/** A phone opens on the lead and four more. */
const FIRST_PHONE = 5;
const STEP = 12;
/** What the career's bar covers at the top of the page. */
const TOP_GAP = 76;

interface Ctx {
  save: CareerSave;
  C: CareerCopy;
  lang: UiLocale;
}

const textOf = (item: NewsItem, { C, lang }: Ctx) => resolveNews(withMoneyParams(item), C, lang);

function stampOf(item: NewsItem, save: CareerSave, C: CareerCopy): string {
  const day = typeof item.day === "number" ? formatDateTiny(C.dates, dateOfDay(item.seasonIndex, item.day, save)) : C.hub.week(item.week);
  return item.seasonIndex === save.clock.seasonIndex ? day : `${day}, ${seasonLabelFor(item.seasonIndex)}`;
}

/** The front page's lead: a story about a club before a notice about the window. */
function leadOf(save: CareerSave, news: NewsItem[]): NewsItem | null {
  const about = news.filter((n) => n.type !== "window" && storyClubsOf(n, save).refs.length > 0);
  const pick = (list: NewsItem[]) => leadStoryOf({ ...save, news: list }, CAREER_NEWS.leadMinPriority, CAREER_NEWS.leadMaxAgeDays);
  // A quiet week: the most important of the latest stories, the newest on a tie.
  const latest = about.slice(0, 12).reduce<NewsItem | null>((top, n) => (!top || n.priority > top.priority ? n : top), null);
  return pick(about) ?? latest ?? pick(news) ?? news[0] ?? null;
}

// ---------------------------------------------------------------------------
// The desk's head
// ---------------------------------------------------------------------------

/** The band of the desk's presenter, the 50/50. */
export function NewsMasthead({ C, right, compact, className }: { C: CareerCopy; right?: React.ReactNode; compact?: boolean; className?: string }) {
  const desk = deskOutlet(C);
  const credit = (C.news.brand[desk.brand] ?? C.news.brand.wire).credit;
  return (
    <div className={cx("flex items-center gap-4 px-4 text-white", compact ? "min-h-12" : "min-h-16 sm:gap-5 sm:px-6", className)} style={{ background: desk.ground }}>
      <BrandMark brand={desk.brand} name={desk.name} size={compact ? "md" : "lg"} />
      {compact ? <span className="display min-w-0 flex-1 truncate text-sm font-semibold uppercase">{C.news.feed.name}</span> : <span className="min-w-0 flex-1 text-[13px] leading-snug text-white/90 max-sm:hidden sm:text-[15px]">{credit}</span>}
      {right}
    </div>
  );
}

// ---------------------------------------------------------------------------
// A story
// ---------------------------------------------------------------------------

function Dateline({ item, ctx, className }: { item: NewsItem; ctx: Ctx; className?: string }) {
  const { save, C } = ctx;
  const region = newsRegionOf(item);
  return (
    <span className={cx("flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-faint", className)}>
      <span className="font-semibold text-blue-bright">{C.news.feed.subject[item.type]}</span>
      <span className="tabular-nums">{stampOf(item, save, C)}</span>
      {region ? <span>{region}</span> : null}
    </span>
  );
}

/**
 * One story. Closed, the whole card is its button; open, it takes the grid's
 * full width where it stands. The headline's button is the same element in both
 * states, so the keyboard's focus stays on it.
 */
function Story({ item, ctx, open, onOpen }: { item: NewsItem; ctx: Ctx; open: boolean; onOpen: (id: string) => void }) {
  const r = textOf(item, ctx);
  const bodyId = `story-${item.id}`;
  const outlet = outletOf(item, ctx.C);
  const own = artIsOutlet(item, ctx.save, r.orgRefs);
  return (
    <li
      data-story={item.id}
      className={cx(
        "panel relative flex min-w-0 overflow-hidden",
        open ? "col-span-full flex-col lg:min-h-[25rem] lg:flex-row" : "transition-colors hover:border-line-strong has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue sm:flex-col",
      )}
    >
      <div className={cx("relative shrink-0", open ? "h-32 sm:h-72 lg:h-auto lg:w-[56%]" : "w-24 sm:h-32 sm:w-full")}>
        <StoryArt item={item} save={ctx.save} C={ctx.C} size={open ? "lead" : "tile"} orgRefs={r.orgRefs} className="absolute inset-0 size-full" />
        {own ? null : <OutletTag outlet={outlet} large={open} className="absolute left-0 top-0" />}
      </div>
      <div className={cx("flex min-w-0 flex-1 flex-col", open ? "p-4 sm:p-7" : "justify-center px-3 py-2.5 sm:justify-start sm:p-4")}>
        <h2 className={cx("text-balance", open ? "display text-[1.375rem] font-bold leading-[1.1] text-ink sm:text-[2.25rem] sm:leading-[1.06]" : cx("text-[15px] font-semibold leading-snug sm:text-[17px]", item.read ? "text-sub" : "text-ink"))}>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={open ? bodyId : undefined}
            aria-disabled={open || undefined}
            onClick={open ? undefined : () => onOpen(item.id)}
            className={cx("w-full text-left [text-wrap:inherit]", open ? "cursor-default" : "outline-none after:absolute after:inset-0")}
          >
            <span className={open ? undefined : "line-clamp-2 sm:line-clamp-3"}>{r.title}</span>
          </button>
        </h2>
        {open ? <StoryBody id={bodyId} item={item} ctx={ctx} text={r} /> : <Dateline item={item} ctx={ctx} className="mt-1 sm:mt-auto sm:pt-2.5" />}
      </div>
    </li>
  );
}

function StoryBody({ id, item, ctx, text }: { id: string; item: NewsItem; ctx: Ctx; text: ReturnType<typeof textOf> }) {
  const { save, C } = ctx;
  const action = newsActionOf(item);
  const region = newsRegionOf(item);
  const { refs, kind } = storyClubsOf(item, save, text.orgRefs);
  const date = typeof item.day === "number" ? formatDateShort(C.dates, dateOfDay(item.seasonIndex, item.day, save)) : C.hub.week(item.week);
  return (
    <div id={id} className="flex flex-1 flex-col">
      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-faint sm:mt-3">
        <span className="font-semibold text-ink">{outletOf(item, C).name}</span>
        <span>{date}</span>
        {region ? <span>{region}</span> : null}
        {text.archive ? <span>{C.news.feed.archiveNote}</span> : null}
      </p>
      {text.body ? <p className="mt-2.5 text-[15px] leading-relaxed text-ink sm:mt-4 sm:text-base sm:leading-[1.65]">{text.body}</p> : null}
      {refs.length > 1 ? (
        <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 max-sm:hidden">
          {refs.map((ref, i) => (
            <li key={ref} className="flex min-w-0 items-center gap-3">
              {i > 0 && kind === "move" ? <ArrowLeftIcon className="size-4 rotate-180 text-faint" /> : null}
              <span className="flex min-w-0 items-center gap-2.5">
                <ClubTile save={save} orgRef={ref} className="size-9 rounded-lg" />
                <span className="truncate text-[15px] font-semibold text-ink">{nameOfRef(save, ref)}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {action ? <div className="mt-4 sm:mt-6 lg:mt-auto lg:pt-6"><AppLink href={action.href} className={buttonClass("secondary")}>{C.mail.openScreen[action.action]}</AppLink></div> : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The newsroom
// ---------------------------------------------------------------------------

/** Moves the page by `dy`: at once to keep a card under the finger, gently to show the rest of an open story. */
function shift(dy: number, gentle = false) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (Math.abs(dy) >= 1) window.scrollBy({ top: dy, behavior: gentle && !still ? "smooth" : "instant" });
}

/** `openId`: the story the URL names; without one the lead is open. */
export function NewsFeed({ save, C, lang, openId, onOpen }: Ctx & { openId: string | null; onOpen: (id: string | null) => void }) {
  const markNewsRead = useCareerStore((s) => s.markNewsRead);
  const [picked, setFilter] = useUrlState("news", FILTERS, "all");
  const [more, setMore] = useState(0);
  const limit = (usePhone() ? FIRST_PHONE : FIRST) + more;
  const list = useRef<HTMLUListElement>(null);
  /** Where the pressed card stood, so the page keeps it there when the grid moves. */
  const pressed = useRef<{ id: string; top: number } | null>(null);
  const cardOf = (id: string) => [...(list.current?.children ?? [])].find((el) => (el as HTMLElement).dataset.story === id) ?? null;

  useLayoutEffect(() => {
    if (!openId) return;
    const from = pressed.current;
    pressed.current = null;
    const card = cardOf(openId);
    if (!card) return;
    if (from?.id !== openId) {
      // A link named this story. The page's own scroll runs first; the first card is already in view.
      if (card === list.current?.firstElementChild) return;
      const frame = requestAnimationFrame(() => requestAnimationFrame(() => shift(card.getBoundingClientRect().top - TOP_GAP)));
      return () => cancelAnimationFrame(frame);
    }
    shift(card.getBoundingClientRect().top - from.top);
    const { top, bottom } = card.getBoundingClientRect();
    if (top < TOP_GAP) shift(top - TOP_GAP, true);
    else if (bottom > window.innerHeight - TOP_GAP) shift(Math.min(bottom - window.innerHeight + TOP_GAP, top - TOP_GAP), true);
  }, [openId]);

  const ctx: Ctx = { save, C, lang };
  const news = save.news.filter((n) => newsChannelOf(n) === "news");
  if (news.length === 0) {
    return (
      <section className="panel overflow-hidden">
        <NewsMasthead C={C} />
        <p className="px-4 py-12 text-center text-[15px] text-sub">{C.hub.emptyStateBody}</p>
      </section>
    );
  }

  // A link to a story outside the picked filter shows it among all of them.
  const named = openId ? (news.find((n) => n.id === openId) ?? null) : null;
  const filter = named && !matchesFilter(named, picked, save) ? "all" : picked;
  const items = news.filter((n) => matchesFilter(n, filter, save));
  const lead = leadOf(save, items);
  const ordered = lead ? [lead, ...items.filter((n) => n.id !== lead.id)] : items;
  const open = named ?? ordered[0] ?? null;
  const shown = Math.max(limit, ordered.findIndex((n) => n.id === open?.id) + 1);

  const show = (id: string) => {
    const card = cardOf(id);
    pressed.current = card ? { id, top: card.getBoundingClientRect().top } : null;
    onOpen(id);
  };

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:gap-4">
      {/* Every story on a phone already wears its outlet's tag: the band stays for wider screens. */}
      <div className="panel overflow-hidden max-sm:contents">
        <NewsMasthead C={C} className="max-sm:hidden" />
        <div className="flex items-center gap-2 max-sm:-my-1 sm:px-4 sm:py-1.5">
          <Tabs size="sm" label={C.news.feed.name} value={filter} onChange={(f) => { setFilter(f); setMore(0); onOpen(null); }} items={FILTERS.map((f) => ({ value: f, label: C.news.filter[f] }))} className="min-w-0 flex-1" />
          {news.some((n) => !n.read) ? <Button variant="ghost" size="sm" className="shrink-0 max-sm:hidden" onClick={markNewsRead}>{C.news.markAllRead}</Button> : null}
        </div>
      </div>

      {ordered.length === 0 ? <p className="panel px-4 py-12 text-center text-[15px] text-sub">{C.hub.emptyStateBody}</p> : null}
      {/* Dense: a card that opens in the middle of a row leaves no hole beside it. */}
      <ul ref={list} className="grid grid-flow-row-dense gap-2.5 [overflow-anchor:none] sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {ordered.slice(0, shown).map((n) => <Story key={n.id} item={n} ctx={ctx} open={n.id === open?.id} onOpen={show} />)}
      </ul>
      {ordered.length > shown ? <ShowMore onClick={() => setMore(more + shown - limit + STEP)} /> : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The newsroom as one tile (HQ)
// ---------------------------------------------------------------------------

/**
 * The latest headlines under the desk's band, one of them open. Pressing a
 * headline opens it where it stands and closes the other: the order never
 * changes. The open story leads into the newsroom.
 */
export function NewsCardCompact({ save, C, lang, rows = 2, className }: Ctx & { rows?: number; className?: string }) {
  const [picked, setPicked] = useState<string | null>(null);
  const ctx: Ctx = { save, C, lang };
  const news = save.news.filter((n) => newsChannelOf(n) === "news");
  const lead = leadOf(save, news);
  if (!lead) return null;
  // Newest first; an older lead still opens the list.
  const latest = news.slice(0, rows + 1);
  const items = latest.some((n) => n.id === lead.id) ? latest : [lead, ...latest.slice(0, rows)];
  const open = items.find((n) => n.id === picked) ?? lead;
  return (
    <section className={cx("panel flex min-w-0 flex-col overflow-hidden", className)}>
      <AppLink href="/career/news#news" className="block">
        <NewsMasthead C={C} compact right={<ChevronRightIcon className="size-4" />} />
      </AppLink>
      <ul className="flex flex-1 flex-col divide-y divide-line">
        {items.map((n, i) => <Headline key={n.id} item={n} ctx={ctx} open={n.id === open.id} onOpen={setPicked} className={i > PHONE_ROWS && n.id !== open.id ? "max-sm:hidden" : undefined} />)}
      </ul>
    </section>
  );
}

/** HQ on a phone: the open story and two more. */
const PHONE_ROWS = 2;

function Headline({ item, ctx, open, onOpen, className }: { item: NewsItem; ctx: Ctx; open: boolean; onOpen: (id: string) => void; className?: string }) {
  const { save, C } = ctx;
  const r = textOf(item, ctx);
  const outlet = outletOf(item, C);
  const bodyId = `headline-${item.id}`;
  return (
    <li className={cx("flex min-w-0 flex-col", open && "flex-1 max-sm:grid max-sm:flex-none max-sm:grid-cols-[36%_minmax(0,1fr)] max-sm:grid-rows-[auto_1fr]", className)}>
      {open ? (
        <div className="rise-in relative min-h-36 w-full flex-1 max-sm:row-span-2 max-sm:min-h-28">
          <StoryArt item={item} save={save} C={C} size="card" orgRefs={r.orgRefs} className="!absolute inset-0 size-full" />
          {/* The band above already carries the desk's logo. */}
          {outlet.brand === CAREER_NEWS.brand || artIsOutlet(item, save, r.orgRefs) ? null : <OutletTag outlet={outlet} className="absolute left-0 top-0 max-sm:hidden" />}
        </div>
      ) : null}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? bodyId : undefined}
        aria-disabled={open || undefined}
        onClick={open ? undefined : () => onOpen(item.id)}
        className={cx("flex w-full items-center gap-3 px-4 text-left", open ? "cursor-default pt-3.5 max-sm:px-3 max-sm:pt-3" : "min-h-12 transition-colors hover:bg-white/[0.04]")}
      >
        <span className={cx("min-w-0 flex-1 text-ink", open ? "display text-xl font-bold leading-[1.15] max-sm:line-clamp-3 max-sm:text-[17px]" : "truncate text-[15px] font-semibold")}>{r.title}</span>
        {open ? null : <span className="shrink-0 text-[13px] tabular-nums text-faint">{stampOf(item, save, C)}</span>}
      </button>
      {open ? (
        <AppLink id={bodyId} href={`/career/news#${item.id}`} className="group !block px-4 pb-4 pt-1.5 max-sm:px-3 max-sm:pb-3">
          <Dateline item={item} ctx={ctx} />
          {r.body ? <span className="mt-2 line-clamp-2 text-[15px] leading-snug text-sub transition-colors group-hover:text-ink max-sm:hidden">{r.body}</span> : null}
        </AppLink>
      ) : null}
    </li>
  );
}
