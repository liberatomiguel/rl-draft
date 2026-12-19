"use client";

/**
 * v2.2 FRENCH (docs/FRENCH-PLAN.md §3.5, DESIGN-DECISIONS #316): the phone's
 * language button and the gate for the one-time "disponible en français" line.
 * Only these two light pieces sit on the shared path; the menu panel
 * (`LangMenuPanel`) and the line itself (`FrenchOffer`) are their own chunks,
 * loaded on the first tap / only for a French browser on English.
 */

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { FEATURES } from "@/config/balance";
import { useUiLocale } from "@/content/copy";
import { LANGUAGE_NAMES, type UiLocale } from "@/lib/locale";
import { sfx } from "@/lib/sfx";
import { firstBrowserLanguage, useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";

const LangMenuPanel = dynamic(() => import("./LangMenuPanel"), { ssr: false });
const FrenchOffer = dynamic(() => import("./FrenchOffer"), { ssr: false });

export function LangMenu({ langs, label }: { langs: readonly UiLocale[]; label: string }) {
  const set = useSettings((s) => s.set);
  const active = useUiLocale();
  const [anchor, setAnchor] = useState<{ top: number; right: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);

  const close = useCallback((refocus: boolean) => {
    setAnchor(null);
    if (refocus) button.current?.focus();
  }, []);

  const pick = (l: UiLocale) => {
    sfx.click();
    set("lang", l);
    close(true);
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label={`${label}: ${LANGUAGE_NAMES[active]}`}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        onClick={() => {
          sfx.click();
          if (anchor) return close(false);
          const r = button.current?.getBoundingClientRect();
          if (r) setAnchor({ top: r.bottom + 6, right: Math.max(8, window.innerWidth - r.right) });
        }}
        className="display flex h-11 w-11 items-center justify-center rounded-lg text-xs font-bold uppercase tracking-[0.06em] text-sub transition-colors hover:bg-white/5 hover:text-ink md:h-9 md:w-9 xl:hidden"
      >
        <span className="rounded-sm border border-line-strong px-1.5 py-1 leading-none">{active}</span>
      </button>
      {anchor ? <LangMenuPanel langs={langs} active={active} label={label} anchor={anchor} onPick={pick} onClose={close} /> : null}
    </>
  );
}

/** Renders the French line only for a French browser on English that has not answered it. */
export function FrenchOfferGate() {
  const mounted = useMounted();
  const lang = useSettings((s) => s.lang);
  const seen = useSettings((s) => s.frenchOfferSeen);
  if (!FEATURES.frenchLocale || !mounted || seen || lang !== "en") return null;
  if (!firstBrowserLanguage().startsWith("fr")) return null;
  return <FrenchOffer />;
}
