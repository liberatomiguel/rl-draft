/** Player Career: the people outside the team. Scouts and tryouts, the press, the rival's challenge. Pure (a draft save is changed). */

import { PC_CUPS, PC_DIFFICULTY, PC_OFFERS, PC_TIME } from "@/config/playerCareer";
import { PC_DUEL, PC_PERSONA, PC_PRESS, PC_SCOUT as P, PERSONAS, type PressId } from "@/config/playerPlays";
import type { EventReport, PlayerSave, SceneOrg, StoryFx } from "./types";
import { ageAt, weekInfo } from "./calendar";
import { isCup } from "./events";
import { overallOf } from "./growth";
import { addFans } from "./life";
import { news } from "./news";
import { academyOffer, lowestOf, orgOffer, seatAt, valueOf } from "./offers";
import { addPersona } from "./persona";
import { openSet, setScore, type SetPlan } from "./plays";
import { clampN, lerpTable, rngOf, round2 } from "./rand";
import { orgStrength } from "./scene";
import { meanRating } from "./season";
import { applyFx } from "./story";

const weekNo = (s: PlayerSave) => s.clock.s * PC_TIME.weeks + s.clock.w;
const tag = (s: PlayerSave) => `${s.clock.s}:${s.clock.w}`;

// ---- scouts ----------------------------------------------------------------------

export interface Scouted {
  org: SceneOrg;
  strength: number;
  kind: "org" | "academy";
  interest: number;
  /** What they look at: what he has, what they want. */
  level: [number, number];
  rating: [number, number];
  fans: [number, number];
  dream: boolean;
}

export function scoutOf(s: PlayerSave, org: SceneOrg): Scouted {
  const strength = orgStrength(s.scene, org, overallOf(s.me.attrs));
  const young = ageAt(s.clock.s) < PC_TIME.rlcsAge;
  const lean = PC_DIFFICULTY[s.diff].offers;
  const need = Math.ceil(young ? PC_OFFERS.academy.value + Math.max(0, strength - P.academyFrom) * P.academyPer - lean : Math.max(lowestOf(s, org) + PC_OFFERS.subMargin, strength - PC_OFFERS.max - 2.5) - lean);
  const value = valueOf(s);
  const rating = s.season.games >= P.ratingGames ? meanRating(s.season) : (s.history[0]?.rating ?? 0);
  const fans = Math.round(lerpTable(P.fans, strength) * (young ? 0.5 : 1));
  const interest =
    clampN(P.level + (value - need) * P.perPoint, 0, P.level) +
    clampN(((rating - 6) / (P.rating - 6)) * P.ratingPts, 0, P.ratingPts) +
    clampN((Math.log10(1 + s.me.fans) / Math.log10(1 + fans)) * P.fansPts, 0, P.fansPts);
  return {
    org,
    strength,
    kind: young ? "academy" : "org",
    interest: Math.round(clampN(interest, 0, 100)),
    level: [Math.floor(value), need],
    rating: [rating, P.rating],
    fans: [s.me.fans, fans],
    dream: s.scouts.dream === org.ref,
  };
}

/** The dream first, then the best ones within reach and the next step up. */
export function radar(s: PlayerSave): Scouted[] {
  const mine = s.team?.kind === "org" ? s.team.org : null;
  const now = mine ? orgStrength(s.scene, s.scene.orgs[mine], overallOf(s.me.attrs)) : 0;
  const all = Object.values(s.scene.orgs)
    .filter((o) => o.r === s.me.region && o.ref !== mine)
    .map((o) => scoutOf(s, o))
    .sort((a, b) => b.strength - a.strength || a.org.ref.localeCompare(b.org.ref));
  const dream = s.scouts.dream ? s.scene.orgs[s.scouts.dream] : undefined;
  const rest = all.filter((x) => !x.dream && x.strength > now);
  const near = rest.filter((x) => x.interest >= P.open).slice(0, 2);
  const next = [...rest].reverse().filter((x) => x.interest < P.open);
  const list = [...near, ...next].slice(0, P.shown);
  return dream && dream.ref !== mine ? [scoutOf(s, dream), ...list] : list;
}

export type TryoutLock = "young" | "interest" | "contract" | "wait" | "tired" | "offer" | null;

export function tryoutLock(s: PlayerSave, x: Scouted): TryoutLock {
  if (ageAt(s.clock.s) < PC_TIME.academyAge) return "young";
  if (s.offers.some((o) => o.org === x.org.ref)) return "offer";
  if (x.interest < P.open) return "interest";
  if (s.team?.kind === "org" && !weekInfo(s.clock.w).window) return "contract";
  if (weekNo(s) - s.scouts.tryAt < P.cooldown) return "wait";
  return s.me.energy < P.energy + 5 ? "tired" : null;
}

/** Plays he has to win out of the four. */
export const tryoutNeed = (interest: number): number => (interest >= P.sure ? 2 : 3);

export const tryoutSet = (s: PlayerSave, x: Scouted): SetPlan => openSet(s, "tryout", clampN(overallOf(s.me.attrs) - x.strength, -12, 6), `${tag(s)}:${x.org.ref}`);

/** The day is over: a contract on the table, or a no until the next one. */
export function endTryout(s: PlayerSave, ref: string, won: number): boolean {
  const org = s.scene.orgs[ref];
  if (!org || s.phase !== "week") return false;
  const x = scoutOf(s, org);
  if (tryoutLock(s, x)) return false;
  s.scouts.tryAt = weekNo(s);
  s.me.energy = round2(clampN(s.me.energy - P.energy, 0, 100));
  const ok = won >= tryoutNeed(x.interest);
  if (ok) {
    const id = `t${s.clock.s}-${s.clock.w}`;
    s.offers.push(x.kind === "academy" ? academyOffer(s, org, id) : orgOffer(s, org, seatAt(s, org) ?? "sub", id));
  }
  news(s, "tryout", { team: org.n, won: ok ? 1 : 0 });
  return ok;
}

export function setDream(s: PlayerSave, ref: string | null): void {
  s.scouts.dream = ref && s.scene.orgs[ref] ? ref : null;
}

/** The day he signs for the org he always wanted. */
export function dreamSigned(s: PlayerSave): void {
  if (s.team?.kind !== "org" || !s.team.org || s.team.org !== s.scouts.dream) return;
  addFans(s, 200 + s.me.fans * P.dreamFans);
  s.me.form = clampN(s.me.form + 3, -10, 10);
  news(s, "dream", { team: s.team.name });
  s.scouts.dream = null;
}

// ---- the press ----------------------------------------------------------------------

/** After an event that mattered somebody holds a microphone. */
export function callPress(s: PlayerSave, r: EventReport): void {
  if (!r.played || s.press) return;
  if (isCup(r.kind) && r.place > 1 && r.kind !== "finals") return;
  if (!rngOf(s.seed, `press:${r.key}`).chance(PC_PRESS.chance)) return;
  const rival = [...r.series].reverse().find((l) => l.rival);
  const id: PressId = rival
    ? rival.w[0] > rival.w[1] ? "rivalWon" : "rivalLost"
    : r.kind === "qualifier" ? (r.qualified ? "qualified" : "missed") : r.mvp ? "mvp" : r.place === 1 ? "title" : r.place === 2 ? "final" : r.place <= 4 ? "deep" : "out";
  s.press = { id, p: { team: r.team, rival: s.rival.name, kind: r.kind, split: r.split, champion: r.champion } };
}

export function pressFx(s: PlayerSave, i: number): StoryFx {
  const x = PC_PRESS[PERSONAS[i]];
  if (x === PC_PRESS.star) return { fans: Math.round(PC_PRESS.star.fans + s.me.fans * PC_PRESS.star.fansPct), ...(s.team ? { trust: PC_PRESS.star.trust } : {}) };
  if (x === PC_PRESS.heart) return s.team ? { ...PC_PRESS.heart } : { form: 0.6 };
  return { ...PC_PRESS.ice };
}

export function answerPress(s: PlayerSave, i: number): void {
  if (!s.press || !PERSONAS[i]) return;
  applyFx(s, pressFx(s, i));
  addPersona(s, PERSONAS[i], PC_PERSONA.press);
  s.press = null;
}

// ---- one against one ------------------------------------------------------------------

const duelKey = (s: PlayerSave) => `${s.clock.s}:${weekInfo(s.clock.w).split ?? 0}`;

/** Once a split the rival wants to know who is better. */
export function duelOpen(s: PlayerSave): boolean {
  const i = weekInfo(s.clock.w);
  return s.phase === "week" && s.me.out === 0 && i.split !== null && i.offset >= PC_DUEL.from && s.duel.at !== duelKey(s) && s.me.energy >= PC_DUEL.energy;
}

export const duelSet = (s: PlayerSave): SetPlan => openSet(s, "duel", clampN(overallOf(s.me.attrs) - (s.scene.players[s.rival.id]?.o ?? 60), -14, 14), duelKey(s));

export function endDuel(s: PlayerSave, won: number): boolean | null {
  if (!duelOpen(s)) return null;
  const ok = won >= 3;
  s.duel.at = duelKey(s);
  s.duel[ok ? "w" : "l"] += 1;
  s.me.energy = round2(clampN(s.me.energy - PC_DUEL.energy, 0, 100));
  s.me.form = round2(clampN(s.me.form + (ok ? PC_DUEL.form : PC_DUEL.lose), -10, 10));
  if (ok) addFans(s, PC_DUEL.fansFlat + s.me.fans * PC_DUEL.fans);
  news(s, "duel", { name: s.rival.name, won: ok ? 1 : 0, a: s.duel.w, b: s.duel.l });
  return ok;
}

export function passDuel(s: PlayerSave): void {
  s.duel.at = duelKey(s);
}

export { setScore, PC_CUPS };
