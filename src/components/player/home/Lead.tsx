"use client";

/**
 * Player Career: the home's lead, on his colour. The one thing to do now, his car beside it, and the week he is in,
 * day by day. Everything he can press here moves the career (docs/PLAYER-CAREER.md).
 */

import type { CSSProperties, ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { weekDays, type DayCell, type WeekendView } from "@/engine/player/days";
import type { Block, PlayerSave } from "@/engine/player/types";
import { CheckIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { CarStage } from "../garage/CarStage";
import { blockFigure, blockName } from "../Result";
import { ActIcon, TeamMark, colorOf, eventName } from "../shared";

/** The teams of an event, as a row of crests on dark tiles (a crest keeps its own colours there). */
export function FieldRow({ teams, max = 8, size = "xs", className }: { teams: WeekendView["field"]; max?: number; size?: "xs" | "sm"; className?: string }) {
  if (!teams.length) return null;
  // His own always shows, wherever it is seeded.
  const mine = teams.findIndex((t) => t.me);
  const list = mine >= max ? [...teams.slice(0, max - 1), teams[mine]] : teams.slice(0, max);
  const more = teams.length - list.length;
  return (
    <span className={cx("flex flex-wrap items-center gap-1.5", className)}>
      {list.map((t) => (
        <span key={t.n} title={t.n} className={cx("grid place-items-center rounded-md bg-[#0b1020]", size === "xs" ? "size-7" : "size-9")}>
          <TeamMark id={t.id} name={t.n} size={size} />
        </span>
      ))}
      {more > 0 ? <span className="text-[13px] font-semibold tabular-nums">+{more}</span> : null}
    </span>
  );
}

function Days({ C, s, locked, on }: { C: PlayerCopy; s: PlayerSave; /** The routine cannot plan yet: what is ahead is his to choose. */ locked: boolean; /** What he has picked for the block he is in. */ on?: Block }) {
  const D = C.DESK;
  const { cells, weekend } = weekDays(s);
  const at = (step: number): DayCell[] => cells.filter((c) => c.step === step);
  return (
    // Four in a row only where the lead itself is wide enough: beside the rail and the boards, a small laptop leaves it narrow.
    <div className="@container">
      <ol className="grid grid-cols-2 gap-1.5 p-3 sm:p-4 @[40rem]:grid-cols-[2fr_2fr_1.6fr_2.4fr]" aria-label={C.HOME.week}>
        {[0, 1, 2, 3].map((step) => {
          const days = at(step);
          const c = days[0];
          const log = c.log;
          const now = c.state === "now";
          const plan = now && on ? on : locked ? null : (c.plan?.b ?? null);
          const fig = log ? blockFigure(C, log) : null;
          const name = step === 3 ? (weekend.kind ? eventName(C, weekend.kind) : D.free) : log ? blockName(C, log) : plan ? blockName(C, plan) : D.open;
          const act = log?.a ?? plan?.a;
          return (
            <li key={`${s.clock.w}:${step}`} aria-current={now ? "date" : undefined} className={cx("club-day min-w-0 rounded-lg px-3 py-2.5", now && "club-day-today")}>
              <span className="flex items-center justify-between gap-2 text-[13px] leading-tight">
                <span className="flex min-w-0 gap-3 tabular-nums">
                  {days.map((d) => (
                    <span key={d.day} className="whitespace-nowrap">
                      {D.days[d.day]} <span className="font-bold">{d.date.getUTCDate()}</span>
                    </span>
                  ))}
                </span>
                {c.state === "done" ? <CheckIcon className="size-4 shrink-0" /> : null}
              </span>
              <span className={cx("mt-1.5 flex min-w-0 items-center gap-2 text-[15px] font-semibold leading-tight", c.state === "next" && "opacity-80")}>
                {act ? <ActIcon a={act} className="size-4 shrink-0" /> : null}
                <span className="truncate">{name}</span>
              </span>
              {step === 3 && weekend.kind && weekend.field.length ? (
                <FieldRow teams={weekend.field} max={5} className="mt-1.5" />
              ) : (
                <span className="mt-0.5 block min-h-[1.2rem] truncate text-[13px] font-semibold leading-tight tabular-nums">{fig?.t ?? (!now && !locked && c.plan?.tired ? D.rests : "")}</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** His car, over the lead's ground. It stands beside the lead, not in it: the lead changes with every block and the car stays. */
export function LeadCar({ s }: { s: PlayerSave }) {
  return (
    <div className="lead-car pointer-events-none absolute inset-x-0 top-0 !mt-0 h-36 overflow-hidden rounded-t-2xl sm:h-60 lg:h-64">
      <CarStage s={s} className="!absolute inset-y-0 right-0 w-[78%] max-sm:right-[-14%] sm:w-[54%]" />
    </div>
  );
}

/** The blue of an RLCS weekend, the same as on the manager's matchday. */
const STAGE = { field: "#1f52e0", ink: "#ffffff", tone: "light" } as const;

/** `stage`: an RLCS event, on the broadcast's blue instead of his colour. */
export function Lead({ C, s, title, line, detail, actions, locked, on, stage }: { C: PlayerCopy; s: PlayerSave; title: ReactNode; line?: ReactNode; detail?: ReactNode; actions: ReactNode; locked: boolean; on?: Block; stage?: boolean }) {
  const c = stage ? STAGE : colorOf(s);
  return (
    <section className="club-field club-lead rounded-2xl" data-club-ink={c.tone} style={{ "--club": c.field, "--club-ink": c.ink } as CSSProperties}>
      <div className="flex min-h-60 flex-col justify-center px-4 pb-4 pt-5 max-sm:pt-36 sm:p-6 lg:min-h-64">
        <h1 className="display text-balance text-[2.25rem] font-bold uppercase leading-[0.95] sm:max-w-[56%] sm:text-[3rem]">{title}</h1>
        {detail ? <div className="mt-3 text-[15px] font-semibold sm:max-w-[56%]">{detail}</div> : null}
        {line ? <p className="mt-2.5 text-[15px] leading-snug sm:max-w-[50%]">{line}</p> : null}
        <div className="mt-5 flex flex-wrap items-center gap-2 sm:max-w-[56%]">{actions}</div>
      </div>
      <Days C={C} s={s} locked={locked} on={on} />
    </section>
  );
}
