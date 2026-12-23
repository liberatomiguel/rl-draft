"use client";

/**
 * Player Career: an event the user plays. Before a game, the call; during it,
 * the pitch, the feed and his one take over; after it, the numbers. The live
 * game lives in `live.ts` and is booked in the save the moment it ends.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { PC_MATCH, PRIORITIES, STANCES, type PriorityId, type StanceId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { currentRound } from "@/engine/player/bracket";
import { isRivalSide, studied } from "@/engine/player/events";
import { BOX, autoStance, autoTick, canTake, ctxOf, edgeNow, fitOf, gameMvp, newGame, playTick, settleKey, ratingOf, repeatsOf, seriesOver, takeCost, takeOver } from "@/engine/player/match";
import type { EventState, GameLine, LiveGame, MatchEvent, PlayerSave, SeriesState } from "@/engine/player/types";
import { viewerSupported, type ViewerState } from "@/components/match/viewer/viewerApi";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { sfx } from "@/lib/sfx";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { PC_PLAY, type ExecId } from "@/config/playerPlays";
import { KeyPlayCard } from "./KeyPlay";
import { setLive, useLive, type LiveSlot } from "./live";
import { Pitch } from "./Pitch";
import { Stage3D } from "./Stage3D";
import { Fig, TeamMark, eventName, num } from "./shared";

/** A key play is read before the game goes on. */
const FLASH_MS = 1500;

type Plan = { stance: StanceId; prio: PriorityId };

// ---- words ------------------------------------------------------------------------

function feedText(C: PlayerCopy, x: SeriesState, e: MatchEvent): string {
  const F = C.FEED;
  const own = x.sides[e.s].players;
  const other = x.sides[e.s === 0 ? 1 : 0].players;
  const me = e.s === 0 && e.p === 0;
  const pick = (l: readonly ((p: Record<string, string | number>) => string)[], p: Record<string, string | number> = {}) => l[e.t % l.length](p);
  const n = own[e.p]?.n ?? "";
  const m = e.m ? C.MECH[e.m].n : "";
  const denied = e.a === undefined ? "" : (other[e.a]?.n ?? "");
  const hitMe = e.s === 1 && e.a === 0;
  switch (e.k) {
    case "goal": {
      const a = e.a === undefined ? "" : (own[e.a]?.n ?? "");
      if (me) return pick(F.goalMe, { a, m });
      if (e.s === 0 && e.a === 0) return pick(F.goalAssist, { n, m });
      return pick(e.s === 0 ? F.goalMate : F.goalOpp, { n, a });
    }
    case "save":
      return me ? pick(F.saveMe, { a: denied, m }) : e.s === 0 ? pick(F.saveMate, { n, a: denied }) : hitMe ? pick(F.saveOppMe, { n }) : pick(F.saveOpp, { n, a: denied });
    case "stop":
      return me ? pick(F.stopMe, { a: denied }) : pick(e.s === 0 ? F.stopMate : F.stopOpp, { n, a: denied });
    case "shot":
      return me ? pick(F.shotMe) : pick(e.s === 0 ? F.shotUs : F.shotOpp, { n });
    case "demo":
      return me ? pick(F.demoMe, { a: denied }) : e.s === 0 ? pick(F.demoUs, { n, a: denied }) : hitMe ? pick(F.demoOppMe, { n }) : pick(F.demoOpp, { n, a: denied });
    case "steal":
      return me ? pick(F.stealMe) : pick(e.s === 0 ? F.stealUs : F.stealOpp, { n });
    case "take":
      return pick(F.take);
    default:
      return pick(F.mid);
  }
}

const clockText = (sec: number, ot: boolean): string => {
  const v = ot ? sec - 300 : Math.max(0, 300 - sec);
  return `${ot ? "+" : ""}${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, "0")}`;
};

// ---- the head -----------------------------------------------------------------------

function Pips({ x, side }: { x: SeriesState; side: 0 | 1 }) {
  const need = Math.ceil(x.bo / 2);
  return (
    <span className={cx("mt-1.5 flex gap-1", side === 1 ? "justify-end" : "")} aria-hidden>
      {Array.from({ length: need }, (_, i) => (
        <span key={i} className={cx("h-1.5 w-4 rounded-sm", i < x.wins[side] ? (side === 0 ? "bg-orange" : "bg-blue") : "bg-white/12")} />
      ))}
    </span>
  );
}

function Side({ x, i }: { x: SeriesState; i: 0 | 1 }) {
  return (
    <div className={cx("flex min-w-0 flex-1 items-center gap-2.5", i === 1 ? "flex-row-reverse text-right" : "")}>
      <TeamMark id={x.sides[i].id} name={x.sides[i].n} size="sm" className="sm:!h-11 sm:!w-11" />
      <div className="min-w-0">
        <div className="display truncate text-[15px] font-semibold leading-tight text-ink sm:text-lg">{x.sides[i].n}</div>
        <Pips x={x} side={i} />
      </div>
    </div>
  );
}

function Scoreboard({ C, x, middle, sub, score }: { C: PlayerCopy; x: SeriesState; middle: React.ReactNode; sub?: React.ReactNode; score?: [number, number] }) {
  return (
    <div className="flex items-center gap-2 sm:gap-4" aria-label={`${x.sides[0].n} ${C.UI.vs} ${x.sides[1].n}`}>
      <Side x={x} i={0} />
      <div className="shrink-0 text-center">
        <div className="display flex items-center justify-center gap-2.5 text-3xl font-bold tabular-nums leading-none text-ink sm:text-5xl">
          {score ? (
            <>
              <span className={score[0] >= score[1] ? "" : "text-sub"}>{score[0]}</span>
              <span className="text-lg text-faint sm:text-2xl">:</span>
              <span className={score[1] >= score[0] ? "" : "text-sub"}>{score[1]}</span>
            </>
          ) : (
            <span className="text-xl text-sub sm:text-2xl">{C.UI.vs}</span>
          )}
        </div>
        <div className="display mt-1 text-sm font-semibold tabular-nums text-sub">{middle}</div>
        {sub}
      </div>
      <Side x={x} i={1} />
    </div>
  );
}

// ---- the call -------------------------------------------------------------------------

const verdict = (v: number): "good" | "even" | "bad" => (v >= 0.5 ? "good" : v <= -0.5 ? "bad" : "even");
const VERDICT_TONE = { good: "text-good", even: "text-faint", bad: "text-bad" } as const;

function CallPicker({ C, s, x, plan, onPlan, compact }: { C: PlayerCopy; s: PlayerSave; x: SeriesState; plan: Plan; onPlan: (p: Plan) => void; compact?: boolean }) {
  const ctx = useMemo(() => ctxOf(s, x), [s, x]);
  const st = x.sides[1].st;
  if (compact) {
    return (
      <div className="space-y-2">
        <div role="radiogroup" aria-label={C.MATCH.stance} className="grid grid-cols-3 gap-1.5">
          {STANCES.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={plan.stance === k} onClick={() => onPlan({ ...plan, stance: k })} className={cx("display min-h-11 rounded-lg border text-sm font-semibold", plan.stance === k ? "border-orange text-ink" : "border-line text-sub hover:border-line-strong")}>
              {C.STANCE[k].n}
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label={C.MATCH.priority} className="grid grid-cols-3 gap-1.5">
          {PRIORITIES.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={plan.prio === k} onClick={() => onPlan({ ...plan, prio: k })} className={cx("display min-h-11 rounded-lg border px-1 text-[13px] font-semibold", plan.prio === k ? "border-orange text-ink" : "border-line text-sub hover:border-line-strong")}>
              {C.PRIO[k].n}
            </button>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-5">
      <div>
        <div className="kicker mb-2">{C.MATCH.stance}</div>
        <div role="radiogroup" aria-label={C.MATCH.stance} className="grid grid-cols-3 gap-2">
          {STANCES.map((k) => {
            const v = verdict(PC_MATCH.stanceVs[st][k]);
            return (
              <button key={k} type="button" role="radio" aria-checked={plan.stance === k} onClick={() => onPlan({ ...plan, stance: k })} className={cx("panel flex h-full flex-col p-2.5 text-left transition-colors sm:p-3.5", plan.stance === k ? "!border-orange" : "hover:border-line-strong")}>
                <span className="display text-[15px] font-semibold text-ink sm:text-base">{C.STANCE[k].n}</span>
                <span className="mt-1 hidden text-xs leading-snug text-sub sm:block">{C.STANCE[k].d}</span>
                {x.read ? <span className={cx("mt-1 text-xs sm:mt-2", VERDICT_TONE[v])}>{C.MATCH[v]}</span> : null}
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <div className="kicker mb-2">{C.MATCH.priority}</div>
        <div role="radiogroup" aria-label={C.MATCH.priority} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PRIORITIES.map((k) => {
            const v = verdict(PC_MATCH.priorityVs[st][k]);
            const fit = fitOf(ctx, k);
            const seen = repeatsOf(x, k);
            const mechs = ctx.mechs.filter((m) => m.serves === k && m.level > 0);
            return (
              <button key={k} type="button" role="radio" aria-checked={plan.prio === k} onClick={() => onPlan({ ...plan, prio: k })} className={cx("panel flex h-full flex-col p-3 text-left transition-colors sm:p-3.5", plan.prio === k ? "!border-orange" : "hover:border-line-strong")}>
                <span className="display text-[15px] font-semibold text-ink sm:text-base">{C.PRIO[k].n}</span>
                <span className="mt-0.5 text-xs leading-snug text-sub">{C.PRIO[k].d}</span>
                <span className="mt-auto flex flex-wrap gap-x-2.5 gap-y-0.5 pt-2 text-xs">
                  {x.read ? <span className={VERDICT_TONE[v]}>{C.MATCH[v]}</span> : null}
                  {fit >= 0.35 ? <span className="text-good">{C.MATCH.suits}</span> : null}
                  {seen ? <span className="text-bad">{C.MATCH.repeat}</span> : null}
                  {mechs.map((m) => (
                    <span key={m.id} className="text-blue-bright">{`${C.MECH[m.id].n} ${m.level}`}</span>
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function BeforeGame({ C, s, x, ev }: { C: PlayerCopy; s: PlayerSave; x: SeriesState; ev: EventState }) {
  const [asking, setAsking] = useState(false);
  const view = useLive((l) => l.view);
  const can3d = viewerSupported();
  const plan = x.plan;
  const opp = x.sides[1];
  const extra = studied(s, ev.kind);
  const last = x.games[x.games.length - 1];
  const setPlan = (p: Plan) => {
    sfx.click();
    playerActions.setCall(p);
  };
  const start = () => {
    sfx.start();
    const g = newGame(x);
    if (view === "3d" && can3d) {
      const ctx = ctxOf(s, x);
      while (!g.over) {
        if (!g.taken && g.tick >= 13 && Math.abs(g.score[0] - g.score[1]) <= 1 && canTake(g, ctx.traits)) takeOver(g, ctx.traits);
        autoTick(x, g, { ...plan, stance: autoStance(g, plan.stance) }, ctx);
      }
      setLive({ key: x.key, g, used: { [plan.prio]: g.tick }, stage: "3d", seen: false });
      return;
    }
    setLive({ key: x.key, g, used: {}, stage: "live", seen: false });
  };
  const actions = (
    <>
      <Button variant="primary" size="lg" onClick={start} className="max-sm:flex-1 max-sm:!px-2 max-sm:!text-[15px]">
        {C.MATCH.watch}
      </Button>
      <Button size="lg" onClick={playerActions.simGame} className="max-sm:flex-1 max-sm:!px-2 max-sm:!text-[15px]">
        {C.MATCH.quick}
      </Button>
    </>
  );
  return (
    <>
      <div className="panel p-4 sm:p-5">
        <Scoreboard C={C} x={x} middle={C.MATCH.game(x.games.length + 1)} sub={<div className="text-[11px] text-faint">{C.MATCH.bestOf(x.bo)}</div>} />
        <div className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-[1fr_auto]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="display text-base font-semibold text-ink">{x.read ? C.STYLE[opp.st].n : C.MATCH.unread}</span>
              {isRivalSide(s, opp.id) ? <Badge tone="orange">{C.MATCH.rivalry}</Badge> : null}
            </div>
            <p className="mt-0.5 text-sm text-sub">{x.read ? C.STYLE[opp.st].d : C.MATCH.unreadNote}</p>
            {extra >= 0.1 ? <p className="mt-1 text-xs text-bad">{C.MATCH.studied(num(C, extra, 1))}</p> : null}
          </div>
          <div className="flex items-start gap-6">
            <Fig label={C.UI.you} value={num(C, x.sides[0].s, 1)} />
            <Fig label={opp.n} value={num(C, opp.s, 1)} className="max-w-28" />
          </div>
        </div>
        {x.ask ? (
          <p className="mt-3 border-t border-line pt-3 text-sm text-sub">
            {C.ASKS.series}: <span className="text-ink">{C.ASKS.seriesK[x.ask.k](x.ask.to)}</span>
          </p>
        ) : null}
        {last ? (
          <p className="mt-3 border-t border-line pt-3 text-sm text-sub">
            {C.MATCH.lastGame}: <span className={cx("display font-semibold tabular-nums", last.score[0] > last.score[1] ? "text-good" : "text-bad")}>{`${last.score[0]} : ${last.score[1]}`}</span>
            {last.ot ? ` (${C.MATCH.ot})` : ""}, {C.UI.rating.toLowerCase()} {num(C, last.rating, 1)}
          </p>
        ) : null}
        <div className="mt-4 hidden items-center gap-3 border-t border-line pt-4 sm:flex">{actions}</div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="card-title">{C.MATCH.call}</h2>
        <div className="flex items-center gap-2 text-sm text-sub">
          <span>
            {C.MATCH.coach}: <span className="text-ink">{C.MATCH.coachSays(C.STANCE[x.tip.stance].n, C.PRIO[x.tip.prio].n)}</span>
          </span>
          {x.tip.stance !== plan.stance || x.tip.prio !== plan.prio ? (
            <Button size="sm" onClick={() => setPlan({ ...x.tip })}>
              {C.MATCH.useCoach}
            </Button>
          ) : null}
        </div>
      </div>
      <div className="mt-3">
        <CallPicker C={C} s={s} x={x} plan={plan} onPlan={setPlan} />
      </div>
      <div className="mt-4 max-w-sm">
        <div className="flex justify-between text-xs">
          <span className="text-sub">{C.MATCH.focus}</span>
          <span className="tabular-nums text-ink">{Math.round(x.focus)}</span>
        </div>
        <ProgressBar value={x.focus / 100} tone={x.focus < PC_MATCH.focus.low ? "orange" : "blue"} className="mt-1.5 !h-1.5" label={C.MATCH.focus} />
      </div>
      {can3d ? (
        <div className="mt-4">
          <div role="radiogroup" aria-label={C.MATCH.view3d} className="inline-grid grid-cols-2 gap-1.5">
            {(["live", "3d"] as const).map((v) => (
              <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => useLive.setState({ view: v })} className={cx("display min-h-11 rounded-lg border px-4 text-sm font-semibold sm:min-h-9", view === v ? "border-line-strong bg-white/[0.06] text-ink" : "border-line text-sub hover:text-ink")}>
                {v === "3d" ? C.MATCH.view3d : C.MATCH.live2d}
              </button>
            ))}
          </div>
          {view === "3d" ? <p className="mt-1.5 text-xs text-faint">{C.MATCH.view3dNote}</p> : null}
        </div>
      ) : null}

      <div className="mt-3 flex flex-wrap gap-1">
        <Button variant="ghost" size="sm" onClick={playerActions.simSeries}>
          {C.MATCH.simSeries}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setAsking(true)}>
          {C.MATCH.simEvent}
        </Button>
      </div>
      <div className="action-dock mt-3 flex items-center gap-2 sm:hidden">{actions}</div>
      <Modal
        open={asking}
        title={C.MATCH.simEvent}
        onClose={() => setAsking(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setAsking(false)}>
              {C.UI.cancel}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setAsking(false);
                playerActions.finishEvent();
              }}
            >
              {C.UI.confirm}
            </Button>
          </>
        }
      >
        <p className="text-sm text-sub">{C.MATCH.simEventAsk}</p>
      </Modal>
    </>
  );
}

// ---- the game ---------------------------------------------------------------------------

function Momentum({ C, v }: { C: PlayerCopy; v: number }) {
  return (
    <div>
      <div className="text-xs text-sub">{C.MATCH.momentum}</div>
      <div className="relative mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8" aria-hidden>
        <span className="absolute inset-y-0 left-1/2 w-px bg-line-strong" />
        <span
          className={cx("absolute inset-y-0 left-1/2 w-1/2 origin-left transition-transform duration-500", v >= 0 ? "bg-orange" : "bg-blue")}
          style={{ transform: `scaleX(${(-v).toFixed(3)})` }}
        />
      </div>
    </div>
  );
}

function LiveGameView({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: SeriesState }) {
  const slot = useLive((l) => l.slot)!;
  const speed = useLive((l) => l.speed);
  const keys = useLive((l) => l.keys);
  const [paused, setPaused] = useState(false);
  const reduced = useOsReducedMotion();
  const ctx = useMemo(() => ctxOf(s, x), [s, x]);
  const { g } = slot;
  const plan = x.plan;

  useEffect(() => {
    if (paused || g.over || (g.key && keys)) return;
    const t = setTimeout(() => {
      const now = useLive.getState().slot;
      if (!now || now.g.over) return;
      const copy: LiveGame = structuredClone(now.g);
      const flash = copy.key ? settleKey(x, copy, plan, ctx, null) : null;
      if (!flash) playTick(x, copy, plan, ctx);
      const last = copy.events[copy.events.length - 1];
      if (last?.k === "goal" && copy.events.length > now.g.events.length) (last.s === 0 ? sfx.matchWin : sfx.matchLose)();
      setLive({ ...now, g: copy, flash, used: { ...now.used, [plan.prio]: (now.used[plan.prio] ?? 0) + 1 } });
    }, g.key ? 0 : slot.flash ? FLASH_MS : PC_MATCH.tickMs / speed);
    return () => clearTimeout(t);
  }, [g, slot.flash, paused, speed, keys, x, plan, ctx]);

  const answer = (o: number | null, exec?: ExecId) => {
    const now = useLive.getState().slot;
    if (!now?.g.key) return;
    const copy: LiveGame = structuredClone(now.g);
    const flash = settleKey(x, copy, plan, ctx, o, exec);
    if (flash) (flash.won ? sfx.matchWin : sfx.matchLose)();
    setLive({ ...now, g: copy, flash, used: { ...now.used, [plan.prio]: (now.used[plan.prio] ?? 0) + 1 } });
  };

  const toEnd = () => {
    const now = useLive.getState().slot;
    if (!now) return;
    const copy: LiveGame = structuredClone(now.g);
    const used = { ...now.used };
    while (!copy.over) {
      autoTick(x, copy, plan, ctx);
      used[plan.prio] = (used[plan.prio] ?? 0) + 1;
    }
    setLive({ ...now, g: copy, used, flash: null });
  };
  const take = () => {
    const now = useLive.getState().slot;
    if (!now) return;
    const copy: LiveGame = structuredClone(now.g);
    if (takeOver(copy, ctx.traits)) {
      sfx.start();
      setLive({ ...now, g: copy });
    }
  };
  const sec = g.tick * PC_MATCH.tickSeconds;
  const me = g.box[0][0];
  const feed = g.events.slice(0, -1).slice(-9).reverse();
  const now = g.events[g.events.length - 1];
  const cost = takeCost(ctx.traits);
  const late = !g.ot && sec >= 240;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-5 gap-y-3 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div className="panel p-3.5 sm:p-5">
        <Scoreboard
          C={C}
          x={x}
          score={g.score}
          middle={<span className={g.ot || late ? "text-orange-bright" : ""}>{g.ot ? `${C.MATCH.overtime} ${clockText(sec, true)}` : clockText(sec, false)}</span>}
          sub={<div className="text-[11px] text-faint">{C.MATCH.game(g.no)}</div>}
        />
        {g.key && keys ? (
          <div className="mt-5 min-h-[19rem]">
            <KeyPlayCard key={`${g.no}:${g.tick}`} C={C} id={g.key.id} hands={ctx.hands} gap={edgeNow(x, g, plan, ctx)} called={g.key.called} seconds={paused ? undefined : PC_PLAY.seconds} onPlay={answer} />
          </div>
        ) : (
          <>
        <Pitch g={g} me={`${g.score[0]} : ${g.score[1]}`} fast={reduced || speed > 1} className="mt-3 max-h-[19rem] sm:mt-4" />
        <p aria-live="polite" className={cx("display mt-2.5 min-h-6 truncate text-center text-base font-semibold sm:text-lg", slot.flash ? (slot.flash.won ? "text-good" : "text-bad") : now?.k === "goal" ? (now.s === 0 ? "text-good" : "text-bad") : now && now.s === 0 && now.p === 0 ? "text-ink" : "text-sub")}>
          {slot.flash ? C.PLAY.done[slot.flash.out] : now ? feedText(C, x, now) : C.FEED.start}
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-4">
          <Momentum C={C} v={g.mom} />
          <div>
            <div className="flex justify-between text-xs">
              <span className="text-sub">{C.MATCH.focus}</span>
              <span className="tabular-nums text-ink">{Math.round(g.focus)}</span>
            </div>
            <ProgressBar value={g.focus / 100} tone={g.focus < PC_MATCH.focus.low ? "orange" : "good"} className="mt-1.5 !h-1.5" label={C.MATCH.focus} />
          </div>
        </div>
          </>
        )}
      </div>

      <div className={cx("space-y-3", g.key && keys ? "max-lg:hidden" : "")}>
        <Button variant="primary" size="lg" full disabled={!canTake(g, ctx.traits)} onClick={take}>
          {g.take > 0 ? C.PLAY.calling : g.taken ? C.MATCH.taken : C.PLAY.call}
        </Button>
        <p className={cx("text-xs text-faint", g.taken ? "invisible" : "")}>{C.PLAY.callNote(cost)}</p>
        <CallPicker C={C} s={s} x={x} plan={plan} onPlan={playerActions.setCall} compact />
        <div className="grid grid-cols-5 gap-2 border-t border-line pt-3">
          <Fig size="sm" label={C.MATCH.box.goals} value={me[BOX.goals]} />
          <Fig size="sm" label={C.MATCH.box.assists} value={me[BOX.assists]} />
          <Fig size="sm" label={C.MATCH.box.saves} value={me[BOX.saves]} />
          <Fig size="sm" label={C.MATCH.box.shots} value={me[BOX.shots]} />
          <Fig size="sm" label={C.MATCH.box.rating} value={num(C, ratingOf(me, g.score[1], g.score[0] >= g.score[1]), 1)} />
        </div>
        <button type="button" role="switch" aria-checked={keys} onClick={() => useLive.setState({ keys: !keys })} className="flex min-h-11 w-full items-center justify-between gap-3 border-t border-line text-sm sm:min-h-9">
          <span className="text-sub">{C.PLAY.mode}</span>
          <span className="display font-semibold text-ink">{keys ? C.PLAY.ask : C.PLAY.auto}</span>
        </button>
        <div className="flex items-center gap-1.5">
          <Button size="sm" onClick={() => setPaused(!paused)} className="flex-1">
            {paused ? C.MATCH.resume : C.MATCH.pause}
          </Button>
          {([1, 2, 4] as const).map((v) => (
            <Button key={v} size="sm" variant={speed === v ? "secondary" : "ghost"} aria-pressed={speed === v} onClick={() => useLive.setState({ speed: v })} className="!px-2.5">
              {v}x
            </Button>
          ))}
          <Button size="sm" variant="ghost" onClick={toEnd} className="!px-2.5">
            {C.MATCH.toEnd}
          </Button>
        </div>
      </div>
      {feed.length ? (
        <ul className="divide-y divide-line lg:col-span-2">
          {feed.map((e, i) => (
            <li key={`${e.t}-${e.k}-${g.events.length - i}`} className="flex items-baseline gap-3 py-2 text-sm">
              <span className="display w-11 shrink-0 text-xs font-semibold tabular-nums text-faint">{clockText(e.t, e.t >= 300)}</span>
              <span className={cx("min-w-0", e.k === "goal" ? (e.s === 0 ? "display font-semibold text-good" : "display font-semibold text-bad") : e.s === 0 && e.p === 0 ? "text-ink" : "text-sub")}>{feedText(C, x, e)}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** The same game in the 3D viewer: already played, so the only control is the way out. */
function Broadcast({ C, s, x, slot }: { C: PlayerCopy; s: PlayerSave; x: SeriesState; slot: LiveSlot }) {
  const speed = useLive((l) => l.speed);
  const [v, setV] = useState({ score: [0, 0] as [number, number], clock: 300, overtime: false });
  const done = () => setLive({ ...slot, seen: true });
  const onState = (n: ViewerState) => {
    // The viewer's team 1 is his side.
    const clock = Math.floor(n.clock);
    if (n.score[1] !== v.score[0] || n.score[0] !== v.score[1] || clock !== v.clock || n.overtime !== v.overtime) setV({ score: [n.score[1], n.score[0]], clock, overtime: n.overtime });
  };
  const time = `${Math.floor(v.clock / 60)}:${String(v.clock % 60).padStart(2, "0")}`;
  return (
    <div>
      <div className="panel mb-3 p-3.5 sm:p-4">
        <Scoreboard C={C} x={x} score={v.score} middle={<span className={v.overtime ? "text-orange-bright" : ""}>{v.overtime ? `${C.MATCH.overtime} +${time}` : time}</span>} sub={<div className="text-[11px] text-faint">{C.MATCH.game(slot.g.no)}</div>} />
      </div>
      <Stage3D C={C} series={x} g={slot.g} seed={s.seed} speed={speed} onState={onState} onEnd={done} />
      <Button className="mt-3" onClick={done}>
        {C.MATCH.toEnd}
      </Button>
    </div>
  );
}

// ---- after ---------------------------------------------------------------------------------

function BoxTable({ C, x, line }: { C: PlayerCopy; x: SeriesState; line: GameLine }) {
  const best = gameMvp(line);
  const cols = [BOX.goals, BOX.assists, BOX.saves, BOX.shots, BOX.demos] as const;
  const heads = [C.MATCH.box.goals, C.MATCH.box.assists, C.MATCH.box.saves, C.MATCH.box.shots, C.MATCH.box.demos, C.MATCH.box.rating];
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm tabular-nums">
        <thead>
          <tr className="text-right text-[11px] text-faint">
            <th className="py-1 text-left font-medium" />
            {heads.map((h) => (
              <th key={h} className="w-9 py-1 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        {([0, 1] as const).map((side) => (
          <tbody key={side} className="border-t border-line-strong">
            {x.sides[side].players.map((p, i) => {
              const row = line.box[side][i];
              const won = line.score[side] > line.score[side === 0 ? 1 : 0];
              const top = best.side === side && best.p === i;
              return (
                <tr key={i} className="border-t border-line text-right first:border-t-0">
                  <td className={cx("max-w-32 truncate py-1.5 text-left", side === 0 && i === 0 ? "display font-semibold text-ink" : "text-sub")}>
                    {p.n}
                    {top ? (
                      <span className="ml-2 inline-block">
                        <Badge tone="gold">MVP</Badge>
                      </span>
                    ) : null}
                  </td>
                  {cols.map((k) => (
                    <td key={k} className={row[k] ? "text-ink" : "text-faint"}>
                      {row[k]}
                    </td>
                  ))}
                  <td className="display font-semibold text-ink">{num(C, ratingOf(row, line.score[side === 0 ? 1 : 0], won), 1)}</td>
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** The coach's ask, from the games played (the engine books it when the series closes). */
function askMet(x: SeriesState): boolean {
  if (!x.ask) return false;
  const k = x.ask.k;
  const v = k === "rating" ? x.games.reduce((a, g) => a + g.rating, 0) / Math.max(1, x.games.length) : x.games.reduce((a, g) => a + g.box[0][0][k === "goals" ? BOX.goals : k === "assists" ? BOX.assists : BOX.saves], 0);
  return Math.round(v * 100) / 100 >= x.ask.to;
}

function AfterGame({ C, x, over }: { C: PlayerCopy; x: SeriesState; over: boolean }) {
  const line = x.games[x.games.length - 1];
  const won = x.wins[0] > x.wins[1];
  const gameWon = line.score[0] > line.score[1];
  const next = (
    <Button
      variant="primary"
      size="lg"
      className="max-sm:flex-1"
      onClick={() => {
        setLive(null);
        if (over) playerActions.endSeries();
      }}
    >
      {over ? C.MATCH.onward : C.MATCH.nextGame}
    </Button>
  );
  return (
    <div>
      <div className="panel p-4 sm:p-5">
        <Scoreboard C={C} x={x} score={over ? x.wins : line.score} middle={over ? (won ? C.MATCH.seriesWon : C.MATCH.seriesLost) : `${C.FEED.end}${line.ot ? `, ${C.MATCH.ot}` : ""}`} sub={<div className="text-[11px] text-faint">{C.MATCH.bestOf(x.bo)}</div>} />
        {over ? (
          <ul className="mt-4 flex flex-wrap justify-center gap-2 border-t border-line pt-4">
            {x.games.map((g, i) => (
              <li key={i} className="rounded-lg border border-line px-3 py-1.5 text-center">
                <div className={cx("display text-base font-bold tabular-nums", g.score[0] > g.score[1] ? "text-good" : "text-bad")}>{`${g.score[0]}:${g.score[1]}`}</div>
                <div className="text-[11px] tabular-nums text-faint">{num(C, g.rating, 1)}</div>
              </li>
            ))}
          </ul>
        ) : null}
        {over && x.ask ? <p className={cx("mt-3 text-center text-sm", askMet(x) ? "text-good" : "text-sub")}>{`${askMet(x) ? C.ASKS.met : C.ASKS.unmet}: ${C.ASKS.seriesK[x.ask.k](x.ask.to)}`}</p> : null}
        <div className="mt-4 hidden justify-center border-t border-line pt-4 sm:flex">{next}</div>
      </div>
      <div className="panel mt-3 p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="card-title">{C.MATCH.game(x.games.length)}</h2>
          <span className={cx("display text-sm font-semibold tabular-nums", gameWon ? "text-good" : "text-bad")}>{`${line.score[0]} : ${line.score[1]}`}</span>
        </div>
        <BoxTable C={C} x={x} line={line} />
      </div>
      <div className="action-dock mt-4 flex gap-2 sm:hidden">{next}</div>
    </div>
  );
}

// ---- beside it -------------------------------------------------------------------------------

function EventSide({ C, s, ev }: { C: PlayerCopy; s: PlayerSave; ev: EventState }) {
  const round = currentRound(ev);
  const swiss = round.k === "swiss";
  // The round being played first, the earlier ones under it.
  const ko = ev.rounds.filter((r) => r.k !== "swiss").reverse();
  return (
    <div className="space-y-4">
      {s.seriesLog.length ? (
        <section className="panel p-4">
          <h2 className="card-title">{C.MATCH.route}</h2>
          <ul className="mt-1.5 divide-y divide-line">
            {s.seriesLog.map((l) => (
              <li key={l.key} className="flex items-center gap-2 py-1.5 text-sm">
                <TeamMark id={l.oppId} name={l.opp} size="xs" />
                <span className="min-w-0 flex-1 truncate text-sub">{l.opp}</span>
                <span className={cx("display font-bold tabular-nums", l.w[0] > l.w[1] ? "text-good" : "text-bad")}>{`${l.w[0]}:${l.w[1]}`}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="panel p-4">
        <h2 className="card-title">{swiss ? C.ROUND.swiss : C.MATCH.bracket}</h2>
        {swiss ? (
          <ul className="mt-1.5 divide-y divide-line">
            {ev.teams
              .map((t, i) => ({ t, i, w: ev.rec[i]?.[0] ?? 0, l: ev.rec[i]?.[1] ?? 0 }))
              .sort((a, b) => b.w - a.w || a.l - b.l || a.i - b.i)
              .map(({ t, i, w, l }) => (
                <li key={t.id} className="flex items-center gap-2 py-1.5 text-sm">
                  <TeamMark id={t.id} name={t.n} size="xs" />
                  <span className={cx("min-w-0 flex-1 truncate", i === ev.mine ? "font-semibold text-ink" : "text-sub")}>{t.n}</span>
                  <span className={cx("display font-semibold tabular-nums", w >= 3 ? "text-good" : l >= 3 ? "text-bad" : "text-ink")}>{`${w}:${l}`}</span>
                </li>
              ))}
          </ul>
        ) : (
          ko.map((r) => (
            <div key={r.k} className="mt-2.5">
              <div className="kicker">{C.ROUND[r.k]}</div>
              <ul className="divide-y divide-line">
                {r.pairs.map((p) => (
                  <li key={`${p.a}-${p.b}`} className="py-1.5 text-sm">
                    {[p.a, p.b].map((t, k) => {
                      const won = p.w ? p.w[k] > p.w[1 - k] : null;
                      return (
                        <div key={t} className="flex items-center gap-2 py-0.5">
                          <TeamMark id={ev.teams[t].id} name={ev.teams[t].n} size="xs" />
                          <span className={cx("min-w-0 flex-1 truncate", t === ev.mine ? "font-semibold text-ink" : won === false ? "text-faint" : "text-sub")}>{ev.teams[t].n}</span>
                          <span className={cx("display font-semibold tabular-nums", won ? "text-ink" : "text-faint")}>{p.w ? p.w[k] : ""}</span>
                        </div>
                      );
                    })}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

// ---- the screen ----------------------------------------------------------------------------------

export function EventScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const ev = s.event;
  const x = s.series;
  const slot = useLive((l) => l.slot);
  const mine = x && slot && slot.key === x.key ? slot : null;
  const booked = Boolean(mine && x && x.games.length >= mine.g.no);
  const watching = Boolean(mine && mine.stage === "3d" && !mine.seen);

  // A game that ended goes into the save at once; the priority on record is the one he played the most.
  useEffect(() => {
    if (!mine || !x || booked || !mine.g.over || watching) return;
    const prio = (Object.entries(mine.used) as [PriorityId, number][]).sort((a, b) => b[1] - a[1])[0]?.[0] ?? x.plan.prio;
    playerActions.commitGame(mine.g, { stance: x.plan.stance, prio });
  }, [mine, x, booked, watching]);

  // Each new moment of the event starts at the top of the screen.
  const moment = `${x?.key}:${x?.games.length}:${mine ? (booked ? "after" : "live") : "call"}`;
  const shown = useRef(moment);
  useEffect(() => {
    if (shown.current === moment) return;
    shown.current = moment;
    window.scrollTo({ top: 0 });
  }, [moment]);

  if (!ev || !x) return null;
  const over = seriesOver(x);
  const playing = Boolean(mine && !booked && !watching);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <h1 className="title-slab text-xl md:text-2xl">{eventName(C, ev.kind, ev.split)}</h1>
        <span className="text-sm text-sub">
          {C.roundName(x.round, x.roundNo, C.ROUND[x.round])}
          {ev.lan ? ", LAN" : ""}
        </span>
      </div>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] gap-6", playing ? "" : "lg:grid-cols-[minmax(0,1fr)_17rem]")}>
        <div className="min-w-0">
          {watching && mine ? (
            <Broadcast C={C} s={s} x={x} slot={mine} />
          ) : mine && !mine.g.over ? (
            <LiveGameView C={C} s={s} x={x} />
          ) : over || booked ? (
            <AfterGame C={C} x={x} over={over} />
          ) : mine ? null : (
            <BeforeGame C={C} s={s} x={x} ev={ev} />
          )}
        </div>
        {playing ? null : <EventSide C={C} s={s} ev={ev} />}
      </div>
    </div>
  );
}
