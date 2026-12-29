/**
 * The matchup of the event screens, cut like a broadcast score bug: the
 * player's side on the club's field, the other on a dark slab with its crest,
 * the score (or "vs") between them. The player's side is always on the left.
 */

import type { ReactNode } from "react";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { ClubField } from "@/components/career/ClubField";
import { OrgMark } from "@/components/career/OrgMark";
import { EventTeamButton } from "./EventRosters";

export interface BugSide {
  /** The org's ref ("user" for the player's club). */
  id: string;
  name: string;
  /** One figure or word under the name (the rating). */
  note?: ReactNode;
}

function Name({ side, align, compact }: { side: BugSide; align: "left" | "right"; compact?: boolean }) {
  // On a phone a long single word sets the size: a name never breaks inside a word.
  const long = side.name.split(/\s+/).some((word) => word.length > 9);
  return (
    <span className={cx("min-w-0 max-sm:w-full max-sm:text-center", align === "right" && "sm:text-right")}>
      <EventTeamButton teamId={side.id} name={side.name} className={cx("max-w-full max-sm:justify-center max-sm:!text-center", align === "right" && "sm:!text-right")}>
        <span className={cx("display line-clamp-3 font-bold uppercase leading-[1.1] [overflow-wrap:anywhere] sm:line-clamp-2 sm:text-[1.75rem] sm:leading-[1.05]", long ? "text-[10px] min-[360px]:text-xs" : "text-[13px] min-[360px]:text-sm")}>{side.name}</span>
      </EventTeamButton>
      {side.note !== undefined ? <span className={cx("display mt-1 block text-lg font-bold leading-none tabular-nums opacity-80 sm:text-xl", compact && "max-sm:text-[15px]")}>{side.note}</span> : null}
    </span>
  );
}

function Slab({ save, side, align, compact }: { save: CareerSave; side: BugSide; align: "left" | "right"; compact?: boolean }) {
  if (side.id === "user") {
    return (
      <ClubField
        identity={save.identity}
        className={cx("flex min-w-0 items-center justify-center !rounded-none px-1.5 sm:justify-start sm:px-7 sm:py-4", compact ? "pb-2 pt-10" : "pb-4 pt-16")}
        // On a phone the crest stands over the name, like the other side's.
        markClassName={cx("!inset-x-0 mx-auto sm:!-top-14 sm:!left-auto sm:!right-2 sm:size-64", compact ? "!top-2 size-7" : "!top-4 size-10")}
      >
        <Name side={side} align={align} compact={compact} />
      </ClubField>
    );
  }
  return (
    <div className={cx("flex min-w-0 flex-col items-center justify-center px-1.5 text-ink sm:justify-start sm:gap-5 sm:px-7 sm:py-4", compact ? "gap-1 py-2" : "gap-2 py-4", align === "right" ? "sm:flex-row-reverse" : "sm:flex-row")}>
      <OrgMark save={save} orgRef={side.id} size="lg" className={cx("shrink-0", compact ? "max-sm:!size-7" : "max-sm:!size-10")} />
      <Name side={side} align={align} compact={compact} />
    </div>
  );
}

export function ScoreBug({ save, left, right, children, className, compact }: { save: CareerSave; left: BugSide; right: BugSide | null; children: ReactNode; className?: string; /** Smaller on a phone, over a screen that is not about the score. */ compact?: boolean }) {
  return (
    <div className={cx("grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] overflow-clip rounded-xl bg-surface-strong sm:min-h-36", !compact && "min-h-28", className)}>
      <Slab save={save} side={left} align="left" compact={compact} />
      <div className="flex min-w-24 flex-col items-center justify-center px-2 py-3 text-center sm:min-w-56 sm:px-6">{children}</div>
      {right ? <Slab save={save} side={right} align="right" compact={compact} /> : <div />}
    </div>
  );
}

/** The bug's figure: the score, the losing side stepped back once it is over. */
export function BugScore({ score, over = false }: { score: readonly [number, number]; over?: boolean }) {
  const figure = (value: number, other: number, key: string) => (
    <span key={`${key}${value}`} className={cx("pop-in min-w-[1ch]", over && value < other ? "text-faint" : "text-ink")}>{value}</span>
  );
  return (
    <span className="display flex items-center justify-center gap-2 text-5xl font-bold leading-none tabular-nums sm:gap-4 sm:text-7xl">
      {figure(score[0], score[1], "a")}
      <span className="h-1 w-2.5 rounded-full bg-white/20 sm:w-4" aria-hidden />
      {figure(score[1], score[0], "b")}
    </span>
  );
}

/** A series' games as short bars under the score: one side from each end. */
export function SeriesPips({ left, right, target, label }: { left: number; right: number; target: number; label: string }) {
  const row = (wins: number, first: boolean) => (
    <span className={cx("flex gap-1", !first && "flex-row-reverse")}>
      {Array.from({ length: target }, (_, i) => (
        <span key={i} className={cx("h-1.5 w-4 rounded-full sm:w-5", i < wins ? "bg-ink" : "bg-white/15")} />
      ))}
    </span>
  );
  return (
    <span className="flex items-center gap-3" role="img" aria-label={label}>
      {row(left, true)}
      {row(right, false)}
    </span>
  );
}

export interface GameChip {
  /** Our side (the left one) first. */
  score: readonly [number, number];
  won: boolean;
  overtime: boolean;
}

/** The games one by one: a win in ink, a loss stepped back, the ones to come as their number. */
export function GameStrip({ games, slots, current, over = false, label, overtime }: { games: GameChip[]; slots: number; current?: number; /** The series is over: the games it never needed step back. */ over?: boolean; label: (n: number) => string; overtime: string }) {
  return (
    <ol className="flex flex-wrap justify-center gap-1 sm:gap-1.5">
      {Array.from({ length: slots }, (_, i) => {
        const g = games[i];
        return (
          <li key={i} title={g ? label(i + 1) : undefined} className={cx("display flex h-9 min-w-fit flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-md px-1 text-sm font-semibold tabular-nums sm:min-w-14 sm:flex-none sm:gap-1.5 sm:px-2", i === current ? "bg-picked text-ink" : "bg-white/[0.04]", over && !g && "opacity-40")}>
            {g ? (
              <span className={g.won ? "text-ink" : "text-faint"}>{g.score[0]}-{g.score[1]}</span>
            ) : (
              <span className={cx("text-[13px]", i === current ? "text-ink" : "text-faint")} aria-hidden="true">{label(i + 1)}</span>
            )}
            {g?.overtime ? <span className="text-[11px] text-sub">{overtime}</span> : null}
          </li>
        );
      })}
    </ol>
  );
}
