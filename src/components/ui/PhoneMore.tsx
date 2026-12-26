"use client";

/**
 * Phone only (under 640px): reading matter under a screen people use, closed
 * until they ask for it. The text is always in the page's HTML and from 640px
 * up it is simply open, with no button.
 */

import { useId, useState, type ReactNode } from "react";
import { cx } from "@/lib/util";
import { ChevronRightIcon } from "./icons";

export function PhoneMore({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className="mt-1 flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink sm:hidden">
        {label}
        <ChevronRightIcon className={cx("size-4 transition-transform", open ? "-rotate-90" : "rotate-90")} />
      </button>
      <div id={id} className={cx(!open && "max-sm:hidden")}>{children}</div>
    </>
  );
}
