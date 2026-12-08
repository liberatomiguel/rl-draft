/**
 * Road to Worlds — TEST SUPPORT ONLY (rc.34): imported by test files, never
 * by the app (`careerDecisions.test.ts` checks it).
 *
 * rc.34's decision queue (UX-01a, `careerDecisions.ts`) holds the clock on
 * what rc.33's clock walked past: an accepted Community Cup's matchday
 * (walking past declined it), an incoming bid (it expired after its last
 * day) and the sponsor offers (they stood). A fresh invite holds nothing
 * (rc.34 review, Gate 3b): walked past its matchday, it is passed. Suites
 * written against rc.33's walk that test something else — the weekend, the
 * race, the money — answer those the way the walk did and then move through
 * the REAL `advanceDayFlow`: `walkPastForTests` before each step,
 * or `stepDayForTests` for both. The holds rc.33 already had (the insert, a
 * short squad's eve, an official matchday) are left alone. rc.36 (SUN-01):
 * the Saturday evening before the user's Sunday holds until Sunday is
 * started — the walk starts it with the default briefing (rc.35's clock
 * walked straight into Sunday; the next step is that day).
 */

import type { CareerSave } from "@/engine/career/types";
import { acknowledgeMoneyNoticeFlow, advanceDayFlow, declineBidFlow } from "./careerFlow";
import { clockHoldOf, declineSponsorOffersFlow, parkDecisionFlow, pendingDecisionsOf } from "./careerDecisions"; // rc4 F3: clockHoldOf
import { answerQuietByDefault, QUIET_KINDS } from "./decisionDefaults"; // rc.5 (R437)
import { recordSundayBriefingFlow } from "./careerSunday";

export function walkPastForTests(input: CareerSave): CareerSave {
  let save = input;
  for (const d of pendingDecisionsOf(input)) {
    if (!d.holds) continue;
    if (d.kind === "event") {
      const def = save.pendingEventDef;
      if (!save.activeEvent && def && def.day === save.clock.day && (def.tier === "t2" || def.tier === "t3")) {
        save = { ...save, pendingEventDef: null, unofficialOffer: null };
      }
    } else if (d.kind === "bid") {
      save = d.canWait ? parkDecisionFlow(save, d.id).save : declineBidFlow(save, d.id);
    } else if (d.kind === "sponsor") {
      save = d.canWait ? parkDecisionFlow(save, d.id).save : declineSponsorOffersFlow(save).save;
    } else if (d.kind === "notice") {
      // rc.34 (front H): the money modal's "OK".
      save = acknowledgeMoneyNoticeFlow(save, d.id);
    } else if (d.kind === "sunday") {
      // rc.36 (SUN-01): Sunday started with the default briefing (the clock move is the next step).
      save = recordSundayBriefingFlow(save).save;
    } else if (QUIET_KINDS.has(d.kind)) {
      // rc.5 (R437): a talk, a media offer or the post offer holds now: the old lapse's answer.
      save = answerQuietByDefault(save, d);
    }
  }
  return save;
}

// rc4 F3: the bound of the suites' `while (day < x) save = stepDayForTests(save)` walks. When a
// hold this walk does not answer stands (the board's season package, a club-era stop: a suite
// written for the flag-off game run with the staging flags), every call returns the same day and
// the walk spun forever, a synchronous loop no test timeout stops (07/12/2026: two vitest workers
// held the shared heavy-job lock for an hour). The clock standing still this many calls in a row
// throws instead, naming the hold. Pure inputs give the same output, so a call that did not move
// the clock 200 times will never move it.
const STUCK_CALLS = 200;
let stuckCalls = 0;

/** One day through the real clock, rc.33's walk-past answers first. */
export function stepDayForTests(save: CareerSave): CareerSave {
  const next = advanceDayFlow(walkPastForTests(save));
  const moved = next.clock.seasonIndex !== save.clock.seasonIndex || next.clock.day !== save.clock.day || next.phase !== save.phase;
  if (moved) {
    stuckCalls = 0;
    return next;
  }
  stuckCalls += 1;
  if (stuckCalls >= STUCK_CALLS) {
    stuckCalls = 0;
    const hold = clockHoldOf(next);
    throw new Error(
      `stepDayForTests: the clock stood still ${STUCK_CALLS} calls in a row (season ${next.clock.seasonIndex}, day ${next.clock.day}, phase ${next.phase})` +
        `${hold ? `, held by ${hold.kind} ${hold.id}` : ""}: a hold this walk does not answer (a staging flag on a flag-off suite?)`,
    );
  }
  return next;
}
