"use client";

/** Player Career: what a post shows (PC149): the goal of a clip, or a picture of what it is about. A few are only words. */

import type { PlayerCopy } from "@/content/playerCopy";
import type { FeedPost } from "@/engine/player/feed";
import type { ContentTopic, EventKind, PlayerSave, Post, PostId } from "@/engine/player/types";
import { DrillArt } from "../profile/DrillArt";
import { TeamMark, colorOf } from "../shared";
import { Goal } from "./Goal";
import { Thumb } from "./Thumb";

const COVER: Partial<Record<PostId, ContentTopic>> = { win: "cup", call: "cup", rival: "rival", team: "team", setup: "setup" };

export function PostArt({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: Pick<Post, "k" | "p" | "clip"> }) {
  if (x.clip) return <Goal C={C} s={s} x={x.clip} className="mt-3" />;
  const t = COVER[x.k];
  if (t) return <Thumb C={C} s={s} t={t} plain run={x.p.event ? { k: x.p.event as EventKind, place: Number(x.p.place ?? 1) } : undefined} className="mt-3 w-full rounded-xl" />;
  if (x.k === "clip" || x.k === "day") return <DrillArt p={x.k === "clip" ? "aerial" : "freeplay"} tone={colorOf(s).accent} className="mt-3 aspect-video w-full rounded-xl" />;
  return null;
}

/** The crest of who it is about, on the kinds that are about one team; his own cup when he won it. */
export function TheirArt({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: FeedPost }) {
  if (x.k === "meWon") return <Thumb C={C} s={s} t="cup" plain run={{ k: x.p.kind as EventKind, place: 1 }} className="mt-3 w-full rounded-xl" />;
  if (!x.ref || !(x.k === "result" || x.k === "move" || x.k === "lineup" || x.k === "meSigned")) return null;
  return (
    <span aria-hidden className="relative mt-3 grid aspect-[16/7] w-full place-items-center overflow-hidden rounded-xl bg-[#141d3d]">
      <span className="absolute inset-0 grid scale-[4.5] place-items-center opacity-[0.07]">
        <TeamMark id={x.ref.id} name={x.ref.n} size="lg" />
      </span>
      <span className="relative flex max-w-full flex-col items-center gap-2 px-4">
        <TeamMark id={x.ref.id} name={x.ref.n} size="lg" className="!size-16" />
        <span className="display max-w-full truncate text-xl font-bold uppercase leading-none text-ink">{x.ref.n}</span>
      </span>
    </span>
  );
}
