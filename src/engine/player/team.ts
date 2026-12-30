/** Player Career: the user's team, its strength and his seat in it. Pure (a draft save is changed). */

import { PC_FORM, PC_MATCH as M, PC_ORG, PC_TEAM as T, TEAM_FOCUS, TRAIT_FX, type StyleId } from "@/config/playerCareer";
import type { PcTeam, PlayerSave, SceneOrg, ScenePlayer, Side } from "./types";
import { ME, MY_TEAM } from "./types";
import { overallOf } from "./growth";
import { orgStrength, styleOf } from "./scene";
import { clubCoach, type ClubCoach } from "./coaches";
import { clampN, round2 } from "./rand";

/** The user's level today: his overall, his form and his legs. */
export function liveOverall(s: PlayerSave): number {
  const tired = s.me.energy < M.tired.from ? (M.tired.from - s.me.energy) * M.tired.perPoint : 0;
  return round2(overallOf(s.me.attrs) + s.me.form * M.form - tired);
}

export function matesOf(s: PlayerSave, t: PcTeam | null = s.team): ScenePlayer[] {
  if (!t) return [];
  if (t.kind !== "org") return t.mates;
  const org = t.org ? s.scene.orgs[t.org] : undefined;
  return (org?.ids ?? []).filter((id) => id !== ME).map((id) => s.scene.players[id]).filter(Boolean);
}

/** The names with a face in his life (himself, his mates, whoever he met, the rival): a stranger never has one. */
export const knownNames = (s: PlayerSave): Set<string> => new Set([s.me.name, s.rival?.name, s.friend?.name, ...(s.invite?.mates ?? []).map((p) => p.n), ...(s.trials ?? []).flatMap((t) => t.mates.map((p) => p.n)), ...matesOf(s).map((p) => p.n), ...(s.contacts ?? []).map((c) => c.p.n)].filter((n): n is string => !!n));

/** The rival is somebody he meets in competition: nobody before his first cup. */
export const rivalOn = (s: PlayerSave): boolean => s.rival.w + s.rival.l > 0 || (s.tally.cups ?? 0) + (s.tally.officials ?? 0) > 0;
/** Somebody plans his weeks and his games with him: only a club has a coach. */
export const hasCoach = (s: PlayerSave): boolean => s.team?.kind === "org";

/** Who coaches his club (PC144). */
export function coachOf(s: PlayerSave): ClubCoach | null {
  const org = s.team?.kind === "org" && s.team.org ? s.scene.orgs[s.team.org] : undefined;
  return org ? clubCoach(s, org) : null;
}

/** A real club may play in another region from one season to the next: he goes with it, or no event would have him. */
export function followClub(s: PlayerSave): void {
  const org = s.team?.kind === "org" && s.team.org ? s.scene.orgs[s.team.org] : undefined;
  if (org) s.team!.region = org.r;
}

/** The id the team carries in fields and tables. */
export const teamId = (s: PlayerSave): string => (s.team?.kind === "org" && s.team.org ? s.team.org : MY_TEAM);

export function chemBonus(s: PlayerSave): number {
  if (!s.team) return 0;
  const call = s.me.traits.includes("shotCaller") && s.team.chem >= 70 ? TRAIT_FX.shotCaller : 0;
  return ((s.team.chem - 50) / 50) * M.chem + call;
}

/** What the team has worked on: nothing at half a board. */
export function prepBonus(s: PlayerSave): number {
  if (!s.team) return 0;
  const mean = TEAM_FOCUS.reduce((a, k) => a + s.team!.prep[k], 0) / TEAM_FOCUS.length;
  return ((mean - 50) / 50) * M.prep;
}

/** The strength of one, two or three players, best first. */
export function mix(list: readonly number[]): number {
  const o = [...list].sort((a, b) => b - a);
  return M.weights[Math.min(3, Math.max(1, o.length))].reduce((sum, x, i) => sum + (o[i] ?? 0) * x, 0);
}

/** What the team's strength is made of (PC152): the three by their overall, his day, how well they know each other and what they have worked on. */
export interface StrengthParts {
  lineup: number;
  form: number;
  chem: number;
  prep: number;
  total: number;
}
export function strengthParts(s: PlayerSave): StrengthParts {
  if (!s.team) return { lineup: 0, form: 0, chem: 0, prep: 0, total: 0 };
  const mates = matesOf(s).map((p) => p.o).sort((a, b) => b - a);
  const beside = s.team.kind === "org" && s.team.role === "sub" ? mates.slice(0, 2) : mates;
  const lineup = mix([overallOf(s.me.attrs), ...beside]);
  const today = mix([liveOverall(s), ...beside]);
  const [chem, prep] = [chemBonus(s), prepBonus(s)];
  return { lineup: round2(lineup), form: round2(today - lineup), chem: round2(chem), prep: round2(prep), total: round2(today + chem + prep) };
}

/** Strength with the user on the pitch (0 without a team). */
export const myTeamStrength = (s: PlayerSave): number => strengthParts(s).total;

/** An org's three with him among them, by overall alone: what two clubs are compared by when he may play for either (PC152). */
export function lineupWith(s: PlayerSave, org: SceneOrg): number {
  const others = org.ids.filter((id) => id !== ME).map((id) => s.scene.players[id]?.o ?? 60).sort((a, b) => b - a);
  return round2(mix([overallOf(s.me.attrs), ...others.slice(0, 2)]));
}

export function myStyle(s: PlayerSave): StyleId {
  return styleOf(s.seed, s.team?.org ?? `trio:${s.team?.name ?? ""}`);
}

export function mySide(s: PlayerSave): Side {
  const org = s.team?.org ? s.scene.orgs[s.team.org] : undefined;
  return {
    id: teamId(s),
    n: s.team?.name ?? s.me.name,
    r: s.team?.region ?? s.me.region,
    s: myTeamStrength(s),
    st: myStyle(s),
    ...(s.team?.kind === "org" && org?.real ? { real: 1 as const } : {}),
  };
}

/** A club's size, 1 to 4, from its strength. */
export const tierOf = (strength: number): number => Math.max(1, PC_ORG.tiers.filter((x) => strength >= x).length);

/** The size of the club he plays for; 0 without one. */
export function clubTier(s: PlayerSave): number {
  const org = s.team?.kind === "org" && s.team.org ? s.scene.orgs[s.team.org] : undefined;
  return org ? tierOf(orgStrength(s.scene, org, overallOf(s.me.attrs))) : 0;
}

/** What the club's structure adds to everything he trains. */
export const teamFacility = (s: PlayerSave): number => PC_ORG.facility[clubTier(s) - 1] ?? 0;

export function moveForm(s: PlayerSave, by: number): void {
  s.me.form = round2(clampN(s.me.form + by, -PC_FORM.max, PC_FORM.max));
}

/** The rating a player of his level has in these games: `size` a side, his side `gap` points stronger (PC129). */
export const expectedRating = (size: number, gap: number): number => PC_FORM.even[size] + clampN(gap, -PC_FORM.gapMax, PC_FORM.gapMax) * PC_FORM.perGap;

/** After an event: his form, against what those games asked of him. */
export function moveFormBy(s: PlayerSave, rating: number, expected: number, over: number): void {
  s.me.form = round2(s.me.form * PC_FORM.decay);
  moveForm(s, (rating - expected) * PC_FORM.perRating + clampN(over, -2, 3) * PC_FORM.over);
}

/** After an event: how the coach and the group see him. */
export function moveTrust(s: PlayerSave, rating: number, over: number, even: number): void {
  if (!s.team) return;
  s.team.trust = clampN(s.team.trust + (rating - even) * 5 + clampN(over, -3, 3) * 1.6, 0, 100);
  s.team.chem = clampN(s.team.chem + (T.chemEvent + clampN(over, -2, 3)) * (over > 0 ? clampN((T.chemTop - s.team.chem) / T.chemPer, 0, 1) : 1), 0, 100);
}
