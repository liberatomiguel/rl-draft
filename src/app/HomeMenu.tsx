"use client";

/**
 * Home, from the top down: the two leads, the draft and the career
 * (`HomeModes`); online play beside the challenges and today's two games; the
 * missions beside the player's pages; the community links.
 *
 * Opening the Home resets any run in progress (v0.2 rule). Player state is
 * mount-gated with reserved heights, so nothing moves when it lands (CLS), and
 * the page stays off the dataset (#60). The search text sits under the menu
 * (`HomeSeoContent`), the metadata in page.tsx.
 */

import { AppLink } from "@/components/ui/AppLink";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCopy } from "@/content/copy";
import { isPageLive, localePath } from "@/content/pageRoutes";
import { useSettings } from "@/store/settingsStore";
import { FEATURES } from "@/config/balance";
import { SITE } from "@/config/site";
import { sfx } from "@/lib/sfx";
import { quizDayFinished } from "@/engine/quizState";
import { whenClockSettled } from "@/lib/gameClock";
import { useUtcDay } from "@/store/useUtcDay";
import { useMounted } from "@/store/useMounted";
import { clearRunInProgress, loadRunStore, type RunStoreState } from "@/store/lazyRunStore";
import { selectDailyStreak, useProfileStore } from "@/store/profileStore";
import { partnerLogoSrc } from "@/lib/assets";
import { CalendarIcon, CheckIcon, FlameIcon, QuestionIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { HomeModes } from "@/components/home/HomeModes";
import { ChallengesBoard, OnlineBoard, PlayerPages, TodayBoard, TodayRow } from "@/components/home/HomeBoards";
import { HomeSeoContent } from "@/components/content/HomeSeoContent";
import { FirstRunTutorial } from "@/components/screens/FirstRunTutorial";
import { SeasonRecap } from "@/components/screens/SeasonRecap";
import { MissionsCard } from "@/components/MissionsPanel";
import { FriendsSection } from "@/components/share/FriendsSection";
import { InstallAppCard } from "@/components/InstallAppCard";

// The home stays off the dataset (#60): the quiz builds its puzzle from it, so
// its panel loads when the modal opens, and the run store (dataset + engine)
// loads when a run is about to start.
const QuizPanel = dynamic(() => import("@/app/quiz/QuizView").then((m) => m.QuizPanel), {
  ssr: false,
  loading: () => <div className="h-72 animate-pulse rounded-2xl bg-white/5" aria-busy />,
});

/** Hover (mouse) or focus on a play card starts loading the run store, so the
 *  click rarely waits for it. A touch skips the hover: a scroll starts the same way. */
const warmUp = () => void loadRunStore().catch(() => {});
const warmRunStore = {
  onPointerEnter: (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") warmUp();
  },
  onFocus: warmUp,
};

export default function HomeMenu() {
  const { HOME, HOME_SEO, QUIZ_UI } = useCopy();
  const mounted = useMounted();
  const lang = useSettings((s) => s.lang);
  const active = mounted ? lang : "en";
  const router = useRouter();
  const runs = useProfileStore((s) => s.runsCompleted);
  const careerPlayed = useProfileStore((s) => s.careerMarks.length > 0);

  const dailyResults = useProfileStore((s) => s.dailyResults);
  const streak = useProfileStore(selectDailyStreak);
  const today = useUtcDay();
  const quizToday = useProfileStore((s) => s.quiz.results[today]);
  const [quizOpen, setQuizOpen] = useState(false);

  // The play cards load the run store, set it up, then open /play. If it cannot
  // load (offline, or a deploy replaced the chunk), /play still opens.
  const playWith = (setUp: (run: RunStoreState) => void) =>
    void loadRunStore()
      .then(({ useRunStore }) => setUp(useRunStore.getState()))
      .catch(() => {})
      .then(() => router.push("/play"));

  const goToSetup = (mode: "classic" | "quick") => {
    sfx.click();
    playWith((run) => run.setSetupMode(mode));
  };

  const dailyDone = mounted ? Boolean(dailyResults[today]) : false;
  const quizDone = mounted ? quizDayFinished(quizToday) : false;

  useEffect(() => {
    if (mounted) clearRunInProgress();
  }, [mounted]);

  const seoLinks = [
    { label: HOME_SEO.links.play, href: "/play" },
    { label: HOME_SEO.links.howToPlay, href: "/how-to-play" },
    // /quiz is indexable and in the sitemap, but its only other link sits in a
    // modal: without this one no exported HTML links to it. Cut with the route.
    ...(FEATURES.playtest ? [] : [{ label: QUIZ_UI.kicker, href: "/quiz" }]),
    { label: HOME_SEO.links.ratings, href: localePath("ratings", active) },
    { label: HOME_SEO.links.specialCards, href: localePath("special-cards", active) },
    { label: HOME_SEO.links.strategy, href: localePath("strategy", active) },
    { label: HOME_SEO.links.sam, href: localePath("sam", active) },
    { label: HOME_SEO.links.simulator, href: localePath("simulator", active) },
    { label: HOME_SEO.links.fantasy, href: localePath("fantasy", active) },
    { label: HOME_SEO.links.database, href: "/rlcs" },
    ...(FEATURES.careerMode
      ? [
          { label: HOME_SEO.links.manager, href: localePath("manager", active) },
          { label: HOME_SEO.links.careerGuide, href: localePath("career-guide", active) },
        ]
      : []),
    ...(isPageLive("player")
      ? [
          { label: HOME_SEO.links.playerCareer, href: localePath("player", active) },
          { label: HOME_SEO.links.playerGuide, href: localePath("player-guide", active) },
        ]
      : []),
    { label: HOME_SEO.links.faq, href: localePath("faq", active) },
    { label: HOME_SEO.links.about, href: localePath("about", active) },
  ];

  const fiftyFifty = partnerLogoSrc("fiftyfifty");
  // Playtest build: no daily, missions or quiz.
  const playtest = FEATURES.playtest;
  const dailyResult = dailyResults[today];

  return (
    <>
      <FirstRunTutorial />
      {playtest ? null : <SeasonRecap />}

      {/* Outside the rise-in wrapper, so the largest paint is immediate. */}
      <header className="mb-3 flex items-center justify-between gap-x-4 sm:mb-6 sm:gap-x-8">
        <h1 className="display text-[clamp(1.75rem,9vw,2.75rem)] font-extrabold uppercase italic leading-none md:text-[3.5rem]">
          <span className="text-ink">Rocket</span>
          <span className="text-orange">Draft</span>
        </h1>
        {fiftyFifty ? (
          <AppLink
            href={SITE.partnerUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={HOME.partnerVisit}
            className="flex min-h-11 shrink-0 items-center gap-2.5 text-[13px] text-faint max-sm:flex-col max-sm:items-end max-sm:justify-center max-sm:gap-1 max-sm:text-[11px] max-sm:leading-none transition-colors hover:text-ink"
          >
            {HOME.presentedBy}
            {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts (WebP in production) */}
            <img src={fiftyFifty} alt="50/50" width={72} height={28} className="h-5 w-auto object-contain sm:h-7" />
          </AppLink>
        ) : null}
      </header>

      <HomeModes onClassic={() => goToSetup("classic")} onQuick={() => goToSetup("quick")} warm={warmRunStore} />

      {playtest ? null : (
        <div className="mt-2.5 space-y-2.5 sm:mt-4 sm:space-y-4">
          {/* v2.2.10: per-player state is never a search snippet; Google reads the home's copy and meta instead. */}
          <div data-nosnippet="" className="grid grid-cols-1 gap-2.5 sm:gap-4 lg:grid-cols-3">
            <div className="grid min-w-0 lg:col-span-2"><OnlineBoard /></div>
            <div className="flex min-w-0 flex-col gap-2.5 sm:gap-4">
              <ChallengesBoard />
              <TodayBoard>
                <TodayRow
                    title={HOME.daily}
                    Icon={CalendarIcon}
                    action={HOME.play}
                    state={
                      dailyDone ? (
                        <Done label={dailyResult?.placement === "champion" ? HOME.dailyVictory : HOME.dailyDefeat} />
                      ) : mounted && streak > 0 ? (
                        <span role="img" aria-label={HOME.dailyStreak(streak)} title={HOME.dailyStreak(streak)} className="flex items-center gap-1 text-orange">
                          <FlameIcon className="size-4" />
                          {streak}
                        </span>
                      ) : null
                    }
                    disabled={dailyDone}
                    // #374: the Daily starts on the host's day, so a click in the first moment waits for the clock check.
                    onClick={() => void whenClockSettled().then(() => playWith((run) => run.startDailyRun()))}
                    {...warmRunStore}
                  />
                <TodayRow
                    title={HOME.quiz}
                    Icon={QuestionIcon}
                    action={quizDone ? HOME.review : HOME.play}
                    state={quizDone ? <Done label={quizToday?.solved ? HOME.quizDone : HOME.quizMissed} /> : null}
                    onClick={() => {
                      sfx.click();
                      setQuizOpen(true);
                    }}
                  />
              </TodayBoard>
            </div>
          </div>
          <div data-nosnippet="" className="grid grid-cols-1 gap-2.5 sm:gap-4 md:grid-cols-2">
            <MissionsCard />
            <PlayerPages />
          </div>
          <FriendsSection />
        </div>
      )}

      {/* v2.2.1: install the app, phones only, once the player has played. */}
      {playtest ? null : <InstallAppCard played={runs > 0 || careerPlayed} />}

      <HomeSeoContent
        content={HOME_SEO}
        links={seoLinks}
        careerHref={FEATURES.careerMode ? localePath("manager", active) : undefined}
        playerHref={isPageLive("player") ? localePath("player", active) : undefined}
      />

      <Modal open={quizOpen && !playtest} title={QUIZ_UI.title} onClose={() => setQuizOpen(false)} wide>
        <QuizPanel compact />
        <p className="mt-3 text-right">
          <AppLink href="/quiz" className="text-[13px] font-semibold text-sub underline underline-offset-4 hover:text-ink">
            {QUIZ_UI.history}
          </AppLink>
        </p>
      </Modal>
    </>
  );
}

/** Today's one is played: a check, with its result for a pointer and a screen reader. */
function Done({ label }: { label: string }) {
  return (
    <span role="img" aria-label={label} title={label} className="text-good">
      <CheckIcon className="size-5" />
    </span>
  );
}
