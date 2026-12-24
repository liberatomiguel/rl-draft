/**
 * Player Career: the time away (PC39). He trains and plays ranked, and nothing
 * else moves: no day passes, no energy goes, no cup, offer or wage. A session
 * teaches less than a block of the week, and the sessions are saved up by the
 * weeks he plays, so the time away never stands in for playing. Pure: the
 * caller brings the clock.
 */

import { PC_GROWTH, PC_IDLE as P, PC_TRAIN, QUEUES, type ActivityId } from "@/config/playerCareer";
import type { BlockLog, IdleReport, PlayerSave, Snapshot } from "./types";
import { checkAsks } from "./asks";
import { weekNo } from "./calendar";
import { checkPath } from "./chapters";
import { overallOf } from "./growth";
import { coachProgram, programKnown, programOpen, runProgram } from "./programs";
import { round2 } from "./rand";
import { topPeak } from "./ranked";
import { newSession, noteGames, playOut, settleSession } from "./session";

const snap = (s: PlayerSave): Snapshot => ({
  ovr: round2(overallOf(s.me.attrs)),
  attrs: { ...s.me.attrs },
  q: Object.fromEntries(QUEUES.map((q) => [q, s.me.q[q].mmr])) as Snapshot["q"],
  fans: s.me.fans,
});

/** The routine of the week opens once he has done a couple of different things himself. */
export const routineOpen = (s: PlayerSave): boolean => s.known.act.length >= PC_TRAIN.knownForRoutine;

/** What he can do alone: training and ranked, once he has lived each. */
export const idleActs = (s: PlayerSave): ("train" | "ranked")[] => (["train", "ranked"] as const).filter((a) => s.known.act.includes(a as ActivityId));

/** What he does while he is away: his pick, or what he knows of it. */
export function idleMix(s: PlayerSave): ("train" | "ranked")[] {
  const can = idleActs(s);
  const want = can.filter((a) => s.idle.mix === "both" || s.idle.mix === a);
  return want.length ? want : can;
}

/** Sessions saved up for the time away: every week of the career he plays adds some. */
export function idleLeft(s: PlayerSave): number {
  const { w, n } = s.idle.bank;
  return Math.min(P.maxSteps, n + Math.max(0, weekNo(s.clock.s, s.clock.w) - w) * P.perWeek);
}

function runOne(s: PlayerSave, a: "train" | "ranked", n: number): BlockLog {
  if (a === "train") {
    const log: BlockLog = { a, g: {}, energy: 0, mood: 0 };
    const own = s.idle.p;
    log.p = own && programOpen(s, own) && programKnown(s, own) ? own : coachProgram(s, true);
    runProgram(s, log.p, log, undefined, P.pace);
    return log;
  }
  const x = newSession(s, "ranked", { q: s.idle.q });
  x.key = `idle:${weekNo(s.clock.s, s.clock.w)}:${n}`;
  const peak = topPeak(s);
  const mmr = s.me.q[x.q].mmr;
  playOut(s, x);
  noteGames(s, x);
  return settleSession(s, x, peak, mmr, P.pace).log;
}

/** Live the time away. Returns true when there is something to show. */
export function catchUp(s: PlayerSave, now: number): boolean {
  const ms = now - s.idle.anchor;
  if (ms < 0) {
    // The clock went back (a phone that corrected itself): start counting from here.
    s.idle.anchor = now;
    return false;
  }
  const mix = idleMix(s);
  if (s.phase === "retired" || !s.idle.on || !routineOpen(s) || !mix.length) return false;
  const due = Math.floor(ms / P.stepMs);
  if (due < 1) return false;
  const left = idleLeft(s);
  const run = Math.min(due, left);
  s.idle.anchor = now;
  if (!run) return false;

  const before = snap(s);
  const first = s.nextNews;
  const w = weekNo(s.clock.s, s.clock.w);
  // He is rested for it, and none of it tires him for the week.
  const energy = s.me.energy;
  s.me.energy = Math.max(energy, PC_GROWTH.tiredFrom);
  const blocks: BlockLog[] = [];
  for (let i = 0; i < run; i++) blocks.push(runOne(s, mix[i % mix.length], left - i));
  s.idle.bank = { w, n: left - run };
  s.me.energy = energy;
  // A night of ranked left open keeps its own account.
  if (s.sessionFrom) {
    const from = s.sessionFrom;
    for (const k of Object.keys(s.me.attrs) as (keyof typeof s.me.attrs)[]) from.attrs[k] += s.me.attrs[k] - before.attrs[k];
    from.ovr = round2(overallOf(from.attrs));
    from.peak = topPeak(s);
    if (s.session?.kind === "ranked") from.mmr += s.me.q[s.session.q].mmr - before.q[s.session.q];
  }
  checkAsks(s);
  checkPath(s);
  s.idle.report = { ms, blocks, before, after: snap(s), ...(due > left ? { out: true as const } : {}), news: s.news.filter((n) => n.id >= first).map((n) => n.id) } satisfies IdleReport;
  return true;
}
