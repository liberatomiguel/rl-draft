"use client";

/** Player Career: the block of the week he is in. The suggestion comes ready to play; anything else is one tap away (PC29). */

import { useState } from "react";
import { ACTIVITIES, PC_RANKED, PROGRAMS, QUEUES, TEAM_FOCUS, type ActivityId, type ProgramId, type QueueId, type TeamFocus } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import type { Move } from "@/engine/player/guide";
import { coachProgram, mechTarget, programDef, programKnown, programLevel, programLock, programOpen } from "@/engine/player/programs";
import type { Block, PlayerSave } from "@/engine/player/types";
import { activityLock, blockCost, campPrice, teamFocusOf } from "@/engine/player/week";
import { Button } from "@/components/ui/Button";
import { RankBadge } from "@/components/ui/RankBadge";
import { Tabs } from "@/components/ui/Tabs";
import { ChevronRightIcon, LockIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Drill } from "./Drills";
import { PlanPicker } from "./Plan";
import { ActIcon, Meter, go, num, rankOf, rankText } from "./shared";

export const lockText = (C: PlayerCopy, s: PlayerSave, id: ProgramId): string | null => {
  const l = programLock(s, id);
  return !l ? null : l.k === "chapter" ? C.PLAYER.lock.chapter(l.n) : l.k === "after" ? C.PLAYER.lock.after(C.PROGRAM[l.p].n) : C.PLAYER.tools[id];
};

export function Pips({ v, of }: { v: number; of: number }) {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={cx("h-1.5 w-3 rounded-sm", i < v ? "bg-blue" : "bg-white/12")} />
      ))}
    </span>
  );
}

function Ranked({ C, s, q, setQ, games, setGames }: { C: PlayerCopy; s: PlayerSave; q: QueueId; setQ: (q: QueueId) => void; games: number; setGames: (n: number) => void }) {
  const [open, setOpen] = useState(false);
  const call = s.plan.call;
  return (
    <>
      <div role="radiogroup" aria-label={C.SESSION.queue} className="grid grid-cols-3 gap-2">
        {QUEUES.map((id) => {
          const m = s.me.q[id];
          const r = rankOf(m.mmr);
          return (
            <button key={id} type="button" role="radio" aria-checked={q === id} onClick={() => (sfx.click(), setQ(id))} className={cx("flex min-w-0 flex-col items-center gap-1 rounded-lg px-1 py-3 transition-colors sm:flex-row sm:gap-3 sm:px-3", q === id ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
              <RankBadge rank={r.badge} variant="menu" size="sm" />
              <span className="min-w-0 text-center sm:text-left">
                <span className="block text-[15px] font-semibold text-ink">{C.QUEUE[id]}</span>
                <span className="block truncate text-[13px] text-sub max-sm:hidden">{rankText(C, r.index)}</span>
                <span className="block text-[13px] tabular-nums text-sub">{num(C, m.mmr)}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <span className="flex items-center gap-2 text-[15px] text-sub">
          {C.SESSION.games}
          <Tabs size="sm" label={C.SESSION.games} items={PC_RANKED.sessions.map((n) => ({ value: String(n), label: String(n) }))} value={String(games)} onChange={(v) => setGames(Number(v))} />
        </span>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 items-center gap-2 text-[15px] text-sub hover:text-ink">
          {C.SESSION.plan}
          <span className="font-semibold text-ink">{`${C.STANCE[call.stance].n}, ${C.PRIO[call.prio].n.toLowerCase()}`}</span>
          <ChevronRightIcon className={cx("size-4 transition-transform", open && "rotate-90")} />
        </button>
      </div>
      {open ? (
        <div className="mt-3 border-t border-line pt-4">
          <PlanPicker C={C} s={s} plan={call} onPlan={playerActions.plan} />
        </div>
      ) : null}
    </>
  );
}

function Programs({ C, s, p, setP }: { C: PlayerCopy; s: PlayerSave; p: ProgramId; setP: (p: ProgramId) => void }) {
  // What is still far off waits in the Player area: here only what he can do, and the next one to open.
  const open = PROGRAMS.filter((x) => programOpen(s, x.id));
  const next = PROGRAMS.find((x) => !programOpen(s, x.id));
  const mech = mechTarget(s, programDef(p));
  return (
    <>
      <div role="radiogroup" aria-label={C.PLAYER.programs} className="grid grid-cols-2 gap-2 lg:grid-cols-3">
        {open.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={p === x.id} onClick={() => (sfx.click(), setP(x.id))} className={cx("min-h-16 rounded-lg px-3 py-2.5 text-left transition-colors", p === x.id ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
            <span className="flex items-start justify-between gap-x-2 max-sm:flex-col">
              <span className="text-[15px] font-semibold leading-snug text-ink">{C.PROGRAM[x.id].n}</span>
              <span className="shrink-0 max-sm:my-1 sm:mt-1.5">
                <Pips v={programLevel(s, x.id)} of={5} />
              </span>
            </span>
            <span className="mt-0.5 block text-[13px] leading-snug text-sub">
              {Object.keys(x.stats)
                .map((k) => C.ATTR[k as keyof PlayerCopy["ATTR"]])
                .join(", ")}
            </span>
          </button>
        ))}
        {next ? (
          <div className="flex min-h-16 items-start gap-2 rounded-lg px-3 py-2.5 text-faint">
            <LockIcon className="mt-0.5 size-4 shrink-0" />
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold leading-snug">{C.PROGRAM[next.id].n}</span>
              <span className="block text-[13px] leading-snug">{lockText(C, s, next.id)}</span>
            </span>
          </div>
        ) : null}
      </div>
      <p className="mt-3 text-[15px] text-sub">{C.PROGRAM[p].d}</p>
      {mech ? (
        <button type="button" onClick={() => go("player", "mechanics")} className="flex min-h-11 items-center gap-1.5 text-[15px] text-sub hover:text-ink">
          {C.HOME.learning} <span className="font-semibold text-ink">{C.MECH[mech].n}</span>
          <ChevronRightIcon className="size-4" />
        </button>
      ) : null}
    </>
  );
}

function TeamWork({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const t = s.team!;
  const now = teamFocusOf(s);
  const set = (focus: TeamFocus | "auto") => {
    sfx.click();
    playerActions.set({ focus });
  };
  return (
    <div role="radiogroup" aria-label={C.ACT.team.n} className="grid gap-2 sm:grid-cols-3">
      {TEAM_FOCUS.map((k) => {
        const asked = t.report && !t.report.used && t.report.worst === k;
        return (
          <button key={k} type="button" role="radio" aria-checked={now === k} onClick={() => set(s.plan.focus === k ? "auto" : k)} className={cx("rounded-lg px-3 py-3 text-left transition-colors", now === k ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
            <span className="block text-[15px] font-semibold text-ink">{C.TEAM.focus[k]}</span>
            <Meter label={asked ? "+35%" : ""} value={t.prep[k]} tone={asked ? "orange" : "blue"} className="mt-1" />
          </button>
        );
      })}
    </div>
  );
}

export function BlockPanel({ C, s, move }: { C: PlayerCopy; s: PlayerSave; move: Extract<Move, { k: "block" }> }) {
  const [act, setAct] = useState<ActivityId>(move.b.a);
  const [choosing, setChoosing] = useState(false);
  const [q, setQ] = useState<QueueId>(move.b.q ?? "3v3");
  const [p, setP] = useState<ProgramId>(move.b.p ?? coachProgram(s, false));
  const [up, setUp] = useState(false);
  const [drill, setDrill] = useState(false);
  const out = s.me.out > 0;
  const own = act === move.b.a;
  const block: Block = act === "ranked" ? { a: act, q } : act === "train" ? { a: act, p } : { a: act };
  const cost = -Math.round(blockCost(s, block, act === "ranked" ? s.plan.games : undefined));
  const known = act === "train" && programKnown(s, p);

  const run = (perf: number | null) => {
    if (act === "ranked") playerActions.sit("ranked", { q, games: s.plan.games });
    else if (act === "scrim") playerActions.sit("scrim", { up });
    else playerActions.play(block, perf);
    // What it gave shows at the top.
    window.scrollTo(0, 0);
  };

  if (drill)
    return (
      <section className="panel min-h-[22rem] p-4 sm:p-6">
        <Drill
          C={C}
          id={programDef(p).drill}
          name={C.PROGRAM[p].n}
          onBack={() => setDrill(false)}
          onDone={(score) => {
            sfx.win();
            run(score);
          }}
        />
      </section>
    );

  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="section-title flex items-center gap-3">
            <ActIcon a={act} className="size-6 shrink-0 text-blue-bright" />
            {C.ACT[act].n}
          </h2>
          <p className="mt-1.5 text-[15px] text-sub">{own ? C.MOVE.why[move.why] : C.ACT[act].d}</p>
        </div>
        <span className={cx("shrink-0 text-[15px] font-semibold tabular-nums", cost >= 0 ? "text-good" : "text-sub")}>{C.HOME.energy(cost)}</span>
      </div>

      <div className="mt-4">
        {out ? null : act === "ranked" ? (
          <Ranked C={C} s={s} q={q} setQ={setQ} games={s.plan.games} setGames={(games) => playerActions.set({ games })} />
        ) : act === "train" ? (
          <Programs C={C} s={s} p={p} setP={setP} />
        ) : act === "team" && s.team ? (
          <TeamWork C={C} s={s} />
        ) : act === "scrim" ? (
          <Tabs label={C.SESSION.opponents} items={[{ value: "even", label: C.SESSION.even }, { value: "up", label: C.SESSION.up }]} value={up ? "up" : "even"} onChange={(v) => setUp(v === "up")} />
        ) : act === "camp" ? (
          <p className="text-[15px] font-semibold tabular-nums text-ink">{formatMoney(campPrice(s))}</p>
        ) : null}
      </div>

      <div className="action-dock mt-5 flex flex-wrap items-center gap-2">
        <Button
          variant="primary"
          size="lg"
          className="max-sm:w-full"
          onClick={() => {
            sfx.start();
            if (act === "train" && !out) setDrill(true);
            else run(0);
          }}
        >
          {C.MOVE.go[act]}
        </Button>
        {known ? (
          <Button size="lg" className="max-sm:flex-1" onClick={() => run(null)}>
            {C.MOVE.quick}
          </Button>
        ) : null}
        {out ? null : (
          <Button size="lg" variant="ghost" className="max-sm:flex-1" aria-expanded={choosing} onClick={() => setChoosing(!choosing)}>
            {C.MOVE.other}
          </Button>
        )}
      </div>

      {choosing ? (
        <div role="radiogroup" aria-label={C.MOVE.other} className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4 md:grid-cols-4">
          {ACTIVITIES.map((a) => {
            const lock = activityLock(s, a);
            // A closed door shows only when it is the next to open.
            if (lock && ((lock === "chapter" && s.path.ch < 5) || (lock === "studio" && s.path.ch < 3))) return null;
            const e = -Math.round(blockCost(s, { a }));
            return (
              <button
                key={a}
                type="button"
                role="radio"
                aria-checked={act === a}
                disabled={Boolean(lock)}
                onClick={() => {
                  sfx.click();
                  setAct(a);
                  setChoosing(false);
                }}
                className={cx("flex min-h-14 items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors", act === a ? "picked" : lock ? "text-faint" : "bg-white/[0.04] hover:bg-white/[0.07]")}
              >
                <ActIcon a={a} className={cx("size-5 shrink-0", lock ? "text-faint" : "text-blue-bright")} />
                <span className="min-w-0">
                  <span className={cx("block text-[15px] font-semibold leading-tight", lock ? "" : "text-ink")}>{C.ACT[a].n}</span>
                  <span className="mt-0.5 block text-[13px] leading-tight text-sub">{lock ? C.ACT_LOCK[lock] : C.HOME.energy(e)}</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
