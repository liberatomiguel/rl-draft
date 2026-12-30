"use client";

/** Player Career: what a post shows (PC150): the goal of a clip, or a picture of what it is about. A few are only words. */

import type { PlayerCopy } from "@/content/playerCopy";
import type { FeedPost } from "@/engine/player/feed";
import type { EventKind, PhotoId, PlayerSave, Post, PostId } from "@/engine/player/types";
import { cx } from "@/lib/util";
import { CarStill } from "../garage/CarStage";
import { DrillArt } from "../profile/DrillArt";
import { TeamMark, colorOf } from "../shared";
import { Goal } from "./Goal";
import { Thumb } from "./Thumb";

const OWN: Partial<Record<PostId, PhotoId>> = { win: "cup", call: "cup", rival: "rival", team: "team", setup: "setup", clip: "train", day: "train" };

/** One of his photos, small or in a post. */
export function Photo({ C, s, a, run, className }: { C: PlayerCopy; s: PlayerSave; a: PhotoId; run?: { k: EventKind; place: number }; className?: string }) {
  const c = colorOf(s);
  if (a === "train") return <DrillArt p="freeplay" tone={c.accent} className={cx("aspect-video", className)} />;
  if (a === "car")
    return (
      <span aria-hidden className={cx("relative grid aspect-video place-items-center overflow-hidden", className)} style={{ background: `radial-gradient(90% 120% at 50% 10%, color-mix(in srgb, ${c.field} 80%, white), ${c.field} 55%, color-mix(in srgb, ${c.field} 55%, black))` }}>
        <span className="absolute inset-x-[14%] bottom-[14%] h-[12%] rounded-[50%] bg-black/35 blur-md" />
        <CarStill s={s} className="relative w-[74%]" />
      </span>
    );
  return <Thumb C={C} s={s} t={a} plain run={run} className={className} />;
}

export function PostArt({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: Pick<Post, "k" | "p" | "clip" | "art"> }) {
  if (x.clip) return <Goal C={C} s={s} x={x.clip} className="mt-3" />;
  const a = x.art ?? OWN[x.k] ?? "none";
  if (a === "none") return null;
  return <Photo C={C} s={s} a={a} run={x.p.event ? { k: x.p.event as EventKind, place: Number(x.p.place ?? 1) } : undefined} className="mt-3 w-full rounded-xl" />;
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
