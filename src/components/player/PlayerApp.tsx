"use client";

/**
 * Player Career: the shell. The slots or the career, its own bar and tabs, the
 * time away, and the full screens that come before anything else (the review
 * of a season, the last day).
 */

import { useEffect } from "react";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import { seasonLabel, ageAt, weekInfo } from "@/engine/player/calendar";
import type { PlayerSave } from "@/engine/player/types";
import { AppLink } from "@/components/ui/AppLink";
import { RankBadge } from "@/components/ui/RankBadge";
import { NewDot } from "@/components/ui/NewDot";
import { ArrowLeftIcon, GlobeIcon, HomeNavIcon, SaveIcon, ShieldIcon, TargetIcon, WalletIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { whenClockSettled } from "@/lib/gameClock";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { useMounted } from "@/store/useMounted";
import { CreateScreen } from "./CreateScreen";
import { EventReportModal } from "./EventReport";
import { HomeTab } from "./HomeTab";
import { IdleReportModal } from "./IdleReport";
import { LifeTab } from "./LifeTab";
import { useLive, useSession } from "./live";
import { SessionScreen } from "./SessionScreen";
import { Moments } from "./Moments";
import { RetiredScreen } from "./RetiredScreen";
import { SeasonReviewScreen } from "./SeasonReview";
import { TeamTab } from "./TeamTab";
import { TrainingTab } from "./TrainingTab";
import { WorldTab } from "./WorldTab";
import { PLAYER_TABS, energyTone, goTab, ovrText, rankOf, rankText, usePlayerSave, usePlayerTab, type PlayerTab } from "./shared";

const TAB_ICON: Record<PlayerTab, (p: { className?: string }) => React.ReactNode> = {
  home: HomeNavIcon,
  training: TargetIcon,
  world: GlobeIcon,
  team: ShieldIcon,
  life: WalletIcon,
};

/** Live the time away when he comes back, and again if the page stays open for hours. */
function useWake(on: boolean) {
  useEffect(() => {
    if (!on) return;
    let live = true;
    const wake = () => {
      if (live && !useSession.getState().now && document.visibilityState === "visible") playerActions.wake();
    };
    void whenClockSettled().then(wake);
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    const timer = setInterval(wake, 5 * 60_000);
    return () => {
      live = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("focus", wake);
    };
  }, [on]);
}

function whenText(C: PlayerCopy, s: PlayerSave): string {
  const i = weekInfo(s.clock.w);
  const part = i.split ? C.UI.split(i.split) : s.clock.w < 5 ? C.UI.preseason : C.UI.offseason;
  return `${part}, ${C.UI.week(s.clock.w).toLowerCase()}`;
}

function Bar({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const rank = rankOf(s.me.mmr);
  const e = energyTone(s.me.energy);
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-raised pt-[env(safe-area-inset-top)] sm:static sm:mx-3 sm:mt-4 sm:rounded-xl sm:border sm:pt-0 md:mx-0 md:mt-0">
      <div className="flex min-h-14 items-center gap-2.5 px-3 sm:gap-4 sm:px-4">
        <AppLink href="/" aria-label={C.NAV.exit} className="grid h-11 w-9 shrink-0 place-items-center text-sub hover:text-ink sm:hidden">
          <ArrowLeftIcon className="h-5 w-5" />
        </AppLink>
        <div className="display text-[1.7rem] font-bold tabular-nums leading-none text-ink" aria-label={C.UI.overall}>
          {ovrText(s.me.attrs)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="display truncate text-[15px] font-semibold leading-tight text-ink">{s.me.name}</div>
          <div className="truncate text-xs text-sub">
            {seasonLabel(s.clock.s)}, {ageAt(s.clock.s)}
            <span className="hidden sm:inline"> · {whenText(C, s)}</span>
          </div>
        </div>
        <div className="hidden items-center gap-2 sm:flex" title={rankText(C, rank.index)}>
          <RankBadge rank={{ id: rank.art, label: rankText(C, rank.index) }} variant="menu" size="sm" className="!h-9 !w-9" />
          <span className="display text-sm font-semibold tabular-nums text-sub">{s.me.mmr}</span>
        </div>
        <div className="text-right">
          <div className={cx("display text-[15px] font-semibold tabular-nums leading-tight", e === "good" ? "text-good" : e === "blue" ? "text-ink" : "text-orange-bright")}>{Math.round(s.me.energy)}</div>
          <div className="text-[11px] leading-tight text-faint">{C.UI.energy}</div>
        </div>
        <div className="text-right">
          <div className="display text-[15px] font-semibold tabular-nums leading-tight text-ink">{formatMoney(s.me.money, { compact: true })}</div>
          <div className="text-[11px] leading-tight text-faint">{C.UI.money}</div>
        </div>
        <button type="button" onClick={() => playerActions.select(null)} aria-label={C.NAV.saves} title={C.NAV.saves} className="grid h-11 w-9 shrink-0 place-items-center text-sub hover:text-ink">
          <SaveIcon className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

function Tabs({ C, s, tab }: { C: PlayerCopy; s: PlayerSave; tab: PlayerTab }) {
  const dot = (t: PlayerTab) => t === "team" && s.offers.length > 0;
  return (
    <>
      <nav aria-label={C.META.title} className="mt-3 hidden gap-6 border-b border-line sm:mx-3 sm:flex md:mx-0">
        {PLAYER_TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-current={tab === t ? "page" : undefined}
            onClick={() => goTab(t)}
            className={cx("display relative min-h-11 border-b-2 text-sm font-semibold uppercase tracking-[0.05em]", tab === t ? "border-orange text-ink" : "border-transparent text-sub hover:text-ink")}
          >
            {C.NAV[t]}
            {dot(t) ? <NewDot className="absolute -right-2.5 top-2" label={C.TEAM.offers} /> : null}
          </button>
        ))}
      </nav>
      <nav aria-label={C.META.title} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-raised pb-[env(safe-area-inset-bottom)] sm:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5">
          {PLAYER_TABS.map((t) => {
            const Icon = TAB_ICON[t];
            return (
              <button
                key={t}
                type="button"
                aria-current={tab === t ? "page" : undefined}
                onClick={() => goTab(t)}
                className={cx(
                  "relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-0.5 px-0.5 py-1.5",
                  tab === t ? "text-orange-bright after:absolute after:inset-x-3 after:top-[-1px] after:h-0.5 after:bg-orange" : "text-sub",
                )}
              >
                <span className="relative">
                  <Icon className="h-[22px] w-[22px]" />
                  {dot(t) ? <NewDot className="absolute -right-1 -top-0.5" label={C.TEAM.offers} /> : null}
                </span>
                <span className="display max-w-full truncate text-[11px] font-semibold leading-tight">{C.NAV[t]}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

function Skeleton() {
  return (
    <div className="px-3 pt-4 md:px-0 md:pt-0" aria-hidden>
      <div className="h-14 rounded-xl bg-white/[0.04]" />
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-32 rounded-xl bg-white/[0.04]" />
        ))}
      </div>
    </div>
  );
}

function Career({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const tab = usePlayerTab();
  // A game on screen takes the whole screen: no tabs until the whistle.
  const inGame = useLive((l) => Boolean(l.slot && s.series && l.slot.key === s.series.key && s.series.games.length < l.slot.g.no)) && tab === "home";
  const session = useSession((x) => x.now);
  useWake(true);
  // Leaving the career leaves what was being played.
  useEffect(() => () => useSession.setState({ now: null }), []);
  // The career owns the phone's two bars, like the manager's (globals.css, data-career).
  useEffect(() => {
    document.documentElement.dataset.career = "on";
    return () => {
      delete document.documentElement.dataset.career;
    };
  }, []);

  if (s.phase === "retired") return <RetiredScreen C={C} s={s} />;
  const review = s.phase === "review" && s.review && !s.report && !s.idle.report;
  return (
    <div>
      <Bar C={C} s={s} />
      {review || inGame || session ? null : <Tabs C={C} s={s} tab={tab} />}
      <div className="px-3 pb-4 pt-4 sm:pt-5 md:px-0">
        {review ? (
          <SeasonReviewScreen key={s.clock.s} C={C} s={s} />
        ) : session ? (
          <SessionScreen C={C} s={s} now={session} />
        ) : tab === "home" ? (
          <HomeTab C={C} s={s} />
        ) : tab === "training" ? (
          <TrainingTab C={C} s={s} />
        ) : tab === "world" ? (
          <WorldTab C={C} s={s} />
        ) : tab === "team" ? (
          <TeamTab C={C} s={s} />
        ) : (
          <LifeTab C={C} s={s} />
        )}
      </div>
      {session ? null : s.idle.report ? <IdleReportModal C={C} s={s} r={s.idle.report} /> : s.report && s.phase !== "event" ? <EventReportModal C={C} s={s} r={s.report} /> : <Moments C={C} s={s} />}
    </div>
  );
}

export function PlayerApp() {
  const mounted = useMounted();
  const C = usePlayerCopy();
  const s = usePlayerSave();
  if (!mounted) return <Skeleton />;
  return s ? <Career key={s.seed} C={C} s={s} /> : <CreateScreen />;
}
