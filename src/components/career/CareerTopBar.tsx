"use client";

/**
 * Road to Worlds — persistent career chrome: crest · the DATE (v0.2 day
 * clock) · budget · rep · the advance controls.
 *
 * Mobile (<640px) redesign:
 *  - Replaces the double top header (site header is hidden inside active career).
 *  - Top-left is context-aware: on HQ an unmistakable Home icon exits to the
 *    main menu beside the club crest; on every subpage a real "← HQ" button
 *    returns to HQ instead of kicking the player out of Career Mode.
 *  - Center holds tappable Date (opens Calendar) and tappable Cash (opens
 *    Finances) so both are 1 tap from any screen.
 *  - Below the main bar, multi-screen pillars render an inline horizontal
 *    sub-nav (Squad·Training·Market, Standings·Calendar, Club·Finances·Board·
 *    Careers) so every career screen is reachable with zero "More" modals.
 *
 * Desktop (>=640px) keeps the original bar and full horizontal tab strip.
 */

import { AppLink } from "@/components/ui/AppLink";
import { usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { reputationFigureOf, standingOf } from "@/engine/career/established";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { Button } from "@/components/ui/Button";
import { TeamStars } from "@/components/career/TeamStars";
import { UserOrgMark } from "@/components/career/OrgMark";
import { CareerTabBar, careerPillarOf } from "@/components/career/CareerTabBar";
import { useLiveLocked } from "@/components/career/liveLock";
import { ArrowLeftIcon, HomeNavIcon, SaveIcon, WalletIcon } from "@/components/ui/icons";
import { NewDot } from "@/components/ui/NewDot";
import { useNewTab } from "@/store/useNewItems";
import { careerNewSummary } from "@/engine/career/careerNew";
import { formatDateShort, formatDateTiny } from "@/components/career/dateText";
import { feedPostSurfacedToday } from "@/store/fanFeedFlow"; // rc9 STORIES
import {
  clockLabel,
  dateOfDay,
  nextSkipStop,
  useCareerSave,
  useRevealHeldEventId,
  userStars,
  visibleContinueKind,
} from "@/components/career/careerUi";
import { eventNameOf } from "@/components/career/clubEraUi";
import { sundayAheadOf } from "@/store/careerSunday";

/** Inline glyphs (tiny media controls). */
const PlayGlyph = () => (
  <svg viewBox="0 0 12 12" className="h-3 w-3 fill-current" aria-hidden>
    <path d="M2.5 1.5v9l8-4.5z" />
  </svg>
);
const PauseGlyph = () => (
  <svg viewBox="0 0 12 12" className="h-3 w-3 fill-current" aria-hidden>
    <path d="M2.5 1.5h2.6v9H2.5zM6.9 1.5h2.6v9H6.9z" />
  </svg>
);

// Grouped by what the tab is about: the season's clock, the team, the books and the table, the club's desk.
const TABS: { key: string; href: string; group: number }[] = [
  { key: "hub", href: "/career", group: 0 },
  { key: "calendar", href: "/career/calendar", group: 0 },
  { key: "squad", href: "/career/squad", group: 1 },
  { key: "training", href: "/career/training", group: 1 },
  { key: "market", href: "/career/market", group: 1 },
  { key: "finances", href: "/career/finances", group: 2 },
  { key: "standings", href: "/career/standings", group: 2 },
  { key: "news", href: "/career/news", group: 3 },
  { key: "club", href: "/career/club", group: 3 },
  // rc9 ORG-UI (#276): the board beside the club, for a save that has one (Miguel: "escondido").
  { key: "board", href: "/career/board", group: 3 },
  { key: "saves", href: "/career/saves", group: 4 },
];

type SubTabKey = "squad" | "training" | "market" | "standings" | "calendar" | "club" | "finances" | "board" | "saves";
interface SubTabDef {
  key: SubTabKey;
  href: string;
}

export function CareerTopBar() {
  const save = useCareerSave();
  const copy = useActiveCareerCopy();
  const standingTier = save ? (standingOf(save)?.tier ?? null) : null;
  const router = useRouter();
  const pathname = usePathname();
  const startSkip = useCareerStore((s) => s.startSkip);
  const stopSkip = useCareerStore((s) => s.stopSkip);
  const skipping = useCareerStore((s) => s.skipRun !== null);
  const continueEventToNextDay = useCareerStore((s) => s.continueEventToNextDay);
  const autoAdvance = useCareerStore((s) => s.autoAdvance);
  const scrimPlaying = useCareerStore((s) => Boolean(s.scrimPlayback));
  const setAutoAdvance = useCareerStore((s) => s.setAutoAdvance);
  const revealHeldEventId = useRevealHeldEventId(save);
  const live = useLiveLocked();

  const stars = useMemo(() => (save ? userStars(save) : 0), [save]);
  const arrivals = useMemo(() => (save ? [...careerNewSummary(save).keys] : []), [save]);
  const scope = `career:${save?.careerId ?? save?.careerSeed ?? "none"}`;
  const toolKeys = arrivals.filter((k) => k.startsWith("tb:"));
  const financeKeys = [
    ...toolKeys,
    ...(save?.mail
      .filter((m) => !m.read && (m.kind === "sponsor" || (m.kind === "unlock" && String(m.params?.name).startsWith("sponsors"))))
      .map((m) => `mail:${m.id}`) ?? []),
  ];
  const marketKeys =
    save?.mail
      .filter((m) => !m.read && m.kind === "unlock" && ["coach", "exProCoach"].includes(String(m.params?.name)))
      .map((m) => `mail:${m.id}`) ?? [];
  const squadDot = useNewTab(`${scope}:squad`, arrivals.filter((k) => k.startsWith("ct:")), pathname === "/career/squad");
  const financesDot = useNewTab(`${scope}:finances`, financeKeys, pathname === "/career/finances");
  const marketDot = useNewTab(`${scope}:market`, marketKeys, pathname === "/career/market");
  const hubDot = useNewTab(`${scope}:hub`, toolKeys, pathname === "/career");

  if (!save) return null;

  const repFigure = reputationFigureOf(save);
  const tabs = TABS.filter((t) => t.key !== "board" || Boolean(save.board));
  const clock = clockLabel(save);
  const routed = visibleContinueKind(save, revealHeldEventId);
  const kind = routed === "advance" && feedPostSurfacedToday(save) ? "decision" : routed;
  const unreadMail = save.mail.filter((m) => !m.read).length;

  const nextStop = kind === "advance" ? nextSkipStop(save) : null;
  const nextStopLabel = nextStop
    ? nextStop.kind === "event" && nextStop.event
      ? eventNameOf(copy, nextStop.event)
      : nextStop.kind === "window"
        ? copy.calendar.window
        : nextStop.kind === "payday"
          ? copy.calendar.payday
          : copy.calendar.seasonEnd
    : null;

  const continueLabel = (() => {
    if (kind === "eventPaused") return copy.hub.continueTo(copy.event.championshipSunday);
    if (kind === "sunday") {
      const ahead = sundayAheadOf(save);
      return ahead ? copy.rc4Flows.startDay(dateOfDay(save.clock.seasonIndex, ahead.sundayDay, save).dow) : copy.sunday.start;
    }
    if (kind === "event") {
      return copy.hub.continueTo(eventNameOf(copy, save.pendingEventDef ?? save.activeEvent?.def));
    }
    if (kind === "seasonReview") return copy.ceremonies.seasonReview;
    if (kind === "ended") return copy.ceremonies.legacyTitle;
    if (kind === "decision") return copy.hub.nowDecision;
    return nextStopLabel ? copy.hub.continueTo(nextStopLabel) : copy.hub.continue;
  })();

  const continueShort = (() => {
    if (kind === "eventPaused") return copy.event.continueToSundayShort;
    if (kind === "event") return eventNameOf(copy, save.pendingEventDef ?? save.activeEvent?.def) || continueLabel;
    if (kind === "advance" && nextStopLabel) return nextStopLabel;
    return continueLabel;
  })();

  const onContinue = () => {
    if (kind === "eventPaused") {
      continueEventToNextDay();
      router.push("/career/event");
      return;
    }
    if (kind === "event") {
      router.push("/career/event");
      return;
    }
    if (kind === "seasonReview" || kind === "ended") {
      router.push("/career/season");
      return;
    }
    if (kind === "decision" || kind === "sunday") {
      router.push("/career");
      return;
    }
    if (skipping) stopSkip();
    else startSkip();
  };

  const canAutoplay = kind === "advance" && save.phase === "running";
  const tabHasNew = (key: string) =>
    (key === "squad" && squadDot) ||
    (key === "finances" && financesDot) ||
    (key === "market" && marketDot) ||
    (key === "hub" && hubDot);

  const isHq = pathname === "/career";
  const pillar = careerPillarOf(pathname);
  const mobileSubTabs: SubTabDef[] =
    pillar === "team"
      ? [
          { key: "squad", href: "/career/squad" },
          { key: "training", href: "/career/training" },
          { key: "market", href: "/career/market" },
        ]
      : pillar === "season"
        ? [
            { key: "standings", href: "/career/standings" },
            { key: "calendar", href: "/career/calendar" },
          ]
        : pillar === "club"
          ? [
              { key: "club", href: "/career/club" },
              { key: "finances", href: "/career/finances" },
              ...(save.board ? [{ key: "board" as const, href: "/career/board" }] : []),
              { key: "saves", href: "/career/saves" },
            ]
          : [];

  const subStageLine = clock.clubStage
    ? `${copy.clubEra.announce.stages[clock.clubStage]} · ${copy.hub.week(clock.week)}`
    : clock.split
      ? `${copy.calendar.split(clock.split)} · ${copy.hub.week(clock.week)}`
      : clock.season;

  return (
    <>
      <div className="sticky top-0 z-30 border-b border-line bg-raised sm:top-14 sm:bg-bg">
        {/* ================= MOBILE TOP BAR (<640px) ================= */}
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-1.5 px-2.5 sm:hidden">
          {live ? null : isHq ? (
            <>
              <AppLink
                href="/"
                aria-label={copy.nav.exit}
                title={copy.nav.exit}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-sub transition-colors hover:bg-white/5 hover:text-ink"
              >
                <HomeNavIcon className="h-5 w-5" />
              </AppLink>
              <AppLink
                href="/career/club"
                aria-label={save.identity.orgName}
                className="flex h-11 shrink-0 items-center"
              >
                <UserOrgMark identity={save.identity} seasonIndex={save.clock.seasonIndex} size="xs" />
              </AppLink>
            </>
          ) : (
            <AppLink
              href="/career"
              aria-label={copy.nav.hub}
              className="display flex h-11 shrink-0 items-center gap-1 rounded-lg px-1.5 text-xs font-bold uppercase tracking-[0.05em] text-sub transition-colors hover:bg-white/5 hover:text-ink"
            >
              <ArrowLeftIcon className="h-4 w-4 shrink-0" />
              <span className="max-[359px]:hidden">{copy.nav.hub}</span>
            </AppLink>
          )}

          {/* Tappable Date (opens Calendar) */}
          {live ? (
            <div data-tour="career-clock" className="min-w-0 flex-1 pl-1">
              <div className="display truncate text-[15px] font-bold leading-none text-ink">
                {formatDateTiny(copy.dates, clock.date)}
              </div>
              <div className="mt-0.5 truncate text-[11px] leading-none text-faint">{subStageLine}</div>
            </div>
          ) : (
            <AppLink
              href="/career/calendar"
              data-tour="career-clock"
              className="flex min-h-11 min-w-0 flex-1 flex-col justify-center rounded-lg px-1.5 transition-colors hover:bg-white/5"
            >
              <span className="display truncate text-[15px] font-bold leading-none text-ink">
                {formatDateShort(copy.dates, clock.date)}
              </span>
              <span className="mt-0.5 truncate text-[11px] leading-none text-faint">{subStageLine}</span>
            </AppLink>
          )}

          {/* Tappable Budget chip (opens Finances from any screen) */}
          {live ? null : (
            <AppLink
              href="/career/finances"
              aria-label={`${copy.hub.budget}: ${formatMoney(save.finances.balance, { compact: true })}`}
              className={cx(
                "display flex h-11 shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-2 text-xs font-bold tabular-nums transition-colors hover:border-line-strong max-[359px]:hidden",
                save.finances.balance < 0 ? "border-bad/40 text-bad" : "text-ink",
              )}
            >
              <WalletIcon className="h-3.5 w-3.5 shrink-0 text-faint" />
              {formatMoney(save.finances.balance, { compact: true })}
            </AppLink>
          )}

          {/* Right action: LIVE badge, compact Play/Skip, or routed orange Continue */}
          {live ? (
            <span className="display flex shrink-0 items-center gap-1.5 rounded-[3px] border border-orange/50 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-bright">
              <span className="size-1.5 rounded-full bg-orange-bright" aria-hidden />
              {copy.matchView.live}
            </span>
          ) : canAutoplay ? (
            <div data-tour="career-advance" className="flex shrink-0 items-center gap-1">
              <Button
                size="sm"
                variant={isHq ? "secondary" : "primary"}
                onClick={() => setAutoAdvance(!autoAdvance)}
                disabled={skipping}
                aria-pressed={autoAdvance}
                title={autoAdvance ? copy.hub.pause : nextStopLabel ? copy.hub.playHint(nextStopLabel) : copy.hub.play}
                aria-label={autoAdvance ? copy.hub.pause : copy.hub.play}
                className="!min-h-11 !min-w-11 !px-2.5"
              >
                <span className="flex items-center gap-1">
                  {autoAdvance ? <PauseGlyph /> : <PlayGlyph />}
                  {!isHq ? <span className="max-[374px]:hidden">{autoAdvance ? copy.hub.pause : copy.hub.play}</span> : null}
                </span>
              </Button>
              {!isHq ? (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={onContinue}
                  disabled={(scrimPlaying && !skipping) || autoAdvance}
                  aria-pressed={skipping}
                  title={skipping ? copy.hub.skipStop : copy.hub.skipToNext}
                  aria-label={skipping ? copy.hub.skipStop : copy.hub.skipToNext}
                  className="!min-h-11 !min-w-11 !px-2"
                >
                  {skipping ? "■" : "»"}
                </Button>
              ) : null}
            </div>
          ) : (
            <Button
              data-tour="career-advance"
              size="sm"
              onClick={onContinue}
              className="!min-h-11 min-w-0 max-w-[38vw] !px-2.5"
            >
              <span className="truncate">{continueShort}</span>
            </Button>
          )}
        </div>

        {/* Contextual Pillar Sub-Bar (<640px): 1-tap switching inside multi-screen pillars */}
        {!live && mobileSubTabs.length > 0 ? (
          <nav
            aria-label={copy.meta.title}
            className="grid border-t border-line bg-bg sm:hidden"
            style={{ gridTemplateColumns: `repeat(${mobileSubTabs.length}, minmax(0, 1fr))` }}
          >
            {mobileSubTabs.map((sub) => {
              const active = pathname === sub.href || (sub.href !== "/career" && pathname.startsWith(sub.href));
              return (
                <AppLink
                  key={sub.key}
                  href={sub.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "display relative flex min-h-11 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap px-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors",
                    active
                      ? "text-ink shadow-[inset_0_-2px_0_var(--orange)]"
                      : "text-sub hover:text-ink",
                  )}
                >
                  <span className="truncate">{copy.nav[sub.key]}</span>
                  {tabHasNew(sub.key) ? <NewDot label={copy.toolbox.newTag} /> : null}
                </AppLink>
              );
            })}
          </nav>
        ) : null}

        {/* ================= DESKTOP TOP BAR (>=640px, unchanged) ================= */}
        <div className="mx-auto hidden min-h-14 max-w-6xl items-center gap-3 px-4 py-1 sm:flex">
          <ClubLink live={live}>
            <UserOrgMark identity={save.identity} seasonIndex={save.clock.seasonIndex} size="sm" />
            <span className="flex flex-col items-start gap-1">
              <span className="display max-w-44 truncate text-[15px] font-bold leading-none text-ink">
                <span className="lg:hidden">{save.identity.abbrev}</span>
                <span className="hidden lg:inline">{save.identity.orgName}</span>
              </span>
              <TeamStars stars={stars} size="xs" />
            </span>
          </ClubLink>

          <div data-tour="career-clock" className="min-w-[5.75rem] flex-1 text-center">
            <div className="kicker truncate leading-none">{clock.season}</div>
            <div className="display mt-1 truncate text-[17px] font-bold leading-tight text-ink">
              {formatDateShort(copy.dates, clock.date)}
            </div>
            {clock.clubStage ? (
              <div className="mt-0.5 truncate text-[11px] leading-none text-faint">
                {copy.clubEra.announce.stages[clock.clubStage]} · {copy.hub.week(clock.week)}
              </div>
            ) : clock.split ? (
              <div className="mt-0.5 truncate text-[11px] leading-none text-faint">
                {copy.calendar.split(clock.split)} · {copy.hub.week(clock.week)}
              </div>
            ) : null}
          </div>

          <div className="hidden shrink-0 items-center gap-5 text-right md:flex">
            <div>
              <div className="kicker leading-none">{copy.hub.budget}</div>
              <div
                className={cx(
                  "display mt-1 text-[15px] font-semibold leading-tight tabular-nums",
                  save.finances.balance < 0 ? "text-bad" : "text-ink",
                )}
              >
                {formatMoney(save.finances.balance, { compact: true })}
              </div>
            </div>
            <div>
              <div className="kicker leading-none">{copy.common.rep}</div>
              <div className="display mt-1 text-[15px] font-semibold leading-tight tabular-nums text-ink">
                {repFigure !== null ? repFigure : standingTier ? (copy.board.standing.tier[standingTier] ?? standingTier) : null}
              </div>
            </div>
          </div>

          {live ? (
            <span className="display flex shrink-0 items-center gap-2 rounded-[3px] border border-orange/50 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-bright">
              <span className="size-1.5 rounded-full bg-orange-bright" aria-hidden />
              {copy.matchView.live}
            </span>
          ) : canAutoplay ? (
            <div data-tour="career-advance" className="flex shrink-0 items-center gap-1.5">
              <Button
                size="sm"
                onClick={() => setAutoAdvance(!autoAdvance)}
                disabled={skipping}
                aria-pressed={autoAdvance}
                title={autoAdvance ? copy.hub.pause : nextStopLabel ? copy.hub.playHint(nextStopLabel) : copy.hub.play}
                aria-label={autoAdvance ? copy.hub.pause : copy.hub.play}
              >
                <span className="flex items-center gap-1.5">
                  {autoAdvance ? <PauseGlyph /> : <PlayGlyph />}
                  <span className="truncate">
                    {autoAdvance ? copy.hub.pause : copy.hub.play}
                    {!autoAdvance && nextStopLabel ? <span> · {nextStopLabel}</span> : null}
                  </span>
                </span>
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={onContinue}
                disabled={(scrimPlaying && !skipping) || autoAdvance}
                aria-pressed={skipping}
                title={skipping ? copy.hub.skipStop : copy.hub.skipToNext}
                aria-label={skipping ? copy.hub.skipStop : copy.hub.skipToNext}
              >
                <span>{skipping ? copy.hub.skipStop : copy.hub.skipToNext}</span>
              </Button>
            </div>
          ) : (
            <Button data-tour="career-advance" size="sm" onClick={onContinue} className="min-w-0 shrink-0">
              <span className="truncate">{continueLabel}</span>
            </Button>
          )}
        </div>

        {live ? (
          <p className="mx-auto max-w-6xl px-3 pb-2 text-xs text-faint sm:px-4">{copy.matchView.liveLock}</p>
        ) : (
          <nav
            data-tour="career-nav"
            className="mx-auto hidden max-w-6xl flex-nowrap items-stretch overflow-x-auto px-3 [scrollbar-width:thin] sm:flex sm:px-4"
          >
            {tabs.map((tab, i) => {
              const active =
                tab.href === "/career" ? pathname === "/career" : pathname.startsWith(tab.href);
              const startsGroup = i > 0 && tabs[i - 1].group !== tab.group;
              return (
                <AppLink
                  key={tab.key}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "relative flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap px-2 text-[11px] font-medium uppercase tracking-wide transition-colors xl:px-2.5",
                    startsGroup &&
                      tab.group < 4 &&
                      "ml-1.5 before:absolute before:-left-0.5 before:top-1/2 before:h-3.5 before:w-px before:-translate-y-1/2 before:bg-line-strong",
                    tab.group === 4 && "ml-auto",
                    active
                      ? "font-bold text-ink shadow-[inset_0_-2px_0_var(--orange)]"
                      : "font-semibold text-sub hover:text-ink hover:shadow-[inset_0_-2px_0_var(--line-strong)]",
                  )}
                >
                  {tab.key === "saves" ? <SaveIcon className="size-3.5 shrink-0" /> : null}
                  {copy.nav[tab.key as keyof typeof copy.nav]}
                  {tabHasNew(tab.key) ? (
                    <NewDot className="ml-1 inline-block align-middle" label={copy.toolbox.newTag} />
                  ) : null}
                  {tab.key === "news" && unreadMail > 0 ? (
                    <span className="ml-1.5 inline-flex min-w-4 items-center justify-center rounded-sm bg-orange/20 px-1 tabular-nums text-[11px] leading-4 text-orange-bright">
                      {unreadMail}
                    </span>
                  ) : null}
                </AppLink>
              );
            })}
          </nav>
        )}
      </div>
      {live ? null : (
        <CareerTabBar
          pathname={pathname}
          hasNew={(key) => Boolean(tabHasNew(key))}
          unreadMail={unreadMail}
          hasBoard={Boolean(save.board)}
        />
      )}
    </>
  );
}

/** The crest and the club's name: a link to the club, or plain while a series is live (v2.2.4). */
function ClubLink({ live, children }: { live: boolean; children: React.ReactNode }) {
  const cls = "flex shrink-0 items-center gap-2";
  if (live) return <div className={cls}>{children}</div>;
  return (
    <AppLink href="/career/club" className={cls}>
      {children}
    </AppLink>
  );
}
