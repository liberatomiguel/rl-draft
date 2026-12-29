"use client";

import { useRef } from "react";
import { createPortal } from "react-dom";
import { useCopy } from "@/content/copy";
import { cx } from "@/lib/util";
import { useMounted } from "@/store/useMounted";
import { useDialogFocus, usePageScrollLock } from "./dialog";

interface ModalProps {
  open: boolean;
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  onClose: () => void;
  wide?: boolean;
  className?: string;
  summary?: React.ReactNode;
  /** On a phone it stands at the bottom, by the thumb. */
  sheet?: boolean;
}

export function Modal({ open, title, children, actions, onClose, wide, className, summary, sheet }: ModalProps) {
  // Portal target — animated ancestors create transform containing blocks
  // that would re-anchor position:fixed, so the dialog must live on <body>.
  const host = useMounted() ? document.body : null;
  const shown = open && host !== null;
  const close = useCopy().NAV_UI.close;
  const panelRef = useRef<HTMLDivElement>(null);

  // rc.29 (DRAFT-06/07): the page keeps its place under the lock (no
  // scrollbar jump), the focus moves into the card, Tab stays inside it,
  // Escape closes it (topmost dialog only) and the focus returns to the opener.
  usePageScrollLock(shown);
  useDialogFocus(panelRef, shown, { onEscape: onClose });

  if (!shown) return null;

  return createPortal(
    <div
      className={cx("fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4", sheet && "max-md:items-end max-md:pb-[calc(0.75rem+env(safe-area-inset-bottom))]")}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Mouse / touch dismiss only: keyboards have Escape and the close button. */}
      <button
        aria-label={close}
        tabIndex={-1}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Card is a flex column capped at the viewport height: the header (with the
          close button) is pinned and never scrolls off-screen, and only the body
          scrolls when content is tall — this is the v1.4 fix for the close button
          rendering off the top of the screen on mobile. */}
      <div
        ref={panelRef}
        tabIndex={-1}
        style={{ outline: "none" }}
        className={cx(
          "panel-strong pop-in relative z-10 flex max-h-[calc(100dvh-1.5rem)] min-w-0 w-full flex-col p-4 sm:max-h-[calc(100dvh-2rem)] sm:p-6",
          wide ? "max-w-2xl" : "max-w-md",
          className,
        )}
      >
        <div className="mb-3 flex shrink-0 max-sm:mb-1.5 max-sm:items-center items-start justify-between gap-2">
          <h3 className="display text-lg font-bold uppercase tracking-wide text-ink">
            {title}
          </h3>
          <button
            onClick={onClose}
            aria-label={close}
            className="-mr-1 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-sub transition-colors hover:bg-white/10 hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {summary ? <div className="shrink-0">{summary}</div> : null}
        <div className="min-h-0 overflow-y-auto overscroll-contain text-sm leading-relaxed text-sub">{children}</div>
        {actions ? (
          <div className="mt-4 flex shrink-0 flex-wrap justify-end gap-2 max-sm:mt-3 max-sm:gap-1.5 max-sm:[&>*]:flex-auto max-sm:[&>button]:!px-3 max-sm:[&>button]:!text-sm sm:mt-6 sm:gap-3">{actions}</div>
        ) : null}
      </div>
    </div>,
    host,
  );
}
