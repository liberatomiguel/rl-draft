"use client";

/**
 * v2.3.11 (#400): the browser refused to write a save (full, or blocked). Shown
 * until a write goes through or the player closes it; closing it lasts until
 * the page is loaded again. A career can be taken out as a file from its saves
 * screen, which works from memory, so that is where the link goes.
 */

import { useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { AppLink } from "@/components/ui/AppLink";
import { CloseIcon } from "@/components/ui/icons";
import { useCopy } from "@/content/copy";
import { useSaveHealth } from "@/store/saveHealth";
import { useMounted } from "@/store/useMounted";

export function SaveFailedNotice() {
  const { NAV_UI } = useCopy();
  const mounted = useMounted();
  const pathname = usePathname();
  const failing = useSaveHealth((s) => s.failing);
  const [closed, setClosed] = useState(false);
  if (!mounted || closed || Object.keys(failing).length === 0) return null;
  return createPortal(
    <div
      className="pointer-events-none fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-2 z-[80] w-[min(24rem,calc(100vw-1rem))] sm:bottom-4 sm:left-4"
      role="alert"
    >
      <div className="panel-strong pointer-events-auto flex items-start gap-2 p-3">
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold text-ink">{NAV_UI.saveFailedTitle}</p>
          <p className="mt-1 text-sm text-sub">{NAV_UI.saveFailedText}</p>
          {failing.career && pathname !== "/career/saves" ? (
            <AppLink href="/career/saves" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-ink underline underline-offset-4 md:min-h-9">
              {NAV_UI.saveFailedExport}
            </AppLink>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setClosed(true)}
          aria-label={NAV_UI.saveFailedClose}
          className="-m-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xl text-sub hover:text-ink"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>
    </div>,
    document.body,
  );
}
