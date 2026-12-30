/**
 * Player Career: a game, resolved whole from its seed before anybody watches it
 * (PC30). One, two or three a side. The user brings a plan, a style of play and
 * the plays (the manager career's two axes, PC61); a new plan is for the next game. Pure.
 */

import {
  MECHS,
  NATURAL,
  PC_MATCH as M,
  PC_MECH,
  PC_REAL,
  PLAY_IDS,
  PLAY_OF,
  PRIORITIES,
  STANCES,
  STYLE_AXES,
  TRAIT_FX,
  type Gameplan,
  type MechId,
  type PlayId,
  type PriorityId,
  type StanceId,
  type StyleId,
  type TraitId,
} from "@/config/playerCareer";
import { playerNamePoolFor } from "@/engine/career/names";
import { looseNames } from "./names";
import { deriveSeed } from "@/engine/career/seeds";
import type { Rng } from "@/lib/rng";
import type { ArchetypeId, Attrs, BoxRow, EventRound, GameLine, MatchEvent, MatchPlayer, MatchSide, PlayerSave, Region, SeriesState, Side } from "./types";
import { ME } from "./types";
import { overallOf } from "./growth";
import { gearLevel } from "./life";
import { clampN, rngOf, round2 } from "./rand";
import { freeReals } from "./scene";
import { hasCoach, knownNames, liveOverall, matesOf, mySide } from "./team";

export const BOX = { goals: 0, assists: 1, saves: 2, shots: 3, demos: 4, stops: 5, steals: 6 } as const;
const emptyRow = (): BoxRow => [0, 0, 0, 0, 0, 0, 0];

// ---- who plays --------------------------------------------------------------

type Lean = Partial<Record<"off" | "def" | "mech" | "con" | "exp" | "clu", number>>;
const LEAN: Record<ArchetypeId, Lean> = {
  mechanical: { mech: 3, off: 1, exp: -2, con: -1 },
  anchor: { def: 3, con: 1, off: -2 },
  playmaker: { exp: 3, off: 0.5, clu: -1 },
  icecold: { clu: 3, off: 1.5, def: -2 },
  veteranmind: { exp: 3, con: 2, mech: -3 },
  allround: {},
};

export function npc(n: string, o: number, k: ArchetypeId): MatchPlayer {
  const l = LEAN[k];
  const at = (x: number | undefined) => round2(o + (x ?? 0));
  return { n, o: round2(o), off: at(l.off), def: at(l.def), mech: at(l.mech), con: at(l.con), exp: at(l.exp), clu: at(l.clu), k };
}

export function meAsPlayer(s: PlayerSave): MatchPlayer {
  const a: Attrs = s.me.attrs;
  const live = liveOverall(s) - overallOf(a);
  const v = (x: number) => round2(x + live);
  return { n: s.me.name, o: liveOverall(s), off: v(a.offense), def: v(a.defense), mech: v(a.mechanics), con: v(a.consistency), exp: v(a.experience), clu: v(a.clutch), k: s.me.archetype };
}

const KINDS: readonly ArchetypeId[] = ["mechanical", "playmaker", "anchor", "allround", "icecold"];

/** People nobody knows, by their level: the names come from the seed. */
export function strangers(s: PlayerSave, tag: string, region: Region, level: number, count: number, avoid: readonly string[] = [], spread = 2.4): MatchPlayer[] {
  const pool = playerNamePoolFor(region, s.seed, "local", 4).filter((n) => n !== s.me.name && !avoid.includes(n));
  const taken = knownNames(s);
  const h = deriveSeed(s.seed, `pc:side:${tag}`);
  const off = count <= 0 ? [] : count === 1 ? [0] : count === 2 ? [spread / 2, -spread / 2] : [spread * 0.8, 0, -spread];
  return off.map((d, i) => {
    // Step past a taken name rather than shrink the pool: every other lineup stays as it was.
    let at = (h + i * 7919) % pool.length;
    for (let tries = 0; tries < pool.length && taken.has(pool[at]); tries++) at = (at + 1) % pool.length;
    taken.add(pool[at]);
    return npc(pool[at], level + d, KINDS[(h >>> (i * 3)) % KINDS.length]);
  });
}

/** The people of a night on the ladder or of a small cup: strangers, and real players among them (PC131). `share`: the chance of each. */
export function crowd(s: PlayerSave, tag: string, region: Region, level: number, count: number, avoid: readonly string[] = [], share?: number): MatchPlayer[] {
  const list = strangers(s, tag, region, level, count, avoid);
  const rng = rngOf(s.seed, `real:${tag}`);
  const chance = share ?? (level >= PC_REAL.topFrom ? PC_REAL.top : PC_REAL.ranked);
  const seats = list.map(() => rng.chance(chance));
  if (!seats.some(Boolean)) return list;
  const known = knownNames(s);
  const free = (n: string) => !known.has(n) && !avoid.includes(n);
  const pros = Object.values(s.scene.players).filter((p) => p.id.startsWith("r:") && p.r === region && Math.abs(p.o - level) <= PC_REAL.near && free(p.n)).map((p) => ({ id: p.id, n: p.n, k: p.k as ArchetypeId | undefined }));
  const young = freeReals(s.scene, region, s.clock.s, []).filter((p) => p.full >= level + PC_REAL.room && free(p.name)).map((p) => ({ id: p.id, n: p.name, k: undefined as ArchetypeId | undefined }));
  const pool = pros.length >= 4 ? pros : [...pros, ...young];
  return list.map((x, i) => {
    if (!seats[i] || !pool.length) return x;
    const [who] = pool.splice(rng.int(0, pool.length - 1), 1);
    return { ...npc(who.n, x.o, who.k ?? x.k), real: who.id };
  });
}

/** The names of the scene's lineups that have real players this season, one after another down the list of them. */
export function realTeams(s: PlayerSave, region: Region): string[] {
  const names = looseNames(region, s.seed);
  return rngOf(s.seed, `realTeams:${s.clock.s}`)
    .shuffle(names)
    .slice(0, Math.floor(freeReals(s.scene, region, s.clock.s, []).length / PC_REAL.cup));
}
/** Lineups for a field or a night of scrims, in the order they are asked: more than half with somebody real. */
export function lineups(s: PlayerSave, region: Region, rng: Rng, not: (name: string) => boolean): string[] {
  const names = rng.shuffle(looseNames(region, s.seed).filter((n) => !not(n)));
  const top = new Set(realTeams(s, region));
  const [known, rest] = [names.filter((n) => top.has(n)), names.filter((n) => !top.has(n))];
  const out: string[] = [];
  while (known.length || rest.length) out.push((known.length && (!rest.length || rng.chance(PC_REAL.teams)) ? known : rest).pop()!);
  return out;
}

/**
 * A lineup without a club: the same people under the same name all season, so he meets them again. Many have
 * real players nobody has signed that year; nobody is in two of them.
 */
export function amateurs(s: PlayerSave, name: string, region: Region, level: number): MatchPlayer[] {
  const list = strangers(s, `team:${name}:${s.clock.s}`, region, level, 3);
  const mates = new Set(knownNames(s));
  const pool = freeReals(s.scene, region, s.clock.s, []);
  const at = realTeams(s, region).indexOf(name);
  return list.map((x, i) => {
    const who = at >= 0 && i < PC_REAL.cup ? pool[at * PC_REAL.cup + i] : undefined;
    return who && who.full >= level + PC_REAL.room && !mates.has(who.name) ? { ...npc(who.name, x.o, x.k), real: who.id } : x;
  });
}

/** The three who play for a side of a field. */
export function sidePlayers(s: PlayerSave, side: Side): MatchPlayer[] {
  const org = s.scene.orgs[side.id];
  if (!org) return amateurs(s, side.n, side.r, side.s);
  const list = org.ids.filter((id) => id !== ME).map((id) => s.scene.players[id]).filter(Boolean).sort((a, b) => b.o - a.o);
  const three = list.slice(0, 3).map((p) => npc(p.n, p.o, p.k));
  while (three.length < 3) three.push(npc(side.n, side.s, "allround"));
  return three;
}

export const sideFrom = (side: Side, players: MatchPlayer[]): MatchSide => ({ id: side.id, n: side.n, s: side.s, st: side.st, ...(side.real ? { real: 1 as const } : {}), players });

/** His team as it takes the pitch: himself first. */
export function ourSide(s: PlayerSave): MatchSide {
  const mates = matesOf(s);
  const two = (s.team?.kind === "org" && mates.length > 2 ? [...mates].sort((a, b) => b.o - a.o).slice(0, 2) : mates).map((p) => npc(p.n, p.o, p.k));
  while (two.length < 2) two.push(npc("?", 50, "allround"));
  return sideFrom(mySide(s), [meAsPlayer(s), ...two]);
}

/** Two people under one name: the pair of a 2v2 cup. */
const AND = " + ";
export const pairName = (a: string, b: string): string => `${a}${AND}${b}`;
/** The people of a side of a 1v1 or 2v2 cup: they are its name. */
function peopleOf(s: PlayerSave, side: Side): MatchPlayer[] {
  const names = side.n.split(AND);
  return names.map((n, i) => npc(n, side.s + (names.length > 1 ? (i ? -0.8 : 0.8) : 0), KINDS[deriveSeed(s.seed, `duel:${n}`) % KINDS.length]));
}

/** `small`: his side of a 1v1 or 2v2 cup, where a side is the people in it. */
export function startSeries(s: PlayerSave, opp: Side, key: string, bo: number, round: EventRound["k"], roundNo: number, small?: Side): SeriesState {
  const friend = small?.id.startsWith("duo:") ? s.scene.players[s.friend?.id ?? ""] : undefined;
  const series: SeriesState = {
    key,
    bo,
    round,
    roundNo,
    sides: small ? [sideFrom(small, [meAsPlayer(s), ...(friend ? [npc(friend.n, friend.o, friend.k)] : [])]), sideFrom(opp, peopleOf(s, opp))] : [ourSide(s), sideFrom(opp, sidePlayers(s, opp))],
    wins: [0, 0],
    games: [],
    plan: small && !friend ? { ...s.plan.call, prio: "solo" } : { ...s.plan.call },
    read: s.staff.includes("analyst") || gearLevel(s, "screen2") >= 1 || s.log.some((b) => b.p === "replay"),
    tip: { ...NATURAL },
  };
  series.tip = coachTip(s, series);
  return series;
}

// ---- the edge of a plan -----------------------------------------------------

export interface MatchCtx {
  seed: number;
  attrs: Attrs;
  ovr: number;
  traits: readonly TraitId[];
  mechs: readonly { id: MechId; level: number; serves: PriorityId }[];
  sign: MechId | null;
  arch: ArchetypeId | null;
  lan: boolean;
  playoff: boolean;
  /** The series so far, for the moments his traits love. */
  wins: readonly [number, number];
  need: number;
}

export const levelOfMech = (points: number, cost: number): number => Math.min(PC_MECH.levels, Math.floor(points / cost + 1e-6));

export function ctxOf(s: PlayerSave, series?: SeriesState): MatchCtx {
  return {
    seed: s.seed,
    attrs: s.me.attrs,
    ovr: overallOf(s.me.attrs),
    traits: s.me.traits,
    mechs: MECHS.map((d) => ({ id: d.id, serves: d.serves, level: levelOfMech(s.me.mechs[d.id] ?? 0, d.cost) })).filter((m) => m.level > 0),
    sign: s.me.sign,
    arch: s.me.archetype,
    lan: s.event?.lan ?? false,
    playoff: series ? series.round !== "swiss" : false,
    wins: series?.wins ?? [0, 0],
    need: series ? Math.ceil(series.bo / 2) : 99,
  };
}

/** How well the player's own hands suit a priority. */
export function fitOf(ctx: Pick<MatchCtx, "attrs" | "ovr">, prio: PriorityId): number {
  if (prio === "natural") return M.natural * Math.max(...PRIORITIES.filter((p) => p !== "natural").map((p) => fitOf(ctx, p)));
  const [a, b] = M.uses[prio];
  return clampN(((ctx.attrs[a] + ctx.attrs[b]) / 2 - ctx.ovr) * M.fit, -M.fitMax, M.fitMax);
}

export function mechEdge(ctx: Pick<MatchCtx, "mechs" | "sign">, prio: PriorityId): number {
  const serves = (m: { serves: PriorityId }) => PLAY_OF[m.serves] === PLAY_OF[prio];
  const serving = ctx.mechs.filter(serves).map((m) => m.level);
  const best = serving.length ? Math.max(...serving) : 0;
  const all = ctx.mechs.reduce((sum, m) => sum + m.level, 0);
  const sign = ctx.mechs.find((m) => m.id === ctx.sign);
  return best * M.mech.match + all * M.mech.other + (sign ? (serves(sign) ? 1 : 0.4) * M.mech.sign * (sign.level - PC_MECH.signature + 1) : 0);
}

/** On a wheel where each beats the next: 1, -1, or 0 against its own kind. */
const wheel = <T>(ids: readonly T[], a: T, b: T): -1 | 0 | 1 => (a === b ? 0 : ids[(ids.indexOf(a) + 1) % ids.length] === b ? 1 : -1);
const worth = (w: -1 | 0 | 1, v: { beats: number; loses: number }) => (w > 0 ? v.beats : w < 0 ? v.loses : 0);
/** What a style of play and a play are worth against a team's (the manager career's two triangles). */
export const stanceVs = (st: StyleId, stance: StanceId): number => worth(wheel(STANCES, stance, STYLE_AXES[st].stance), M.stanceVs);
export function playVs(st: StyleId, prio: PriorityId): number {
  const play = PLAY_OF[prio];
  return play ? worth(wheel(PLAY_IDS, play, STYLE_AXES[st].play), M.playVs) : 0;
}

type Hands = Pick<MatchCtx, "attrs" | "ovr" | "mechs" | "sign" | "arch">;
/** The three plays by what his hands and his mechanics are worth in them, best first. Level, his own style decides. */
function playsFor(ctx: Hands): { id: PlayId; v: number }[] {
  const own = ctx.arch ? M.archPlay[ctx.arch] : null;
  return PLAY_IDS.map((id) => ({ id, v: M.edge * fitOf(ctx, id) + mechEdge(ctx, id) + (id === own ? M.suits.own : 0) })).sort((a, b) => b.v - a.v);
}
export const bestPlay = (ctx: Hands): PlayId => playsFor(ctx)[0].id;
/** The play that is clearly his, or none: an all-round player has no favourite until he makes one. */
export function suitsPlay(ctx: Hands): PlayId | null {
  const [a, b] = playsFor(ctx);
  return a.v - b.v >= M.suits.clear ? a.id : null;
}

/** What a plan is worth against a style, in strength. */
export function planEdge(ctx: MatchCtx, st: StyleId | null, plan: Gameplan): number {
  const met = st ? stanceVs(st, plan.stance) + playVs(st, plan.prio) : 0;
  const vs = met < 0 && ctx.traits.includes("adaptable") ? met * TRAIT_FX.adaptable : met;
  return M.edge * (vs + fitOf(ctx, plan.prio)) + mechEdge(ctx, plan.prio);
}

function bestCall(ctx: MatchCtx, st: StyleId | null): Gameplan {
  const stance = st ? [...STANCES].sort((a, b) => stanceVs(st, b) - stanceVs(st, a))[0] : "balanced";
  const prio = [...PLAY_IDS].sort((a, b) => planEdge(ctx, st, { stance, prio: b }) - planEdge(ctx, st, { stance, prio: a }))[0];
  return { stance, prio };
}

/** What the coach asks of him in the next game: right about the style once it is read, a guess before. */
export function coachTip(s: PlayerSave, series: SeriesState): Gameplan {
  const ctx = ctxOf(s, series);
  const st = series.sides[1].st;
  if (series.read) return bestCall(ctx, st);
  return bestCall(ctx, rngOf(s.seed, `tip:${series.key}`).chance(M.coachRight) ? st : null);
}

function momentEdge(ctx: MatchCtx, no: number): number {
  const has = (t: TraitId) => ctx.traits.includes(t);
  let v = 0;
  if (has("quickStart") && no === 1) v += TRAIT_FX.quickStart;
  if (has("closer") && ctx.wins[0] === ctx.need - 1 && ctx.wins[1] === ctx.need - 1) v += TRAIT_FX.closer;
  if (has("comeback") && ctx.wins[0] < ctx.wins[1]) v += TRAIT_FX.comeback;
  if (has("bigGame") && ctx.playoff) v += TRAIT_FX.bigGame;
  if (has("lanHeart") && ctx.lan) v += TRAIT_FX.lanHeart;
  return v;
}

// ---- a game -----------------------------------------------------------------

const PLAIN = { ...M, first: 1, goalGap: 0, level: null };
/** The numbers a game of this many a side is played by: a 1v1 and a 2v2 have their own (`PC_MATCH.duel`, `duo`). */
export const paceOf = (size: number) => (size === 1 ? { ...M, ...M.duel } : size === 2 ? { ...PLAIN, ...M.duo } : PLAIN);
type Pace = ReturnType<typeof paceOf>;
/** How far up the levels the two sides are, for the pace of a 1v1. */
const levelUp = (P: Pace, a: number, b: number): number => (P.level ? clampN((a + b) / 2 - P.level.from, 0, P.level.top - P.level.from) * P.level.per : 0);

interface Live {
  tick: number;
  score: [number, number];
  mom: number;
  ot: boolean;
  over: boolean;
  events: MatchEvent[];
  box: [BoxRow[], BoxRow[]];
}

const SHARE: Record<PriorityId, number> = { natural: 1, finish: 1.35, solo: 1.3, passing: 0.8, demos: 0.85, boost: 1, cover: 0.6 };
const weight = (x: number) => Math.pow(Math.max(20, x) / 70, 3);

function pickMech(ctx: MatchCtx, rng: Rng, kinds: readonly PriorityId[]): MechId | undefined {
  const own = ctx.mechs.filter((m) => kinds.includes(m.serves));
  if (!own.length) return undefined;
  const m = own.find((x) => x.id === ctx.sign && rng.chance(0.6)) ?? rng.pick(own);
  return rng.chance(0.2 + m.level * 0.14) ? m.id : undefined;
}

/** The whole game. `sides[0].players[0]` is the user; the strengths of the sides carry everything but his plan. */
export function playGame(sides: readonly [MatchSide, MatchSide], ctx: MatchCtx, plan: Gameplan, key: string, no: number): GameLine {
  const n = sides[0].players.length;
  const idx = sides[0].players.map((_, i) => i);
  const g: Live = { tick: 0, score: [0, 0], mom: 0, ot: false, over: false, events: [], box: [idx.map(emptyRow), idx.map(emptyRow)] };
  const [us, them] = sides;
  const base = us.s - them.s + planEdge(ctx, them.st, plan) + momentEdge(ctx, no);
  const nerve = (us.players[0].clu - us.players[0].o) * 0.05 + (ctx.traits.includes("iceVeins") ? TRAIT_FX.iceVeins : 0);
  const P = paceOf(n);
  const late = P.ticks - 60 / P.tickSeconds;
  while (!g.over) tick(g, rngOf(ctx.seed, `t:${key}:${no}:${g.tick}`), base + (g.tick >= late ? nerve : 0), sides, ctx, plan, n, idx, P);
  return { score: g.score, ot: g.ot, box: g.box, prio: plan.prio, stance: plan.stance, ev: g.events, rating: ratingOf(g.box[0][0], g.score[1], g.score[0] > g.score[1], n) };
}

function tick(g: Live, rng: Rng, d: number, sides: readonly [MatchSide, MatchSide], ctx: MatchCtx, plan: Gameplan, n: number, idx: readonly number[], P: Pace): void {
  const [us, them] = sides;
  const stance = M.stance[plan.stance];
  const t = g.tick * P.tickSeconds + rng.int(2, P.tickSeconds - 2);
  const last = P.goalGap ? g.events.findLast((e) => e.k === "goal") : undefined;
  const push = (e: Omit<MatchEvent, "t">) => g.events.push({ t: last && e.k === "goal" ? Math.max(t, last.t + P.goalGap) : t, ...e });
  const attack = rng.chance(clampN(0.5 + d * P.tiltAttack + g.mom * P.momentum.attack, 0.1, 0.9));
  const shot = rng.chance((P.shot + levelUp(P, us.s, them.s)) * (attack ? stance.own : stance.opp) * (g.ot ? P.overtime.shot : g.tick ? 1 : P.first));
  const calm = g.ot ? P.overtime.goal : 1;
  const others = (i: number) => idx.filter((x) => x !== i);
  let swing: number = (attack ? 1 : -1) * P.momentum.swing * rng.next();

  if (shot && attack) {
    const who = rng.weightedPick([...idx], (i) => weight(us.players[i].off) * (i === 0 ? stance.share * SHARE[plan.prio] : 1));
    let goal = P.goal * calm + d * P.tiltGoal + (us.players[who].off - us.s) * 0.0022;
    if (who === 0) goal += (plan.prio === "finish" ? 0.02 : 0) + (plan.stance === "attack" ? 0.01 : 0);
    g.box[0][who][BOX.shots] += 1;
    if (rng.chance(clampN(goal, 0.06, 0.72))) {
      g.score[0] += 1;
      g.box[0][who][BOX.goals] += 1;
      const e: Omit<MatchEvent, "t"> = { k: "goal", s: 0, p: who };
      if (n > 1 && rng.chance(who === 0 && plan.prio === "solo" ? 0.4 : 0.74)) {
        const a = rng.weightedPick(others(who), (i) => weight(us.players[i].exp) * (i === 0 && plan.prio === "passing" ? 2.1 : 1));
        g.box[0][a][BOX.assists] += 1;
        e.a = a;
      }
      const m = who === 0 ? pickMech(ctx, rng, ["solo", "finish"]) : e.a === 0 ? pickMech(ctx, rng, ["passing"]) : undefined;
      if (m) e.m = m;
      push(e);
      swing = P.momentum.goal;
    } else denied(g, push, rng, 1, them.players, who, P.save);
  } else if (shot) {
    const who = rng.weightedPick([...idx], (i) => weight(them.players[i].off));
    const goal = P.goal * calm - d * P.tiltGoal + (them.players[who].off - them.s) * 0.0022;
    g.box[1][who][BOX.shots] += 1;
    if (rng.chance(clampN(goal, 0.06, 0.72))) {
      g.score[1] += 1;
      g.box[1][who][BOX.goals] += 1;
      const e: Omit<MatchEvent, "t"> = { k: "goal", s: 1, p: who };
      if (n > 1 && rng.chance(0.72)) {
        const a = rng.pick(others(who));
        g.box[1][a][BOX.assists] += 1;
        e.a = a;
      }
      push(e);
      swing = -P.momentum.goal;
    } else {
      const mine = (plan.prio === "cover" ? 1.9 : 1) * (plan.stance === "defend" ? 1.35 : plan.stance === "attack" ? 0.75 : 1);
      if (denied(g, push, rng, 0, us.players, who, P.save, mine)) {
        const id = pickMech(ctx, rng, ["cover"]);
        if (id) g.events[g.events.length - 1].m = id;
      }
    }
  } else {
    const x = rng.next();
    const mine = rng.chance(clampN(0.5 + d * 0.01, 0.2, 0.8));
    const mate = () => (n > 1 ? rng.int(1, n - 1) : 0);
    if (x < 0.2) {
      const s = mine ? 0 : 1;
      const who = s === 0 ? (rng.chance(plan.prio === "demos" ? 0.72 : 0.25) ? 0 : mate()) : rng.int(0, n - 1);
      g.box[s][who][BOX.demos] += 1;
      const m = s === 0 && who === 0 ? pickMech(ctx, rng, ["demos"]) : undefined;
      push({ k: "demo", s, p: who, a: rng.int(0, n - 1), ...(m ? { m } : {}) });
      swing = (s === 0 ? 1 : -1) * P.momentum.swing;
    } else if (x < 0.48) {
      const s = mine ? 0 : 1;
      const who = s === 0 ? (rng.chance(plan.prio === "boost" ? 0.75 : 0.3) ? 0 : mate()) : rng.int(0, n - 1);
      g.box[s][who][BOX.steals] += 1;
      const m = s === 0 && who === 0 ? pickMech(ctx, rng, ["boost"]) : undefined;
      push({ k: "steal", s, p: who, ...(m ? { m } : {}) });
      swing = (s === 0 ? 1 : -1) * P.momentum.swing * 0.8;
    } else push({ k: "mid", s: attack ? 0 : 1, p: rng.int(0, n - 1) });
  }

  g.mom = clampN(g.mom * P.momentum.pull + swing, -1, 1);
  g.tick += 1;
  if (g.ot) {
    if (g.score[0] !== g.score[1]) g.over = true;
    else if (g.tick >= P.ticks + P.overtimeMax) {
      const s = d >= 0 ? 0 : 1;
      g.score[s] += 1;
      g.box[s][0][BOX.goals] += 1;
      g.box[s][0][BOX.shots] += 1;
      g.events.push({ t: g.tick * P.tickSeconds - 2, k: "goal", s, p: 0 });
      g.over = true;
    }
  } else if (g.tick >= P.ticks) {
    if (g.score[0] !== g.score[1]) g.over = true;
    else g.ot = true;
  }
}

/** A shot that did not go in; true when the user is the one who stopped it. */
function denied(g: Live, push: (e: Omit<MatchEvent, "t">) => void, rng: Rng, by: 0 | 1, keepers: readonly MatchPlayer[], shooter: number, saved: number, mine = 1): boolean {
  const x = rng.next();
  if (x < 0.2) {
    push({ k: "shot", s: by === 0 ? 1 : 0, p: shooter });
    return false;
  }
  const who = rng.weightedPick(keepers.map((_, i) => i), (i) => weight(keepers[i].def) * (i === 0 && by === 0 ? mine : 1));
  const save = x < 0.2 + saved;
  g.box[by][who][save ? BOX.saves : BOX.stops] += 1;
  push({ k: save ? "save" : "stop", s: by, p: who, a: shooter });
  return by === 0 && who === 0;
}

/** What everybody has done by `now`, told from the plays: whole at the whistle, it is the box of the game. */
export function boxAt(line: GameLine, now: number): GameLine["box"] {
  const box = line.box.map((rows) => rows.map(() => [0, 0, 0, 0, 0, 0, 0])) as GameLine["box"];
  const add = (s: number, p: number, k: keyof typeof BOX) => void (box[s][p][BOX[k]] += 1);
  for (const e of line.ev) {
    if (e.t > now) continue;
    if (e.k === "goal") {
      add(e.s, e.p, "goals");
      add(e.s, e.p, "shots");
      if (e.a !== undefined) add(e.s, e.a, "assists");
    } else if (e.k === "shot") add(e.s, e.p, "shots");
    else if (e.k === "save" || e.k === "stop") {
      add(e.s, e.p, e.k === "save" ? "saves" : "stops");
      add(e.s === 0 ? 1 : 0, e.a!, "shots");
    } else if (e.k === "demo") add(e.s, e.p, "demos");
    else if (e.k === "steal") add(e.s, e.p, "steals");
  }
  return box;
}

/** The fewer they are the more each one does, so each thing counts for less; a goal let in too, where there are more of them. */
const CROWD = { 1: { did: 0.28, conceded: 0.54 }, 2: { did: 0.56, conceded: 0.74 }, 3: { did: 1, conceded: 1 } } as Record<number, { did: number; conceded: number }>;

/** 0 to 10 from what a player did in a game. */
export function ratingOf(row: BoxRow, conceded: number, won: boolean, n = 3): number {
  const r = M.rating;
  const did =
    row[BOX.goals] * r.goal +
    row[BOX.assists] * r.assist +
    row[BOX.saves] * r.save +
    Math.max(0, row[BOX.shots] - row[BOX.goals]) * r.shot +
    row[BOX.demos] * r.demo +
    row[BOX.stops] * r.stop +
    row[BOX.steals] * r.steal;
  return round2(clampN(r.base + did * CROWD[n].did + conceded * CROWD[n].conceded * r.conceded + (won ? r.win : r.loss), 2, 10));
}

/** The player of the game: the best rating on the pitch, a winner's by a nose. */
export function gameMvp(line: Pick<GameLine, "score" | "box">): { side: 0 | 1; p: number } {
  let best = { side: 0 as 0 | 1, p: 0, v: -1 };
  for (const side of [0, 1] as const)
    line.box[side].forEach((row, p) => {
      const won = line.score[side] > line.score[side === 0 ? 1 : 0];
      const v = ratingOf(row, line.score[side === 0 ? 1 : 0], won, line.box[side].length) + (won ? 0.2 : 0);
      if (v > best.v) best = { side, p, v };
    });
  return { side: best.side, p: best.p };
}

/** What of a game to train next: where he fell short of what his role is asked. */
export function nextFocus(box: BoxRow, games: number, conceded: number): keyof Attrs {
  const per = (i: number) => box[i] / Math.max(1, games);
  const list: [keyof Attrs, number][] = [
    ["offense", per(BOX.shots) > 1.6 ? (per(BOX.goals) / per(BOX.shots)) * 2.4 : per(BOX.shots) * 0.7],
    ["defense", (per(BOX.saves) + per(BOX.stops)) * 0.55 + Math.max(0, 1.4 - conceded / Math.max(1, games)) * 0.25],
    ["experience", per(BOX.assists) * 1.1 + 0.2],
    ["consistency", per(BOX.steals) * 0.9 + 0.3],
  ];
  return list.sort((a, b) => a[1] - b[1])[0][0];
}

export const seriesOver = (x: SeriesState): boolean => Math.max(...x.wins) >= Math.ceil(x.bo / 2);

/** Resolve the next game of the series on his plan and book it. The opponent's style is known from here on. */
export function playSeriesGame(s: PlayerSave): GameLine | null {
  const x = s.series;
  if (!x || seriesOver(x)) return null;
  const line = playGame(x.sides, ctxOf(s, x), x.plan, x.key, x.games.length + 1);
  // The coach's way or his own.
  if (s.team?.kind === "org") s.team.trust = clampN(s.team.trust + (x.plan.prio === x.tip.prio ? M.coachTrust.yes : M.coachTrust.no) / 2, 0, 100);
  x.games.push(line);
  x.wins[line.score[0] > line.score[1] ? 0 : 1] += 1;
  x.read = true;
  x.tip = coachTip(s, x);
  return line;
}

/** Finish the open series with nobody at the wheel: what the coach asks, or his own plan where there is none. */
export function playSeriesAuto(s: PlayerSave, coach = true): void {
  while (s.series && !seriesOver(s.series)) {
    if (coach && hasCoach(s)) s.series.plan = { ...s.series.tip };
    playSeriesGame(s);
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

