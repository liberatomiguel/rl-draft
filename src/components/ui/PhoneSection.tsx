"use client";

/**
 * Phone only (under 640px): a section of a reading page folded to its heading,
 * so the page opens as its own table of contents. The text is always in the
 * page's HTML, and from 640px up it is simply there, with no button.
 */

import { useId, useState, type ReactNode } from "react";
import { cx } from "@/lib/util";
import { ChevronRightIcon } from "./icons";

export function PhoneSection({ as: Heading = "h2", title, label, headingClassName, bodyClassName, startOpen = false, children }: { as?: "h2" | "h3"; title: ReactNode; /** The button's name, when the title is more than words. */ label: string; headingClassName?: string; bodyClassName?: string; startOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(startOpen);
  const id = useId();
  return (
    <>
      <Heading className={cx("relative max-sm:flex max-sm:min-h-11 max-sm:items-center max-sm:justify-between max-sm:gap-3", headingClassName)}>
        {title}
        <ChevronRightIcon className={cx("size-4 shrink-0 text-sub transition-transform sm:hidden", open ? "-rotate-90" : "rotate-90")} />
        <button type="button" aria-label={label} aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className="absolute inset-0 sm:hidden" />
      </Heading>
      <div id={id} className={cx(!open && "max-sm:hidden", bodyClassName)}>
        {children}
      </div>
    </>
  );
}
