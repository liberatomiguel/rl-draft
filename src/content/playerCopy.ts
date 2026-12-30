"use client";

/**
 * Player Career copy access (the pattern of `careerCopy.ts`). Its dictionaries
 * are loaded only by `/player`; French is a chunk of its own, in on demand.
 */

import { useEffect, useSyncExternalStore } from "react";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { PLAYER_EN, type PlayerCopy } from "./copy.player.en";
import { PLAYER_PT } from "./copy.player.pt";
import { lazyDictionaries } from "./i18n/lazyDictionaries";

export type { PlayerCopy };

const PLAYER_DICTS = lazyDictionaries<PlayerCopy>({ en: PLAYER_EN, pt: PLAYER_PT }, { fr: () => import("./copy.player.fr").then((m) => m.PLAYER_FR) });

/** Reactive and mounted-gated: English on the first render, like the server's, and until the French is in. */
export function usePlayerCopy(): PlayerCopy {
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  useEffect(() => void PLAYER_DICTS.ensure(lang), [lang]);
  const read = () => PLAYER_DICTS.get(mounted ? lang : "en") ?? PLAYER_EN;
  return useSyncExternalStore(PLAYER_DICTS.subscribe, read, read);
}
