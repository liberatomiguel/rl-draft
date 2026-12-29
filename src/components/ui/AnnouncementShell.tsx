"use client";

import { useRef } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "@/components/ui/icons";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { cx } from "@/lib/util";
import { useMounted } from "@/store/useMounted";

/**
 * The announcement's own dialog: a picture to the edges, the story, one action.
 * Same portal, scroll lock and focus contract as ui/Modal; the backdrop keeps
 * Modal's exact classes so the lite-fx fallbacks still match.
 */
export function AnnouncementShell({ label, closeLabel, onClose, wide, hero, action, children }: { label: string; closeLabel: string; onClose: () => void; wide?: boolean; hero: React.ReactNode; action: React.ReactNode; children: React.ReactNode }) {
  const host = useMounted() ? document.body : null;
  const panelRef = useRef<HTMLDivElement>(null);
  usePageScrollLock(host !== null);
  useDialogFocus(panelRef, host !== null, { onEscape: onClose });
  if (!host) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={label}>
      <button aria-label={closeLabel} tabIndex={-1} className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div ref={panelRef} tabIndex={-1} style={{ outline: "none" }} className={cx("pop-in relative z-10 flex max-h-[calc(100dvh-2rem)] w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line-strong bg-panel-strong shadow-2xl", wide ? "max-w-2xl" : "max-w-md")}>
        <button type="button" aria-label={closeLabel} onClick={onClose} className="absolute right-2 top-2 z-10 flex size-11 items-center justify-center rounded-lg bg-black/45 text-white transition-colors hover:bg-black/65">
          <CloseIcon className="size-4" />
        </button>
        <div className="min-h-0 overflow-y-auto overscroll-contain">
          {hero}
          <div className={cx("px-5 py-5 empty:hidden", wide && "sm:px-8 sm:py-6")}>{children}</div>
        </div>
        <div className={cx("flex shrink-0 justify-end gap-2 border-t border-line px-5 py-3.5", wide && "sm:px-8")}>{action}</div>
      </div>
    </div>,
    host,
  );
}
