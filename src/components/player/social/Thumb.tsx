"use client";

/** Player Career: the picture of a recording (PC145). Who and what is in it, on a flat colour, the way a video's cover is. */

import type { ReactNode } from "react";
import type { ContentKind } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import type { ContentTopic, PlayerSave } from "@/engine/player/types";
import { TrophyIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { FriendCar } from "../friend/FriendCar";
import { CarStill } from "../garage/CarStage";
import { DrillArt } from "../profile/DrillArt";
import { ItemArt } from "../room/ItemArt";
import { colorOf, TeamMark } from "../shared";

const COLOR: Record<ContentTopic, string> = { cup: "#8a5a12", stage: "#6b3fa8", move: "#0f1c46", friend: "#1f4fd8", team: "#16735a", rival: "#a8321f", fans: "#0f6f8f", car: "#a02c5a", setup: "#38445f" };
/** Minutes of a video of it, for the corner. */
const LONG: Record<ContentTopic, string> = { cup: "14:20", stage: "31:05", move: "08:12", friend: "12:47", team: "17:33", rival: "10:58", fans: "15:41", car: "09:26", setup: "06:39" };

/** A picture of a car keeps its own box: where it goes is the box around it. */
const Car = ({ at, children }: { at: string; children: ReactNode }) => <span className={at}>{children}</span>;

const Versus = ({ s, name, side }: { s: PlayerSave; name: string; side: "blue" | "orange" }) => (
  <>
    <Car at="absolute bottom-[8%] left-[1%] w-[50%]"><CarStill s={s} /></Car>
    <Car at="absolute bottom-[8%] right-[1%] w-[50%]"><FriendCar name={name} side={side} /></Car>
    <span className="display absolute inset-x-0 top-[8%] text-center text-[1.75em] font-bold leading-none text-white">1v1</span>
  </>
);

function art(s: PlayerSave, t: ContentTopic): ReactNode {
  switch (t) {
    case "cup":
      return (
        <>
          <TrophyIcon className="absolute right-[8%] top-[12%] h-[70%] w-auto text-[#f5c542]" />
          <Car at="absolute bottom-[4%] left-[2%] w-[62%]"><CarStill s={s} /></Car>
        </>
      );
    case "stage":
      return (
        <>
          <ItemArt id="monitor" level={Math.max(1, s.gear.monitor ?? 1)} className="absolute bottom-[6%] left-[8%] h-[84%] w-[60%]" />
          <TrophyIcon className="absolute right-[7%] top-[24%] h-[52%] w-auto text-[#f5c542]" />
        </>
      );
    case "move":
      return <DrillArt p="aerial" tone={colorOf(s).accent} className="!absolute inset-0 size-full" />;
    case "friend":
      return <Versus s={s} name={s.friend?.name ?? s.rival.name} side="orange" />;
    case "rival":
      return <Versus s={s} name={s.rival.name} side="orange" />;
    case "team":
      return s.team ? (
        <>
          <span className="absolute right-[7%] top-1/2 grid h-[62%] aspect-square -translate-y-1/2 place-items-center rounded-xl bg-[#0b1020]">
            <TeamMark id={s.team.org} name={s.team.name} size="lg" className="!size-[72%]" />
          </span>
          <Car at="absolute bottom-[4%] left-[1%] w-[60%]"><CarStill s={s} /></Car>
        </>
      ) : null;
    case "fans":
      return (
        <>
          {["octane77", "mari_rl", "boostzin"].map((n, i) => (
            <Car key={n} at={cx("absolute w-[34%]", ["right-[2%] top-[4%]", "right-[24%] top-[20%]", "right-[1%] top-[42%]"][i])}><FriendCar name={n} side="orange" /></Car>
          ))}
          <Car at="absolute bottom-[2%] left-[1%] w-[56%]"><CarStill s={s} /></Car>
        </>
      );
    case "car":
      return (
        <>
          <span className="display absolute right-[9%] top-[10%] text-[4.5em] font-bold leading-none text-white/90">?</span>
          <Car at="absolute bottom-[3%] left-[4%] w-[70%]"><CarStill s={s} /></Car>
        </>
      );
    case "setup":
      return (
        <>
          <ItemArt id="pc" level={Math.max(1, s.gear.pc ?? 1)} className="absolute bottom-[8%] left-[6%] h-[72%] w-[34%]" />
          <ItemArt id="monitor" level={Math.max(1, s.gear.monitor ?? 1)} className="absolute bottom-[8%] left-[33%] h-[76%] w-[38%]" />
          <ItemArt id="chair" level={Math.max(1, s.gear.chair ?? 1)} className="absolute bottom-[6%] right-[2%] h-[80%] w-[30%]" />
        </>
      );
  }
}

export function Thumb({ C, s, t, c, tag, className }: { C: PlayerCopy; s: PlayerSave; t: ContentTopic; /** A live says so in the corner; the rest have their length. */ c?: ContentKind; tag?: ReactNode; className?: string }) {
  return (
    <span aria-hidden className={cx("relative isolate block aspect-video overflow-hidden rounded-lg text-[1rem]", className)} style={{ background: COLOR[t] }}>
      {/* A second tone cut at the game's angle: flat, no gradient. */}
      <span className="absolute inset-y-0 left-0 -z-10 w-[58%] bg-black/20" style={{ clipPath: "polygon(0 0, 100% 0, 78% 100%, 0 100%)" }} />
      {art(s, t)}
      {tag}
      {c ? <span className={cx("absolute bottom-2 right-2 rounded px-1.5 py-0.5 text-[13px] font-semibold tabular-nums leading-tight text-white", c === "live" ? "bg-[#c8102e]" : "bg-black/80")}>{c === "live" ? C.STUDIO.live : LONG[t]}</span> : null}
    </span>
  );
}
