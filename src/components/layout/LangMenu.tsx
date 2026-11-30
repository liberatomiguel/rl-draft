"use client";

/**
 * v2.2 FRENCH (docs/FRENCH-PLAN.md §3.5, DESIGN-DECISIONS #316): the phone's
 * language menu and the one-time "disponible en français" line.
 *
 * On a phone the header has one 44px language button. With two languages it
 * flipped; with three it opens a three-row menu. The menu renders through a
 * portal on <body> (a fixed element inside an animated ancestor loses its
 * viewport anchor, AGENTS.md pitfalls), anchored under the button.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FEATURES } from "@/config/balance";
import { useCopy, useUiLocale } from "@/content/copy";
import { LANGUAGE_NAMES, type UiLocale } from "@/lib/locale";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { firstBrowserLanguage, useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";

export function LangMenu({ langs, label }: { langs: readonly UiLocale[]; label: string }) {
  const set = useSettings((s) => s.set);
  const active = useUiLocale();
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<{ top: number; right: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!open || !button.current) return;
    const r = button.current.getBoundingClientRect();
    setAnchor({ top: r.bottom + 6, right: Math.max(8, window.innerWidth - r.right) });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLButtonElement>("[aria-checked='true']")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onResize = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, anchor]);

  const pick = (l: UiLocale) => {
    sfx.click();
    set("lang", l);
    setOpen(false);
    button.current?.focus();
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label={`${label}: ${LANGUAGE_NAMES[active]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          sfx.click();
          setOpen((o) => !o);
        }}
        className="display flex h-11 w-11 items-center justify-center rounded-lg text-xs font-bold uppercase tracking-[0.06em] text-sub transition-colors hover:bg-white/5 hover:text-ink md:hidden"
      >
        <span className="rounded-sm border border-line-strong px-1.5 py-1 leading-none">{active}</span>
      </button>
      {open && anchor
        ? createPortal(
            <>
              {/* A transparent layer: a tap anywhere else closes the menu. */}
              <div className="fixed inset-0 z-50" aria-hidden onClick={() => setOpen(false)} />
              <div
                ref={panel}
                role="menu"
                aria-label={label}
                style={{ top: anchor.top, right: anchor.right }}
                className="fixed z-50 min-w-44 overflow-hidden rounded-lg border border-line-strong bg-raised py-1 shadow-xl"
              >
                {langs.map((l) => (
                  <button
                    key={l}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active === l}
                    lang={l === "pt" ? "pt-BR" : l}
                    onClick={() => pick(l)}
                    className={cx(
                      "flex min-h-11 w-full items-center justify-between gap-4 px-4 text-left text-sm transition-colors",
                      active === l ? "text-orange-bright" : "text-ink hover:bg-white/5",
                    )}
                  >
                    <span>{LANGUAGE_NAMES[l]}</span>
                    <span className="display text-[11px] font-bold uppercase tracking-wider text-faint">{l}</span>
                  </button>
                ))}
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}

/**
 * The one-time line for a French browser that is on English (a saved choice
 * from before French existed, or a manual pick). Written in French in every
 * dictionary. Either answer hides it for good (`frenchOfferSeen`).
 */
export function FrenchOffer() {
  const mounted = useMounted();
  const lang = useSettings((s) => s.lang);
  const seen = useSettings((s) => s.frenchOfferSeen);
  const set = useSettings((s) => s.set);
  const { NAV_UI } = useCopy();
  if (!FEATURES.frenchLocale || !mounted || seen || lang !== "en") return null;
  if (!firstBrowserLanguage().startsWith("fr")) return null;
  return (
    <div className="border-b border-line bg-raised" lang="fr">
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
