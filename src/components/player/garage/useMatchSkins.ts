"use client";

/** Player Career: the six cars of the 3D match. His own as he built it in the garage; a club's in the club's decal; everybody else's their own. */

import { TEAM_CARS_FROM } from "@/config/playerGarage";
import { useCarSkins, type DressedCar } from "@/components/garage/useCarSkins";
import type { MatchSide, PlayerSave } from "@/engine/player/types";
import { tagOf } from "@/engine/career/viewerScript";
import type { CarLook, ClubMark } from "@/lib/garage/config";
import { orgMark, strangerLook, teamLook } from "@/lib/garage/look";
import { crestOfName } from "../crest";
import { carOf } from "../match/script";
import { useCarLook } from "./look";

/** The club a side drives for; null: a ranked game, a team of friends, a small club. */
function clubOf(x: MatchSide): { ref: string; mark: ClubMark } | null {
  if (!x.n) return null;
  const real = x.real ? orgMark(x.id, tagOf(x.n)) : null;
  if (real) return { ref: x.id, mark: real };
  if (x.s < TEAM_CARS_FROM) return null;
  const c = crestOfName(x.n);
  return { ref: x.n, mark: { crest: c.crestId, colors: c.colors, tag: c.abbrev } };
}

/** `mine`: his side of the pitch, 0 blue, 1 orange; he is its first car. */
export function useMatchSkins(s: Pick<PlayerSave, "me" | "team" | "garage">, sides: readonly [MatchSide, MatchSide] | null, mine: 0 | 1) {
  const his = useCarLook(s, mine === 0 ? "blue" : "orange");
  const cars: DressedCar[] = [{ car: carOf(mine), look: his, body: his.car, mine: true, built: true }];
  sides?.forEach((x, i) => {
    const at = (i === 0 ? mine : 1 - mine) as 0 | 1;
    const side: CarLook["team"] = at === 0 ? "blue" : "orange";
    // His own club's ref is on his contract: his side of a match has a name of its own.
    const club = i === 0 && s.team?.org ? clubOf({ ...x, id: s.team.org }) : clubOf(x);
    x.players.forEach((p, k) => {
      if (i === 0 && k === 0) return;
      cars.push({ car: carOf(at) + k, look: club ? teamLook(club.ref, club.mark, side) : strangerLook(p.n, side) });
    });
  });
  return useCarSkins(cars);
}
