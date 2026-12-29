"use client";

/**
 * R470: how the club plays, set once on Squad. The field shows the plan, the
 * two choices beside it (the game style and the plays) say how well the
 * starting three know each option, what the picked one beats and what beats
 * it. A tap sets it: every series opens on this plan from then on.
 */

import { useMemo } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { clubStyleOf, gamePlanOf } from "@/engine/career/gamePlan";
import { fitIn, GAME_STYLES, PLAYS, STYLE_KEYS, styleKeyBeats } from "@/engine/career/styles";
import type { CareerSave, GamePlan, SquadPlayer } from "@/engine/career/types";
import type { StyleKey } from "@/engine/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { weekOutlookOf, weeksToLevel } from "@/store/careerTraining";
import { coachAdaptsOf } from "@/store/gamePlanFlow";
import { FitMeter, fieldOrderOf } from "@/components/career/plan/planParts";
import { TacticBoard } from "@/components/career/plan/TacticBoard";
import { AppLink } from "@/components/ui/AppLink";
import { Hint } from "@/components/ui/Hint";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Toggle } from "@/components/ui/Toggle";

export function GamePlanBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const setGamePlan = useCareerStore((s) => s.setGamePlan);
  const G = C.gamePlan;
  const starters = useMemo(() => save.starterIds.map((id) => save.squad.find((p) => p.id === id)).filter((p): p is SquadPlayer => Boolean(p)), [save]);
  const plan = gamePlanOf(save.identity, starters);
  const style = useMemo(() => clubStyleOf(starters, save.identity), [starters, save.identity]);
  const outlook = useMemo(() => (save.phase === "running" ? weekOutlookOf(save) : null), [save]);
  const locked = save.phase === "ended" || Boolean(save.activeEvent?.userSeries && save.activeEvent.userSeries.state.games.length > 0);

  const axis = <T extends StyleKey>(id: "game" | "plays", keys: readonly T[], picked: T) => {
    const pace = outlook ? weeksToLevel(outlook.fit[id], outlook.after[id]) : null;
    const dropping = outlook ? outlook.after[id] < outlook.fit[id] - 0.01 : false;
    const loser = styleKeyBeats(picked);
    const winner = STYLE_KEYS.find((k) => styleKeyBeats(k) === picked)!;
    return (
      <div>
        <h3 className="mb-2.5 flex items-center gap-2 text-[15px] font-semibold text-ink max-sm:mb-1.5">
          {G.axes[id]}
          <Hint label={G.axes[id]}>
            <span className="grid gap-1.5">
              <span>{G.axisHelp[id]}</span>
              <span className="sm:hidden">{G.lines[picked]}</span>
              <span className="text-sub">{G.proficiencyHelp}</span>
            </span>
          </Hint>
        </h3>
        <div role="radiogroup" aria-label={G.axes[id]} className="grid grid-cols-3 gap-2">
          {keys.map((key) => {
            const on = key === picked;
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={on}
                disabled={locked}
                onClick={() => (on ? undefined : setGamePlan({ [id]: key } as Partial<GamePlan>))}
                className={cx(
                  "flex min-h-[5.25rem] min-w-0 flex-col justify-between gap-3 rounded-xl border px-2.5 py-3 max-sm:min-h-14 max-sm:gap-1 max-sm:py-2 text-left transition-colors sm:px-3.5",
                  on ? "border-blue-bright bg-picked" : "border-line bg-white/[0.03] enabled:hover:border-line-strong enabled:hover:bg-white/[0.07] disabled:opacity-60",
                )}
              >
                <span className="display block text-[15px] font-bold leading-[1.1] text-ink [overflow-wrap:anywhere] min-[400px]:text-base sm:text-lg">{G.styles[key]}</span>
                <FitMeter fit={fitIn(style, key)} label={G.styles[key]} onPicked={on} className="w-full max-sm:[&>span:first-child>span:first-child]:sr-only" />
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-[15px] leading-snug text-ink max-sm:hidden">{G.lines[picked]}</p>
        <p className="mt-1 flex flex-wrap gap-x-5 gap-y-0.5 text-[13px] text-sub max-sm:mt-1.5 max-sm:gap-x-4">
          <span>{G.beats} <span className="font-semibold text-good">{G.styles[loser]}</span></span>
          <span>{G.losesTo} <span className="font-semibold text-bad">{G.styles[winner]}</span></span>
          {pace ? <span className="text-ink">{G.paceTo(G.levels[pace.level], pace.weeks)}</span> : dropping ? <span className="text-orange-bright">{G.paceDown}</span> : null}
        </p>
      </div>
    );
  };

  return (
    <section data-tour="squad-plan" className="panel p-4 sm:p-5">
      <div className="card-head max-sm:hidden">
        <h2 className="card-title">{G.title}</h2>
        <AppLink href="/career/training" className="flex min-h-9 items-center gap-1 text-sm font-semibold text-sub transition-colors hover:text-ink">
          {G.train}
          <ChevronRightIcon className="size-4" />
        </AppLink>
      </div>
      {locked && save.phase !== "ended" ? <p className="mb-3 text-sm text-orange-bright">{G.locked}</p> : null}
      <div className="grid items-center gap-x-8 gap-y-5 max-sm:gap-y-3 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <TacticBoard pick={plan} label={G.board(G.styles[plan.game], G.styles[plan.plays])} names={fieldOrderOf(starters)} />
        <div className="min-w-0 space-y-6 max-sm:space-y-3">
          {axis("game", GAME_STYLES, plan.game)}
          {axis("plays", PLAYS, plan.plays)}
        </div>
      </div>
      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4 max-sm:mt-3 max-sm:pt-3">
        <div className="min-w-0 flex-1">
          <Toggle checked={coachAdaptsOf(save)} onChange={(adapt) => setGamePlan({ adapt })} disabled={save.phase === "ended"} label={save.coach ? G.adapt(save.coach.name) : G.adaptCaptain} />
        </div>
        <Hint label={save.coach ? G.adapt(save.coach.name) : G.adaptCaptain}>{G.adaptHelp}</Hint>
      </div>
    </section>
  );
}
