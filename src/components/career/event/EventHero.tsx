/** The head of an event's screens: its one headline on the club's field, then what the player does next. */

import type { ReactNode } from "react";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { ClubField } from "@/components/career/ClubField";

export function EventHero({ save, title, right, children, className }: { save: CareerSave; title: string; right?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <ClubField identity={save.identity} className={cx("rise-in", className)}>
      <div className="px-4 pb-4 pt-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="display min-w-0 text-balance text-[2rem] font-bold uppercase leading-[0.95] sm:text-[2.75rem]">{title}</h1>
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
    <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3 sm:mt-5 sm:gap-x-12">
      {items.map((i) => (
        <div key={i.key} className="min-w-0">
          <dt className="text-sm opacity-75">{i.label}</dt>
          <dd className="display mt-0.5 text-2xl font-bold leading-tight tabular-nums sm:text-3xl">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
