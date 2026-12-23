"use client";

/**
 * Road to Worlds — shared sub-components for the Hub + Calendar screens
 * (owned by the hub/calendar UI agent; other screens have their own namespaces).
 *
 * Thin skins over careerUi/copy: tier chips, the lastError banner, week-kind
 * labels and event-stakes helpers. Org marks live in the canonical
 * `@/components/career/OrgMark` (re-exported here for existing importers).
 * News/mail TEXT resolution lives in `news/newsText` — the old `newsTitleOf`
 * duplicate was removed with the v0.2 hub rebuild.
 */

import { CAREER_BOARD, CAREER_POINTS } from "@/config/balance";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { prizePoolPaidFor, prizeShapeOf, type BreachOutcome } from "@/engine/career/economy";
import { clubPrizePoolOf } from "@/components/career/clubEraUi";
import type {
  CareerDifficulty,
  CareerEventDef,
  EventTier,
  MailItem,
  NewsItem,
} from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { nextBreachOutcomeOf } from "@/store/careerFlow";
import { selectActiveSave, useCareerStore } from "@/store/careerStore";

// Canonical org-logo dispatcher (user crest / procedural filler / real logo).
export { OrgMark } from "@/components/career/OrgMark";

// ---------------------------------------------------------------------------
// HQ type scale (DESIGN.md): one focal title, board titles, quiet rail titles.
// ---------------------------------------------------------------------------

/** The title of whatever the day card is asking (an event, a bid, an invite). */
export const DECISION_TITLE = "display text-2xl uppercase leading-none text-ink sm:text-3xl";

// ---------------------------------------------------------------------------
// Tier chip
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// lastError → inline dismissible warning (nearest copy key; see report)
// ---------------------------------------------------------------------------

/** rc.6 (ORGMODE E2): the board's sign-off refusals on a capital project (null for any other key). */
export function boardRefusalText(C: CareerCopy, key: string): string | null {
  const A = C.board.approval;
  if (key === "boardApproval") return A.boardApproval(CAREER_BOARD.approval.capital);
  if (key === "boardFlagship") return A.boardFlagship(CAREER_BOARD.approval.flagship);
  if (key === "boardFrozen") return A.boardFrozen;
  return null;
}

export function errorTextFor(C: CareerCopy, key: string, nextBreach: BreachOutcome): string {
  const board = boardRefusalText(C, key);
  if (board) return board;
  // rc.3 (front C): the week's preparation and the Regional Series entry say why they were refused.
  if (key.startsWith("clubPrep:")) {
    const k = key.slice("clubPrep:".length);
    if (k === "funds") return nextBreach === "insolvent" ? C.finances.endsCareerWarning : C.clubPrep.errors.funds;
    return (C.clubPrep.errors as Record<string, string>)[k] ?? C.common.actionFailed;
  }
  if (key.startsWith("clubSeries:")) return C.clubEra.pyramid.entryErrors[key.slice("clubSeries:".length)] ?? C.common.actionFailed;
  switch (key) {
    case "windowClosed":
      return C.market.windowClosed;
    case "squadFull":
    case "alreadySigned":
      return C.squad.squadFull;
    // rc.33 review (ECO-08): by what the next breach does — the Backer's rescue or the end.
    case "funds":
      return nextBreach === "insolvent" ? C.finances.endsCareerWarning : C.finances.backerWarning;
    case "loanActive":
      return nextBreach === "insolvent" ? C.finances.insolvencyWarning : C.market.errors.loanActive;
    case "eventLocked":
      return C.event.lineupLocked;
    case "rosterLocked":
      return C.market.errors.rosterLocked;
    // RTW-05 (rc.33 review): no scrim with fewer than three players.
    case "squadShort":
      return C.market.errors.squadShort;
    // rc.34 (UX-01a / UX-06b): a decision still holds (the rollover), or "Later" on its last day.
    case "decisionPending":
      return C.squad.reviewHeld;
    case "cannotWait":
      return C.hub.lastDay;
    // v2.0 (P1): the action threw inside the game — the store left the save untouched (careerStore.guarded).
    case "actionFailed":
      return C.common.actionFailed;
    // v2.2 board front: the board's hiring freeze.
    case "boardFreeze":
      return C.board.boardFreezeError;
    default:
      // locked / maxed / used / none / unknown / invalid — no CAREER.errors.*
      // group exists yet; "Locked" is the least-wrong neutral fallback.
      return C.common.locked;
  }
}

export function ErrorBanner({ className }: { className?: string }) {
  const C = useCareerCopy();
  const lastError = useCareerStore((s) => s.lastError);
  const clearError = useCareerStore((s) => s.clearError);
  const save = useCareerStore(selectActiveSave);
  if (!lastError) return null;
  const nextBreach: BreachOutcome = save ? nextBreachOutcomeOf(save) : "rescue";
  return (
    <div
      role="alert"
      className={cx(
        "mb-4 flex items-center justify-between gap-3 rounded-lg border border-bad/40 bg-bad/10 px-3 py-2",
        className,
      )}
    >
      <span className="text-sm text-bad">{errorTextFor(C, lastError, nextBreach)}</span>
      <button
        type="button"
        onClick={clearError}
        aria-label={C.common.close}
        className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-bad transition-colors hover:bg-white/10 sm:min-h-8 sm:min-w-8"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Week-kind labels (agenda rows + the Hub's advance card share this)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Event stakes (display-side reads over the prize/points tables)
// ---------------------------------------------------------------------------

/**
 * The prize pool an event card advertises. rc.29 (CAR-08): the REAL paid
 * total (economy.prizePoolPaidFor — this season's growth, the difficulty, the
 * rounding), not the season-0 base pool: the qualifier lobby said $6k while
 * its payouts summed to $5.2k, and every pool lagged the ×1.12 season growth.
 */
export function prizePoolOf(
  def: Pick<CareerEventDef, "tier" | "format" | "seasonIndex"> & Partial<Pick<CareerEventDef, "layout" | "club">>,
  difficulty: CareerDifficulty,
): number {
  // Club era: a club event pays its own table (clubEventPrize); a league round pays at the table's end.
  if (def.club) return clubPrizePoolOf(def, difficulty) ?? 0;
  return prizePoolPaidFor(def.tier, prizeShapeOf(def), difficulty, def.seasonIndex);
}

/** Max Season Points on the line (champion row); null for unofficials/Worlds. */
export function maxPointsOf(tier: EventTier): number | null {
  if (tier === "regional") return CAREER_POINTS.regional.champion;
  if (tier === "major") return CAREER_POINTS.regional.champion * CAREER_POINTS.majorMultiplier;
  return null;
}

// ---------------------------------------------------------------------------
// Money params — the flow layer stores raw numbers for {fee}/{bonus}; the
// resolver templates print params verbatim, so format before resolving.
// ---------------------------------------------------------------------------

export function withMoneyParams<T extends NewsItem | MailItem>(item: T): T {
  const p = item.params;
  if (!p) return item;
  const fee = typeof p.fee === "number" ? formatMoney(p.fee, { compact: true }) : p.fee;
  const bonus = typeof p.bonus === "number" ? formatMoney(p.bonus, { compact: true }) : p.bonus;
  if (fee === p.fee && bonus === p.bonus) return item;
  return { ...item, params: { ...p, ...(fee !== undefined ? { fee } : {}), ...(bonus !== undefined ? { bonus } : {}) } };
}
