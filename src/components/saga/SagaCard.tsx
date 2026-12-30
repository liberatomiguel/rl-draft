"use client";

/** The world of this career on its main screen: the rules in force, the story, the era and its goal. */

import { useState, type ReactNode } from "react";
import { ERA_GOALS, STORIES, type EraGoalId, type SagaMode } from "@/config/sagas";
import { useSagaCopy } from "@/content/sagaCopy";
import { goalTarget, type SagaRule, type SagaState } from "@/engine/sagas";
import { ChoiceTile } from "@/components/career/wizard/SetupFrame";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { CheckIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { Stars, goalText, ruleLine, ruleName } from "./parts";

/** The three goals of an era, until he picks one. The clock never waits for it. */
export function EraPick({ saga, s, mode, onPick }: { saga: SagaState | undefined; s: number; mode: SagaMode; onPick: (id: EraGoalId) => void }) {
  const S = useSagaCopy();
  const [id, setId] = useState<EraGoalId | null>(null);
  const era = saga?.era;
  if (!era || era.goal || s > era.to) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title mb-3 flex items-center gap-1.5">{S.card.pick}<Hint label={S.card.pick}>{S.card.pickHint}</Hint></h2>
      <div role="radiogroup" aria-label={S.card.pick} className="grid gap-2 sm:grid-cols-3 sm:gap-3">
        {era.offer.map((g) => (
          <ChoiceTile key={g} active={id === g} onPick={() => setId(g)} className={cx("flex flex-col gap-2 max-sm:!py-3 max-sm:flex-row max-sm:items-center max-sm:justify-between", id !== g && "!bg-surface-strong")}>
            <span className="block min-w-0 text-[15px] font-semibold leading-snug text-ink">{goalText(S, g, mode)}</span>
            <Stars S={S} n={ERA_GOALS[g].stars} className="sm:mt-auto" />
          </ChoiceTile>
        ))}
      </div>
      <div className="mt-3 flex sm:justify-end">
        <Button className="max-sm:w-full" disabled={!id} onClick={() => id && onPick(id)}>{S.card.choose}</Button>
      </div>
    </section>
  );
}

function Row({ label, title, line, right }: { label?: string; title: string; line?: ReactNode; right?: ReactNode }) {
  return (
    <li className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
      <span className="min-w-0">
        {label ? <span className="block text-[13px] text-sub">{label}</span> : null}
        <span className="block text-[15px] font-semibold leading-snug text-ink">{title}</span>
        {line ? <span className="mt-0.5 block text-sm leading-snug text-sub">{line}</span> : null}
      </span>
      {right}
    </li>
  );
}

export function SagaCard({ saga, s, mode, seasonLabel, note, storyNote, className }: { saga: SagaState | undefined; s: number; mode: SagaMode; seasonLabel: (s: number) => string; /** What a rule leaves him right now (wages, signings). */ note?: (r: SagaRule) => string | null; storyNote?: string | null; className?: string }) {
  const S = useSagaCopy();
  if (!saga) return null;
  const era = saga.era && s <= saga.era.to ? saga.era : null;
  const one = saga.season?.s === s ? saga.season.rule : null;
  const { story, ghost } = saga;
  if (!saga.rules.length && !era && !one && !story && !ghost) return null;
  const rule = (r: SagaRule, label?: string) => {
    const now = note?.(r);
    return <Row key={`${label ?? ""}${r.id}`} label={label} title={ruleName(S, r)} line={<>{ruleLine(S, r, mode)}{now ? <span className="mt-0.5 block font-semibold text-ink">{now}</span> : null}</>} />;
  };
  const goal = era?.goal;
  const of = goal ? goalTarget(goal.id, mode) : 1;
  return (
    <section className={className ?? "panel p-4 sm:p-5"}>
      <div className="card-head"><h2 className="card-title">{S.card.title}</h2></div>
      <ul className="divide-y divide-line">
        {one ? rule(one, S.card.season) : null}
        {era?.rule ? rule(era.rule, `${S.card.era(era.n)}, ${S.card.until(seasonLabel(era.to))}`) : null}
        {goal ? (
          <Row
            label={S.card.goal}
            title={goalText(S, goal.id, mode)}
            right={
              goal.done !== undefined ? (
                <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-good"><CheckIcon className="size-4" />{S.card.met}</span>
              ) : of > 1 ? (
                <span className="display shrink-0 text-lg font-bold leading-none tabular-nums text-ink">{goal.n}/{of}</span>
              ) : (
                <Stars S={S} n={ERA_GOALS[goal.id].stars} />
              )
            }
          />
        ) : null}
        {story ? (
          <Row
            label={S.card.story}
            title={S.story[story.id].n}
            line={<>{S.story[story.id].d}{storyNote ? <span className="mt-0.5 block font-semibold text-ink">{storyNote}</span> : null}</>}
            right={story.state === "open" ? <Stars S={S} n={STORIES[story.id].stars} /> : <span className={`shrink-0 text-sm font-semibold ${story.state === "done" ? "text-good" : "text-sub"}`}>{S.card.storyState[story.state]}</span>}
          />
        ) : null}
        {saga.rules.map((r) => rule(r))}
        {ghost?.ref ? <Row label={S.card.ghost} title={ghost.name} right={<span className="shrink-0 text-sm text-sub">{ghost.region}</span>} /> : null}
      </ul>
    </section>
  );
}
