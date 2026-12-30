"use client";

/** Player Career: a tournament drawn (PC132): the bracket from the first knockout round to the final, and the Swiss before it. */

import { Fragment, useEffect, useRef } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import type { EventRound, Pair, PlayerSave } from "@/engine/player/types";
import { cx } from "@/lib/util";
import { TeamMark } from "../shared";

export interface Drawn {
  teams: readonly { id: string; n: string }[];
  mine: number;
  rec: readonly (readonly number[])[];
  rounds: readonly { k: EventRound["k"]; pairs: readonly Pair[] }[];
}
const ORDER = ["r16", "qf", "sf", "final"] as const;
const PAIRS = { r16: 8, qf: 4, sf: 2, final: 1 } as const;

function Match({ C, d, p }: { C: PlayerCopy; d: Drawn; p?: Pair }) {
  const his = p !== undefined && (p.a === d.mine || p.b === d.mine) && d.mine >= 0;
  return (
    <div className={cx("w-full overflow-hidden rounded-lg", his ? "bg-picked" : "bg-white/[0.04]")}>
      {[0, 1].map((k) => {
        const i = p ? (k ? p.b : p.a) : -1;
        const t = d.teams[i];
        const won = p?.w ? p.w[k] > p.w[1 - k] : null;
        return (
          <div key={k} className={cx("flex h-9 items-center gap-2 px-2.5", k === 1 && "border-t border-line")}>
            {t ? <TeamMark id={t.id} name={t.n} size="xs" /> : <span className="size-5 shrink-0 rounded bg-white/[0.06]" />}
            <span className={cx("min-w-0 flex-1 truncate text-[13px] leading-none", !t || won === false ? "text-faint" : i === d.mine || won ? "font-semibold text-ink" : "text-sub")}>{t?.n ?? C.SHOW.open}</span>
            {p?.w ? <span className={cx("text-[15px] font-bold tabular-nums leading-none", won ? "text-ink" : "text-faint")}>{p.w[k]}</span> : null}
          </div>
        );
      })}
    </div>
  );
}

/** The knockout, from its first round to the final; what is not drawn yet waits empty. Null before it starts. */
export function Knockout({ C, d }: { C: PlayerCopy; d: Drawn }) {
  const box = useRef<HTMLDivElement>(null);
  const ko = d.rounds.filter((r) => r.k !== "swiss");
  const at = ko.length;
  // A phone opens on the round being played.
  useEffect(() => {
    const el = box.current;
    if (el) el.scrollLeft = ((el.scrollWidth - el.clientWidth) * Math.max(0, at - 1)) / Math.max(1, el.querySelectorAll("[data-round]").length - 1);
  }, [at]);
  if (!at) return null;
  const from = ORDER.indexOf(ko[0].k as (typeof ORDER)[number]);
  return (
    <div ref={box} className="overflow-x-auto">
      <div className="flex min-w-fit">
        {ORDER.slice(from).map((k, n) => {
          const r = ko.find((x) => x.k === k);
          return (
            <Fragment key={k}>
              {n ? (
                <div aria-hidden className="flex w-4 shrink-0 flex-col pt-7 sm:w-6">
                  {Array.from({ length: PAIRS[k] }, (_, i) => (
                    <span key={i} className="flex flex-1 flex-col">
                      <span className="flex-1" />
                      <span className="flex-[2] rounded-r-md border-y border-r border-line-strong" />
                      <span className="flex-1" />
                    </span>
                  ))}
                </div>
              ) : null}
              <div data-round className={cx("flex min-w-[10rem] flex-1 flex-col", k === "final" && "min-w-[11rem]")}>
                <h3 className={cx("h-7 text-[13px] leading-tight", r && ko.at(-1) === r ? "font-semibold text-ink" : "text-sub")}>{C.ROUND[k]}</h3>
                <ol aria-label={C.ROUND[k]} className="flex flex-1 flex-col">
                  {Array.from({ length: PAIRS[k] }, (_, i) => (
                    <li key={i} className="flex flex-1 items-center py-1">
                      <Match C={C} d={d} p={r?.pairs[i]} />
                    </li>
                  ))}
                </ol>
              </div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

/** Everybody's record in the Swiss, best first. */
export function Swiss({ d, wide }: { d: Drawn; wide?: boolean }) {
  return (
    <ol className={cx("gap-x-6", wide && "sm:columns-2")}>
      {d.teams
        .map((t, i) => ({ t, i, w: d.rec[i]?.[0] ?? 0, l: d.rec[i]?.[1] ?? 0 }))
        .sort((a, b) => b.w - a.w || a.l - b.l || a.i - b.i)
        .map(({ t, i, w, l }) => (
          <li key={t.id} className={cx("flex h-8 break-inside-avoid items-center gap-2.5 rounded-md px-1.5 text-[15px]", i === d.mine && "bg-picked")}>
            <TeamMark id={t.id} name={t.n} size="xs" />
            <span className={cx("min-w-0 flex-1 truncate", i === d.mine ? "font-semibold text-ink" : l >= 3 ? "text-faint" : "text-sub")}>{t.n}</span>
            <span className={cx("font-semibold tabular-nums", w >= 3 ? "text-good" : l >= 3 ? "text-bad" : "text-ink")}>{`${w}:${l}`}</span>
          </li>
        ))}
    </ol>
  );
}

/** The whole of it, for the report, the show and the calendar. */
export function Draw({ C, d, title, bare }: { C: PlayerCopy; d: Drawn; title?: string; /** Inside a window: no board of its own. */ bare?: boolean }) {
  const swiss = d.rounds.some((r) => r.k === "swiss");
  const ko = d.rounds.some((r) => r.k !== "swiss");
  return (
    <section aria-label={C.MATCH.bracket} className={cx("min-w-0 space-y-5", !bare && "panel p-4 sm:p-5")}>
      {ko ? (
        <div>
          {bare && !swiss ? null : <h2 className="card-title mb-3">{title ?? C.MATCH.bracket}</h2>}
          <Knockout C={C} d={d} />
        </div>
      ) : null}
      {swiss ? (
        <div className={cx(ko && "border-t border-line pt-4")}>
          <h2 className="card-title mb-2">{C.ROUND.swiss}</h2>
          <Swiss d={d} wide />
        </div>
      ) : null}
    </section>
  );
}

/** A show's teams as the marks take them: only a real org has a logo. */
export const drawnOf = (s: PlayerSave, d: Drawn): Drawn => ({ ...d, teams: d.teams.map((t) => ({ ...t, id: /^(duel|duo):/.test(t.id) || s.scene.orgs[t.id]?.real ? t.id : "" })) });
