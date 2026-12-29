"use client";

/** This week's scrims, newest first, with the week's record. The host shows it only when there are some. */

import type { CareerCopy } from "@/content/careerCopy";
import { weekOfDay } from "@/engine/career/calendar";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { OrgMark } from "@/components/career/OrgMark";

export function weekScrimsOf(save: CareerSave, playingId?: string) {
  return save.scrimLog.filter((e) => e.id !== playingId && e.seasonIndex === save.clock.seasonIndex && weekOfDay(e.day) === weekOfDay(save.clock.day));
}

export function WeeklyScrims({ save, entries, C, title }: { save: CareerSave; entries: ReturnType<typeof weekScrimsOf>; C: CareerCopy; title: string }) {
  const won = entries.filter((e) => e.won).length;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title mb-3 max-sm:mb-1 flex items-baseline justify-between gap-3">
        {title}
        <span className="text-base tabular-nums text-sub">{C.training.cycle.record(won, entries.length - won)}</span>
      </h2>
      <ul className="grid gap-2 max-sm:gap-0 max-sm:divide-y max-sm:divide-line">
        {entries.map((e) => (
          <li key={e.id} className="flex min-h-11 min-w-0 items-center gap-2.5 text-sm max-sm:min-h-9 sm:rounded-xl sm:border sm:border-line sm:bg-white/[0.03] sm:px-3">
            <OrgMark save={save} orgRef={e.oppRef} size="xs" className="shrink-0" />
            <span className="min-w-0 truncate text-ink">{e.oppName}</span>
            <span className={cx("display ml-auto shrink-0 text-base font-bold leading-none tabular-nums", e.won ? "text-good" : "text-bad")}>{C.training.cycle.record(e.scoreA, e.scoreB)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
