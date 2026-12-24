"use client";

/** Player Career: what happened. An event that ended, and the time he was away. Each is one page with one way on. */

import { useEffect } from "react";
import { QUEUES, STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { isCup } from "@/engine/player/events";
import type { EventReport, IdleReport, PlayerSave, StatKey } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageTitle } from "@/components/ui/PageTitle";
import { RankBadge } from "@/components/ui/RankBadge";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { blockFigure, blockName } from "./Result";
import { ActIcon, Delta, Fig, Gains, TeamMark, compact, eventName, go, newsText, num, rankOf, rankText } from "./shared";

export function EventReportPage({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: EventReport }) {
  const R = C.REPORT;
  const won = r.place === 1 && r.kind !== "qualifier";
  const good = won || Boolean(r.qualified);
  useEffect(() => {
    (good ? sfx.win : sfx.lose)();
  }, [good]);
  const head = r.kind === "qualifier" ? (r.qualified ? R.qualified : R.notQualified) : won ? R.champions : C.place(r.place);
  const on = () => {
    playerActions.closeReport();
    go("home");
  };
  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-4 sm:py-6">
      <PageTitle title={eventName(C, r.kind, r.split)} className="sm:!mb-4" />
      <section className="panel p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <TeamMark id={s.team?.org ?? null} name={r.team} size="lg" />
          <div className="min-w-0 flex-1">
            <div className={cx("display text-4xl font-bold leading-none sm:text-5xl", good ? "text-good" : "text-ink")}>{head}</div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[15px] text-sub">
              <span>{r.team}</span>
              {r.mvp ? <Badge tone="gold">{R.mvp}</Badge> : null}
              {won ? null : <span>{R.champion(r.champion)}</span>}
            </div>
          </div>
        </div>
        {r.played ? null : <p className="mt-4 text-[15px] text-sub">{R.bench}</p>}
        <div className="mt-6 grid gap-6 border-t border-line pt-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-10">
          {r.series.length ? (
            <div>
              <h2 className="card-title">{R.series}</h2>
              <ul className="mt-2 divide-y divide-line">
                {r.series.map((x) => (
                  <li key={x.key} className="flex items-center gap-3 py-2 text-[15px]">
                    <span className="w-24 shrink-0 truncate text-[13px] text-sub sm:w-32">{C.roundName(x.round, x.roundNo, C.ROUND[x.round])}</span>
                    <TeamMark id={x.oppId} name={x.opp} size="xs" />
                    <span className="min-w-0 flex-1 truncate text-ink">{x.opp}</span>
                    <span className="w-9 text-right tabular-nums text-sub" title={C.UI.rating}>
                      {num(C, x.rating, 1)}
                    </span>
                    <span className={cx("w-9 text-right font-bold tabular-nums", x.w[0] > x.w[1] ? "text-good" : "text-bad")}>{`${x.w[0]}:${x.w[1]}`}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
              {r.played ? <Fig label={C.UI.rating} value={num(C, r.rating, 1)} /> : null}
              {r.prize ? <Fig label={R.prize} value={formatMoney(r.prize)} tone="good" /> : null}
              {r.fans ? <Fig label={R.fans} value={`+${compact(C, r.fans)}`} /> : null}
              {r.points ? <Fig label={isCup(r.kind) ? C.COMPETE.prospect : R.points} value={`+${r.points}`} /> : null}
            </dl>
            {Object.keys(r.growth).length ? (
              <div className="mt-5">
                <h2 className="text-[15px] font-semibold text-ink">{R.growth}</h2>
                <Gains C={C} g={r.growth} className="mt-1.5" />
              </div>
            ) : null}
            {r.played ? <p className="mt-5 text-[15px] text-ink">{R.next(C.ATTR[r.next])}</p> : null}
          </div>
        </div>
        <div className="action-dock mt-6">
          <Button variant="primary" size="lg" autoFocus className="max-sm:w-full" onClick={on}>
            {R.on}
          </Button>
        </div>
      </section>
    </div>
  );
}

const QUIET = new Set(["card", "asks"]);

export function IdlePage({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: IdleReport }) {
  const I = C.IDLE;
  useEffect(() => {
    sfx.unlock();
  }, []);
  const { before: b, after: a } = r;
  const g = Object.fromEntries(STATS.map((k) => [k, a.attrs[k] - b.attrs[k]])) as Record<StatKey, number>;
  const news = s.news.filter((n) => r.news.includes(n.id) && !QUIET.has(n.k)).slice(0, 5);
  const fans = a.fans - b.fans;
  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-4 sm:py-6">
      <PageTitle title={I.title} className="sm:!mb-4" />
      <section className="panel p-4 sm:p-6">
        <p className="text-[17px] text-ink">
          {I.away(Math.max(1, Math.round(r.ms / 3_600_000)))}. {I.lived(r.blocks.length)}.
        </p>
        <div className="mt-5 flex flex-wrap items-end gap-x-10 gap-y-5">
          <Fig
            size="lg"
            label={C.UI.overall}
            value={
              <>
                {num(C, a.ovr, 1)}{" "}
                <span className="text-xl">
                  <Delta v={a.ovr - b.ovr} digits={2} />
                </span>
              </>
            }
          />
          {QUEUES.filter((q) => a.q[q] !== b.q[q]).map((q) => {
            const rank = rankOf(a.q[q]);
            return (
              <div key={q} className="flex items-center gap-3">
                <RankBadge rank={rank.badge} variant="menu" size="sm" />
                <Fig
                  label={`${C.QUEUE[q]}, ${rankText(C, rank.index)}`}
                  value={
                    <>
                      {num(C, a.q[q])}{" "}
                      <span className="text-base">
                        <Delta v={a.q[q] - b.q[q]} digits={0} />
                      </span>
                    </>
                  }
                />
              </div>
            );
          })}
          {fans ? <Fig label={C.UI.fans} value={`${fans > 0 ? "+" : ""}${compact(C, fans)}`} tone={fans > 0 ? "good" : "bad"} /> : null}
        </div>
        <Gains C={C} g={g} className="mt-4" />
        <ul className="mt-6 divide-y divide-line border-t border-line">
          {r.blocks.map((x, i) => {
            const fig = blockFigure(C, x);
            return (
              <li key={i} className="flex min-h-11 items-center gap-3 py-2 text-[15px]">
                <ActIcon a={x.a} className="size-4 shrink-0 text-faint" />
                <span className="min-w-0 flex-1 truncate text-ink">{blockName(C, x)}</span>
                {x.mech ? <span className="truncate text-sub max-sm:hidden">{x.level ? C.DONE.mech(C.MECH[x.mech].n, C.MECH_LEVEL[x.level]) : C.MECH[x.mech].n}</span> : null}
                {x.games ? <span className="tabular-nums text-sub">{C.DONE.record(x.wins ?? 0, x.games - (x.wins ?? 0))}</span> : null}
                <span className={cx("shrink-0 text-right font-semibold tabular-nums sm:w-44", fig.good ? "text-good" : "text-bad")}>{fig.t}</span>
              </li>
            );
          })}
        </ul>
        {news.length ? (
          <ul className="border-t border-line-strong pt-3">
            {news.map((n) => (
              <li key={n.id} className="py-1 text-[15px] leading-snug text-ink">
                {newsText(C, n)}
              </li>
            ))}
          </ul>
        ) : null}
        {r.out ? <p className="mt-4 text-[15px] text-sub">{I.out}</p> : null}
        <div className="action-dock mt-5">
          <Button
            variant="primary"
            size="lg"
            autoFocus
            className="max-sm:w-full"
            onClick={() => {
              playerActions.closeIdle();
              go("home");
            }}
          >
            {I.go}
          </Button>
        </div>
      </section>
    </div>
  );
}
