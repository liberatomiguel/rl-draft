"use client";

/** Player Career: his car as the 3D engine takes it: what is on it, and whose crest a club decal carries. */

import { useMemo } from "react";
import { orgById } from "@/data";
import { tagOf } from "@/engine/career/viewerScript";
import type { PlayerSave } from "@/engine/player/types";
import type { CarConfig, CarLook, ClubMark } from "@/lib/garage/config";
import { clubColorOf } from "@/lib/orgColor";
import { carOn } from "@/engine/player/garage";
import { crestOfName } from "../crest";

/** His team's crest and colours; with no team, the ones drawn from his own name. */
function markOf(s: Pick<PlayerSave, "me" | "team">): ClubMark {
  const org = s.team?.org;
  const name = s.team?.name ?? s.me.name;
  if (org && orgById.has(org)) {
    const c = clubColorOf({ realOrgRef: org, colors: { primary: "" } });
    return { org, colors: { primary: c.field, secondary: c.ink }, tag: tagOf(name) };
  }
  const c = crestOfName(name, s.team?.crest);
  return { crest: c.crestId, colors: c.colors, tag: c.abbrev };
}

/** The look of his car on a side of the pitch, or of one he is trying things on; the same object while nothing on it changes. */
export function useCarLook(s: Pick<PlayerSave, "me" | "team" | "garage">, side: CarLook["team"] = "blue", config: CarConfig = carOn(s.garage, side)): CarLook {
  const key = JSON.stringify({ ...config, team: side, club: markOf(s) } satisfies CarLook);
  return useMemo(() => JSON.parse(key) as CarLook, [key]);
}
