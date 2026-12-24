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

export function PlanPicker({ C, s, plan, style = null, tip, from, wide, onPlan }: { C: PlayerCopy; s: PlayerSave; plan: Gameplan; /** The opponent's style, once read. */ style?: StyleId | null; tip?: Gameplan | null; /** The game a change waits for. */ from?: number; /** Room for the seven priorities in two rows. */ wide?: boolean; onPlan: (p: Gameplan) => void }) {
  const ctx = ctxOf(s, s.series ?? undefined);
  const best = PRIORITIES.filter((p) => p !== "natural").reduce((a, b) => (fitOf(ctx, b) > fitOf(ctx, a) ? b : a));
  const note = (v: number) => (v >= 1 ? { t: C.MATCH.good, tone: "text-good" } : v <= -0.6 ? { t: C.MATCH.bad, tone: "text-bad" } : null);
  const set = (p: Partial<Gameplan>) => {
    sfx.click();
    onPlan({ ...plan, ...p });
  };
  const cell = (on: boolean) => cx("min-h-11 rounded-lg px-3 py-2 text-left transition-colors", on ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]");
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
        {STANCES.map((x) => {
          const mark = style ? note(PC_MATCH.stanceVs[style][x]) : null;
          return (
            <button key={x} type="button" role="radio" aria-checked={plan.stance === x} title={C.STANCE[x].d} onClick={() => set({ stance: x })} className={cx(cell(plan.stance === x), "!px-1.5 text-center")}>
              <span className="block truncate text-[15px] font-semibold text-ink">{C.STANCE[x].n}</span>
              {style ? <span className={cx("block min-h-4 text-[13px] leading-4", mark?.tone)}>{mark?.t}</span> : null}
            </button>
          );
        })}
      </div>
      <div role="radiogroup" aria-label={C.MATCH.priority} className={cx("mt-1.5 grid grid-cols-2 gap-1.5", wide && "sm:grid-cols-4")}>
        {PRIORITIES.map((x) => {
          const mark = (style ? note(PC_MATCH.priorityVs[style][x]) : null) ?? (x === best ? { t: C.MATCH.suits, tone: "text-blue-bright" } : null);
          return (
            <button key={x} type="button" role="radio" aria-checked={plan.prio === x} title={C.PRIO[x].d} onClick={() => set({ prio: x })} className={cx(cell(plan.prio === x), x === "natural" && !wide && "col-span-2")}>
              <span className="block truncate text-[15px] font-semibold text-ink">{C.PRIO[x].n}</span>
              {x === "natural" && !wide ? <span className="block truncate text-[13px] leading-4 text-sub">{C.PRIO[x].d}</span> : <span className={cx("block min-h-4 text-[13px] leading-4", mark?.tone)}>{mark?.t}</span>}
            </button>
          );
        })}
      </div>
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
