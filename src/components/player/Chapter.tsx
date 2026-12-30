"use client";

/** Player Career: the chapters. The page that opens one, and the board of goals on the home screen (PC28). */

import type { PlayerCopy } from "@/content/playerCopy";
import { askAt } from "@/engine/player/asks";
import { CHAPTERS, chapterGoals, moveCost, type GoalId } from "@/engine/player/chapters";
import { goalState } from "@/engine/player/competeView";
import { coachOf } from "@/engine/player/team";
import { waitingTeam } from "@/engine/player/early";
import type { PlayerSave } from "@/engine/player/types";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CheckIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { useAmbition } from "./Ambition";
import { Field } from "./profile/Field";
import { Room } from "./Room";
import { colorOf, go, num } from "./shared";
import { HeavyTap } from "@/components/ui/HeavyTap";

/** A goal with a count of its own says how far it is; money, rank and level read as they are. */
const COUNTED: ReadonlySet<GoalId> = new Set(["teamWork", "noticed", "coachAsks", "worldsTwice", "overall95", "stepUp", "worldsFour", "majorsEight", "regionals25", "boostThree", "fullHouse"]);

function Row({ done, text, tail, at, note }: { done: boolean; text: string; tail?: string; at?: number; note?: string }) {
  return (
    <li className="py-2.5 first:pt-0 last:pb-0">
      <div className="flex items-start gap-3">
        <span className={cx("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border", done ? "border-good bg-good text-paper-ink" : "border-line-strong")}>{done ? <CheckIcon className="size-3.5" /> : null}</span>
        <span className={cx("min-w-0 flex-1 text-[15px] leading-snug", done ? "text-sub" : "text-ink", note && !done && "font-semibold")}>
          {text}
          {note && !done ? <span className="block text-[13px] font-normal text-sub">{note}</span> : null}
        </span>
        {tail && !done ? <span className="shrink-0 text-[13px] tabular-nums text-sub">{tail}</span> : null}
      </div>
      {at === undefined || done ? null : (
        <div className="mt-2 pl-8">
          <ProgressBar value={at} tone="blue" className="!h-1.5" />
        </div>
      )}
    </li>
  );
}

/** A goal in words; the move says its price. */
export const goalText = (C: PlayerCopy, id: GoalId, n: number): string => (id === "move" ? C.CHAPTER.move[n - 1](formatMoney(moveCost(n) ?? 0)) : C.GOAL[id]);

/** `plain` leaves out how far each one is. */
export function GoalList({ C, s, n = s.path.ch, plain }: { C: PlayerCopy; s: PlayerSave; n?: number; plain?: boolean }) {
  return (
    <ul className="divide-y divide-line">
      {chapterGoals(s, n).map((g) => (
        <Row
          key={g.id}
          done={g.done}
          text={goalText(C, g.id, n)}
          tail={!plain && g.id === "move" ? formatMoney(Math.floor(g.v)) : !plain && COUNTED.has(g.id) && g.of > 1 ? C.UI.of(Math.floor(g.v), g.of) : undefined}
          at={!plain && g.of > 1 && g.v > 0 ? g.v / g.of : undefined}
        />
      ))}
    </ul>
  );
}

/** What the club wants this season, and what its coach asks this split. */
export function TeamGoals({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const goal = goalState(s);
  if (!goal && !s.asks) return null;
  const K = C.CLUB;
  const coach = coachOf(s);
  return (
    <>
      <h3 className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
        {C.CHAPTER.team}
        <Hint label={C.CHAPTER.team}>{C.ASK.pay}</Hint>
      </h3>
      <ul className="mt-2.5 divide-y divide-line">
        {goal ? <Row done={goal.done} text={C.OBJECTIVE[s.team!.goal!.id]} note={[goal.best === null ? K.goalNone : K.goalBest(C.place(goal.best)), K.goalLeft(goal.left)].join(" ")} /> : null}
        {s.asks?.list.map((a, i) => {
          const v = askAt(s, a);
          return <Row key={i} done={Boolean(a.done)} text={C.ASK.k[a.k](a.to)} tail={a.to > 1 ? (a.k === "rating" ? C.UI.of(num(C, v, 1), num(C, a.to, 1)) : C.UI.of(Math.floor(v), a.to)) : undefined} at={a.to > 1 && v > 0 ? v / a.to : undefined} />;
        })}
      </ul>
      {coach && s.asks ? <p className="mt-2 text-[13px] text-sub">{C.CLUB.askedBy(coach.n)}</p> : null}
    </>
  );
}

/** The goals of the chapter, and those of his team. */
export function ChapterBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const t = C.CHAPTER.list[s.path.ch - 1];
  const waits = waitingTeam(s);
  const amb = useAmbition(C, s);
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="card-title">{t.n}</h2>
        <span className="shrink-0 text-[13px] text-sub">{C.CHAPTER.title(s.path.ch)}</span>
      </div>
      <div className="mt-4">
        <GoalList C={C} s={s} />
      </div>
      {s.path.ch === CHAPTERS.length && chapterGoals(s).every((g) => g.done) ? <p className="mt-4 border-t border-line pt-4 text-[15px] text-ink">{C.CHAPTER.allDone}</p> : null}
      {amb ? (
        <div className="mt-4 border-t border-line pt-4">
          <h3 className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
            {C.GOLDEN.ambition}
            <Hint label={C.GOLDEN.ambition}>{C.GOLDEN.ambitionHint}</Hint>
          </h3>
          <ul className="mt-2.5">
            <Row {...amb} />
          </ul>
        </div>
      ) : null}
      {waits ? <p className="mt-4 border-t border-line pt-4 text-[15px] text-ink">{C.EARLY.waits(waits.team)}</p> : null}
      {s.asks || goalState(s) ? (
        <div className="mt-4 border-t border-line pt-4">
          <TeamGoals C={C} s={s} />
        </div>
      ) : null}
    </section>
  );
}

/** A chapter opens on one card: its number, its name, the moment he is in, and its goals. */
export function ChapterOpening({ C, s, n }: { C: PlayerCopy; s: PlayerSave; n: number }) {
  const t = C.CHAPTER.list[n - 1];
  const start = () => {
    sfx.start();
    playerActions.seeChapter();
    go("home");
  };
  return (
    <div className="mx-auto grid min-h-[78svh] max-w-6xl content-center px-3 py-4 sm:px-4 sm:py-6">
      <Field c={colorOf(s)} className="rise-in max-sm:!overflow-clip sm:grid sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-stretch">
        <Room C={C} s={s} className="!h-28 sm:order-2 sm:!h-auto sm:min-h-[22rem]" />
        <div className="flex flex-col justify-center p-4 sm:p-8 lg:p-10">
          <h1 className="display text-balance text-[2.25rem] font-bold uppercase leading-[0.92] sm:text-[3.5rem]">
            <span className="block text-[1.375rem] leading-none sm:text-[1.75rem]">{C.CHAPTER.title(n)}</span>
            <span className="mt-2 block">{t.n}</span>
          </h1>
          <p className="mt-4 text-[17px] leading-snug max-sm:mt-3 max-sm:text-[15px]">{t.d}</p>
          <section className="mt-5 rounded-xl bg-[#0b1020] p-4 max-sm:mt-3 max-sm:py-3 text-ink sm:mt-6 sm:p-5">
            <h2 className="card-title">{C.CHAPTER.goals}</h2>
            <p className="mt-1 text-[15px] text-sub">{n === CHAPTERS.length ? C.CHAPTER.last : C.CHAPTER.toClose}</p>
            <div className="mt-3">
              <GoalList C={C} s={s} n={n} plain />
            </div>
          </section>
          <div className="mt-5 flex flex-wrap gap-2 max-sm:sticky max-sm:bottom-0 max-sm:z-10 max-sm:-mx-4 max-sm:-mb-4 max-sm:mt-2 max-sm:bg-[var(--club)] max-sm:px-4 max-sm:py-3 sm:mt-6">
            <HeavyTap autoFocus className="club-button max-sm:w-full sm:min-w-56" onClick={start}>
              {C.CHAPTER.start}
            </HeavyTap>
          </div>
        </div>
      </Field>
    </div>
  );
}
