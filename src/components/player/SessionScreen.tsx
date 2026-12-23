"use client";

/** Player Career: something he plays outside a match. A drill, a ranked night, a scrim, a tryout, the 1v1. */

import { useMemo, useState } from "react";
import { PC_DRILL, type ExecId } from "@/config/playerPlays";
import type { PlayerCopy } from "@/content/playerCopy";
import { handsOf, instinct, playInSet, setScore, type SetPlan } from "@/engine/player/plays";
import { rngOf } from "@/engine/player/rand";
import type { BlockLog, PlayDone, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Drill } from "./Drills";
import { KeyPlayCard } from "./KeyPlay";
import { openSession, type Session } from "./live";
import { BlockResult, Gains, TeamMark } from "./shared";

function PlaySet({ C, s, set, onDone }: { C: PlayerCopy; s: PlayerSave; set: SetPlan; onDone: (done: PlayDone[]) => void }) {
  const hands = useMemo(() => handsOf(s), [s]);
  const [done, setDone] = useState<PlayDone[]>([]);
  /** The play just made is read before the next one. */
  const [read, setRead] = useState(true);
  const total = set.ids.length;
  const last = done[done.length - 1];
  const play = (o: number | null, exec: ExecId = "good") => {
    const i = done.length;
    const pick = o ?? instinct(rngOf(s.seed, `inst:${set.tag}:${i}`), hands, set.ids[i], set.gap);
    const d = playInSet(s, set, i, pick, exec);
    (d.won ? sfx.matchWin : sfx.matchLose)();
    setDone([...done, d]);
    setRead(false);
  };
  const leave = () => {
    const all = [...done];
    for (let i = all.length; i < total; i++) all.push(playInSet(s, set, i, instinct(rngOf(s.seed, `inst:${set.tag}:${i}`), hands, set.ids[i], set.gap), "good"));
    onDone(all);
  };
  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="text-sm text-sub">{C.PLAY.of(Math.min(total, done.length + (read ? 1 : 0)), total)}</span>
        <span className="flex gap-1.5" aria-label={C.PLAY.won(done.filter((d) => d.won).length, total)}>
          {set.ids.map((_, i) => (
            <span key={i} className={cx("h-1.5 w-7 rounded-sm", !done[i] ? "bg-white/10" : done[i].won ? "bg-good" : "bg-bad")} />
          ))}
        </span>
      </div>
      {!read && last ? (
        <div className="pop-in flex min-h-64 flex-col justify-center" role="status">
          <div className="text-sm text-sub">{C.PLAY.s[last.id].c[last.o]}</div>
          <div className={cx("display mt-1 text-4xl font-bold leading-tight", last.won ? "text-good" : "text-bad")}>{C.PLAY.done[last.out]}</div>
          <Button variant="primary" size="lg" autoFocus className="mt-6 self-start max-sm:w-full" onClick={() => (done.length === total ? onDone(done) : setRead(true))}>
            {C.NOW.onward}
          </Button>
        </div>
      ) : (
        <>
          <KeyPlayCard key={done.length} C={C} id={set.ids[done.length]} hands={hands} gap={set.gap} onPlay={play} />
          <Button variant="ghost" size="sm" className="mt-4" onClick={leave}>
            {C.PLAY.leave}
          </Button>
        </>
      )}
    </div>
  );
}

type End = { log: BlockLog | null } | { won: boolean; score: string };

export function SessionScreen({ C, s, now }: { C: PlayerCopy; s: PlayerSave; now: Session }) {
  const [end, setEnd] = useState<End | null>(null);
  const block = (a: BlockLog["a"], perf?: number) => {
    const log = playerActions.playBlock(a, perf === undefined ? {} : { perf }) ?? null;
    if (log?.rank && log.rank[1] > log.rank[0]) sfx.rankUp();
    else if (log?.level || (log?.grade ?? 0) >= 2) sfx.unlock();
    setEnd({ log });
  };
  const finish = (done: PlayDone[]) => {
    const won = done.filter((d) => d.won).length;
    if (now.k === "set") return block(now.a, setScore(done));
    const ok = now.k === "tryout" ? playerActions.tryout(now.org, won) : playerActions.duel(won);
    (ok ? sfx.win : sfx.lose)();
    setEnd({ won: Boolean(ok), score: C.PLAY.won(won, done.length) });
  };
  const title =
    now.k === "tryout" ? C.SET.tryout(now.name) : now.k === "duel" ? C.SET.duel(s.rival.name) : now.k === "set" ? (now.a === "scrim" ? C.SET.scrim : C.SET.ranked) : `${C.ACT[now.a].n}: ${now.mech ? C.MECH[now.mech].n : C.ATTR[now.stat]}`;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center gap-3">
        {now.k === "tryout" ? <TeamMark id={now.org} name={now.name} size="sm" /> : null}
        <h1 className="title-slab text-xl md:text-2xl">{title}</h1>
        {now.k === "tryout" && !end ? <span className="ml-auto text-right text-xs text-sub">{C.SCOUT.need(now.need, now.set.ids.length)}</span> : null}
      </div>
      <div className="panel p-4 sm:p-6">
        {end ? (
          <div className="pop-in" role="status">
            {"won" in end ? (
              <>
                <div className={cx("display text-3xl font-bold leading-tight", end.won ? "text-good" : "text-ink")}>
                  {now.k === "tryout" ? (end.won ? C.SET.tryoutWon(now.name) : C.SET.tryoutLost(now.name)) : end.won ? C.SET.duelWon : C.SET.duelLost}
                </div>
                <p className="mt-1.5 text-sm text-sub">
                  {end.score}
                  {now.k === "tryout" ? `. ${end.won ? C.SET.tryoutWonNote : C.SET.tryoutLostNote}` : ""}
                </p>
              </>
            ) : end.log ? (
              <div className="flex items-end gap-6">
                {end.log.grade === undefined ? null : <div className={cx("display text-8xl font-bold leading-[0.8]", end.log.grade >= 2 ? "text-good" : "text-ink")}>{C.DRILL.grade[end.log.grade]}</div>}
                <div className="min-w-0">
                  <BlockResult C={C} b={end.log} />
                  <Gains C={C} g={end.log.g} className="mt-2" />
                  {now.k === "drill" && now.a === "train" ? <p className="mt-2 text-sm text-sub">{C.DRILL.bonus(Math.round(PC_DRILL.bonus[s.drills[now.stat] ?? 0] * 100))}</p> : null}
                </div>
              </div>
            ) : null}
            <Button variant="primary" size="lg" autoFocus className="mt-6 max-sm:w-full" onClick={() => openSession(null)}>
              {C.NOW.onward}
            </Button>
          </div>
        ) : now.k === "drill" ? (
          <Drill C={C} stat={now.stat} onDone={(v) => block(now.a, v)} onSkip={() => block(now.a)} />
        ) : (
          <PlaySet C={C} s={s} set={now.set} onDone={finish} />
        )}
      </div>
    </div>
  );
}
