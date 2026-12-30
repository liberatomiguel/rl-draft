/**
 * Player Career: games in a row outside the events. A ranked night, the team's
 * scrims and a day with a club all run here, game by game when he watches and
 * at once when the routine plays them, on the same seeds (PC29). Pure.
 */

import { noteClip } from "./clip";
import { PC_FORM, PC_FRIEND, PC_GROWTH as G, PC_RANKED as R, PC_SCOUT, PC_STORY_GAME as SG, PC_TEAM as T, PC_TRIAL, QUEUES, QUEUE_SIZE, STATS, TEAM_FOCUS, TRAIT_FX, type QueueId, type TeamFocus } from "@/config/playerCareer";
import { looseNames } from "./names";
import type { BlockDone, BlockLog, BoxRow, MatchPlayer, MatchSide, PlayerSave, SessionState } from "./types";
import { ageAt, seasonYearOf } from "./calendar";
import { friendOf, trialStyle } from "./early";
import { learn, overallOf } from "./growth";
import { addFans, addRep, count, gearStep, structure } from "./life";
import { BOX, amateurs, crowd, ctxOf, lineups, meAsPlayer, npc, ourSide, playGame, sidePlayers, strangers } from "./match";
import { news } from "./news";
import { withMentor } from "./programs";
import { clampN, rngOf, round2 } from "./rand";
import { addTrail, afterGame, bookRanked, ladderEdge, levelAt, lobbyMmr, lobbyOf, queueShare, rankedXp, peakRank, rankIndexOf, teamRating } from "./ranked";
import { note } from "./records";
import { freeReals, orgStrength } from "./scene";
import { matesOf, mix, moveForm } from "./team";

const mean = (l: readonly number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);
const slot = (s: PlayerSave) => `${s.clock.s}:${s.clock.w}:${s.clock.step}`;

export interface SessionOpts {
  q?: QueueId;
  also?: readonly QueueId[];
  up?: boolean;
  org?: string;
  story?: SessionState["story"];
}

/** An empty night: its key is its seed. */
export function newSession(s: PlayerSave, kind: SessionState["kind"], opts: SessionOpts = {}): SessionState {
  const q = kind === "story" ? opts.story!.g.q : kind === "ranked" ? (opts.q ?? "3v3") : kind === "friend" ? "2v2" : "3v3";
  const also = kind === "ranked" ? (opts.also ?? []).filter((x) => x !== q) : [];
  const x: SessionState = {
    kind,
    key: `${kind}:${slot(s)}`,
    q,
    ...(also.length ? { also } : {}),
    total: kind === "ranked" ? R.full : kind === "tryout" ? PC_SCOUT.games : kind === "friend" ? 1 : kind === "story" ? opts.story!.g.bo : kind === "trial" ? PC_TRIAL.games : T.scrims,
    plan: { ...s.plan.call },
    games: [],
    ...(opts.up ? { up: true as const } : {}),
    ...(opts.org ? { org: opts.org } : {}),
    ...(opts.story ? { story: opts.story } : {}),
  };
  if (kind === "friend") x.key = goodOpening(s, x);
  return x;
}

/** The first game of a career is always won (PC95), and the one of many worth telling: close, with a hand of his in it. */
function goodOpening(s: PlayerSave, x: SessionState): string {
  // Over any sum of the rest: a win beats every loss, however it was played.
  const won = 100;
  let best = { key: x.key, v: -Infinity };
  for (let i = 0; (i < PC_FRIEND.draws && best.v < won + 4) || (best.v < won - 10 && i < PC_FRIEND.drawsMax); i++) {
    const key = `${x.key}:${i}`;
    const { score, box, ot } = playGame(nextSides(s, { ...x, key }), { ...ctxOf(s), wins: [0, 0], need: 99 }, x.plan, key, 1);
    const [a, b] = score;
    const mine = box[0][0];
    const v = (a > b ? won : 0) + (Math.abs(a - b) === 1 ? 1 : a - b > 2 || b - a > 2 ? -2 : 0) + (mine[BOX.goals] > 0 ? 2 : 0) + (mine[BOX.assists] > 0 || mine[BOX.saves] > 0 ? 0.5 : 0) + (a + b >= 3 && a + b <= 6 ? 1 : 0) - (ot ? 0.5 : 0);
    if (v > best.v) best = { key, v };
  }
  return best.key;
}

const side = (n: string, s: number, players: MatchSide["players"], seedStyle: MatchSide["st"] = "passing"): MatchSide => ({ id: n, n, s: round2(s), st: seedStyle, players });
const STYLE_OF = ["pressure", "counter", "passing", "physical", "solo"] as const;

/** The queue game `no` of the night comes from: the one that found players first, never the same one all night. */
export function queueAt(s: PlayerSave, x: Pick<SessionState, "q" | "also" | "key">, no: number): QueueId {
  if (!x.also?.length) return x.q;
  const all = [x.q, ...x.also];
  // Each round goes through all of them, in an order of its own.
  return rngOf(s.seed, `queue:${x.key}:${Math.floor((no - 1) / all.length)}`).shuffle(all)[(no - 1) % all.length];
}

/** Who plays the next game. In ranked the mates stay for the night; the opponents change every game. */
export function nextSides(s: PlayerSave, x: SessionState): [MatchSide, MatchSide] {
  const no = x.games.length + 1;
  const rng = rngOf(s.seed, `sides:${x.key}:${no}`);
  const style = rng.pick(STYLE_OF);
  if (x.kind === "ranked") {
    const q = queueAt(s, x, no);
    const size = QUEUE_SIZE[q];
    const level = levelAt(q, s.me.q[q].mmr);
    // Around his rank, not always on it.
    const theirs = levelAt(q, lobbyMmr(q, s.me.q[q].mmr, lobbyOf(s, x.key, no)));
    const mates = crowd(s, `mates:${x.key}${x.also ? `:${q}` : ""}`, s.me.region, level, size - 1);
    const names = mates.map((m) => m.n);
    const opp = crowd(s, `opp:${x.key}:${no}`, s.me.region, theirs, size, names);
    const first = s.known.act.includes("ranked") ? 0 : R.firstNight;
    return [side("", level + ladderEdge(s, q) + first, [meAsPlayer(s), ...mates]), side("", theirs, opp, style)];
  }
  if (x.kind === "friend") {
    const him = friendOf(s);
    const me = meAsPlayer(s);
    const us = him ? [me, npc(him.n, him.o, him.k)] : [me, ...strangers(s, `mates:${x.key}`, s.me.region, me.o, 1)];
    const str = mix(us.map((p) => p.o));
    return [side("", str, us), side("", str, strangers(s, `opp:${x.key}`, s.me.region, str, 2, us.map((p) => p.n)), style)];
  }
  if (x.kind === "story" && x.story) return storySides(s, x, x.story, style);
  if (x.kind === "trial" && s.invite) {
    const { team, mates } = s.invite;
    const us = [meAsPlayer(s), ...mates.map((p) => npc(p.n, p.o, p.k))];
    const str = mix(us.map((p) => p.o));
    const names = playerTeams(s, team);
    return [side(team, str, us, trialStyle(s, team)), side(names[(no * 7) % names.length], str, strangers(s, `trial:${x.key}:${no}`, s.me.region, str, 3), style)];
  }
  if (x.kind === "tryout") {
    const org = s.scene.orgs[x.org!];
    const str = orgStrength(s.scene, org, overallOf(s.me.attrs));
    const list = sidePlayers(s, { id: org.ref, n: org.n, r: org.r, s: str, st: org.st });
    const me = meAsPlayer(s);
    // The three regulars against him, a friend of the house and one more hopeful.
    const us = strangers(s, `try:${x.key}`, org.r, str - 1.5, 2, list.map((p) => p.n));
    const mine = me.o * 0.5 + (str - 1.5) * 0.5;
    return [{ ...side("B", mine, [me, ...us]) }, { ...side(org.n, str, list, org.st), id: org.ref, ...(org.real ? { real: 1 as const } : {}) }];
  }
  const us = ourSide(s);
  const gap = T.scrimGap[x.up ? "up" : "even"] + rng.range(-1.5, 1.5);
  const near = Object.values(s.scene.orgs)
    .filter((o) => o.r === s.team!.region && o.ref !== s.team!.org)
    .map((o) => ({ o, d: Math.abs(orgStrength(s.scene, o) - (us.s + gap)) }))
    .sort((a, b) => a.d - b.d || a.o.ref.localeCompare(b.o.ref));
  // A real opponent of the level when there is one; another lineup of the region otherwise.
  if (near.length && near[0].d < 3) {
    const org = near[rng.int(0, Math.min(2, near.filter((n) => n.d < 3).length - 1))].o;
    const str = us.s + gap;
    return [us, { id: org.ref, n: org.n, s: round2(str), st: org.st, ...(org.real ? { real: 1 as const } : {}), players: sidePlayers(s, { id: org.ref, n: org.n, r: org.r, s: str, st: org.st }) }];
  }
  // The lineups of the scene, the same ones he meets at the cups.
  const name = lineups(s, s.team!.region, rng, (n) => n === s.team!.name || n === s.friend?.team)[0];
  return [us, side(name, us.s + gap, amateurs(s, name, s.team!.region, us.s + gap), style)];
}

/** The two sides of a game inside an event (PC134). The people he knows play at their level; the rest are around his. */
function storySides(s: PlayerSave, x: SessionState, { g, p }: NonNullable<SessionState["story"]>, style: MatchSide["st"]): [MatchSide, MatchSide] {
  const me = meAsPlayer(s);
  const size = QUEUE_SIZE[g.q];
  const known = (who: string): MatchPlayer | null => {
    const at = who === "friend" ? friendOf(s) : who === "rival" ? s.scene.players[s.rival.id] : who === "mate" ? (matesOf(s).find((m) => m.n === p.mate) ?? null) : who === "pro" ? Object.values(s.scene.players).find((m) => m.n === p.pro) : null;
    if (!at) return null;
    return { ...npc(at.n, who === "pro" ? Math.min(at.o, me.o + SG.proMost) : at.o, at.k), ...(at.id.startsWith("r:") ? { real: at.id } : {}) };
  };
  const club = Object.values(s.scene.orgs).find((o) => o.n === p.club);
  const clubSide = (o: NonNullable<typeof club>, str: number) => sidePlayers(s, { id: o.ref, n: o.n, r: o.r, s: str, st: o.st });
  const named = (n: string, str: number, players: MatchPlayer[], st?: MatchSide["st"]): MatchSide => side(size === 1 ? players[0].n : n, str, players, st);

  // His own side.
  let us: MatchPlayer[] = [me];
  if (g.with === "club" && club) us = [me, ...clubSide(club, orgStrength(s.scene, club)).slice(0, size - 1)];
  else if (g.with === "team") us.push(...matesOf(s).slice(0, size - 1).map((m) => ({ ...npc(m.n, m.o, m.k), ...(m.id.startsWith("r:") ? { real: m.id } : {}) })));
  else if (g.with && known(g.with)) us.push(known(g.with)!);
  if (us.length < size) us.push(...strangers(s, `mates:${x.key}`, s.me.region, me.o, size - us.length, us.map((m) => m.n)));
  const ours = mix(us.map((m) => m.o));

  // The other one.
  const him = known(g.vs);
  if (him) return [named("", ours, us), named("", him.o, [him, ...strangers(s, `opp:${x.key}`, s.me.region, him.o, size - 1, us.map((m) => m.n))], style)];
  if (g.vs === "club") {
    const other = Object.values(s.scene.orgs)
      .filter((o) => o !== club && o.r === (club?.r ?? s.me.region))
      .sort((a, b) => Math.abs(orgStrength(s.scene, a) - ours) - Math.abs(orgStrength(s.scene, b) - ours) || a.ref.localeCompare(b.ref))[0];
    if (other) {
      const str = orgStrength(s.scene, other);
      return [{ ...named(club?.n ?? "", ours, us), ...(club ? { id: club.ref, ...(club.real ? { real: 1 as const } : {}) } : {}) }, { ...named(other.n, str, clubSide(other, str), other.st), id: other.ref, ...(other.real ? { real: 1 as const } : {}) }];
    }
  }
  if (g.vs === "top" && club) {
    const str = orgStrength(s.scene, club);
    return [named(s.team?.name ?? "", ours, us), { ...named(club.n, str, clubSide(club, str), club.st), id: club.ref, ...(club.real ? { real: 1 as const } : {}) }];
  }
  const off = SG[g.vs as keyof typeof SG] ?? 0;
  const str = Math.max(35, ours + off);
  const them = strangers(s, `opp:${x.key}`, s.me.region, str, size, us.map((m) => m.n));
  if (g.vs === "bot") them[0].n = "Bot";
  return [named("", ours, us), named("", str, them, style)];
}

const playerTeams = (s: PlayerSave, not: string) => looseNames(s.me.region, s.seed).filter((n) => n !== not && n !== s.friend?.team);

/** The next game of the night, when a win takes him to a rank he has never had: once a night it is worth the stage (PC84). */
export function bigGame(s: PlayerSave): { q: QueueId; rank: number } | null {
  const x = s.session;
  if (!x || x.kind !== "ranked" || x.staged || x.games.length >= x.total) return null;
  const no = x.games.length + 1;
  const q = queueAt(s, x, no);
  const rank = rankIndexOf(q, afterGame(s, q, true, lobbyOf(s, x.key, no)));
  return rank > Math.max(peakRank(s), s.sessionFrom?.peak ?? 0) ? { q, rank } : null;
}

/** Resolve the next game on his plan and book it. `alone`: see `bookRanked`. */
export function playNext(s: PlayerSave, x: SessionState, alone = false): void {
  if (x.games.length >= x.total) return;
  const sides = nextSides(s, x);
  const no = x.games.length + 1;
  const line = playGame(sides, { ...ctxOf(s), wins: [0, 0], need: 99 }, x.plan, x.key, no);
  const won = line.score[0] > line.score[1];
  if (x.kind === "story") {
    // A best of three ends when somebody has two.
    const wins = x.games.filter((g) => g.line.score[0] > g.line.score[1]).length + (won ? 1 : 0);
    const need = Math.ceil((x.story?.g.bo ?? 1) / 2);
    if (wins >= need || no - wins >= need) x.total = no;
  }
  x.games.push({ sides, line, ...(x.kind === "ranked" ? { mmr: bookRanked(s, queueAt(s, x, no), won, lobbyOf(s, x.key, no), alone), ...(x.also ? { q: queueAt(s, x, no) } : {}) } : {}) });
}

/** What ranked teaches: `blocks` whole nights of it. */
export function learnRanked(s: PlayerSave, q: QueueId, blocks: number, into: BlockLog["g"]): void {
  const mult = blocks * G.ranked * rankedXp(s, q) * structure(s, gearStep(s, "net"));
  for (const k of STATS) learn(s, k, mult * queueShare(q, k) * withMentor(s, k), into);
}

/** A rank counts once, the first time he gets there in any queue. `before`: his highest rank then. Returns the people it brought. */
export function noteRank(s: PlayerSave, q: QueueId, before: number): number {
  const top = peakRank(s);
  if (top <= before) return 0;
  addRep(s, top * R.rankRep);
  news(s, "rank", { rank: top, q });
  return addFans(s, R.rankFans[top] ?? 0);
}

/** The MMR of the three queues now. */
export const mmrNow = (s: PlayerSave): Record<QueueId, number> => Object.fromEntries(QUEUES.map((q) => [q, s.me.q[q].mmr])) as Record<QueueId, number>;

/** What a session leaves: the block of the week, and the numbers for its report. */
export function settleSession(s: PlayerSave, x: SessionState, peakBefore: number, mmrBefore: Record<QueueId, number>): { log: BlockLog; done: Pick<BlockDone, "games" | "rating" | "box" | "org" | "won"> } {
  const n = x.games.length;
  const wins = x.games.filter((g) => g.line.score[0] > g.line.score[1]).length;
  const rating = round2(mean(x.games.map((g) => g.line.rating)));
  const box = [0, 0, 0, 0, 0, 0, 0] as BoxRow;
  for (const g of x.games) g.line.box[0][0].forEach((v, i) => (box[i] += v));
  noteClip(s, x.games.map((g) => ({ line: g.line, at: x.kind === "ranked" ? { q: g.q ?? x.q } : { ...(g.sides[0].n ? { us: g.sides[0].n } : {}), ...(g.sides[1].n ? { foe: g.sides[1].n } : {}) } })));
  const log: BlockLog = { a: x.kind === "scrim" ? "scrim" : "ranked", g: {}, energy: 0, mood: 0, games: n, wins };
  const done = { games: x.games.map((g) => ({ score: g.line.score, rating: g.line.rating, ot: g.line.ot, ...(g.mmr === undefined ? {} : { mmr: g.mmr }), ...(g.q ? { q: g.q } : {}) })), rating, box };

  if (x.kind === "ranked") {
    let peak = peakBefore;
    const qs = [x.q, ...(x.also ?? [])]
      .map((q) => ({ q, list: x.games.filter((g) => (g.q ?? x.q) === q) }))
      .filter((k) => k.list.length)
      .map(({ q, list }) => {
        const now = s.me.q[q].mmr;
        const rank: [number, number] = [rankIndexOf(q, mmrBefore[q]), rankIndexOf(q, now)];
        addTrail(s.me.q[q]);
        learnRanked(s, q, list.length / R.full, log.g);
        log.fans = (log.fans ?? 0) + noteRank(s, q, peak);
        peak = Math.max(peak, peakRank(s));
        return { q, games: list.length, wins: list.filter((g) => g.line.score[0] > g.line.score[1]).length, mmr: now - mmrBefore[q], ...(rank[0] !== rank[1] ? { rank } : {}) };
      });
    if (!log.fans) delete log.fans;
    log.mmr = qs.reduce((a, k) => a + k.mmr, 0);
    if (x.also) log.qs = qs;
    else {
      log.q = x.q;
      if (qs[0]?.rank) log.rank = qs[0].rank;
    }
    if (n >= R.full / 2) moveForm(s, wins * 3 >= n * 2 ? PC_FORM.night.good : wins * 3 <= n ? PC_FORM.night.bad : 0);
    const met = meetSomebody(s, x, wins / Math.max(1, n));
    if (met) log.met = met;
    return { log, done };
  }

  if (x.kind === "tryout") return { log: { ...log, a: "ranked" }, done: { ...done, org: x.org } };
  // A trial teaches as so many games of threes; the first game with his friend is for fun.
  if (x.kind === "trial") learnRanked(s, "3v3", n / R.full, log.g);
  if (x.kind === "trial" || x.kind === "friend" || x.kind === "story") return { log, done };

  // Scrims: the team learns, and the report says what to correct.
  const t = s.team!;
  const x2 = structure(s, gearStep(s, "net") + (s.me.traits.includes("student") ? TRAIT_FX.student : 0)) * (1 + (x.up ? 0.12 : 0)) * (n / T.scrims);
  for (const k of STATS) learn(s, k, G.scrim.spread * x2 * withMentor(s, k), log.g);
  learn(s, "experience", G.scrim.experience * x2 * withMentor(s, "experience"), log.g);
  learn(s, "consistency", G.scrim.consistency * x2 * withMentor(s, "consistency"), log.g);
  log.prep = {};
  for (const k of TEAM_FOCUS) log.prep[k] = addPrep(s, k, T.prep.scrim);
  log.chem = addChem(s, T.chemScrim * (n / T.scrims));
  t.trust = clampN(t.trust + 1, 0, 100);
  const per = (f: (g: SessionState["games"][number]) => number) => mean(x.games.map(f));
  const team = (g: SessionState["games"][number], s2: 0 | 1, i: number) => g.line.box[s2].reduce((a, r) => a + r[i], 0);
  const v: Record<TeamFocus, number> = {
    attack: 50 + (per((g) => g.line.score[0]) - 2.1) * 11 + (t.prep.attack - 50) * 0.45,
    defence: 50 - (per((g) => g.line.score[1]) - 2.1) * 11 + (t.prep.defence - 50) * 0.45,
    rotation: 50 + (per((g) => team(g, 0, BOX.stops) + team(g, 0, BOX.steals) - team(g, 1, BOX.stops) - team(g, 1, BOX.steals))) * 5 + (t.prep.rotation - 50) * 0.45,
  };
  for (const k of TEAM_FOCUS) v[k] = Math.round(clampN(v[k], 5, 95));
  t.report = { v, worst: [...TEAM_FOCUS].sort((a, b) => v[a] - v[b])[0] };
  if (wins * 2 > n) moveForm(s, PC_FORM.scrim);
  teamRating(s);
  count(s, "team");
  return { log, done };
}

export function addPrep(s: PlayerSave, k: TeamFocus, n: number): number {
  const t = s.team!;
  const before = t.prep[k];
  t.prep[k] = round2(clampN(before + n, 0, 100));
  return round2(t.prep[k] - before);
}

export function addChem(s: PlayerSave, n: number): number {
  const t = s.team!;
  const before = t.chem;
  t.chem = round2(clampN(before + n * clampN((T.chemTop - before) / T.chemPer, 0, 1.2) * (s.me.traits.includes("shotCaller") ? 1.3 : 1), 0, 100));
  return round2(t.chem - before);
}

const realCeiling = (s: PlayerSave, id: string): number => freeReals(s.scene, s.me.region, s.clock.s, []).find((p) => p.id === id)?.full ?? T.trioCeiling;

/** A good night leaves a name in his list: somebody who may call later. */
export function meetSomebody(s: PlayerSave, x: SessionState, share: number): string | null {
  const rng = rngOf(s.seed, `met:${x.key}`);
  if (share < R.contact.wins || !rng.chance(R.contact.chance)) return null;
  const g = x.games.find((k) => (k.q ?? x.q) !== "1v1") ?? x.games[x.games.length - 1];
  const q = g.q ?? x.q;
  // A signed pro is nobody's future mate.
  const who = q === "1v1" ? g.sides[1].players[0] : g.sides[0].players[1];
  if (!who || (who.real && s.scene.players[who.real]) || s.contacts.some((c) => c.p.n === who.n)) return null;
  const age = clampN(ageAt(s.clock.s) + rng.int(-1, 2), 13, 26);
  const o = round2(clampN(overallOf(s.me.attrs) + rng.range(-1.5, 2.5), 45, 95));
  s.contacts.unshift({ q, p: { id: who.real ?? `g:${s.scene.next++}`, n: who.n, r: s.me.region, b: seasonYearOf(s.clock.s) - age, o, k: npc(who.n, o, who.k).k, p: round2(who.real ? Math.max(o + 1, realCeiling(s, who.real)) : clampN(o + rng.range(6, 20), 50, T.trioCeiling)) } });
  if (s.contacts.length > R.contact.keep) s.contacts.length = R.contact.keep;
  return who.n;
}

/** The whole night at once: the routine, or "result only". */
export function playOut(s: PlayerSave, x: SessionState): void {
  while (x.games.length < x.total) playNext(s, x);
}

/** Best nights go to the book of records too. */
export function noteGames(s: PlayerSave, x: SessionState): void {
  if (x.kind !== "ranked") return;
  for (const q of [x.q, ...(x.also ?? [])]) if (s.me.q[q].streak >= 3) note(s, "streak", s.me.q[q].streak, q);
}
