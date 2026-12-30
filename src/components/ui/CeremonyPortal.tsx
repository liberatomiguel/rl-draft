"use client";

import { useRef } from "react";
import { createPortal } from "react-dom";
import { useCopy } from "@/content/copy";
import { cx } from "@/lib/util";
import { useOverlayHold } from "@/store/overlayHoldStore";
import { useMounted } from "@/store/useMounted";
import { useDialogFocus, usePageScrollLock } from "./dialog";

/**
 * Shared full-screen ceremony overlay (v1.2.0): portaled onto <body> so the
 * `position: fixed` backdrop covers the viewport even though the results screen
 * animates with a transform (`rise-in`) that would otherwise re-anchor it. Locks
 * body scroll while open. Advances ONLY on user input — no auto-dismiss timers.
 *
 * rc.29: the keyboard continues like a tap (Escape / Enter — DRAFT-04) and the
 * focus starts inside; the scroll lock is the shared, shift-free one (DRAFT-06);
 * and while any ceremony is up it holds the login calendar and the cosmetic
 * unlock pop-ups, which open once the ceremonies are done (DRAFT-02).
 */
export function CeremonyPortal({
  onClick,
  ariaLabel,
  className,
  children,
}: {
  onClick: () => void;
  ariaLabel: string;
  className?: string;
  children: React.ReactNode;
}) {
  const mounted = useMounted();
  const rootRef = useRef<HTMLDivElement>(null);
  const R = useCopy().RESULTS_UI;
  useOverlayHold("ceremony", true);
  usePageScrollLock(mounted);
  useDialogFocus(rootRef, mounted, { onEscape: onClick, onEnter: onClick });
  if (!mounted) return null;
  return createPortal(
    <div
      ref={rootRef}
      tabIndex={-1}
      style={{ outline: "none" }}
      // Full-screen SCROLL container: tall ceremony content (e.g. the Legacy
      // unlock on a SHORT viewport) stays reachable and the "tap to continue"
      // hint is never clipped off-screen. Body scroll stays locked (intended) —
      // only this overlay scrolls; the inner min-h-full centers it when it fits.
      className={cx(
        "fixed inset-0 z-[60] cursor-pointer overflow-y-auto overscroll-contain backdrop-blur-sm",
        className,
      )}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <button type="button" onClick={event => { event.stopPropagation(); onClick(); }} aria-label={R.ceremonyContinue} className="fixed right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-lg bg-raised text-xl text-ink">→</button>
      <div className="flex min-h-full flex-col items-center justify-center gap-6 p-6">
        {children}
      </div>
    </div>,
    document.body,
  );
}
