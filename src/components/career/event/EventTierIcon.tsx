"use client";

/**
 * One icon per event tier, and the two classes of event with their colours.
 * Worlds a trophy, a Major a star, a regional a flag, the qualifier crossed
 * swords, the community cups a shield; the Regional Cup's ties are crossed
 * swords too (pass the def's `club`).
 *
 * Official (blue): the circuit that leads to Worlds. Minor (amber): the
 * community cups, the invitationals and the region's own Cup and Series.
 */

import type { CareerEventDef, ClubEventKind, ClubEventRef, EventTier } from "@/engine/career/types";
import { FlagIcon, ShieldIcon, StarIcon, SwordsIcon, TrophyIcon } from "@/components/ui/icons";

export type EventClass = "official" | "minor";

const MINOR_CLUB_KINDS: readonly ClubEventKind[] = ["cup", "series", "seriesfin"];

export function eventClassOf(def: Pick<CareerEventDef, "tier"> & { club?: Pick<ClubEventRef, "kind"> }): EventClass {
  if (def.tier === "t2" || def.tier === "t3") return "minor";
  return def.club && MINOR_CLUB_KINDS.includes(def.club.kind) ? "minor" : "official";
}

/** `fill`: a day or a tile that wears the event. `mark`: a tick or a dot. `icon`: the icon on a neutral ground. `outline`: an event the club only watches. */
export const EVENT_CLASS_STYLE: Record<EventClass, { fill: string; mark: string; icon: string; outline: string }> = {
  official: { fill: "bg-blue text-white", mark: "bg-blue", icon: "text-blue-bright", outline: "border-blue-bright/40 text-blue-bright" },
  minor: { fill: "bg-[#6b4a0d] text-amber-200 ring-1 ring-inset ring-amber-300/40", mark: "bg-amber-300", icon: "text-amber-300", outline: "border-amber-300/30 text-amber-200" },
};

export function EventTierIcon({ tier, club, className }: { tier: EventTier; club?: Pick<ClubEventRef, "kind">; className?: string }) {
  if (club?.kind === "cup") return <SwordsIcon className={className} />;
  if (tier === "worlds") return <TrophyIcon className={className} />;
  if (tier === "major") return <StarIcon className={className} />;
  if (tier === "regional") return <FlagIcon className={className} />;
  if (tier === "qualifier") return <SwordsIcon className={className} />;
  return <ShieldIcon className={className} />;
}
