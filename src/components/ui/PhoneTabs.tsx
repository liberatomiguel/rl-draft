"use client";

/**
 * Phone only (under 640px): a long screen's boards as views, one at a time,
 * so each answers one question without a scroll through the others. The boards
 * stay mounted and nothing is removed; from 640px up every one shows and the
 * strip is off. The first view is the screen's job.
 */

import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { useUrlState } from "@/lib/urlState";
import { cx } from "@/lib/util";

export function usePhoneView<T extends string>(views: readonly T[], key = "part") {
  const [view, setView] = useUrlState<T>(key, views, views[0]);
  return {
    view,
    setView,
    /** The class of a board that belongs to these views. */
    only: (...own: T[]): string | undefined => (own.includes(view) ? undefined : "max-sm:hidden"),
  };
}

export function PhoneTabs<T extends string>({ items, value, onChange, label, className, keepScroll }: { items: readonly TabItem<T>[]; value: T; onChange: (next: T) => void; label: string; className?: string; /** The strip stands under something he is still looking at. */ keepScroll?: boolean }) {
  return (
    <Tabs
      items={items}
      value={value}
      onChange={(next) => {
        onChange(next);
        if (!keepScroll) window.scrollTo({ top: 0, behavior: "instant" });
      }}
      label={label}
      full
      className={cx("phone-strip mb-3 sm:hidden [&>button]:flex-auto [&>button]:px-1.5 max-[374px]:[&>button]:text-[13px]", className)}
    />
  );
}
