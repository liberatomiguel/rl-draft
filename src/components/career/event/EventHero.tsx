/** The head of an event's screens: its one headline on the club's field, then what the player does next. */

import type { ReactNode } from "react";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { ClubField } from "@/components/career/ClubField";

export function EventHero({ save, title, right, children, className }: { save: CareerSave; title: string; right?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <ClubField identity={save.identity} className={cx("rise-in", className)}>
      <div className="p-4 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="display min-w-0 text-balance text-[1.625rem] font-bold uppercase leading-[0.98] sm:text-[2.75rem] sm:leading-[0.95]">{title}</h1>
          {right}
        </div>
        {children}
      </div>
    </ClubField>
  );
}

/** Figures on the field, side by side: a value under its name. */
export function HeroFigures({ items }: { items: { key: string; label: string; value: ReactNode }[] }) {
  return (
    <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2 sm:mt-5 sm:gap-x-12 sm:gap-y-3">
      {items.map((i) => (
        <div key={i.key} className="min-w-0">
          <dt className="text-[13px] opacity-75 sm:text-sm">{i.label}</dt>
          <dd className="display text-xl font-bold leading-tight tabular-nums sm:mt-0.5 sm:text-3xl">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
