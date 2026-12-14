"use client";

/**
 * Road to Worlds: the club's desk. The inbox is an email client over
 * `save.mail` (transfer bids, sponsor deals, contract notices, finance alerts,
 * unlock letters): the list on the left, the open message on the right;
 * opening marks it read, and mail with a deep link carries an Open action.
 * The HQ's news feed and transfer wire open here in full (#news, #transfers).
 *
 * rc9 CLUB-NEWS: what the player decides here is which message to open, and
 * what he must see first is which ones wait for an answer. Those carry a tag
 * and a count; the rest is a quiet list. On a phone the list and the open
 * message take turns, with a way back.
 *
 * File name + /career/news route are stable; only the content changed.
 */

import { useRouter } from "next/navigation";
import { LoanSummary } from "../finances/LoanSummary";
import { useEffect, useMemo, useRef, useState } from "react";
import { type CareerCopy } from "@/content/careerCopy";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import type { CareerSave, MailItem } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClass } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { AppLink } from "@/components/ui/AppLink";
import { useSettings } from "@/store/settingsStore";
import { MailCategoryIcon } from "@/components/career/news/MailCategoryIcon"; // rc4 F3
import { MAIL_CATEGORIES, mailCategoryOf, type MailCategory } from "@/components/career/news/mailCategory"; // rc4 F3
import { NewsFeed } from "@/components/career/news/NewsFeed";
import { TransferWirePanel } from "@/components/career/screens/HubScreen";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { dateOfDay, seasonLabelFor, useCareerSave } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { resolveMail } from "@/components/career/news/newsText";
import { mailNeedsReply } from "@/components/career/news/newsView";
import { withMoneyParams } from "@/components/career/hub/hubShared";
import { DECISION_MAIL_PREFIX, decisionHrefOf, mailDecisionOf, waitingDecisionIdsOf, type DecisionMailState } from "@/store/decisionInbox"; // rc4 F3
import { FanFeedView } from "@/components/career/feed/FanFeedView"; // v2.3 UI
import { CAREER_LOCKER, FEATURES } from "@/config/balance"; // v2.3 UI; rc4 F3: CAREER_LOCKER for a talk's answer label

type DatesCopy = CareerCopy["dates"];

// ---------------------------------------------------------------------------
// Filters: All, what waits for an answer, then each category the inbox holds
// (rc4 F3, R392: the categories replace the six mail kinds)
// ---------------------------------------------------------------------------

type FilterKey = "all" | "reply" | MailCategory;

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

type DeskView = "inbox" | "news" | "transfers" | "fans";
const VIEWS: DeskView[] = ["inbox", "news", "transfers", ...(FEATURES.fanFeed ? (["fans"] as const) : [])]; // v2.3 UI: "fans"
const viewOfHash = (hash: string): DeskView => (VIEWS as string[]).includes(hash.replace("#", "")) ? (hash.replace("#", "") as DeskView) : "inbox";

// The desk's job: read what reached the club. One decision here: which message to open (and act on).
export function NewsScreen() {
  const C = useActiveCareerCopy();
  const mounted = useMounted();
  const save = useCareerSave();
  const lang = useSettings((s) => s.lang);
  const markMailRead = useCareerStore((s) => s.markMailRead);
  const markAllMailRead = useCareerStore((s) => s.markAllMailRead);

  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // The HQ links here with #news / #transfers: each opens as its own view of the desk.
  const [view, setViewState] = useState<DeskView>(() => (typeof window === "undefined" ? "inbox" : viewOfHash(window.location.hash)));
  // A link to another view of this page (same path, new hash) does not remount the screen.
  useEffect(() => {
    const onHash = () => setViewState(viewOfHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  // v2.3 UI: the open view stays in sight when the strip scrolls (horizontal only, on a view change).
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = tabsRef.current;
    const el = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (list && el && list.scrollWidth > list.clientWidth) list.scrollLeft += el.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - el.offsetWidth) / 2;
  }, [view, mounted]);
  // rc9 CLUB-NEWS: Escape closes the open message (the phone shows it full screen, the desk shows the empty reader again).
  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented && !document.querySelector('[role="dialog"]')) setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId]);
  // 2.1 kept the Fans tab for a founded club (a taken-over org had no follower count). rc.5: since rc.4
  // (R412) a real org has its following from day one, so every club has the tab.
  const fansOn = Boolean(save);
  // rc4 F3 (R388): the decisions still waiting, read once; a mail asks while its decision is one of them.
  const waitingIds = useMemo(() => (save ? waitingDecisionIdsOf(save) : new Set<string>()), [save]);
  const setView = (v: DeskView) => {
    setViewState(v);
    window.history.replaceState(null, "", v === "inbox" ? window.location.pathname : `#${v}`);
  };

  if (!mounted) {
    return (
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-4">
        <div className="space-y-4" aria-busy>
          <div className="h-10 w-56 animate-pulse rounded-lg bg-white/5" />
          <div className="h-9 animate-pulse rounded-lg bg-white/5" />
          <div className="h-96 animate-pulse rounded-xl bg-white/5" />
        </div>
      </div>
    );
  }
  if (!save) return null;

  const unread = save.mail.filter((m) => !m.read).length;
  const waiting = save.mail.filter((m) => mailNeedsReply(m, waitingIds)).length;
  // rc4 F3: the filters name only the categories the inbox holds (in the map's order).
  const present = new Set(save.mail.map((m) => mailCategoryOf(m)));
  const filters: FilterKey[] = ["all", ...(waiting > 0 ? (["reply"] as const) : []), ...MAIL_CATEGORIES.filter((c) => present.has(c))];
  const active: FilterKey = filters.includes(filter) ? filter : "all";
  const items = active === "all" ? save.mail : active === "reply" ? save.mail.filter((m) => mailNeedsReply(m, waitingIds)) : save.mail.filter((m) => mailCategoryOf(m) === active);
  const selected = items.find((m) => m.id === selectedId) ?? null;

  const onSelect = (item: MailItem) => {
    setSelectedId(item.id);
    if (!item.read) markMailRead(item.id);
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };

  const viewLabel: Record<DeskView, string> = { inbox: C.mail.title, news: C.news.feed.name, transfers: C.hub.transfersTitle, fans: C.feed.ui.tab }; // v2.3 UI

  return (
    <div className="rise-in mx-auto max-w-6xl space-y-3.5 px-3 py-3 sm:space-y-6 sm:px-4 sm:py-5">
      <div className={cx("stack-block", view === "inbox" && selected && "max-lg:hidden")}>
        <SectionTitle
          title={viewLabel[view]}
          right={
            view === "inbox" && unread > 0 ? (
              <Button size="sm" variant="ghost" onClick={markAllMailRead}>
                {C.mail.markAllRead}
              </Button>
            ) : null
          }
        />

        {/* The desk's views: what was sent to you, the news, the transfer wire. */}
        {/* v2.3 UI: with the fourth view (Fans) the strip scrolls sideways on a narrow phone instead of wrapping. */}
        <div ref={tabsRef} role="tablist" aria-label={C.mail.title} className="mobile-tabs-scroll flex gap-4 border-b border-line sm:gap-6">
          {VIEWS.filter((v) => v !== "fans" || fansOn).map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={cx(
                "kicker -mb-px flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-blue sm:min-h-10",
                view === v ? "border-orange !text-ink" : "border-transparent hover:!text-ink",
              )}
            >
              {viewLabel[v]}
              {v === "inbox" && unread > 0 ? <span className="rounded-sm bg-orange/20 px-1 text-[11px] tabular-nums leading-4 text-orange-bright">{unread}</span> : null}
            </button>
          ))}
        </div>
      </div>

      {view === "news" ? <NewsFeed save={save} C={C} lang={lang} full /> : null}
      {view === "transfers" ? <TransferWirePanel save={save} C={C} D={C.dates} full /> : null}
      {view === "fans" && fansOn ? <FanFeedView save={save} C={C} lang={lang} /> : null} {/* v2.3 UI */}

      {view === "inbox" ? (
        <div className="stack-block">
          {/* The kinds: quiet text keys, the chosen one underlined. Phone: one row that scrolls sideways. */}
          <div role="group" aria-label={C.mail.title} className={cx("flex flex-wrap gap-x-5 gap-y-1 max-sm:-mx-3 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-3 max-sm:[scrollbar-width:none]", selected && "max-lg:hidden")}>
            {filters.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={active === key}
                className={cx(
                  "inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-blue sm:min-h-9",
                  active === key ? "border-blue-bright font-semibold text-ink" : "border-transparent text-sub hover:text-ink",
                )}
              >
                {key !== "all" && key !== "reply" ? <MailCategoryIcon category={key} className="size-3.5" /> : null}
                {key === "all" ? C.news.filter.all : key === "reply" ? `${C.mail.needsReply} (${waiting})` : C.rc4Decisions.category[key]}
              </button>
            ))}
          </div>

          {/* The list on the left, the open message on the right. Phone: one at a time. */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:items-start">
            <Panel className={cx("overflow-hidden lg:col-span-2", selected && "max-lg:hidden")}>
              {items.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <p className="display text-[15px] font-bold text-ink">{C.mail.empty}</p>
                  <p className="mx-auto mt-1.5 max-w-xs text-sm text-sub">{C.mail.emptyHint}</p>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {items.map((item) => (
                    <MailRow key={item.id} item={item} C={C} D={C.dates} currentSeason={save.clock.seasonIndex} selected={selected?.id === item.id} onSelect={() => onSelect(item)} waitingIds={waitingIds} />
                  ))}
                </ul>
              )}
            </Panel>

            <Panel strong className={cx("p-4 sm:p-5 lg:sticky lg:top-44 lg:col-span-3", !selected && "max-lg:hidden")}>
              {selected ? (
                <MailReader save={save} item={selected} C={C} D={C.dates} currentSeason={save.clock.seasonIndex} onBack={() => setSelectedId(null)} waitingIds={waitingIds} />
              ) : (
                <div className="grid grid-cols-2 gap-6 py-6">
                  <Figure value={unread} label={C.mail.unreadLabel} />
                  <Figure value={waiting} label={C.mail.needsReply} tone={waiting > 0 ? "orange" : undefined} />
                </div>
              )}
            </Panel>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Figure({ value, label, tone }: { value: number; label: string; tone?: "orange" }) {
  return (
    <div>
      <p className={cx("display text-4xl font-bold leading-none tabular-nums", tone === "orange" ? "text-orange-bright" : "text-ink")}>{value}</p>
      <p className="kicker mt-2">{label}</p>
    </div>
  );
}

function datedOf(item: MailItem, D: DatesCopy, currentSeason: number): string {
  const stamp = formatDateTiny(D, dateOfDay(item.seasonIndex, item.day));
  return item.seasonIndex === currentSeason ? stamp : `${seasonLabelFor(item.seasonIndex)} · ${stamp}`;
}

// ---------------------------------------------------------------------------
// Mail row: sender (faint), subject (ink while unread), date and the one tag it may carry.
// ---------------------------------------------------------------------------

/** rc4 F3 (R388): a decision mail's tag: orange while it waits, quiet once answered or lapsed. */
function DecisionTag({ C, state }: { C: CareerCopy; state: DecisionMailState }) {
  if (state === "waiting") return <Badge tone="orange">{C.mail.needsReply}</Badge>;
  return <Badge>{state === "lapsed" ? C.rc4Decisions.inbox.lapsed : C.rc4Decisions.inbox.answered}</Badge>;
}

function MailRow({
  item,
  C,
  D,
  currentSeason,
  selected,
  onSelect,
  waitingIds,
}: {
  item: MailItem;
  C: CareerCopy;
  D: DatesCopy;
  currentSeason: number;
  selected: boolean;
  onSelect: () => void;
  waitingIds: ReadonlySet<string>;
}) {
  const resolved = resolveMail(withMoneyParams(item), C);
  const decision = mailDecisionOf(item, waitingIds); // rc4 F3
  const category = mailCategoryOf(item); // rc4 F3
  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        aria-current={selected ? "true" : undefined}
        className={cx(
          "grid min-h-14 w-full grid-cols-[auto_minmax(0,1fr)_auto] gap-x-2.5 gap-y-0.5 px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue sm:px-5",
          selected ? "bg-blue/10" : "hover:bg-white/[0.04]",
        )}
      >
        {/* rc4 F3 (R392): the category's own mark and tone (what the mail is about), from the one map. */}
        <MailCategoryIcon category={category} className="row-span-2 mt-0.5 size-4 self-center" />
        <span className="flex min-w-0 items-center gap-2">
          {!item.read ? <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-label={C.mail.unread(1)} /> : null}
          <span className="truncate text-xs text-faint">
            {C.rc4Decisions.category[category]} · {resolved.from}
          </span>
        </span>
        <span className="text-xs tabular-nums text-faint">{datedOf(item, D, currentSeason)}</span>
        <span className={cx("line-clamp-2 text-sm leading-snug", item.read ? "text-sub" : "font-semibold text-ink")}>{resolved.title}</span>
        {decision ? (
          <span className="self-start justify-self-end">
            <DecisionTag C={C} state={decision.state} />
          </span>
        ) : null}
      </button>
    </li>
  );
}

// ---------------------------------------------------------------------------
// The open message: the subject as the title, who sent it and when, the body, its action.
// ---------------------------------------------------------------------------

/** rc4 F3: what came of the decision a mail announced (a talk's answer, a media day's outcome), else its plain state. */
function outcomeLineOf(save: CareerSave, item: MailItem, C: CareerCopy, state: DecisionMailState): string {
  const X = C.rc4Decisions;
  const p = (item.params ?? {}) as Record<string, string | number>;
  if (typeof p.offerId === "string") {
    const offer = save.mediaDays?.offers.find((o) => o.id === p.offerId);
    const line = offer && offer.status !== "open" ? C.media.closed[offer.status]?.(p) : undefined;
    if (line) return line;
  }
  if (typeof p.talkId === "string") {
    const talk = save.lockerRoom?.talks.find((t) => t.id === p.talkId);
    if (talk?.answer) {
      const label = C.locker.answers[talk.answer]?.({ need: CAREER_LOCKER.promise.minutesNeed, of: CAREER_LOCKER.promise.minutesOf, ...(talk.params ?? {}) }) ?? talk.answer;
      return talk.auto ? C.locker.answeredAuto(label) : C.locker.answeredLabel(label);
    }
  }
  return state === "lapsed" ? X.inbox.lapsedLine : X.inbox.answeredLine;
}

function MailReader({ save, item, C, D, currentSeason, onBack, waitingIds }: { save: CareerSave; item: MailItem; C: CareerCopy; D: DatesCopy; currentSeason: number; onBack: () => void; waitingIds: ReadonlySet<string> }) {
  const router = useRouter();
  const resolved = resolveMail(withMoneyParams(item), C);
  const loan = item.titleKey === "creditOffer" && Number(item.params?.principal) > 0;
  const decision = mailDecisionOf(item, waitingIds); // rc4 F3
  const reply = decision?.state === "waiting";
  // rc4 F3: a decision's own mail links to HQ (the block below says so); a source mail keeps its own screen.
  const ownLink = item.titleKey.startsWith(DECISION_MAIL_PREFIX);
  const X = C.rc4Decisions;
  return (
    <article>
      {/* Mobile full-width back bar to return cleanly to the inbox list */}
      <div className="-mx-4 -mt-4 mb-3 flex items-center justify-between gap-2 border-b border-line bg-surface-strong/50 px-3 py-1 lg:hidden">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-1.5 rounded px-1 text-sm font-semibold text-blue-bright hover:underline focus-visible:outline-2 focus-visible:outline-blue"
        >
          <ArrowLeftIcon className="h-4 w-4 shrink-0" />
          <span>{C.mail.back}</span>
        </button>
        <span className="shrink-0 text-xs tabular-nums text-faint">{datedOf(item, D, currentSeason)}</span>
      </div>
      <div className="card-head">
        <span className="flex min-w-0 items-center gap-2.5">
          <MailCategoryIcon category={mailCategoryOf(item)} className="size-4 shrink-0" />
          <span className="kicker truncate">{resolved.kindLabel}</span>
        </span>
        <span className="hidden shrink-0 text-xs tabular-nums text-faint lg:inline">{datedOf(item, D, currentSeason)}</span>
      </div>
      <h3 className="text-xl font-semibold leading-tight text-ink">{resolved.title}</h3>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-faint">
        <span>{resolved.from}</span>
        {decision ? <DecisionTag C={C} state={decision.state} /> : null}
      </p>
      {loan ? (
        <div className="mt-5">
          <LoanSummary C={C} received={Number(item.params?.principal)} total={Number(item.params?.loanTotal)} weekly={Number(item.params?.loanWeekly)} weeks={Number(item.params?.loanTerm)} />
        </div>
      ) : resolved.message ? (
        <div className="mt-5 max-w-prose space-y-3 text-[15px] leading-[1.55] text-sub max-sm:text-sm">
          {resolved.message.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      ) : null}
      {/* rc4 F3 (R384, R388): a decision is answered on HQ's card, never here; the mail says where it stands and opens it. */}
      {decision ? (
        <div className="mt-6 border-t border-line pt-4">
          <p className={cx("text-sm", reply ? "text-ink" : "text-sub")}>
            {reply ? X.inbox.waitingLine : outcomeLineOf(save, item, C, decision.state)}
          </p>
          {reply ? (
            <AppLink href={decisionHrefOf(decision.id)} className={cx(buttonClass("primary", "md"), "mt-3")}>
              {X.inbox.openInHq}
            </AppLink>
          ) : null}
        </div>
      ) : null}
      {item.linkTo && !(decision && ownLink) ? (
        <Button variant="secondary" className={reply ? "mt-3" : "mt-6"} onClick={() => router.push(item.linkTo!)}>
          {C.mail.open}
        </Button>
      ) : null}
    </article>
  );
}
