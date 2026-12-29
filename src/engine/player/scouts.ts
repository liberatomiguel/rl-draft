/** Player Career: the clubs watching him, the one he dreams of, and a day of trials. Pure (a draft save is changed). */

import { PC_ORG, PC_SCOUT as P, PC_TIME } from "@/config/playerCareer";
import type { PlayerSave, SceneOrg } from "./types";
import { ageAt, weekNo } from "./calendar";
import { overallOf } from "./growth";
import { addFans } from "./life";
import { postOpen } from "./mail";
import { news } from "./news";
import { lowestOf, orgOffer, seatAt, valueOf } from "./offers";
import { clampN } from "./rand";
import { orgStrength } from "./scene";
import { meanRating } from "./stats";
import { tierOf } from "./team";

export interface Scout {
  org: SceneOrg;
  strength: number;
  tier: number;
  /** 0 to 100. */
  interest: number;
  /** What holds them back, the biggest first. */
  lacks: ("age" | "level" | "rep" | "rating")[];
  dream: boolean;
}

export function scoutOf(s: PlayerSave, org: SceneOrg): Scout {
  const strength = orgStrength(s.scene, org, overallOf(s.me.attrs));
  const tier = tierOf(strength);
  const over = valueOf(s) - lowestOf(s, org);
  const rate = s.season.games >= P.ratingGames ? meanRating(s.season) : (s.history[0]?.rating ?? 0);
  const need = PC_ORG.rep[tier - 1];
  const level = clampN(P.level + over * P.perPoint, 0, P.level + 12);
  const rating = clampN((rate - 6) * P.ratingPts, 0, P.ratingPts);
  const rep = clampN(s.me.rep / need, 0, 1) * P.repPts;
  const lacks: Scout["lacks"] = [];
  if (ageAt(s.clock.s) < PC_TIME.rlcsAge) lacks.push("age");
  const gaps: ["level" | "rep" | "rating", number][] = [["level", over < -0.5 ? -over * P.perPoint : 0], ["rep", P.repPts - rep], ["rating", rate < P.rating ? P.ratingPts - rating : 0]];
  for (const [k, v] of gaps.sort((a, b) => b[1] - a[1])) if (v > 3) lacks.push(k);
  return { org, strength, tier, interest: Math.round(clampN(level + rating + rep, 0, 100)), lacks, dream: s.scouts.dream === org.ref };
}

/** The clubs of his region most into him, the dream one always there. */
export function radar(s: PlayerSave): Scout[] {
  const now = s.team?.kind === "org" ? s.team.org : null;
  const all = Object.values(s.scene.orgs).filter((o) => o.ref !== now).map((o) => scoutOf(s, o));
  const list = all.filter((x) => x.org.r === s.me.region).sort((a, b) => b.interest - a.interest || b.strength - a.strength || a.org.ref.localeCompare(b.org.ref)).slice(0, P.shown);
  const dream = all.find((x) => x.dream);
  if (dream && !list.includes(dream)) list[list.length - 1] = dream;
  return list;
}

export type TryLock = "chapter" | "age" | "interest" | "seat" | "gap" | "busy" | "energy";
export function tryoutLock(s: PlayerSave, x: Scout): TryLock | null {
  if (s.path.ch < 3) return "chapter";
  if (ageAt(s.clock.s) < PC_TIME.rlcsAge) return "age";
  if (weekNo(s.clock.s, s.clock.w) < s.scouts.tryAt) return "gap";
  if (x.interest < P.open) return "interest";
  if (s.phase !== "week" || s.clock.step >= PC_TIME.steps - 1 || s.offers.length > 0) return "busy";
  if (s.me.energy < 20) return "energy";
  return seatAt(s, x.org) === null && s.me.rep < PC_ORG.rep[x.tier - 1] ? "seat" : null;
}

/** The day is over: a good one ends with a contract on the table. */
export function closeTryout(s: PlayerSave, ref: string, rating: number): boolean {
  s.scouts.tryAt = weekNo(s.clock.s, s.clock.w) + P.cooldown;
  const org = s.scene.orgs[ref];
  const won = rating >= P.need;
  news(s, "tryout", { team: org.n, won: won ? 1 : 0 });
  if (won) s.offers = [{ ...orgOffer(s, org, seatAt(s, org) ?? "sub", `t${s.clock.s}-${s.clock.w}`), why: "tryout" }];
  postOpen(s);
  return won;
}

export function setDream(s: PlayerSave, ref: string | null): void {
  s.scouts.dream = ref && s.scene.orgs[ref] ? ref : null;
}

/** Signing for the club he always wanted. */
export function dreamSigned(s: PlayerSave): void {
  if (!s.scouts.dream || s.team?.org !== s.scouts.dream || s.scouts.got) return;
  s.scouts.got = true;
  addFans(s, 40 + s.me.fans * P.dreamFans);
  news(s, "dream", { team: s.team.name });
}
