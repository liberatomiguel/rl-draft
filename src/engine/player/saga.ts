/**
 * Worlds, stories and eras in the player's career (docs/SAGAS.md): the rules in
 * force become `sagaFx`, read by every side of a field; his story and the goal
 * of his era move with what he wins and signs. Pure; no `saga`, no effect.
 */

import { PC_TEAM } from "@/config/playerCareer";
import { SAGA, type EraGoalId } from "@/config/sagas";
import { breakStory, eraDue, hasRule, metaEdge, moneyMult, newSaga, noteTitle, openEra, pickGoal, plainSaga, rollSeason, rulesOn, starsOf, tickGoal, type BookEntry, type SagaDraft, type SagaRule, type TitleKind } from "@/engine/sagas";
import { ageAt, seasonYearOf } from "./calendar";
import { overallOf } from "./growth";
import { news } from "./news";
import { clampN, rngOf, round2 } from "./rand";
import { evolveScene, orgStrength, rivalOverall, seatRival } from "./scene";
import type { PlayerSave, Region, ScenePlayer } from "./types";

const ruleParams = (r: SagaRule | null) => ({ rule: r?.id ?? "", region: r?.region ?? "", stat: r?.stat ?? "" });
const worldsOf = (s: PlayerSave): number => s.titles.filter((t) => t.kind === "worlds").length;
export const storyOpen = (s: PlayerSave, id: string): boolean => s.saga?.story?.id === id && s.saga.story.state === "open";

/** The rival at season `n`: the old champion is better than the boy he would have been. */
export function rivalLevel(s: Pick<PlayerSave, "seed" | "saga">, n: number): number {
  const base = rivalOverall(s.seed, n);
  const { saga } = s;
  return saga?.ghost ? round2(clampN(base + (saga.story?.id === "shadow" ? SAGA.playerGhost.shadow : SAGA.playerGhost.ordinary), 40, 97)) : base;
}

/** Day one of a career with a world of its own: called on the save as an ordinary one begins. */
export function sagaBegins(s: PlayerSave, draft: SagaDraft): void {
  const late = draft.story === "lateStart" ? SAGA.story.lateAge - ageAt(0) : 0;
  const saga = newSaga(draft, late);
  s.saga = saga;
  const rival = s.scene.players[s.rival.id];
  if (saga.ghost && rival) {
    // Two of one name in the same scene would read as one.
    const same = saga.ghost.name.toLowerCase() === s.me.name.toLowerCase();
    rival.n = same ? `${saga.ghost.name}X` : saga.ghost.name;
    if (saga.ghost.country) rival.c = saga.ghost.country;
    saga.ghost = { ...saga.ghost, name: rival.n, region: s.me.region, ref: rival.id };
    s.rival.name = rival.n;
  }
  if (rival) rival.o = rivalLevel(s, 0);
  for (let n = 1; n <= late; n++) {
    evolveScene(s.scene, s.seed, n, [s.rival.id, ...(s.friend ? [s.friend.id] : [])]);
    if (rival) {
      s.scene.players[rival.id] = rival;
      rival.o = rivalLevel(s, n);
      seatRival(s.scene, s.seed, rival.id, n);
    }
  }
  if (late) {
    s.clock = { s: late, w: 1, step: 0 };
    s.path.at = [{ n: 1, s: late, w: 1 }];
    for (const k of Object.keys(s.me.attrs) as (keyof typeof s.me.attrs)[]) s.me.attrs[k] = round2(s.me.attrs[k] + SAGA.story.lateLift);
    s.startOvr = overallOf(s.me.attrs);
    s.me.peakOvr = s.startOvr;
  }
  if (saga.story?.id === "flash") s.me.peakAge = SAGA.story.flashPeak;
  else if (hasRule(saga, late, "short")) s.me.peakAge -= SAGA.short;
  for (const r of saga.rules) news(s, "sagaRule", ruleParams(r));
  if (saga.ghost) news(s, "sagaGhost", { name: saga.ghost.name, n: saga.ghost.worlds });
  seasonRules(s);
}

/** What the rules of this season do to the sides of a field. */
export function seasonRules(s: PlayerSave): void {
  const { s: n } = s.clock;
  const fx: NonNullable<PlayerSave["sagaFx"]> = {};
  const rise: Partial<Record<Region, number>> = {};
  const best = (r?: Region) => Math.max(0, ...Object.values(s.scene.orgs).filter((o) => !r || o.r === r).map((o) => orgStrength(s.scene, o, overallOf(s.me.attrs))));
  for (const r of rulesOn(s.saga, n)) {
    if (r.id === "rising" && r.region) rise[r.region] = Math.round(clampN(best() - best(r.region), SAGA.rise.min, SAGA.rise.max) * 10) / 10;
    else if (r.id === "meta" && r.stat) fx.meta = [...(fx.meta ?? []), r.stat];
    else if (r.id === "wild") fx.wild = true;
    else if (r.id === "hunted" && s.titles.some((t) => t.kind === "worlds" && t.s === n - 1)) fx.hunted = true;
  }
  if (Object.keys(rise).length) fx.rise = rise;
  if (Object.keys(fx).length) s.sagaFx = fx;
  else delete s.sagaFx;
}

/** What they add to a side he faces. `amateur`: a side without a club, which no region lifts. */
export function sideRules(s: PlayerSave, id: string, r: Region, amateur = false): number {
  const fx = s.sagaFx;
  if (!fx) return 0;
  const day = fx.wild ? rngOf(s.seed, `sagaWild:${id}:${s.clock.s}:${s.clock.w}`).range(-SAGA.wildDay, SAGA.wildDay) : 0;
  return (amateur ? 0 : (fx.rise?.[r] ?? 0)) + (fx.hunted ? SAGA.hunted : 0) + day;
}

/** And to his own: the attribute the game asks for, by how far it is from his overall. */
export function myRules(s: PlayerSave): number {
  const all = overallOf(s.me.attrs);
  return (s.sagaFx?.meta ?? []).reduce((n, k) => n + metaEdge(s.me.attrs[k], all), 0);
}

export const prizeRules = (s: PlayerSave): number => moneyMult(s.saga, s.clock.s);
export const youthRules = (s: PlayerSave): number => (s.saga && ageAt(s.clock.s) <= SAGA.youth.until && hasRule(s.saga, s.clock.s, "youth") ? SAGA.youth.mult : 1);
/** How good the friends who will play with him can get. */
export const friendsCeiling = (s: PlayerSave): number => PC_TEAM.trioCeiling + (storyOpen(s, "trio") ? SAGA.story.trioCeiling : 0);

function lose(s: PlayerSave): void {
  if (breakStory(s.saga, s.clock.s)) news(s, "sagaLost", { story: s.saga!.story!.id });
}

/** He signs for a club (never a renewal). */
export function sagaSigned(s: PlayerSave, org: string | null): void {
  const st = s.saga?.story;
  if (st?.state !== "open" || !org) return;
  if (st.id === "trio") lose(s);
  else if (st.id === "oneShirt") {
    if (!st.base) st.base = [org];
    else if (st.base[0] !== org) lose(s);
  }
}

const met = (s: PlayerSave, goal: EraGoalId) => news(s, "sagaGoal", { goal, stars: starsOf(s.saga, worldsOf(s)) });

/** A title of the RLCS (it is in `s.titles` already). */
export function sagaTitle(s: PlayerSave, k: string, mates: readonly ScenePlayer[]): void {
  if (!s.saga || (k !== "regional" && k !== "major" && k !== "worlds")) return;
  const lineup = [{ id: "me", age: ageAt(s.clock.s), me: true as const }, ...mates.slice(0, 2).map((p) => ({ id: p.id, age: seasonYearOf(s.clock.s) - p.b }))];
  const got = noteTitle(s.saga, "player", { k: k as TitleKind, s: s.clock.s, lineup, club: s.team?.kind === "org" ? s.team.org : null }, worldsOf(s));
  if (got.story) news(s, "sagaKept", { story: s.saga.story!.id, stars: starsOf(s.saga, worldsOf(s)) });
  if (got.goal) met(s, s.saga.era!.goal!.id);
}

/** The year closes: what is settled by a vote or by the ladder, not by a title. */
export function sagaYearEnds(s: PlayerSave, y: { boost: boolean; first: boolean }): void {
  if (y.boost && tickGoal(s.saga, "player", "boosts", s.clock.s)) met(s, "boosts");
  if (y.first && tickGoal(s.saga, "player", "ladder", s.clock.s)) met(s, "ladder");
}

/** Into the new season (the clock has moved, the world too). `on`: the feature is. */
export function sagaYear(s: PlayerSave, on: boolean): void {
  if (!on) return;
  const n = s.clock.s;
  if (!s.saga) {
    if (!worldsOf(s)) return;
    s.saga = plainSaga(0);
  }
  if (storyOpen(s, "lateStart") && ageAt(n) >= SAGA.story.lateBefore) lose(s);
  if (worldsOf(s) && eraDue(s.saga, n)) {
    const era = openEra(s.saga, s.seed, "player", n, { ids: [], club: s.team?.kind === "org" ? s.team.org : null }, s.me.region);
    news(s, "sagaEra", { n: era.n, ...ruleParams(era.rule) });
  }
  const one = rollSeason(s.saga, s.seed, "player", n);
  if (one) news(s, "sagaSeason", ruleParams(one));
  seasonRules(s);
}

export function pickEraGoal(s: PlayerSave, id: EraGoalId): boolean {
  if (!s.saga || !pickGoal(s.saga, "player", id, s.clock.s)) return false;
  if (s.saga.era!.goal!.done !== undefined) met(s, id);
  return true;
}

/** The career's page of the book. */
export function playerBookEntry(s: PlayerSave): BookEntry {
  const won = (k: string) => s.titles.filter((t) => t.kind === k).length;
  return {
    id: `p${s.seed}-${s.createdAt}`,
    mode: "player",
    name: s.me.name,
    region: s.me.region,
    country: s.me.country,
    seasons: s.history.length,
    regionals: won("regional"),
    majors: won("major"),
    worlds: won("worlds"),
    stars: starsOf(s.saga, won("worlds")),
    rules: (s.saga?.rules ?? []).map((r) => r.id),
    ...(s.saga?.story ? { story: { id: s.saga.story.id, done: s.saga.story.state === "done" } } : {}),
    goals: s.saga?.met.length ?? 0,
    over: s.phase === "retired",
    at: s.savedAt ?? s.createdAt,
    colors: { primary: s.me.color, secondary: s.me.color },
  };
}

