"use client";

/** Player Career: ranked. One queue on his colour, the one he plays most unless he picks another; its leaderboard and the people he met under it. */

import { PC_RANKED, PC_TIME, QUEUES, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { homeRegion, mainQueue, mmrOfLevel } from "@/engine/player/competeView";
import { boardPlace, heldMmr } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { blockCost } from "@/engine/player/week";
import { ladderOf, type BoardRow } from "@/engine/player/wire";
import { CountryChip } from "@/components/ui/Badge";
import { Hint } from "@/components/ui/Hint";
import { RankBadge } from "@/components/ui/RankBadge";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { colorOf, go, num, rankOf, rankText, TeamMark, turn } from "../shared";
import { Ground, InkBar } from "./bits";
import { Nights } from "./Nights";

const sit = (s: PlayerSave, q: QueueId) => {
  sfx.start();
  playerActions.sit("ranked", { q, games: s.plan.games });
};
/** Why he cannot queue now, or null. */
const lockOf = (s: PlayerSave): "out" | "weekend" | null => (s.me.out > 0 ? "out" : s.phase !== "week" || s.clock.step >= PC_TIME.steps - 1 ? "weekend" : null);

/** The three queues: the emblem he has in each, and the one on screen. */
function Queues({ C, s, q }: { C: PlayerCopy; s: PlayerSave; q: QueueId }) {
  return (
    <div role="tablist" aria-label={C.SESSION.queue} className="grid grid-cols-3 gap-1.5 p-3 sm:p-4">
      {QUEUES.map((x) => {
        const r = rankOf(s.me.q[x].mmr);
        return (
          <button key={x} type="button" role="tab" aria-selected={x === q} onClick={() => turn("compete", x)} className={cx("club-day flex min-h-14 min-w-0 items-center gap-2 rounded-lg px-2 text-left sm:gap-3 sm:px-3", x === q && "club-picked")}>
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
              <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-9" />
            </span>
            <span className="min-w-0">
              <span className="display block text-xl font-bold leading-none">{x}</span>
              {x === q ? null : <span className="mt-1 block truncate text-[13px] leading-tight max-sm:hidden">{rankText(C, r.index)}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function QueueLead({ C, s, q }: { C: PlayerCopy; s: PlayerSave; q: QueueId }) {
  const T = C.COMPETE;
  const A = C.ARENA;
  const m = s.me.q[q];
  const r = rankOf(m.mmr);
  const place = boardPlace(m.mmr);
  const lock = lockOf(s);
  const next = r.next === null ? null : rankOf(r.next);
  const nights = m.trail.length >= 3;
  return (
    <Ground c={colorOf(s)} className="rise-in">
      <Queues C={C} s={s} q={q} />
      <div className="grid gap-x-7 gap-y-5 px-4 pb-4 pt-1 sm:px-6 sm:pb-6 xl:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="flex min-w-0 items-center gap-4 sm:gap-7">
          <span className="grid size-28 shrink-0 place-items-center rounded-2xl bg-[#0b1020] sm:size-40">
            <RankBadge rank={r.badge} variant="profile" size="lg" className="!size-24 sm:!size-36" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{rankText(C, r.index)}</h2>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="display text-2xl font-bold tabular-nums leading-none sm:text-[2rem]">
                {num(C, m.mmr)} <span className="text-base font-semibold">MMR</span>
              </span>
              {place ? <span className="text-[15px] font-semibold">{T.board(place)}</span> : null}
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3 sm:max-xl:flex-row sm:max-xl:items-center">
          <div role="radiogroup" aria-label={C.SESSION.games} className="grid grid-cols-2 gap-1.5 sm:max-xl:w-56 sm:max-xl:shrink-0">
            {PC_RANKED.sessions.map((n) => (
              <button key={n} type="button" role="radio" aria-checked={s.plan.games === n} onClick={() => playerActions.set({ games: n })} className={cx("club-day min-h-11 rounded-lg px-3 text-[15px] font-semibold tabular-nums", s.plan.games === n && "club-picked")}>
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
          <p className="text-center text-[13px] leading-snug sm:max-xl:shrink-0">{lock ? A.lock[lock] : A.cost(Math.round(blockCost(s, { a: "ranked", q }, s.plan.games)))}</p>
        </div>
        <div className="min-w-0 xl:col-span-2">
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
              {m.peak > m.mmr ? (
                <span>
                  {T.peak} {num(C, m.peak)}
                </span>
              ) : null}
            </span>
          </p>
        </div>
      </div>
      {nights ? (
        <div className="border-t border-[color-mix(in_srgb,var(--club-ink)_18%,transparent)] p-4 sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[15px]">
            <h3 className="font-semibold">{A.nights(m.trail.length)}</h3>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="w-6 border-t-2 border-dashed border-current" />
              {A.level(num(C, Math.round(heldMmr(s, q) / 10) * 10))}
              <Hint label={A.heldLabel}>{T.heldHint}</Hint>
            </span>
          </div>
          <Nights C={C} line={m.trail} held={heldMmr(s, q)} label={A.nights(m.trail.length)} height={112} className="mr-1.5 mt-3" />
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

function Ladder({ C, s, q, wide }: { C: PlayerCopy; s: PlayerSave; q: QueueId; /** It has the row to itself: the ten in two columns. */ wide: boolean }) {
  const A = C.ARENA;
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
      <h2 className="card-title">{A.ladder(q, C.WIRE.region[homeRegion(s)].of)}</h2>
      <ol className={cx("mt-3", wide && "lg:grid lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-5 lg:gap-x-8")}>{top.map(row)}</ol>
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

export function Ranked({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const q = QUEUES.find((x) => x === view) ?? mainQueue(s);
  const met = s.contacts.length > 0;
  return (
    <div className="space-y-4">
      <QueueLead C={C} s={s} q={q} />
      <div className={cx("grid grid-cols-[minmax(0,1fr)] items-start gap-4", met && "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]")}>
        <Ladder C={C} s={s} q={q} wide={!met} />
        <Contacts C={C} s={s} />
      </div>
    </div>
  );
}
