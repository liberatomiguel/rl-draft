"use client";

/**
 * The newsroom, presented by `CAREER_NEWS.brand` (the 50/50): a front page
 * with a lead story, two stories beside it, the results and the transfers in
 * their own boards, then everything else. A story opens as an article
 * (`/career/news#<news id>`). The headlines are the game's own.
 */

import { useState } from "react";
import { CAREER_NEWS } from "@/config/balance";
import { newsChannelOf } from "@/engine/career/communications";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, NewsItem, NewsType } from "@/engine/career/types";
import type { UiLocale } from "@/lib/locale";
import { useUrlState } from "@/lib/urlState";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { AppLink } from "@/components/ui/AppLink";
import { Button, buttonClass } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { ArrowLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { dateOfDay, nameOfRef, seasonLabelFor } from "@/components/career/careerUi";
import { formatDateShort, formatDateTiny } from "@/components/career/dateText";
import { withMoneyParams } from "@/components/career/hub/hubShared";
import { OrgMark } from "@/components/career/OrgMark";
import { BrandMark } from "./newsMarks";
import { newsEventOf, resolveNews } from "./newsText";
import { rocketStreetNews, leadStoryOf, newsActionOf, newsCrestsOf, newsRegionOf, storyClubsOf } from "./newsView";
import { LIST_STEP, ShowMore } from "./ReadingDesk";
import { ClubTile, StoryArt, storyFactOf } from "./StoryArt";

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

const REST_FIRST = 8;
const BOARD_ROWS = 5;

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

/** Two stories beside the lead, of other subjects while there are any. */
function besideLead(news: NewsItem[], lead: NewsItem | null): NewsItem[] {
  const rest = news.filter((n) => n.id !== lead?.id);
  const recent = rest.slice(0, 20);
  const first = recent.find((n) => n.type !== lead?.type && n.type !== "window") ?? rest[0];
  const second = recent.find((n) => n.id !== first?.id && n.type !== first?.type && n.type !== lead?.type) ?? rest.find((n) => n.id !== first?.id);
  return [first, second].filter((n): n is NewsItem => Boolean(n));
}

// ---------------------------------------------------------------------------
// The desk's head
// ---------------------------------------------------------------------------

const DESK_BLUE = "#1f52e0";

/** The partner's band: the 50/50's logo and its credit, on the newsroom's blue. */
export function NewsMasthead({ C, right, compact, className }: { C: CareerCopy; right?: React.ReactNode; compact?: boolean; className?: string }) {
  const brand = CAREER_NEWS.brand;
  const B = C.news.brand[brand] ?? C.news.brand.wire;
  return (
    <div className={cx("flex items-center gap-4 text-white", compact ? "min-h-11 px-4 py-2" : "min-h-16 px-4 py-3 sm:gap-5 sm:px-6", className)} style={{ background: DESK_BLUE }}>
      <BrandMark brand={brand} name={B.name} size={compact ? "md" : "lg"} />
      {compact ? <span className="display truncate text-sm font-semibold uppercase">{C.news.feed.name}</span> : <span className="min-w-0 text-[13px] leading-snug text-white/85 sm:text-[15px]">{B.credit}</span>}
      {right ? <span className="ml-auto shrink-0 text-[13px] tabular-nums text-white/85">{right}</span> : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Pieces of the front page
// ---------------------------------------------------------------------------

function Dateline({ item, ctx, className }: { item: NewsItem; ctx: Ctx; className?: string }) {
  const { save, C } = ctx;
  const region = newsRegionOf(item);
  return (
    <span className={cx("flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-faint", className)}>
      <span className="font-semibold text-blue-bright">{C.news.feed.subject[item.type]}</span>
      <span className="tabular-nums">{stampOf(item, save, C)}</span>
      {region ? <span>{region}</span> : null}
      {rocketStreetNews(item) ? <span>{C.launch.rocketStreet}</span> : null}
    </span>
  );
}

function LeadCard({ item, ctx, onOpen }: { item: NewsItem; ctx: Ctx; onOpen: () => void }) {
  const r = textOf(item, ctx);
  return (
    <button type="button" onClick={onOpen} className="panel group flex min-w-0 flex-col overflow-hidden text-left transition-colors hover:border-line-strong lg:col-span-2">
      <StoryArt item={item} save={ctx.save} C={ctx.C} size="lead" orgRefs={r.orgRefs} className="h-44 w-full sm:h-64 lg:h-auto lg:min-h-64 lg:flex-1" />
      <span className="block p-4 sm:p-6">
        <span className="display block text-balance text-2xl font-bold leading-[1.08] text-ink sm:text-[2.125rem]">{r.title}</span>
        {r.body ? <span className="mt-2.5 line-clamp-2 max-w-prose text-[15px] leading-relaxed text-sub">{r.body}</span> : null}
        <Dateline item={item} ctx={ctx} className="mt-3" />
      </span>
    </button>
  );
}

function SideCard({ item, ctx, onOpen }: { item: NewsItem; ctx: Ctx; onOpen: () => void }) {
  const r = textOf(item, ctx);
  return (
    <button type="button" onClick={onOpen} className="panel flex min-w-0 flex-col overflow-hidden text-left transition-colors hover:border-line-strong">
      <StoryArt item={item} save={ctx.save} C={ctx.C} size="card" orgRefs={r.orgRefs} className="h-28 w-full" />
      <span className="block p-4">
        <span className="line-clamp-3 text-[17px] font-semibold leading-snug text-ink">{r.title}</span>
        <Dateline item={item} ctx={ctx} className="mt-2" />
      </span>
    </button>
  );
}

function StoryRow({ item, ctx, onOpen }: { item: NewsItem; ctx: Ctx; onOpen: () => void }) {
  const r = textOf(item, ctx);
  return (
    <li className="min-w-0">
      <button type="button" onClick={onOpen} className="flex w-full min-w-0 items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-white/[0.04]">
        <StoryArt item={item} save={ctx.save} C={ctx.C} size="thumb" orgRefs={r.orgRefs} />
        <span className="min-w-0 flex-1">
          <span className={cx("line-clamp-2 text-[15px] font-semibold leading-snug", item.read ? "text-sub" : "text-ink")}>{r.title}</span>
          <span className="mt-0.5 block text-[13px] tabular-nums text-faint">{stampOf(item, ctx.save, ctx.C)}</span>
        </span>
      </button>
    </li>
  );
}

const TONE = { good: "text-good", bad: "text-bad", plain: "text-ink" } as const;

/** A result as a strip: who, where, and the outcome at the end of the line. */
function ResultRow({ item, ctx, onOpen }: { item: NewsItem; ctx: Ctx; onOpen: () => void }) {
  const { save, C } = ctx;
  const { refs, kind } = storyClubsOf(item, save);
  const fact = storyFactOf(item, C);
  const event = newsEventOf(item, C)?.replace(" · ", ", ") ?? "";
  return (
    <li>
      <button type="button" onClick={onOpen} className="flex min-h-14 w-full min-w-0 items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/[0.04]">
        {refs[0] ? <OrgMark save={save} orgRef={refs[0]} size="sm" className="!size-7 shrink-0" /> : null}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold text-ink">{kind === "versus" && refs[1] ? `${refs[0] === "user" ? "" : `${nameOfRef(save, refs[0])} `}vs ${nameOfRef(save, refs[1])}` : refs[0] ? nameOfRef(save, refs[0]) : textOf(item, ctx).title}</span>
          <span className="block truncate text-[13px] text-faint">{event}</span>
        </span>
        {kind === "versus" && refs[1] ? <OrgMark save={save} orgRef={refs[1]} size="sm" className="!size-7 shrink-0" /> : null}
        {fact ? <span className={cx("display min-w-16 shrink-0 whitespace-nowrap text-right text-[13px] sm:min-w-28 sm:text-[15px] font-bold uppercase leading-tight", TONE[fact.tone])}>{fact.text}</span> : null}
      </button>
    </li>
  );
}

/** A transfer as a strip: the player, then the club they leave and the club they join. */
function MoveRow({ item, ctx, onOpen }: { item: NewsItem; ctx: Ctx; onOpen: () => void }) {
  const { save, C } = ctx;
  const { refs } = storyClubsOf(item, save);
  const fact = storyFactOf(item, C);
  const [from, to] = refs.length === 2 ? refs : [null, refs[0] ?? null];
  return (
    <li>
      <button type="button" onClick={onOpen} className="flex min-h-14 w-full min-w-0 items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/[0.04]">
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold text-ink">{String(item.params?.player ?? textOf(item, ctx).title)}</span>
          {to ? <span className="block truncate text-[13px] text-faint">{nameOfRef(save, to)}</span> : null}
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {from ? <ClubTile save={save} orgRef={from} className="size-9 rounded-lg opacity-70" /> : null}
          {to ? <ArrowLeftIcon className="size-4 rotate-180 text-faint" /> : null}
          {to ? <ClubTile save={save} orgRef={to} className="size-9 rounded-lg" /> : null}
        </span>
        <span className="w-20 shrink-0 text-right text-[15px] font-semibold tabular-nums text-ink">{fact?.text}</span>
      </button>
    </li>
  );
}

// ---------------------------------------------------------------------------
// An article
// ---------------------------------------------------------------------------

function Article({ item, ctx, more, onOpen, onBack }: { item: NewsItem; ctx: Ctx; more: NewsItem[]; onOpen: (id: string) => void; onBack: () => void }) {
  const { save, C } = ctx;
  const r = textOf(item, ctx);
  const action = newsActionOf(item);
  const region = newsRegionOf(item);
  const street = rocketStreetNews(item);
  const { refs, kind } = storyClubsOf(item, save, r.orgRefs);
  const date = typeof item.day === "number" ? formatDateShort(C.dates, dateOfDay(item.seasonIndex, item.day, save)) : C.hub.week(item.week);
  const names = refs.map((ref) => nameOfRef(save, ref));
  return (
    <div className="grid items-start gap-4 lg:grid-cols-3">
      <article className="panel min-w-0 overflow-hidden lg:col-span-2">
        <NewsMasthead
          C={C}
          compact
          right={
            <button type="button" onClick={onBack} className="-mr-2 flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-white">
              <ArrowLeftIcon className="size-4" />
              {C.common.back}
            </button>
          }
        />
        <StoryArt item={item} save={save} C={C} size="lead" orgRefs={r.orgRefs} className="h-48 w-full sm:h-72" />
        <div className="px-4 py-5 sm:px-8 sm:py-8">
          <h2 className="display text-balance text-[1.75rem] font-bold leading-[1.06] text-ink sm:text-[2.5rem]">{r.title}</h2>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-line pb-4 text-[13px] text-faint">
            <span className="font-semibold text-ink">{street ? C.launch.rocketStreet : C.news.brand[CAREER_NEWS.brand].name}</span>
            <span>{date}</span>
            {region ? <span>{region}</span> : null}
            {r.archive ? <span>{C.news.feed.archiveNote}</span> : null}
          </p>
          {r.body ? <p className="mt-5 max-w-prose text-[17px] leading-[1.65] text-ink">{r.body}</p> : null}
          {names.length > 1 ? (
            <ul className="mt-6 flex flex-wrap items-center gap-3">
              {refs.map((ref, i) => (
                <li key={ref} className="flex min-w-0 items-center gap-3">
                  {i > 0 && kind === "move" ? <ArrowLeftIcon className="size-4 rotate-180 text-faint" /> : null}
                  <span className="flex min-w-0 items-center gap-2.5 rounded-xl border border-line bg-white/[0.03] py-2 pl-2 pr-4">
                    <ClubTile save={save} orgRef={ref} className="size-9 rounded-lg" />
                    <span className="truncate text-[15px] font-semibold text-ink">{names[i]}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          {action ? <AppLink href={action.href} className={cx(buttonClass("secondary"), "mt-7")}>{C.mail.openScreen[action.action]}</AppLink> : null}
        </div>
      </article>
      <aside className="panel min-w-0 p-3 lg:sticky lg:top-20">
        <h3 className="card-title px-2 pb-2 pt-1">{C.news.feed.more}</h3>
        <ul>{more.map((n) => <StoryRow key={n.id} item={n} ctx={ctx} onOpen={() => onOpen(n.id)} />)}</ul>
      </aside>
    </div>
  );
}

// ---------------------------------------------------------------------------
// The newsroom
// ---------------------------------------------------------------------------

/** `openId`: the story the URL names. `onTransfers`: the way to the full list of the season's moves. */
export function NewsFeed({ save, C, lang, openId, onOpen, onTransfers }: Ctx & { openId: string | null; onOpen: (id: string | null) => void; onTransfers: () => void }) {
  const markNewsRead = useCareerStore((s) => s.markNewsRead);
  const [filter, setFilter] = useUrlState("news", FILTERS, "all");
  const [limit, setLimit] = useState(REST_FIRST);
  const ctx: Ctx = { save, C, lang };
  const news = save.news.filter((n) => newsChannelOf(n) === "news");
  const show = (id: string | null) => {
    onOpen(id);
    window.scrollTo({ top: 0 });
  };

  if (news.length === 0) {
    return (
      <section className="panel overflow-hidden">
        <NewsMasthead C={C} />
        <p className="px-4 py-12 text-center text-[15px] text-sub">{C.hub.emptyStateBody}</p>
      </section>
    );
  }

  const open = openId ? (news.find((n) => n.id === openId) ?? null) : null;
  if (open) return <Article key={open.id} item={open} ctx={ctx} more={news.filter((n) => n.id !== open.id).slice(0, 6)} onOpen={show} onBack={() => show(null)} />;

  const items = news.filter((n) => matchesFilter(n, filter, save));
  const lead = leadOf(save, items);
  const side = besideLead(items, lead);
  const top = new Set([lead?.id, ...side.map((n) => n.id)]);
  const below = items.filter((n) => !top.has(n.id));
  // The boards are the front page's; a filter is already one subject.
  const results = filter === "all" ? below.filter((n) => n.type === "result").slice(0, BOARD_ROWS) : [];
  const moves = filter === "all" ? below.filter((n) => n.type === "transfer" && n.params?.player).slice(0, BOARD_ROWS) : [];
  const boards = new Set([...results, ...moves].map((n) => n.id));
  const rest = below.filter((n) => !boards.has(n.id));

  return (
    <div className="space-y-4">
      <div className="panel overflow-hidden">
        <NewsMasthead C={C} right={<span className="max-sm:hidden">{formatDateShort(C.dates, dateOfDay(save.clock.seasonIndex, save.clock.day, save))}</span>} />
        <div className="flex items-center gap-2 px-2 py-1.5 sm:px-4">
          <Tabs size="sm" label={C.news.feed.name} value={filter} onChange={(f) => { setFilter(f); setLimit(REST_FIRST); }} items={FILTERS.map((f) => ({ value: f, label: C.news.filter[f] }))} className="min-w-0 flex-1" />
          {news.some((n) => !n.read) ? <Button variant="ghost" size="sm" className="shrink-0 max-sm:hidden" onClick={markNewsRead}>{C.news.markAllRead}</Button> : null}
        </div>
      </div>

      {!lead ? <p className="panel px-4 py-12 text-center text-[15px] text-sub">{C.hub.emptyStateBody}</p> : null}
      {lead ? (
        <div className="grid gap-4 lg:grid-cols-3">
          <LeadCard item={lead} ctx={ctx} onOpen={() => show(lead.id)} />
          {side.length > 0 ? <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">{side.map((n) => <SideCard key={n.id} item={n} ctx={ctx} onOpen={() => show(n.id)} />)}</div> : null}
        </div>
      ) : null}

      {results.length > 0 || moves.length > 0 ? (
        <div className={cx("grid items-start gap-4", results.length > 0 && moves.length > 0 && "lg:grid-cols-2")}>
          {results.length > 0 ? (
            <section className="panel min-w-0 p-3">
              <h2 className="card-title px-2 pb-2 pt-1">{C.news.feed.results}</h2>
              <ul>{results.map((n) => <ResultRow key={n.id} item={n} ctx={ctx} onOpen={() => show(n.id)} />)}</ul>
            </section>
          ) : null}
          {moves.length > 0 ? (
            <section className="panel min-w-0 p-3">
              <h2 className="card-title">
                <button type="button" onClick={onTransfers} className="group flex min-h-8 items-center gap-1.5 px-2 pb-1 uppercase">
                  {C.mail.transfersTab}
                  <ChevronRightIcon className="size-4 text-faint group-hover:text-ink" />
                </button>
              </h2>
              <ul>{moves.map((n) => <MoveRow key={n.id} item={n} ctx={ctx} onOpen={() => show(n.id)} />)}</ul>
            </section>
          ) : null}
        </div>
      ) : null}

      {rest.length > 0 ? (
        <section className="panel min-w-0 p-3">
          <h2 className="card-title px-2 pb-2 pt-1">{C.news.feed.more}</h2>
          <ul className="grid gap-x-4 sm:grid-cols-2">{rest.slice(0, limit).map((n) => <StoryRow key={n.id} item={n} ctx={ctx} onOpen={() => show(n.id)} />)}</ul>
          {rest.length > limit ? <ShowMore onClick={() => setLimit(limit + LIST_STEP)} /> : null}
        </section>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The newsroom as one tile (HQ)
// ---------------------------------------------------------------------------

/** The lead story under the partner's band, with up to `rows` more headlines. Every part links into the newsroom. */
export function NewsCardCompact({ save, C, lang, rows = 2, className }: Ctx & { rows?: number; className?: string }) {
  const ctx: Ctx = { save, C, lang };
  const news = save.news.filter((n) => newsChannelOf(n) === "news");
  const lead = leadOf(save, news);
  if (!lead) return null;
  const r = textOf(lead, ctx);
  const more = news.filter((n) => n.id !== lead.id).slice(0, rows);
  return (
    <section className={cx("panel flex min-w-0 flex-col overflow-hidden", className)}>
      <AppLink href="/career/news#news" className="block">
        <NewsMasthead C={C} compact right={<ChevronRightIcon className="size-4" />} />
      </AppLink>
      <AppLink href={`/career/news#${lead.id}`} className="group flex min-h-0 flex-1 flex-col">
        <StoryArt item={lead} save={save} C={C} size="card" orgRefs={r.orgRefs} className="min-h-32 w-full flex-1" />
        <span className="block px-4 py-3.5">
          <span className="display line-clamp-3 text-xl font-bold leading-[1.15] text-ink">{r.title}</span>
          <Dateline item={lead} ctx={ctx} className="mt-1.5" />
        </span>
      </AppLink>
      {more.length > 0 ? (
        <ul className="border-t border-line px-2 py-1.5">
          {more.map((n) => (
            <li key={n.id}>
              <AppLink href={`/career/news#${n.id}`} className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm hover:bg-white/[0.04]">
                <span className="min-w-0 flex-1 truncate font-semibold text-sub">{textOf(n, ctx).title}</span>
                <span className="shrink-0 text-[13px] tabular-nums text-faint">{stampOf(n, save, C)}</span>
              </AppLink>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
