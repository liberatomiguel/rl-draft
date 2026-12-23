"use client";

/** Player Career: what is being played on screen. Not saved: a reload plays the same game again (same seed, same calls). */

import { create } from "zustand";
import type { ActivityId, MechId, PriorityId } from "@/config/playerCareer";
import type { SetPlan } from "@/engine/player/plays";
import type { LiveGame, PlayDone, StatKey } from "@/engine/player/types";

export interface LiveSlot {
  key: string;
  g: LiveGame;
  /** Ticks played on each priority: the most used one is what the opponents have seen. */
  used: Partial<Record<PriorityId, number>>;
  /** "3d": the game is settled and the viewer plays it out; `seen` once it has. */
  stage: "live" | "3d";
  seen: boolean;
  /** The key play just settled, said until the next moment. */
  flash?: PlayDone | null;
}

/** `keys`: he answers the key plays, or leaves them to instinct. */
export const useLive = create<{ slot: LiveSlot | null; speed: 1 | 2 | 4; view: "live" | "3d"; keys: boolean }>(() => ({ slot: null, speed: 1, view: "live", keys: true }));
export const setLive = (slot: LiveSlot | null) => useLive.setState({ slot });

/** Something he plays outside a match: it takes the screen until it is over. */
export type Session =
  | { k: "drill"; a: ActivityId; stat: StatKey; mech?: MechId }
  | { k: "set"; a: ActivityId; set: SetPlan }
  | { k: "tryout"; org: string; name: string; need: number; set: SetPlan }
  | { k: "duel"; set: SetPlan };

export const useSession = create<{ now: Session | null }>(() => ({ now: null }));
export const openSession = (now: Session | null) => useSession.setState({ now });
