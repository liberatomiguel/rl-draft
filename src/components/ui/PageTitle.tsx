"use client";

import { AppLink } from "@/components/ui/AppLink";
import { useActiveInView } from "@/lib/useActiveInView";
import { cx } from "@/lib/util";

export interface PageSibling {
  href: string;
  label: string;
  active: boolean;
  /** A mark for something new on that page. */
  mark?: React.ReactNode;
}

/**
 * The title of a page on its paper slab, with its one control or figure on the right. Given
 * `siblings`, the title is also the way between them: same size, same weight,
 * the slab under the current one.
 */
export function PageTitle({
  title,
  siblings,
  right,
  className,
  label,
  inPhoneBar = false,
}: {
  title?: string;
  siblings?: PageSibling[];
  right?: React.ReactNode;
  className?: string;
  /** The name of the siblings' navigation, for assistive tech. */
  label?: string;
  /** A phone's top bar already names this page: under 640px only `right` stands here. */
  inPhoneBar?: boolean;
}) {
  return (
    <div className={cx("mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:mb-6", className, inPhoneBar && (right ? "max-sm:!mb-3" : "max-sm:hidden"))}>
      {siblings && siblings.length > 1 ? (
        <SiblingTitles siblings={siblings} label={label} />
      ) : (
        <h1 className={cx("page-title flex min-h-11 min-w-0 items-center", inPhoneBar && "max-sm:hidden")}><span className="title-slab">{title ?? siblings?.[0]?.label}</span></h1>
      )}
      {right ? <div className={cx("max-w-full sm:shrink-0", inPhoneBar && "max-sm:w-full")}>{right}</div> : null}
    </div>
  );
}

function SiblingTitles({ siblings, label }: { siblings: PageSibling[]; label?: string }) {
  const strip = useActiveInView<HTMLElement>(siblings.find((s) => s.active)?.href);
  return (
    <nav ref={strip} aria-label={label} className="-mx-3 min-w-0 max-w-[100vw] overflow-x-auto px-3 [scrollbar-width:none]">
      <ul className="flex items-center gap-5 sm:gap-7">
        {siblings.map((s) => (
          <li key={s.href} className="relative shrink-0">
            {s.active ? (
              <h1 className="page-title flex min-h-11 items-center whitespace-nowrap" aria-current="page"><span className="title-slab">{s.label}</span></h1>
            ) : (
              <AppLink href={s.href} className="page-title flex min-h-11 items-center whitespace-nowrap !text-faint/70 transition-colors hover:!text-ink">
                {s.label}
              </AppLink>
            )}
            {s.mark ? <span className="absolute -right-2.5 top-2">{s.mark}</span> : null}
          </li>
        ))}
      </ul>
    </nav>
  );
}
