"use client";

/** Player Career: the weeks ahead. "To the next event" makes them go by in place, one after the other, until something needs him. */

import { useEffect, useRef, useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { ahead } from "@/engine/player/days";
import type { PlayerSave, SkipStop } from "@/engine/player/types";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { TrophyIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { eventName } from "../shared";

/** How far it may go before it hands the career back, and how long a block stays on screen. */
const FAR = 8;
const BLOCK_MS = 260;
const SHOWN = 8;

export function Weeks({ C, s, open, busy, setBusy }: { C: PlayerCopy; s: PlayerSave; /** The routine can take the week. */ open: boolean; busy: boolean; setBusy: (v: boolean) => void }) {
  const D = C.DESK;
  const still = useMatchReducedMotion();
  const [gone, setGone] = useState<{ weeks: number; stop: SkipStop | null } | null>(null);
  const weeks = ahead(s, SHOWN);
  const run = useRef(0);
  useEffect(() => () => clearTimeout(run.current), []);

  // One block at a time, the same step the lead's button takes: the days fill in and the weeks move up.
  const step = (before: number) => {
    const r = playerActions.routine();
    const past = before + (r?.weeks ?? 0);
    const stop = r ? r.stop : "limit";
    if (stop || past >= FAR) {
      setGone({ weeks: past, stop: stop ?? "limit" });
      return setBusy(false);
    }
    setGone({ weeks: past, stop: null });
    run.current = window.setTimeout(() => step(past), BLOCK_MS);
  };
  const start = () => {
    if (still) return setGone(playerActions.skip(FAR) ?? null);
    setBusy(true);
    step(0);
  };
  const halt = () => {
    clearTimeout(run.current);
    setBusy(false);
  };
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="card-title">{D.ahead}</h2>
        <p role="status" className="min-w-0 flex-1 truncate text-[15px] text-sub">
          {!gone ? "" : [gone.weeks ? D.passing(gone.weeks) : "", gone.stop ? C.HOME.stop[gone.stop] : ""].filter(Boolean).join(gone.weeks && gone.stop ? ". " : "")}
        </p>
        {open ? (
          <span className="flex items-center gap-2">
            <Hint label={D.go}>{C.HOME.skipHint}</Hint>
            <Button size="sm" onClick={busy ? halt : start}>
              {busy ? D.stop : D.go}
            </Button>
          </span>
        ) : null}
      </div>
      <ol className="-mx-4 mt-4 flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-8 sm:overflow-visible sm:px-0">
        {weeks.map((w) => {
          const kind = w.mine ?? w.rlcs;
          const his = w.mine !== null;
          return (
            <li key={`${w.s}:${w.w}`} className={cx("rise-in min-w-[7.25rem] rounded-lg px-2.5 py-2 sm:min-w-0", w.now ? "picked" : "bg-white/[0.04]")}>
              <span className="flex items-center justify-between gap-1 text-[13px] tabular-nums leading-tight text-sub">
                <span className="truncate">{w.date.toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" })}</span>
                {w.rlcs ? <TrophyIcon className={cx("size-4 shrink-0", his && w.mine === w.rlcs ? "text-amber-300" : "text-faint")} /> : null}
              </span>
              <span className={cx("mt-1 line-clamp-2 min-h-[2.4em] text-[13px] font-semibold leading-[1.2]", his ? "text-ink" : "text-sub")}>{kind ? eventName(C, kind) : D.nothing}</span>
              <span className="mt-1 block min-h-[1.2em] truncate text-[13px] leading-[1.2] text-faint">{w.opens === "season" ? D.season : w.opens === "split" ? D.split(w.split!) : w.window ? D.window : w.now ? D.thisWeek : ""}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
