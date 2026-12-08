/**
 * rc.5 (R437, Miguel 07/12: "a simulação para, você só avança ao decidir"):
 * a locker-room talk, a media day offer and the post offer now hold the clock
 * like every other decision. The game never answers them for the player.
 * Only the bots, the hidden Pro host and the test clock do, here, with the
 * answer the old lapse gave: the talk's neutral answer, the offer declined, no post.
 */
import type { CareerSave } from "@/engine/career/types";
import { pendingDecisionsOf, type PendingDecision } from "./careerDecisions";
import { answerLockerTalkFlow } from "./lockerRoomFlow";
import { answerMediaOfferFlow } from "./mediaDaysFlow";
import { postToFeedFlow } from "./fanFeedFlow";

/** The kinds that used to lapse on their own and now wait for an answer. */
export const QUIET_KINDS = new Set<PendingDecision["kind"]>(["talk", "media", "post"]);

/** The old lapse's answer to one of them; the same save when it is not one, or it cannot be answered. */
export function answerQuietByDefault(save: CareerSave, d: PendingDecision): CareerSave {
  if (d.kind === "talk") {
    const talk = save.lockerRoom?.talks.find((t) => t.id === d.id);
    if (!talk) return save;
    const out = answerLockerTalkFlow(save, d.id, talk.neutral);
    return out.error ? save : out.save;
  }
  if (d.kind === "media") {
    const out = answerMediaOfferFlow(save, d.id, false);
    return out.error ? save : out.save;
  }
  if (d.kind === "post") return postToFeedFlow(save, "skip");
  return save;
}

/** Every waiting talk, media offer and post offer, given the old lapse's answer (bots and tests only). */
export function answerQuietDefaultsFlow(input: CareerSave): CareerSave {
  let save = input;
  for (const d of pendingDecisionsOf(input)) {
    if (d.holds && QUIET_KINDS.has(d.kind)) save = answerQuietByDefault(save, d);
  }
  return save;
}
