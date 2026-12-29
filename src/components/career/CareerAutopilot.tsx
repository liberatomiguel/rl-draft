"use client";

/**
 * Road to Worlds v0.3 — the FIFA-style day autopilot (headless).
 *
 * Mounted once in the /career layout. While the store's `autoAdvance` switch
 * is ON, it ticks `advanceDay` every CAREER_PLAYBACK.autoAdvanceDayMs — and
 * pauses ITSELF the moment the career needs the manager:
 *  - continueKind ≠ "advance" (matchday lobby, decision, season review, end;
 *    R40: the Saturday pause before Championship Sunday — never rolled into
 *    on its own)
 *  - a fresh unofficial invite surfaced — once, on its Monday (rc.34 review,
 *    Gate 3b: it never holds the clock; switched on again that Monday, the
 *    autoplay rolls past it, and past its matchday it is passed)
 *  - a money notice is waiting (rc.34: the emergency loan, a top-up, the
 *    deadline's warnings or the deadline itself — MoneyNoticeModal)
 *  - the clock refused to move (blocked)
 * The user can pause any day from the TopBar; navigation never stops it —
 * the calendar keeps rolling on every career screen.
 *
 * v2.3.0: it also plays a "Skip to" (`skipRun`), one day every
 * CAREER_PLAYBACK.skipDayMs, to the stop the batched Advance would land on
 * (careerFlow.isSkipStop). The skip waits, without ending, while a breaking
 * story, a money notice or a training report is on screen, and goes on once it
 * is closed: the days it crosses bring their news as the autoplay's do.
 */

import { autoplayWaitsForDecision } from "@/store/careerDecisions";
import { trainingReportOf } from "@/store/careerTraining";
import { useEffect, useRef } from "react";
import { CAREER_PLAYBACK } from "@/config/balance";
import { inviteSurfacedToday, moneyNoticeOf } from "@/store/careerFlow";
import { useCareerStore, selectActiveSave } from "@/store/careerStore";
import { followCardOf } from "@/store/careerSunday";
import { eventEndDayFor, isWindowLastWeekStart, seasonModelOf } from "@/engine/career/calendar"; // v2.3 SKIP
import { continueKind } from "./careerUi";
import { careerAnnouncementOf } from "./news/CareerAnnouncement";
import { usePhone } from "@/lib/usePhone";
import { useSettings } from "@/store/settingsStore";

export function CareerAutopilot() {
  const autoAdvance = useCareerStore((s) => s.autoAdvance);
  const setAutoAdvance = useCareerStore((s) => s.setAutoAdvance);
  const advanceDay = useCareerStore((s) => s.advanceDay);
  const skipping = useCareerStore((s) => s.skipRun !== null);
  const stepSkip = useCareerStore((s) => s.stepSkip);
  const announcing = useCareerStore((s) => s.announcing);
  const save = useCareerStore(selectActiveSave);
  // A phone reads the training report from HQ's row, so the clock never waits for it there.
  const phone = usePhone();
  const showReports = useSettings((s) => s.careerTrainingReports) && !phone;
  const scrimPlayback = useCareerStore((s) => s.scrimPlayback);
  const dayRef = useRef<number>(save?.clock.day ?? 0);
  /** The day this run of the autoplay started on ("season:day"; null while it is off). */
  const startRef = useRef<string | null>(null);

  useEffect(() => {
    if (!autoAdvance) startRef.current = null;
  }, [autoAdvance]);

  // v2.3.0: the skip's tick. A pop-up that has to be read holds it; the store ends it at its stop.
  // A day that brought a breaking story or an unlock waits a moment longer, so its pop-up opens
  // first (it then holds the skip through `announcing`; a pop-up that cannot open yet does not).
  const skipWaits = Boolean(save) && (announcing || Boolean(moneyNoticeOf(save!)) || (showReports && Boolean(trainingReportOf(save!))));
  const noticePending = skipping && save ? careerAnnouncementOf(save) !== null : false;
  useEffect(() => {
    if (!skipping || skipWaits) return;
    const timer = setTimeout(stepSkip, noticePending ? CAREER_PLAYBACK.skipNoticeGraceMs : CAREER_PLAYBACK.skipDayMs);
    return () => clearTimeout(timer);
  }, [skipping, skipWaits, noticePending, save, stepSkip]);

  useEffect(() => {
    if (!autoAdvance || !save || scrimPlayback) return;
    const today = `${save.clock.seasonIndex}:${save.clock.day}`;
    startRef.current ??= today;

    if (autoplayWaitsForDecision(save)) return;

    // Stop conditions checked BEFORE each tick (and re-checked after by the
    // next effect run, since advanceDay updates the store).
    if (continueKind(save) !== "advance" || save.phase !== "running") {
      setAutoAdvance(false);
      return;
    }
    if (inviteSurfacedToday(save) && startRef.current !== today) {
      setAutoAdvance(false);
      return;
    }
    // rc.49: a Major / Worlds the user is out of resolved today — stop once, so HQ can offer watch / results / skip.
    const followed = followCardOf(save);
    if (followed && (followed.def.tier === "major" || followed.def.tier === "worlds") && eventEndDayFor(followed.def) === save.clock.day && startRef.current !== today) {
      setAutoAdvance(false);
      return;
    }
    // v2.3 SKIP (R200): a transfer window enters its last week — stop once, never a hold.
    if (isWindowLastWeekStart(save.clock.day, seasonModelOf(save)) && startRef.current !== today) {
      setAutoAdvance(false);
      return;
    }
    // rc.34: a money notice (the emergency loan, a top-up, the deadline) waits to be read.
    if (moneyNoticeOf(save)) {
      setAutoAdvance(false);
      return;
    }
    // rc.35 review: a finished training cycle's report waits to be read (two cycles never stack).
    if (showReports && trainingReportOf(save)) {
      setAutoAdvance(false);
      return;
    }

    dayRef.current = save.clock.day;
    const timer = setTimeout(() => {
      advanceDay();
      // A refused advance (blocked lobby / season end) must not spin forever.
      const after = selectActiveSave(useCareerStore.getState());
      if (after && after.clock.day === dayRef.current) {
        setAutoAdvance(false);
      }
    }, CAREER_PLAYBACK.autoAdvanceDayMs);
    return () => clearTimeout(timer);
  }, [autoAdvance, save, advanceDay, setAutoAdvance, showReports, scrimPlayback]);

  return null;
}
