"use client";

/**
 * Road to Worlds — the guided tour (T1, v2.0).
 *
 * A chapter opens by itself the first time its screen is visited (the HQ
 * chapter is the mode's introduction: what each tab is for, the clock, the day
 * card, the inbox, the cash, progression) and the floating help button reopens
 * the chapter of the screen you are on.
 *
 * rc.54 (Miguel): only the HQ, Squad, Training and Finances have a chapter.
 * Calendar, Market, Standings, Inbox and Club have none: nothing opens there
 * and the help button is not shown (`careerTourChapters.ts`).
 *
 * "Seen" is once per PLAYER since the Season 1 reset: `profile.tours`
 * (`career.<chapter>` → the season it was seen in, `src/lib/tours.ts`). A
 * second career, or a new one after deleting every save, does not replay it,
 * and a save that carries the older `flags["tour.<chapter>"]` still gets each
 * chapter once. Closing a chapter also keeps writing the save's own flags
 * (`tour.<chapter>`, and `seenHub` for the HQ) for anything that reads them.
 *
 * It never opens over another dialog (a headline, a money notice, the sponsor
 * choice): it waits until the screen is clear.
 */

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { seasonModelOf, useCareerSave } from "@/components/career/careerUi";
import { useCareerNavigation } from "@/components/career/careerNavigation";
import {
  careerTourChapter,
  careerTourRoute,
  hqAutoChapter,
  type CareerTourChapter,
} from "@/components/career/tour/careerTourChapters";
import { playedAnEvent } from "@/components/career/careerUi";
import { GuidedTour, type TourStep } from "@/components/tour/GuidedTour";
import {
  BankIcon,
  CalendarIcon,
  ClipboardIcon,
  CoachIcon,
  HandshakeIcon,
  HqIcon,
  PeakIcon,
  QuestionIcon,
  ShieldIcon,
  GaugeIcon,
  TargetIcon,
  TrendUpIcon,
  TrophyIcon,
  WalletIcon,
  HourglassIcon,
  HeartPulseIcon,
} from "@/components/ui/icons";
import { type CareerCopy } from "@/content/careerCopy";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { Button, buttonClass } from "@/components/ui/Button";
import { DiscordIcon, ScaleIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { SITE } from "@/config/site";
import { careerTourId, noticeSeen, tourSeen } from "@/lib/tours";

/** Marker of the one-time beta notice in `profile.tours` (not a tour chapter). */
const CAREER_BETA_NOTICE = "career.beta";
import { useCareerStore } from "@/store/careerStore";
import { useProfileStore } from "@/store/profileStore";

type Chapter = CareerTourChapter;

/** The save's own one-shot flag (kept for older readers; it does not gate the tour). */
const flagOf = (chapter: Chapter): string => `tour.${chapter}`;
const UPDATE_FLAG = "update.2.1";

const BIG = "h-5 w-5";
const SMALL = "h-4 w-4";

type Words = { title: string; body: string; points?: { label: string; text: string }[] };

/** A step from its words: the element, its icon and one icon per point. */
function step(id: string, words: Words, target: string | undefined, icon: ReactNode, pointIcons: ReactNode[] = []): TourStep {
  return {
    id,
    target,
    icon,
    title: words.title,
    body: words.body,
    points: words.points?.map((p, i) => ({ ...p, icon: pointIcons[i] })),
  };
}

function stepsOf(chapter: Chapter, C: CareerCopy, hasBoard = false, club = false): TourStep[] {
  const T = C.tour;
  // Club era: a club season has no Season Points; the league table is the road.
  const welcome = club ? { ...T.hub.welcome, points: [...T.hub.welcome.points.slice(0, 2), T.hub.welcome.clubPoint] } : T.hub.welcome;
  switch (chapter) {
    // v2.1.3 (R263): day one, two steps: what the mode is, and the way to the first event.
    case "intro":
      return [
        step("welcome", welcome, undefined, <TrophyIcon className={BIG} />, [
          <ShieldIcon key="s" className={SMALL} />,
          <WalletIcon key="w" className={SMALL} />,
          <TargetIcon key="t" className={SMALL} />,
        ]),
        step("first", T.hub.first, "hub-day", <HourglassIcon className={BIG} />),
      ];
    case "hub": {
      const tabIcons: Record<string, ReactNode> = {
        hub: <HqIcon className={SMALL} />,
        calendar: <CalendarIcon className={SMALL} />,
        squad: <ShieldIcon className={SMALL} />,
        training: <TrendUpIcon className={SMALL} />,
        market: <HandshakeIcon className={SMALL} />,
        finances: <WalletIcon className={SMALL} />,
        standings: <TargetIcon className={SMALL} />,
        news: <ClipboardIcon className={SMALL} />,
        club: <TrophyIcon className={SMALL} />,
        // rc9 HQ: the tab bar shows Board for a save that has one, so the tour does too.
        ...(hasBoard ? { board: <ScaleIcon className={SMALL} /> } : {}),
      };
      return [
        step("welcome", welcome, undefined, <TrophyIcon className={BIG} />, [
          <ShieldIcon key="s" className={SMALL} />,
          <WalletIcon key="w" className={SMALL} />,
          <TargetIcon key="t" className={SMALL} />,
        ]),
        {
          id: "tabs",
          target: "career-nav",
          icon: <HqIcon className={BIG} />,
          title: T.hub.tabs.title,
          body: T.hub.tabs.body,
          pointsLayout: "grid",
          points: Object.keys(tabIcons).map((key) => ({
            icon: tabIcons[key],
            label: C.nav[key as keyof typeof C.nav],
            text: (club && key === "standings" ? T.hub.tabs.items.clubStandings : undefined) ?? T.hub.tabs.items[key],
          })),
        },
        step("advance", T.hub.advance, "career-advance", <HourglassIcon className={BIG} />, [
          <HourglassIcon key="p" className={SMALL} />,
          <CalendarIcon key="s" className={SMALL} />,
        ]),
        step("day", T.hub.day, "hub-day", <TargetIcon className={BIG} />),
        step("finances", T.hub.finances, "hub-finances", <WalletIcon className={BIG} />),
        step("progress", T.hub.progress, "hub-progress", <GaugeIcon className={BIG} />),
        step("inbox", T.hub.inbox, "hub-inbox", <ClipboardIcon className={BIG} />),
        // rc9 HQ: the step that explained the help button is gone (the button names itself).
      ];
    }
    case "training":
      return [
        step("cycle", T.training.cycle, "training-cycle", <TrendUpIcon className={BIG} />, [
          <TrendUpIcon key="e" className={SMALL} />,
          <HandshakeIcon key="g" className={SMALL} />,
          <HeartPulseIcon key="r" className={SMALL} />,
        ]),
        step("coach", T.training.coach, "training-coach", <CoachIcon className={BIG} />),
        step("growth", T.training.growth, "training-growth", <PeakIcon className={BIG} />),
      ];
    case "finances":
      return [
        step("overview", T.finances.overview, "finances-overview", <WalletIcon className={BIG} />),
        step("progress", T.finances.progress, "finances-progress", <GaugeIcon className={BIG} />),
        step("loans", T.finances.loans, "finances-loans", <BankIcon className={BIG} />),
        step("sponsor", T.finances.sponsor, "finances-sponsor", <HandshakeIcon className={BIG} />),
      ];
    case "squad":
      return [
        step("starters", T.squad.starters, "squad-starters", <ShieldIcon className={BIG} />),
        step("bench", T.squad.bench, "squad-bench", <CoachIcon className={BIG} />),
        step("contracts", T.squad.contracts, "squad-contracts", <ClipboardIcon className={BIG} />),
      ];
  }
}

/** Another overlay owns the screen (Modal, ceremony, sponsor prompt…). */
const dialogOpen = (): boolean => document.querySelector('[role="dialog"]') !== null;

export function CareerTour() {
  const C = useActiveCareerCopy();
  const pathname = usePathname();
  const save = useCareerSave();
  const markFlag = useCareerStore((s) => s.markFlag);
  const markTourSeen = useProfileStore((s) => s.markTourSeen);
  const skipAllTours = useProfileStore((s) => s.skipAllTours);
  const navigating = useCareerNavigation((s) => s.destination !== null);
  // The open chapter is tied to the route it was opened on: leaving the screen
  // closes it (the element it pointed at is gone) without an effect.
  // `short`: the HQ chapter opened after the intro (its welcome step was the intro's).
  const [opened, setOpened] = useState<{ chapter: Chapter; route: string; short?: boolean } | null>(null);
  // 2.0.0: once, right after the HQ chapter closes for the first time: the mode
  // is in beta and feedback goes to Discord (`profile.tours["career.beta"]`).
  const betaSeen = useProfileStore((s) => noticeSeen(s.tours, CAREER_BETA_NOTICE));
  const [betaOpen, setBetaOpen] = useState(false);

  const route = careerTourRoute(pathname);
  // null on Calendar, Market, Standings, Inbox and Club: no tour, no help button.
  // The help button reopens the screen's whole chapter (the HQ's full one on the HQ).
  const chapter: Chapter | null = careerTourChapter(pathname);
  const running = save?.phase === "running";
  const played = save ? playedAnEvent(save) : false;
  // Once per player since the season reset (the save's older flags do not count).
  const tours = useProfileStore((s) => s.tours);
  const introSeen = tourSeen(tours, careerTourId("intro"));
  // v2.1.3 (R263): the chapter that opens by itself. On the HQ, day one's short intro, then the HQ
  // chapter after the first event (without its welcome, which the intro gave); elsewhere the screen's.
  const auto: Chapter | null =
    chapter === "hub"
      ? hqAutoChapter({ intro: introSeen, hub: tourSeen(tours, careerTourId("hub")) }, played)
      : chapter && !tourSeen(tours, careerTourId(chapter))
        ? chapter
        : null;

  const open = opened && opened.route === route ? opened.chapter : null;

  // First visit: open once the screen has rendered its first element and no
  // other dialog is up. On phones (<640px), skip unprompted tour pop-ups so
  // players are not blocked by sequential overlays; desktop keeps the auto tour.
  useEffect(() => {
    if (!auto || open || !running || navigating) return;
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches) return;
    let timer = 0;
    const attempt = () => {
      const first = stepsOf(auto, C).find((s) => s.target)?.target;
      const ready = !first || document.querySelector(`[data-tour~="${first}"]`) !== null;
      if (ready && !dialogOpen()) setOpened({ chapter: auto, route, short: auto === "hub" && introSeen });
      else timer = window.setTimeout(attempt, 500);
    };
    timer = window.setTimeout(attempt, 500);
    return () => window.clearTimeout(timer);
  }, [auto, route, open, running, navigating, introSeen, C]);

  const hasBoard = Boolean(save?.board);
  const club = Boolean(save && seasonModelOf(save) === "club");
  const short = Boolean(opened && opened.route === route && opened.short);
  const steps = useMemo(
    () => (open ? stepsOf(open, C, hasBoard, club).filter((s) => !(short && s.id === "welcome")) : []),
    [open, C, hasBoard, club, short],
  );

  // 2.1.0: a save started before 2.1 is invited (once, not forced) to start a new career.
  const [vMaj, vMin] = (save?.createdAtAppVersion ?? "").split(".").map(Number);
  const preUpdate = Boolean(save) && Number.isFinite(vMaj) && (vMaj < 2 || (vMaj === 2 && (vMin || 0) < 1));
  const updateOpen = preUpdate && running && !save?.flags[UPDATE_FLAG];
  const closeUpdate = () => markFlag(UPDATE_FLAG);
  const router = useRouter();

  const close = (reason?: "done" | "skip") => {
    // Done or Skip, the automatic opening or the help button: seen for good.
    if (open) markTourSeen(careerTourId(open));
    // v2.3.0 (2.1.0 stamped the career chapters only): Skip means "no tutorials", every tour in the game.
    if (reason === "skip") skipAllTours();
    if (open && save) {
      if (!save.flags[flagOf(open)]) markFlag(flagOf(open));
      // The explainer this chapter replaced: keeps its analytics event and its flag.
      if (open === "hub" && !save.flags["seenHub"]) markFlag("seenHub");
    }
    setOpened(null);
  };

  // v2.1.3 (R263): the beta notice waits for the first event (it opened on day one, right after
  // the HQ chapter): on the HQ, once an event is played and no chapter is due or open.
  useEffect(() => {
    if (betaSeen || betaOpen || !played || !running || navigating || route !== "/career" || open || auto) return;
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches) return;
    let timer = 0;
    const attempt = () => {
      if (!dialogOpen()) setBetaOpen(true);
      else timer = window.setTimeout(attempt, 800);
    };
    timer = window.setTimeout(attempt, 800);
    return () => window.clearTimeout(timer);
  }, [betaSeen, betaOpen, played, running, navigating, route, open, auto]);
  const closeBeta = () => {
    markTourSeen(CAREER_BETA_NOTICE);
    setBetaOpen(false);
  };

  if (!save || !chapter) return null;

  return (
    <>
      {/* The help button: desktop/tablet only — on phones a fixed floating button
          overlapped cards and docked CTAs. */}
      <button
        type="button"
        data-tour="career-help"
        onClick={() => setOpened({ chapter, route })}
        aria-label={C.tour.help}
        title={C.tour.help}
        className="fixed bottom-[4.5rem] right-3 z-30 hidden h-10 w-10 items-center justify-center rounded-lg border border-line-strong bg-raised text-sub transition-colors hover:border-blue/60 hover:text-ink sm:flex md:bottom-5 md:right-5"
      >
        <QuestionIcon className="h-5 w-5" />
      </button>

      {open && steps.length > 0 ? (
        <GuidedTour
          key={open}
          steps={steps}
          kicker={open === "hub" || open === "intro" ? C.tour.kicker : C.nav[open]}
          labels={{ next: C.tour.next, back: C.tour.back, skip: C.tour.skip, done: C.tour.done, progress: C.tour.progress }}
          onClose={close}
        />
      ) : null}

      <Modal
        open={updateOpen}
        title={C.tour.update.title}
        onClose={closeUpdate}
        actions={
          <>
            <Button variant="secondary" onClick={closeUpdate}>{C.tour.update.keep}</Button>
            <Button variant="primary" onClick={() => { closeUpdate(); router.push("/career/saves"); }}>{C.tour.update.start}</Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-sub">{C.tour.update.body}</p>
        <p className="mt-3 text-sm leading-relaxed text-sub">{C.tour.update.note}</p>
      </Modal>

      <Modal
        open={betaOpen}
        title={C.tour.beta.title}
        onClose={closeBeta}
        actions={
          <>
            {SITE.discordUrl ? (
              <a
                href={SITE.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("secondary", "md")}
              >
                <DiscordIcon className="h-4 w-4" /> {C.tour.beta.discord}
              </a>
            ) : null}
            <Button variant="primary" onClick={closeBeta}>
              {C.tour.beta.close}
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-sub">{C.tour.beta.body}</p>
        <p className="mt-3 text-sm leading-relaxed text-sub">{C.tour.beta.feedback}</p>
      </Modal>
    </>
  );
}
