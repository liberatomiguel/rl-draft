"use client";

/**
 * Player Career: a match told by its scoreboard and its clock, for the games that are not championships (PC56).
 * `Board` draws one; `ScoreRun` plays the games of a session one after the other and closes it by itself.
 */

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { PC_SCORE, PC_SCOUT, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { scoreMs } from "@/engine/player/idle";
import { bigGame } from "@/engine/player/session";
import { lobbyMmr, lobbyOf } from "@/engine/player/ranked";
import type { GameLine, PlayerSave, SessionGame } from "@/engine/player/types";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { RankBadge } from "@/components/ui/RankBadge";
import { ChevronRightIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { queuesText } from "./queues";
import { REGULATION, endOf } from "../match/script";
import { TeamMark, nextStep, num, RankBar, rankBadge, rankFull, rankOf, rankText, signed } from "../shared";

export interface Goal {
  t: number;
  s: 0 | 1;
  n: string;
}

export const goalsOf = (g: SessionGame): Goal[] => g.line.ev.flatMap((e) => (e.k === "goal" ? [{ t: e.t, s: e.s, n: g.sides[e.s].players[e.p]?.n ?? "" }] : []));

/** Seconds of the match at `ms` of real time: the five minutes first, then what overtime took. */
export function gameTime(ms: number, ot: boolean, end: number): number {
  if (ms <= PC_SCORE.gameMs || !ot) return Math.min(REGULATION, (ms / PC_SCORE.gameMs) * REGULATION);
  return REGULATION + Math.min(1, (ms - PC_SCORE.gameMs) / PC_SCORE.overtimeMs) * (end - REGULATION);
}

const clock = (at: number) => {
  const left = at <= REGULATION ? REGULATION - at : at - REGULATION;
  const v = at <= REGULATION ? Math.ceil(left) : Math.floor(left);
  return `${at > REGULATION ? "+" : ""}${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`;
};

/** The board: his side on the left, the clock in the middle, and who scored under each side. */
export function Board({ C, at, over, ot, goals, names, marks, subs, small }: { C: PlayerCopy; at: number; over?: boolean; ot: boolean; goals: readonly Goal[]; names: readonly [string, string]; marks?: readonly [ReactNode, ReactNode]; /** A line under each name: the rank of that side. */ subs?: readonly [string, string]; small?: boolean }) {
  const D = C.DAY;
  const seen = goals.filter((g) => g.t <= at);
  const score = [0, 1].map((k) => seen.filter((g) => g.s === k).length);
  const last = seen[seen.length - 1];
  const extra = ot && at > REGULATION;
  const side = (k: 0 | 1) => (
    <div className={cx("flex min-w-0 flex-1 items-center gap-3", k === 1 && "flex-row-reverse text-right")}>
      {marks ? <span className={cx("grid shrink-0 place-items-center rounded-lg bg-[#0b1020] max-sm:hidden", small ? "size-10" : "size-16")}>{marks[k]}</span> : null}
      <span className="min-w-0">
        <span className={cx("block truncate font-semibold", small ? "text-[13px]" : "text-[15px] sm:text-lg")}>{names[k]}</span>
        {subs ? <span className="block truncate text-[13px] sm:text-[15px]">{subs[k]}</span> : null}
      </span>
    </div>
  );
  return (
    <div>
      <div className="flex items-center gap-3 sm:gap-5">
        {side(0)}
        <div className="shrink-0 text-center">
          <div className={cx("display flex items-center justify-center gap-3 font-bold tabular-nums leading-[0.85]", small ? "text-[2.5rem]" : "text-[4rem] sm:text-[6rem]")}>
            {[0, 1].map((k) => (
              <span key={`${k}:${score[k]}`} className={cx("min-w-[0.6em]", score[k] > 0 && last?.s === k && "pop-in", k === 1 && "order-2")}>
                {score[k]}
              </span>
            ))}
            <span aria-hidden className={cx("order-1 rounded-full bg-current opacity-30", small ? "h-1 w-3" : "h-1.5 w-5")} />
          </div>
          <div className={cx("mt-1.5 font-semibold tabular-nums", small ? "text-[15px]" : "text-xl sm:text-2xl")}>{over ? D.final : extra ? `${D.ot} ${clock(at)}` : clock(at)}</div>
        </div>
        {side(1)}
      </div>
      <div className={cx("grid grid-cols-2 gap-x-6 leading-snug", small ? "mt-2 min-h-5 text-[13px]" : "mt-4 min-h-12 text-[15px]")}>
        {([0, 1] as const).map((k) => (
          <p key={k} className={cx("min-w-0", k === 1 && "text-right", small && "truncate")}>
            {seen
              .filter((g) => g.s === k)
              .map((g) => g.n)
              .filter((n, i, all) => all.indexOf(n) === i)
              .map((n) => {
                const v = seen.filter((g) => g.s === k && g.n === n).length;
                return v > 1 ? `${n} ${v}` : n;
              })
              .join(", ")}
          </p>
        ))}
      </div>
    </div>
  );
}

/** The six places of a night: what each game ended in, and the ones to come by their number. */
export function Slots({ C, games, total, live }: { C: PlayerCopy; games: readonly { line: GameLine; mmr?: number; q?: QueueId }[]; total: number; live: number }) {
  return (
    <ol className="grid grid-cols-6 gap-1.5">
      {Array.from({ length: total }, (_, i) => {
        const g = games[i];
        const won = g && g.line.score[0] > g.line.score[1];
        return (
          <li key={i} className={cx("club-day flex min-h-14 flex-col items-center justify-center rounded-lg px-1 text-center tabular-nums", g && "rise-in", won && "club-day-today", i === live && "club-picked")}>
            {g ? (
              <>
                <span className="text-[17px] font-bold leading-tight">{`${g.line.score[0]}:${g.line.score[1]}`}</span>
                {g.mmr === undefined ? null : <span className="text-[13px] font-semibold leading-tight">{g.q ? C.QUEUE[g.q] : signed(C, g.mmr)}</span>}
              </>
            ) : (
              <span className="text-[15px] font-semibold opacity-70">{i + 1}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

const TICK = 60;
const BREATH = 350;

/** A win here is a rank he has never had: he plays it, or lets it go by like the others. */
function Stake({ C, s, rank, q }: { C: PlayerCopy; s: PlayerSave; rank: number; q: QueueId }) {
  const now = rankOf(q, s.me.q[q].mmr).index;
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 rounded-xl bg-[#0b1020] p-4 text-ink sm:p-6">
      <div className="flex items-end gap-3 max-sm:w-full max-sm:justify-center sm:gap-4">
        {[now, rank].map((r, i) => (
          <Fragment key={i}>
            {i ? <ChevronRightIcon className="size-6 shrink-0 self-center text-sub" /> : null}
            <span className="flex w-24 flex-col items-center gap-2 text-center">
              <RankBadge rank={rankBadge(r)} variant="menu" size="sm" className={i ? "!size-20" : "!size-14 opacity-60"} />
              <span className={cx("text-[15px] leading-tight", i ? "font-semibold" : "text-sub")}>{rankText(C, r)}</span>
            </span>
          </Fragment>
        ))}
      </div>
      <div className="min-w-0 flex-1 basis-56 max-sm:text-center">
        <h2 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[2.5rem]">{C.EARLY.rankUp}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" autoFocus className="club-button max-sm:w-full" onClick={() => (sfx.start(), playerActions.stage(true))}>
            {C.EARLY.watch}
          </button>
          <button type="button" className="club-button club-button-quiet max-sm:w-full" onClick={() => (sfx.click(), playerActions.stage(false))}>
            {C.EARLY.result}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ScoreRun({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const x = s.session!;
  const still = useMatchReducedMotion();
  const speed = s.view.clock ?? 1;
  // A game settled before this board was on screen is not played twice.
  const [seen, setSeen] = useState(x.games.length);
  const [ms, setMs] = useState(0);
  const g = x.games[seen];
  const full = g ? scoreMs(g.line.ot) : 0;
  const over = Boolean(g) && ms >= full;
  const at = !g ? 0 : over ? Infinity : gameTime(ms, g.line.ot, endOf(g.line));
  const ended = seen >= x.total;
  // The game that would give him a rank he has never had waits for his word.
  const big = !g && !ended && s.view.pace.cup !== "none" ? bigGame(s) : null;
  const waits = big !== null;

  // The next game is settled when the last one leaves the board; after the last, the night closes.
  const asked = useRef(-1);
  useEffect(() => {
    if (g || waits) return;
    const t = setTimeout(
      () => {
        if (asked.current === seen) return;
        asked.current = seen;
        if (ended) playerActions.endSession();
        else playerActions.sessionGame();
      },
      ended ? BREATH * 3 : BREATH,
    );
    return () => clearTimeout(t);
  }, [g, seen, ended, waits]);

  useEffect(() => {
    if (!g) return;
    let from = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const step = Math.min(500, now - from) * speed;
      from = now;
      setMs((v) => v + step);
    }, TICK);
    return () => clearInterval(id);
  }, [g, speed]);
  const past = Boolean(g) && ms >= full + PC_SCORE.restMs * 0.6;
  useEffect(() => {
    if (!past) return;
    const t = setTimeout(() => {
      setSeen((v) => v + 1);
      setMs(0);
    }, 0);
    return () => clearTimeout(t);
  }, [past]);
  const goals = g ? goalsOf(g) : [];
  const shown = goals.filter((k) => k.t <= at).length;
  useEffect(() => {
    if (shown) (goals[shown - 1]?.s === 0 ? sfx.pick : sfx.click)();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one sound for each goal
  }, [shown, seen]);

  const done = x.games.slice(0, over ? seen + 1 : seen);
  const ranked = x.kind === "ranked";
  // In a search of more than one queue, the ladder on screen is the one of the game that is on.
  const q = (g ?? x.games[x.games.length - 1])?.q ?? x.q;
  const start = s.sessionFrom?.all?.[q] ?? s.sessionFrom?.mmr ?? s.me.q[q].mmr;
  const mmr = start + done.filter((k) => (k.q ?? x.q) === q).reduce((a, k) => a + (k.mmr ?? 0), 0);
  const r = rankOf(q, mmr);
  const step = nextStep(C, r, mmr);
  const org = x.org ? s.scene.orgs[x.org] : null;
  const wins = done.filter((k) => k.line.score[0] > k.line.score[1]).length;
  const sides = g?.sides ?? x.games[x.games.length - 1]?.sides;
  const nameOf = (k: 0 | 1) => (ranked ? (q === "1v1" ? (k === 0 ? s.me.name : (sides?.[1].players[0]?.n ?? D.opponents)) : k === 0 ? D.yourTeam : D.opponents) : (sides?.[k].n ?? (k === 0 ? (s.team?.name ?? s.me.name) : D.opponents)));
  // The rank each side came in with: what the game is worth comes from it.
  const mine = start + x.games.slice(0, seen).filter((k) => (k.q ?? x.q) === q).reduce((a, k) => a + (k.mmr ?? 0), 0);
  const ranks = [rankOf(q, mine), rankOf(q, lobbyMmr(q, mine, lobbyOf(s, x.key, Math.min(seen, x.games.length - 1) + 1)))] as const;
  const mark = (k: 0 | 1) => (ranked ? <RankBadge rank={ranks[k].badge} variant="menu" size="sm" className="!size-14" /> : <TeamMark id={sides?.[k].id ?? null} name={nameOf(k)} size="md" />);
  const rating = done.length ? done.reduce((a, k) => a + k.line.rating, 0) / done.length : 0;
  return (
    <div className="flex flex-col gap-5 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h1 className="display text-[1.75rem] font-bold uppercase leading-none sm:text-[2.25rem]">{ranked ? C.DESK.ranked(x.also ? queuesText(C, [x.q, ...x.also]) : C.QUEUE[x.q]) : C.SESSION.title[x.kind]}</h1>
        <p className="text-[15px] font-semibold tabular-nums">{D.record(wins, done.length - wins)}</p>
      </div>
      {big ? <Stake C={C} s={s} rank={big.rank} q={big.q} /> : <Board C={C} at={at} over={over} ot={g?.line.ot ?? false} goals={goals} names={[nameOf(0), nameOf(1)]} marks={[mark(0), mark(1)]} subs={ranked && g ? [rankFull(C, ranks[0]), rankFull(C, ranks[1])] : undefined} />}
      <Slots C={C} games={done} total={x.total} live={over || !g ? -1 : seen} />
      {ranked ? (
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
            <RankBadge key={r.id} rank={r.badge} variant="menu" size="sm" className={cx("!size-12", !still && "rise-in")} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="text-[15px] font-semibold">{x.also ? `${C.QUEUE[q]}, ` : ""}{rankFull(C, r)}</span>
              <span className="display text-2xl font-bold tabular-nums leading-none">
                {num(C, mmr)} <span className="text-base">{mmr === start ? "MMR" : signed(C, mmr - start)}</span>
              </span>
            </div>
            <RankBar C={C} r={r} ink className="mt-2" />
            <p className="mt-1.5 text-[13px]">{step ? D.toNext(step.v, step.to) : D.top}</p>
          </div>
        </div>
      ) : (
        <p className="text-[15px]">
          {org ? C.SESSION.tryoutNeed(num(C, PC_SCOUT.need, 1)) : x.up ? D.up : D.even}
          {done.length ? <span className="ml-4 font-semibold tabular-nums">{`${C.UI.rating} ${num(C, rating, 1)}`}</span> : null}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="club-button" onClick={() => playerActions.simSession()}>
          {D.skip}
        </button>
        <div role="radiogroup" aria-label={D.speed} className="flex gap-1.5">
          {PC_SCORE.speeds.map((v) => (
            <button key={v} type="button" role="radio" aria-checked={speed === v} onClick={() => (sfx.click(), playerActions.setView({ clock: v }))} className={cx("club-day min-h-12 min-w-12 rounded-lg px-3 text-[15px] font-semibold tabular-nums", speed === v && "club-picked")}>
              {`${v}×`}
            </button>
          ))}
        </div>
        {x.kind === "tryout" ? null : (
          <button type="button" className="club-button club-button-quiet sm:ml-auto" onClick={() => playerActions.endSession()}>
            {D.leave}
          </button>
        )}
      </div>
    </div>
  );
}

