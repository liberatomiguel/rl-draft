/**
 * v2.3 friends league: a bot's team, for a seat no friend took (and for an
 * organizer who wants to see the league before the friends are in).
 *
 * A bot drafts like every seat (the duel's draft on the league's rules: since
 * v2.3.5 its own boards of the seed's level), takes the card it rates best on a board most of the time (its
 * sharpness, its rating being the overall plus a taste of its own) and any card it can take otherwise, and spends no rerolls. Its
 * team is a function of the rules and its seat number.
 */

import { LEAGUE } from "@/config/balance";
import { coachById, playerCardById, specialCardById, subById } from "@/data";
import { createRng } from "@/lib/rng";
import { deriveSeed } from "../career/seeds";
import { finalOverall } from "../cardOverall";
import { openPlayerSlot, slotsForKind } from "../draft";
import { duelPick, duelTeamFromRoster, startDuelDraft } from "../duelDraft";
import type { DuelRules, DuelTeamCards } from "../duelRules";
import type { DraftOfferCard, DraftState, Roster, RosterSlotId } from "../types";

function slotFor(card: DraftOfferCard, roster: Roster): RosterSlotId | null {
  if (card.kind === "player") return openPlayerSlot(roster);
  return slotsForKind(card.kind).find((s) => !roster[s]) ?? null;
}

/** How much a bot wants a card: its overall as the draft shows it (orgs are taken last, at random). */
export function valueOf(card: DraftOfferCard): number {
  if (card.specialId) return specialCardById.get(card.specialId)?.overall ?? 0;
  if (card.kind === "player") {
    const c = playerCardById.get(card.refId);
    return c ? finalOverall(c) : 0;
  }
  if (card.kind === "coach") return coachById.get(card.refId)?.overall ?? 0;
  if (card.kind === "sub") return subById.get(card.refId)?.overall ?? 0;
  return 0;
}

/** The bot of seat `n` drafts its team on the rules. */
export function botTeam(rules: DuelRules, n: number): DuelTeamCards {
  const rng = createRng(deriveSeed(rules.seed >>> 0, `league:bot:${n}`));
  const [lo, hi] = LEAGUE.botSharpness;
  const sharpness = lo + (hi - lo) * rng.next();
  // Its own order of the boards, like every seat's (`DuelRules.order`).
  let d = startDuelDraft({ ...rules, order: `bot-${n}` });
  for (let guard = 0; !d.draft.complete && guard < 12; guard++) {
    const offer = d.draft.offer;
    if (!offer) break;
    const options = offer.cards.filter((c) => c.availability === "available" && slotFor(c, d.draft.roster));
    if (!options.length) break;
    // Each bot has its own taste: a few points up or down on every card it looks at, so bots on the
    // same boards do not all draft the same team.
    const taste = new Map(options.map((c) => [c, valueOf(c) + (rng.next() * 2 - 1) * LEAGUE.botTaste]));
    const sorted = [...options].sort((x, y) => taste.get(y)! - taste.get(x)!);
    const card = sorted[0].kind !== "org" && rng.chance(sharpness) ? sorted[0] : rng.pick(options);
    d = duelPick(d, card, slotFor(card, d.draft.roster)!);
  }
  return duelTeamFromRoster(d.draft.roster, rules.mode);
}

/**
 * The pick a friend's screen makes for them when the draft's clock runs out (Miguel, 18/12): the best card
 * the board offers for a slot still open. null when the board has nothing to take.
 */
export function bestPick(draft: DraftState): { card: DraftOfferCard; slot: RosterSlotId } | null {
  const options = (draft.offer?.cards ?? []).filter((c) => c.availability === "available" && slotFor(c, draft.roster));
  if (!options.length) return null;
  const card = [...options].sort((x, y) => valueOf(y) - valueOf(x))[0];
  return { card, slot: slotFor(card, draft.roster)! };
}
