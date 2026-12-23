/**
 * Player Career: the time away. The same blocks, on the same seeds, as playing
 * them (PC4): an hour a block, three weeks at most, and always a stop before
 * anything that matters (PC5). Pure: the caller brings the clock.
 */

import { PC_IDLE as P } from "@/config/playerCareer";
import type { FindId, IdleReport, IdleStop, PlayerSave } from "./types";
import { addFans, pay, weekMoney } from "./life";
import { advance, finishAuto, stopAt } from "./flow";
import { overallOf } from "./growth";
import { clampN, rngOf, round2 } from "./rand";
import { labTarget } from "./week";

const snap = (s: PlayerSave): IdleReport["before"] => ({
  ovr: round2(overallOf(s.me.attrs)),
  attrs: { ...s.me.attrs },
  mmr: s.me.mmr,
  fans: s.me.fans,
  money: s.me.money,
  energy: s.me.energy,
  chem: s.team ? round2(s.team.chem) : null,
});

/** Three finds for the day: which ones depends on the day, not on when he looks. */
export function findsFor(s: PlayerSave, day: string): FindId[] {
  const rng = rngOf(s.seed, `find:${day}`);
  const pool: FindId[] = ["sleep", "clip", "notes", "queue", "hustle", "calm"];
  if (s.team) pool.push("friend");
  if (labTarget(s)) pool.push("idea");
  return rng.shuffle(pool).slice(0, 3);
}

/** Blocks owed at `now`. */
export const owed = (s: PlayerSave, now: number): number => Math.min(P.maxSteps, Math.max(0, Math.floor((now - s.idle.anchor) / P.stepMs)));

/** Live the time away. Returns true when there is something to show. */
export function catchUp(s: PlayerSave, now: number, day: string): boolean {
  const ms = now - s.idle.anchor;
  if (ms < 0) {
    // The clock went back (a phone that corrected itself): start counting from here.
    s.idle.anchor = now;
    return false;
  }
  if (s.phase === "retired") return false;
  const due = s.idle.on ? owed(s, now) : 0;
  const find = ms >= P.findAfterMs && s.idle.findDay !== day;
  if (due < 1 && !find) return false;

  const before = snap(s);
  const first = s.nextNews;
  const week = s.clock.s * 100 + s.clock.w;
  const report: IdleReport = { ms, steps: 0, weeks: 0, blocks: [], cups: [], before, after: before, stop: "time", news: [], finds: null };
  const had = s.offers.map((o) => o.id).join();
  let stop: IdleStop | null = null;
  while (report.steps < due) {
    stop = stopAt(s);
    if (stop) break;
    const log = advance(s);
    report.steps += 1;
    if (log) report.blocks.push(log);
    if (s.phase === "event") finishAuto(s);
    if (!log && s.report) {
      const r = s.report;
      report.cups.push({ kind: r.kind, place: r.place, teams: r.teams, prize: r.prize });
    }
    if (s.offers.length && s.offers.map((o) => o.id).join() !== had) {
      stop = "offer";
      break;
    }
  }
  if (!stop && s.idle.on) stop = stopAt(s);
  report.stop = stop ?? (due >= P.maxSteps ? "limit" : "time");
  report.weeks = Math.max(0, s.clock.s * 100 + s.clock.w - week);
  report.after = snap(s);
  report.news = s.news.filter((n) => n.id >= first).map((n) => n.id);
  if (find) {
    report.finds = findsFor(s, day);
    s.idle.findDay = day;
  }
  // The cups of the time away are in the report, not one by one on the way in.
  s.report = null;
  if (s.event?.done) s.event = null;
  s.idle.anchor = now;
  if (!report.steps && !report.finds) return false;
  s.idle.report = report;
  return true;
}

/** What a find is worth to this save, for the card and for the hand that takes it. */
export function findValue(s: PlayerSave, id: FindId): number {
  const f = P.find;
  switch (id) {
    case "sleep":
      return f.energy;
    case "clip":
      return Math.round(f.fansFlat + s.me.fans * f.fans);
    case "notes":
      return f.train;
    case "queue":
      return f.mmr;
    case "friend":
      return f.chem;
    case "idea":
      return f.lab;
    case "hustle":
      return Math.round(f.moneyFlat + weekMoney(s).in * f.money);
    case "calm":
      return f.form;
  }
}

export function takeFind(s: PlayerSave, id: FindId): boolean {
  const r = s.idle.report;
  if (!r?.finds?.includes(id)) return false;
  const v = findValue(s, id);
  if (id === "sleep") s.me.energy = clampN(s.me.energy + v, 0, 100);
  else if (id === "clip") addFans(s, v);
  else if (id === "notes") s.idle.boost.train += v;
  else if (id === "queue") {
    s.me.mmr += v;
    s.me.peakMmr = Math.max(s.me.peakMmr, s.me.mmr);
  } else if (id === "friend") {
    if (s.team) s.team.chem = clampN(s.team.chem + v, 0, 100);
  } else if (id === "idea") s.idle.boost.lab += v;
  else if (id === "hustle") pay(s, "story", v, "find");
  else s.me.form = round2(clampN(s.me.form + v, -10, 10));
  r.finds = null;
  return true;
}
