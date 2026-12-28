/** Player Career: the year's end, the awards night and the next year's start. Pure (a draft save is changed). */

import { PC_AGING, PC_CUPS, PC_REP, PC_SEASON as P, PC_TEAM, PC_TIME, PC_WIRE as W, STATS, TRAITS, type TraitId } from "@/config/playerCareer";
import { orgNamePoolFor, playerNamePoolFor } from "@/engine/career/names";
import type { AwardId, GalaAward, Nominee, PlayerSave, SceneOrg, SeasonLine } from "./types";
import { ME } from "./types";
import { checkAsks } from "./asks";
import { ageAt, seasonYearOf } from "./calendar";
import { prospectPlace, rlcsReady } from "./events";
import { declineAt, overallOf } from "./growth";
import { addCard, retire } from "./legacy";
import { addRep } from "./life";
import { news, wireNote } from "./news";
import { ageMates, leaveTeam, renewClubGoal } from "./offers";
import { clampN, rngOf, round2 } from "./rand";
import { bestQueue } from "./ranked";
import { evolveScene, rivalOverall, seatRival } from "./scene";
import { emptyStats, meanRating } from "./stats";
import { followClub, knownNames, matesOf, rivalOn, teamId } from "./team";

/**
 * The awards night: who is up for what, and why. Everybody is judged by the same
 * three things on the card: level, the points of his team and his rating.
 */
/** What the vote looks at, and what the list shows: the season's points, the ratings and the titles. */
const votes = (pts: number, rating: number, titles: number): number => pts * P.awardPoint + rating * P.awardRating + titles * P.awardTitle;

function galaOf(s: PlayerSave): GalaAward[] {
  const rng = rngOf(s.seed, `votes:${s.clock.s}`);
  const year = seasonYearOf(s.clock.s);
  const region = s.team?.region ?? s.me.region;
  const titlesOf = (ref: string) => s.champions.filter((c) => c.ref === ref).length;
  type Row = Nominee & { v: number; r: string; age: number; new: boolean };
  const mine = rlcsReady(s) && s.team!.role === "starter" && s.season.games >= 12;
  const own = meanRating(s.season);
  const level = overallOf(s.me.attrs);
  const rows: Row[] = Object.values(s.scene.orgs)
    .sort((a, b) => a.ref.localeCompare(b.ref))
    .flatMap((o) =>
      o.ids
        .filter((id) => id !== ME && s.scene.players[id])
        .map((id) => {
          const p = s.scene.players[id];
          const pts = s.table.season[o.ref] ?? 0;
          const R = P.rating;
          const swing = rng.range(-1, 1);
          const rating = round2(clampN(mine && o.ids.includes(ME) ? own + (p.o - level) * R.byOvr + swing * R.mates : R.at + (p.o - R.ovr) * R.byOvr + (pts - R.points) * R.byPoint + swing * R.swing, 4.5, 8.9));
          return { n: p.n, team: o.n, org: o.real ? o.ref : null, pts, rating, titles: titlesOf(o.ref), r: o.r, age: year - p.b, new: false, v: votes(pts, rating, titlesOf(o.ref)) };
        }),
    );
  if (mine) {
    const pts = s.table.season[teamId(s)] ?? 0;
    const rating = own;
    const titles = s.titles.filter((t) => t.s === s.clock.s && (t.kind === "regional" || t.kind === "major" || t.kind === "worlds")).length;
    rows.push({ n: s.me.name, team: s.team!.name, org: s.team!.org, me: true, pts, rating, titles, r: region, age: ageAt(s.clock.s), new: s.team!.kind === "org" && !s.history.some((h) => h.org !== null), v: votes(pts, rating, titles) });
  }
  // The MVPs of the events: Majors and Worlds for the world's award, his region's Regionals too for its own.
  const mvpsOf = (r: Row, world: boolean): [number, number] => {
    const [regional, big] = s.table.mvps?.[r.n] ?? [0, 0];
    return [world ? 0 : regional, big];
  };
  const best = (f: (r: Row) => boolean, n: number = P.nominees, world = false): Nominee[] =>
    rows
      .filter(f)
      .map((r) => {
        const [regional, big] = mvpsOf(r, world);
        return { r, mvps: regional + big, v: r.v + regional * P.awardMvp[0] + big * P.awardMvp[1] };
      })
      .sort((a, b) => b.v - a.v || a.r.n.localeCompare(b.r.n))
      .slice(0, n)
      .map(({ r: { n: name, team, org, me, pts, rating, titles }, mvps }) => ({ n: name, team, org, ...(me ? { me } : {}), pts, rating, titles, ...(mvps ? { mvps } : {}) }));
  const out: GalaAward[] = [];
  if (s.team?.kind !== "org") {
    const place = prospectPlace(s.prospect);
    if (place <= P.nominees + 1) out.push({ id: "prospect", world: false, list: amateurs(s, place) });
  }
  if (ageAt(s.clock.s) >= PC_TIME.rlcsAge) {
    // The first year anybody may play it; with too few of them, the ones a year older too.
    const first = rows.filter((r) => r.r === region && !r.me && r.age <= PC_TIME.rlcsAge).length;
    const upTo = PC_TIME.rlcsAge + (first < P.nominees - 1 ? 1 : 0);
    out.push({ id: "rookie", world: false, list: best((r) => r.r === region && (r.me ? r.new : r.age <= upTo)) });
    out.push({ id: "dream", world: false, list: best((r) => r.r === region, 3) });
    out.push({ id: "regionalMvp", world: false, list: best((r) => r.r === region) });
    out.push({ id: "mvp", world: true, list: best(() => true, P.nominees, true) });
  }
  return out.filter((a) => a.list.length > 0);
}

/** The amateur scene's best, him at the place his points earned. */
function amateurs(s: PlayerSave, place: number): Nominee[] {
  const rng = rngOf(s.seed, `amateurs:${s.clock.s}`);
  const known = knownNames(s);
  const names = rng.shuffle(playerNamePoolFor(s.me.region, s.seed, "local", 4).filter((n) => n !== s.me.name)).filter((n) => !known.has(n));
  const teams = orgNamePoolFor(s.me.region, s.seed, "local", 4);
  const list: Nominee[] = [];
  for (let i = 0; i < P.nominees; i++) list.push({ n: names[i], team: rng.pick(teams), org: null, pts: Math.max(20, Math.round(s.prospect + (place - 1 - i) * 18 - (i >= place - 1 ? 12 : 0))), rating: round2(rng.range(6.7, 7.6)), titles: 0 });
  list.splice(place - 1, place <= P.nominees ? 1 : 0, { n: s.me.name, team: s.team?.name ?? "", org: null, me: true, pts: s.prospect, rating: meanRating(s.season), titles: s.titles.filter((t) => t.s === s.clock.s).length });
  return list.slice(0, P.nominees);
}

/** What he takes home: the first of each list, and any place in the region's best three. */
const awardsOf = (gala: readonly GalaAward[]): AwardId[] => gala.filter((a) => (a.id === "dream" ? a.list.some((x) => x.me) : a.list[0].me)).map((a) => a.id);

function traitPicks(s: PlayerSave): TraitId[] {
  if (s.me.traits.length >= P.maxTraits) return [];
  const rng = rngOf(s.seed, `traits:${s.clock.s}`);
  return rng.shuffle(TRAITS.filter((t) => !s.me.traits.includes(t))).slice(0, P.traits);
}

export function endSeason(s: PlayerSave): void {
  const prev = s.history[0];
  const ovr = round2(overallOf(s.me.attrs));
  const gala = galaOf(s);
  const awards = awardsOf(gala);
  const line: SeasonLine = {
    s: s.clock.s,
    age: ageAt(s.clock.s),
    team: s.team?.name ?? "",
    org: s.team?.org ?? null,
    ovr,
    attrs: { ...s.me.attrs },
    mmr: s.me.q[bestQueue(s)].mmr,
    q: bestQueue(s),
    rating: meanRating(s.season),
    stats: { ...s.season },
    titles: s.titles.filter((t) => t.s === s.clock.s).length,
    best: s.seasonBest,
    awards,
    mates: matesOf(s).map((p) => p.n),
  };
  s.history.unshift(line);
  if (awards.includes("mvp")) addCard(s, "mvp", true);
  for (const a of gala) {
    if (!a.list.some((x) => x.me)) continue;
    if (a.id !== "prospect") s.nominated = true;
    addRep(s, awards.includes(a.id) ? PC_REP.award : PC_REP.nominee);
    news(s, awards.includes(a.id) ? "award" : "nominee", { award: a.id });
  }
  for (const a of gala) {
    const [first] = a.list;
    if (!first.me && a.id !== "dream" && a.id !== "prospect") wireNote(s, "award", { award: a.id, name: first.n, team: first.team }, [{ id: first.org, n: first.team }]);
  }
  renewClubGoal(s);
  const w = s.worldsWinners.find((x) => x.s === s.clock.s);
  const from = prev ? prev.ovr : s.startOvr;
  s.review = { line, delta: round2(ovr - from), fromOvr: from, worlds: w?.n ?? "", worldsRegion: (w && s.scene.orgs[w.ref]?.r) || s.me.region, traits: traitPicks(s), gala };
  s.offers = [];
  s.phase = "review";
}

/** Who changed teams from one season to the next: his region's best moves, the world's, the lineups made new. */
function noteMoves(s: PlayerSave, was: ReadonlyMap<string, SceneOrg>): void {
  const region = s.team?.region ?? s.me.region;
  const mine = s.team?.org;
  const from = new Map([...was.values()].flatMap((o) => o.ids.map((id) => [id, o] as const)));
  const refOf = (o: SceneOrg) => ({ id: o.real ? o.ref : null, n: o.n });
  const three = (o: SceneOrg) => o.ids.map((id) => s.scene.players[id]).filter(Boolean).sort((a, b) => b.o - a.o);
  const level = (o: SceneOrg) => three(o).reduce((a, p) => a + p.o, 0) + (o.r === region ? W.home * 3 : 0);
  const orgs = Object.values(s.scene.orgs).filter((o) => o.ref !== mine && !o.ids.includes(s.rival.id));
  const fresh = (o: SceneOrg) => o.ids.filter((id) => !was.get(o.ref)?.ids.includes(id)).length;
  const lineups = orgs.filter((o) => o.ids.length === 3 && fresh(o) >= 2).sort((a, b) => level(b) - level(a) || a.ref.localeCompare(b.ref)).slice(0, W.lineups);
  const moves = orgs
    .filter((o) => !lineups.includes(o))
    .flatMap((o) => three(o).map((p) => ({ p, o, old: from.get(p.id) })))
    .filter((x) => x.old && x.old.ref !== x.o.ref)
    .sort((a, b) => b.p.o + (b.o.r === region ? W.home : 0) - a.p.o - (a.o.r === region ? W.home : 0) || a.p.id.localeCompare(b.p.id))
    .slice(0, W.moves);
  for (const { p, o, old } of moves.reverse()) wireNote(s, "move", { name: p.n, team: o.n, from: old!.n }, [refOf(o), refOf(old!)]);
  for (const o of lineups.reverse()) {
    const [a, b, c] = three(o);
    wireNote(s, "lineup", { team: o.n, x: a.n, y: b.n, z: c.n }, [refOf(o)]);
  }
  const now = Object.values(s.scene.orgs).find((o) => o.ids.includes(s.rival.id));
  if (rivalOn(s) && now && from.get(s.rival.id)?.ref !== now.ref) wireNote(s, "rivalMove", { name: s.rival.name, team: now.n }, [refOf(now)]);
}

/** Into the next year, with the trait he picked. */
export function startSeason(s: PlayerSave, trait: TraitId | null): void {
  if (!s.review) return;
  if (trait && s.review.traits.includes(trait) && !s.me.traits.includes(trait)) s.me.traits.push(trait);
  const next = s.clock.s + 1;
  if (ageAt(next) >= PC_AGING.forcedAt) {
    retire(s);
    return;
  }
  s.review = null;
  s.clock = { s: next, w: 1, step: 0 };
  s.phase = "week";
  const off = declineAt(s, ageAt(next));
  for (const k of STATS) s.me.attrs[k] = round2(clampN(s.me.attrs[k] - off[k], 30, 99));
  s.me.energy = clampN(s.me.energy + P.restEnergy, 0, 100);
  s.me.form = round2(s.me.form * 0.4);
  s.me.out = 0;
  s.me.rep = round2(s.me.rep * PC_REP.keep);
  s.done = null;

  // The contract first: the world then knows who holds his seat.
  const t = s.team;
  if (t && t.endSeason !== null && t.endSeason < next) {
    news(s, "left", { team: t.name });
    leaveTeam(s);
  }
  const rival = s.scene.players[s.rival.id];
  // A lineup that plays by heart stays together; the others change with the market.
  const before = matesOf(s).filter((p) => p.id !== s.rival.id);
  const locked = s.team?.kind === "org" && s.team.role === "starter" && s.team.chem >= PC_TEAM.together ? before.map((p) => p.id) : [];
  const was = new Map(Object.values(s.scene.orgs).map((o) => [o.ref, { ...o, ids: [...o.ids] }]));
  evolveScene(s.scene, s.seed, next, [ME, s.rival.id], overallOf(s.me.attrs), locked);
  if (rival) {
    s.scene.players[s.rival.id] = rival;
    rival.o = rivalOverall(s.seed, next);
    seatRival(s.scene, s.seed, s.rival.id, next);
  }
  if (s.team?.org && !s.scene.orgs[s.team.org]) {
    news(s, "left", { team: s.team.name });
    s.team = null;
  }
  followClub(s);
  if (s.team?.kind === "org") {
    const now = matesOf(s);
    const out = before.filter((p) => !now.some((x) => x.id === p.id));
    const into = now.filter((p) => !before.some((x) => x.id === p.id));
    out.forEach((p, i) => {
      if (into[i]) news(s, "transfer", { out: p.n, in: into[i].n, team: s.team!.name });
      s.team!.chem = clampN(s.team!.chem - PC_TEAM.changeChem, 0, 100);
    });
  }
  ageMates(s);
  noteMoves(s, was);

  s.table = { split: {}, season: {} };
  s.quali = {};
  s.champions = [];
  s.prospect = Math.round(s.prospect * PC_CUPS.keep);
  s.season = emptyStats();
  s.seasonBest = null;
  s.runs = [];
  s.seriesLog = [];
  s.event = null;
  s.report = null;
  s.lastLog = [];
  news(s, "season", { season: next });
  news(s, "birthday", { age: ageAt(next) });
  if (ageAt(next) === PC_TIME.rlcsAge) news(s, "eligible", {});
  checkAsks(s);
}
