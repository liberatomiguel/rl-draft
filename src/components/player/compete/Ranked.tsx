"use client";

/** Player Career: ranked. The queue he plays most leads, on his colour; the other two, the region's ladder and the people he met stand around it. */

import { useState } from "react";
import { PC_RANKED, PC_TIME, QUEUES, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { homeRegion, mainQueue, mmrOfLevel } from "@/engine/player/competeView";
import { boardPlace, heldMmr } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { blockCost } from "@/engine/player/week";
import { ladderOf, type BoardRow } from "@/engine/player/wire";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { Tabs } from "@/components/ui/Tabs";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { colorOf, go, num, rankOf, rankText, TeamMark } from "../shared";
import { Ground, InkBar } from "./bits";
import { Nights } from "./Nights";

const sit = (s: PlayerSave, q: QueueId) => {
  sfx.start();
  playerActions.sit("ranked", { q, games: s.plan.games });
};
/** Why he cannot queue now, or null. */
const lockOf = (s: PlayerSave): "out" | "weekend" | null => (s.me.out > 0 ? "out" : s.phase !== "week" || s.clock.step >= PC_TIME.steps - 1 ? "weekend" : null);

const heldText = (C: PlayerCopy, s: PlayerSave, q: QueueId) => C.COMPETE.held(Math.round(heldMmr(s, q) / 10) * 10);

function QueueLead({ C, s, q }: { C: PlayerCopy; s: PlayerSave; q: QueueId }) {
  const T = C.COMPETE;
  const A = C.ARENA;
  const m = s.me.q[q];
  const r = rankOf(m.mmr);
  const place = boardPlace(m.mmr);
  const lock = lockOf(s);
  const next = r.next === null ? null : rankOf(r.next);
  const cost = blockCost(s, { a: "ranked", q }, s.plan.games);
  return (
    <Ground c={colorOf(s)} className="rise-in">
      <div className="grid gap-x-7 gap-y-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="flex min-w-0 items-center gap-4 sm:gap-7">
          <span className="grid size-28 shrink-0 place-items-center rounded-2xl bg-[#0b1020] sm:size-44">
            <RankBadge rank={r.badge} variant="profile" size="lg" className="!size-24 sm:!size-40" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold">{A.main(q)}</p>
            <h1 className="display mt-1 text-balance text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{rankText(C, r.index)}</h1>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="display text-2xl font-bold tabular-nums leading-none sm:text-[2rem]">
                {num(C, m.mmr)} <span className="text-base font-semibold">MMR</span>
              </span>
              {place ? <span className="text-[15px] font-semibold">{T.board(place)}</span> : null}
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3">
          <div role="radiogroup" aria-label={C.SESSION.games} className="grid grid-cols-2 gap-1.5">
            {PC_RANKED.sessions.map((n) => (
              <button key={n} type="button" role="radio" aria-checked={s.plan.games === n} onClick={() => playerActions.set({ games: n })} className={cx("club-day min-h-11 rounded-lg px-3 text-[15px] font-semibold tabular-nums", s.plan.games === n && "club-day-today")}>
                {C.DESK.games(n)}
              </button>
            ))}
          </div>
          {lock === "weekend" ? (
            <button type="button" className="club-button w-full" onClick={() => go("home")}>
              {A.toWeekend}
            </button>
          ) : (
            <button type="button" className="club-button w-full" disabled={lock !== null} onClick={() => sit(s, q)}>
              {A.play(q)}
            </button>
          )}
          <p className="text-center text-[13px] leading-snug">{lock ? A.lock[lock] : A.cost(Math.round(cost), Math.round(s.me.energy))}</p>
        </div>
        <div className="min-w-0 lg:col-span-2">
          <div className="flex items-center gap-3">
            <InkBar value={r.progress} label={rankText(C, r.index)} className="flex-1" />
            {next ? (
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
                <RankBadge rank={next.badge} variant="menu" size="sm" className="!size-8" />
              </span>
            ) : null}
          </div>
          <p className="mt-2 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[15px]">
            <span className="font-semibold">{r.next === null ? T.top : T.toNext(Math.max(1, Math.ceil(r.next - m.mmr)), rankText(C, r.index + 1))}</span>
            <span className="flex flex-wrap gap-x-5 tabular-nums">
              <span>{m.w + m.l ? T.record(m.w, m.l) : T.noGames}</span>
              {Math.abs(m.streak) >= 3 ? <span className="font-semibold">{T.streak(m.streak)}</span> : null}
              <span>
                {T.peak} {num(C, m.peak)}
              </span>
            </span>
          </p>
        </div>
      </div>
      <div className="border-t border-[color-mix(in_srgb,var(--club-ink)_18%,transparent)] p-4 sm:px-6 sm:py-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[15px]">
          {m.trail.length >= 3 ? <h2 className="font-semibold">{A.nights(m.trail.length)}</h2> : null}
          <span className="flex items-center gap-1.5">
            {m.trail.length >= 3 ? <span aria-hidden className="w-6 border-t-2 border-dashed border-current" /> : null}
            {heldText(C, s, q)}
            <Hint label={A.heldLabel}>{T.heldHint}</Hint>
          </span>
        </div>
        <Nights C={C} line={m.trail} held={heldMmr(s, q)} label={A.nights(m.trail.length)} className="mr-1.5 mt-3" />
      </div>
    </Ground>
  );
}

function QueueSide({ C, s, q }: { C: PlayerCopy; s: PlayerSave; q: QueueId }) {
  const T = C.COMPETE;
  const m = s.me.q[q];
  const r = rankOf(m.mmr);
  const place = boardPlace(m.mmr);
  return (
    <li className="flex min-w-0 flex-col p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <RankBadge rank={r.badge} variant="menu" size="md" className="-ml-1" />
        <div className="min-w-0">
          <h3 className="display text-xl font-bold leading-none text-ink">{q}</h3>
          <p className="mt-1 text-[15px] leading-tight text-ink">{rankText(C, r.index)}</p>
          <p className="mt-0.5 text-[13px] tabular-nums text-sub">{place ? T.board(place) : `${num(C, m.mmr)} MMR`}</p>
        </div>
      </div>
      <ProgressBar value={r.progress} tone="blue" className="mt-4 !h-1.5" label={rankText(C, r.index)} />
      <p className="mt-2 text-[13px] text-sub">{r.next === null ? T.top : T.toNext(Math.max(1, Math.ceil(r.next - m.mmr)), rankText(C, r.index + 1))}</p>
      <p className="mt-0.5 text-[13px] text-sub">{m.w + m.l ? T.record(m.w, m.l) : T.noGames}</p>
      <Button className="mt-4" full disabled={lockOf(s) !== null} onClick={() => sit(s, q)}>
        {C.ARENA.play(q)}
      </Button>
    </li>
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
      <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
        {s.contacts.map(({ p, q }) => {
          const r = rankOf(mmrOfLevel(p.o));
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

const TOP = 10;

function Ladder({ C, s, first }: { C: PlayerCopy; s: PlayerSave; first: QueueId }) {
  const A = C.ARENA;
  const [q, setQ] = useState<QueueId>(first);
  const mmr = s.me.q[q].mmr;
  const place = boardPlace(mmr);
  const rows = ladderOf(s, q, Math.max(TOP, place ? place + 1 : 0));
  const top = rows.slice(0, TOP);
  const near = place && place > TOP ? rows.slice(Math.max(TOP, place - 2)) : [];
  const row = (x: BoardRow) => (
    <li key={x.place} className={cx("flex min-h-11 items-center gap-3 rounded-md px-2 text-[15px]", x.me && "bg-picked")}>
      <span className={cx("display w-7 shrink-0 text-right text-lg font-bold tabular-nums leading-none", x.place <= 3 ? "text-ink" : "text-faint")}>{x.place}</span>
      <span className="grid size-7 shrink-0 place-items-center">{x.team ? <TeamMark id={x.team.id} name={x.team.n} size="sm" className="!size-7" /> : null}</span>
      <span className="min-w-0 flex-1 truncate">
        <span className={cx("font-semibold", x.me || x.place <= 3 ? "text-ink" : "text-sub")}>{x.n}</span>
        {x.team ? <span className="ml-2 text-[13px] text-faint">{x.team.n}</span> : null}
      </span>
      <span className="shrink-0 font-semibold tabular-nums text-ink">{num(C, x.mmr)}</span>
    </li>
  );
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{A.ladder(C.WIRE.region[homeRegion(s)].of)}</h2>
        <Tabs size="sm" label={C.SESSION.queue} items={QUEUES.map((x) => ({ value: x, label: x }))} value={q} onChange={setQ} />
      </div>
      <ol>{top.map(row)}</ol>
      {near.length ? <ol className="mt-1 border-t border-line pt-1">{near.map(row)}</ol> : null}
      {place ? null : (
        <div className="mt-2 flex items-center gap-3 border-t border-line px-2 pt-3">
          <RankBadge rank={rankOf(mmr).badge} variant="menu" size="sm" className="!size-9" />
          <p className="min-w-0 flex-1 text-[15px] leading-snug text-sub">
            <span className="font-semibold text-ink">{s.me.name}</span> {A.toBoard(num(C, PC_RANKED.board.from - mmr), PC_RANKED.board.places)}
          </p>
          <span className="font-semibold tabular-nums text-ink">{num(C, mmr)}</span>
        </div>
      )}
    </section>
  );
}

export function Ranked({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const main = mainQueue(s);
  return (
    <div className="space-y-4">
      <QueueLead C={C} s={s} q={main} />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <section className="panel">
            <h2 className="sr-only">{C.ARENA.others}</h2>
            <ul className="grid divide-line max-sm:divide-y sm:grid-cols-2 sm:divide-x">
              {QUEUES.filter((q) => q !== main).map((q) => (
                <QueueSide key={q} C={C} s={s} q={q} />
              ))}
            </ul>
          </section>
          <Contacts C={C} s={s} />
        </div>
        <Ladder C={C} s={s} first={main} />
      </div>
    </div>
  );
}
