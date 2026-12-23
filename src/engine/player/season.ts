/** Player Career: the year's end and the next one's start. Pure (a draft save is changed). */

import { PC_AGING, PC_CUPS, PC_SEASON as P, PC_TIME, STATS, TRAITS, type TraitId } from "@/config/playerCareer";
import type { AwardId, PlayerSave, SeasonLine, StatLine } from "./types";
import { ME } from "./types";
import { ageAt } from "./calendar";
import { prospectPlace, rlcsReady } from "./events";
import { declineAt, overallOf } from "./growth";
import { addCard, retire } from "./legacy";
import { news } from "./news";
import { ageMates, leaveTeam } from "./offers";
import { clampN, rngOf, round2 } from "./rand";
import { evolveScene, rivalOverall, seatRival } from "./scene";
import { teamId } from "./team";

export const emptyStats = (): StatLine => ({ series: 0, seriesWon: 0, games: 0, gamesWon: 0, goals: 0, assists: 0, saves: 0, shots: 0, demos: 0, ratingSum: 0, mvps: 0, earned: 0 });

export const meanRating = (l: StatLine): number => (l.games ? round2(l.ratingSum / l.games) : 0);

/** The votes: level, what the team won and how he played. */
function awardsOf(s: PlayerSave): AwardId[] {
  const out: AwardId[] = [];
  if (!rlcsReady(s) || s.team!.kind !== "org" || s.team!.role !== "starter" || s.season.games < 12) {
    if (s.team?.kind !== "org" && prospectPlace(s.prospect) <= 5) out.push("prospect");
    return out;
  }
  const pts = (id: string) => (s.table.season[id] ?? 0) * P.awardPoint;
  const mine = overallOf(s.me.attrs) + pts(teamId(s)) + (meanRating(s.season) - 6.8) * P.awardRating;
  const rng = rngOf(s.seed, `votes:${s.clock.s}`);
  const others = Object.values(s.scene.orgs)
    .sort((a, b) => a.ref.localeCompare(b.ref))
    .flatMap((o) => o.ids.filter((id) => id !== ME).map((id) => ({ r: o.r, v: (s.scene.players[id]?.o ?? 0) + pts(o.ref) + rng.range(-1.4, 1.4) })));
  const above = others.filter((x) => x.v > mine);
  const inRegion = above.filter((x) => x.r === s.team!.region).length;
  if (!s.history.some((h) => h.org) && inRegion < 18) out.push("rookie");
  if (above.length === 0) out.push("mvp");
  if (inRegion === 0) out.push("regionalMvp");
  if (inRegion < 3) out.push("dream");
  return out;
}

function traitPicks(s: PlayerSave): TraitId[] {
  if (s.me.traits.length >= P.maxTraits) return [];
  const rng = rngOf(s.seed, `traits:${s.clock.s}`);
  return rng.shuffle(TRAITS.filter((t) => !s.me.traits.includes(t))).slice(0, P.traits);
}

export function endSeason(s: PlayerSave): void {
  const prev = s.history[0];
  const ovr = round2(overallOf(s.me.attrs));
  const awards = awardsOf(s);
  const line: SeasonLine = {
    s: s.clock.s,
    age: ageAt(s.clock.s),
    team: s.team?.name ?? "",
    org: s.team?.org ?? null,
    ovr,
    attrs: { ...s.me.attrs },
    mmr: s.me.mmr,
    rating: meanRating(s.season),
    stats: { ...s.season },
    titles: s.titles.filter((t) => t.s === s.clock.s).length,
    best: s.seasonBest,
    awards,
  };
  s.history.unshift(line);
  if (awards.includes("mvp")) addCard(s, "mvp", true);
  const w = s.worldsWinners.find((x) => x.s === s.clock.s);
  const from = prev ? prev.ovr : s.startOvr;
  s.review = { line, delta: round2(ovr - from), fromOvr: from, worlds: w?.n ?? "", worldsRegion: (w && s.scene.orgs[w.ref]?.r) || s.me.region, traits: traitPicks(s) };
  s.offers = [];
  s.phase = "review";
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
  s.drills = {};
  s.press = null;

  // The contract first: the world then knows who holds his seat.
  const t = s.team;
  if (t && t.endSeason !== null && t.endSeason < next) {
    news(s, "left", { team: t.name });
    leaveTeam(s);
  }
  const rival = s.scene.players[s.rival.id];
  evolveScene(s.scene, s.seed, next, [ME, s.rival.id], overallOf(s.me.attrs));
  if (rival) {
    s.scene.players[s.rival.id] = rival;
    rival.o = rivalOverall(s.seed, next);
    seatRival(s.scene, s.seed, s.rival.id, next);
  }
  if (s.team?.org && !s.scene.orgs[s.team.org]) {
    news(s, "left", { team: s.team.name });
    s.team = null;
  }
  ageMates(s);

  s.table = { split: {}, season: {} };
  s.quali = {};
  s.champions = [];
  s.prospect = Math.round(s.prospect * PC_CUPS.keep);
  s.season = emptyStats();
  s.seasonBest = null;
  s.seriesLog = [];
  s.event = null;
  s.report = null;
  s.lastLog = [];
  news(s, "season", { season: next });
  news(s, "birthday", { age: ageAt(next) });
  if (ageAt(next) === PC_TIME.rlcsAge) news(s, "eligible", {});
}
