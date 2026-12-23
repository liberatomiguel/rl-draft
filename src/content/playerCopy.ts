"use client";

/**
 * Player Career copy access (the pattern of `careerCopy.ts`). Its dictionaries
 * are loaded only by `/player`. French reads the English text for now.
 */

import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { PLAYER_EN, type PlayerCopy } from "./copy.player.en";
import { PLAYER_PT } from "./copy.player.pt";

export type { PlayerCopy };

/** Reactive and mounted-gated: English on the first render, like the server's. */
export function usePlayerCopy(): PlayerCopy {
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  return mounted && lang === "pt" ? PLAYER_PT : PLAYER_EN;
}

export const getPlayerCopy = (): PlayerCopy => (typeof window !== "undefined" && useSettings.getState().lang === "pt" ? PLAYER_PT : PLAYER_EN);
