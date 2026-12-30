"use client";

/** Player Career: the best players of the world so far this season, and who won the Golden Boost before (PC108). */

import { useMemo, useState } from "react";
import { PC_GOLDEN } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { rlcsReady } from "@/engine/player/events";
import type { Nominee, PlayerSave } from "@/engine/player/types";
import { shortlistOf, worldBest } from "@/engine/player/vote";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { cx } from "@/lib/util";
import { TeamMark, num } from "../shared";
import { Crest } from "./bits";

const FIRST = 10;
const SHOWN_WINNERS = 6;

function Line({ C, n, place }: { C: PlayerCopy; n: Nominee; place: number }) {
  const lead = place <= 3 || n.me;
  return (
    <li className={cx("flex min-h-11 items-center gap-3 rounded-md px-2 text-[15px]", n.me && "bg-picked")}>
      <span className={cx("display w-8 shrink-0 text-right text-lg font-bold tabular-nums leading-none", lead ? "text-ink" : "text-faint")}>{place}</span>
      <TeamMark id={n.org} name={n.team} size="sm" className="shrink-0" />
      <span className="min-w-0 flex-1">
        <span className={cx("block truncate font-semibold leading-tight", lead ? "text-ink" : "text-sub")}>{n.n}</span>
        <span className="block truncate text-[13px] leading-tight text-sub">{n.team}</span>
      </span>
      <span className="w-12 shrink-0 text-right tabular-nums text-sub">{num(C, n.rating, 1)}</span>
      <span className="w-12 shrink-0 text-right font-bold tabular-nums text-ink">{num(C, n.pts)}</span>
    </li>
  );
}

export function WorldBest({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const G = C.GOLDEN;
  const [all, setAll] = useState(false);
  const { list, place, me } = useMemo(() => worldBest(s), [s]);
  const names = shortlistOf(s);
  const out = names !== null;
  const title = out ? G.nominees : G.best;
  // Once the nominees are out, the list is them.
  const shown = names ? list.slice(0, names.length) : all ? list : list.slice(0, FIRST);
  const past = s.golden ?? [];
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title flex items-center gap-1.5">
          {title}
          <Hint label={title}>{out ? G.nomineesHint : G.bestHint}</Hint>
        </h2>
        {out ? null : (
          <Button size="sm" variant="ghost" aria-expanded={all} onClick={() => setAll(!all)}>
            {all ? G.less : G.all}
          </Button>
        )}
      </div>
      <p className="text-[15px] text-sub">{place ? G.you(place) : rlcsReady(s) ? G.soon(PC_GOLDEN.games) : G.notIn}</p>
      <div aria-hidden className="mt-3 flex gap-3 px-2 text-[13px] text-sub">
        <span className="flex-1" />
        <span className="w-12 text-right">{C.UI.rating}</span>
        <span className="w-12 text-right">{C.SELF.review.points}</span>
      </div>
      <ol className="mt-1">
        {shown.map((n, i) => (
          <Line key={n.n} C={C} n={n} place={i + 1} />
        ))}
      </ol>
      {me && place && place > shown.length ? (
        <ol className="mt-1 border-t border-line pt-1">
          <Line C={C} n={me} place={place} />
        </ol>
      ) : null}
      {past.length ? (
        <>
          <h3 className="mt-5 border-t border-line pt-4 text-[15px] font-semibold text-ink">{G.winners}</h3>
          <ul className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {past.slice(0, SHOWN_WINNERS).map((w) => (
              <li key={w.s} className={cx("flex min-w-0 items-center gap-2 rounded-lg p-2.5", w.me ? "bg-picked" : "bg-white/[0.04]")}>
                <Crest t={{ id: w.org, n: w.team }} />
                <span className="min-w-0 text-[13px] leading-tight text-sub">
                  <span className="block truncate text-[15px] font-semibold text-ink">{w.n}</span>
                  {seasonLabel(w.s)}
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
