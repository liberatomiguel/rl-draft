"use client";

/** The mail's list and the open letter: side by side on a desktop, one at a time on a phone. */

import { cx } from "@/lib/util";
import { useCareerCopy } from "@/content/careerCopy";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/icons";

export const LIST_FIRST = 10;
/** A phone shows one screen of letters first. */
export const LIST_FIRST_PHONE = 8;
export const LIST_STEP = 20;

/** Is the reading pane beside the list right now? Read once, when a view opens. */
export const paneBesideList = (): boolean => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

export function ReadingDesk({ list, reader, open, onBack, backLabel }: { list: React.ReactNode; reader: React.ReactNode; open: boolean; onBack: () => void; backLabel: string }) {
  return (
    <div className="grid items-start gap-4 lg:grid-cols-5">
      <section className={cx("panel min-w-0 p-2 lg:col-span-2", open && "max-lg:hidden")}>{list}</section>
      <section className={cx("min-w-0 lg:sticky lg:top-20 lg:col-span-3", !open && "max-lg:hidden")}>
        <button type="button" onClick={onBack} className="-ml-2 mb-1 flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-sub hover:text-ink lg:hidden">
          <ArrowLeftIcon className="size-4" />
          {backLabel}
        </button>
        {reader}
      </section>
    </div>
  );
}

export function ShowMore({ onClick }: { onClick: () => void }) {
  const C = useCareerCopy();
  return <Button full className="mt-2" onClick={onClick}>{C.common.showMore}</Button>;
}
