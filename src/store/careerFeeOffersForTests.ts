/**
 * Road to Worlds — TEST SUPPORT ONLY (rc4 F4): imported by test files, never
 * by the app.
 *
 * rc4 (R397) ended the instant buy: a player under contract signs only on a
 * fee his org agreed to (`sendFeeOfferFlow`, answered days later). Suites
 * written against the instant buy that test something else (his terms, the
 * money, the squad, the clock) agree the fee first, at his asking price
 * unless told otherwise, as his org would on the answer's day, and then go
 * through the REAL `signPlayerFlow` / `signingPlanFor`. The agreed deal stands
 * until the window's close; outside a window it is already spent, so the
 * signing refuses for the window exactly as before.
 */

import { seasonModelOf, weekOfDay, windowCloseDayFor, windowIndexOf } from "@/engine/career/calendar";
import { playerViewById } from "@/engine/career/development";
import type { CareerSave, FeeOffer } from "@/engine/career/types";
import { feeAskOf } from "./careerFlow";

export function agreeFeeForTests(input: CareerSave, playerId: string, fee?: number): CareerSave {
  const ask = feeAskOf(input, playerId);
  const org = Object.values(input.world.orgs).find((o) => o.playerIds.includes(playerId));
  const view = playerViewById(playerId, { careerSeed: input.careerSeed, seasonIndex: input.clock.seasonIndex, world: input.world });
  if (ask === null || !org || !view) return input;
  const { seasonIndex, day } = input.clock;
  const model = seasonModelOf(input);
  const windowIdx = windowIndexOf(weekOfDay(day), model);
  const offer: FeeOffer = {
    id: `fee:test:${seasonIndex}:${day}:${playerId}`,
    playerId,
    playerName: view.name,
    orgRef: org.ref,
    fee: fee ?? ask,
    ask,
    seasonIndex,
    day,
    windowIdx: windowIdx ?? 0,
    answerDay: day,
    resolveDay: windowIdx === null ? day - 1 : windowCloseDayFor(windowIdx, model),
    status: "agreed",
  };
  return { ...input, feeOffers: [...(input.feeOffers ?? []).filter((o) => o.playerId !== playerId), offer] };
}
