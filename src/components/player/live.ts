"use client";

/** Player Career: the game on screen. Not saved: a reload plays the same game again (same seed, same calls). */

import { create } from "zustand";
import type { PriorityId } from "@/config/playerCareer";
import type { LiveGame } from "@/engine/player/types";

export interface LiveSlot {
  key: string;
  g: LiveGame;
  /** Ticks played on each priority: the most used one is what the opponents have seen. */
  used: Partial<Record<PriorityId, number>>;
  /** "3d": the game is settled and the viewer plays it out; `seen` once it has. */
  stage: "live" | "3d";
  seen: boolean;
}

export const useLive = create<{ slot: LiveSlot | null; speed: 1 | 2 | 4; view: "live" | "3d" }>(() => ({ slot: null, speed: 1, view: "live" }));
export const setLive = (slot: LiveSlot | null) => useLive.setState({ slot });
