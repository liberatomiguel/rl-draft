"use client";

/**
 * Player Career: the shell. The slots or one career; and in a career, what asks
 * for the whole page first (the time away, a chapter, a game, a report, the end
 * of a season), then the areas beside the rail.
 */

import { useEffect, useLayoutEffect } from "react";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave } from "@/engine/player/types";
import { whenClockSettled } from "@/lib/gameClock";
import { playerActions } from "@/store/playerStore";
import { useMounted } from "@/store/useMounted";
import { ChapterOpening } from "./Chapter";
import { CompeteArea } from "./CompeteArea";
import { CreateScreen } from "./CreateScreen";
import { EventScreen } from "./EventScreen";
import { HomeArea } from "./HomeArea";
import { LifeArea } from "./LifeArea";
import { PlayerArea } from "./PlayerArea";
import { Rail, areasOf } from "./Rail";
import { EventReportPage, IdlePage } from "./Reports";
import { RetiredScreen } from "./RetiredScreen";
import { SeasonReviewPage } from "./SeasonReview";
import { SessionScreen } from "./SessionScreen";
import { TeamArea } from "./TeamArea";
import { colorOf, usePlayerSave, useWhere } from "./shared";

/** Live the time away when he comes back, and again if the page stays open for hours. */
function useWake(on: boolean) {
  useEffect(() => {
    if (!on) return;
    let live = true;
    const wake = () => {
      if (live && document.visibilityState === "visible") playerActions.wake();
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

function Skeleton() {
  return (
    <div className="mx-auto max-w-6xl px-3 py-6 sm:px-4" aria-hidden>
      <div className="h-20 rounded-xl bg-white/[0.04]" />
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="h-72 rounded-xl bg-white/[0.04]" />
        <div className="h-72 rounded-xl bg-white/[0.04]" />
      </div>
    </div>
  );
}

/** What takes the whole page before anything else, in the order he should see it. */
function Stage({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  if (s.phase === "retired") return <RetiredScreen C={C} s={s} />;
  if (s.idle.report) return <IdlePage C={C} s={s} r={s.idle.report} />;
  if (s.session) return <SessionScreen C={C} s={s} />;
  if (s.phase === "event" && s.series) return <EventScreen C={C} s={s} />;
  if (s.report) return <EventReportPage key={s.report.key} C={C} s={s} r={s.report} />;
  if (s.phase === "review" && s.review) return <SeasonReviewPage key={s.clock.s} C={C} s={s} />;
  if (s.path.fresh) return <ChapterOpening key={s.path.fresh} C={C} s={s} n={s.path.fresh} />;
  return null;
}
const staged = (s: PlayerSave) => s.phase === "retired" || Boolean(s.idle.report || s.session || (s.phase === "event" && s.series) || s.report || (s.phase === "review" && s.review) || s.path.fresh);

function Career({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const where = useWhere();
  useWake(s.phase !== "retired");
  // The career owns the phone's two bars, like the manager's (globals.css, data-career).
  useEffect(() => {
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
    root.dataset.clubInk = c.tone;
    return () => {
      root.style.removeProperty("--club");
      root.style.removeProperty("--club-ink");
      delete root.dataset.clubInk;
    };
  }, [c.field, c.ink, c.tone]);
  // A new page of the career starts at its top.
  const page = `${staged(s)}:${s.idle.report ? "idle" : s.session?.key ?? s.series?.key ?? s.report?.key ?? s.path.fresh ?? s.phase}`;
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  if (staged(s)) return <Stage C={C} s={s} />;
  const area = areasOf(s).includes(where.area) ? where.area : "home";
  return (
    <div className="career-frame">
      <Rail C={C} s={s} area={area} />
      <div className="mx-auto w-full min-w-0 max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
        {area === "home" ? (
          <HomeArea C={C} s={s} />
        ) : area === "player" ? (
          <PlayerArea C={C} s={s} view={where.view} />
        ) : area === "compete" ? (
          <CompeteArea C={C} s={s} view={where.view} />
        ) : area === "team" ? (
          <TeamArea C={C} s={s} view={where.view} />
        ) : (
          <LifeArea C={C} s={s} view={where.view} />
        )}
      </div>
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
