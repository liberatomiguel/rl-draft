"use client";
import { NowFollow } from "../hub/SundayCard";
import { followCardOf } from "@/store/careerSunday";
import { CareerHonorsTable } from "../CareerHonorsTable";
import { NowLocker } from "@/components/career/locker/NowLocker"; // v2.3 UI

// HQ: the week and news above the day’s decision and the club’s status.

import { AppLink } from "@/components/ui/AppLink";
import { useMemo, useState } from "react";
import { useCopy } from "@/content/copy";
import type { CareerCopy } from "@/content/careerCopy";
import { SavesNotice } from "@/components/career/hub/SavesNotice";
import { UpdateNotice22 } from "@/components/career/hub/UpdateNotice22";
import type { CareerSave } from "@/engine/career/types";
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
  const latestMail = save.mail.slice(0, 2);
  const follow = save.phase === "seasonReview" ? followCardOf(save) : null;


  return (
    <div className="mx-auto max-w-6xl px-3 py-5 sm:px-4">
      <ErrorBanner />
      {/* 2.2.0: one HQ card at a time; the saves card waits for a later visit. */}
      <UpdateNotice22 save={save} fallback={<SavesNotice clock={save.clock} startSeasonIndex={save.startSeasonIndex ?? 0} />} />

      <HeadlinesStrip save={save} C={C} lang={lang} onSelect={(id) => {
        setTickerStory(id);
        document.getElementById("career-news")?.scrollIntoView({ block: "start", behavior: "smooth" });
      }} />
      <div className="flex flex-col gap-3.5 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start lg:gap-4">
        {/* ============ main column (2fr) ============ */}
        <div className="contents lg:block lg:min-w-0 lg:space-y-4">
          {/* 1 — THE DECISION BLOCK: the next needed decision, or the clock (UX-01a).
              The screen's focal point: the only strong board and the only filled button. */}
          <div data-tour="hub-day" className="order-1">
            {follow ? <Panel className="mb-4 p-4 sm:p-5"><NowFollow save={save} C={C} out={null} follow={follow} /></Panel> : null}
            <DecisionBlock save={save} C={C} />
            {/* Club era (stage B): the Worlds 2026 recap (days 1-14), then the invites until the org's first event. */}
            <ClubOpenerCard save={save} C={C} />
            {/* Club era rc.3 (front C): the week's preparation for an official series, then a Regional Series stop's entry. */}
            <ClubPrepCard save={save} C={C} />
            <ClubSeriesEntryCard save={save} C={C} />
            {/* v2.3 UI: the locker room, only when it needs him (empty: no box, no gap). rc9 STORIES: the manager's post moved into the decision block. */}
            <div className="mt-4 space-y-4 empty:hidden"><NowLocker save={save} C={C} /></div>
          </div>

          {/* 2 — THE SQUAD as Draft cards (UX-01b) + 3 — TRAINING (DEV-03's block):
              one team board, a hairline between the two (they are one subject). */}
          <HubGlance save={save} C={C} team={team} chemTiers={CHEM} className="order-3" />
          <Panel className="order-2 max-sm:hidden">
            <SquadBlock save={save} C={C} team={team} chemTiers={CHEM} />
            <div data-tour="hub-training" className="border-t border-line">
              <TrainingBlock save={save} C={C} statLabels={copy.STAT_LABELS} />
              {/* rc9 HQ (#240): the cycle's growth and the week's scrims, under the plan they come from. */}
              <WeeklyScrimLine save={save} C={C} className="border-t border-line px-4 py-4 sm:px-4" />
            </div>
          </Panel>

          {/* rc9 HQ (#244): the season's player stats, on a phone too (Miguel: "no HQ também devemos ver as estatísticas"):
              there it follows the season goal (order 7) and comes before the wire (9). */}
          <HubPlayerStats save={save} C={C} className="order-8" />

          {/* 9 — THE WIRE (rc.36, UX-03: the visual feed — lead story, crests, subject, action) */}
          <div className="hq-wire order-9">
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

          {/* 7 — season goal (rc.36, UX-02: progress, deadline and the board's reasons) */}
          {save.seasonGoals ? (
            <div className={cx("order-7 empty:hidden", RAIL_SECTION)}>
              <SeasonGoalBlock save={save} C={C} />
            </div>
          ) : null}

          {/* 8 — inbox teaser: the two latest, the whole section opens the inbox */}
          <div data-tour="hub-inbox" className={cx("order-8 max-sm:order-2", RAIL_SECTION)}>
            <AppLink href="/career/news" className="group block">
              <div className={RAIL_HEAD}>
                <h3 className={RAIL_TITLE}>{C.hub.inboxTeaser}</h3>
                {unreadMail > 0 ? <Badge tone="orange">{C.mail.unread(unreadMail)}</Badge> : null}
              </div>
              {latestMail.length === 0 ? (
                <p className="mt-2 text-sm leading-snug text-sub">{C.mail.empty}</p>
              ) : (
                <ul className="mt-1">
                  {latestMail.map((m) => {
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
