"use client";

/**
 * v2.2 FRENCH (#316): the one-time line for a French browser that is on
 * English (a saved choice from before French existed, or a manual pick).
 * Written in French in every dictionary. Either answer hides it for good
 * (`frenchOfferSeen`). Its own chunk: `FrenchOfferGate` (LangMenu.tsx) loads
 * it only for the players it is for.
 */

import { useCopy } from "@/content/copy";
import { sfx } from "@/lib/sfx";
import { useSettings } from "@/store/settingsStore";

export default function FrenchOffer() {
  const set = useSettings((s) => s.set);
  const { NAV_UI } = useCopy();
  return (
    <div className="french-offer border-b border-line bg-raised" lang="fr">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2">
        <p className="min-w-0 flex-1 text-sm text-ink">{NAV_UI.frenchOffer}</p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              sfx.click();
              set("frenchOfferSeen", true);
              set("lang", "fr");
            }}
            className="display min-h-11 rounded-lg px-3 text-xs font-bold uppercase tracking-[0.06em] text-orange-bright transition-colors hover:bg-orange/10 md:min-h-9"
          >
            {NAV_UI.frenchOfferAction}
          </button>
          <button
            type="button"
            onClick={() => set("frenchOfferSeen", true)}
            className="display min-h-11 rounded-lg px-3 text-xs font-bold uppercase tracking-[0.06em] text-sub transition-colors hover:bg-white/5 hover:text-ink md:min-h-9"
          >
            {NAV_UI.frenchOfferDismiss}
          </button>
        </div>
      </div>
    </div>
  );
}
