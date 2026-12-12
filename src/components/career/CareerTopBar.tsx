"use client";

/**
 * Road to Worlds — persistent career chrome: crest · the DATE (v0.2 day
 * clock) · budget · rep · the advance controls. v0.3: the PRIMARY action is
 * the FIFA-style ▶/⏸ autoplay (day by day, pausable any time; the autopilot
 * stops itself at every decision point); "skip ahead" batches to the next
 * stop. When something blocks (matchday, decision, ceremony) the play
 * control becomes the orange routed CONTINUE, exactly as before.
 * v2.0 (R40): a Major / Worlds paused after its Saturday Swiss is its own
 * routed CONTINUE — "Advance — Championship Sunday" moves exactly one day
 * (continueEventToNextDay) and opens the event screen's Sunday card — once
 * the event screen has revealed Saturday's verdict (careerRevealStore).
 * The news tab pill counts unread MAIL (the Inbox).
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
import { CareerTabBar } from "@/components/career/CareerTabBar";
import { useLiveLocked } from "@/components/career/liveLock";
import { SaveIcon } from "@/components/ui/icons";
import { NewDot } from "@/components/ui/NewDot";
import { useNewTab } from "@/store/useNewItems";
import { careerNewSummary } from "@/engine/career/careerNew";
import { formatDateShort } from "@/components/career/dateText";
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

/** Inline glyphs (the design system has no icon set — keep them tiny). */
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
  // v2.0.30: the way back to the three slots (switch career, or pick one the
  // account brought from another device). Before, the picker only showed when
  // no career was active.
  { key: "saves", href: "/career/saves", group: 4 },
];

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
  // R40 review / rc.29 (CAR-02): the playback's hold — live, or from its session cursor.
  const revealHeldEventId = useRevealHeldEventId(save);
  // v2.2.4: a series live in the match viewer keeps the player on the event (no tabs, no exits, no Continue).
  const live = useLiveLocked();

  // The star read runs world-percentile math — memo on the save snapshot so
  // it recomputes per store write, not on every navigation re-render.
  const stars = useMemo(() => (save ? userStars(save) : 0), [save]);
  // rc.34 (UX-06): the tabs' "New" dots — contracts (urgent) on Squad, the toolbox on Finances.
  const arrivals = useMemo(() => save ? [...careerNewSummary(save).keys] : [], [save]);
  const scope = `career:${save?.careerId ?? save?.careerSeed ?? "none"}`;
  const toolKeys = arrivals.filter(k => k.startsWith("tb:"));
  const financeKeys = [...toolKeys, ...(save?.mail.filter(m => !m.read && (m.kind === "sponsor" || (m.kind === "unlock" && String(m.params?.name).startsWith("sponsors")))).map(m => `mail:${m.id}`) ?? [])];
  const marketKeys = save?.mail.filter(m => !m.read && m.kind === "unlock" && ["coach", "exProCoach"].includes(String(m.params?.name))).map(m => `mail:${m.id}`) ?? [];
  const squadDot = useNewTab(`${scope}:squad`, arrivals.filter(k => k.startsWith("ct:")), pathname === "/career/squad");
  const financesDot = useNewTab(`${scope}:finances`, financeKeys, pathname === "/career/finances");
  const marketDot = useNewTab(`${scope}:market`, marketKeys, pathname === "/career/market");
  const hubDot = useNewTab(`${scope}:hub`, toolKeys, pathname === "/career");

  if (!save) return null;

  const repFigure = reputationFigureOf(save);
  const tabs = TABS.filter((t) => t.key !== "board" || Boolean(save.board));
  const clock = clockLabel(save);
  // R40 review: no spoiler while the event screen still reveals Saturday.
  const routed = visibleContinueKind(save, revealHeldEventId);
  // rc9 STORIES (R254): the post offer reads as the decision due on the day it surfaces (it never holds the clock).
  const kind = routed === "advance" && feedPostSurfacedToday(save) ? "decision" : routed;
  const unreadMail = save.mail.filter((m) => !m.read).length;

  // Plain advance names its destination: the next stop ahead of the clock.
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
    // rc.36 (SUN-01): Saturday evening — Sunday is started from HQ.
    // rc4 F1 (R361, #335): the day named from the calendar, as on the HQ card.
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
  // rc.29 (CAR-07): below sm the routed button shows a SHORT label — the full
  // one ("Advance — Championship Sunday") truncated to "ADVANCE — CHAMPIONS…"
  // at 390 px: Sunday's own short label, the event's name, the next stop.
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
    // v2.3.0: the skip plays its days on screen (CareerAutopilot); the same button stops it.
    if (skipping) stopSkip();
    else startSkip();
  };

  // v0.3: plain-advance state exposes the autoplay pair (▶/⏸ + skip);
  // any blocked state falls back to the routed CONTINUE.
  const canAutoplay = kind === "advance" && save.phase === "running";
  const tabHasNew = (key: string) =>
    (key === "squad" && squadDot) || (key === "finances" && financesDot) ||
    (key === "market" && marketDot) || (key === "hub" && hubDot);

  // Phone (mobile redesign, stage 3): this bar is the ONE bar on top (the site
  // header is not pinned inside the career, see `html[data-career]` in
  // globals.css, so it sticks at 0) and the tabs are the bar on the bottom edge
  // (CareerTabBar), in place of the `<select>` that used to sit under it.
  return (
    <>
    <div className="sticky top-0 z-30 border-b border-line bg-bg sm:top-14">
      <div className="mx-auto flex min-h-14 max-w-6xl items-center gap-2 px-3 py-1 sm:gap-3 sm:px-4">
        {/* Phone: the way back to the main menu, always on screen (Miguel, 24/11:
            the site header scrolls away in the career and its nav is hidden, so
            the exit was three taps deep, in More). Desktop keeps the site header. */}
        {live ? null : (
        <AppLink
          href="/"
          aria-label={copy.nav.exit}
          title={copy.nav.exit}
          className="-ml-2 -mr-1 flex h-11 w-9 shrink-0 items-center justify-center text-sub transition-colors hover:text-ink sm:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m15 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </AppLink>
        )}
        {/* Under 360px the crest gives its room to the date (the club is in More). */}
        <ClubLink live={live}>
          <UserOrgMark identity={save.identity} seasonIndex={save.clock.seasonIndex} size="sm" />
          {/* rc9 DS: the club is a name (mixed case, Demi); the date is the bar's one figure. */}
          <span className="hidden flex-col items-start gap-1 sm:flex">
            <span className="display max-w-44 truncate text-[15px] font-bold leading-none text-ink">
              <span className="lg:hidden">{save.identity.abbrev}</span>
              <span className="hidden lg:inline">{save.identity.orgName}</span>
            </span>
            <TeamStars stars={stars} size="xs" />
          </span>
        </ClubLink>

        {/* Center clock — the date is the game's heartbeat now. rc4 integration: on a phone it keeps
            room for the date (min-w), and a long event name on the button truncates instead. */}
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

        {/* Two quiet figures: Medium, the label above in the faint step. */}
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
              {/* rc9 ORG-UI (#275): an established org's standing is a word (its tier), never a figure. */}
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
              className="max-w-[38vw] sm:max-w-none"
            >
              <span className="flex items-center gap-1.5">
                {autoAdvance ? <PauseGlyph /> : <PlayGlyph />}
                {/* Under 360px the glyph says it: the word took the date's room. */}
                <span className="truncate max-[359px]:hidden">
                  {autoAdvance ? copy.hub.pause : copy.hub.play}
                  {!autoAdvance && nextStopLabel ? (
                    <span className="hidden sm:inline"> · {nextStopLabel}</span>
                  ) : null}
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
              <span className="hidden sm:inline">{skipping ? copy.hub.skipStop : copy.hub.skipToNext}</span>
              <span className="sm:hidden">{skipping ? "■" : "»"}</span>
            </Button>
          </div>
        ) : (
          <Button data-tour="career-advance" size="sm" onClick={onContinue} className="min-w-0 max-w-[48vw] sm:max-w-none sm:shrink-0">
            <span className="truncate sm:hidden">{continueShort}</span>
            <span className="hidden truncate sm:inline">{continueLabel}</span>
          </Button>
        )}
      </div>

      {live ? (
        <p className="mx-auto max-w-6xl px-3 pb-2 text-xs text-faint sm:px-4">{copy.matchView.liveLock}</p>
      ) : (
      <nav data-tour="career-nav" className="mx-auto hidden max-w-6xl flex-nowrap items-stretch overflow-x-auto px-3 [scrollbar-width:thin] sm:flex sm:px-4">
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
                // The current tab is marked by weight and the orange rule, not by colour alone.
                // rc9 DS: tabs are caps in Medium; the current one is Demi in ink over the orange rule.
                // rc9 ORG-UI (#276): 3 only from 2xl; with the Board tab, xl's 12px wrapped "Careers" to a second row at 1280.
                "relative flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap px-2 text-[11px] font-medium uppercase tracking-wide transition-colors xl:px-2.5",
                startsGroup && tab.group < 4 && "ml-1.5 before:absolute before:-left-0.5 before:top-1/2 before:h-3.5 before:w-px before:-translate-y-1/2 before:bg-line-strong",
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
    {live ? null : <CareerTabBar pathname={pathname} hasNew={(key) => Boolean(tabHasNew(key))} unreadMail={unreadMail} hasBoard={Boolean(save.board)} />}
    </>
  );
}

/** The crest and the club's name: a link to the club, or plain while a series is live (v2.2.4). */
function ClubLink({ live, children }: { live: boolean; children: React.ReactNode }) {
  const cls = "flex shrink-0 items-center gap-2 max-[359px]:hidden";
  if (live) return <div className={cls}>{children}</div>;
  return (
    <AppLink href="/career/club" className={cls}>
      {children}
    </AppLink>
  );
}
