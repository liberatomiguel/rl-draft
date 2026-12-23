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
 *                  the card, or Escape.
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
import { CAREER_PLAYBACK } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import type { ActiveEventState, CareerSave } from "@/engine/career/types";
import type { TournamentState } from "@/engine/types";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { cx } from "@/lib/util";
import { useOverlayHold } from "@/store/overlayHoldStore";
import { ANIM_SCALE, useSettings } from "@/store/settingsStore";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { OrgMark } from "@/components/career/OrgMark";
import { Button, buttonClass } from "@/components/ui/Button";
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
      <section className="mx-auto flex min-h-full max-w-6xl flex-col justify-center px-4 py-8 text-center sm:px-8 sm:py-12">
        <h1 id="championship-sunday-title" className="sunday-title display text-balance text-[clamp(2rem,11.6vw,2.75rem)] font-bold uppercase leading-[0.9] text-ink sm:text-[5.5rem]">
          {C.event.championshipSunday}
        </h1>
        <p className="rise-in mt-3 text-base font-semibold text-sub sm:text-xl">{eventNameOf(C, def)}</p>

        {/* The opening pairs only: the card exists only before the first playoff round. */}
        {preview ? (
          <div className="mt-6 grid grid-cols-1 gap-2 text-left min-[360px]:grid-cols-2 sm:mt-9 sm:gap-3 lg:grid-cols-4">
            {preview.pairs.map((p, i) => (
              <SundayMatch key={`${p.a.id}-${p.b.id}`} save={save} t={t} pair={p} delayMs={bracketDelay + i * (reduced ? 0 : CAREER_PLAYBACK.sundayIntroStaggerMs)} />
            ))}
          </div>
        ) : null}

        {/* The picked pair says who the player opens against; a spectator is told so. */}
        <p className={preview?.opener ? "sr-only" : "rise-in mt-5 text-base font-semibold text-ink sm:mt-7 sm:text-lg"} style={{ animationDelay: `${bracketDelay + 4 * CAREER_PLAYBACK.sundayIntroStaggerMs}ms` }}>
          {userLine}
        </p>
        {save.coach && briefing && briefing !== "keep" ? (
          <p className="rise-in mt-1 text-[15px] text-sub" style={{ animationDelay: `${bracketDelay + 5 * CAREER_PLAYBACK.sundayIntroStaggerMs}ms` }}>
            {C.sunday.briefingChip(C.sunday.championshipBriefing[briefing])}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:mt-8 sm:flex-row">
          <button
            ref={primaryRef}
            type="button"
            className={cx(buttonClass("primary", "lg"), "w-full sm:w-auto")}
            onClick={(e) => {
              e.stopPropagation();
              start(true);
            }}
          >
            {choose ? C.event.watch : auto ? C.event.startNow : C.event.startPlayoffs}
          </button>
          {choose ? <Button variant="ghost" size="lg" className="w-full sm:w-auto" onClick={() => start(false)}>{C.event.instant}</Button> : null}
          {!auto ? <Button variant="ghost" size="lg" className="w-full sm:w-auto" onClick={() => router.push("/career")}>{C.event.continueToHq}</Button> : null}
        </div>
        {auto ? (
          <div className="mx-auto mt-5 h-1 w-48 overflow-hidden rounded-full bg-white/10" aria-hidden>
            <div
              className="sunday-progress h-full rounded-full bg-ink"
              style={{ animationDuration: `${handOffMs}ms` }}
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) start(true);
              }}
            />
          </div>
        ) : null}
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
    <div className={cx("pop-in min-w-0 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3", pair.userIn ? "picked" : "bg-surface-strong")} style={{ animationDelay: `${delayMs}ms` }}>
      {[pair.a, pair.b].map((side) => {
        const name = t.teams[side.id]?.name ?? side.id;
        return (
          <p key={side.id} className="flex min-h-9 items-center gap-2 sm:gap-3">
            <OrgMark save={save} orgRef={side.id} size="sm" className="shrink-0 max-sm:!size-6" />
            <span title={name} className="min-w-0 flex-1 truncate text-sm font-semibold text-ink sm:text-base">{name}</span>
            <span className="shrink-0 text-[13px] tabular-nums text-faint">{side.seed}</span>
          </p>
        );
      })}
    </div>
  );
}
