"use client";

/** Player Career: what he comes back to after leaving the career running. The figure that moved most leads with the night as a line; then his best game, the training, what it taught him and what was written about him. */

import { useEffect } from "react";
import { MECHS, PC_MECH, QUEUES, STATS, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { topMove } from "@/engine/player/competeView";
import { nightOf } from "@/engine/player/idle";
import { levelOfMech } from "@/engine/player/match";
import { programLevel } from "@/engine/player/programs";
import { wireOf } from "@/engine/player/wire";
import type { Attrs, IdleReport, PlayerSave } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageTitle } from "@/components/ui/PageTitle";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { CheckIcon, ChevronRightIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Dock, Ground } from "../compete/bits";
import { Nights } from "../compete/Nights";
import { Story, StoryLine } from "../home/Newsroom";
import { Delta, Gains, colorOf, compact, go, newsText, num, rankOf, rankText, signed } from "../shared";
import { BestGame } from "./BestGame";

const hours = (ms: number) => Math.max(1, Math.round(ms / 3_600_000));

function Emblem({ C, mmr, now }: { C: PlayerCopy; mmr: number; now?: boolean }) {
  const r = rankOf(mmr);
  return (
    <span className="flex flex-col items-center gap-2 text-center">
      <span className={cx("grid place-items-center rounded-2xl bg-[#0b1020]", now ? "size-24 sm:size-36" : "size-14 opacity-90 sm:size-20")}>
        <RankBadge rank={r.badge} variant={now ? "profile" : "menu"} size="lg" className={now ? "!size-20 sm:!size-32" : "!size-11 sm:!size-16"} />
      </span>
      <span className={cx("max-w-32 text-[13px] leading-tight", now && "font-semibold sm:text-[15px]")}>{rankText(C, r.index)}</span>
    </span>
  );
}

function AwayLead({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: IdleReport }) {
  const I = C.AWAY;
  const D = C.DEBRIEF;
  const top = topMove(r);
  const night = r.ranked ? nightOf(r.ranked.line) : null;
  const gone = r.ms > r.lived ? I.capped(hours(r.lived)) : "";
  const q: QueueId | null = top.k === "mmr" ? top.q : (r.ranked?.q ?? null);
  const moved = top.k === "mmr" && top.ranks[0] !== top.ranks[1];
  const facts = [night && night.up >= 3 ? I.up(night.up) : "", ...(night ? night.marks.slice(-1).map((m) => (m.to > m.from ? I.rankUp : I.rankDown)(rankText(C, m.to), m.no)) : [])].filter(Boolean);
  return (
    <Ground c={colorOf(s)} className="rise-in p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
        <div className="min-w-0 flex-1 basis-72">
          <p className="display text-[4.5rem] font-bold tabular-nums leading-[0.8] sm:text-[6rem]">{top.k === "mmr" ? signed(C, top.to - top.from) : signed(C, top.to - top.from, 2)}</p>
          <p className="display mt-3 text-2xl font-bold leading-tight sm:text-[2rem]">{top.k === "mmr" ? D.mmrNow(C.QUEUE[top.q], num(C, top.to)) : D.ovrNow(num(C, top.to, 1))}</p>
          {night ? (
            <p className="mt-2 text-[15px] leading-snug">
              {I.games(night.games)}: {I.record(night.won, night.lost)}.
            </p>
          ) : null}
          {gone ? <p className="mt-1 text-[15px] leading-snug">{gone}</p> : null}
        </div>
        {q ? (
          <div className="flex items-center gap-3 sm:gap-4">
            {moved ? (
              <>
                <Emblem C={C} mmr={r.before.q[q]} />
                <ChevronRightIcon aria-hidden className="size-6 shrink-0" />
              </>
            ) : null}
            <Emblem C={C} mmr={r.after.q[q]} now />
          </div>
        ) : null}
      </div>
      {r.ranked && r.ranked.line.length >= 3 ? (
        <div className="mt-5">
          <Nights C={C} line={r.ranked.line} label={I.line} height={104} />
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
            {facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </p>
        </div>
      ) : null}
    </Ground>
  );
}

/** What he trained: the time on each programme, what it gave and where it stands. */
function Trained({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: IdleReport }) {
  const I = C.AWAY;
  const list = [...r.train].sort((a, b) => b.min - a.min);
  const most = Math.max(...list.map((t) => t.min), 1);
  const total = list.reduce((a, t) => a + t.min, 0);
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-end justify-between gap-4">
        <h2 className="card-title">{I.train}</h2>
        <span className="display text-3xl font-bold tabular-nums leading-none text-ink">{I.minutes(Math.round(total))}</span>
      </div>
      <ul className="mt-3 divide-y divide-line">
        {list.map((t) => (
          <li key={t.p} className="py-3 last:pb-0">
            <div className="flex items-baseline justify-between gap-3">
              <span className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 text-[17px] font-semibold text-ink">
                {C.PROGRAM[t.p].n}
                {t.prog ? <Badge tone="gold">{I.level(t.prog)}</Badge> : <span className="text-[13px] font-normal text-sub">{I.level(programLevel(s, t.p))}</span>}
              </span>
              <span className="shrink-0 text-[15px] tabular-nums text-ink">{I.minutes(Math.round(t.min))}</span>
            </div>
            <ProgressBar value={t.min / most} tone="blue" className="mt-2 !h-1.5" label={C.PROGRAM[t.p].n} />
            <Gains C={C} g={t.g} className="mt-2 !text-[15px]" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** What it all left on him: his overall, each attribute it moved, the mechanics on the way. */
function Learned({ C, r }: { C: PlayerCopy; r: IdleReport }) {
  const I = C.AWAY;
  const g = STATS.map((k) => ({ k, v: r.after.attrs[k] - r.before.attrs[k], at: r.after.attrs[k] }))
    .filter((x) => Math.abs(x.v) >= 0.005)
    .sort((a, b) => b.v - a.v)
    .slice(0, 4);
  const top = Math.max(...g.map((x) => Math.abs(x.v)), 0.01);
  const ovr = r.after.ovr - r.before.ovr;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-end justify-between gap-4">
        <h2 className="card-title">{I.taught}</h2>
        {Math.abs(ovr) >= 0.005 ? (
          <span className="text-right text-[13px] text-sub">
            {C.UI.overall}{" "}
            <span className="display ml-1 text-3xl font-bold tabular-nums leading-none text-ink">{num(C, r.after.ovr, 1)}</span>{" "}
            <span className="ml-1 text-[15px] font-semibold">
              <Delta v={ovr} digits={2} />
            </span>
          </span>
        ) : null}
      </div>
      <ul className="mt-4 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
        {g.map((x) => (
          <li key={x.k}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="truncate text-[15px] text-ink">{C.ATTR[x.k]}</span>
              <span className="shrink-0 text-[15px] font-bold tabular-nums text-ink">
                <span className="mr-2 text-[13px] font-semibold">
                  <Delta v={x.v} digits={2} />
                </span>
                {Math.floor(x.at)}
              </span>
            </div>
            <ProgressBar value={Math.abs(x.v) / top} tone={x.v > 0 ? "good" : "orange"} className="mt-2 !h-1.5" label={C.ATTR[x.k]} />
          </li>
        ))}
      </ul>
      {r.mechs.length ? (
        <ul className="mt-5 grid gap-x-8 gap-y-3.5 border-t border-line pt-4 sm:grid-cols-2">
          {r.mechs.slice(0, 4).map((m) => {
            const { cost } = MECHS.find((x) => x.id === m.id)!;
            const lv = levelOfMech(m.to, cost);
            return (
              <li key={m.id}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[15px] text-ink">{C.MECH[m.id].n}</span>
                  <span className={cx("shrink-0 text-[13px]", m.level ? "font-semibold text-good" : "text-sub")}>{C.MECH_LEVEL[m.level ?? lv]}</span>
                </div>
                <ProgressBar value={lv >= PC_MECH.levels || m.level ? 1 : (m.to % cost) / cost} tone="gold" className="mt-2 !h-1.5" label={C.MECH[m.id].n} />
              </li>
            );
          })}
        </ul>
      ) : null}
    </section>
  );
}

/** Notes the page already says in a board of its own, or that say nothing here. */
const QUIET = new Set(["card", "asks", "mech", "goal", "meet"]);

/** What went on around him: goals, a new name in his list, his own headlines. */
function Around({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: IdleReport }) {
  const I = C.AWAY;
  const mine = new Set(r.news);
  const stories = wireOf(s).filter((x) => x.no !== undefined && x.id.startsWith("n:") && x.me && mine.has(x.no));
  const told = new Set(stories.map((x) => x.no));
  const notes = s.news.filter((n) => mine.has(n.id) && !told.has(n.id) && !QUIET.has(n.k)).slice(0, 4);
  const [lead, ...rest] = stories;
  const lines = [...r.goals.map((g) => ({ k: g, t: C.GOAL[g as keyof typeof C.GOAL], done: true })), ...(r.met ? [{ k: "met", t: I.met(r.met), done: false }] : []), ...notes.map((n) => ({ k: `n${n.id}`, t: newsText(C, n), done: false }))].filter((x) => x.t);
  const fans = r.after.fans - r.before.fans;
  if (!lead && !lines.length && !fans) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-end justify-between gap-4">
        <h2 className="card-title">{C.DEBRIEF.around}</h2>
        {fans ? (
          <span className="text-[15px] text-sub">
            {C.UI.fans} <span className="font-bold tabular-nums text-ink">{`${fans > 0 ? "+" : ""}${compact(C, fans)}`}</span>
          </span>
        ) : null}
      </div>
      {lead ? <Story C={C} x={lead} className="mt-3" /> : null}
      {lines.length || rest.length ? (
        <ul className="mt-2 divide-y divide-line">
          {lines.map((x) => (
            <li key={x.k} className="flex min-h-11 items-center gap-3 py-2 text-[15px] leading-snug text-ink">
              {x.done ? <CheckIcon className="size-5 shrink-0 text-good" /> : null}
              {x.t}
            </li>
          ))}
          {rest.slice(0, 2).map((x) => (
            <StoryLine key={x.id} C={C} x={x} fresh />
          ))}
        </ul>
      ) : null}
    </section>
  );
}

/** The queues that moved besides the one in the lead: only when he plays more than one. */
function OtherQueues({ C, r, but }: { C: PlayerCopy; r: IdleReport; but: QueueId | null }) {
  const list = QUEUES.filter((q) => q !== but && r.after.q[q] !== r.before.q[q]);
  if (!list.length) return null;
  return (
    <ul className="panel flex flex-wrap gap-x-10 gap-y-3 p-4 sm:px-5">
      {list.map((q) => (
        <li key={q} className="flex items-center gap-3">
          <RankBadge rank={rankOf(r.after.q[q]).badge} variant="menu" size="md" />
          <span>
            <span className="block text-[15px] font-semibold text-ink">
              {C.QUEUE[q]} <span className="tabular-nums">{num(C, r.after.q[q])}</span>
            </span>
            <span className="text-[15px] font-semibold">
              <Delta v={r.after.q[q] - r.before.q[q]} digits={0} />
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Away({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: IdleReport }) {
  useEffect(() => {
    sfx.unlock();
  }, []);
  const top = topMove(r);
  const learned = STATS.some((k: keyof Attrs) => Math.abs(r.after.attrs[k] - r.before.attrs[k]) >= 0.005) || r.mechs.length > 0;
  const on = () => {
    playerActions.closeIdle();
    go("home");
  };
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6">
      <PageTitle
        title={C.DEBRIEF.gone(hours(r.ms))}
        right={
          <Button variant="primary" autoFocus className="max-sm:hidden" onClick={on}>
            {C.AWAY.go}
          </Button>
        }
      />
      <AwayLead C={C} s={s} r={r} />
      <OtherQueues C={C} r={r} but={top.k === "mmr" ? top.q : (r.ranked?.q ?? null)} />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          {r.best ? <BestGame C={C} s={s} best={r.best} /> : null}
          {learned ? <Learned C={C} r={r} /> : null}
        </div>
        <div className="space-y-4">
          {r.train.length ? <Trained C={C} s={s} r={r} /> : null}
          <Around C={C} s={s} r={r} />
        </div>
      </div>
      <Dock c={colorOf(s)}>
        <button type="button" className="club-button w-full" onClick={on}>
          {C.AWAY.go}
        </button>
      </Dock>
    </div>
  );
}
