"use client";

/** Player Career: how the side plays, on the manager career's two axes (PC61). It counts from the next game not played yet. */

import { PLAY_IDS, PLAY_OF, STANCES, STYLE_AXES, type Gameplan, type PlayId, type StanceId, type StyleId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { bestPlay, ctxOf, playVs, stanceVs, suitsPlay } from "@/engine/player/match";
import type { PlayerSave } from "@/engine/player/types";
import { TacticBoard } from "@/components/career/plan/TacticBoard";
import { Hint } from "@/components/ui/Hint";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { PlanGlyph } from "./PlanGlyph";

/** The three stances by their names on the tactics board. */
const GAME_OF = { attack: "pressure", balanced: "balanced", defend: "counter" } as const;

export const samePlan = (a: Gameplan, b: Gameplan) => a.stance === b.stance && a.prio === b.prio;

/** One axis: what they play on it, and his three options. */
function Axis<T extends StanceId | PlayId>({ C, label, theirs, ids, value, name, worth, note, solo, onPick }: { C: PlayerCopy; label: string; theirs: string | null; ids: readonly T[]; value: T | null; name: (id: T) => string; worth: (id: T) => number; note: (id: T) => string | null; solo?: boolean; onPick: (id: T) => void }) {
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-[15px] font-semibold text-ink">{label}</h3>
        {theirs ? (
          <span className="text-[13px] text-sub">
            {C.MATCH.theirs} <span className="font-semibold text-ink">{theirs}</span>
          </span>
        ) : null}
      </div>
      <div role="radiogroup" aria-label={label} className="grid grid-cols-3 gap-2">
        {ids.map((id) => {
          const on = id === value;
          const w = theirs ? worth(id) : 0;
          const own = note(id);
          return (
            <button key={id} type="button" role="radio" aria-checked={on} onClick={() => onPick(id)} className={cx("flex min-h-14 min-w-0 flex-col rounded-lg px-2.5 py-2.5 text-left transition-colors", on ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
              <span className={cx("mb-2 block", on ? "text-ink" : "text-sub")}>
                <PlanGlyph id={id} solo={solo} />
              </span>
              <span className="block text-[15px] font-semibold leading-tight text-ink">{name(id)}</span>
              {w ? <span className={cx("mt-1 block text-[13px] leading-tight", w > 0 ? "text-good" : "text-bad")}>{w > 0 ? C.MATCH.good : C.MATCH.bad}</span> : own ? <span className="mt-1 block text-[13px] leading-tight text-blue-bright">{own}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PlanPicker({ C, s, plan, style = null, tip, next, board, onPlan }: { C: PlayerCopy; s: PlayerSave; plan: Gameplan; /** The opponent's style, once read. */ style?: StyleId | null; tip?: Gameplan | null; /** While a game runs: the one this plan is for, and what the side plays now where that is another. */ next?: { game: number; now: Gameplan | null }; /** The plan played out on the field beside the options: before a series. */ board?: boolean; onPlan: (p: Gameplan) => void }) {
  const ctx = ctxOf(s, s.series ?? undefined);
  const suits = suitsPlay(ctx);
  const play = PLAY_OF[plan.prio];
  const shown = play ?? bestPlay(ctx);
  // One against one, there is only how high he plays.
  const solo = s.series?.sides[0].players.length === 1;
  const names = s.series?.sides[0].players.map((p) => p.n) ?? [s.me.name];
  const set = (p: Partial<Gameplan>) => {
    sfx.click();
    onPlan({ ...plan, ...p });
  };
  return (
    <div>
      <div className="flex min-h-6 items-center justify-between gap-3">
        <h2 className="card-title flex items-center gap-1.5">
          {next ? C.SESSION.planNext : C.SESSION.plan}
          {solo ? null : <Hint label={C.SESSION.plan}>{C.SESSION.planNote}</Hint>}
        </h2>
        {next ? <span className="shrink-0 rounded-md bg-blue px-2 py-0.5 text-[13px] font-semibold text-white">{C.MATCH.game(next.game)}</span> : null}
      </div>
      {next ? (
        <p role="status" className="mt-1 min-h-5 text-[13px] text-sub">
          {next.now ? C.SESSION.playing(next.game - 1, solo ? C.STANCE[next.now.stance].n : `${C.STANCE[next.now.stance].n}, ${C.PRIO[next.now.prio].n.toLowerCase()}`) : C.SESSION.same}
        </p>
      ) : null}
      <div className={cx("mt-3", board && "grid items-center gap-x-6 gap-y-4 xl:grid-cols-2")}>
      {board ? <TacticBoard className="max-xl:order-last" pick={{ game: GAME_OF[plan.stance], plays: shown }} names={names} duel={solo} label={`${C.STANCE[plan.stance].n}, ${C.PRIO[shown].n}`} /> : null}
      <div className="min-w-0 space-y-4">
        <Axis C={C} label={C.MATCH.stance} theirs={style ? C.STANCE[STYLE_AXES[style].stance].n : null} ids={STANCES} value={plan.stance} name={(x) => C.STANCE[x].n} worth={(x) => (style ? stanceVs(style, x) : 0)} solo={solo} note={() => null} onPick={(stance) => set({ stance })} />
        {solo ? null : <Axis C={C} label={C.MATCH.priority} theirs={style ? C.PRIO[STYLE_AXES[style].play].n : null} ids={PLAY_IDS} value={play} name={(x) => C.PRIO[x].n} worth={(x) => (style ? playVs(style, x) : 0)} note={(x) => (x === suits ? C.MATCH.suits : null)} onPick={(prio) => set({ prio })} />}
      </div>
      </div>
      <p className="mt-3 text-[15px] leading-snug text-sub">
        {solo ? C.EARLY.soloPlan[plan.stance] : `${C.STANCE[plan.stance].d} ${C.PRIO[plan.prio].d}`}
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
