"use client";

import { useActiveInView } from "@/lib/useActiveInView";
import { cx } from "@/lib/util";

export interface TabItem<T extends string> {
  value: T;
  label: string;
  /** Only a count the player acts on (unread mail). */
  count?: number;
  mark?: React.ReactNode;
  disabled?: boolean;
}

/**
 * The one switch between views and filters of a screen. The picked one takes a
 * lighter ground; its weight and width never change. Keep the value in the URL
 * with `useUrlState`.
 */
export function Tabs<T extends string>({
  items,
  value,
  onChange,
  label,
  size = "md",
  full,
  className,
}: {
  items: readonly TabItem<T>[];
  value: T;
  onChange: (next: T) => void;
  label: string;
  size?: "sm" | "md";
  /** Equal shares of the row (two or three short views on a phone). */
  full?: boolean;
  className?: string;
}) {
  const strip = useActiveInView<HTMLDivElement>(value);
  return (
    <div
      ref={strip}
      role="tablist"
      aria-label={label}
      className={cx("flex max-w-full gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", full && "w-full", className)}
    >
      {items.map((t) => {
        const on = t.value === value;
        return (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={on}
            disabled={t.disabled}
            onClick={() => onChange(t.value)}
            className={cx(
              "flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-semibold transition-colors disabled:opacity-40",
              size === "sm" ? "min-h-11 px-3 text-[13px] sm:min-h-8" : "min-h-11 px-3.5 text-sm sm:min-h-9",
              full && "flex-1",
              on ? "bg-picked text-ink" : "text-sub hover:text-ink",
            )}
          >
            {t.label}
            {t.count ? <span className="tabular-nums text-faint">{t.count}</span> : null}
            {t.mark}
          </button>
        );
      })}
    </div>
  );
}
