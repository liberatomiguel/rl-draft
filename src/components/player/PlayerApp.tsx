"use client";

/**
 * Player Career: the shell. The slots or one career; and in a career, what asks
 * for the whole page first (a chapter, a championship game, a report, the end
 * of a season), then the page he is on beside the rail.
 */

import { useEffect, useLayoutEffect, useState } from "react";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import { talkOf } from "@/engine/player/early";
import { rankNews } from "@/engine/player/ranked";
import { breakingOf } from "@/engine/player/wire";
import { watchOf } from "@/engine/player/show";
import type { PlayerSave, SessionState } from "@/engine/player/types";
import { whenClockSettled } from "@/lib/gameClock";
import { later, readyWhenIdle } from "@/lib/later";
import { activePlayer, playerActions, usePlayerStore } from "@/store/playerStore";
import { usePlayerCloudStore } from "@/store/playerCloudStore";
import { useMounted } from "@/store/useMounted";
import { ChapterOpening } from "./Chapter";
import { HomeArea } from "./HomeArea";
import { Rail } from "./Rail";
import { useLiveRun } from "./home/hands";
import { Autopilot } from "./home/LiveDock";
import { AloneReport } from "./report/RunResult";
import { RankUp } from "./home/RankUp";
import { ChatPop } from "./chat/ChatPop";
import { resultOf } from "./home/Results";
import { Breaking } from "./home/Breaking";
import { AwayModal } from "./report/Away";
import { PAGES, pageAt } from "./pages";
import { colorOf, usePlayerSave, useWhere } from "./shared";

/** Live the time away when he comes back, and again if the page stays open for hours. */
function useWake(on: boolean) {
  useEffect(() => {
    if (!on) return;
    let live = true;
    // The account speaks first: what another device played comes down before he lives the time away.
    const wake = () => {
      if (document.visibilityState !== "visible") return;
      void usePlayerCloudStore
        .getState()
        .ready()
        .then(() => {
          if (live && document.visibilityState === "visible") playerActions.wake();
        });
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

/** The home before the save is read: the rail, the lead, the weeks and the two boards beside them. */
function Skeleton() {
  // The career's own width from the start, when there is one to open: nothing moves sideways.
  useLayoutEffect(() => {
    if (!activePlayer(usePlayerStore.getState())) return;
    document.documentElement.dataset.career = "on";
    return () => {
      delete document.documentElement.dataset.career;
    };
  }, []);
  const box = "rounded-xl bg-white/[0.04]";
  return (
    <div className="career-frame" aria-hidden>
      <div className="career-rail mt-6 hidden sm:block">
        <div className={`${box} h-[42rem]`} />
      </div>
      <div className="mx-auto w-full min-w-0 max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20.5rem]">
          <div className="space-y-4">
            <div className={`${box} h-[25rem] lg:h-[23rem]`} />
            <div className={`${box} h-44`} />
          </div>
          <div className="space-y-4 max-lg:hidden">
            <div className={`${box} h-72`} />
            <div className={`${box} h-64`} />
          </div>
        </div>
      </div>
    </div>
  );
}

// The home comes with the page; every other screen comes after it, on its own.
const CreateScreen = later(() => import("./CreateScreen").then((m) => m.CreateScreen), <Skeleton />);
const PlayerPage = later(() => import("./PlayerPage").then((m) => m.PlayerPage), <div className="min-h-[70svh]" />);
const EventScreen = later(() => import("./EventScreen").then((m) => m.EventScreen), <StageWait />);
const SessionStage = later(() => import("./SessionStage").then((m) => m.SessionStage), <StageWait />);
const Watched = later(() => import("./event/BigStage").then((m) => m.Watched), <StageWait />);
const EventReportPage = later(() => import("./report/EventReport").then((m) => m.Report), <StageWait />);
const SeasonReviewPage = later(() => import("./SeasonReview").then((m) => m.SeasonReviewPage), <StageWait />);
const Talk = later(() => import("./friend/Talk").then((m) => m.Talk), <StageWait />);
const RetiredScreen = later(() => import("./RetiredScreen").then((m) => m.RetiredScreen), <StageWait />);
/** Loaded on its own: it brings the career copy with it. */
const CloudNotices = later(() => import("@/components/career/cloud/PlayerCloudNotices").then((m) => m.PlayerCloudNotices));
/** In the order he can reach them from the home. */
const NEXT = [PlayerPage, SessionStage, EventScreen, EventReportPage, Talk, SeasonReviewPage];

function StageWait() {
  return <div aria-hidden className="min-h-[80svh]" />;
}

/** Whether the night, as it stands, is on the stage instead of on the home. */
const onStage = (x: SessionState): boolean => x.stage !== undefined || (x.kind !== "ranked" && x.kind !== "scrim");

/** What takes the whole page before anything else, in the order he should see it. */
function Stage({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  if (s.phase === "retired") return <RetiredScreen C={C} s={s} />;
  if (s.phase === "event" && s.series) return <EventScreen C={C} s={s} />;
  if (s.session && onStage(s.session)) return <SessionStage key={`${s.session.key}:${s.session.stage ?? 0}`} C={C} s={s} />;
  if (s.report) return <EventReportPage key={s.report.key} C={C} s={s} r={s.report} />;
  if (showsWatch(s)) return <Watched key={s.watch} C={C} s={s} x={watchOf(s)!} />;
  if (s.phase === "review" && s.review) return <SeasonReviewPage key={s.clock.s} C={C} s={s} />;
  if (s.path.fresh && !resultOf(s)) return <ChapterOpening key={s.path.fresh} C={C} s={s} n={s.path.fresh} />;
  if (talkOf(s)) return <Talk key={talkOf(s)} C={C} s={s} />;
  return null;
}
/** A Major or a Worlds he only watched, once nothing else is on. */
const showsWatch = (s: PlayerSave) => s.phase === "week" && !s.session && !resultOf(s) && watchOf(s) !== null;
const staged = (s: PlayerSave) => s.phase === "retired" || Boolean((s.phase === "event" && s.series) || (s.session && onStage(s.session)) || s.report || showsWatch(s) || (s.phase === "review" && s.review) || (s.path.fresh && !resultOf(s)) || talkOf(s));

function Career({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const where = useWhere();
  const alone = usePlayerStore((x) => x.alone) !== null;
  const told = usePlayerStore((x) => x.aloneTold) !== null;
  useWake(s.phase !== "retired");
  useLiveRun(s.phase !== "retired");
  useEffect(() => readyWhenIdle(NEXT), []);
  // The career owns the phone's two bars, like the manager's (globals.css, data-career).
  useLayoutEffect(() => {
    document.documentElement.dataset.career = "on";
    return () => {
      delete document.documentElement.dataset.career;
    };
  }, []);
  const c = colorOf(s);
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--club", c.field);
    root.style.setProperty("--club-ink", c.ink);
    root.style.setProperty("--club-accent", c.accent);
    root.dataset.clubInk = c.tone;
    return () => {
      root.style.removeProperty("--club");
      root.style.removeProperty("--club-ink");
      root.style.removeProperty("--club-accent");
      delete root.dataset.clubInk;
    };
  }, [c.field, c.ink, c.accent, c.tone]);
  // Its strip is the phone's one bar, except on the full pages that have none (globals.css, data-one-bar).
  const strip = !staged(s);
  useLayoutEffect(() => {
    if (!strip) return;
    document.documentElement.dataset.oneBar = "on";
    return () => {
      delete document.documentElement.dataset.oneBar;
    };
  }, [strip]);
  // A full page has no bar under it either: what is docked goes to the edge of the phone.
  useLayoutEffect(() => {
    if (strip) return;
    document.documentElement.dataset.immersive = "player";
    return () => {
      delete document.documentElement.dataset.immersive;
    };
  }, [strip]);
  // A new page of the career starts at its top.
  const page = `${staged(s)}:${s.session?.stage ?? 0}:${s.session?.key ?? s.series?.key ?? s.report?.key ?? (showsWatch(s) ? s.watch : null) ?? talkOf(s) ?? (resultOf(s) ? "told" : null) ?? s.path.fresh ?? s.phase}`;
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const away = s.idle.report ? <AwayModal key={s.idle.report.ms} C={C} s={s} r={s.idle.report} /> : null;
  if (staged(s))
    return (
      <>
        <Stage C={C} s={s} />
        {away}
      </>
    );
  // A night he sat down for is on the home, wherever it was started from.
  const { page: at, view } = s.session ? { page: PAGES[0], view: "" } : pageAt(s, where.area, where.view);
  return (
    <div className="career-frame">
      <Rail C={C} s={s} at={at.key} />
      <div className="mx-auto w-full min-w-0 max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
        {at.key === "home" ? <HomeArea C={C} s={s} /> : <PlayerPage key={at.key} C={C} s={s} page={at} view={view} />}
      </div>
      {away}
      <Autopilot C={C} s={s} />
      <AloneReport C={C} s={s} />
      <RankUp C={C} s={s} busy={away !== null || told} alone={alone} />
      <Breaking C={C} s={s} busy={away !== null || alone} />
      {at.key === "home" ? <ChatPop C={C} s={s} busy={away !== null || told || alone || s.phase !== "week" || resultOf(s) !== null || rankNews(s).length > 0 || breakingOf(s) !== null} /> : null}
    </div>
  );
}

export function PlayerApp() {
  const mounted = useMounted();
  const C = usePlayerCopy();
  const s = usePlayerSave();
  // The account copy, both ways: a career played on another device shows up here.
  useEffect(() => usePlayerCloudStore.getState().start(), []);
  // With no career open, the account speaks first: on a new device it may be about to bring one.
  const [asked, setAsked] = useState(false);
  useEffect(() => void usePlayerCloudStore.getState().ready().then(() => setAsked(true)), []);
  if (!mounted || (!s && !asked)) return <Skeleton />;
  return (
    <>
      {s ? <Career key={s.seed} C={C} s={s} /> : <CreateScreen />}
      <CloudNotices />
    </>
  );
}
