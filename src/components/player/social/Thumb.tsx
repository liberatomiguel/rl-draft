"use client";

/**
 * Player Career: the cover of a recording (PC145, PC155). A calm scene of what it is about, and a frame for its format: a
 * video is a poster, a live is the stream as it looks, a guide is a sheet with its steps. Everything on it is his: his
 * car, his friend's, the cup he played, his club, what is on his desk. Sizes are in the cover's own width, so the big one
 * and the one in a list are the same picture.
 */

import { useMemo, type ReactNode } from "react";
import { GEAR, type ContentKind } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { gearLevel } from "@/engine/player/life";
import { matesOf } from "@/engine/player/team";
import type { ContentTopic, PlayerSave, Reel } from "@/engine/player/types";
import { LookStill } from "@/components/garage/Car";
import type { CarId } from "@/lib/garage/config";
import { strangerLook } from "@/lib/garage/look";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { FriendCar } from "../friend/FriendCar";
import { CarStill } from "../garage/CarStage";
import { Cup } from "../profile/art";
import { DrillArt } from "../profile/DrillArt";
import { ItemArt } from "../room/ItemArt";
import { colorOf, TeamMark } from "../shared";

/** Minutes of a video of it, for the corner. */
const LONG: Record<ContentTopic, string> = { cup: "14:20", stage: "31:05", move: "08:12", friend: "12:47", team: "17:33", rival: "10:58", fans: "15:41", car: "09:26", setup: "06:39" };

const At = ({ at, children }: { at: string; children: ReactNode }) => <span className={cx("absolute", at)}>{children}</span>;
/** His own car looks to the left in its picture: on the left of a duel it is turned round. */
const Mine = ({ s, at, turned }: { s: PlayerSave; at: string; turned?: boolean }) => (
  <At at={at}>
    <CarStill s={s} className={turned ? "-scale-x-100" : undefined} />
  </At>
);

/** One flat ground, with a wide disc a shade lighter behind what stands on it. */
const Floor = ({ c, x = 66 }: { c: string; /** Where the disc stands, across. */ x?: number }) => (
  <span className="absolute inset-0" style={{ background: c }}>
    <span className="absolute aspect-square w-[78%] -translate-x-1/2 rounded-full bg-white/[0.07]" style={{ left: `${x}%`, top: "12%" }} />
  </span>
);
/** A line of so many letters fills the cover, at one unit of its width a letter. */
const fit = (words: string, size: number, wide: number): string => `${Math.min(size, wide / words.length)}cqw`;

/** The three bodies of the game, side by side. */
function Body({ car, name }: { car: CarId; name: string }) {
  const look = useMemo(() => ({ ...strangerLook(name, "blue"), car }), [car, name]);
  return <LookStill look={look} className="w-full" />;
}

/** The two of a duel, face to face over a cut. */
const Duel = ({ s, name, left, right }: { s: PlayerSave; name: string; left: string; right: string }) => (
  <>
    <svg viewBox="0 0 160 90" className="absolute inset-0 size-full">
      <rect width="160" height="90" fill={right} />
      <path d="M0 0H94L66 90H0Z" fill={left} />
    </svg>
    <Mine s={s} turned at="bottom-[5%] left-[-2%] w-[53%]" />
    <At at="bottom-[5%] right-[-2%] w-[53%]">
      <FriendCar name={name} side="orange" />
    </At>
  </>
);

/** What it is about, without a word on it. */
function Scene({ s, t, run }: { s: PlayerSave; t: ContentTopic; run: Reel["run"] }) {
  switch (t) {
    case "cup":
      return (
        <>
          <Floor c="#16245a" x={74} />
          <At at="right-[5%] top-[7%] h-[86%] w-[38%]">
            <Cup k={(run ?? s.runs?.at(-1))?.k ?? "local"} className="size-full" />
          </At>
          <Mine s={s} turned at="bottom-[1%] left-[0%] w-[56%]" />
        </>
      );
    case "stage":
      return (
        <>
          <Floor c="#2b2160" />
          <At at="right-[-1%] top-[20%] h-[78%] w-[66%]">
            <ItemArt id="monitor" level={3} className="size-full" />
          </At>
          <Mine s={s} turned at="bottom-[0%] left-[-1%] w-[44%]" />
        </>
      );
    case "move":
      return (
        <span className="absolute inset-0 origin-[40%_20%] scale-[1.2]">
          <DrillArt p="aerial" tone={colorOf(s).accent} className="!absolute inset-0 size-full" />
        </span>
      );
    case "friend":
      return <Duel s={s} name={s.friend?.name ?? s.rival.name} left="#1b3a8f" right="#a8501c" />;
    case "rival":
      return <Duel s={s} name={s.rival.name} left="#141b33" right="#7d1526" />;
    case "team": {
      const [a, b] = matesOf(s);
      return (
        <>
          <Floor c={`color-mix(in srgb, ${colorOf(s).field} 48%, #0b1020)`} x={50} />
          {s.team ? (
            <At at="right-[7%] top-[9%] w-[17%]">
              <span className="grid aspect-square place-items-center rounded-[2.5cqw] bg-[#0b1020]">
                <TeamMark id={s.team.org} name={s.team.name} size="lg" className="!size-[78%]" />
              </span>
            </At>
          ) : null}
          {a ? (
            <At at="bottom-[13%] left-[-1%] w-[38%] -scale-x-100">
              <FriendCar name={a.n} />
            </At>
          ) : null}
          {b ? (
            <At at="bottom-[13%] right-[-1%] w-[38%]">
              <FriendCar name={b.n} />
            </At>
          ) : null}
          <Mine s={s} at="bottom-[-1%] left-[26%] w-[48%]" />
        </>
      );
    }
    case "fans":
      return (
        <>
          <Floor c="#0f3f46" />
          {["octane77", "mari_rl", "boostzin"].map((n, i) => (
            <At key={n} at={cx("w-[33%]", ["right-[1%] top-[22%]", "right-[25%] top-[36%]", "right-[1%] top-[55%]"][i])}>
              <FriendCar name={n} side="orange" />
            </At>
          ))}
          <Mine s={s} turned at="bottom-[2%] left-[-1%] w-[50%]" />
        </>
      );
    case "car":
      return (
        <>
          <Floor c="#1d2747" x={50} />
          <At at="bottom-[17%] left-[1%] w-[36%]">
            <Body car="fennec" name="kickoffking" />
          </At>
          <At at="bottom-[17%] right-[1%] w-[36%]">
            <Body car="dominus" name="lari.gg" />
          </At>
          <Mine s={s} at="bottom-[2%] left-[25%] w-[50%]" />
        </>
      );
    case "setup": {
      const of = (id: "pc" | "monitor" | "chair") => Math.max(1, gearLevel(s, id));
      return (
        <>
          <Floor c="#27324a" x={50} />
          <At at="bottom-[5%] right-[0%] h-[66%] w-[38%]">
            <ItemArt id="chair" level={of("chair")} className="size-full" />
          </At>
          <At at="bottom-[5%] left-[25%] h-[64%] w-[42%]">
            <ItemArt id="monitor" level={of("monitor")} className="size-full" />
          </At>
          <At at="bottom-[4%] left-[2%] h-[56%] w-[28%]">
            <ItemArt id="pc" level={of("pc")} className="size-full" />
          </At>
        </>
      );
    }
  }
}

/** The few words of a video's poster. */
function hookOf(C: PlayerCopy, s: PlayerSave, t: ContentTopic, run: Reel["run"]): string {
  const H = C.STUDIO.hook;
  if (t === "cup") return H.cup((run ?? s.runs?.at(-1))?.place ?? 0);
  if (t !== "setup") return H[t];
  const paid = (["pc", "monitor", "chair", "controller", "net"] as const).reduce((a, id) => a + GEAR[id].price.slice(1, (s.gear[id] ?? 0) + 1).reduce((x, y) => x + y, 0), 0);
  return paid ? formatMoney(paid) : H.free;
}

interface Frame { C: PlayerCopy; s: PlayerSave; t: ContentTopic; run: Reel["run"] }

/** A poster: the scene whole, and its words along the top. */
function VideoCover({ C, s, t, run }: Frame) {
  const words = hookOf(C, s, t, run);
  return (
    <>
      <Scene s={s} t={t} run={run} />
      <span className="display absolute left-[5%] top-[8%] whitespace-nowrap font-bold uppercase leading-none text-white" style={{ fontSize: fit(words, 11.5, 116) }}>
        {words}
      </span>
      <span className="absolute bottom-[4%] right-[3%] rounded-[1cqw] bg-black/80 px-[1.6cqw] py-[0.8cqw] text-[4cqw] font-semibold tabular-nums leading-none text-white @max-[11rem]:hidden">{LONG[t]}</span>
    </>
  );
}

const TALK = ["#8fb0ff", "#ffb36b", "#7fd6b0", "#d6a4ff", "#8fb0ff", "#ffb36b", "#7fd6b0", "#d6a4ff"];
/** The stream as it looks: the game, the chat down the side, his camera and the title under it. */
function LiveCover({ C, s, t, run }: Frame) {
  return (
    <span className="absolute inset-0 bg-[#0c1022]">
      <span className="@container absolute left-0 top-0 aspect-video w-[72%] overflow-hidden">
        <Scene s={s} t={t} run={run} />
      </span>
      <span className="absolute left-[3%] top-[5%] flex items-center gap-[1.4cqw] rounded-[1cqw] bg-[#c8102e] px-[1.8cqw] py-[1cqw] text-[4.2cqw] font-bold leading-none text-white">{C.STUDIO.live}</span>
      <span className="absolute bottom-0 left-0 flex h-[28%] w-[72%] items-center gap-[2.4cqw] px-[3%]">
        <span className="relative grid h-[74%] aspect-square shrink-0 place-items-center overflow-hidden rounded-[1.4cqw]" style={{ background: colorOf(s).field }}>
          <CarStill s={s} className="w-[108%]" />
        </span>
        <span className="line-clamp-2 min-w-0 text-[4.6cqw] font-semibold leading-[1.15] text-white first-letter:uppercase">{C.STUDIO.short[t]}</span>
      </span>
      <span className="absolute inset-y-0 right-0 flex w-[28%] flex-col justify-end gap-[2.6cqw] border-l border-white/10 bg-[#141a33] p-[2.6cqw]">
        {TALK.map((c, i) => (
          <span key={i} className="flex items-center gap-[1.4cqw]">
            <span className="size-[3.4cqw] shrink-0 rounded-full" style={{ background: c }} />
            <span className="h-[1.5cqw] rounded-full bg-white/45" style={{ width: `${[62, 38, 74, 50, 66, 44, 70, 34][i]}%` }} />
          </span>
        ))}
      </span>
    </span>
  );
}

/** A sheet of paper: what he teaches, its three steps, and the picture of it. */
function GuideCover({ C, s, t, run }: Frame) {
  const words = C.STUDIO.teach[t];
  const longest = Math.max(...words.split(" ").map((x) => x.length));
  return (
    <span className="absolute inset-0 bg-[#ece8dd] text-left text-[#111a3a]">
      <span className="absolute inset-y-[9%] left-[5%] flex w-[38%] flex-col justify-between">
        <span className="display text-balance font-bold uppercase leading-[0.95]" style={{ fontSize: fit("x".repeat(longest), 6.8, 54) }}>
          {words}
        </span>
        <span className="flex flex-col gap-[2cqw]">
          {[1, 2, 3].map((n) => (
            <span key={n} className="flex items-center gap-[1.8cqw]">
              <span className={cx("grid size-[6cqw] shrink-0 place-items-center rounded-full text-[3.6cqw] font-bold leading-none", n === 1 ? "bg-[#1f52e0] text-white" : "border-[0.4cqw] border-[#111a3a]/35")}>{n}</span>
              <span className={cx("h-[1.4cqw] rounded-full", n === 1 ? "bg-[#111a3a]" : "bg-[#111a3a]/25")} style={{ width: `${[58, 44, 52][n - 1]}%` }} />
            </span>
          ))}
        </span>
      </span>
      <span className="@container absolute right-[4%] top-1/2 aspect-video w-[51%] -translate-y-1/2 overflow-hidden rounded-[2cqw]">
        <Scene s={s} t={t} run={run} />
      </span>
      {/* From the first step to the picture, by hand. */}
      <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" fill="none" stroke="#1f52e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
        <path d="M60 82C82 88 104 86 112 76M106 78L112.5 75.5L114 82" />
      </svg>
    </span>
  );
}

const FRAME: Record<ContentKind, (x: Frame) => ReactNode> = { video: VideoCover, live: LiveCover, guide: GuideCover };

export function Thumb({ C, s, t, c = "video", run, plain, className }: { C: PlayerCopy; s: PlayerSave; t: ContentTopic; /** Its format: each has a frame of its own. */ c?: ContentKind; /** The event it was about, when it was recorded. */ run?: Reel["run"]; /** The scene alone, as a photo. */ plain?: boolean; className?: string }) {
  const Cover = FRAME[c];
  return (
    <span aria-hidden className={cx("@container relative isolate block aspect-video overflow-hidden rounded-lg", className)}>
      {plain ? <Scene s={s} t={t} run={run} /> : <Cover C={C} s={s} t={t} run={run} />}
    </span>
  );
}
