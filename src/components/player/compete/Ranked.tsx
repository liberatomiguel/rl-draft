"use client";

/** Player Career: ranked. One queue on his colour, the one he plays most unless he picks another; its leaderboard and the people he met under it. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useState } from "react";
import { PC_TIME, QUEUES, STATS, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { boardPlace, worldBoard, type BoardRow } from "@/engine/player/board";
import { mainQueue } from "@/engine/player/competeView";
import { heldMmr, mmrOfLevel, queueShare } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { blockCost } from "@/engine/player/week";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { RankBadge } from "@/components/ui/RankBadge";
import { cx } from "@/lib/util";
import { colorOf, go, nextStep, num, RankBar, rankFull, rankOf, rankText, TeamMark, Tick, turn } from "../shared";
import { Ground, InkBar } from "./bits";
import { LeaveAt } from "../home/LiveDock";
import { lookAt, queuesOf, queuesText, searchRanked, toggleQueue } from "../home/queues";
import { Nights } from "./Nights";

/** The night is played on the home, where the scoreboard is. */
const sit = (s: PlayerSave, list: readonly QueueId[]) => {
  searchRanked(s, list);
  go("home");
};
/** Why he cannot queue now, or null. */
const lockOf = (s: PlayerSave): "out" | "weekend" | null => (s.me.out > 0 ? "out" : s.phase !== "week" || s.clock.step >= PC_TIME.steps - 1 ? "weekend" : null);

/** The three queues: the emblem he has in each, and the one on screen. */
function Queues({ C, s, q }: { C: PlayerCopy; s: PlayerSave; q: QueueId }) {
  return (
    <div role="tablist" aria-label={C.SESSION.queue} className="grid grid-cols-3 gap-1.5 p-3 sm:p-4">
      {QUEUES.map((x) => {
        const r = rankOf(x, s.me.q[x].mmr);
        return (
          <button key={x} type="button" role="tab" aria-selected={x === q} onClick={() => (lookAt(s, x), turn("compete", x))} className={cx("club-day flex min-h-14 min-w-0 items-center gap-2 rounded-lg px-2 py-2 text-left sm:gap-3 sm:px-3", x === q && "club-picked")}>
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#0b1020] max-[359px]:size-8">
              <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-9 max-[359px]:!size-7" />
            </span>
            <span className="min-w-0">
              <span className="display block text-xl font-bold leading-none max-[359px]:text-lg">{x}</span>
              <span className="mt-1 block truncate text-[13px] leading-tight tabular-nums max-sm:hidden">
                {rankFull(C, r)}
              </span>
              <span className="mt-1 block text-[13px] leading-tight tabular-nums sm:hidden">{num(C, s.me.q[x].mmr)}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** What the games of this queue teach, the most first, with where he is in each. */
function Grows({ C, s, q }: { C: PlayerCopy; s: PlayerSave; q: QueueId }) {
  const list = [...STATS].sort((a, b) => queueShare(q, b) - queueShare(q, a));
  const top = queueShare(q, list[0]);
  return (
    <div className="border-t border-[color-mix(in_srgb,var(--club-ink)_18%,transparent)] p-4 max-sm:py-3 sm:px-6 sm:py-5">
      <h3 className="text-[15px] font-semibold">{C.DAY.growsAt(C.QUEUE[q])}</h3>
      <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 max-sm:mt-2 max-sm:gap-y-2 sm:grid-cols-3 xl:grid-cols-6">
        {list.map((k) => (
          <li key={k} className="min-w-0">
            <span className="flex items-baseline justify-between gap-2 text-[13px]">
              <span className="min-w-0 truncate">{C.ATTR[k]}</span>
              <span className="font-semibold tabular-nums">{Math.floor(s.me.attrs[k])}</span>
            </span>
            <InkBar value={queueShare(q, k) / top} label={C.ATTR[k]} className="mt-1.5 !h-1.5" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function QueueLead({ C, s, q, only }: { C: PlayerCopy; s: PlayerSave; q: QueueId; /** A phone has the search and what the queue gives as two views. */ only: (own: "queue" | "growth") => string | undefined }) {
  const T = C.COMPETE;
  const A = C.ARENA;
  const m = s.me.q[q];
  const r = rankOf(q, m.mmr);
  const place = boardPlace(s, q);
  const lock = lockOf(s);
  const list = queuesOf(s);
  const step = nextStep(C, r, m.mmr);
  const next = r.next === null ? null : rankOf(q, r.next);
  const nights = m.trail.length >= 3;
  return (
    <Ground c={colorOf(s)} className="rise-in">
      <Queues C={C} s={s} q={q} />
      <div className={cx("grid gap-x-7 gap-y-5 px-4 pb-4 pt-1 max-sm:gap-y-3 sm:px-6 sm:pb-6 xl:grid-cols-[minmax(0,1fr)_17rem]", only("queue"))}>
        <div className="flex min-w-0 items-center gap-4 sm:gap-7">
          <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-[#0b1020] sm:size-40">
            <RankBadge rank={r.badge} variant="menu" size="lg" className="!size-16 sm:!size-36" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{rankText(C, r.index)}</h2>
            {r.sub ? <p className="mt-1.5 text-lg font-semibold leading-none sm:text-xl">{C.division(r.sub)}</p> : null}
            <p className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="display text-2xl font-bold tabular-nums leading-none sm:text-[2rem]">
                {num(C, m.mmr)} <span className="text-base font-semibold">MMR</span>
              </span>
              {place ? <span className="text-[15px] font-semibold">{C.DAY.place(place)}</span> : null}
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3">
          <div role="group" aria-label={C.DAY.pickQueues}>
            <p className="mb-1.5 text-[13px]">{C.DAY.pickQueues}</p>
            <div className="grid grid-cols-3 gap-1.5">
              {QUEUES.map((x) => (
                <button key={x} type="button" role="checkbox" aria-checked={list.includes(x)} onClick={() => toggleQueue(s, x)} className={cx("club-day flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 text-[15px] font-semibold", list.includes(x) && "club-picked")}>
                  <Tick on={list.includes(x)} ink />
                  {C.QUEUE[x]}
                </button>
              ))}
            </div>
          </div>
          {lock === "weekend" ? (
            <button type="button" className="club-button w-full" onClick={() => go("home")}>
              {A.toWeekend}
            </button>
          ) : (
            <button type="button" className="club-button w-full" disabled={lock !== null} onClick={() => sit(s, list)}>
              {A.play(queuesText(C, list))}
            </button>
          )}
          <LeaveAt C={C} s={s} what={list.length > 1 ? "all" : list[0]} onField className="w-full" />
          <p className="text-center text-[13px] leading-snug sm:max-xl:shrink-0">{lock ? A.lock[lock] : A.cost(Math.round(blockCost(s, { a: "ranked", q: list[0] })))}</p>
        </div>
        <div className="min-w-0 xl:col-span-2">
          <div className="flex items-center gap-3">
            <RankBar C={C} r={r} ink className="flex-1 !h-2.5" />
            {next ? (
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
                <RankBadge rank={next.badge} variant="menu" size="sm" className="!size-8" />
              </span>
            ) : null}
          </div>
          <p className="mt-2 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[15px]">
            <span className="font-semibold">{step ? T.toNext(step.v, step.to) : T.top}</span>
            <span className="flex flex-wrap gap-x-5 tabular-nums">
              <span>{m.w + m.l ? T.record(m.w, m.l) : T.noGames}</span>
              {Math.abs(m.streak) >= 3 ? <span className="font-semibold">{T.streak(m.streak)}</span> : null}
              {m.peak > m.mmr ? (
                <span>
                  {T.peak} {num(C, m.peak)}
                </span>
              ) : null}
            </span>
          </p>
        </div>
      </div>
      <div className={only("growth")}><Grows C={C} s={s} q={q} /></div>
      {nights ? (
        <div className={cx("border-t border-[color-mix(in_srgb,var(--club-ink)_18%,transparent)] p-4 sm:px-6 sm:py-5", only("growth"))}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[15px]">
            <h3 className="font-semibold">{A.nights(m.trail.length)}</h3>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="w-6 border-t-2 border-dashed border-current" />
              {A.level(num(C, Math.round(heldMmr(s, q) / 10) * 10))}
              <Hint label={A.heldLabel}>{T.heldHint}</Hint>
            </span>
          </div>
          <Nights C={C} q={q} line={m.trail} held={heldMmr(s, q)} label={A.nights(m.trail.length)} height={112} className="mr-1.5 mt-3" />
        </div>
      ) : null}
    </Ground>
  );
}

export function Contacts({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.COMPETE;
  if (!s.contacts.length) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title flex items-center gap-1.5">
        {T.contacts}
        <Hint label={T.contacts}>{T.contactsNote}</Hint>
      </h2>
      <ul className="mt-3 grid gap-x-6 gap-y-1 sm:max-lg:grid-cols-2">
        {s.contacts.map(({ p, q }) => {
          const r = rankOf(q, mmrOfLevel(q, p.o));
          return (
            <li key={p.id} className="flex min-h-14 items-center gap-3">
              <RankBadge rank={{ id: r.art, label: rankText(C, r.index) }} variant="menu" size="sm" />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                  <span className="truncate">{p.n}</span>
                  {p.c ? <CountryChip code={p.c} /> : null}
                </span>
                <span className="block truncate text-[13px] text-sub">{C.ARENA.met(q, C.ARCH[p.k].n)}</span>
              </span>
              <span className="display text-xl font-bold tabular-nums text-ink" title={C.UI.overall}>
                {Math.floor(p.o)}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const FIRST = 20;
/** Of those, the rows a phone opens with. */
const PHONE_FIRST = 10;

/** The hundred best of the world in this queue. The first twenty, all of them when he asks, and his own line when he is further down. */
function World({ C, s, q }: { C: PlayerCopy; s: PlayerSave; q: QueueId }) {
  const D = C.DAY;
  const [all, setAll] = useState(false);
  const { mmr } = s.me.q[q];
  const rows = worldBoard(s, q);
  const place = boardPlace(s, q);
  const top = all ? rows : rows.slice(0, FIRST);
  const near = !all && place && place > FIRST ? rows.slice(Math.max(FIRST, place - 2), place + 1) : [];
  const row = (x: BoardRow, i = 0) => (
    <li key={x.place} className={cx("flex min-h-10 break-inside-avoid items-center gap-3 rounded-md px-2 text-[15px]", x.me ? "bg-picked" : !all && i >= PHONE_FIRST && "max-sm:hidden")}>
      <span className={cx("display w-8 shrink-0 text-right text-lg font-bold tabular-nums leading-none", x.place <= 3 || x.me ? "text-ink" : "text-faint")}>{x.place}</span>
      <span className="grid size-7 shrink-0 place-items-center">{x.team ? <TeamMark id={x.team.id} name={x.team.n} size="sm" className="!size-7" /> : null}</span>
      <span className="min-w-0 flex-1 truncate">
        <span className={cx("font-semibold", x.me || x.place <= 3 ? "text-ink" : "text-sub")}>{x.n}</span>
        <span className="ml-2 text-[13px] text-faint">{x.team?.n ?? D.unsigned}</span>
      </span>
      <span className="shrink-0 font-semibold tabular-nums text-ink">{num(C, x.mmr)}</span>
    </li>
  );
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 className="card-title flex items-center gap-1.5">
          {D.world}, {C.QUEUE[q]}
          <Hint label={D.world}>{D.worldNote}</Hint>
        </h2>
        <Button size="sm" variant="ghost" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? D.worldLess : D.worldAll}
        </Button>
      </div>
      <ol className="mt-3 gap-x-8 lg:columns-2">{top.map((x, i) => row(x, i))}</ol>
      {near.length ? <ol className="mt-2 border-t border-line pt-2">{near.map((x) => row(x))}</ol> : null}
      {place ? null : (
        <div className="mt-3 flex items-center gap-3 border-t border-line px-2 pt-3">
          <RankBadge rank={rankOf(q, mmr).badge} variant="menu" size="sm" className="!size-9" />
          <p className="min-w-0 flex-1 text-[15px] leading-snug text-sub">
            <span className="font-semibold text-ink">{s.me.name}</span> {D.worldOut(num(C, (rows[rows.length - 1]?.mmr ?? 0) + 1))}
          </p>
          <span className="font-semibold tabular-nums text-ink">{num(C, mmr)}</span>
        </div>
      )}
    </section>
  );
}

export function Ranked({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const q = QUEUES.find((x) => x === view) ?? mainQueue(s);
  const parts = s.contacts.length ? (["queue", "growth", "top", "met"] as const) : (["queue", "growth", "top"] as const);
  const phone = usePhoneView(parts);
  return (
    <div className="space-y-4">
      <PhoneTabs label={C.NAV.page.ranked} value={phone.view} onChange={phone.setView} items={parts.map((x) => ({ value: x, label: C.PHONE[x] }))} />
      <div className={phone.only("queue", "growth")}><QueueLead C={C} s={s} q={q} only={phone.only} /></div>
      <div className={phone.only("top")}><World key={q} C={C} s={s} q={q} /></div>
      <div className={cx("empty:hidden", phone.only("met"))}><Contacts C={C} s={s} /></div>
    </div>
  );
}
