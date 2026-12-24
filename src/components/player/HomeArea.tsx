"use client";

/** Player Career: the home screen. What he has just done, what comes next, the week, and what it is all for. */

import { useState } from "react";
import { PC_TIME, QUEUES, type ActivityId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, weekNo, dateOfWeek } from "@/engine/player/calendar";
import { nextOfficial, rlcsReady, weekendOf } from "@/engine/player/events";
import { nextMove, type Move } from "@/engine/player/guide";
import { routineOpen } from "@/engine/player/idle";
import type { Block, PlayerSave } from "@/engine/player/types";
import { settledBlock } from "@/engine/player/week";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { RankBadge } from "@/components/ui/RankBadge";
import { ChevronRightIcon, TrophyIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { playerActions, usePlayerStore } from "@/store/playerStore";
import { BlockPanel } from "./BlockPanel";
import { ChapterBoard } from "./Chapter";
import { DealsCard } from "./Deals";
import { MeetPanel } from "./Meet";
import { Result, blockFigure, blockName } from "./Result";
import { AwayCard, RoutineModal } from "./Routine";
import { StoryCard } from "./StoryCard";
import { WeekendPanel } from "./Weekend";
import { ActIcon, Meter, TeamMark, energyTone, eventName, formTone, go, newsText, num, rankOf, rankText } from "./shared";

/** How far a skip may go before it hands the career back. */
const SKIP = 8;

/** How he is today. Who he is, the date and the money are on the rail. */
function Profile({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const word = C.UI.formWord[formTone(s.me.form)];
  return (
    <section className="panel flex flex-wrap items-center gap-x-8 gap-y-3 px-4 py-3.5 sm:px-5">
      <button type="button" onClick={() => (s.path.ch > 1 ? go("team") : go("player"))} className="flex min-h-11 min-w-0 flex-1 basis-52 items-center gap-3 text-left">
        {s.team ? <TeamMark id={s.team.org} name={s.team.name} size="md" /> : null}
        <span className="min-w-0">
          <span className="display block truncate text-xl font-bold leading-tight text-ink">{s.team?.name ?? C.UI.noTeam}</span>
          <span className="block text-[13px] text-sub">{s.team ? (s.team.role === "sub" ? C.TEAM.sub : C.TEAM.kind[s.team.kind]) : C.ARCH[s.me.archetype].n}</span>
        </span>
      </button>
      <div className="grid w-full grid-cols-3 gap-4 sm:w-auto sm:min-w-[24rem] sm:gap-6">
        <Meter label={C.UI.energy} value={s.me.energy} tone={energyTone(s.me.energy)} />
        <Meter label={C.UI.mood} value={s.me.mood} tone={s.me.mood < 40 ? "orange" : "blue"} />
        <Meter label={C.UI.form} value={(s.me.form + 10) * 5} right={word} tone={s.me.form < -3 ? "orange" : "blue"} />
      </div>
    </section>
  );
}

/** The week in four cells: what he did, where he is, what the routine has next. */
function WeekStrip({ C, s, onEdit, canEdit }: { C: PlayerCopy; s: PlayerSave; onEdit: () => void; canEdit: boolean }) {
  const H = C.HOME;
  const w = weekendOf(s);
  const planned = (b: Block) => settledBlock(s, b).b;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{H.week}</h2>
        {canEdit ? (
          <Button size="sm" variant="ghost" onClick={onEdit}>
            {H.routineEdit}
          </Button>
        ) : (
          <Hint label={H.routine}>{H.routineClosed}</Hint>
        )}
      </div>
      <ol className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => {
          const on = s.clock.step === i;
          const log = i < 3 ? s.log[i] : undefined;
          // Until he has done something once the routine cannot plan it, so an open block stays blank.
          const b = i < 3 && !log && canEdit ? planned(s.plan.blocks[i]) : null;
          const fig = log ? blockFigure(C, log) : null;
          return (
            <li key={i} aria-current={on ? "step" : undefined} className={cx("min-w-0 rounded-lg p-3", on ? "picked" : "bg-white/[0.04]")}>
              <div className="flex items-center justify-between gap-2 text-[13px] text-sub">
                <span className="truncate">{i < 3 ? H.parts[i] : H.weekend}</span>
                {on ? <span className="shrink-0 font-semibold text-ink">{H.now}</span> : null}
              </div>
              <div className={cx("mt-1.5 flex items-center gap-2 text-[15px] font-semibold", log || on ? "text-ink" : "text-sub")}>
                {log || b ? <ActIcon a={(log ?? b!).a as ActivityId} className="size-4 shrink-0 text-faint" /> : i === 3 && w.kind ? <TrophyIcon className="size-4 shrink-0 text-amber-300" /> : null}
                <span className="truncate">{log ? blockName(C, log) : b ? blockName(C, b) : i < 3 ? "\u00a0" : w.kind ? eventName(C, w.kind) : H.free}</span>
              </div>
              <div className={cx("mt-0.5 min-h-[1.2rem] truncate text-[13px] tabular-nums", fig?.good ? "text-good" : "text-sub")}>{fig?.t}</div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Queues({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section className="panel p-4 sm:p-5">
      <button type="button" onClick={() => go("compete", "ranked")} className="card-head group w-full text-left">
        <h2 className="card-title flex items-center gap-1.5">
          {C.ACT.ranked.n}
          <ChevronRightIcon className="size-4 text-faint group-hover:text-ink" />
        </h2>
      </button>
      <ul className="grid grid-cols-3 gap-3">
        {QUEUES.map((q) => {
          const m = s.me.q[q];
          const r = rankOf(m.mmr);
          return (
            <li key={q} className="flex min-w-0 flex-col items-center gap-1 text-center sm:flex-row sm:gap-3 sm:text-left">
              <RankBadge rank={r.badge} variant="menu" size="sm" />
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-ink">{C.QUEUE[q]}</span>
                <span className="block text-[13px] leading-tight text-sub">{rankText(C, r.index)}</span>
                <span className="block text-[13px] tabular-nums text-sub">{num(C, m.mmr)}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The next RLCS weekend, or what stands between him and it. */
function Ahead({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const next = nextOfficial(s);
  const block = ageAt(s.clock.s) < PC_TIME.rlcsAge ? C.HOME.young : !rlcsReady(s) ? C.HOME.noTeam : null;
  const last = s.seriesLog[s.seriesLog.length - 1];
  return (
    <section className="panel p-4 sm:p-5">
      <button type="button" onClick={() => go("compete", "calendar")} className="card-head group w-full text-left">
        <h2 className="card-title flex items-center gap-1.5">
          {C.HOME.next}
          <ChevronRightIcon className="size-4 text-faint group-hover:text-ink" />
        </h2>
      </button>
      {next && !block ? (
        <>
          <div className="text-[17px] font-semibold text-ink">{eventName(C, next.kind)}</div>
          <div className="mt-0.5 text-[15px] text-sub">
            {C.HOME.inWeeks(next.w - s.clock.w)}, {dateOfWeek(s.clock.s, next.w, 5).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "long", timeZone: "UTC" })}
          </div>
        </>
      ) : (
        <p className="text-[15px] text-sub">{block ?? C.UI.offseason}</p>
      )}
      {last ? (
        <div className="mt-3 flex items-center gap-2.5 border-t border-line pt-3 text-[15px]">
          <span className="text-sub">{C.HOME.last}</span>
          <TeamMark id={last.oppId} name={last.opp} size="xs" />
          <span className="min-w-0 flex-1 truncate text-ink">{last.opp}</span>
          <span className={cx("font-bold tabular-nums", last.w[0] > last.w[1] ? "text-good" : "text-bad")}>{`${last.w[0]}:${last.w[1]}`}</span>
        </div>
      ) : null}
    </section>
  );
}

function NewsBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const list = s.news.slice(0, 4);
  return (
    <section className="panel p-4 sm:p-5">
      <button type="button" onClick={() => go("compete", "news")} className="card-head group w-full text-left">
        <h2 className="card-title flex items-center gap-1.5">
          {C.HOME.news}
          <ChevronRightIcon className="size-4 text-faint group-hover:text-ink" />
        </h2>
      </button>
      {list.length ? (
        <ul className="divide-y divide-line">
          {list.map((x) => (
            <li key={x.id} className="py-2 text-[15px] leading-snug first:pt-0 last:pb-0">
              <span className={x.id > s.readNews ? "text-ink" : "text-sub"}>{newsText(C, x)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[15px] text-sub">{C.HOME.noNews}</p>
      )}
    </section>
  );
}

function OffersCall({ C, s, onLater }: { C: PlayerCopy; s: PlayerSave; onLater: () => void }) {
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex gap-2">
          {s.offers.slice(0, 3).map((o) => (
            <TeamMark key={o.id} id={o.org} name={o.name} size="md" />
          ))}
        </span>
        <div className="min-w-0 flex-1 basis-60">
          <h2 className="section-title">{C.MOVE.offers(s.offers.length)}</h2>
          <p className="mt-1.5 text-[15px] text-sub">{C.MOVE.offersD}</p>
        </div>
      </div>
      <div className="action-dock mt-5 flex flex-wrap gap-2">
        <Button variant="primary" size="lg" className="max-sm:flex-1" onClick={() => go("team", "offers")}>
          {C.MOVE.offersGo}
        </Button>
        <Button variant="ghost" size="lg" onClick={onLater}>
          {C.MOVE.seenOffers}
        </Button>
      </div>
    </section>
  );
}

/** The move under what he put off: the week goes on without the answer. */
function laterMove(s: PlayerSave): Move {
  return nextMove({ ...s, meet: null, offers: [] });
}

export function HomeArea({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const H = C.HOME;
  const [edit, setEdit] = useState(false);
  // "Not yet" holds for the week.
  const [later, setLater] = useState(-1);
  const skip = usePlayerStore((x) => x.lastSkip);
  const week = weekNo(s.clock.s, s.clock.w);
  const first = nextMove(s);
  const put = later === week && (first.k === "meet" || first.k === "offers");
  const move = put ? laterMove(s) : first;
  const routine = routineOpen(s);
  const weekend = move.k === "weekend";
  return (
    <div className="space-y-4">
      <Profile C={C} s={s} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="min-w-0 space-y-4">
          {s.done ? <Result C={C} s={s} d={s.done} /> : null}
          {skip ? (
            <p role="status" className="panel px-4 py-3 text-[15px] text-ink sm:px-5">
              {H.passed(skip.weeks)} {H.stop[skip.stop]}
            </p>
          ) : null}
          {put && s.meet ? (
            <button type="button" onClick={() => setLater(-1)} className="row-link panel flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left text-[15px] text-ink sm:px-5">
              {C.MEET.waiting(s.meet.partner.n)}
              <ChevronRightIcon className="size-4 shrink-0 text-faint" />
            </button>
          ) : null}
          {move.k === "meet" && s.meet ? (
            <MeetPanel C={C} s={s} m={s.meet} onLater={() => setLater(week)} />
          ) : move.k === "offers" ? (
            <OffersCall C={C} s={s} onLater={() => setLater(week)} />
          ) : weekend ? (
            <WeekendPanel key={week} C={C} s={s} />
          ) : move.k === "block" ? (
            <BlockPanel key={`${week}:${s.clock.step}:${move.b.a}:${move.b.p ?? move.b.q ?? ""}`} C={C} s={s} move={move} />
          ) : null}
          {routine && !weekend && (move.k === "block" || put) ? (
            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={() => playerActions.routine()}>{H.auto}</Button>
              <Button variant="ghost" onClick={() => playerActions.skip(SKIP)}>
                {H.skip}
              </Button>
              <Hint label={H.skip}>{H.skipHint}</Hint>
            </div>
          ) : null}
          <WeekStrip C={C} s={s} canEdit={routine} onEdit={() => setEdit(true)} />
          {move.k === "block" && move.b.a === "ranked" ? null : <Queues C={C} s={s} />}
          <AwayCard C={C} s={s} />
        </div>
        <div className="min-w-0 space-y-4">
          {s.story.pending || s.story.last ? <StoryCard C={C} s={s} /> : null}
          <DealsCard C={C} s={s} />
          <ChapterBoard C={C} s={s} />
          <Ahead C={C} s={s} />
          <NewsBoard C={C} s={s} />
        </div>
      </div>
      <RoutineModal C={C} s={s} open={edit} onClose={() => setEdit(false)} />
    </div>
  );
}
