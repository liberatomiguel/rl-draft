"use client";

/**
 * Player Career: how it went (PC70). When a night of ranked, a training, the scrims or a trial ends, the page is its
 * result: what the ladder moved, his numbers and what he got better at. One press goes on, or straight into another.
 */

import type { ReactNode } from "react";
import { PC_MECH, PC_TIME, STATS, type QueueId } from "@/config/playerCareer";
import { VARIANT_AT } from "@/config/playerDrills";
import type { PlayerCopy } from "@/content/playerCopy";
import { BOX } from "@/engine/player/match";
import { mechDef, programDef, programLevel, programNext, programPart } from "@/engine/player/programs";
import type { BlockDone, PlayerSave } from "@/engine/player/types";
import { RankBadge } from "@/components/ui/RankBadge";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { InkBar } from "../compete/bits";
import { Field } from "../profile/Field";
import { divisionsUp } from "@/engine/player/ranked";
import { reelDay } from "../social/Content";
import { colorOf, compact, num, RankBar, rankFull, rankOf, rankText, signed } from "../shared";
import { queuesText, searchRanked } from "./queues";

const TOLD: readonly BlockDone["kind"][] = ["ranked", "train", "scrim", "tryout", "friend", "trial", "story"];
/** A result waits to be read: only of what he played (PC153). */
export const resultOf = (s: PlayerSave): BlockDone | null => (s.done && !s.done.sim && !s.session && TOLD.includes(s.done.kind) ? s.done : null);

const LINE = "border-t border-[color-mix(in_srgb,var(--club-ink)_18%,transparent)]";

/** A queue after the night: where he stands, and what it moved. */
function Ladder({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: { q: QueueId; games: number; wins: number; mmr: number; rank?: [number, number] } }) {
  const now = s.me.q[x.q].mmr;
  const r = rankOf(x.q, now);
  const up = x.rank && x.rank[1] > x.rank[0];
  const div = divisionsUp(x.q, now - x.mmr, now) > 0 && r.sub > 0;
  return (
    <li className="flex items-center gap-4">
      <span className="grid size-16 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
        <RankBadge rank={r.badge} variant="menu" size="sm" className={cx("!size-14", up && "pop-in")} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="min-w-0 truncate text-[15px] font-semibold">
            {C.QUEUE[x.q]}, {rankFull(C, r)}
          </span>
          <span className="display shrink-0 text-2xl font-bold tabular-nums leading-none">{signed(C, x.mmr)}</span>
        </div>
        <RankBar C={C} r={r} ink className="mt-2" />
        <p className="mt-1.5 flex justify-between gap-3 text-[13px] tabular-nums">
          <span>{up ? C.DONE.promoted(rankText(C, x.rank![1])) : div ? C.DONE.divUp(C.division(r.sub)) : C.DAY.record(x.wins, x.games - x.wins)}</span>
          <span>{num(C, now)} MMR</span>
        </p>
      </div>
    </li>
  );
}

/** What it left in each attribute, from where he was. */
function Grown({ C, d }: { C: PlayerCopy; d: BlockDone }) {
  const { g } = d.log;
  const top = Math.max(...STATS.map((k) => g[k] ?? 0));
  const list = STATS.filter((k) => (g[k] ?? 0) >= Math.max(0.005, top * 0.2)).sort((a, b) => (g[b] ?? 0) - (g[a] ?? 0));
  if (!list.length) return null;
  return (
    <section className={cx(LINE, "p-4 max-sm:py-3 sm:px-6 sm:py-5")}>
      <h2 className="text-[15px] font-semibold">{C.DAY.gained}</h2>
      <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-3 max-sm:mt-2 max-sm:gap-x-5 max-sm:gap-y-2">
        {list.map((k) => {
          const now = d.before.attrs[k] + (g[k] ?? 0);
          return (
            <li key={k}>
              <span className="flex items-baseline justify-between gap-3 text-[15px] max-sm:gap-1.5 max-sm:text-[13px]">
                <span className="truncate">{C.ATTR[k]}</span>
                <span className="shrink-0 font-semibold tabular-nums">
                  {Math.floor(now)} <span className="ml-1.5 max-sm:ml-0.5">{signed(C, g[k] ?? 0, 2)}</span>
                </span>
              </span>
              <InkBar value={now - Math.floor(now)} label={C.ATTR[k]} className="mt-1.5 !h-1.5" />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const Fact = ({ t, children }: { t: string; children: ReactNode }) => (
  <div>
    <dt className="text-[13px]">{t}</dt>
    <dd className="display mt-1 text-[1.75rem] font-bold tabular-nums leading-none">{children}</dd>
  </div>
);

export function Results({ C, s, d }: { C: PlayerCopy; s: PlayerSave; d: BlockDone }) {
  const D = C.DAY;
  const { log } = d;
  const games = d.games ?? [];
  const wins = games.filter((g) => g.score[0] > g.score[1]).length;
  const queues = log.qs ?? (log.q ? [{ q: log.q, games: games.length, wins, mmr: log.mmr ?? 0, ...(log.rank ? { rank: log.rank } : {}) }] : []);
  const ranked = d.kind === "ranked";
  const org = d.org ? (s.scene.orgs[d.org]?.n ?? "") : "";
  const report = d.kind === "scrim" ? s.team?.report : null;
  const def = log.mech ? mechDef(log.mech) : null;
  const pts = log.mech ? (s.me.mechs[log.mech] ?? 0) : 0;
  const lines = [
    ...(log.prog ? [C.DONE.level(log.prog)] : []),
    ...(log.prog && log.p && (VARIANT_AT as readonly number[]).includes(log.prog) && log.prog > 1 ? [C.LAB.newVariant(C.LAB.variant[programDef(log.p).drill][log.prog - 1])] : []),
    ...(log.first ? [C.DONE.learned] : []),
    ...(log.met ? [C.DONE.met(log.met)] : []),
    ...(log.due !== undefined ? [C.STUDIO.doneD(reelDay(C, log.due))] : []),
    ...(log.fans ? [`+${compact(C, log.fans)} ${C.UI.fans.toLowerCase()}`] : []),
    ...(d.kind === "tryout" ? [d.won ? C.DONE.tryoutWon(org) : C.DONE.tryoutLost(org)] : []),
    ...(d.kind === "trial" && d.team ? [C.EARLY.trialDone(d.team)] : []),
    ...(d.kind === "friend" && s.friend ? [d.won ? C.EARLY.friendWon(s.friend.name) : C.EARLY.friendLost(s.friend.name)] : []),
    ...(report ? [C.DONE.fix(C.TEAM.focus[report.worst].toLowerCase())] : []),
  ];
  // Another of the same, straight from here, while the week has room for it.
  const room = s.phase === "week" && s.clock.step < PC_TIME.steps - 1 && s.me.out === 0 && !s.path.fresh && !s.story.pending && !s.meet && !s.offers.length && !s.deals.offers.length;
  const list = queues.map((x) => x.q);
  const level = log.p ? programLevel(s, log.p) : 0;
  return (
    <Field c={colorOf(s)} className="rise-in max-sm:!overflow-clip">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 p-4 sm:p-6">
        <div className="min-w-0">
          <h1 className="display text-balance text-[2.25rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{d.story ? (C.STORY.s[d.story]?.t ?? C.DONE.title.story) : log.p ? C.PROGRAM[log.p].n : ranked && list.length ? C.DESK.ranked(queuesText(C, list)) : C.DONE.title[d.kind]}</h1>
          {games.length ? <p className="mt-2 text-[17px] font-semibold">{C.DONE.record(wins, games.length - wins)}</p> : null}
        </div>
        {ranked ? (
          <p className="display text-[4rem] font-bold tabular-nums leading-[0.8] sm:text-[5rem]">
            {signed(C, log.mmr ?? 0)} <span className="text-xl font-semibold">MMR</span>
          </p>
        ) : log.grade !== undefined ? (
          <p className="flex items-end gap-3">
            <span className="pb-1 text-[15px] font-semibold">{D.grade}</span>
            <span className="display pop-in text-[4rem] font-bold leading-[0.8] sm:text-[5rem]">{C.DRILL.grade[log.grade]}</span>
          </p>
        ) : null}
      </div>
      {games.length ? (
        <ol className="grid grid-cols-6 gap-1.5 px-4 pb-4 sm:px-6 sm:pb-6">
          {games.map((g, i) => (
            <li key={i} className={cx("club-day flex min-h-14 flex-col items-center justify-center rounded-lg px-1 text-center tabular-nums", g.score[0] > g.score[1] && "club-day-today")}>
              <span className="text-[17px] font-bold leading-tight">{`${g.score[0]}:${g.score[1]}`}</span>
              <span className="text-[13px] font-semibold leading-tight">{g.q ? C.QUEUE[g.q] : g.mmr === undefined ? num(C, g.rating, 1) : signed(C, g.mmr)}</span>
            </li>
          ))}
        </ol>
      ) : null}
      {ranked && queues.length ? (
        <ul className={cx(LINE, "grid gap-x-8 gap-y-4 p-4 max-sm:py-3 sm:px-6 sm:py-5", queues.length > 1 && "sm:grid-cols-2")}>
          {queues.map((x) => (
            <Ladder key={x.q} C={C} s={s} x={x} />
          ))}
        </ul>
      ) : null}
      {d.box && games.length ? (
        <dl className={cx(LINE, "flex flex-wrap justify-between gap-x-6 gap-y-3 max-sm:gap-x-2.5 p-4 max-sm:py-3 sm:px-6 sm:py-5")}>
          <Fact t={C.UI.rating}>{num(C, d.rating ?? 0, 1)}</Fact>
          <Fact t={C.MATCH.box.goals}>{d.box[BOX.goals]}</Fact>
          <Fact t={C.MATCH.box.assists}>{d.box[BOX.assists]}</Fact>
          <Fact t={C.MATCH.box.saves}>{d.box[BOX.saves]}</Fact>
          <Fact t={C.MATCH.box.shots}>{d.box[BOX.shots]}</Fact>
        </dl>
      ) : null}
      <Grown C={C} d={d} />
      {def || log.p ? (
        <div className={cx(LINE, "grid gap-x-8 gap-y-4 p-4 max-sm:py-3 text-[15px] sm:grid-cols-2 sm:px-6 sm:py-5")}>
          {def && log.mech ? (
            <div>
              <p className="flex justify-between gap-3 font-semibold">
                <span className="truncate">{C.MECH[log.mech].n}</span>
                {log.level ? <span className="shrink-0">{C.MECH_LEVEL[log.level]}</span> : null}
              </p>
              <InkBar value={pts >= def.cost * PC_MECH.levels ? 1 : (pts % def.cost) / def.cost} label={C.MECH[log.mech].n} className="mt-2" />
            </div>
          ) : null}
          {log.p ? (
            <div>
              <p className="flex items-baseline justify-between gap-4">
                <span className="font-semibold">{C.SELF.level(level)}</span>
                {programNext(s, log.p) ? <span className="text-[13px] tabular-nums">{C.SELF.toLevel(programNext(s, log.p)!.of - programNext(s, log.p)!.at, level + 1)}</span> : null}
              </p>
              <InkBar value={log.prog ? Math.max(0.02, programPart(s, log.p)) : programPart(s, log.p)} label={D.progLevel} className="mt-2" />
            </div>
          ) : null}
        </div>
      ) : null}
      {lines.length ? (
        <ul className={cx(LINE, "space-y-1.5 p-4 max-sm:py-3 text-[15px] leading-snug sm:px-6 sm:py-5")}>
          {lines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      ) : null}
      {/* On a phone the way on stays over the bar, however long the report is. */}
      <div className={cx(LINE, "flex flex-wrap items-center gap-2 p-4 max-sm:sticky max-sm:bottom-[calc(3.5rem+env(safe-area-inset-bottom))] max-sm:z-10 max-sm:bg-[var(--club)] max-sm:py-3 sm:px-6 sm:py-5")}>
        <button type="button" autoFocus onClick={() => (sfx.click(), playerActions.closeDone())} className="club-button !px-8 max-sm:flex-1">
          {C.AWAY.go}
        </button>
        {ranked && room && list.length ? (
          <button type="button" onClick={() => searchRanked(s, list)} className="club-button club-button-quiet max-sm:flex-1 max-sm:!whitespace-normal max-sm:!px-3 max-sm:leading-tight">
            {D.again}
          </button>
        ) : null}
        {log.energy ? <span className="ml-auto max-sm:hidden text-[13px] font-semibold tabular-nums">{D.cost(Math.round(log.energy))}</span> : null}
      </div>
    </Field>
  );
}
