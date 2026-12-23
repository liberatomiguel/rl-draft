/** Player Career: the user's team, its strength and his seat in it. Pure (a draft save is changed). */

import { PC_FORM, PC_MATCH as M, PC_TEAM as T, TRAIT_FX, type StyleId } from "@/config/playerCareer";
import type { PcTeam, PlayerSave, ScenePlayer, Side } from "./types";
import { ME, MY_TEAM } from "./types";
import { overallOf } from "./growth";
import { orgStrength, styleOf } from "./scene";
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

/** The id the team carries in fields and tables. */
export const teamId = (s: PlayerSave): string => (s.team?.kind === "org" && s.team.org ? s.team.org : MY_TEAM);

export function chemBonus(s: PlayerSave): number {
  if (!s.team) return 0;
  const call = s.me.traits.includes("shotCaller") && s.team.chem >= 70 ? TRAIT_FX.shotCaller : 0;
  return ((s.team.chem - 50) / 50) * M.chem + call;
}

export function mix(list: readonly number[]): number {
  const o = [...list].sort((a, b) => b - a);
  return (o[0] ?? 0) * M.weights[0] + (o[1] ?? 0) * M.weights[1] + (o[2] ?? 0) * M.weights[2];
}

/** Strength with the user on the pitch (0 without a team). */
export function myTeamStrength(s: PlayerSave): number {
  if (!s.team) return 0;
  const mates = matesOf(s);
  const three = s.team.kind === "org" && s.team.role === "sub" ? [liveOverall(s), ...mates.map((p) => p.o).sort((a, b) => b - a).slice(0, 2)] : [liveOverall(s), ...mates.map((p) => p.o)];
  return round2(mix(three) + chemBonus(s));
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

export function teamFacility(s: PlayerSave): number {
  if (!s.team?.org) return 0;
  const org = s.scene.orgs[s.team.org];
  if (!org) return 0;
  const str = orgStrength(s.scene, org, overallOf(s.me.attrs));
  const [lo, hi] = T.facility;
  const full = lo + (hi - lo) * clampN((str - 74) / 20, 0, 1);
  return s.team.kind === "academy" ? full * 0.8 : full;
}

/** After an event: how the coach and the group see him. */
export function moveTrust(s: PlayerSave, rating: number, over: number): void {
  s.me.form = round2(clampN(s.me.form * PC_FORM.decay + (rating - PC_FORM.expected) * PC_FORM.perRating, -PC_FORM.max, PC_FORM.max));
  if (!s.team) return;
  s.team.trust = clampN(s.team.trust + (rating - PC_FORM.expected) * 5 + clampN(over, -3, 3) * 1.6, 0, 100);
  s.team.chem = clampN(s.team.chem + T.chemEvent + clampN(over, -2, 3), 0, 100);
}
