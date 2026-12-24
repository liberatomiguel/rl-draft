/** Player Career: what his own pages show, worked out from the save. Pure: nothing is changed. */

import { ORIGINS, PC_RANKED, PC_TIME, PROGRAMS, STATS, type MechId, type MechKind, type ProgramId } from "@/config/playerCareer";
import type { Attrs, EventKind, PlayerSave, SeasonLine, StatKey, Title } from "./types";
import { needOf, startAttrs } from "./growth";
import { coachProgram, mechDef, mechLevel, mechOpen, mechTarget, programDef, programOpen } from "./programs";
import { lerpTable } from "./rand";

/** The attributes he had when a season opened: the end of the one before, or day one. */
export function attrsAtStart(s: PlayerSave, season = s.clock.s): Attrs {
  const before = s.history.find((h) => h.s < season);
  if (before) return before.attrs;
  const out = startAttrs(s.me.archetype);
  for (const [k, v] of Object.entries(ORIGINS[s.me.origin].stat ?? {})) out[k as StatKey] += v ?? 0;
  return out;
}

/** What the blocks of last week and this one gave to each attribute. */
export function lastGains(s: PlayerSave): Attrs {
  const out = Object.fromEntries(STATS.map((k) => [k, 0])) as Attrs;
  for (const b of [...s.lastLog, ...s.log]) for (const k of STATS) out[k] += b.g[k] ?? 0;
  return out;
}

/** The programme that works an attribute the most, among the ones open to him. Null: none yet, only ranked teaches it. */
export function trainerOf(s: PlayerSave, k: StatKey): ProgramId | null {
  const list = PROGRAMS.filter((p) => p.stats[k] && programOpen(s, p.id)).sort((a, b) => (b.stats[k] ?? 0) - (a.stats[k] ?? 0));
  return list[0]?.id ?? null;
}

/** What his game asks for now: the coach's programme, and the attribute it is for. */
export function nextWork(s: PlayerSave): { p: ProgramId; k: StatKey } {
  const p = coachProgram(s, false);
  const stats = Object.entries(programDef(p).stats) as [StatKey, number][];
  return { p, k: stats.sort((a, b) => b[1] * needOf(s, b[0]) - a[1] * needOf(s, a[0]))[0][0] };
}

// ---- the mechanics ------------------------------------------------------------

/** Each family's own programme: the one that shows it, and works it the most. */
export const KIND_PROGRAM: Record<MechKind, ProgramId> = { ground: "freeplay", aerial: "aerial", defence: "defending", team: "teamplay", pressure: "pressure" };

/** The mechanic he is practising: his pick, else the one the coach's programme would take. */
export function mechNow(s: PlayerSave): MechId | null {
  if (s.plan.mech && mechLevel(s, s.plan.mech) < 4) return s.plan.mech;
  const own = { ...s, plan: { ...s.plan, mech: null } };
  return mechTarget(own, programDef(coachProgram(s, false))) ?? PROGRAMS.filter((p) => programOpen(s, p.id)).map((p) => mechTarget(own, p)).find(Boolean) ?? null;
}

/** The open programme that gives a mechanic the most practice; null when none does yet. */
export function mechProgram(s: PlayerSave, id: MechId): ProgramId | null {
  const { kind } = mechDef(id);
  const list = PROGRAMS.filter((p) => p.mechs.includes(kind) && programOpen(s, p.id)).sort((a, b) => b.points - a.points || Number(b.id === KIND_PROGRAM[kind]) - Number(a.id === KIND_PROGRAM[kind]));
  return mechOpen(s, id) ? (list[0]?.id ?? null) : null;
}

// ---- the career ---------------------------------------------------------------

export interface Stay {
  team: string;
  org: string | null;
  /** Newest first. */
  lines: SeasonLine[];
  /** Weeks of the career he joined and left. */
  from: number;
  to: number;
  now?: true;
}

/** His teams, oldest first: each stay with its seasons. The season under way is in the last one, without a line. */
export function staysOf(s: PlayerSave): Stay[] {
  const out: Stay[] = [];
  const last = s.curve[s.curve.length - 1]?.[0] ?? 0;
  for (const h of [...s.history].reverse()) {
    const x = out[out.length - 1];
    if (x && x.team === h.team && x.org === h.org) {
      x.lines.unshift(h);
      x.to = (h.s + 1) * PC_TIME.weeks;
    } else out.push({ team: h.team, org: h.org, lines: [h], from: h.s * PC_TIME.weeks, to: (h.s + 1) * PC_TIME.weeks });
  }
  if (s.history[0]?.s !== s.clock.s && !s.retired) {
    const [team, org] = [s.team?.name ?? "", s.team?.org ?? null];
    const x = out[out.length - 1];
    if (x && x.team === team && x.org === org) Object.assign(x, { to: last, now: true });
    else out.push({ team, org, lines: [], from: s.team ? Math.max(s.team.since.s * PC_TIME.weeks + s.team.since.w, out.length ? s.clock.s * PC_TIME.weeks : 0) : s.clock.s * PC_TIME.weeks, to: last, now: true });
  }
  return out;
}

export const EVENT_ORDER: readonly EventKind[] = ["worlds", "major", "regional", "invite", "finals", "contender", "open", "community", "local"];

/** Titles by event, the big ones first. */
export const titlesBy = (list: readonly Title[]): { k: EventKind; list: Title[] }[] => EVENT_ORDER.map((k) => ({ k, list: list.filter((t) => t.kind === k) })).filter((x) => x.list.length > 0);

/** The org behind a team's name in his record, for its crest. */
export const orgNamed = (s: PlayerSave, team: string): string | null => s.history.find((h) => h.team === team)?.org ?? (s.team?.name === team ? s.team.org : null);

/** The MMR a player of that level holds. */
export const mmrAtLevel = (overall: number): number => Math.round(lerpTable(PC_RANKED.target, overall));
