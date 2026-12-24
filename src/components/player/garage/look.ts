"use client";

/** Player Career: his car as the 3D engine takes it: what is on it, and whose crest a club decal carries. */

import { useMemo } from "react";
import { proceduralCrestFor } from "@/components/career/OrgMark";
import { orgById } from "@/data";
import { tagOf } from "@/engine/career/viewerScript";
import type { PlayerSave } from "@/engine/player/types";
import type { CarConfig, CarLook, ClubMark } from "@/lib/garage/config";
import { clubColorOf } from "@/lib/orgColor";

/** His team's crest and colours; with no team, the ones drawn from his own name. */
function markOf(s: Pick<PlayerSave, "me" | "team">): ClubMark {
  const org = s.team?.org;
  const name = s.team?.name ?? s.me.name;
  if (org && orgById.has(org)) {
    const c = clubColorOf({ realOrgRef: org, colors: { primary: "" } });
    return { org, colors: { primary: c.field, secondary: c.ink }, tag: tagOf(name) };
  }
  const c = proceduralCrestFor(name, name);
  return { crest: c.crestId, colors: c.colors, tag: c.abbrev };
}

/** The turntable's ring: the side his colour is closer to. */
function sideOf(hex: string): CarLook["team"] {
  const n = Number.parseInt(hex.slice(1), 16);
  return (n & 255) > ((n >> 16) & 255) ? "blue" : "orange";
}

/** The look of his car, or of one he is trying things on; the same object while nothing on it changes. */
export function useCarLook(s: Pick<PlayerSave, "me" | "team" | "garage">, config: CarConfig = s.garage.config): CarLook {
  const key = JSON.stringify({ ...config, team: sideOf(config.primary), club: markOf(s) } satisfies CarLook);
  return useMemo(() => JSON.parse(key) as CarLook, [key]);
}
