"use client";
import { NowFollow } from "../hub/SundayCard";
import { followCardOf } from "@/store/careerSunday";
import { CareerHonorsTable } from "../CareerHonorsTable";
import { NowLocker } from "@/components/career/locker/NowLocker"; // v2.3 UI

// HQ: the week and news above the day’s decision and the club’s status.

import { AppLink } from "@/components/ui/AppLink";
import { useMemo, useState } from "react";
import { FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { CareerCopy } from "@/content/careerCopy";
import { SavesNotice } from "@/components/career/hub/SavesNotice";
import { UpdateNotice22 } from "@/components/career/hub/UpdateNotice22";
import type { CareerSave } from "@/engine/career/types";
import { pendingPackageOf } from "@/store/boardFlow";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { REGION_BADGE } from "@/components/regionStyle";
import {
  dateOfDay,
  isWindowWeek,
  seasonModelOf,
  nameOfRef,
  useCareerSave,
  userTeamPreview,
  weekOfDay,
} from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { DecisionBlock } from "@/components/career/hub/DecisionBlock";
import { HubGlance } from "@/components/career/hub/HubGlance";
import { FinanceBlock } from "@/components/career/hub/FinanceBlock";
import { SquadBlock } from "@/components/career/hub/SquadBlock";
import { TrainingBlock } from "@/components/career/hub/TrainingBlock";
import { RaceBlock } from "@/components/career/hub/RaceBlock";
import { ClubRaceBlock } from "@/components/career/hub/ClubRaceBlock";
import { ClubOpenerCard } from "@/components/career/hub/ClubOpenerCard";
import { ClubPrepCard, ClubSeriesEntryCard } from "@/components/career/hub/ClubWeekCards";
import { clubSeasonOf } from "@/components/career/clubRaceView";
import { ToolboxBlock } from "@/components/career/hub/ToolboxBlock";
import { OperationsBlock } from "@/components/career/hub/OperationsBlock";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { establishedOf } from "@/engine/career/established";
import { SeasonGoalBlock } from "@/components/career/hub/SeasonGoalBlock";
import { HubPlayerStats } from "@/components/career/hub/HubPlayerStats";
import { WeeklyScrimLine } from "@/components/career/hub/WeeklyScrimLine";
import { MailCategoryIcon } from "../news/MailCategoryIcon"; // rc4 F3: the inbox's category marks
import { mailCategoryOf } from "../news/mailCategory"; // rc4 F3
import { resolveMail } from "@/components/career/news/newsText";
import { HeadlinesStrip, NewsFeed } from "@/components/career/news/NewsFeed";
import { OrgMark } from "@/components/career/OrgMark";
import { OrgSheet } from "@/components/career/OrgSheet";
import { BLOCK_LINK, ErrorBanner, RAIL_HEAD, RAIL_SECTION, RAIL_TITLE, UNDERLINE_STRIP, underlineTab, withMoneyParams } from "@/components/career/hub/hubShared";
import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";

// rc.36 (UX-03): the wire — its filters, type icons and rows — lives in news/NewsFeed.tsx.

type DatesCopy = CareerCopy["dates"];

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

// HQ's job: show where the season stands today. The one decision made here: play or advance the day (the day card).
export function HubScreen() {
  const copy = useCopy();
  const C = useActiveCareerCopy();
  const CHEM = copy.CHEM_TIERS;
  const D = C.dates;
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  const save = useCareerSave();
  const [tickerStory, setTickerStory] = useState<string | null>(null);
  const [mobileDeskTab, setMobileDeskTab] = useState<"inbox" | "goals" | "stats" | "news" | null>(null);


  const team = useMemo(() => (save ? userTeamPreview(save) : null), [save]);

  if (!mounted || !save || !team) {
    // Loading: the shapes of the day card, the team board and three rail sections.
    return (
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-x-8" aria-busy>
          <div className="space-y-4 lg:col-span-2">
            <div className="h-72 animate-pulse rounded-xl bg-white/5" />
            <div className="h-96 animate-pulse rounded-xl bg-white/5" />
          </div>
          <div className="space-y-5">
            <div className="h-44 animate-pulse rounded-xl bg-white/5" />
            <div className="h-36 animate-pulse rounded-xl bg-white/5" />
            <div className="h-40 animate-pulse rounded-xl bg-white/5" />
          </div>
        </div>
      </div>
    );
  }

  // --- inbox teaser -----------------------------------------------------------
  const unreadMail = save.mail.filter((m) => !m.read).length;
  const latestMail = save.mail.slice(0, 3);
  const follow = save.phase === "seasonReview" ? followCardOf(save) : null;
  const hasGoals = Boolean(save.seasonGoals) && !pendingPackageOf(save);
  const hasStats = FEATURES.matchdayBoxScore;
  const mobileDeskTabs: { key: "inbox" | "goals" | "stats" | "news"; label: string; count?: number }[] = [
    { key: "inbox", label: C.nav.inboxShort, count: unreadMail },
    ...(hasGoals ? [{ key: "goals" as const, label: C.nav.goals }] : []),
    ...(hasStats ? [{ key: "stats" as const, label: C.nav.stats }] : []),
    { key: "news", label: C.nav.newsShort },
  ];
  const defaultDeskTab: "inbox" | "goals" | "stats" | "news" = unreadMail > 0 ? "inbox" : hasGoals ? "goals" : "news";
  const activeDeskTab =
    mobileDeskTab && mobileDeskTabs.some((t) => t.key === mobileDeskTab)
      ? mobileDeskTab
      : defaultDeskTab;

  return (
    <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-5">
      <ErrorBanner />
      {/* 2.2.0: one HQ card at a time; the saves card waits for a later visit. */}
      <UpdateNotice22 save={save} fallback={<SavesNotice clock={save.clock} startSeasonIndex={save.startSeasonIndex ?? 0} />} />

      <div className="max-sm:hidden">
        <HeadlinesStrip save={save} C={C} lang={lang} onSelect={(id) => {
          setTickerStory(id);
          document.getElementById("career-news")?.scrollIntoView({ block: "start", behavior: "smooth" });
        }} />
      </div>
      <div className="flex flex-col gap-3 sm:gap-3.5 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start lg:gap-4">
        {/* ============ main column (2fr) ============ */}
        <div className="contents lg:block lg:min-w-0 lg:space-y-4">
          {/* 1 — THE DECISION BLOCK: the next needed decision, or the clock (UX-01a).
              The screen's focal point: the only strong board and the only filled button. */}
          <div data-tour="hub-day" className="order-1">
            {follow ? <Panel className="mb-3 p-3.5 sm:mb-4 sm:p-5"><NowFollow save={save} C={C} out={null} follow={follow} /></Panel> : null}
            <DecisionBlock save={save} C={C} />
            {/* Desktop keeps opener/prep/entry grouped under DayCard; mobile moves KPI Dashboard directly under DayCard so Screen 1 stays actionable. */}
            <div className="max-sm:hidden">
              <ClubOpenerCard save={save} C={C} />
              <ClubPrepCard save={save} C={C} />
              <ClubSeriesEntryCard save={save} C={C} />
            </div>
            {/* v2.3 UI: the locker room, only when it needs him (empty: no box, no gap). rc9 STORIES: the manager's post moved into the decision block. */}
            <div className="mt-3 space-y-3 empty:hidden sm:mt-4 sm:space-y-4"><NowLocker save={save} C={C} /></div>
          </div>

          {/* 2 — Phone 2x3 KPI Dashboard directly beneath DayCard (visible on Screen 1!) */}
          <HubGlance save={save} C={C} team={team} chemTiers={CHEM} className="order-2" />

          {/* 3 — Phone actionable club-week cards (preparation & Regional Series entry) */}
          <div className="order-3 empty:hidden sm:hidden">
            <ClubPrepCard save={save} C={C} />
            <ClubSeriesEntryCard save={save} C={C} />
          </div>

          {/* 4 — Phone Unified Tabbed Desk (Inbox | Goals | Stats | News) — replaces 4 long stacked panels */}
          <Panel className="order-4 overflow-hidden sm:hidden">
            <div role="tablist" aria-label={C.nav.hub} className="mobile-tabs-scroll flex border-b border-line bg-surface-strong/40 px-1.5">
              {mobileDeskTabs.map((t) => {
                const active = activeDeskTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMobileDeskTab(t.key)}
                    className={cx(
                      "display relative flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap border-b-2 px-2.5 text-[11px] font-bold uppercase tracking-[0.06em] transition-colors !min-w-0",
                      active ? "-mb-px border-orange text-ink" : "border-transparent text-sub",
                    )}
                  >
                    <span>{t.label}</span>
                    {t.count && t.count > 0 ? (
                      <span className="rounded-sm bg-orange px-1 py-px text-[10px] font-bold leading-none tabular-nums text-paper">
                        {t.count > 9 ? "9+" : t.count}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
            {activeDeskTab === "inbox" ? (
              <div className="p-3.5">
                {latestMail.length === 0 ? (
                  <p className="py-2 text-sm leading-snug text-sub">{C.mail.empty}</p>
                ) : (
                  <ul>
                    {latestMail.map((m) => {
                      const r = resolveMail(withMoneyParams(m), C);
                      return (
                        <li key={m.id} className="border-b border-line last:border-b-0">
                          <AppLink href="/career/news" className="flex items-start gap-2.5 py-2.5">
                            <span className="relative mt-0.5 shrink-0">
                              <MailCategoryIcon category={mailCategoryOf(m)} className="h-4 w-4" />
                              {!m.read ? <span className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-orange" /> : null}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className={cx("line-clamp-2 text-sm leading-snug", m.read ? "text-sub" : "font-semibold text-ink")}>{r.title}</p>
                              <p className="mt-0.5 text-xs text-faint">
                                {r.from} · {formatDateTiny(D, dateOfDay(m.seasonIndex, m.day, save))}
                              </p>
                            </div>
                          </AppLink>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <AppLink href="/career/news" className={cx(BLOCK_LINK, "mt-2 inline-flex min-h-11 items-center")}>
                  {C.hub.inboxAll}
                </AppLink>
              </div>
            ) : activeDeskTab === "goals" && hasGoals ? (
              <div className="p-3.5">
                <SeasonGoalBlock save={save} C={C} />
              </div>
            ) : activeDeskTab === "stats" && hasStats ? (
              <HubPlayerStats save={save} C={C} bare />
            ) : (
              <>
                <div className="px-3.5 pt-3 empty:hidden [&>section]:!mt-0 [&>section]:!border-0 [&>section]:!bg-transparent [&>section]:!p-0 [&>section]:!shadow-none">
                  <ClubOpenerCard save={save} C={C} />
                </div>
                <NewsFeed save={save} C={C} lang={lang} bare headlineId={tickerStory} onHeadlineChange={setTickerStory} />
              </>
            )}
          </Panel>

          <Panel className="order-2 max-sm:hidden">
            <SquadBlock save={save} C={C} team={team} chemTiers={CHEM} />
            <div data-tour="hub-training" className="border-t border-line">
              <TrainingBlock save={save} C={C} statLabels={copy.STAT_LABELS} />
              {/* rc9 HQ (#240): the cycle's growth and the week's scrims, under the plan they come from. */}
              <WeeklyScrimLine save={save} C={C} className="border-t border-line px-4 py-4 sm:px-4" />
            </div>
          </Panel>

          {/* rc9 HQ (#244): desktop season player stats (on mobile this lives inside MobileHubDesk Stats tab). */}
          <HubPlayerStats save={save} C={C} className="order-8 max-sm:hidden" />

          {/* 9 — THE WIRE (desktop: full HQ preview; on mobile this lives inside MobileHubDesk News tab) */}
          <div className="hq-wire order-9 max-sm:hidden">
            <NewsFeed save={save} C={C} lang={lang} headlineId={tickerStory} onHeadlineChange={setTickerStory} />
          </div>


        </div>

        {/* ============ side rail (1fr): sections on the floor, a hairline between them ============ */}
        <div className="contents lg:block lg:space-y-4">
          {/* 4 — RTW-01 (R49, UX-01d): the Major / Worlds race toggle + the seeding line (6-A) */}
          <div className={cx("order-4 max-sm:hidden", RAIL_SECTION)}>
            {/* Club era (stage B): the league table's race in a club season. */}
            {((club) => (club ? <ClubRaceBlock save={save} club={club} C={C} /> : <RaceBlock save={save} C={C} />))(clubSeasonOf(save))}
          </div>

          {/* 5 — finances (UX-01e, decision 4-A) */}
          <div data-tour="hub-finances" className={cx("order-5 max-sm:hidden", RAIL_SECTION)}>
            <FinanceBlock save={save} C={C} />
          </div>

          {/* 6 — progression + toolbox in one section (rc.35; UX-01f, 5-A, 7-A; UX-06a's unlock modal) */}
          <div data-tour="hub-progress" className={cx("order-6 max-sm:hidden", RAIL_SECTION)}>
            {/* rc.6 (ORGMODE UI-C): an established org runs operations; a founded club climbs the ladder. */}
            {establishedOf(save) ? <OperationsBlock save={save} C={C} /> : <ToolboxBlock save={save} C={C} />}
          </div>

          {/* 7 — season goal (desktop rail; on mobile this lives inside MobileHubDesk Goals tab) */}
          {save.seasonGoals ? (
            <div className={cx("order-7 empty:hidden max-sm:hidden", RAIL_SECTION)}>
              <SeasonGoalBlock save={save} C={C} />
            </div>
          ) : null}

          {/* 8 — inbox teaser (desktop rail; on mobile this lives inside MobileHubDesk Inbox tab) */}
          <div data-tour="hub-inbox" className={cx("order-8 max-sm:hidden", RAIL_SECTION)}>
            <AppLink href="/career/news" className="group block">
              <div className={RAIL_HEAD}>
                <h3 className={RAIL_TITLE}>{C.hub.inboxTeaser}</h3>
                {unreadMail > 0 ? <Badge tone="orange">{C.mail.unread(unreadMail)}</Badge> : null}
              </div>
              {latestMail.length === 0 ? (
                <p className="mt-2 text-sm leading-snug text-sub">{C.mail.empty}</p>
              ) : (
                <ul className="mt-1">
                  {latestMail.slice(0, 2).map((m) => {
                    const r = resolveMail(withMoneyParams(m), C);
                    return (
                      <li key={m.id} className="flex items-start gap-2.5 border-b border-line py-2.5">
                        <span className="relative mt-0.5 shrink-0"><MailCategoryIcon category={mailCategoryOf(m)} className="h-4 w-4" />{!m.read ? <span className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-orange" /> : null}</span>{/* rc4 F3 */}
                        <div className="min-w-0 flex-1">
                          <p className={cx("line-clamp-2 text-sm leading-snug", m.read ? "text-sub" : "font-semibold text-ink")}>{r.title}</p>
                          <p className="mt-0.5 text-xs text-faint">
                            {r.from} · {formatDateTiny(D, dateOfDay(m.seasonIndex, m.day, save))}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
              <p className={cx(BLOCK_LINK, "mt-2.5 group-hover:underline")}>{C.hub.inboxAll}</p>
            </AppLink>
          </div>

          {/* 10 — v0.3 THE TRANSFER WIRE (window section, region-filterable; draws its own rail wrapper) */}
          <TransferWirePanel save={save} C={C} D={D} />

          {/* The one board of the rail, so it closes it (a phone keeps the contract's order). */}
          <div className="order-9 max-sm:hidden"><CareerHonorsTable save={save} C={C} compact /></div>
        </div>
      </div>

      {/* T1 (v2.0): the first-visit explainer is the guided tour now (CareerTour, in the shell). */}
    </div>
  );
}

// ---------------------------------------------------------------------------
// v0.3 — THE TRANSFER WIRE (window panel: every move, all regions, filterable)
// ---------------------------------------------------------------------------

const TRANSFER_PREVIEW = 3;
/** Keep the wire visible this many days past the last logged move. */
const TRANSFER_LINGER_DAYS = 14;

/** `full`: every move of the season (the desk's Transfers view); otherwise the HQ's three latest, which link there. */
export function TransferWirePanel({
  save,
  C,
  D,
  full = false,
}: {
  save: CareerSave;
  C: CareerCopy;
  D: DatesCopy;
  full?: boolean;
}) {
  const [regionFilter, setRegionFilter] = useState<string>("all");
  const [sheetRef, setSheetRef] = useState<string | null>(null);

  const seasonMoves = save.transferLog.filter(
    (t) => t.seasonIndex === save.clock.seasonIndex,
  );
  const windowOpen = isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save));
  const recent = seasonMoves.some((t) => save.clock.day - t.day <= TRANSFER_LINGER_DAYS);
  if (!full && !windowOpen && !recent) return null;

  const filtered =
    regionFilter === "all"
      ? seasonMoves
      : seasonMoves.filter((t) => t.region === regionFilter);
  const shownMoves = full ? filtered : filtered.slice(0, TRANSFER_PREVIEW);

  const orgCell = (ref: string | null) => {
    if (!ref) {
      return (
        <span className="display text-[11px] font-semibold uppercase tracking-[0.05em] text-good">
          {C.hub.transfersFa}
        </span>
      );
    }
    const tappable = ref !== "user" && Boolean(save.world.orgs[ref]);
    const body = (
      <>
        <OrgMark save={save} orgRef={ref} size="xs" />
        <span className="max-w-24 truncate">{nameOfRef(save, ref)}</span>
      </>
    );
    if (!tappable) {
      return <span className="flex min-w-0 items-center gap-1 text-sub">{body}</span>;
    }
    return (
      <button
        type="button"
        title={C.orgSheet.viewTeam}
        onClick={() => setSheetRef(ref)}
        className="flex min-w-0 items-center gap-1 text-sub transition-colors hover:text-ink"
      >
        {body}
      </button>
    );
  };

  // A rail section like its neighbours: a title, the region filter, one row per move.
  return (
    <WireRoot full={full}>
      <div className={RAIL_HEAD}>
        <h3 className={RAIL_TITLE}>{C.hub.transfersTitle}</h3>
        {windowOpen ? <Badge tone="blue">{C.calendar.windowOpen}</Badge> : null}
      </div>

      <div className={cx("mt-3 overflow-x-auto [scrollbar-width:none]", UNDERLINE_STRIP)}>
        {["all", ...Object.keys(REGION_BADGE)].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRegionFilter(r)}
            aria-pressed={regionFilter === r}
            className={cx(underlineTab(regionFilter === r), "shrink-0")}
          >
            {r === "all" ? C.hub.transfersAll : r}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-3 text-sm leading-snug text-sub">{C.hub.transfersEmpty}</p>
      ) : (
        <ul className="mt-2 border-t border-line">
          {shownMoves.map((t) => (
            <li
              key={t.id}
              className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-line py-2 text-xs"
            >
              <span className="w-12 shrink-0 text-faint">
                {formatDateTiny(D, dateOfDay(t.seasonIndex, t.day, save))}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
                {t.playerName}
              </span>
              <span className="flex min-w-0 items-center gap-1">
                {orgCell(t.fromRef)}
                {/* The direction of the move, not an ornament. */}
                <span className="text-faint" aria-hidden>
                  →
                </span>
                {orgCell(t.toRef)}
              </span>
              {t.kind === "userIn" || t.kind === "userOut" ? (
                <Badge tone="orange">{C.hub.transfersUser}</Badge>
              ) : null}
              {t.fee > 0 ? (
                <span className="display shrink-0 text-sm font-bold text-ink">
                  {formatMoney(t.fee, { compact: true })}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      )}

      {!full && filtered.length > TRANSFER_PREVIEW ? (
        <div className="mt-3">
          <AppLink href="/career/news#transfers" className={BLOCK_LINK}>
            {C.hub.transfersShowAll(filtered.length)}
          </AppLink>
        </div>
      ) : null}

      <OrgSheet save={save} orgRef={sheetRef} onClose={() => setSheetRef(null)} />
    </WireRoot>
  );
}

/** The transfer wire's board. On HQ a phone leaves it to the desk's Transfers view (News). */
function WireRoot({ full, children }: { full: boolean; children: React.ReactNode }) {
  return <div className={cx(RAIL_SECTION, !full && "order-10 max-sm:hidden")}>{children}</div>;
}

// ---------------------------------------------------------------------------
// NOW card variants
// ---------------------------------------------------------------------------
