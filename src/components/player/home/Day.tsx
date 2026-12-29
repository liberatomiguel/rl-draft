"use client";

/**
 * Player Career: the day (PC57, PC65, PC67). On his colour, the week and the one thing to do next, with its button, a
 * rest and the way to the next event. Under it, what the last day left and everything else he may do instead, one kind
 * at a time. The training game and the scoreboard take the place of all of it and give it back by themselves.
 */

import { useState, type ReactNode } from "react";
import { PC_TEAM, PROGRAMS, QUEUES, TEAM_FOCUS, type ActivityId, type ProgramId, type QueueId, type TeamFocus } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { deriveSeed } from "@/engine/career/seeds";
import { boardPlace } from "@/engine/player/board";
import type { Move, MoveWhy } from "@/engine/player/guide";
import { mechTarget, programKnown, programLevel, programOpen } from "@/engine/player/programs";
import type { Block, PlayerSave } from "@/engine/player/types";
import { activityLock, blockCost, campPrice, teamFocusOf } from "@/engine/player/week";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";

import { RankBadge } from "@/components/ui/RankBadge";
import { Tabs } from "@/components/ui/Tabs";
import { ChevronRightIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { DrillInline } from "../Drills";
import { Field } from "../profile/Field";
import { Result, blockName } from "../Result";
import { ActIcon, colorOf, go, nextStep, num, RankBar, rankFull, rankOf, rankText, Tick } from "../shared";
import { useHandsOn } from "./hands";
import { StoryResult } from "./Ask";
import { Days } from "./Lead";
import { LeaveAt } from "./LiveDock";
import { queuesOf, queuesText, pickAllQueues, searchRanked, toggleQueue } from "./queues";
import { resultOf } from "./Results";
import { ScoreRun } from "./Score";
import type { Skip } from "./useSkip";

/** The attributes a programme trains. */
const teaches = (C: PlayerCopy, p: ProgramId): string =>
  Object.keys(PROGRAMS.find((x) => x.id === p)!.stats)
    .map((k) => C.ATTR[k as keyof PlayerCopy["ATTR"]])
    .join(", ");

const TILE = "group min-w-0 rounded-lg border border-line bg-white/[0.04] text-left transition-colors hover:border-line-strong hover:bg-white/[0.08]";

/** A queue to search or not: more than one at a time, like the game's own playlists. */
function Queue({ C, s, q, on }: { C: PlayerCopy; s: PlayerSave; q: QueueId; on: boolean }) {
  const D = C.DAY;
  const m = s.me.q[q];
  const r = rankOf(q, m.mmr);
  const place = boardPlace(s, q);
  const step = nextStep(C, r, m.mmr);
  return (
    <button type="button" role="checkbox" aria-checked={on} onClick={() => toggleQueue(s, q)} aria-label={`${C.QUEUE[q]}. ${rankFull(C, r)}, ${num(C, m.mmr)} MMR`} className={cx("relative flex min-w-0 flex-col rounded-lg p-3 text-left transition-colors max-sm:p-2", on ? "picked" : "bg-white/[0.04] hover:bg-white/[0.08]")}>
      <span className="flex items-center gap-3 max-sm:flex-col max-sm:items-stretch max-sm:gap-1.5">
        <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-14 shrink-0 max-sm:mx-auto max-sm:!size-10" />
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span className="display text-2xl font-bold leading-none text-ink max-sm:text-lg">{C.QUEUE[q]}</span>
            <Tick on={on} />
          </span>
          <span className="mt-1.5 block text-[15px] font-semibold leading-tight text-ink max-sm:mt-1 max-sm:line-clamp-2 max-sm:min-h-[2.5em] max-sm:text-xs sm:truncate">{rankText(C, r.index)}</span>
        </span>
      </span>
      <span className="mt-2 flex items-baseline justify-between gap-2 text-[13px] leading-tight tabular-nums text-sub max-sm:mt-1 max-sm:text-xs">
        <span className="truncate">{r.sub ? C.divisionShort(r.sub) : D.top}</span>
        <span className="font-semibold text-ink">{num(C, m.mmr)}</span>
      </span>
      <RankBar C={C} r={r} className="mt-1.5" />
      <span className="mt-1.5 block truncate text-[13px] tabular-nums leading-tight text-sub max-sm:hidden">{place ? D.place(place) : step ? D.toNext(step.v, step.to) : D.top}</span>
    </button>
  );
}

function Programme({ C, s, p, onPlay }: { C: PlayerCopy; s: PlayerSave; p: ProgramId; onPlay: () => void }) {
  const def = PROGRAMS.find((x) => x.id === p)!;
  const level = programLevel(s, p);
  const mech = mechTarget(s, def);
  return (
    <button type="button" onClick={onPlay} title={mech ? C.DAY.learning(C.MECH[mech].n) : C.PROGRAM[p].d} className={cx(TILE, "min-h-14 px-3 py-2 max-sm:min-h-12 max-sm:px-2.5 max-sm:py-1.5")}>
      <span className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate text-[15px] font-semibold leading-tight text-ink max-sm:text-sm">{C.PROGRAM[p].n}</span>
        {programKnown(s, p) ? (
          <span aria-label={C.AWAY.level(level)} className="flex shrink-0 gap-0.5">
            {[1, 2, 3, 4, 5].map((v) => (
              <span key={v} className={cx("h-2.5 w-1 rounded-[1px]", v > level ? "bg-white/20" : "bg-blue-bright")} />
            ))}
          </span>
        ) : (
          <span className="shrink-0 text-[13px] font-semibold leading-tight text-blue-bright">{C.DAY.first}</span>
        )}
      </span>
      <span className="mt-1 block truncate text-[13px] leading-tight text-sub max-sm:mt-0.5 max-sm:text-xs">{teaches(C, p)}</span>
    </button>
  );
}

function Simple({ a, t, d, onPlay }: { a: ActivityId; t: string; d: string; onPlay: () => void }) {
  return (
    <button type="button" onClick={onPlay} className={cx(TILE, "flex min-h-14 items-center gap-3 px-3 py-2 max-sm:min-h-12 max-sm:gap-2 max-sm:px-2.5 max-sm:py-1.5")}>
      <ActIcon a={a} className="size-6 shrink-0 text-sub max-sm:size-5" />
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-semibold leading-tight text-ink max-sm:text-sm">{t}</span>
        <span className="mt-1 block truncate text-[13px] tabular-nums leading-tight text-sub max-sm:mt-0.5 max-sm:text-xs">{d}</span>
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
          <button key={String(v)} type="button" role="radio" aria-checked={auto === v} onClick={() => (sfx.click(), playerActions.setView({ auto: v }))} className={cx("min-h-11 rounded-lg px-3 text-[15px] font-semibold max-sm:px-2.5 max-sm:text-[13px] sm:min-h-9", auto === v ? "picked text-ink" : "bg-white/[0.04] text-sub hover:text-ink")}>
            {v ? (
              <>
                <span className="max-sm:hidden">{D.auto}</span>
                <span className="sm:hidden">{C.PHONE.auto}</span>
              </>
            ) : (
              D.play
            )}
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

/** The kinds of thing a day can be spent on. */
type Kind = "ranked" | "train" | "team" | "other";

export function Day({ C, s, move, skip }: { C: PlayerCopy; s: PlayerSave; /** The way to the next event, once his routine can take the week. */ skip: Skip | null; move: Extract<Move, { k: "block" }> | null }) {
  const D = C.DAY;
  const busy = Boolean(skip?.busy);
  const [kind, setKind] = useState<Kind>("ranked");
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
  const queues = queuesOf(s);
  const report = s.team?.report && !s.team.report.used ? s.team.report.worst : null;

  // The one thing to do next, and why.
  const { b, why } = move;
  const run = () => {
    if (b.a === "ranked") sit("ranked", { q: b.q ?? "3v3" });
    else if (b.a === "scrim") sit("scrim", { up: false });
    else if (b.a === "train") train(b.p ?? "freeplay");
    else if (b.a === "team") work(teamFocusOf(s));
    else does(b);
  };
  const reason: Record<MoveWhy, string | null> = {
    out: D.out,
    tired: D.tired,
    firstTrain: D.start,
    firstRanked: D.startRanked,
    climb: b.a === "ranked" ? D.why.climb : D.why.grow,
    teamFirst: D.why.teamFirst,
    scrimFirst: D.why.scrimFirst,
    report: D.why.report,
    newProgram: D.why.newProgram,
    plan: null,
  };
  // The other things he may do, one kind at a time.
  const kinds: { value: Kind; label: string; cost?: string }[] = [
    { value: "ranked", label: D.ranked, cost: cost({ a: "ranked", q: "3v3" }) },
    { value: "train", label: D.train, cost: cost({ a: "train", p: "freeplay" }) },
    ...(s.team ? [{ value: "team" as const, label: D.team, cost: cost({ a: "team" }) }] : []),
    ...(open("content") || open("camp") ? [{ value: "other" as const, label: D.other }] : []),
  ];
  const at = kinds.find((x) => x.value === kind) ?? kinds[0];
  const rank = b.a === "ranked" ? rankOf(b.q ?? "3v3", s.me.q[b.q ?? "3v3"].mmr) : null;
  const facts = rank ? `${rankFull(C, rank)}, ${num(C, s.me.q[b.q ?? "3v3"].mmr)} MMR` : b.a === "train" ? `${D.grows} ${teaches(C, b.p ?? "freeplay")}` : b.a === "team" ? C.TEAM.focus[teamFocusOf(s)] : null;
  return (
    <div className="space-y-4 max-sm:space-y-3">
      <Field c={c}>
        <Days C={C} s={s} />
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-4 pb-4 pt-1 sm:px-5 sm:pb-5">
          <div className="min-w-0 flex-1 basis-72">
            <h1 className="display flex items-center gap-3 text-balance text-[2.25rem] font-bold uppercase leading-[0.95] sm:text-[2.75rem]">
              {rank ? (
                <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
                  <RankBadge rank={rank.badge} variant="menu" size="sm" className="!size-11" />
                </span>
              ) : null}
              {blockName(C, b)}
            </h1>
            {facts ? <p className="mt-2 text-[15px] font-semibold leading-tight">{facts}</p> : null}
            {reason[why] ? <p className="mt-1.5 text-[15px] leading-snug">{reason[why]}</p> : null}
          </div>
          <div className="grid gap-2 max-sm:w-full sm:min-w-72">
            {busy ? (
              <button type="button" onClick={skip?.halt} className="club-button !min-h-14 w-full !px-5 !text-xl">
                {C.DESK.stop}
              </button>
            ) : (
              <>
                <button type="button" onClick={run} className={"club-button !min-h-14 w-full !justify-between !px-5 !text-xl"}>
                  {b.a === "ranked" ? D.go.ranked(C.QUEUE[b.q ?? "3v3"]) : D.go[b.a]}
                  <span className="font-sans text-[13px] font-semibold tabular-nums">{b.a === "camp" ? formatMoney(campPrice(s)) : cost(b)}</span>
                </button>
                {b.a === "rest" ? null : (
                  <button type="button" onClick={() => does({ a: "rest" })} className="club-button club-button-quiet w-full !justify-between !px-5">
                    {D.rest}
                    <span className="font-sans text-[13px] font-semibold tabular-nums">{cost({ a: "rest" })}</span>
                  </button>
                )}
                {skip ? (
                  <button type="button" onClick={skip.start} title={C.HOME.skipHint} className="club-button club-button-quiet w-full !justify-between !px-5">
                    {C.DESK.go}
                    <ChevronRightIcon className="size-5 shrink-0" />
                  </button>
                ) : null}
              </>
            )}
          </div>
        </div>
      </Field>
      {s.done && !busy && !resultOf(s) ? <Result key={`${s.clock.w}:${s.clock.step}`} C={C} s={s} d={s.done} /> : null}
      {busy ? null : <StoryResult C={C} s={s} />}
      {out ? null : (
        <section inert={busy} aria-label={D.orPick} className="panel p-4 max-sm:p-3 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <h2 className="card-title">
              <span className="max-sm:hidden">{D.orPick}</span>
              <span className="sm:hidden">{C.PHONE.orPick}</span>
            </h2>
            <Mode C={C} s={s} />
          </div>
          <div className="mb-3 mt-3 flex items-center justify-between gap-4 max-sm:my-2">
            <Tabs label={D.orPick} items={kinds} value={at.value} onChange={(x) => (sfx.click(), setKind(x))} />
            {at.cost ? <span className="shrink-0 text-[13px] tabular-nums text-sub max-sm:hidden">{at.cost}</span> : null}
          </div>
          {at.value === "ranked" ? (
            <div role="group" aria-label={D.pickQueues} className="grid grid-cols-3 gap-2 max-sm:gap-1.5">
              <div className="col-span-3 flex min-h-9 flex-wrap items-center justify-between gap-x-4 max-sm:min-h-0">
                <p className="text-[15px] text-sub max-sm:text-[13px]">{D.pickQueues}</p>
                {queues.length < QUEUES.length ? (
                  <Button size="sm" variant="ghost" className="max-sm:hidden" onClick={pickAllQueues}>
                    {D.allQueues}
                  </Button>
                ) : null}
              </div>
              {QUEUES.map((q) => (
                <Queue key={q} C={C} s={s} q={q} on={queues.includes(q)} />
              ))}
              <div className="col-span-3 mt-1 flex flex-wrap items-center gap-2">
                <Button onClick={() => searchRanked(s, queues)} className="max-sm:flex-1 max-sm:!px-2">
                  {D.plays(queuesText(C, queues))}
                </Button>
                <LeaveAt C={C} s={s} what={queues.length === 1 ? queues[0] : "all"} className="max-sm:flex-1 max-sm:!px-2" />
              </div>
            </div>
          ) : at.value === "train" ? (
            <div className="grid grid-cols-2 gap-2 max-sm:gap-1.5 sm:grid-cols-3 xl:grid-cols-4">
              {PROGRAMS.filter((x) => programOpen(s, x.id)).map((x) => (
                <Programme key={x.id} C={C} s={s} p={x.id} onPlay={() => train(x.id)} />
              ))}
              <div className="col-span-full mt-1 flex flex-wrap items-center gap-2">
                <Button variant="ghost" onClick={() => go("player", "mechanics")} className="max-sm:flex-1 max-sm:!px-2">
                  {C.SELF.ways.mechanics}
                  <ChevronRightIcon className="size-4" />
                </Button>
                <LeaveAt C={C} s={s} what="free" className="max-sm:flex-1 max-sm:!px-2" />
              </div>
            </div>
          ) : at.value === "team" ? (
            <div className="grid grid-cols-2 gap-2 max-sm:gap-1.5 sm:grid-cols-3 xl:grid-cols-5 xl:[&_svg]:hidden">
              {TEAM_FOCUS.map((k) => (
                <Simple key={k} a="team" t={C.TEAM.focus[k]} d={report === k ? D.worth(Math.round(PC_TEAM.planBonus * 100)) : `${Math.round(s.team!.prep[k])}%`} onPlay={() => work(k)} />
              ))}
              <Simple a="scrim" t={C.ACT.scrim.n} d={D.even} onPlay={() => sit("scrim", { up: false })} />
              <Simple a="scrim" t={C.ACT.scrim.n} d={D.up} onPlay={() => sit("scrim", { up: true })} />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 max-sm:gap-1.5 sm:grid-cols-3 xl:grid-cols-4">
              {open("content") ? <Simple a="content" t={C.ACT.content.n} d={cost({ a: "content" })} onPlay={() => does({ a: "content" })} /> : null}
              {open("camp") ? <Simple a="camp" t={C.ACT.camp.n} d={formatMoney(campPrice(s))} onPlay={() => does({ a: "camp" })} /> : null}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
