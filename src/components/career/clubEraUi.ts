/**
 * Club era (stage B): the screens' reads of a club season. Names come from
 * copy by the event's club ref (B1.7), never from the engine's English
 * `def.name`.
 */

import type { CareerCopy } from "@/content/careerCopy";
import { clubRefOfEventId } from "@/engine/career/calendar";
import type { ClubEventRef } from "@/engine/career/types";

/** A club event's name from copy (region, competition, Swiss group or round). */
export function clubEventNameOf(C: Pick<CareerCopy, "clubEra">, ref: ClubEventRef): string {
  return C.clubEra.eventName(ref.kind, ref.region ?? "", ref.phase ?? "", ref.group ?? 0, ref.round ?? 0);
}

/**
 * The name an event shows: from copy when it is a club event (its `club`
 * ref, or a club event id), else its own name.
 */
export function eventNameOf(
  C: Pick<CareerCopy, "clubEra">,
  ev: { name: string; id?: string; eventId?: string; club?: ClubEventRef } | null | undefined,
): string {
  if (!ev) return "";
  const ref = ev.club ?? clubRefOfEventId(ev.id ?? ev.eventId ?? "");
  return ref ? clubEventNameOf(C, ref) : ev.name;
}
