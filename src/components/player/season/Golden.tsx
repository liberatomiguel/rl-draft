"use client";

/** Player Career: the night of the Golden Boost (PC105). The ten best of the season called from the tenth up, and the winner on the colour of his club. */

import { useEffect, useState } from "react";
import { PC_GOLDEN } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import type { Nominee, PlayerSave } from "@/engine/player/types";
import { sfx } from "@/lib/sfx";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { cx } from "@/lib/util";
import { TeamMark, num } from "../shared";
import { teamColor } from "../profile/Career";
import { Field } from "../profile/Field";
import { whyOf } from "./why";

const STEP_MS = 650;
/** The breath before the first name is read. */
const HOLD_MS = 1500;
const WAITING = { field: "#26345f", ink: "#ffffff", tone: "light" } as const;

function Called({ C, n, place, open }: { C: PlayerCopy; n: Nominee; place: number; open: boolean }) {
  return (
    <li className={cx("flex min-h-12 min-w-0 items-center gap-3 rounded-lg px-2.5 py-1.5", open && n.me ? "club-day-today" : "club-day")}>
      <span className="display w-7 shrink-0 text-right text-xl font-bold tabular-nums leading-none">{place}</span>
      {open ? (
        <>
          <span className="rise-in grid size-9 shrink-0 place-items-center rounded-md bg-[#0b1020]">
            <TeamMark id={n.org} name={n.team} size="sm" />
          </span>
          <span className="rise-in min-w-0 flex-1">
            <span className="block truncate text-[15px] font-semibold leading-tight">{n.n}</span>
            <span className="block truncate text-[13px] leading-tight">{n.me ? C.UI.you : n.team}</span>
          </span>
          <span className="display shrink-0 text-lg font-bold tabular-nums leading-none">{num(C, n.pts)}</span>
        </>
      ) : null}
    </li>
  );
}

export function Golden({ C, s, top, onDone }: { C: PlayerCopy; s: PlayerSave; top: readonly Nominee[]; /** The winner is known: the rest of the night may show. */ onDone: () => void }) {
  const G = C.GOLDEN;
  const still = useOsReducedMotion();
  const stage = top.slice(0, PC_GOLDEN.stage);
  /** How many of them have been called, the last first. */
  const [called, setCalled] = useState(0);
  const at = still ? stage.length : called;
  const done = at >= stage.length;
  useEffect(() => {
    if (done) return onDone();
    const winner = called === stage.length - 1;
    const id = window.setTimeout(
      () => {
        if (winner) sfx.unlock();
        else sfx.click();
        setCalled(called + 1);
      },
      winner ? HOLD_MS : called === 0 ? HOLD_MS / 2 : STEP_MS,
    );
    return () => window.clearTimeout(id);
  }, [called, done, onDone, stage.length]);
  const w = stage[0];
  const place = top.findIndex((x) => x.me) + 1;
  const wins = (s.golden ?? []).filter((x) => x.me).length;
  return (
    <Field c={done ? teamColor(s, w.team, w.org) : WAITING} className="grid gap-5 p-4 sm:p-7 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center">
      <div className="min-w-0 max-lg:min-h-44">
        {done ? (
          <div className="rise-in">
            <p className="text-[17px] font-semibold">{C.AWARD.mvp}</p>
            <div className="mt-3 flex min-w-0 items-center gap-4 sm:gap-6">
              <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-[#0b1020] sm:size-36">
                <TeamMark id={w.org} name={w.team} size="lg" className="!size-16 sm:!size-28" />
              </span>
              <div className="min-w-0">
                <h2 className="display break-words text-[2.5rem] font-bold leading-[0.9] sm:text-[4.5rem]">{w.n}</h2>
                <p className="mt-2 text-[17px] font-semibold">{w.me ? G.times(wins) : w.team}</p>
              </div>
            </div>
            <dl className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
              {whyOf(C, w).map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[13px]">{k}</dt>
                  <dd className="display text-2xl font-bold tabular-nums leading-none">{v}</dd>
                </div>
              ))}
            </dl>
            {w.me ? null : <p className="mt-4 text-[15px]">{place ? G.came(place) : G.outside}</p>}
          </div>
        ) : (
          <>
            <h2 className="display text-balance text-[2.25rem] font-bold uppercase leading-[0.92] sm:text-[3.5rem]">{at === stage.length - 1 ? G.and : G.countdown}</h2>
            {at === stage.length - 1 ? null : <p className="mt-3 text-[15px]">{G.opening}</p>}
            <button type="button" className="club-button club-button-quiet mt-5" onClick={() => setCalled(stage.length)}>
              {G.skip}
            </button>
          </>
        )}
      </div>
      <ol aria-label={G.countdown} className={cx("flex min-w-0 flex-col gap-1.5", !done && "max-lg:flex-col-reverse")}>
        {stage.slice(1).map((n, i) => (
          <Called key={n.n} C={C} n={n} place={i + 2} open={i + 1 >= stage.length - at} />
        ))}
      </ol>
    </Field>
  );
}
