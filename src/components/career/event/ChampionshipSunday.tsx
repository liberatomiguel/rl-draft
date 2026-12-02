"use client";

/**
 * Road to Worlds v2.0 (R40) — the CHAMPIONSHIP SUNDAY title card. Opens the
 * playoffs day of a Major / Worlds once per event (`sundayIntroDue`): event
 * name, the day, the eight seeds as the opening bracket — pairings only,
 * never a result (the card exists only while no playoff round has been
 * played) — and the user's opener (or the spectator line).
 *
 *   watch mode     auto hand-off to the playoffs after
 *                  CAREER_PLAYBACK.sundayIntroMs (× the animation-speed
 *                  scale), skippable: the button, a tap / click anywhere on
 *                  the card, or Escape (the hint names the click and Esc on
 *                  fine pointers, the tap on touch — rc.29).
 *   instant mode   Sunday re-opens the choice: Play it out / Instant result.
 *   reduced motion no motion and no timer — a static card and a button.
 *
 * rc.36 (SUN-02, R88): a short FULL-SCREEN intro — a portal on <body> over
 * the top bar and the nav (never position:fixed inside an animated tree),
 * the page scroll locked, other pop-ups held ("ceremony"); the coach's
 * briefing, when one was given, rides under the opener line. It still plays
 * at most once per event (the flag `startChampionshipSunday` sets) and still
 * shows nothing Sunday has decided.
 *
 * Motion is transform / opacity only (DESIGN-DECISIONS #128–#130): one-shot
 * entrances and a scaleX progress bar; no filters, no infinite loops.
 */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { CAREER_PLAYBACK, TOURNAMENT } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import type { ActiveEventState, CareerSave } from "@/engine/career/types";
import type { TournamentState } from "@/engine/types";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { cx } from "@/lib/util";
import { useOverlayHold } from "@/store/overlayHoldStore";
import { ANIM_SCALE, useSettings } from "@/store/settingsStore";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateShort } from "@/components/career/dateText";
import { OrgMark } from "@/components/career/OrgMark";
import { TierChip } from "@/components/career/hub/hubShared";
import { Button, buttonClass } from "@/components/ui/Button";
import { WhistleIcon } from "@/components/ui/icons";
import { sundayPreviewOf, type SundayPairing } from "./weekendView";
import { eventNameOf } from "@/components/career/clubEraUi";

export function ChampionshipSunday({
  save,
  ev,
  onStart,
}: {
  save: CareerSave;
  ev: ActiveEventState;
  /** Opens the playoffs: true = watch them, false = instant result. */
  onStart: (watch: boolean) => void;
}) {
  const C = useCareerCopy();
  const T = useCopy().TOURNAMENT_UI;
  const router = useRouter();
  const reduced = useOsReducedMotion();
  const animSpeed = useSettings((s) => s.animSpeed);
  const startedRef = useRef(false);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  // rc.36 (SUN-02): the portal host resolves after mount (SSR-safe), deferred a tick
  // so the set never runs synchronously inside the effect body (React Compiler rule).
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const t = window.setTimeout(() => setHost(document.body), 0);
    return () => window.clearTimeout(t);
  }, []);
  usePageScrollLock(host !== null);
  useOverlayHold("ceremony", host !== null);

  const def = ev.def;
  const t = ev.tournament;
  const preview = sundayPreviewOf(t);
  const choose = !ev.watched;
  const auto = !choose && !reduced;
  const handOffMs = Math.round(CAREER_PLAYBACK.sundayIntroMs * ANIM_SCALE[animSpeed]);
  const bracketDelay = reduced ? 0 : CAREER_PLAYBACK.sundayIntroBracketDelayMs;

  const start = (watch: boolean) => {
    if (startedRef.current) return;
    startedRef.current = true;
    onStart(watch);
  };

  // Keyboard: the primary control takes focus (Enter / Space start), and in
  // watch mode Escape skips the card too.
  useDialogFocus(dialogRef, host !== null, {
    onEscape: () => { if (auto) start(true); },
  });
  useEffect(() => {
    primaryRef.current?.focus({ preventScroll: true });
  }, [host]);

  const nameOf = (id: string) => t.teams[id]?.name ?? id;
  const userLine = preview?.opener
    ? C.event.sundayOpener(nameOf(preview.opener.id), preview.userSeed ?? 0, preview.opener.seed)
    : C.event.sundaySpectating;
  // rc.36 (SUN-01): the coach's briefing for today, when one was given (keep = none to show).
  const briefing = save.weekend?.eventId === def.id ? save.weekend.briefing : null;

  if (!host) return <div className="min-h-[60vh]" aria-busy />;

  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="championship-sunday-title"
      onClick={auto ? () => start(true) : undefined}
      className={cx(
        "fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-[color:var(--bg)]",
        auto && "cursor-pointer",
      )}
    >
      {/* static stage light — no animated filters */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.26),transparent_58%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_at_bottom,rgba(251,191,36,0.12),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/60 to-transparent"
      />
      <section className="relative mx-auto flex min-h-full max-w-3xl flex-col justify-center px-4 py-8 text-center sm:px-8 sm:py-12">
        <div className="relative">
          <div className="rise-in flex flex-wrap items-center justify-center gap-2">
            <p className="kicker">
              {formatDateShort(C.dates, dateOfDay(save.clock.seasonIndex, save.clock.day, save))}
            </p>
            <TierChip tier={def.tier} club={def.club} />
          </div>
          <p className="kicker rise-in mt-2 text-orange-bright" style={{ animationDelay: "60ms" }}>
            {eventNameOf(C, def)}
          </p>
          <h1
            id="championship-sunday-title"
            className="sunday-title display mx-auto mt-3 max-w-[14ch] text-4xl font-bold uppercase leading-[0.95] tracking-wide text-ink sm:max-w-none sm:text-6xl"
          >
            {C.event.championshipSunday}
          </h1>
          <div
            aria-hidden
            className="rise-in mx-auto mt-4 h-px w-40 bg-gradient-to-r from-transparent via-orange/70 to-transparent"
            style={{ animationDelay: "160ms" }}
          />
          <p className="rise-in mt-3 text-sm text-sub" style={{ animationDelay: "200ms" }}>
            {C.event.sundaySub(TOURNAMENT.playoffs.teams, TOURNAMENT.playoffs.bestOf)}
          </p>

          {/* the opening bracket — pairings only (the card only exists before round 1).
              Two columns on phones too: four stacked pairs pushed the controls
              under the bottom nav at 390×844. */}
          {preview ? (
            <div className="mx-auto mt-5 max-w-2xl text-left sm:mt-6">
              <p className="kicker mb-2 text-center text-cyan">{T.roundNames.ub_quarterfinal}</p>
              <div className="grid grid-cols-2 gap-2">
                {preview.pairs.map((p, i) => (
                  <SundayMatch
                    key={`${p.a.id}-${p.b.id}`}
                    save={save}
                    t={t}
                    pair={p}
                    delayMs={bracketDelay + i * (reduced ? 0 : CAREER_PLAYBACK.sundayIntroStaggerMs)}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <p
            className={cx(
              "rise-in mt-5 text-sm font-semibold",
              preview?.opener ? "text-orange-bright" : "text-sub",
            )}
            style={{ animationDelay: `${bracketDelay + 4 * CAREER_PLAYBACK.sundayIntroStaggerMs}ms` }}
          >
            {userLine}
          </p>
          {save.coach && briefing && briefing !== "keep" ? (
            <p
              className="rise-in mt-2 inline-flex items-center gap-1.5 rounded-sm border border-cyan/40 bg-cyan/10 px-2.5 py-1 text-[11px] font-semibold text-cyan"
              style={{ animationDelay: `${bracketDelay + 5 * CAREER_PLAYBACK.sundayIntroStaggerMs}ms` }}
            >
              <WhistleIcon className="h-3.5 w-3.5" />
              {C.sunday.briefingChip(C.sunday.championshipBriefing[briefing])}
            </p>
          ) : null}

          {/* controls */}
          {choose ? (
            <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
              <button
                ref={primaryRef}
                type="button"
                className={cx(buttonClass("primary", "lg"), "w-full sm:w-auto")}
                onClick={() => start(true)}
              >
                {C.event.watch}
              </button>
              <Button variant="ghost" size="sm" className="w-full text-faint sm:w-auto" onClick={() => start(false)}>
                {C.event.instant}
              </Button>
              <Button variant="ghost" size="md" className="w-full sm:w-auto" onClick={() => router.push("/career")}>
                {C.event.continueToHq}
              </Button>
            </div>
          ) : (
            <div className="mx-auto mt-6 max-w-xs">
              {auto ? (
                <div className="h-1 overflow-hidden rounded-full bg-white/10" aria-hidden>
                  <div
                    className="sunday-progress h-full rounded-full bg-gradient-to-r from-orange to-amber-300"
                    style={{ animationDuration: `${handOffMs}ms` }}
                    onAnimationEnd={(e) => {
                      if (e.target === e.currentTarget) start(true);
                    }}
                  />
                </div>
              ) : null}
              <button
                ref={primaryRef}
                type="button"
                className={cx(buttonClass("primary", "lg"), "mt-4 w-full sm:w-auto")}
                onClick={(e) => {
                  e.stopPropagation();
                  start(true);
                }}
              >
                {auto ? C.event.startNow : C.event.startPlayoffs}
              </button>
              {auto ? (
                // rc.29 (CAR-10): a mouse skips with a click or Escape — "tap" only on touch.
                <p className="mt-2 text-[11px] text-faint">
                  <span className="pointer-fine:hidden">{C.event.tapToSkip}</span>
                  <span className="hidden pointer-fine:inline">{C.event.clickToSkip}</span>
                </p>
              ) : (
                <Button variant="ghost" size="md" className="mt-2 w-full sm:w-auto" onClick={() => router.push("/career")}>
                  {C.event.continueToHq}
                </Button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>,
    host,
  );
}

function SundayMatch({
  save,
  t,
  pair,
  delayMs,
}: {
  save: CareerSave;
  t: TournamentState;
  pair: SundayPairing;
  delayMs: number;
}) {
  return (
    <div
      className={cx(
        "pop-in min-w-0 rounded-lg border bg-white/[0.04] px-2 py-1.5 sm:px-3 sm:py-2",
        pair.userIn ? "border-orange/70 shadow-[0_0_18px_rgba(249,115,22,0.18)]" : "border-line",
      )}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {[pair.a, pair.b].map((side) => {
        const name = t.teams[side.id]?.name ?? side.id;
        return (
          <p key={side.id} className="flex items-center gap-1.5 py-0.5 text-xs sm:gap-2">
            <span className="display w-5 shrink-0 text-[11px] font-bold text-faint sm:w-6">#{side.seed}</span>
            <OrgMark save={save} orgRef={side.id} size="xs" className="shrink-0" />
            <span
              title={name}
              className={cx(
                "min-w-0 flex-1 truncate",
                side.id === "user" ? "font-bold text-orange-bright" : "font-semibold text-ink",
              )}
            >
              {name}
            </span>
          </p>
        );
      })}
    </div>
  );
}
