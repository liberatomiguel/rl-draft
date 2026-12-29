"use client";

/**
 * The career's frame. From 640px a rail on the left, under the site's bar: the
 * club on its colour, the date and the balance, the clock's controls (HQ has
 * them in the page) and every screen by name in its group; icons alone under
 * 1024px. A phone keeps the club's strip on top and the screens in the bottom
 * bar (`CareerTabBar`). While a series is live one slim bar is all there is.
 */

import { AppLink } from "@/components/ui/AppLink";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { NewDot } from "@/components/ui/NewDot";
import { MailIcon, SaveIcon } from "@/components/ui/icons";
import { PauseGlyph, PlayGlyph, SkipGlyph, StopGlyph } from "@/components/career/clockGlyphs";
import { UserOrgMark } from "@/components/career/OrgMark";
import { ClubField } from "@/components/career/ClubField";
import { CareerTabBar, PAGE_ICONS } from "@/components/career/CareerTabBar";
import { Count } from "@/components/ui/Count";
import { CAREER_SAVES_HREF, careerPageOf, careerPagesFor } from "@/components/career/careerSections";
import { useCareerPageMarks } from "@/components/career/careerMarks";
import { useLiveLocked } from "@/components/career/liveLock";
import { formatDateShort, formatDateTiny } from "@/components/career/dateText";
import { feedPostSurfacedToday } from "@/store/fanFeedFlow"; // rc9 STORIES
import { clockLabel, dateOfDay, nextSkipStop, useCareerSave, useRevealHeldEventId, visibleContinueKind } from "@/components/career/careerUi";
import { eventNameOf } from "@/components/career/clubEraUi";
import { sundayAheadOf } from "@/store/careerSunday";

/** A longer page name takes the balance's place on a phone ("Entraînement"). */
const LONG_NAME = 10;

export function CareerTopBar() {
  const save = useCareerSave();
  const copy = useActiveCareerCopy();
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
  const hasNew = useCareerPageMarks(save, pathname);
  const active = careerPageOf(pathname);

  // A live series keeps the site's bar in view, with nothing in it to press.
  useEffect(() => {
    if (!live) return;
    document.documentElement.dataset.careerLive = "on";
    const bar = document.querySelector<HTMLElement>(".app-header");
    if (bar) bar.inert = true;
    return () => {
      if (bar) bar.inert = false;
      delete document.documentElement.dataset.careerLive;
    };
  }, [live]);

  if (!save) return null;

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
  const isHq = pathname === "/career";
  const pages = careerPagesFor(Boolean(save.board));
  const balance = formatMoney(save.finances.balance, { compact: true });
  const fact = "display flex min-h-10 items-center whitespace-nowrap rounded-lg px-2 text-[15px] font-semibold tabular-nums transition-colors max-[359px]:px-1 max-[359px]:text-sm";

  const controls = isHq || (kind === "event" && pathname === "/career/event") ? null : canAutoplay ? (
    <div data-tour="career-advance" className="flex items-center gap-1.5">
      <Button
        size="sm"
        variant="secondary"
        onClick={() => setAutoAdvance(!autoAdvance)}
        disabled={skipping}
        aria-pressed={autoAdvance}
        title={autoAdvance ? copy.hub.pause : nextStopLabel ? copy.hub.playHint(nextStopLabel) : copy.hub.play}
        aria-label={autoAdvance ? copy.hub.pause : copy.hub.play}
        className="!w-11 !px-0 lg:!w-auto lg:flex-1 lg:!px-2"
      >
        {autoAdvance ? <PauseGlyph /> : <PlayGlyph />}
        <span className="hidden lg:inline">{autoAdvance ? copy.hub.pause : copy.hub.play}</span>
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={onContinue}
        disabled={(scrimPlaying && !skipping) || autoAdvance}
        aria-pressed={skipping}
        title={skipping ? copy.hub.skipStop : nextStopLabel ? copy.hub.skipTo(nextStopLabel) : copy.hub.skipToNext}
        aria-label={skipping ? copy.hub.skipStop : copy.hub.skipToNext}
        className="!w-11 !px-0"
      >
        {skipping ? <StopGlyph /> : <SkipGlyph />}
      </Button>
    </div>
  ) : (
    <Button data-tour="career-advance" size="sm" variant="secondary" onClick={onContinue} title={continueLabel} className={cx("w-full min-w-0 !px-2 max-sm:max-w-[40vw]", pathname === "/career/season" && "max-sm:hidden")}>
      <span className="max-sm:line-clamp-2 max-sm:whitespace-normal max-sm:text-xs max-sm:leading-tight sm:truncate">{continueShort}</span>
    </Button>
  );

  // A live series: one slim bar, no way out.
  if (live) {
    return (
      <div className="career-bar z-30 border-b border-line bg-raised">
        <div className="mx-auto flex h-12 max-w-6xl items-center gap-2.5 px-3 sm:h-14 sm:px-4">
          <UserOrgMark identity={save.identity} seasonIndex={save.clock.seasonIndex} size="sm" />
          <span className="display truncate text-base font-bold text-ink">{save.identity.orgName}</span>
          <span data-tour="career-clock" className={cx(fact, "ml-auto text-ink")}>{formatDateShort(copy.dates, clock.date)}</span>
          <span className="flex shrink-0 items-center gap-2 px-2 text-sm font-semibold text-orange-bright">
            <span className="size-2 rounded-full bg-orange-bright" aria-hidden />
            {copy.matchView.live}
            <Hint label={copy.matchView.live}>{copy.matchView.liveLock}</Hint>
          </span>
        </div>
      </div>
    );
  }

  const date = formatDateShort(copy.dates, clock.date);
  /** The phone's bar holds one long button or the date: with something to answer the days stand still. */
  const dateGivesWay = controls !== null && !canAutoplay;
  const groups = [undefined, "team", "season", "club"] as const;
  /** A phone reads the page's name here, so no screen spends a row on its title. The event and the review name themselves. */
  const pageName = active === "hub" ? null : active === "news" ? copy.nav.inboxShort : copy.nav[active];

  return (
    <>
      {/* A phone has this one bar on top (the site's is off, globals.css): the way out, the club, the
          date and the balance; the screens are in the bottom bar. On a screen of its own the bar is
          its title, and the way out is under "More". */}
      <div className="career-bar border-b border-line bg-raised sm:hidden">
        <div className="flex h-12 items-center gap-1 pl-1 pr-2">
          {pageName ? (
            <h1 className="display min-w-0 flex-1 truncate pl-2 text-[17px] font-bold uppercase leading-none tracking-[0.03em] text-ink max-[374px]:text-[15px]">{pageName}</h1>
          ) : (
            <>
              <AppLink href="/career/club" aria-label={save.identity.orgName} className={cx("flex min-h-11 min-w-0 flex-1 items-center gap-2 pl-2", isHq ? undefined : "max-[374px]:invisible")}>
                <UserOrgMark identity={save.identity} seasonIndex={save.clock.seasonIndex} size="sm" />
                {isHq ? <span className="display truncate text-base font-bold text-ink">{save.identity.orgName}</span> : null}
              </AppLink>
            </>
          )}
          <AppLink href="/career/news" data-tour="hub-inbox" aria-label={unreadMail ? copy.mail.unread(unreadMail) : copy.nav.inboxShort} aria-current={active === "news" ? "page" : undefined} className="relative grid size-11 shrink-0 place-items-center text-ink">
            <MailIcon className="size-[22px]" />
            {unreadMail ? <Count n={unreadMail} label={copy.mail.unread(unreadMail)} className="absolute right-0 top-0.5" /> : null}
          </AppLink>
          {/* The page that is about a figure already says it: no date on the calendar, no balance on the finances. */}
          <AppLink href="/career/calendar" className={cx(fact, "text-ink", (dateGivesWay || active === "calendar") && "!hidden", pageName && controls && "max-[374px]:!hidden")}>{pageName ? formatDateTiny(copy.dates, clock.date) : date}</AppLink>
          <AppLink href="/career/finances" className={cx(fact, (active === "finances" || (pageName?.length ?? 0) > LONG_NAME) && "!hidden", save.finances.balance < 0 ? "text-bad" : "text-ink")}>{balance}</AppLink>
          {controls}
        </div>
      </div>

      <aside className="career-rail panel z-20 mt-6 hidden overflow-hidden sm:block" data-tour="career-nav">
        <AppLink href="/career/club" title={save.identity.orgName} aria-label={save.identity.orgName} className="flex min-h-16 items-center gap-3 border-b border-line p-3 transition-colors hover:bg-white/[0.04] max-lg:justify-center max-lg:px-1">
          <ClubField identity={save.identity} className="grid size-11 shrink-0 place-items-center !rounded-lg" markClassName="inset-1.5 !size-8 !opacity-100"><span /></ClubField>
          <span className="display min-w-0 text-balance text-lg font-bold leading-[1.05] max-lg:hidden">{save.identity.orgName}</span>
        </AppLink>
        <div className="grid grid-cols-2 border-b border-line max-lg:hidden">
          <AppLink href="/career/calendar" data-tour="career-clock" className="px-3 py-2.5 text-sm font-semibold tabular-nums text-ink transition-colors hover:bg-white/[0.04]">{date}</AppLink>
          <AppLink href="/career/finances" data-tour="hub-finances" aria-label={`${copy.hub.budget}: ${balance}`} title={copy.hub.budget} className={cx("border-l border-line px-3 py-2.5 text-right text-sm font-semibold tabular-nums transition-colors hover:bg-white/[0.04]", save.finances.balance < 0 ? "text-bad" : "text-ink")}>{balance}</AppLink>
        </div>
        {controls ? <div className="border-b border-line p-2 max-lg:[&>div]:flex-col">{controls}</div> : null}
        <nav aria-label={copy.meta.title} className="p-2">
          {groups.map((g) => (
            <div key={g ?? "top"} className={g ? "mt-2 border-t border-line pt-2 lg:mt-3 lg:border-0 lg:pt-0" : undefined}>
              {g ? <p className="px-2.5 pb-1 text-xs text-faint max-lg:hidden">{copy.nav[g]}</p> : null}
              {pages.filter((p) => p.group === g).map((p) => {
                const on = active === p.key;
                const Icon = PAGE_ICONS[p.key];
                const label = p.key === "news" ? copy.nav.inboxShort : copy.nav[p.key];
                return (
                  <AppLink
                    key={p.key}
                    href={p.href}
                    title={label}
                    aria-current={on ? "page" : undefined}
                    className={cx(
                      "relative flex min-h-10 items-center gap-3 rounded-lg px-2.5 text-[15px] font-semibold transition-colors max-lg:justify-center max-lg:px-0",
                      on ? "bg-picked text-ink" : "text-sub hover:bg-white/[0.04] hover:text-ink",
                    )}
                  >
                    <Icon className={cx("size-5 shrink-0", on ? "text-club-accent" : "text-faint")} />
                    <span className="min-w-0 flex-1 truncate max-lg:sr-only">{label}</span>
                    {p.key === "news" && unreadMail > 0 ? (
                      <Count n={unreadMail} label={copy.mail.unread(unreadMail)} className="max-lg:absolute max-lg:right-1 max-lg:top-1" />
                    ) : !on && hasNew(p.key) ? (
                      <NewDot className="max-lg:absolute max-lg:right-2 max-lg:top-1.5" label={copy.toolbox.newTag} />
                    ) : null}
                  </AppLink>
                );
              })}
            </div>
          ))}
        </nav>
        <AppLink href={CAREER_SAVES_HREF} title={copy.nav.saves} className="flex min-h-11 items-center gap-3 border-t border-line px-[1.125rem] text-sm text-sub transition-colors hover:text-ink max-lg:justify-center max-lg:px-0">
          <SaveIcon className="size-5 shrink-0" />
          <span className="max-lg:sr-only">{copy.nav.saves}</span>
        </AppLink>
      </aside>
      <CareerTabBar pathname={pathname} pages={pages} hasNew={hasNew} />
    </>
  );
}
