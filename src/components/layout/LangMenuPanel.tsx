"use client";

/**
 * v2.2 FRENCH (#316): the phone's three-row language menu. Its own chunk,
 * loaded when the header's language button is first tapped, so the shared
 * bundle only carries the button. Renders through a portal on <body> (a fixed
 * element inside an animated ancestor loses its viewport anchor, AGENTS.md).
 */

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { LANGUAGE_NAMES, type UiLocale } from "@/lib/locale";
import { cx } from "@/lib/util";

export default function LangMenuPanel({
  langs,
  active,
  label,
  anchor,
  onPick,
  onClose,
}: {
  langs: readonly UiLocale[];
  active: UiLocale;
  label: string;
  anchor: { top: number; right: number };
  onPick: (l: UiLocale) => void;
  onClose: (refocus: boolean) => void;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.querySelector<HTMLButtonElement>("[aria-checked='true']")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose(true);
    };
    const onResize = () => onClose(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [onClose]);

  return createPortal(
    <>
      {/* A transparent layer: a tap anywhere else closes the menu. */}
      <div className="fixed inset-0 z-50" aria-hidden onClick={() => onClose(false)} />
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
            onClick={() => onPick(l)}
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
  );
}
