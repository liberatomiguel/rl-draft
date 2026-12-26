"use client";

/** Player Career: the chapters. The page that opens one, and the board of goals on the home screen (PC28). */

import type { PlayerCopy } from "@/content/playerCopy";
import { askAt } from "@/engine/player/asks";
import { CHAPTERS, chapterGoals, type GoalId } from "@/engine/player/chapters";
import { aims, type Aim } from "@/engine/player/guide";
import { peakRank } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CheckIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Field } from "./profile/Field";
import { Room } from "./Room";
import { colorOf, go, num, rankText } from "./shared";

/** A goal with a count of its own says how far it is; money, rank and level read as they are. */
const COUNTED: ReadonlySet<GoalId> = new Set(["teamWork", "noticed", "coachAsks", "worldsTwice", "attribute99", "stepUp"]);

function Row({ done, text, tail, at, note }: { done: boolean; text: string; tail?: string; at?: number; note?: string }) {
  return (
    <li className="py-2.5 first:pt-0 last:pb-0">
      <div className="flex items-start gap-3">
        <span className={cx("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border", done ? "border-good bg-good text-paper-ink" : "border-line-strong")}>{done ? <CheckIcon className="size-3.5" /> : null}</span>
        <span className={cx("min-w-0 flex-1 text-[15px] leading-snug", done ? "text-sub" : "text-ink", note && "font-semibold")}>
          {text}
          {note ? <span className="block text-[13px] font-normal text-sub">{note}</span> : null}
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

/** `mark` says which goal closes the chapter. */
export function GoalList({ C, s, n, mark }: { C: PlayerCopy; s: PlayerSave; n?: number; mark?: boolean }) {
  return (
    <ul className="divide-y divide-line">
      {chapterGoals(s, n).map((g) => (
        <Row
          key={g.id}
          done={g.done}
          text={C.GOAL[g.id]}
          tail={COUNTED.has(g.id) && g.of > 1 ? C.UI.of(Math.floor(g.v), g.of) : undefined}
          at={g.of > 1 && g.v > 0 ? g.v / g.of : undefined}
          note={mark && g.exit && !g.done ? C.CHAPTER.closes : undefined}
        />
      ))}
    </ul>
  );
}

const aimText = (C: PlayerCopy, s: PlayerSave, a: Aim): string =>
  a.k === "goal" ? C.GOAL[a.id] : a.k === "ask" ? C.ASK.k[s.asks!.list[a.i].k](s.asks!.list[a.i].to) : a.k === "gear" ? C.AIM.gear(C.GEAR[a.id].steps[s.gear[a.id] + 1] ?? C.GEAR[a.id].n) : C.AIM.rank(rankText(C, peakRank(s)));

/** The chapter, what the coach asks, and the one far away: something for tonight, for the season and for the career. */
export function ChapterBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const t = C.CHAPTER.list[s.path.ch - 1];
  const goals = chapterGoals(s);
  const ids = new Set<string>(goals.map((g) => g.id));
  // What the chapter's own list does not show already.
  const more = aims(s)
    .map((a, i) => ({ a, i }))
    .filter(({ a }) => (a.k === "goal" ? !ids.has(a.id) : a.k !== "ask"));
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="card-title">{t.n}</h2>
        <span className="shrink-0 text-[13px] text-sub">{C.CHAPTER.title(s.path.ch)}</span>
      </div>
      <div className="mt-4">
        <GoalList C={C} s={s} />
      </div>
      {s.asks ? (
        <div className="mt-4 border-t border-line pt-4">
          <h3 className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
            {C.ASK.title}
            <Hint label={C.ASK.title}>{C.ASK.pay}</Hint>
          </h3>
          <ul className="mt-2.5 divide-y divide-line">
            {s.asks.list.map((a, i) => {
              const v = askAt(s, a);
              return <Row key={i} done={Boolean(a.done)} text={C.ASK.k[a.k](a.to)} tail={a.to > 1 ? C.UI.of(Number(num(C, v, a.k === "rating" ? 1 : 0).replace(",", ".")), a.to) : undefined} at={a.to > 1 && v > 0 ? v / a.to : undefined} />;
            })}
          </ul>
        </div>
      ) : null}
      {more.length ? (
        <dl className="mt-4 space-y-3 border-t border-line pt-4">
          {more.map(({ a, i }) => (
            <div key={i}>
              <dt className="text-[13px] text-sub">{C.AIM.when[i]}</dt>
              <dd className="mt-0.5 flex items-baseline justify-between gap-3 text-[15px] text-ink">
                <span className="min-w-0">{aimText(C, s, a)}</span>
                {a.k === "gear" ? <span className="shrink-0 text-[13px] tabular-nums text-sub">{formatMoney(a.of, { compact: true })}</span> : null}
              </dd>
              {a.k === "gear" ? <ProgressBar value={a.v / a.of} tone="blue" className="mt-2 !h-1.5" /> : null}
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  );
}

/** A chapter opens on one card: its number, its name, a line, and the one thing that closes it. */
export function ChapterOpening({ C, s, n }: { C: PlayerCopy; s: PlayerSave; n: number }) {
  const t = C.CHAPTER.list[n - 1];
  const exit = CHAPTERS[n - 1]?.exit ?? null;
  return (
    <div className="mx-auto grid min-h-[78svh] max-w-6xl content-center px-3 py-4 sm:px-4 sm:py-6">
      <Field c={colorOf(s)} className="rise-in sm:grid sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-stretch">
        <Room C={C} s={s} className="!h-48 sm:order-2 sm:!h-auto sm:min-h-[22rem]" />
        <div className="flex flex-col justify-center p-5 sm:p-10">
          <h1 className="display text-balance text-[2.5rem] font-bold uppercase leading-[0.92] sm:text-[4rem]">
            <span className="block text-[1.5rem] leading-none sm:text-[2rem]">{C.CHAPTER.title(n)}</span>
            <span className="mt-2 block">{t.n}</span>
          </h1>
          <p className="mt-4 max-w-md text-[17px] leading-snug">{t.d}</p>
          {exit ? <p className="mt-4 max-w-md text-[17px] font-semibold leading-snug">{C.GOAL[exit]}</p> : null}
          <button
            type="button"
            autoFocus
            className="club-button mt-7 max-sm:w-full sm:w-fit sm:min-w-56"
            onClick={() => {
              sfx.start();
              playerActions.seeChapter();
              go("home");
            }}
          >
            {C.CHAPTER.start}
          </button>
        </div>
      </Field>
    </div>
  );
}
