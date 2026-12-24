"use client";

/** Player Career: how he plays. A posture and a focus, his own and never the team's; they count from the next game not played yet. */

import { PRIORITIES, STANCES, PC_MATCH, type Gameplan, type StyleId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ctxOf, fitOf } from "@/engine/player/match";
import type { PlayerSave } from "@/engine/player/types";
import { Hint } from "@/components/ui/Hint";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";

export const samePlan = (a: Gameplan, b: Gameplan) => a.stance === b.stance && a.prio === b.prio;

export function PlanPicker({ C, s, plan, style = null, tip, from, onPlan }: { C: PlayerCopy; s: PlayerSave; plan: Gameplan; /** The opponent's style, once read. */ style?: StyleId | null; tip?: Gameplan | null; /** The game a change waits for. */ from?: number; onPlan: (p: Gameplan) => void }) {
  const ctx = ctxOf(s, s.series ?? undefined);
  const best = PRIORITIES.filter((p) => p !== "natural").reduce((a, b) => (fitOf(ctx, b) > fitOf(ctx, a) ? b : a));
  const note = (v: number) => (v >= 1 ? { t: C.MATCH.good, tone: "text-good" } : v <= -0.6 ? { t: C.MATCH.bad, tone: "text-bad" } : null);
  const set = (p: Partial<Gameplan>) => {
    sfx.click();
    onPlan({ ...plan, ...p });
  };
  const pick = (on: boolean) => cx("min-h-11 rounded-lg text-[15px] font-semibold transition-colors", on ? "picked text-ink" : "bg-white/[0.04] text-sub hover:bg-white/[0.07] hover:text-ink");
  /** Against a style already read: a good or a bad answer to it. */
  const sign = (v: number) => {
    const n = note(v);
    return n ? (
      <span className={cx("ml-1.5", n.tone)} aria-label={n.t}>
        {v > 0 ? "+" : "\u2212"}
      </span>
    ) : null;
  };
  const against = style ? note(Math.abs(PC_MATCH.priorityVs[style][plan.prio]) >= 0.6 ? PC_MATCH.priorityVs[style][plan.prio] : PC_MATCH.stanceVs[style][plan.stance]) : null;
  return (
    <div>
      <div className="flex min-h-6 items-center justify-between gap-3">
        <h2 className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
          {C.SESSION.plan}
          <Hint label={C.SESSION.plan}>{C.SESSION.planNote}</Hint>
        </h2>
        {from ? (
          <span role="status" className="text-[13px] font-semibold text-blue-bright">
            {C.SESSION.from(from)}
          </span>
        ) : null}
      </div>
      <div role="radiogroup" aria-label={C.MATCH.stance} className="mt-3 grid grid-cols-3 gap-1.5">
        {STANCES.map((x) => (
          <button key={x} type="button" role="radio" aria-checked={plan.stance === x} onClick={() => set({ stance: x })} className={cx(pick(plan.stance === x), "truncate px-1.5")}>
            {C.STANCE[x].n}
            {style ? sign(PC_MATCH.stanceVs[style][x]) : null}
          </button>
        ))}
      </div>
      <div role="radiogroup" aria-label={C.MATCH.priority} className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {PRIORITIES.map((x) => (
          <button key={x} type="button" role="radio" aria-checked={plan.prio === x} onClick={() => set({ prio: x })} className={cx(pick(plan.prio === x), "px-1.5 leading-tight")}>
            {C.PRIO[x].n}
            {style ? sign(PC_MATCH.priorityVs[style][x]) : null}
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-6 text-[15px] leading-6 text-sub">
        {C.PRIO[plan.prio].d}
        {plan.prio === best ? <span className="ml-2 font-semibold text-blue-bright">{C.MATCH.suits}</span> : null}
        {against ? <span className={cx("ml-2 font-semibold", against.tone)}>{against.t}</span> : null}
      </p>
      {tip ? (
        <div className="mt-3 flex min-h-11 items-center justify-between gap-3 text-[15px]">
          <span className="min-w-0 text-sub">
            {C.MATCH.coach}: <span className="text-ink">{`${C.STANCE[tip.stance].n}, ${C.PRIO[tip.prio].n.toLowerCase()}`}</span>
          </span>
          {samePlan(tip, plan) ? null : (
            <button type="button" onClick={() => set(tip)} className="min-h-11 shrink-0 px-2 text-[15px] font-semibold text-ink underline underline-offset-4">
              {C.MATCH.useCoach}
            </button>
          )}
        </div>
      ) : null}
    </div>
  );
}
