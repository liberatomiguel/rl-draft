"use client";

/** The words of worlds, stories and eras (the pattern of `playerCopy.ts`): read by /career and /player only. */

import { useEffect, useSyncExternalStore } from "react";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { lazyDictionaries } from "./i18n/lazyDictionaries";
import { SAGA_EN, type SagaCopy } from "./saga/en";
import { SAGA_PT } from "./saga/pt";

export type { SagaCopy };

const DICTS = lazyDictionaries<SagaCopy>({ en: SAGA_EN, pt: SAGA_PT }, { fr: () => import("./saga/fr").then((m) => m.SAGA_FR) });

export function useSagaCopy(): SagaCopy {
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  useEffect(() => void DICTS.ensure(lang), [lang]);
  const read = () => DICTS.get(mounted ? lang : "en") ?? SAGA_EN;
  return useSyncExternalStore(DICTS.subscribe, read, read);
}
