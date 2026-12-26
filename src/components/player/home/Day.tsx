"use client";

/**
 * Player Career: the day (PC57). Everything he can do with it is on one stage, and one press does it: a queue, a
 * programme, the team, a rest. The training game and the scoreboard take the place of the choices and give it back
 * by themselves, with the next day ready and what the last one left on top.
 */

import { useState, type CSSProperties, type ReactNode } from "react";
import { PC_TEAM, PROGRAMS, QUEUES, STATS, TEAM_FOCUS, type ActivityId, type ProgramId, type QueueId, type TeamFocus } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { deriveSeed } from "@/engine/career/seeds";
import { boardPlace } from "@/engine/player/board";
import type { Move } from "@/engine/player/guide";
import { mechTarget, programKnown, programLevel, programOpen } from "@/engine/player/programs";
import { queueShare } from "@/engine/player/ranked";
import { hasCoach } from "@/engine/player/team";
import type { Block, PlayerSave } from "@/engine/player/types";
import { activityLock, blockCost, campPrice, teamFocusOf } from "@/engine/player/week";
import { Hint } from "@/components/ui/Hint";
import { RankBadge } from "@/components/ui/RankBadge";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { InkBar } from "../compete/bits";
import { DrillInline } from "../Drills";
import { Field } from "../profile/Field";
import { Result } from "../Result";
import { ActIcon, colorOf, num, rankOf, rankText } from "../shared";
import { useHandsOn } from "./hands";
import { StoryResult } from "./Ask";
import { Days } from "./Lead";
import { ScoreRun } from "./Score";

/** The attributes a queue teaches most. */
export const growsIn = (q: QueueId) => [...STATS].sort((a, b) => queueShare(q, b) - queueShare(q, a)).slice(0, 3);

const TILE = "club-day group min-w-0 rounded-lg text-left disabled:cursor-not-allowed disabled:opacity-45";
/** The one put forward: the way in, or what the coach asks for. */
const PICK = "club-day-today";

/** `note`: what the tile put forward in this group is about. */
function Group({ title, note, right, children }: { title: string; note?: string | null; right?: ReactNode; children: ReactNode }) {
  return (
    <section aria-label={title}>
      <div className="mb-2 flex items-baseline max-sm:mb-1.5 justify-between gap-4">
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="display text-lg font-bold uppercase leading-none">{title}</h2>
          {note ? <span className="text-[13px] font-semibold leading-tight">{note}</span> : null}
        </span>
        {right ? <span className="text-[13px] tabular-nums">{right}</span> : null}
      </div>
      {children}
    </section>
  );
}

function Queue({ C, s, q, on, onPlay }: { C: PlayerCopy; s: PlayerSave; q: QueueId; on: boolean; onPlay: () => void }) {
  const D = C.DAY;
  const m = s.me.q[q];
  const r = rankOf(q, m.mmr);
  const place = boardPlace(s, q);
  return (
    <button type="button" onClick={onPlay} aria-label={`${D.plays(C.QUEUE[q])}. ${rankText(C, r.index)}, ${num(C, m.mmr)} MMR`} className={cx(TILE, on && PICK, "flex flex-col p-3 max-sm:p-2")}>
      <span className="flex items-center gap-3 max-sm:flex-col max-sm:items-stretch max-sm:gap-1.5">
        <span className="grid size-16 max-sm:h-11 max-sm:w-full shrink-0 place-items-center rounded-lg bg-[#0b1020]">
          <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-14 max-sm:!size-10" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="display text-2xl font-bold leading-none max-sm:text-lg">{C.QUEUE[q]}</span>
            <span className="display text-xl font-bold tabular-nums leading-none max-sm:text-base">{num(C, m.mmr)}</span>
          </span>
          <span className="mt-1.5 block text-[15px] font-semibold leading-tight max-sm:mt-1 max-sm:line-clamp-2 max-sm:min-h-[2.5em] max-sm:text-xs sm:truncate">{rankText(C, r.index)}</span>
        </span>
      </span>
      <span className="mt-3 block max-sm:mt-1.5" style={on ? ({ "--club-ink": "var(--club)" } as CSSProperties) : undefined}>
        <InkBar value={r.progress} label={rankText(C, r.index)} className="!h-1.5" />
      </span>
      <span className="mt-1.5 block truncate text-[13px] tabular-nums leading-tight max-sm:hidden">{place ? D.place(place) : r.next === null ? D.top : D.toNext(Math.max(1, Math.ceil(r.next - m.mmr)), rankText(C, r.index + 1))}</span>
      <span className="mt-2 block text-[13px] leading-snug max-sm:hidden">{growsIn(q).map((k) => C.ATTR[k]).join(", ")}</span>
    </button>
  );
}

function Programme({ C, s, p, on, onPlay }: { C: PlayerCopy; s: PlayerSave; p: ProgramId; on: boolean; onPlay: () => void }) {
  const def = PROGRAMS.find((x) => x.id === p)!;
  const level = programLevel(s, p);
  const mech = mechTarget(s, def);
  return (
    <button type="button" onClick={onPlay} title={mech ? C.DAY.learning(C.MECH[mech].n) : C.PROGRAM[p].d} className={cx(TILE, on && PICK, "min-h-14 px-3 py-2 max-sm:min-h-12 max-sm:px-2.5 max-sm:py-1.5")}>
      <span className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate text-[15px] font-semibold leading-tight max-sm:text-sm">{C.PROGRAM[p].n}</span>
        {programKnown(s, p) ? (
          <span aria-label={C.AWAY.level(level)} className="flex shrink-0 gap-0.5">
            {[1, 2, 3, 4, 5].map((v) => (
              <span key={v} className={cx("h-2.5 w-1 rounded-[1px] bg-current", v > level && "opacity-25")} />
            ))}
          </span>
        ) : (
          <span className="shrink-0 text-[13px] font-semibold leading-tight underline underline-offset-2">{C.DAY.first}</span>
        )}
      </span>
      <span className="mt-1 block truncate text-[13px] leading-tight max-sm:mt-0.5 max-sm:text-xs">
        {Object.keys(def.stats)
          .map((k) => C.ATTR[k as keyof PlayerCopy["ATTR"]])
          .join(", ")}
      </span>
    </button>
  );
}

function Simple({ a, t, d, on, disabled, onPlay }: { a: ActivityId; t: string; d: string; on?: boolean; disabled?: boolean; onPlay: () => void }) {
  return (
    <button type="button" disabled={disabled} onClick={onPlay} className={cx(TILE, on && PICK, "flex min-h-14 items-center gap-3 px-3 py-2 max-sm:min-h-12 max-sm:gap-2 max-sm:px-2.5 max-sm:py-1.5")}>
      <ActIcon a={a} className="size-6 shrink-0 max-sm:size-5" />
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-semibold leading-tight max-sm:text-sm">{t}</span>
        <span className="mt-1 block truncate text-[13px] tabular-nums leading-tight max-sm:mt-0.5 max-sm:text-xs">{d}</span>
      </span>
    </button>
  );
}

function Mode({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const auto = Boolean(s.view.auto);
  return (
    <div className="flex items-center gap-2">
      <div role="radiogroup" aria-label={D.mode} className="flex gap-1">
        {[false, true].map((v) => (
          <button key={String(v)} type="button" role="radio" aria-checked={auto === v} onClick={() => (sfx.click(), playerActions.setView({ auto: v }))} className={cx("club-day min-h-11 rounded-lg px-3 text-[15px] font-semibold sm:min-h-9", auto === v && "club-picked")}>
            {v ? D.auto : D.play}
          </button>
        ))}
      </div>
      <Hint label={D.mode}>{D.modeHint}</Hint>
    </div>
  );
}

/** He is at it: what he does alone waits. */
function Hands({ children }: { children: ReactNode }) {
  useHandsOn();
  return <>{children}</>;
}

export function Day({ C, s, move, busy }: { C: PlayerCopy; s: PlayerSave; /** The weeks are going by: he only looks. */ busy: boolean; move: Extract<Move, { k: "block" }> | null }) {
  const D = C.DAY;
  const [drill, setDrill] = useState<{ p: ProgramId; seed: number } | null>(null);
  const c = colorOf(s);
  if (s.session)
    return (
      <Field c={c}>
        <Hands>
          <ScoreRun key={s.session.key} C={C} s={s} />
        </Hands>
      </Field>
    );
  if (drill)
    return (
      <Field c={c} className="p-3 sm:p-4">
        <Hands>
          <h1 className="display mb-3 text-[1.75rem] font-bold uppercase leading-none">{C.PROGRAM[drill.p].n}</h1>
          <DrillInline
            C={C}
            s={s}
            program={drill.p}
            seed={drill.seed}
            onCancel={() => setDrill(null)}
            onFinish={(perf) => {
              playerActions.play({ a: "train", p: drill.p }, perf);
              setDrill(null);
            }}
          />
        </Hands>
      </Field>
    );
  if (!move) return null;

  const auto = Boolean(s.view.auto);
  const out = s.me.out > 0;
  const { why } = move;
  const lead = why === "firstTrain" || why === "firstRanked" || why === "tired" || why === "out";
  const coach = !lead && hasCoach(s);
  const on = (b: Block) => (lead || coach) && move.b.a === b.a && (b.a === "ranked" ? move.b.q === b.q : b.a === "train" ? move.b.p === b.p : true);
  const line = out ? D.out : why === "firstTrain" ? D.start : why === "firstRanked" ? D.startRanked : why === "tired" ? D.tired : null;
  const asks = (...a: ActivityId[]) => (coach && a.includes(move.b.a) ? D.coachPick : null);
  const cost = (b: Block) => D.cost(-Math.round(blockCost(s, b)));

  const sit = (kind: "ranked" | "scrim", opts: { q?: QueueId; up?: boolean }) => {
    sfx.start();
    playerActions.sit(kind, opts);
    if (auto) playerActions.simSession();
  };
  const train = (p: ProgramId) => {
    sfx.start();
    if (auto && programKnown(s, p)) playerActions.play({ a: "train", p }, null);
    else setDrill({ p, seed: deriveSeed(s.seed, `drill:${p}:${s.clock.s}:${s.clock.w}:${s.clock.step}`) });
  };
  const does = (b: Block) => {
    sfx.start();
    playerActions.play(b, null);
  };
  const work = (focus: TeamFocus) => {
    const was = s.plan.focus;
    playerActions.set({ focus });
    does({ a: "team" });
    playerActions.set({ focus: was });
  };
  const open = (a: ActivityId) => activityLock(s, a) === null;
  const report = s.team?.report && !s.team.report.used ? s.team.report.worst : null;
  return (
    <Field c={c}>
      <Days C={C} s={s} />
      {busy ? null : <StoryResult C={C} s={s} />}
      {s.done && !busy ? <Result key={`${s.clock.w}:${s.clock.step}`} C={C} s={s} d={s.done} /> : null}
      <div inert={busy} className="space-y-5 px-3 pb-4 pt-1 max-sm:space-y-3 max-sm:pb-3 sm:px-4">
        {(line ?? asks("rest", "content", "camp")) ? <p className="text-[15px] font-semibold leading-snug">{line ?? D.coachPick}</p> : null}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div className="flex flex-wrap gap-1.5 max-sm:w-full max-sm:[&>button]:flex-1">
            <Simple a="rest" t={D.rest} d={cost({ a: "rest" })} on={on({ a: "rest" })} onPlay={() => does({ a: "rest" })} />
            {!out && open("content") ? <Simple a="content" t={C.ACT.content.n} d={cost({ a: "content" })} on={on({ a: "content" })} onPlay={() => does({ a: "content" })} /> : null}
            {!out && open("camp") ? <Simple a="camp" t={C.ACT.camp.n} d={formatMoney(campPrice(s))} onPlay={() => does({ a: "camp" })} /> : null}
          </div>
          {out ? null : <Mode C={C} s={s} />}
        </div>
        {out ? null : (
          <>
            <Group title={D.ranked} note={asks("ranked")} right={cost({ a: "ranked", q: "3v3" })}>
              <div className="grid grid-cols-3 gap-1.5">
                {QUEUES.map((q) => (
                  <Queue key={q} C={C} s={s} q={q} on={on({ a: "ranked", q })} onPlay={() => sit("ranked", { q })} />
                ))}
              </div>
            </Group>
            <Group title={D.train} note={asks("train")} right={cost({ a: "train", p: "freeplay" })}>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 xl:grid-cols-4">
                {PROGRAMS.filter((x) => programOpen(s, x.id)).map((x) => (
                  <Programme key={x.id} C={C} s={s} p={x.id} on={on({ a: "train", p: x.id })} onPlay={() => train(x.id)} />
                ))}
              </div>
            </Group>
            {s.team ? (
              <Group title={D.team} note={asks("team", "scrim")} right={cost({ a: "team" })}>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 xl:grid-cols-5 xl:[&_svg]:hidden">
                  {TEAM_FOCUS.map((k) => (
                    <Simple key={k} a="team" t={C.TEAM.focus[k]} d={report === k ? D.worth(Math.round(PC_TEAM.planBonus * 100)) : `${Math.round(s.team!.prep[k])}%`} on={on({ a: "team" }) && teamFocusOf(s) === k} onPlay={() => work(k)} />
                  ))}
                  <Simple a="scrim" t={C.ACT.scrim.n} d={D.even} on={on({ a: "scrim" })} onPlay={() => sit("scrim", { up: false })} />
                  <Simple a="scrim" t={C.ACT.scrim.n} d={D.up} onPlay={() => sit("scrim", { up: true })} />
                </div>
              </Group>
            ) : null}
          </>
        )}
      </div>
    </Field>
  );
}
