"use client";

/** Player Career: the chapters. The page that opens one, and the board of goals on the home screen (PC28). */

import type { PlayerCopy } from "@/content/playerCopy";
import { askAt } from "@/engine/player/asks";
import { chapterGoals, type GoalId } from "@/engine/player/chapters";
import { aims, type Aim } from "@/engine/player/guide";
import { topPeak } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CheckIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Room } from "./Room";
import { go, num, rankOf, rankText } from "./shared";

/** A goal with a count of its own says how far it is; money, rank and level read as they are. */
const COUNTED: ReadonlySet<GoalId> = new Set(["teamWork", "noticed", "coachAsks", "worldsTwice", "attribute99", "stepUp"]);

function Row({ done, text, tail, at }: { done: boolean; text: string; tail?: string; at?: number }) {
  return (
    <li className="py-2.5 first:pt-0 last:pb-0">
      <div className="flex items-start gap-3">
        <span className={cx("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border", done ? "border-good bg-good text-paper-ink" : "border-line-strong")}>{done ? <CheckIcon className="size-3.5" /> : null}</span>
        <span className={cx("min-w-0 flex-1 text-[15px] leading-snug", done ? "text-sub" : "text-ink")}>{text}</span>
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

export function GoalList({ C, s, n }: { C: PlayerCopy; s: PlayerSave; n?: number }) {
  return (
    <ul className="divide-y divide-line">
      {chapterGoals(s, n).map((g) => (
        <Row
          key={g.id}
          done={g.done}
          text={C.GOAL[g.id]}
          tail={COUNTED.has(g.id) && g.of > 1 ? C.UI.of(Math.floor(g.v), g.of) : undefined}
          at={g.of > 1 && g.v > 0 ? g.v / g.of : undefined}
        />
      ))}
    </ul>
  );
}

const aimText = (C: PlayerCopy, s: PlayerSave, a: Aim): string =>
  a.k === "goal" ? C.GOAL[a.id] : a.k === "ask" ? C.ASK.k[s.asks!.list[a.i].k](s.asks!.list[a.i].to) : a.k === "gear" ? C.AIM.gear(C.GEAR[a.id].steps[s.gear[a.id] + 1] ?? C.GEAR[a.id].n) : C.AIM.rank(rankText(C, rankOf(topPeak(s)).index));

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

/** A chapter opens on a page of its own: what changes, and what comes next. */
export function ChapterOpening({ C, s, n }: { C: PlayerCopy; s: PlayerSave; n: number }) {
  const t = C.CHAPTER.list[n - 1];
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <div className="panel overflow-hidden">
        <Room C={C} s={s} className="border-b border-line" />
        <div className="p-4 sm:p-6">
          <p className="text-[15px] text-sub">{C.CHAPTER.title(n)}</p>
          <h1 className="page-title mt-2">
            <span className="title-slab">{t.n}</span>
          </h1>
          <p className="mt-2 text-[17px] text-ink">{t.d}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-10">
            <section>
              <h2 className="card-title">{C.CHAPTER.opens}</h2>
              <ul className="mt-3 space-y-2.5">
                {t.opens.map((x) => (
                  <li key={x} className="flex gap-3 text-[15px] leading-snug text-ink">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="card-title">{C.CHAPTER.goals}</h2>
              <div className="mt-3">
                <GoalList C={C} s={s} n={n} />
              </div>
            </section>
          </div>
          <div className="action-dock mt-6">
            <Button
              variant="primary"
              size="lg"
              autoFocus
              className="max-sm:w-full"
              onClick={() => {
                sfx.start();
                playerActions.seeChapter();
                go("home");
              }}
            >
              {C.CHAPTER.start}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
