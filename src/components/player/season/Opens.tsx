"use client";

/** Player Career: what a chapter changes, each with the thing itself. */

import type { PlayerCopy } from "@/content/playerCopy";
import type { ProgramId } from "@/config/playerCareer";
import type { PlayerSave } from "@/engine/player/types";
import { RankBadge } from "@/components/ui/RankBadge";
import { DrillArt } from "../profile/DrillArt";
import { ItemArt } from "../room/ItemArt";
import { TeamMark, colorOf } from "../shared";

type Art = { drill: ProgramId } | { item: string; level?: number } | { clubs: true } | { own: true } | { rank: true };
/** In the order of the chapter's lines in the copy. */
const ART: readonly (readonly Art[])[] = [
  [{ drill: "freeplay" }, { item: "home", level: 0 }, { rank: true }],
  [{ drill: "teamplay" }, { item: "cup-others" }, { item: "controller", level: 2 }, { item: "poster" }],
  [{ clubs: true }, { item: "circuit" }, { item: "studio", level: 1 }],
  [{ own: true }, { item: "performance" }, { item: "driftcola" }],
  [{ item: "mechCoach" }, { item: "peakfuel" }, { item: "cup-regionals" }],
  [{ item: "jet" }, { item: "center", level: 2 }, { item: "academy" }],
  [{ item: "trophies" }, { item: "home", level: 5 }],
  [{ item: "trophies" }],
];

function Picture({ s, art }: { s: PlayerSave; art: Art | undefined }) {
  if (!art) return null;
  if ("drill" in art) return <DrillArt p={art.drill} tone={colorOf(s).accent} className="!absolute inset-0" />;
  if ("item" in art) return <ItemArt id={art.item} level={art.level} className="absolute inset-0 size-full p-2" />;
  if ("rank" in art) return <RankBadge rank={{ id: "champion", label: "champion" }} variant="menu" className="!size-20 sm:!size-24" />;
  if ("own" in art) return s.team ? <TeamMark id={s.team.org} name={s.team.name} size="lg" className="!size-16 sm:!size-20" /> : <ItemArt id="arena" className="absolute inset-0 size-full p-2" />;
  const clubs = Object.values(s.scene.orgs).filter((o) => o.real && o.r === s.me.region).slice(0, 3);
  return (
    <span className="flex items-center gap-2 sm:gap-4">
      {clubs.map((o, i) => (
        <TeamMark key={o.ref} id={o.ref} name={o.n} size="md" className={i ? "max-sm:hidden sm:!size-14" : "!size-14"} />
      ))}
    </span>
  );
}

export function Opens({ C, s, n }: { C: PlayerCopy; s: PlayerSave; n: number }) {
  const list = C.CHAPTER.list[n - 1].opens;
  return (
    <ul className={`grid gap-3 sm:gap-4 ${list.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : list.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {list.map((x, i) => (
        <li key={x} className="panel flex items-center overflow-hidden sm:flex-col sm:items-stretch">
          <span className="relative grid h-24 w-28 shrink-0 place-items-center overflow-hidden bg-white/[0.04] sm:h-36 sm:w-full">
            <Picture s={s} art={ART[n - 1]?.[i]} />
          </span>
          <span className="block min-w-0 px-4 py-3 text-[15px] font-semibold leading-snug text-ink sm:py-4">{x}</span>
        </li>
      ))}
    </ul>
  );
}
