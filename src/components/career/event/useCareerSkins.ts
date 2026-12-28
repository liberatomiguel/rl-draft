"use client";

/** Road to Worlds: the six cars of the 3D match. A club's players drive its decal; whoever has no club, or a small one, his own car. The manager's club earns its decal (`clubDecalEarned`). */

import { TEAM_CARS_FROM } from "@/config/playerGarage";
import { useCarSkins, type DressedCar } from "@/components/garage/useCarSkins";
import { orgCrestFor } from "@/components/career/OrgMark";
import { orgById } from "@/data";
import { clubDecalEarned } from "@/engine/career/clubCar";
import { tagOf } from "@/engine/career/viewerScript";
import type { CareerSave } from "@/engine/career/types";
import type { TournamentTeam } from "@/engine/types";
import type { CarLook, ClubMark } from "@/lib/garage/config";
import { orgMark, strangerLook, teamLook } from "@/lib/garage/look";
import { useProfileStore } from "@/store/profileStore";

/** The car of the manager's own club, in its decal. */
export function clubLook({ identity }: Pick<CareerSave, "identity">, side: CarLook["team"]): CarLook {
  const org = identity.realOrgRef;
  const real = org ? orgMark(org, identity.abbrev) : null;
  return teamLook(real ? org! : identity.orgName, real ?? { crest: identity.crestId, colors: identity.colors, tag: identity.abbrev }, side);
}

/** A rival's club, or null when its players bring their own cars. */
function rivalClub(save: CareerSave, team: TournamentTeam): { ref: string; mark: ClubMark } | null {
  const real = orgById.has(team.id) ? orgMark(team.id, tagOf(team.name)) : null;
  if (real) return { ref: team.id, mark: real };
  if (team.rating.avgPlayerOverall < TEAM_CARS_FROM) return null;
  const c = orgCrestFor(save, team.id, team.name);
  return { ref: team.id, mark: { crest: c.crestId, colors: c.colors, tag: c.abbrev } };
}

/** The rival is the viewer's blue side, the club the orange one. */
export function useCareerSkins(save: CareerSave, me: TournamentTeam, opp: TournamentTeam) {
  const marks = useProfileStore((s) => s.careerMarks);
  const rival = rivalClub(save, opp);
  const ours = clubDecalEarned(save, marks) ? clubLook(save, "orange") : null;
  const cars: DressedCar[] = [
    ...me.playerNames.slice(0, 3).map((n, i) => ({ car: 3 + i, look: ours ?? strangerLook(n, "orange") })),
    ...opp.playerNames.slice(0, 3).map((n, i) => ({ car: i, look: rival ? teamLook(rival.ref, rival.mark, "blue") : strangerLook(n, "blue") })),
  ];
  return useCarSkins(cars);
}
