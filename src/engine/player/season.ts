/** Player Career: the year's end, the awards night and the next year's start. Pure (a draft save is changed). */

import { PC_AGING, PC_CUPS, PC_GOLDEN, PC_REP, PC_SEASON as P, PC_TEAM, PC_TIME, STATS, TRAITS, type AmbitionId, type TraitId } from "@/config/playerCareer";
import { playerNamePoolFor } from "@/engine/career/names";
import { looseNames } from "./names";
import type { AwardId, GalaAward, Nominee, PlayerSave, SeasonLine } from "./types";
import { ME } from "./types";
import { ambitionPicks, checkAmbition, setAmbition } from "./ambitions";
import { checkAsks } from "./asks";
import { ageAt } from "./calendar";
import { prospectPlace } from "./events";
import { declineAt, overallOf } from "./growth";
import { addCard, retire } from "./legacy";
import { addRep } from "./life";
import { news, wireNote } from "./news";
import { ageMates, keepPromise, leaveTeam, renewClubGoal } from "./offers";
import { noteMarket, press } from "./press";
import { clampN, rngOf, round2 } from "./rand";
import { bestQueue } from "./ranked";
import { ageFriend, friendOf } from "./early";
import { evolveScene, orgStrength, seatRival } from "./scene";
import { emptyStats, meanRating } from "./stats";
import { followClub, knownNames, matesOf } from "./team";
import { bestOf, bestSide, isNominee, voteRows, worldBest, type VoteRow } from "./vote";
import { FEATURES } from "@/config/balance";
import { topPlace } from "./board";
import { rivalLevel, sagaYear, sagaYearEnds } from "./saga";

/** The awards night: who is up for what, and why. */
function galaOf(s: PlayerSave, top: readonly Nominee[]): GalaAward[] {
  const region = s.team?.region ?? s.me.region;
  const rows = voteRows(s);
  const best = (f: (r: VoteRow) => boolean, n: number = P.nominees): Nominee[] => bestOf(s, rows.filter(f), n);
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
    out.push({ id: "mvp", world: true, list: top.slice(0, PC_GOLDEN.stage) });
    const attack = bestSide(s, rows, "attacker", P.nominees);
    // One name does not take both.
    const defence = bestSide(s, rows.filter((r) => r.n !== attack[0]?.n), "defender", P.nominees);
    out.push({ id: "attacker", world: true, list: attack }, { id: "defender", world: true, list: defence });
  }
  return out.filter((a) => a.list.length > 0);
}

/** The amateur scene's best, him at the place his points earned. */
function amateurs(s: PlayerSave, place: number): Nominee[] {
  const rng = rngOf(s.seed, `amateurs:${s.clock.s}`);
  const known = knownNames(s);
  const names = rng.shuffle(playerNamePoolFor(s.me.region, s.seed, "local", 4).filter((n) => n !== s.me.name)).filter((n) => !known.has(n));
  const teams = looseNames(s.me.region, s.seed);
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
  const { list: top, place } = worldBest(s);
  const gala = galaOf(s, top);
  // The ambition is settled first: what it gave is part of the year.
  const early = s.ambition?.done === true;
  const up = checkAmbition(s, { place });
  const ambition = s.ambition ? { id: s.ambition.id, done: s.ambition.done === true, up: early ? 0 : up } : undefined;
  const ovr = round2(overallOf(s.me.attrs));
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
    // The nomination for the Golden Boost was paid when it came out.
    if (awards.includes(a.id) || a.id !== "mvp" || !isNominee(s)) addRep(s, awards.includes(a.id) ? PC_REP.award : PC_REP.nominee);
    news(s, awards.includes(a.id) ? "award" : "nominee", { award: a.id });
  }
  for (const a of gala) {
    const [first] = a.list;
    if (!first.me && a.id !== "dream" && a.id !== "prospect") wireNote(s, "award", { award: a.id, name: first.n, team: first.team }, [{ id: first.org, n: first.team }]);
  }
  if (top[0]) {
    const { n, team, org, me } = top[0];
    s.golden = [{ s: s.clock.s, n, team, org, ...(me ? { me } : {}), at: place !== null && place <= PC_GOLDEN.places ? place : null }, ...(s.golden ?? [])].slice(0, PC_GOLDEN.keep);
  }
  sagaYearEnds(s, { boost: awards.includes("mvp"), first: topPlace(s)?.place === 1 });
  renewClubGoal(s);
  const w = s.worldsWinners.find((x) => x.s === s.clock.s);
  const from = prev ? prev.ovr : s.startOvr;
  s.review = { line, delta: round2(ovr - from), fromOvr: from, worlds: w?.n ?? "", worldsRegion: (w && s.scene.orgs[w.ref]?.r) || s.me.region, traits: traitPicks(s), gala, top, ambitions: ambitionPicks(s), ...(ambition ? { ambition } : {}) };
  s.offers = [];
  s.phase = "review";
}

/** Into the next year, with the trait and the ambition he picked. */
export function startSeason(s: PlayerSave, trait: TraitId | null, ambition: AmbitionId | null = null): void {
  if (!s.review) return;
  if (trait && s.review.traits.includes(trait) && !s.me.traits.includes(trait)) s.me.traits.push(trait);
  const wants = ambition && s.review.ambitions?.includes(ambition) ? ambition : null;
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
  const friend = friendOf(s);
  // A lineup that plays by heart stays together; the others change with the market.
  const before = matesOf(s).filter((p) => p.id !== s.rival.id);
  const locked = s.team?.kind === "org" && s.team.role === "starter" && s.team.chem >= PC_TEAM.together ? before.map((p) => p.id) : [];
  const was = new Map(Object.values(s.scene.orgs).map((o) => [o.ref, { ...o, ids: [...o.ids], v: orgStrength(s.scene, o, overallOf(s.me.attrs)) }]));
  evolveScene(s.scene, s.seed, next, [ME, s.rival.id, ...(friend ? [friend.id] : [])], overallOf(s.me.attrs), locked);
  if (rival) {
    s.scene.players[s.rival.id] = rival;
    rival.o = rivalLevel(s, next);
    seatRival(s.scene, s.seed, s.rival.id, next);
  }
  ageFriend(s, friend, next);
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
  noteMarket(s, was);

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
  setAmbition(s, wants);
  sagaYear(s, FEATURES.careerSagas);
  news(s, "season", { season: next });
  news(s, "birthday", { age: ageAt(next) });
  if (ageAt(next) === PC_TIME.rlcsAge) news(s, "eligible", {});
  keepPromise(s);
  press(s);
  checkAsks(s);
}
