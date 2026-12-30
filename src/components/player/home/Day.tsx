"use client";

/**
 * Player Career: the day (PC57, PC65, PC67). On his colour, the week and the one thing to do next, with its button, a
 * rest and the way to the next event. Under it, what the last day left and everything else he may do instead, one kind
 * at a time. The lead picks its queues or its training in the same place (PC101). The training game and the scoreboard take the place of all of it and give it back by themselves.
 */

import { useState, type ReactNode } from "react";
import { PC_TEAM, PROGRAMS, QUEUES, TEAM_FOCUS, type ActivityId, type ProgramId, type QueueId, type TeamFocus } from "@/config/playerCareer";
import { CONTENT_KINDS } from "@/engine/player/week";
import type { ContentKind } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { reelYield } from "@/engine/player/studio";
import { deriveSeed } from "@/engine/career/seeds";
import { boardPlace } from "@/engine/player/board";
import type { Move, MoveWhy } from "@/engine/player/guide";
import { coachProgram, mechTarget, programKnown, programLevel, programOpen, programDef, variantNow, variantsOf } from "@/engine/player/programs";
import type { Block, PlayerSave } from "@/engine/player/types";
import { matesOf } from "@/engine/player/team";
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
import { DrillArt } from "../profile/DrillArt";
import { Field } from "../profile/Field";
import { TreeStrip } from "../profile/TreeStrip";
import { Result, blockName } from "../Result";
import { ActIcon, RankBar, Tick, colorOf, compact, go, nextStep, num, rankFull, rankOf, rankText } from "../shared";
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

/** A queue to search or not: more than one at a time, like the game's own playlists. On his colour, the picked ones are the dark ones. */
function Queue({ C, s, q, on, field }: { C: PlayerCopy; s: PlayerSave; q: QueueId; on: boolean; field?: boolean }) {
  const D = C.DAY;
  const m = s.me.q[q];
  const r = rankOf(q, m.mmr);
  const place = boardPlace(s, q);
  const step = nextStep(C, r, m.mmr);
  const ink = field && !on;
  const quiet = ink ? "opacity-85" : "text-sub";
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      onClick={() => toggleQueue(s, q)}
      aria-label={`${C.QUEUE[q]}. ${rankFull(C, r)}, ${num(C, m.mmr)} MMR`}
      className={cx("relative flex min-w-0 flex-col rounded-lg p-3 text-left transition-colors max-sm:p-2", field ? (on ? "bg-[#0b1020] text-ink" : "club-day") : cx("text-ink", on ? "picked" : "bg-white/[0.04] hover:bg-white/[0.08]"))}
    >
      <span className="flex items-center gap-3 max-sm:flex-col max-sm:items-stretch max-sm:gap-1.5">
        <span className={cx("grid size-14 shrink-0 place-items-center rounded-lg max-sm:mx-auto max-sm:size-11", ink && "bg-[#0b1020]")}>
          <RankBadge rank={r.badge} variant="menu" size="sm" className={ink ? "!size-11 max-sm:!size-9" : "!size-14 max-sm:!size-11"} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span className="display text-2xl font-bold leading-none max-sm:text-lg">{C.QUEUE[q]}</span>
            <Tick on={on} ink={ink} />
          </span>
          <span className="mt-1.5 block text-[15px] font-semibold leading-tight max-sm:mt-1 max-sm:line-clamp-2 max-sm:min-h-[2.5em] max-sm:text-xs sm:truncate">{rankText(C, r.index)}</span>
        </span>
      </span>
      <span className={cx("mt-2 flex items-baseline justify-between gap-2 text-[13px] leading-tight tabular-nums max-sm:mt-1 max-sm:text-xs", quiet)}>
        <span className="truncate">{r.sub ? C.divisionShort(r.sub) : D.top}</span>
        <span className={cx("font-semibold", !ink && "text-ink")}>{num(C, m.mmr)}</span>
      </span>
      <RankBar C={C} r={r} ink={ink} className="mt-1.5" />
      <span className={cx("mt-1.5 block truncate text-[13px] tabular-nums leading-tight max-sm:hidden", quiet)}>{place ? D.place(place) : step ? D.toNext(step.v, step.to) : D.top}</span>
    </button>
  );
}
const Queues = ({ C, s, field }: { C: PlayerCopy; s: PlayerSave; field?: boolean }) => {
  const picked = queuesOf(s);
  return (
    <div role="group" aria-label={C.DAY.pickQueues} className="grid grid-cols-3 gap-2 max-sm:gap-1.5">
      {QUEUES.map((q) => (
        <Queue key={q} C={C} s={s} q={q} on={picked.includes(q)} field={field} />
      ))}
    </div>
  );
};

/** The trainings of the lead, one picked: the queues' own row, so both days read the same. */
function Trainings({ C, s, list, picked, tone, onPick }: { C: PlayerCopy; s: PlayerSave; list: readonly ProgramId[]; picked: ProgramId; tone: string; onPick: (p: ProgramId) => void }) {
  return (
    <div role="radiogroup" aria-label={C.DAY.pickProgram} className="grid grid-cols-3 gap-2 max-sm:gap-1.5">
      {list.map((p) => {
        const on = p === picked;
        const quiet = on ? "text-sub" : "opacity-85";
        return (
          <button key={p} type="button" role="radio" aria-checked={on} onClick={() => (sfx.click(), onPick(p))} className={cx("flex min-w-0 flex-col rounded-lg p-3 text-left transition-colors max-sm:p-2", on ? "bg-[#0b1020] text-ink" : "club-day")}>
            <span className="block w-full overflow-hidden rounded-md bg-[#0b1020]">
              <DrillArt p={p} tone={tone} className="aspect-[16/7] w-full max-sm:aspect-[16/10]" />
            </span>
            <span className="display mt-2.5 block text-xl font-bold leading-tight lg:max-xl:text-base max-sm:mt-1.5 max-sm:text-sm">{C.PROGRAM[p].n}</span>
            <span className={cx("mt-1 block w-full truncate text-[13px] leading-tight max-sm:hidden", quiet)}>{teaches(C, p)}</span>
            <span className={cx("mt-auto block pt-1 text-[13px] font-semibold leading-tight tabular-nums max-sm:text-xs", quiet)}>{programKnown(s, p) ? C.AWAY.level(programLevel(s, p)) : C.DAY.first}</span>
          </button>
        );
      })}
    </div>
  );
}

/** What a programme would raise now: the lower his attributes in it, the sooner it comes. */
const levelIn = (s: PlayerSave, p: ProgramId) => {
  const by = Object.entries(PROGRAMS.find((x) => x.id === p)!.stats) as [keyof PlayerSave["me"]["attrs"], number][];
  return by.reduce((a, [k, w]) => a + s.me.attrs[k] * w, 0);
};
function programmes(s: PlayerSave): ProgramId[] {
  const first = coachProgram(s, false);
  const order = (p: ProgramId) => (p === first ? -2 : programKnown(s, p) ? levelIn(s, p) : -1);
  return PROGRAMS.filter((x) => programOpen(s, x.id))
    .map((x) => x.id)
    .sort((a, b) => order(a) - order(b));
}

function Programme({ C, s, p, tone, onPlay }: { C: PlayerCopy; s: PlayerSave; p: ProgramId; tone: string; onPlay: () => void }) {
  const def = PROGRAMS.find((x) => x.id === p)!;
  const level = programLevel(s, p);
  const mech = mechTarget(s, def);
  return (
    <button type="button" onClick={onPlay} title={mech ? C.DAY.learning(C.MECH[mech].n) : C.PROGRAM[p].d} className={cx(TILE, "flex flex-col overflow-hidden")}>
      <DrillArt p={p} tone={tone} className="aspect-[16/8] w-full" />
      <span className="block w-full px-3 pb-3 pt-2.5 max-sm:px-2.5 max-sm:pb-2 max-sm:pt-2">
        <span className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[15px] font-semibold leading-tight text-ink">{C.PROGRAM[p].n}</span>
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
        <span className="mt-1 block truncate text-[13px] leading-tight text-sub">{programKnown(s, p) && variantsOf(s, p) > 1 ? C.LAB.variant[def.drill][variantNow(s, p)] : teaches(C, p)}</span>
      </span>
    </button>
  );
}

/** The three kinds of a day of recording, with what each brings. */
function Recording({ C, s, onPlay }: { C: PlayerCopy; s: PlayerSave; onPlay: (c: ContentKind) => void }) {
  return (
    <div className="grid gap-2 max-sm:gap-1.5 sm:grid-cols-3">
      {CONTENT_KINDS.map((k) => (
        <Simple key={k} a="content" t={C.SOCIAL.record[k]} d={contentText(C, s, k)} onPlay={() => onPlay(k)} />
      ))}
    </div>
  );
}
function contentText(C: PlayerCopy, s: PlayerSave, k?: ContentKind): string {
  const x = reelYield(s, k);
  return C.SOCIAL.brings(formatMoney(Math.round(x.money)), compact(C, Math.round(x.fans)), x.rep > 0);
}

function Simple({ a, t, d, bar, onPlay }: { a: ActivityId; t: string; d: string; /** How far along it is, of 100. */ bar?: number; onPlay: () => void }) {
  return (
    <button type="button" onClick={onPlay} className={cx(TILE, "flex min-h-14 items-center gap-3 px-3 py-2 max-sm:min-h-12 max-sm:gap-2 max-sm:px-2.5 max-sm:py-1.5")}>
      <ActIcon a={a} className="size-6 shrink-0 text-sub max-sm:size-5" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold leading-tight text-ink max-sm:text-sm">{t}</span>
        <span className="mt-1 block truncate text-[13px] tabular-nums leading-tight text-sub max-sm:mt-0.5 max-sm:text-xs">{d}</span>
        {bar === undefined ? null : (
          <span aria-hidden className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full bg-blue-bright" style={{ width: `${bar}%` }} />
          </span>
        )}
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

/** Any training can go straight to its result, once he has done his first one (PC116). */
const canSim = (s: PlayerSave): boolean => s.known.act.includes("train");

/** The kinds of thing a day can be spent on. */
type Kind = "ranked" | "train" | "team" | "content" | "other";

export function Day({ C, s, move, skip }: { C: PlayerCopy; s: PlayerSave; /** The way to the next event, once his routine can take the week. */ skip: Skip | null; move: Extract<Move, { k: "block" }> | null }) {
  const D = C.DAY;
  const busy = Boolean(skip?.busy);
  const [kind, setKind] = useState<Kind | null>(null);
  const [all, setAll] = useState(false);
  const [program, setProgram] = useState<ProgramId | null>(null);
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
          <div className="mb-3 flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <h1 className="display text-[1.75rem] font-bold uppercase leading-none">
              {C.PROGRAM[drill.p].n}
              <span className="mt-1.5 block font-sans text-[15px] font-normal normal-case leading-tight">{C.LAB.variant[programDef(drill.p).drill][variantNow(s, drill.p)]}</span>
            </h1>
            {canSim(s) ? (
              <button type="button" onClick={() => (playerActions.play({ a: "train", p: drill.p }, null), setDrill(null))} className="club-button club-button-quiet">
                {D.auto}
              </button>
            ) : null}
          </div>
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

  const sit = (kind: "scrim", opts: { up?: boolean }) => {
    sfx.start();
    playerActions.sit(kind, opts);
    if (auto) playerActions.simSession();
  };
  const train = (p: ProgramId) => {
    sfx.start();
    if (auto && canSim(s)) playerActions.play({ a: "train", p }, null);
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
  // Ranked and training take turns there (PC101, over PC96). Before he has a team the other one is always beside it.
  const training = move.b.a === "train";
  const first = move.b.p ?? coachProgram(s, false);
  const offered = [first, ...programmes(s).filter((p) => p !== first)].slice(0, 3);
  const b: Block = training ? { a: "train", p: program && offered.includes(program) ? program : first } : move.b;
  const { why } = move;
  const ranked = b.a === "ranked";
  const beside: "train" | "ranked" | null = s.path.ch > 1 ? null : b.a === "ranked" ? "train" : training ? "ranked" : null;
  const run = () => {
    if (b.a === "ranked") searchRanked(s, queues);
    else if (b.a === "scrim") sit("scrim", { up: b.up });
    else if (b.a === "team" && b.m) does(b);
    else if (b.a === "train") train(b.p ?? "freeplay");
    else if (b.a === "team") work(teamFocusOf(s));
    else does(b);
  };
  /** The same, without playing it. */
  const sim = () => {
    if (ranked) {
      searchRanked(s, queues);
      if (!auto) playerActions.simSession();
    } else {
      sfx.start();
      playerActions.play({ a: "train", p: b.p }, null);
    }
  };
  const mates = matesOf(s);
  const mate = b.m ? mates.find((p) => p.id === b.m) : undefined;
  const reason: Record<MoveWhy, string | null> = {
    out: D.out,
    tired: D.tired,
    firstTrain: D.start,
    firstRanked: D.startRanked,
    climb: b.a === "ranked" ? D.why.climb : D.why.grow,
    teamFirst: D.why.teamFirst,
    scrimFirst: D.why.scrimFirst,
    report: D.why.report,
    teamDay: D.why.teamDay,
    duoDay: D.why.duoDay(mate?.n ?? ""),
    scrims: D.why.scrims,
    scrimUp: D.why.scrimUp,
    newProgram: D.why.newProgram,
    firstContent: D.why.firstContent,
    content: D.why.content,
    plan: null,
  };
  // The other things he may do, one kind at a time.
  const kinds: { value: Kind; label: string; cost?: string }[] = [
    ...(b.a === "ranked" ? [] : [{ value: "ranked" as const, label: D.ranked, cost: cost({ a: "ranked", q: "3v3" }) }]),
    ...(training && programmes(s).length <= offered.length ? [] : [{ value: "train" as const, label: D.train, cost: cost({ a: "train", p: "freeplay" }) }]),
    ...(s.team ? [{ value: "team" as const, label: D.team, cost: cost({ a: "team" }) }] : []),
    ...(open("content") ? [{ value: "content" as const, label: C.ACT.content.n, cost: cost({ a: "content" }) }] : []),
    ...(open("camp") ? [{ value: "other" as const, label: D.other }] : []),
  ];
  const at = kinds.find((x) => x.value === kind) ?? kinds[0];
  /** Ranked and training: something to pick on the lead, then its buttons in a row. */
  const wide = ranked || training;
  const facts = b.a === "team" && !mate ? C.TEAM.focus[teamFocusOf(s)] : b.a === "scrim" ? (b.up ? D.up : D.even) : b.a === "content" ? contentText(C, s, b.c) : null;
  const list = at?.value === "train" ? programmes(s).filter((p) => !training || !offered.includes(p)) : [];
  const shown = all ? list : list.slice(0, 4);
  const quiet = "club-button club-button-quiet !justify-between !px-4";
  const small = "font-sans text-[13px] font-semibold tabular-nums";
  const acts = busy ? (
    <button type="button" onClick={skip?.halt} className="club-button !min-h-14 w-full !px-5 !text-xl">
      {C.DESK.stop}
    </button>
  ) : (
    <>
      <button type="button" onClick={run} className={cx("club-button !min-h-14 !justify-between !px-5 !text-xl", wide ? "max-sm:col-span-2 sm:flex-[2_1_16rem]" : "w-full")}>
        {ranked ? D.plays(queuesText(C, queues)) : training ? D.trainAt(C.PROGRAM[b.p!].n) : D.go[b.a as Exclude<ActivityId, "ranked">]}
        <span className={small}>{b.a === "camp" ? formatMoney(campPrice(s)) : cost(b)}</span>
      </button>
      {wide && !auto && (ranked ? s.known.act.includes("ranked") : canSim(s)) ? (
        <button type="button" onClick={sim} className={cx(quiet, "sm:!min-h-14 sm:flex-1", !beside && b.a === "rest" && "max-sm:col-span-2")}>
          {D.sim}
        </button>
      ) : null}
      {beside ? (
        <button type="button" onClick={() => (beside === "train" ? train(coachProgram(s, false)) : searchRanked(s, queues))} className={cx(quiet, "sm:!min-h-14 sm:flex-1")}>
          {beside === "train" ? D.trainAt(C.PROGRAM[coachProgram(s, false)].n) : D.plays(queuesText(C, queues))}
          <span className={cx(small, "max-sm:hidden")}>{Math.round(-blockCost(s, beside === "train" ? { a: "train", p: coachProgram(s, false) } : { a: "ranked", q: queues[0] }))}</span>
        </button>
      ) : null}
      {b.a === "rest" ? null : (
        <button type="button" onClick={() => does({ a: "rest" })} className={cx(quiet, wide ? cx("sm:!min-h-14 sm:flex-1", !beside && "max-sm:col-span-2") : "w-full")}>
          {D.rest}
          <span className={small}>{wide ? `+${Math.round(-blockCost(s, { a: "rest" }))}` : cost({ a: "rest" })}</span>
        </button>
      )}
      {skip ? (
        <button type="button" onClick={skip.start} title={C.HOME.skipHint} className={cx(quiet, wide ? "max-sm:col-span-2 sm:!min-h-14 sm:flex-1" : "w-full")}>
          {C.DESK.go}
          <ChevronRightIcon className="size-5 shrink-0" />
        </button>
      ) : null}
    </>
  );
  return (
    <div className="space-y-4 max-sm:space-y-3">
      <Field c={c}>
        <Days C={C} s={s} />
        {wide ? (
          <div className="px-3 pb-3 sm:px-4 sm:pb-4">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 px-1 max-sm:mb-2">
              <div className="min-w-0">
                <h1 className="display text-[2.25rem] font-bold uppercase leading-[0.95] sm:text-[2.75rem]">{ranked ? D.ranked : D.train}</h1>
                <p className="mt-1.5 text-[15px] leading-snug max-sm:text-sm">{ranked ? D.pickQueues : D.pickProgram}</p>
              </div>
              {ranked && queues.length < QUEUES.length && !busy ? (
                <button type="button" onClick={pickAllQueues} className="min-h-9 text-[15px] font-semibold underline underline-offset-4 max-sm:hidden">
                  {D.allQueues}
                </button>
              ) : null}
            </div>
            <div inert={busy}>
              {ranked ? <Queues C={C} s={s} field /> : <Trainings C={C} s={s} list={offered} picked={b.p!} tone={c.accent} onPick={setProgram} />}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 max-sm:mt-2 sm:flex sm:flex-wrap">{acts}</div>
          </div>
        ) : (
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-4 pb-4 pt-1 sm:px-5 sm:pb-5">
            <div className="min-w-0 flex-1 basis-72">
              <h1 className="display text-balance text-[2.25rem] font-bold uppercase leading-[0.95] sm:text-[2.75rem]">{mate ? D.withMate(mate.n) : blockName(C, b)}</h1>
              {facts ? <p className="mt-2 text-[15px] font-semibold leading-tight">{facts}</p> : null}
              {reason[why] ? <p className="mt-1.5 text-[15px] leading-snug">{reason[why]}</p> : null}
            </div>
            <div className="grid gap-2 max-sm:w-full sm:min-w-72">{acts}</div>
          </div>
        )}
      </Field>
      {s.done && !busy && !resultOf(s) ? <Result key={`${s.clock.w}:${s.clock.step}`} C={C} s={s} d={s.done} /> : null}
      {busy ? null : <StoryResult C={C} s={s} />}
      {training && !busy ? <TreeStrip C={C} s={s} /> : null}
      {out || !at ? null : (
        <section inert={busy} aria-label={D.orPick} className="panel p-4 max-sm:p-3 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <h2 className="card-title">
              <span className="max-sm:hidden">{kinds.length > 1 ? D.orPick : D.orTrain}</span>
              <span className="sm:hidden">{kinds.length > 1 ? C.PHONE.orPick : D.orTrain}</span>
            </h2>
            <Mode C={C} s={s} />
          </div>
          {kinds.length > 1 ? (
            <div className="mb-3 flex items-center justify-between gap-4 max-sm:mb-2">
              <Tabs label={D.orPick} items={kinds} value={at.value} onChange={(x) => (sfx.click(), setKind(x))} />
              {at.cost ? <span className="shrink-0 text-[13px] tabular-nums text-sub max-sm:hidden">{at.cost}</span> : null}
            </div>
          ) : null}
          {at.value === "ranked" ? (
            <>
              <Queues C={C} s={s} />
              <div className="mt-3 flex flex-wrap items-center gap-2 max-sm:mt-2">
                <Button onClick={() => searchRanked(s, queues)} className="max-sm:flex-1 max-sm:!px-2">
                  {D.plays(queuesText(C, queues))}
                </Button>
                <LeaveAt C={C} s={s} qs={queues} className="max-sm:flex-1 max-sm:!px-2" />
                <span className="ml-auto text-[13px] text-sub max-sm:hidden">{D.pickQueues}</span>
              </div>
            </>
          ) : at.value === "train" ? (
            <>
              {training ? null : <TreeStrip C={C} s={s} className="mb-3 !bg-white/[0.04] hover:!bg-white/[0.08] max-sm:mb-2" />}
              <div className="grid grid-cols-2 gap-2 max-sm:gap-1.5 sm:grid-cols-4">
                {shown.map((p) => (
                  <Programme key={p} C={C} s={s} p={p} tone={c.accent} onPlay={() => train(p)} />
                ))}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {list.length > shown.length ? (
                  <Button variant="ghost" onClick={() => (sfx.click(), setAll(true))} className="max-sm:flex-1 max-sm:!px-2">
                    {D.allPrograms(list.length)}
                  </Button>
                ) : null}
                <LeaveAt C={C} s={s} train className="max-sm:flex-1 max-sm:!px-2" />
              </div>
            </>
          ) : at.value === "content" ? (
            <>
              <Recording C={C} s={s} onPlay={(c) => does({ a: "content", c })} />
              <Button variant="ghost" className="mt-2" onClick={() => go("life", "content")}>
                {C.STUDIO.open}
              </Button>
            </>
          ) : at.value === "team" ? (
            <div className="grid grid-cols-2 gap-2 max-sm:gap-1.5 sm:grid-cols-3">
              {TEAM_FOCUS.map((k) => (
                <Simple key={k} a="team" t={C.TEAM.focus[k]} d={report === k ? D.worth(Math.round(PC_TEAM.planBonus * 100)) : `${Math.round(s.team!.prep[k])}%`} bar={s.team!.prep[k]} onPlay={() => work(k)} />
              ))}
              <Simple a="scrim" t={C.ACT.scrim.n} d={D.even} onPlay={() => sit("scrim", { up: false })} />
              <Simple a="scrim" t={C.ACT.scrim.n} d={D.up} onPlay={() => sit("scrim", { up: true })} />
              {mates.slice(0, 3).map((p) => (
                <Simple key={p.id} a="team" t={D.withMate(p.n)} d={D.withMateD} onPlay={() => does({ a: "team", m: p.id })} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 max-sm:gap-1.5 sm:grid-cols-3">
              {open("camp") ? <Simple a="camp" t={C.ACT.camp.n} d={formatMoney(campPrice(s))} onPlay={() => does({ a: "camp" })} /> : null}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
