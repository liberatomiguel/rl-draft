"use client";

/**
 * Home: which mode to play. The two modes are the page's two doors
 * (`HomeModes`), every other way to play has its own tile (`HomeTiles`), then
 * the missions and the invitation. Everything else is one tap away in the bar.
 *
 * Opening the Home resets any run in progress (v0.2 rule). Player state is
 * mount-gated with reserved heights, so nothing moves when it lands (CLS), and
 * the page stays off the dataset (#60). The search text sits under the menu
 * (`HomeSeoContent`), the metadata in page.tsx.
 */

import { AppLink } from "@/components/ui/AppLink";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCopy } from "@/content/copy";
import { localePath } from "@/content/pageRoutes";
import { useSettings } from "@/store/settingsStore";
import { FEATURES } from "@/config/balance";
import { SITE } from "@/config/site";
import { sfx } from "@/lib/sfx";
import { rankForXp } from "@/engine/progression";
import { quizDayFinished } from "@/engine/quizState";
import { dailyInfo } from "@/lib/dailyPlan";
import { whenClockSettled } from "@/lib/gameClock";
import { dailyLabel } from "@/lib/runLabels";
import { cx } from "@/lib/util";
import { useUtcDay } from "@/store/useUtcDay";
import { useMounted } from "@/store/useMounted";
import { clearRunInProgress, loadRunStore, type RunStoreState } from "@/store/lazyRunStore";
import { selectDailyStreak, useProfileStore } from "@/store/profileStore";
import { partnerLogoSrc } from "@/lib/assets";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { RankBadge } from "@/components/ui/RankBadge";
import { HomeModes } from "@/components/home/HomeModes";
import { ChallengesArt, DailyArt, DuelArt, HomeTile, LeagueArt, QuizArt } from "@/components/home/HomeTiles";
import { HomeSeoContent } from "@/components/content/HomeSeoContent";
import { FirstRunTutorial } from "@/components/screens/FirstRunTutorial";
import { SeasonRecap } from "@/components/screens/SeasonRecap";
import { MissionsPanel } from "@/components/MissionsPanel";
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
  const { HOME, HOME_SEO, QUIZ_UI, DAILY_TEXT, SHARE_UI } = useCopy();
  const mounted = useMounted();
  const lang = useSettings((s) => s.lang);
  const active = mounted ? lang : "en";
  const router = useRouter();
  const xp = useProfileStore((s) => s.xp);
  const mmr = useProfileStore((s) => s.mmr);
  const runs = useProfileStore((s) => s.runsCompleted);
  const careerPlayed = useProfileStore((s) => s.careerMarks.length > 0);

  const dailyResults = useProfileStore((s) => s.dailyResults);
  const streak = useProfileStore(selectDailyStreak);
  const today = useUtcDay();
  const quizToday = useProfileStore((s) => s.quiz.results[today]);
  const rank = rankForXp(xp);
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

  const daily = useMemo(() => dailyInfo(today), [today]);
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
      <header className="mb-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 sm:mb-6">
        <h1 className="display text-[clamp(2rem,10.5vw,2.75rem)] font-extrabold uppercase italic leading-none md:text-[3.5rem]">
          <span className="text-ink">Rocket</span>
          <span className="text-orange">Draft</span>
        </h1>
        <div className="flex items-center gap-x-8 gap-y-2 max-md:w-full max-md:flex-row-reverse max-md:justify-between">
          {fiftyFifty ? (
            <AppLink
              href={SITE.partnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={HOME.partnerVisit}
              className="flex min-h-11 shrink-0 items-center gap-2.5 text-[13px] text-faint transition-colors hover:text-ink max-sm:flex-col max-sm:items-end max-sm:justify-center max-sm:gap-1"
            >
              {HOME.presentedBy}
              {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts (WebP in production) */}
              <img src={fiftyFifty} alt="50/50" width={72} height={28} className="h-5 w-auto object-contain sm:h-7" />
            </AppLink>
          ) : null}
          {/* The player: rank and season rating, one link to the profile. */}
          <AppLink href="/profile" className="group flex min-h-14 min-w-[12rem] items-center gap-3 sm:min-w-[15rem] md:min-h-16 md:justify-end">
            {mounted ? (
              <>
                <RankBadge rank={rank} variant="menu" size="sm" className="md:!h-14 md:!w-14" />
                <span className="min-w-0">
                  <span className="display block text-lg font-bold leading-tight text-ink md:text-xl">{rank.label}</span>
                  <span className="flex items-baseline gap-1.5 text-[13px] text-sub">
                    <span className="whitespace-nowrap">{HOME.seasonStrip.rating}</span>
                    <b className="display text-base font-bold tabular-nums text-ink">{mmr}</b>
                  </span>
                </span>
                <ChevronRightIcon className="size-4 shrink-0 text-faint transition-colors group-hover:text-ink max-[359px]:hidden" />
              </>
            ) : null}
          </AppLink>
        </div>
      </header>

      <HomeModes onClassic={() => goToSetup("classic")} onQuick={() => goToSetup("quick")} warm={warmRunStore} />

      {FEATURES.playerCareer ? (
        <AppLink href="/player" className="group mt-3 flex overflow-hidden rounded-2xl border border-line bg-surface-strong transition-colors hover:border-line-strong sm:mt-4">
          <span aria-hidden className="flex w-24 shrink-0 items-center justify-center bg-paper pr-3 text-paper-ink [clip-path:polygon(0_0,100%_0,calc(100%-18px)_100%,0_100%)] sm:w-44 sm:pr-5">
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-10 sm:size-14">
              <circle cx="12" cy="7.5" r="4.5" />
              <path d="M3.5 21c.6-4.900 4-7.500 8.500-7.500s7.900 2.600 8.500 7.500z" />
            </svg>
          </span>
          <span className="min-w-0 flex-1 self-center py-4 pl-2 sm:py-5 sm:pl-4">
            <span className="display block text-xl font-bold uppercase leading-none text-ink sm:text-2xl">{HOME.playerTitle}</span>
            <span className="mt-1.5 block text-sm leading-snug text-sub">{HOME.playerDesc}</span>
          </span>
          <ChevronRightIcon className="mx-4 size-5 shrink-0 self-center text-sub sm:mx-6" />
        </AppLink>
      ) : null}

      {playtest ? null : (
        <>
          <section aria-label={HOME.sectionDaily} className="rise-in mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:grid-cols-6 sm:gap-4 lg:grid-cols-5">
            <HomeTile
              className="max-sm:col-span-2 sm:max-lg:col-span-3"
              title={HOME.daily}
              // Reserved: the day's rule lands with the profile.
              line={mounted ? dailyLabel(daily, DAILY_TEXT) : "\u00a0"}
              state={
                dailyDone ? (
                  <Result good={dailyResult?.placement === "champion"}>
                    {dailyResult?.placement === "champion" ? HOME.dailyVictory : HOME.dailyDefeat}
                  </Result>
                ) : mounted && streak > 0 ? (
                  <span className="font-semibold text-ink">{HOME.dailyStreak(streak)}</span>
                ) : null
              }
              art={<DailyArt day={mounted ? Number(today.slice(-2)) : null} />}
              disabled={dailyDone}
              // #374: the Daily starts on the host's day, so a click in the first moment waits for the clock check.
              onClick={() => void whenClockSettled().then(() => playWith((run) => run.startDailyRun()))}
              {...warmRunStore}
            />
            <HomeTile
              className="sm:max-lg:col-span-3"
              title={HOME.quiz}
              line={quizDone ? undefined : HOME.quizDesc}
              state={quizDone ? <Result good={Boolean(quizToday?.solved)}>{quizToday?.solved ? HOME.quizDone : HOME.quizMissed}</Result> : null}
              art={<QuizArt />}
              onClick={() => {
                sfx.click();
                setQuizOpen(true);
              }}
            />
            <HomeTile className="sm:max-lg:col-span-2" title={HOME.challenges} line={HOME.challengesDesc} art={<ChallengesArt />} href="/challenges" />
            {FEATURES.friendsLeague ? (
              <HomeTile className="sm:max-lg:col-span-2" title={SHARE_UI.leagueTitle} line={SHARE_UI.leagueLine} art={<LeagueArt />} href="/league" />
            ) : null}
            <HomeTile className="sm:max-lg:col-span-2" title={SHARE_UI.duelTitle} line={SHARE_UI.duelLine} art={<DuelArt />} href="/duel" />
          </section>

          <div className="rise-in mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-3">
            {/* v2.2.10: per-player state is never a search snippet; Google reads the home's copy and meta instead. */}
            <div data-nosnippet="" className="lg:col-span-2 [&>*]:h-full">
              <MissionsPanel compact />
            </div>
            <FriendsSection />
          </div>
        </>
      )}

      {/* v2.2.1: install the app, phones only, once the player has played. */}
      {playtest ? null : <InstallAppCard played={runs > 0 || careerPlayed} />}

      <HomeSeoContent
        content={HOME_SEO}
        links={seoLinks}
        careerHref={FEATURES.careerMode ? localePath("manager", active) : undefined}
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

/** Today's result of something already played. */
function Result({ good, children }: { good: boolean; children: React.ReactNode }) {
  return <span className={cx("font-semibold", good ? "text-good" : "text-sub")}>{children}</span>;
}
