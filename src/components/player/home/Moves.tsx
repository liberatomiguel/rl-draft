"use client";

/** Player Career: what the home's lead can be about. The block of the week, the weekend, somebody with an idea, or offers to answer. */

import { useState } from "react";
import { ACTIVITIES, type ActivityId, type ProgramId, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { weekDays } from "@/engine/player/days";
import { weekendOf } from "@/engine/player/events";
import type { Move } from "@/engine/player/guide";
import { coachProgram, mechTarget, programDef, programKnown } from "@/engine/player/programs";
import type { Block, PlayerSave } from "@/engine/player/types";
import { activityLock, blockCost, campPrice, teamFocusOf } from "@/engine/player/week";
import { RankBadge } from "@/components/ui/RankBadge";
import { Tabs } from "@/components/ui/Tabs";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Drill } from "../Drills";
import { Programs, Ranked, TeamWork } from "../BlockPanel";
import { MeetPanel } from "../Meet";
import { WeekendPanel } from "../Weekend";
import { ActIcon, TeamMark, eventName, go, rankOf, rankText } from "../shared";
import { FieldRow, Lead } from "./Lead";

/** What the block is, in one line under its name. */
function Detail({ C, s, act, q, p }: { C: PlayerCopy; s: PlayerSave; act: ActivityId; q: QueueId; p: ProgramId }) {
  const D = C.DESK;
  if (act === "ranked") {
    const r = rankOf(s.me.q[q].mmr);
    return (
      <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="flex items-center gap-2">
          <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-9" />
          {rankText(C, r.index)}
        </span>
        <span>{D.games(s.plan.games)}</span>
      </span>
    );
  }
  if (act === "train") {
    const def = programDef(p);
    const mech = mechTarget(s, def);
    return (
      <span className="flex flex-wrap gap-x-4 gap-y-1">
        {(Object.keys(def.stats) as (keyof PlayerCopy["ATTR"])[]).map((k) => (
          <span key={k}>{C.ATTR[k]}</span>
        ))}
        {mech ? <span>{`${C.HOME.learning}: ${C.MECH[mech].n}`}</span> : null}
      </span>
    );
  }
  if (act === "team" && s.team) return <span>{C.TEAM.focus[teamFocusOf(s)]}</span>;
  if (act === "camp") return <span className="tabular-nums">{formatMoney(campPrice(s))}</span>;
  return null;
}

function BlockMove({ C, s, move, routine, busy }: { C: PlayerCopy; s: PlayerSave; move: Extract<Move, { k: "block" }>; routine: boolean; busy: boolean }) {
  const D = C.DESK;
  const [act, setAct] = useState<ActivityId>(move.b.a);
  const [q, setQ] = useState<QueueId>(move.b.q ?? "3v3");
  const [p, setP] = useState<ProgramId>(move.b.p ?? coachProgram(s, false));
  const [up, setUp] = useState(false);
  const [open, setOpen] = useState(false);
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
    window.scrollTo(0, 0);
  };
  const title = act === "ranked" ? D.ranked(C.QUEUE[q]) : act === "train" ? C.PROGRAM[p].n : C.ACT[act].n;
  return (
    <>
      <Lead
        C={C}
        s={s}
        locked={!routine}
        on={block}
        title={title}
        line={own ? (move.why === "plan" ? null : C.MOVE.why[move.why]) : act === "train" ? C.PROGRAM[p].d : C.ACT[act].d}
        detail={out ? null : <Detail C={C} s={s} act={act} q={q} p={p} />}
        actions={
          <>
            <button
              type="button"
              disabled={busy}
              className="club-button max-sm:w-full sm:min-w-40"
              onClick={() => {
                sfx.start();
                if (act === "train" && !out) setDrill(true);
                else run(0);
              }}
            >
              {C.MOVE.go[act]}
            </button>
            {/* The price beside the button it belongs to; the other ways out under them. */}
            {out ? null : <span className="px-1 text-[15px] tabular-nums max-sm:w-full max-sm:text-center sm:mr-auto">{cost > 0 ? C.HOME.energy(cost) : C.ARENA.cost(-cost)}</span>}
            {routine && own ? (
              <button type="button" disabled={busy} className="club-button club-button-quiet max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-normal max-sm:leading-tight max-sm:!px-2 max-sm:!text-[15px]" onClick={() => playerActions.routine()}>
                {C.HOME.auto}
              </button>
            ) : known ? (
              <button type="button" disabled={busy} className="club-button club-button-quiet max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-normal max-sm:leading-tight max-sm:!px-2 max-sm:!text-[15px]" onClick={() => run(null)}>
                {C.MOVE.quick}
              </button>
            ) : null}
            {out ? null : (
              <button type="button" disabled={busy} aria-expanded={open} className="club-button club-button-quiet max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-normal max-sm:leading-tight max-sm:!px-2 max-sm:!text-[15px]" onClick={() => setOpen(!open)}>
                {open ? D.close : D.change}
              </button>
            )}
          </>
        }
      />
      {open ? (
        <section className="panel rise-in p-4 sm:p-5">
          <div role="radiogroup" aria-label={C.MOVE.other} className="flex flex-wrap gap-1.5">
            {ACTIVITIES.map((a) => {
              const lock = activityLock(s, a);
              if (lock && (s.path.ch < 2 || (lock === "chapter" && s.path.ch < 5) || (lock === "studio" && s.path.ch < 3))) return null;
              return (
                <button key={a} type="button" role="radio" aria-checked={act === a} disabled={Boolean(lock)} title={lock ? C.ACT_LOCK[lock] : undefined} onClick={() => (sfx.click(), setAct(a))} className={cx("flex min-h-11 items-center gap-2 rounded-lg px-3.5 text-[15px] font-semibold transition-colors", act === a ? "picked text-ink" : lock ? "text-faint" : "bg-white/[0.04] text-sub hover:bg-white/[0.07] hover:text-ink")}>
                  <ActIcon a={a} className="size-5 shrink-0" />
                  {C.ACT[a].n}
                </button>
              );
            })}
          </div>
          <div className="mt-4 border-t border-line pt-4">
            {act === "ranked" ? (
              <Ranked C={C} s={s} q={q} setQ={setQ} games={s.plan.games} setGames={(games) => playerActions.set({ games })} />
            ) : act === "train" ? (
              <Programs C={C} s={s} p={p} setP={setP} />
            ) : act === "team" && s.team ? (
              <TeamWork C={C} s={s} />
            ) : act === "scrim" ? (
              <Tabs label={C.SESSION.opponents} items={[{ value: "even", label: C.SESSION.even }, { value: "up", label: C.SESSION.up }]} value={up ? "up" : "even"} onChange={(v) => setUp(v === "up")} />
            ) : (
              <p className="text-[15px] text-sub">{C.ACT[act].d}</p>
            )}
          </div>
        </section>
      ) : null}
      {drill ? <Drill C={C} s={s} p={p} onBack={() => setDrill(false)} onDone={run} onSkip={known ? () => run(null) : undefined} /> : null}
    </>
  );
}

export function Moves({ C, s, move, routine, busy, onLater }: { C: PlayerCopy; s: PlayerSave; move: Move; routine: boolean; busy: boolean; onLater: () => void }) {
  const D = C.DESK;
  const [open, setOpen] = useState(false);
  if (move.k === "block") return <BlockMove C={C} s={s} move={move} routine={routine} busy={busy} />;
  if (move.k === "weekend") {
    const w = weekendOf(s);
    const { field } = weekDays(s).weekend;
    return (
      <>
        <Lead
          C={C}
          s={s}
          locked={!routine}
          stage={Boolean(w.official)}
          title={w.kind ? eventName(C, w.kind) : D.free}
          line={w.bench ? C.HOME.bench : w.kind ? C.EVENT_DESC[w.kind] : ""}
          detail={w.kind ? <FieldRow teams={field} size="sm" /> : null}
          actions={
            <>
              <button
                type="button"
                className="club-button max-sm:w-full sm:min-w-40"
                onClick={() => {
                  sfx.start();
                  playerActions.weekend();
                }}
              >
                {w.bench ? C.HOME.benchGo : C.HOME.enter}
              </button>
              {w.official ? null : (
                <>
                  <button
                    type="button"
                    className="club-button club-button-quiet max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-normal max-sm:leading-tight max-sm:!px-2 max-sm:!text-[15px]"
                    onClick={() => {
                      playerActions.set({ weekend: "rest" });
                      playerActions.weekend();
                    }}
                  >
                    {C.HOME.stay}
                  </button>
                  <button type="button" aria-expanded={open} className="club-button club-button-quiet max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-normal max-sm:leading-tight max-sm:!px-2 max-sm:!text-[15px]" onClick={() => setOpen(!open)}>
                    {open ? D.close : D.otherCup}
                  </button>
                </>
              )}
            </>
          }
        />
        {open && !w.official ? <WeekendPanel C={C} s={s} /> : null}
      </>
    );
  }
  if (move.k === "meet" && s.meet) {
    if (open) return <MeetPanel C={C} s={s} m={s.meet} onLater={onLater} />;
    return (
      <Lead
        C={C}
        s={s}
        locked={!routine}
        title={D.meetTitle(s.meet.partner.n)}
        line={D.meetD}
        actions={
          <>
            <button type="button" className="club-button max-sm:w-full sm:min-w-40" onClick={() => (sfx.start(), setOpen(true))}>
              {D.meetGo}
            </button>
            <button type="button" className="club-button club-button-quiet max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-normal max-sm:leading-tight max-sm:!px-2 max-sm:!text-[15px]" onClick={onLater}>
              {C.MEET.later}
            </button>
          </>
        }
      />
    );
  }
  if (move.k === "offers") {
    return (
      <Lead
        C={C}
        s={s}
        locked={!routine}
        title={C.MOVE.offers(s.offers.length)}
        line={C.MOVE.offersD}
        detail={
          <span className="flex flex-wrap items-center gap-2">
            {s.offers.slice(0, 4).map((o) => (
              <span key={o.id} title={o.name} className="grid size-14 place-items-center rounded-lg bg-[#0b1020]">
                <TeamMark id={o.org} name={o.name} size="md" />
              </span>
            ))}
          </span>
        }
        actions={
          <>
            <button type="button" className="club-button max-sm:w-full sm:min-w-40" onClick={() => go("team", "offers")}>
              {C.MOVE.offersGo}
            </button>
            <button type="button" className="club-button club-button-quiet max-sm:min-w-0 max-sm:flex-1 max-sm:whitespace-normal max-sm:leading-tight max-sm:!px-2 max-sm:!text-[15px]" onClick={onLater}>
              {C.MOVE.seenOffers}
            </button>
          </>
        }
      />
    );
  }
  return null;
}
