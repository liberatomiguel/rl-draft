/**
 * Player Career: the match. A game is twenty ticks of fifteen seconds, then
 * overtime until a goal. Every tick reads the user's call of that moment, so a
 * change of posture counts from the next tick (PC7). A tick's draws depend only
 * on the save, the series, the game and the tick. Pure.
 */

import {
  MECHS,
  PC_LAB,
  PC_MATCH as M,
  PRIORITIES,
  STANCES,
  TRAIT_FX,
  type MechId,
  type PriorityId,
  type StanceId,
  type StyleId,
  type TraitId,
} from "@/config/playerCareer";
import { playerNamePoolFor } from "@/engine/career/names";
import type { Rng } from "@/lib/rng";
import type { PlayDone, ArchetypeId, Attrs, BoxRow, EventRound, GameLine, LiveGame, MatchPlayer, MatchSide, MatchEvent, PlayerSave, SeriesState, Side } from "./types";
import { ME } from "./types";
import { overallOf } from "./growth";
import { liveOverall, matesOf, mySide } from "./team";
import { seriesAsk } from "./asks";
import { addPersona } from "./persona";
import { drawSituation, handsOf, instinct, mechFor, settlePlay, situationOf, type Hands } from "./plays";
import { PC_PERSONA, PC_PLAY, type ExecId } from "@/config/playerPlays";
import { clampN, rngOf, round2 } from "./rand";
import { deriveSeed } from "@/engine/career/seeds";

/** goals, assists, saves, shots, demos, stops, steals */
export const BOX = { goals: 0, assists: 1, saves: 2, shots: 3, demos: 4, stops: 5, steals: 6 } as const;
const emptyRow = (): BoxRow => [0, 0, 0, 0, 0, 0, 0];

const LEAN: Record<ArchetypeId, Partial<Record<"off" | "def" | "mech" | "con" | "exp" | "clu", number>>> = {
  allround: {},
  mechanical: { mech: 5, off: 3, def: -3 },
  playmaker: { exp: 4, off: 1, mech: -2 },
  anchor: { def: 6, con: 3, off: -5 },
  icecold: { clu: 6, off: 4, def: -3 },
  veteranmind: { exp: 5, con: 3, mech: -4 },
};

function npc(n: string, o: number, k: ArchetypeId): MatchPlayer {
  const l = LEAN[k];
  const at = (x: number | undefined) => round2(o + (x ?? 0));
  return { n, o, off: at(l.off), def: at(l.def), mech: at(l.mech), con: at(l.con), exp: at(l.exp), clu: at(l.clu), k };
}

export function meAsPlayer(s: PlayerSave): MatchPlayer {
  const a: Attrs = s.me.attrs;
  const live = liveOverall(s) - overallOf(a);
  const v = (x: number) => round2(x + live);
  return { n: s.me.name, o: liveOverall(s), off: v(a.offense), def: v(a.defense), mech: v(a.mechanics), con: v(a.consistency), exp: v(a.experience), clu: v(a.clutch), k: s.me.archetype };
}

/** The three who play for a side of a field (an org's roster, or three local names at its level). */
export function sidePlayers(s: PlayerSave, side: Side): [MatchPlayer, MatchPlayer, MatchPlayer] {
  const org = s.scene.orgs[side.id];
  if (org) {
    const list = org.ids.filter((id) => id !== ME).map((id) => s.scene.players[id]).filter(Boolean).sort((a, b) => b.o - a.o);
    const three = list.slice(0, 3).map((p) => npc(p.n, p.o, p.k));
    while (three.length < 3) three.push(npc(side.n, side.s, "allround"));
    return three as [MatchPlayer, MatchPlayer, MatchPlayer];
  }
  const pool = playerNamePoolFor(side.r, s.seed, "local", 4);
  const h = deriveSeed(s.seed, `pc:side:${side.id}`);
  const kinds: ArchetypeId[] = ["mechanical", "playmaker", "anchor", "allround", "icecold"];
  const at = (i: number) => npc(pool[(h + i * 7919) % pool.length], round2(side.s + [2, 0, -2.4][i]), kinds[(h >>> (i * 3)) % kinds.length]);
  return [at(0), at(1), at(2)];
}

export function startSeries(s: PlayerSave, opp: Side, key: string, bo: number, round: EventRound["k"], roundNo: number): SeriesState {
  const mates = matesOf(s);
  const two = (s.team?.kind === "org" && mates.length > 2 ? [...mates].sort((a, b) => b.o - a.o).slice(0, 2) : mates).map((p) => npc(p.n, p.o, p.k));
  while (two.length < 2) two.push(npc("?", 50, "allround"));
  const mine = mySide(s);
  const series: SeriesState = {
    key,
    bo,
    round,
    roundNo,
    sides: [
      { id: mine.id, n: mine.n, s: mine.s, st: mine.st, ...(mine.real ? { real: 1 as const } : {}), players: [meAsPlayer(s), two[0], two[1]] },
      { id: opp.id, n: opp.n, s: opp.s, st: opp.st, ...(opp.real ? { real: 1 as const } : {}), players: sidePlayers(s, opp) },
    ],
    wins: [0, 0],
    games: [],
    focus: clampN(M.focus.base + s.me.energy * M.focus.start + handsOf(s).persona.ice * PC_PERSONA.focus, 0, 100),
    plan: { stance: "balanced", prio: "passing" },
    read: s.staff.includes("analyst") || s.log.some((b) => b.a === "vod"),
    tip: { stance: "balanced", prio: "passing" },
  };
  series.tip = coachTip(s, series);
  series.plan = { ...series.tip };
  series.ask = seriesAsk(s, key, bo);
  return series;
}

// ---- the edge of a call -----------------------------------------------------

export interface MatchCtx {
  seed: number;
  attrs: Attrs;
  ovr: number;
  traits: readonly TraitId[];
  mechs: readonly { id: MechId; level: number; serves: PriorityId }[];
  lan: boolean;
  playoff: boolean;
  monitor: number;
  hands: Hands;
}

export function ctxOf(s: PlayerSave, series: SeriesState): MatchCtx {
  return {
    seed: s.seed,
    attrs: s.me.attrs,
    ovr: overallOf(s.me.attrs),
    traits: s.me.traits,
    mechs: s.me.loadout.map((id) => {
      const d = MECHS.find((m) => m.id === id)!;
      return { id, serves: d.serves, level: Math.min(PC_LAB.levels, Math.floor((s.me.mechs[id] ?? 0) / d.cost + 1e-6)) };
    }),
    lan: s.event?.lan ?? false,
    playoff: series.round !== "swiss",
    monitor: [0, 0.06, 0.11, 0.16, 0.2, 0.24][s.gear.monitor] ?? 0,
    hands: handsOf(s),
  };
}

/** How well the player's own hands suit a priority. */
export function fitOf(ctx: MatchCtx, prio: PriorityId): number {
  const [a, b] = M.uses[prio];
  return clampN(((ctx.attrs[a] + ctx.attrs[b]) / 2 - ctx.ovr) * M.fit, -M.fitMax, M.fitMax);
}

export function mechEdge(ctx: MatchCtx, prio: PriorityId): number {
  return ctx.mechs.reduce((sum, m) => sum + m.level * (m.serves === prio ? M.mech.match : M.mech.other), 0);
}

/** How many games in a row, up to the last one, were played on this priority. */
export function repeatsOf(series: SeriesState, prio: PriorityId): number {
  let n = 0;
  for (let i = series.games.length - 1; i >= 0 && series.games[i].prio === prio; i--) n += 1;
  return n;
}

export function repeatLoss(series: SeriesState, prio: PriorityId, traits: readonly TraitId[]): number {
  const each = M.repeat * (traits.includes("adaptable") ? 1 - TRAIT_FX.adaptable : 1);
  return Math.min(M.repeatMax, repeatsOf(series, prio) * each);
}

export function callEdge(series: SeriesState, ctx: MatchCtx, plan: { stance: StanceId; prio: PriorityId }): number {
  const st = series.sides[1].st;
  return M.edge * (M.stanceVs[st][plan.stance] + M.priorityVs[st][plan.prio] + fitOf(ctx, plan.prio)) + mechEdge(ctx, plan.prio) - repeatLoss(series, plan.prio, ctx.traits);
}

function bestCall(series: SeriesState, ctx: MatchCtx, st: StyleId | null): { stance: StanceId; prio: PriorityId } {
  let prio: PriorityId = "passing";
  let top = -Infinity;
  for (const p of PRIORITIES) {
    const v = M.edge * ((st ? M.priorityVs[st][p] : 0) + fitOf(ctx, p)) + mechEdge(ctx, p) - repeatLoss(series, p, ctx.traits);
    if (v > top + 1e-9) {
      top = v;
      prio = p;
    }
  }
  const stance = st ? [...STANCES].sort((a, b) => M.stanceVs[st][b] - M.stanceVs[st][a])[0] : "balanced";
  return { stance, prio };
}

/** The coach's call for the next game: right about the style once it is read, a guess before. */
export function coachTip(s: PlayerSave, series: SeriesState): { stance: StanceId; prio: PriorityId } {
  const ctx = ctxOf(s, series);
  if (series.read) return bestCall(series, ctx, series.sides[1].st);
  const rng = rngOf(s.seed, `tip:${series.key}:${series.games.length}`);
  return bestCall(series, ctx, rng.chance(M.coachRight) ? series.sides[1].st : null);
}

function momentEdge(series: SeriesState, ctx: MatchCtx, no: number): number {
  const need = Math.ceil(series.bo / 2);
  let v = 0;
  if (ctx.traits.includes("quickStart") && no === 1) v += TRAIT_FX.quickStart;
  if (ctx.traits.includes("closer") && series.wins[0] === need - 1 && series.wins[1] === need - 1) v += TRAIT_FX.closer;
  if (ctx.traits.includes("comeback") && series.wins[0] < series.wins[1]) v += TRAIT_FX.comeback;
  if (ctx.traits.includes("bigGame") && ctx.playoff) v += TRAIT_FX.bigGame;
  if (ctx.traits.includes("lanHeart") && ctx.lan) v += TRAIT_FX.lanHeart;
  return v;
}

// ---- a game -----------------------------------------------------------------

export function newGame(series: SeriesState): LiveGame {
  const rng = rngOf(series.games.length, `keys:${series.key}:${series.sides[1].n}`);
  return {
    keys: PC_PLAY.windows.map(([a, b]) => rng.int(a, b)),
    key: null,
    plays: [],
    no: series.games.length + 1,
    tick: 0,
    score: [0, 0],
    mom: 0,
    focus: series.focus,
    take: 0,
    taken: false,
    ot: false,
    over: false,
    events: [],
    box: [
      [emptyRow(), emptyRow(), emptyRow()],
      [emptyRow(), emptyRow(), emptyRow()],
    ],
  };
}

export const takeCost = (traits: readonly TraitId[]): number => M.takeOver.cost - (traits.includes("iceVeins") ? TRAIT_FX.iceVeins : 0);
export const canTake = (g: LiveGame, traits: readonly TraitId[]): boolean => !g.taken && !g.over && !g.key && g.focus >= takeCost(traits);

export function takeOver(g: LiveGame, traits: readonly TraitId[]): boolean {
  if (!canTake(g, traits)) return false;
  g.taken = true;
  g.focus -= takeCost(traits);
  g.take = 1;
  g.events.push({ t: g.tick * M.tickSeconds, k: "take", s: 0, p: 0 });
  return true;
}

const SHARE: Record<PriorityId, number> = { finish: 1.35, solo: 1.3, passing: 0.8, demos: 0.85, boost: 1, cover: 0.6 };
const weight = (x: number) => Math.pow(Math.max(20, x) / 70, 3);

function pickMech(ctx: MatchCtx, rng: Rng, kinds: readonly PriorityId[]): MechId | undefined {
  const own = ctx.mechs.filter((m) => m.level > 0 && kinds.includes(m.serves));
  if (!own.length) return undefined;
  const m = rng.pick(own);
  return rng.chance(0.2 + m.level * 0.13) ? m.id : undefined;
}

type Call = { stance: StanceId; prio: PriorityId };
const isLate = (g: LiveGame): boolean => g.tick >= M.ticks - 4 || g.ot;

/** What the sides are apart by at this moment, with everything counted. */
export function edgeNow(series: SeriesState, g: LiveGame, plan: Call, ctx: MatchCtx): number {
  const [us, them] = series.sides;
  const low = g.focus < M.focus.low ? -M.focus.lowMalus : 0;
  const nerve = isLate(g) ? (us.players[0].clu - us.players[0].o) * 0.05 : 0;
  return us.s - them.s + callEdge(series, ctx, plan) + momentEdge(series, ctx, g.no) + low + nerve;
}

/** The tick is his: what he chose, or his instinct when `o` is null. */
export function settleKey(series: SeriesState, g: LiveGame, plan: Call, ctx: MatchCtx, o: number | null, exec?: ExecId): PlayDone | null {
  const key = g.key;
  if (!key || g.over) return null;
  const rng = rngOf(ctx.seed, `k:${series.key}:${g.no}:${g.tick}`);
  const d = edgeNow(series, g, plan, ctx);
  const mates = [1, 2] as const;
  const mate = rng.pick(mates);
  const foe = rng.int(0, 2);
  const pick = o ?? instinct(rng, ctx.hands, key.id, d, key.called);
  const done = settlePlay(rng, ctx.hands, key.id, pick, d, key.called, exec);
  if (o === null) done.auto = true;
  const opt = situationOf(key.id).options[pick];
  const m = done.won ? mechFor(ctx.hands, opt)?.id : undefined;
  const t = g.tick * M.tickSeconds + rng.int(4, 11);
  const push = (e: Omit<MatchEvent, "t">, at = t) => g.events.push({ t: at, ...e });
  const box = g.box[0][0];
  let swing = 0;
  const theirs = () => {
    g.score[1] += 1;
    g.box[1][foe][BOX.goals] += 1;
    g.box[1][foe][BOX.shots] += 1;
    push({ k: "goal", s: 1, p: foe }, t + (done.out === "counter" ? 2 : 0));
    swing = -M.momentum.goal;
    g.focus += M.focus.conceded;
  };
  const ours = (who: number, a?: number) => {
    g.score[0] += 1;
    g.box[0][who][BOX.goals] += 1;
    g.box[0][who][BOX.shots] += 1;
    if (a !== undefined) g.box[0][a][BOX.assists] += 1;
    push({ k: "goal", s: 0, p: who, ...(a === undefined ? {} : { a }), ...(m ? { m } : {}) }, t + (done.out === "break" ? 2 : 0));
    swing = M.momentum.goal;
    g.focus += M.focus.scored;
  };
  switch (done.out) {
    case "goal":
      ours(0, rng.chance(0.4) ? mate : undefined);
      break;
    case "assist":
      ours(mate, 0);
      break;
    case "keep":
      push({ k: "mid", s: 0, p: 0 });
      swing = M.momentum.swing;
      g.focus += PC_PLAY.keepFocus;
      break;
    case "save":
      box[BOX.saves] += 1;
      g.box[1][foe][BOX.shots] += 1;
      push({ k: "save", s: 0, p: 0, a: foe, ...(m ? { m } : {}) });
      swing = M.momentum.swing * 0.6;
      break;
    case "stop":
    case "break":
      box[BOX.stops] += 1;
      push({ k: "stop", s: 0, p: 0, a: foe });
      swing = M.momentum.swing * 0.6;
      if (done.goal === 0) ours(mate, 0);
      break;
    case "miss":
      if (opt.win === "keep") push({ k: "steal", s: 1, p: foe });
      else {
        box[BOX.shots] += 1;
        push({ k: "shot", s: 0, p: 0 });
      }
      swing = -M.momentum.swing * 0.5;
      break;
    case "counter":
      push({ k: "stop", s: 1, p: foe, a: 0 });
      swing = -M.momentum.swing;
      if (done.goal === 1) theirs();
      break;
    case "concede":
      theirs();
  }
  g.key = null;
  g.plays.push(done);
  endTick(g, plan, ctx, swing, d);
  return done;
}

/** Play one tick under this call. A key play stops it: `g.key` waits for `settleKey`. */
export function playTick(series: SeriesState, g: LiveGame, plan: Call, ctx: MatchCtx): void {
  if (g.over || g.key) return;
  const rng = rngOf(ctx.seed, `t:${series.key}:${g.no}:${g.tick}`);
  const [us, them] = series.sides;
  const stance = M.stance[plan.stance];
  const d = edgeNow(series, g, plan, ctx);
  if (g.take > 0 || (!g.ot && g.keys.includes(g.tick))) {
    const called = g.take > 0;
    const side = called || rng.chance(clampN(0.5 + d * M.tiltAttack + (plan.stance === "attack" ? 0.1 : plan.stance === "defend" ? -0.1 : 0), 0.15, 0.85)) ? "att" : "def";
    g.key = { id: drawSituation(rng, side, isLate(g), g.plays[g.plays.length - 1]?.id), ...(called ? { called: true as const } : {}) };
    g.take = 0;
    return;
  }

  const t = g.tick * M.tickSeconds + rng.int(2, 13);
  const push = (e: Omit<MatchEvent, "t">) => g.events.push({ t, ...e });
  const attack = rng.chance(clampN(0.5 + d * M.tiltAttack + g.mom * M.momentum.attack, 0.1, 0.9));
  const boostOt = g.ot ? 1.12 : 1;
  const shot = rng.chance(M.shot * (attack ? stance.own : stance.opp) * boostOt);
  let swing: number = (attack ? 1 : -1) * M.momentum.swing * rng.next();

  if (shot && attack) {
    const ws = us.players.map((p, i) => weight(p.off) * (i === 0 ? stance.share * SHARE[plan.prio] : 1));
    const who = rng.weightedPick([0, 1, 2], (i) => ws[i]);
    const p = us.players[who];
    let goal = M.goal + d * M.tiltGoal + (p.off - us.s) * 0.0022;
    if (who === 0) goal += (plan.prio === "finish" ? 0.02 : 0) + (plan.stance === "attack" ? 0.01 : 0);
    g.box[0][who][BOX.shots] += 1;
    if (rng.chance(clampN(goal, 0.06, 0.72))) {
      g.score[0] += 1;
      g.box[0][who][BOX.goals] += 1;
      const e: Omit<MatchEvent, "t"> = { k: "goal", s: 0, p: who };
      if (rng.chance(who === 0 && plan.prio === "solo" ? 0.4 : 0.74)) {
        const a = rng.weightedPick([0, 1, 2].filter((i) => i !== who), (i) => weight(us.players[i].exp) * (i === 0 && plan.prio === "passing" ? 2.1 : 1));
        g.box[0][a][BOX.assists] += 1;
        e.a = a;
      }
      const m = who === 0 ? pickMech(ctx, rng, ["solo", "finish"]) : e.a === 0 ? pickMech(ctx, rng, ["passing"]) : undefined;
      if (m) e.m = m;
      push(e);
      swing = M.momentum.goal;
      g.focus = clampN(g.focus + (who === 0 ? M.focus.scored + 2 : M.focus.scored), 0, 100);
    } else denied(g, push, rng, 1, them.players, who);
  } else if (shot) {
    const who = rng.weightedPick([0, 1, 2], (i) => weight(them.players[i].off));
    const p = them.players[who];
    const goal = M.goal - d * M.tiltGoal + (p.off - them.s) * 0.0022;
    g.box[1][who][BOX.shots] += 1;
    if (rng.chance(clampN(goal, 0.06, 0.72))) {
      g.score[1] += 1;
      g.box[1][who][BOX.goals] += 1;
      const e: Omit<MatchEvent, "t"> = { k: "goal", s: 1, p: who };
      if (rng.chance(0.72)) {
        const a = rng.pick([0, 1, 2].filter((i) => i !== who));
        g.box[1][a][BOX.assists] += 1;
        e.a = a;
      }
      push(e);
      swing = -M.momentum.goal;
      g.focus = clampN(g.focus + M.focus.conceded, 0, 100);
    } else {
      const mine = (plan.prio === "cover" ? 1.9 : 1) * (plan.stance === "defend" ? 1.35 : plan.stance === "attack" ? 0.75 : 1);
      const m = denied(g, push, rng, 0, us.players, who, mine);
      if (m) {
        const id = pickMech(ctx, rng, ["cover"]);
        if (id) g.events[g.events.length - 1].m = id;
      }
    }
  } else {
    const x = rng.next();
    const mine = rng.chance(clampN(0.5 + d * 0.01, 0.2, 0.8));
    if (x < 0.2) {
      const s = mine ? 0 : 1;
      const who = s === 0 && rng.chance(plan.prio === "demos" ? 0.72 : 0.25) ? 0 : s === 0 ? rng.int(1, 2) : rng.int(0, 2);
      g.box[s][who][BOX.demos] += 1;
      const m = s === 0 && who === 0 ? pickMech(ctx, rng, ["demos"]) : undefined;
      push({ k: "demo", s, p: who, a: rng.int(0, 2), ...(m ? { m } : {}) });
      swing = (s === 0 ? 1 : -1) * M.momentum.swing;
    } else if (x < 0.48) {
      const s = mine ? 0 : 1;
      const who = s === 0 && rng.chance(plan.prio === "boost" ? 0.75 : 0.3) ? 0 : s === 0 ? rng.int(1, 2) : rng.int(0, 2);
      g.box[s][who][BOX.steals] += 1;
      const m = s === 0 && who === 0 ? pickMech(ctx, rng, ["boost"]) : undefined;
      push({ k: "steal", s, p: who, ...(m ? { m } : {}) });
      swing = (s === 0 ? 1 : -1) * M.momentum.swing * 0.8;
    } else push({ k: "mid", s: attack ? 0 : 1, p: rng.int(0, 2) });
  }

  endTick(g, plan, ctx, swing, d);
}

function endTick(g: LiveGame, plan: Call, ctx: MatchCtx, swing: number, d: number): void {
  const stance = M.stance[plan.stance];
  g.mom = clampN(g.mom * M.momentum.pull + swing, -1, 1);
  const save = 1 - ctx.monitor;
  g.focus = clampN(g.focus + (stance.focus < 0 ? stance.focus * save : stance.focus), 0, 100);
  g.tick += 1;
  if (g.ot) {
    if (g.score[0] !== g.score[1]) g.over = true;
    else if (g.tick >= M.ticks + M.overtimeMax) {
      const s = d >= 0 ? 0 : 1;
      g.score[s] += 1;
      g.box[s][s === 0 ? 0 : 1][BOX.goals] += 1;
      g.box[s][s === 0 ? 0 : 1][BOX.shots] += 1;
      g.events.push({ t: g.tick * M.tickSeconds - 2, k: "goal", s, p: s === 0 ? 0 : 1 });
      g.over = true;
    }
  } else if (g.tick >= M.ticks) {
    if (g.score[0] !== g.score[1]) g.over = true;
    else g.ot = true;
  }
}

/** A shot that did not go in; true when the user is the one who stopped it. */
function denied(g: LiveGame, push: (e: Omit<MatchEvent, "t">) => void, rng: Rng, by: 0 | 1, keepers: readonly MatchPlayer[], shooter: number, mine = 1): boolean {
  const x = rng.next();
  if (x < 0.2) {
    push({ k: "shot", s: by === 0 ? 1 : 0, p: shooter });
    return false;
  }
  const who = rng.weightedPick([0, 1, 2], (i) => weight(keepers[i].def) * (i === 0 && by === 0 ? mine : 1));
  const save = x < 0.72;
  g.box[by][who][save ? BOX.saves : BOX.stops] += 1;
  push({ k: save ? "save" : "stop", s: by, p: who, a: shooter });
  return by === 0 && who === 0;
}

/** 0 to 10 from what a player did in a game. */
export function ratingOf(row: BoxRow, conceded: number, won: boolean): number {
  const r = M.rating;
  const v =
    r.base +
    row[BOX.goals] * r.goal +
    row[BOX.assists] * r.assist +
    row[BOX.saves] * r.save +
    Math.max(0, row[BOX.shots] - row[BOX.goals]) * r.shot +
    row[BOX.demos] * r.demo +
    row[BOX.stops] * r.stop +
    row[BOX.steals] * r.steal +
    conceded * r.conceded +
    (won ? r.win : r.loss);
  return round2(clampN(v, 2, 10));
}

export function gameLine(g: LiveGame, plan: { stance: StanceId; prio: PriorityId }): GameLine {
  return { score: [...g.score], ot: g.ot, rating: ratingOf(g.box[0][0], g.score[1], g.score[0] > g.score[1]), box: g.box, prio: plan.prio, stance: plan.stance };
}

/** The player of the game: the best rating on the pitch, a winner's by a nose. */
export function gameMvp(line: Pick<GameLine, "score" | "box">): { side: 0 | 1; p: number } {
  let best = { side: 0 as 0 | 1, p: 0, v: -1 };
  for (const side of [0, 1] as const)
    for (let p = 0; p < 3; p++) {
      const won = line.score[side] > line.score[side === 0 ? 1 : 0];
      const v = ratingOf(line.box[side][p], line.score[side === 0 ? 1 : 0], won) + (won ? 0.2 : 0);
      if (v > best.v) best = { side, p, v };
    }
  return { side: best.side, p: best.p };
}

/** Book a finished game in its series; the opponent's style is known from here on. */
export function closeGame(s: PlayerSave, g: LiveGame, plan: { stance: StanceId; prio: PriorityId }): void {
  const series = s.series;
  if (!series || !g.over) return;
  series.games.push(gameLine(g, plan));
  for (const p of g.plays) if (!p.auto) addPersona(s, situationOf(p.id).options[p.o].tone, PC_PERSONA.play);
  series.wins[g.score[0] > g.score[1] ? 0 : 1] += 1;
  series.focus = clampN(g.focus + M.focus.breakGain, 0, 100);
  series.read = true;
  series.tip = coachTip(s, series);
}

export const seriesOver = (x: SeriesState): boolean => Math.max(...x.wins) >= Math.ceil(x.bo / 2);

/** The coach's hands on a game: chases it late, closes it late, asks for the ball once. */
export function autoStance(g: LiveGame, base: StanceId): StanceId {
  if (g.ot || g.tick < M.ticks - 6) return base;
  const diff = g.score[0] - g.score[1];
  return diff < 0 ? "attack" : diff > 0 ? "defend" : base;
}

/** One tick with nobody at the wheel: the call stands and the key plays go on instinct. */
export function autoTick(series: SeriesState, g: LiveGame, plan: Call, ctx: MatchCtx): void {
  playTick(series, g, plan, ctx);
  if (g.key) settleKey(series, g, plan, ctx, null);
}

export function playGameAuto(s: PlayerSave, plan?: { stance: StanceId; prio: PriorityId }): LiveGame {
  const series = s.series!;
  const ctx = ctxOf(s, series);
  const call = plan ?? series.tip;
  const g = newGame(series);
  while (!g.over) {
    if (!g.taken && g.tick >= 13 && Math.abs(g.score[0] - g.score[1]) <= 1 && canTake(g, ctx.traits)) takeOver(g, ctx.traits);
    autoTick(series, g, { ...call, stance: autoStance(g, call.stance) }, ctx);
  }
  return g;
}

/** Finish the open series on the coach's calls. */
export function playSeriesAuto(s: PlayerSave): void {
  while (s.series && !seriesOver(s.series)) {
    const plan = s.series.tip;
    closeGame(s, playGameAuto(s, plan), plan);
  }
}

/** Two sides without the user: games drawn from the strength gap. */
export function quickSeries(rng: Rng, a: number, b: number, bo: number): [number, number] {
  const p = 1 / (1 + Math.exp(-M.k * (a - b)));
  const need = Math.ceil(bo / 2);
  const w: [number, number] = [0, 0];
  while (w[0] < need && w[1] < need) w[rng.chance(p) ? 0 : 1] += 1;
  return w;
}

export type { MatchSide };
