/**
 * rc4 F3 (R387, R388): every decision the manager owes also arrives in the
 * inbox, and its mail says whether it still waits.
 *
 * Miguel (07/12): "todas as decisões devem ser unificadas, devem aparecer como
 * decisão no card principal do HQ, mostrar as vantagens e desvantagens, e vir
 * como notificação no email". HQ's decision card (components/career/hub/
 * DecisionCard) is where a decision is answered; its mail is the notice, with
 * a way to open it in HQ.
 *
 * The career store calls `decisionMailAfter(prev, next)` once per write, after
 * the locker room's and the media days' hooks (marked `// rc4 F3`). It reads
 * the one queue (`pendingDecisionsOf`), so it needs nothing from the flows:
 *   - a decision of a notifying kind with no mail yet: the mail its own source
 *     delivered (a talk's, a media day's, a bid's, the sponsor's, the board's)
 *     is stamped with `params.decision = <id>`; a source that sends none (the
 *     weekly insert, an invite, the training proposal, the post, a short squad,
 *     the contract review) gets one mail of its own, `decision_<kind>`;
 *   - a stamped mail whose decision left the queue gets `params.decided`:
 *     "answered" when the clock did not move in that write (an answer never
 *     moves it), "lapsed" when it did (the day passed it by).
 * The mail's `params` are plain strings and numbers, so nothing is added to the
 * save's shape; an older inbox simply has no stamps (no "Reply needed" left
 * hanging on a bid answered weeks ago, which rc.9's per-key badge showed).
 *
 * Pure apart from the in-place write to `next` (like the other hooks); never
 * throws into gameplay.
 */

import { insertById } from "@/data/career/inserts";
import { deliverMail } from "@/engine/career/communications";
import type { CareerSave, MailItem } from "@/engine/career/types";
import { feeOffersOf, squadHoldFor, tradeProposalsOf } from "./careerFlow";
import { leavingAtRolloverOf, pendingDecisionsOf, sideTalkOfInvite, type DecisionKind, type PendingDecision } from "./careerDecisions";
import { pendingFeedPostOf } from "./fanFeedFlow";

/** The kinds that are a choice the manager owes (the rest are stops: a matchday, Sunday, the season review). */
export const NOTIFY_KINDS: ReadonlySet<DecisionKind> = new Set<DecisionKind>([
  "insert",
  "invite",
  "training",
  "bid",
  "sponsor",
  "board",
  "post",
  "talk",
  "media",
  "squadShort",
  "contractReview",
]);

/** The mail of a decision whose own source sends none. */
export const DECISION_MAIL_PREFIX = "decision_";

export type DecisionMailState = "waiting" | "answered" | "lapsed";

const BID_KEYS = new Set(["incomingBid", "blockbusterBid", "emergencyBid", "listingOffer", "listingCounter"]);
const TRADE_KEYS = new Set(["tradeAgreed", "tradeCountered"]);
/** rc4 integration: the agent's answer to the user's own fee offer (F4, careerFlow rollFeeOffers). */
const FEE_OFFER_KEYS = new Set(["feeOfferCountered", "feeOfferAgreed"]);
const SPONSOR_KEYS = new Set(["sponsorOffers", "sponsorDecision"]);

const abs = (seasonIndex: number, day: number): number => seasonIndex * 224 + day;

/** Recent enough to be the mail that announced a decision appearing now (a week). */
function recent(m: MailItem, save: CareerSave): boolean {
  return abs(save.clock.seasonIndex, save.clock.day) - abs(m.seasonIndex, m.day) <= 7;
}

/**
 * The mail the decision's own source delivered, when it sends one. Matched by
 * what the source puts in it: a talk's id, an offer's id, the player's name on
 * a recent bid. Never a mail already stamped for another decision.
 */
function sourceMailOf(save: CareerSave, d: PendingDecision): MailItem | null {
  const free = (m: MailItem) => m.params?.decision === undefined;
  const find = (test: (m: MailItem) => boolean) => save.mail.find((m) => free(m) && test(m)) ?? null;
  switch (d.kind) {
    case "talk":
      return find((m) => m.titleKey.startsWith("lockerTalk_") && m.params?.talkId === d.id);
    case "media":
      return find((m) => m.titleKey === "mediaOffer" && m.params?.offerId === d.id);
    case "bid": {
      // rc4 integration: an answered fee offer's mail is the agent's (countered or agreed), by his name.
      const fee = feeOffersOf(save).find((o) => o.id === d.id);
      if (fee) return find((m) => FEE_OFFER_KEYS.has(m.titleKey) && m.params?.player === fee.playerName && recent(m, save));
      const offer = save.pendingOffers.find((o) => o.id === d.id);
      if (offer) return find((m) => BID_KEYS.has(m.titleKey) && m.params?.player === offer.playerName && recent(m, save));
      const trade = tradeProposalsOf(save).find((p) => p.id === d.id);
      return trade ? find((m) => TRADE_KEYS.has(m.titleKey) && m.params?.take === trade.takeName && recent(m, save)) : null;
    }
    case "sponsor":
      return find((m) => (SPONSOR_KEYS.has(m.titleKey) || SPONSOR_KEYS.has(m.bodyKey ?? "")) && recent(m, save));
    case "board":
      return find((m) => m.fromKey === "board" && m.titleKey.startsWith("board") && recent(m, save));
    case "invite": {
      // R386: a 1v1 / 2v2 cup a player asked to play is one decision with its invite; his talk's mail announces it.
      const side = sideTalkOfInvite(save);
      return side ? find((m) => m.titleKey === "lockerTalk_side" && m.params?.talkId === side.id) : null;
    }
    default:
      return null;
  }
}

/** The params a decision's own mail carries: enough to title it after the decision is gone. */
function ownMailParams(save: CareerSave, d: PendingDecision): Record<string, string | number> | null {
  switch (d.kind) {
    case "insert": {
      const id = save.pendingInsert?.id;
      return id && insertById.has(id) ? { insert: id } : null;
    }
    case "invite":
      return save.unofficialOffer ? { event: save.unofficialOffer.name, eventDay: save.unofficialOffer.day } : null;
    case "training":
      return { coach: save.coach?.name ?? "" };
    case "post": {
      const offer = pendingFeedPostOf(save);
      return offer ? { event: offer.event, opponent: offer.opponentName, won: offer.won ? 1 : 0 } : null;
    }
    case "squadShort": {
      const def = squadHoldFor(save);
      return def ? { event: def.name, count: save.squad.length } : null;
    }
    case "contractReview":
      return { count: leavingAtRolloverOf(save).length };
    // A source that sends its own mail (talk, media, bid, sponsor, board): only stamped.
    default:
      return null;
  }
}

/** Where the mail opens the decision: HQ, with the decision brought into the card. */
export function decisionHrefOf(id: string): string {
  return `/career#decision=${encodeURIComponent(id)}`;
}

/** The decision that answers a talk: the talk itself, or the invite it was merged into (R386); null once answered. */
export function decisionIdForTalk(save: CareerSave, talkId: string): string | null {
  const queue = pendingDecisionsOf(save);
  if (sideTalkOfInvite(save)?.id === talkId) return queue.find((d) => d.kind === "invite")?.id ?? null;
  return queue.some((d) => d.id === talkId) ? talkId : null;
}

/** The decision a `#decision=<id>` hash names (HQ reads it to bring that one into the card), or null. */
export function decisionIdOfHash(hash: string): string | null {
  const m = /^#?decision=(.+)$/.exec(hash);
  if (!m) return null;
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return null;
  }
}

/**
 * The store's hook: stamp or deliver the mail of each new decision, and mark
 * the mail of each decision that left the queue. Mutates `next` (its `mail`,
 * its `seq` when a mail is delivered).
 */
export function decisionMailAfter(prev: CareerSave, next: CareerSave): void {
  if (prev === next || next.proHost || next.phase === "ended") return;
  try {
    const queue = pendingDecisionsOf(next);
    const ids = new Set(queue.map((d) => d.id));
    const moved = prev.clock.seasonIndex !== next.clock.seasonIndex || prev.clock.day !== next.clock.day;
    // A stamped mail whose decision is gone: answered (the clock stood still) or lapsed (the day passed it).
    // One back in the queue (an invite hidden while another event ran) waits again.
    let touched = false;
    const mail = next.mail.map((m) => {
      const id = m.params?.decision;
      if (id === undefined) return m;
      const decided = m.params?.decided;
      if (ids.has(String(id))) {
        if (decided === undefined) return m;
        touched = true;
        const { decided: _gone, ...rest } = m.params ?? {};
        void _gone;
        return { ...m, params: rest };
      }
      if (decided !== undefined) return m;
      touched = true;
      return { ...m, params: { ...m.params, decided: moved ? "lapsed" : "answered" } };
    });
    if (touched) next.mail = mail;
    const stamped = new Set(next.mail.map((m) => m.params?.decision).filter((x): x is string | number => x !== undefined).map(String));
    for (const d of queue) {
      if (!NOTIFY_KINDS.has(d.kind) || stamped.has(d.id)) continue;
      const source = sourceMailOf(next, d);
      if (source) {
        next.mail = next.mail.map((m) => (m === source ? { ...m, params: { ...(m.params ?? {}), decision: d.id } } : m));
        stamped.add(d.id);
        continue;
      }
      const params = ownMailParams(next, d);
      if (!params) continue;
      const sponsorAsk = d.kind === "insert" && insertById.get(String(params.insert))?.kind === "sponsor";
      next.mail = [...next.mail];
      deliverMail(next, {
        kind: d.kind === "contractReview" ? "contract" : sponsorAsk ? "sponsor" : "club",
        titleKey: `${DECISION_MAIL_PREFIX}${d.kind}`,
        bodyKey: `${DECISION_MAIL_PREFIX}${d.kind}`,
        params: { ...params, decision: d.id },
        fromKey: sponsorAsk ? "sponsor" : "staff",
        linkTo: decisionHrefOf(d.id),
      });
      stamped.add(d.id);
    }
  } catch (error) {
    console.error("[career] decision mail step failed; skipped", error);
  }
}

/** A mail's decision and where it stands, or null for a mail that carries none. */
export function mailDecisionOf(item: MailItem, waitingIds: ReadonlySet<string>): { id: string; state: DecisionMailState } | null {
  const id = item.params?.decision;
  if (id === undefined) return null;
  if (waitingIds.has(String(id))) return { id: String(id), state: "waiting" };
  return { id: String(id), state: item.params?.decided === "lapsed" ? "lapsed" : "answered" };
}

/** The ids of every decision still waiting (what the inbox reads once per render). */
export function waitingDecisionIdsOf(save: CareerSave): Set<string> {
  return new Set(pendingDecisionsOf(save).map((d) => d.id));
}
