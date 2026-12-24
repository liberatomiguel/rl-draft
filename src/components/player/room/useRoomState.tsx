"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { proceduralCrestFor } from "@/components/career/OrgMark";
import { UserCrest } from "@/components/career/UserCrest";
import { GEAR_IDS } from "@/config/playerCareer";
import { orgById } from "@/data";
import { gearLevel } from "@/engine/player/life";
import { topPeak } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { orgLogoSrc, rankSrc } from "@/lib/assets";
import { colorOf, rankOf } from "../shared";
import { SCREEN_SRC, type RoomState } from "./roomApi";

/** His room as the engine takes it; the same object while nothing in it changes. `crest` has to be on the page: a drawn crest is read from it. */
export function useRoomState(s: PlayerSave): { state: RoomState; crest: ReactNode } {
  const host = useRef<HTMLSpanElement>(null);
  const [drawn, setDrawn] = useState<string | null>(null);
  const org = s.team?.org && orgById.has(s.team.org) ? s.team.org : null;
  const club = !org && s.team ? s.team.name : null;
  const look = club ? proceduralCrestFor(club, club) : null;

  useEffect(() => {
    const svg = host.current?.querySelector("svg");
    if (!svg) return setDrawn(null);
    const copy = svg.cloneNode(true) as SVGSVGElement;
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copy.setAttribute("width", "256");
    copy.setAttribute("height", "256");
    setDrawn(`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`);
  }, [club]);

  const c = colorOf(s);
  const titles = { worlds: 0, majors: 0, regionals: 0, others: 0 };
  for (const t of s.titles) titles[t.kind === "worlds" ? "worlds" : t.kind === "major" ? "majors" : t.kind === "regional" ? "regionals" : "others"]++;
  const key = JSON.stringify({
    gear: Object.fromEntries(GEAR_IDS.map((id) => [id, gearLevel(s, id)])),
    lux: s.lux,
    color: c.accent,
    ink: c.ink,
    crest: org ? orgLogoSrc(org, 256) : drawn,
    emblem: rankSrc("profile", rankOf(topPeak(s)).badge.id),
    screen: SCREEN_SRC,
    titles,
  } satisfies RoomState);
  return {
    state: useMemo(() => JSON.parse(key) as RoomState, [key]),
    crest: look ? (
      <span ref={host} hidden>
        <UserCrest crestId={look.crestId} colors={look.colors} abbrev={look.abbrev} size="lg" />
      </span>
    ) : null,
  };
}
