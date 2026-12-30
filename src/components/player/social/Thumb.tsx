"use client";

/**
 * Player Career: the cover of a recording (PC145), made the way a video's is: a loud ground, one big thing, and a few
 * words over it. Everything on it is his: his car, his friend's, the cup he played, his club, what is on his desk. Sizes
 * are in the cover's own width, so the big one and the one in a list are the same picture.
 */

import { useMemo, type CSSProperties, type ReactNode } from "react";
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

/** Two tones of one colour out of a point, flat. */
const rays = (a: string, b: string, at = "50% 60%"): CSSProperties => ({ background: `repeating-conic-gradient(from 4deg at ${at}, ${a} 0deg 10deg, ${b} 10deg 20deg)` });
const At = ({ at, children }: { at: string; children: ReactNode }) => <span className={cx("absolute", at)}>{children}</span>;
/** His own car looks to the left in its picture: on the left of a duel it is turned round. */
const Mine = ({ s, at, turned }: { s: PlayerSave; at: string; turned?: boolean }) => (
  <At at={at}>
    <CarStill s={s} className={turned ? "-scale-x-100" : undefined} />
  </At>
);

type Tone = "white" | "yellow" | "red";
const INK: Record<Tone, CSSProperties> = {
  white: { color: "#fff", WebkitTextStroke: "0.16em #0a0d14" },
  yellow: { color: "#ffd60a", WebkitTextStroke: "0.16em #0a0d14" },
  red: { color: "#fff", background: "#d90429", padding: "0.12em 0.28em 0.08em" },
};
/** A line of so many letters fills the cover, at one unit of its width a letter. */
const WIDE = 132;
/** The words of a cover, tilted, with an edge that reads on anything. */
function Hook({ children, at, tone = "white", size = 13, tilt = -4 }: { children: string; at: string; tone?: Tone; /** Of the cover's width. */ size?: number; tilt?: number }) {
  return (
    <span className={cx("cover-hook display absolute whitespace-nowrap font-bold uppercase leading-[0.92]", at)} style={{ fontSize: `${Math.min(size, WIDE / children.length)}cqw`, transform: `rotate(${tilt}deg)`, paintOrder: "stroke fill", ...INK[tone] }}>
      {children}
    </span>
  );
}

/** The three bodies of the game, for the tier list. */
function Body({ car, name }: { car: CarId; name: string }) {
  const look = useMemo(() => ({ ...strangerLook(name, "blue"), car }), [car, name]);
  return <LookStill look={look} className="h-full" />;
}

/** The two of a duel, face to face over a cut. */
const Duel = ({ s, name, left, right, zig }: { s: PlayerSave; name: string; left: string; right: string; zig?: boolean }) => (
  <>
    <svg viewBox="0 0 160 90" className="absolute inset-0 size-full">
      <rect width="160" height="90" fill={right} />
      <path d={zig ? "M0 0H92L78 30L90 34L70 62L80 66L66 90H0Z" : "M0 0H94L66 90H0Z"} fill={left} />
      <path d={zig ? "M92 0L78 30L90 34L70 62L80 66L66 90" : "M94 0L66 90"} fill="none" stroke="#fff" strokeWidth="2.4" />
    </svg>
    <Mine s={s} turned at="bottom-[4%] left-[-3%] w-[54%]" />
    <At at="bottom-[4%] right-[-3%] w-[54%]">
      <FriendCar name={name} side="orange" />
    </At>
  </>
);

function art(C: PlayerCopy, s: PlayerSave, t: ContentTopic, run: Reel["run"]): ReactNode {
  const H = C.STUDIO.hook;
  switch (t) {
    case "cup": {
      const last = run ?? s.runs?.at(-1);
      return (
        <>
          <span className="absolute inset-0" style={rays("#f2a900", "#de8f00", "72% 52%")} />
          <At at="right-[4%] top-[5%] h-[90%] w-[40%]">
            <Cup k={last?.k ?? "local"} className="size-full" />
          </At>
          <Mine s={s} turned at="bottom-[-1%] left-[-2%] w-[62%]" />
          <Hook at="left-[4%] top-[9%]" size={last && last.place > 2 ? 15 : 13.5} tone={last?.place === 1 ? "yellow" : "white"}>
            {last ? H.cup(last.place) : H.cup(0)}
          </Hook>
        </>
      );
    }
    case "stage":
      return (
        <>
          <span className="absolute inset-0 bg-[#5b21b6]" />
          <At at="left-[-3%] top-[17%] h-[84%] w-[74%]">
            <ItemArt id="monitor" level={3} className="size-full" />
          </At>
          {/* The chat, running. */}
          <span className="absolute inset-y-0 right-0 flex w-[33%] flex-col justify-end gap-[3cqw] bg-[#160a33] p-[2.6cqw] pb-[11cqw]">
            {["#ffd60a", "#4ade80", "#fb7185", "#60a5fa", "#ffd60a"].map((c, i) => (
              <span key={i} className="flex items-center gap-[1.6cqw]">
                <span className="size-[4.4cqw] shrink-0 rounded-full" style={{ background: c }} />
                <span className="h-[2.2cqw] rounded-full bg-white/75" style={{ width: `${[62, 38, 74, 50, 66][i]}%` }} />
              </span>
            ))}
          </span>
          <Hook at="left-[4%] top-[6%]" size={12} tone="red" tilt={-3}>
            {H.stage}
          </Hook>
        </>
      );
    case "move":
      return (
        <>
          <span className="absolute inset-0 origin-[30%_8%] scale-[1.3]">
            <DrillArt p="aerial" tone={colorOf(s).accent} className="!absolute inset-0 size-full" />
            {/* Drawn over the replay by hand. */}
            <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" fill="none" stroke="#ffd60a" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6">
              <path d="M34 48C32 36 62 32 66 46C69 62 36 68 32 54C31 49 36 42 46 40" />
              <path d="M70 34C82 20 98 20 108 32M99 32L109 33L111 23" />
            </svg>
          </span>
          <Hook at="left-[4%] top-[8%]" size={13} tone="yellow">
            {H.move}
          </Hook>
        </>
      );
    case "friend":
      return (
        <>
          <Duel s={s} name={s.friend?.name ?? s.rival.name} left="#1d4ed8" right="#f97316" />
          <Hook at="inset-x-0 top-[8%] text-center" size={12.5} tilt={-3}>
            {H.friend}
          </Hook>
        </>
      );
    case "rival":
      return (
        <>
          <Duel s={s} name={s.rival.name} left="#111827" right="#d90429" zig />
          <Hook at="left-[4%] top-[8%]" size={15} tone="yellow">
            {H.rival}
          </Hook>
        </>
      );
    case "team": {
      const c = colorOf(s);
      return (
        <>
          <span className="absolute inset-0" style={rays(`color-mix(in srgb, ${c.field} 84%, white)`, `color-mix(in srgb, ${c.field} 72%, white)`, "82% 28%")} />
          <span className="absolute right-[7%] top-[6%] grid aspect-square h-[46%] place-items-center rounded-[2.5cqw] bg-[#0b1020]">
            {s.team ? <TeamMark id={s.team.org} name={s.team.name} size="lg" className="!size-[80%]" /> : null}
          </span>
          {matesOf(s).slice(0, 2).map((p, i) => (
            <At key={p.id} at={cx("bottom-[14%] w-[40%]", i ? "right-[-2%] !bottom-[2%]" : "left-[-3%] -scale-x-100")}>
              <FriendCar name={p.n} />
            </At>
          ))}
          <Mine s={s} at="bottom-[-4%] left-[25%] w-[50%]" />
          <Hook at="left-[3%] top-[7%]" size={11} tone="red">
            {H.team}
          </Hook>
        </>
      );
    }
    case "fans":
      return (
        <>
          <span className="absolute inset-0" style={rays("#0d9488", "#0b7d73", "22% 70%")} />
          {["octane77", "mari_rl", "boostzin"].map((n, i) => (
            <At key={n} at={cx("w-[37%]", ["right-[-3%] top-[24%]", "right-[24%] top-[33%]", "right-[3%] top-[54%]"][i])}>
              <FriendCar name={n} side="orange" />
            </At>
          ))}
          <Mine s={s} turned at="bottom-[-3%] left-[-4%] w-[62%]" />
          <Hook at="left-[4%] top-[8%]" size={17} tone="yellow">
            {H.fans}
          </Hook>
        </>
      );
    case "car":
      return (
        <span className="absolute inset-0 flex flex-col gap-[0.8cqw] bg-[#0a0d14]">
          {(
            [
              ["S", "#ff5a5f", null],
              ["A", "#ffb020", "fennec"],
              ["B", "#ffe04a", "dominus"],
            ] as const
          ).map(([k, c, car]) => (
            <span key={k} className="flex min-h-0 flex-1 bg-[#252b3b]">
              <span className="display grid w-[18%] shrink-0 place-items-center text-[12cqw] font-bold leading-none text-[#0a0d14]" style={{ background: c }}>
                {k}
              </span>
              <span className="relative flex min-w-0 flex-1 items-center gap-[2cqw] px-[2cqw]">
                {car ? (
                  <>
                    <Body car={car} name="kickoffking" />
                    {car === "dominus" ? null : <Body car={car} name="lari.gg" />}
                  </>
                ) : (
                  <span className="display text-[17cqw] font-bold leading-none text-white">???</span>
                )}
              </span>
            </span>
          ))}
          <Mine s={s} at="right-[-3%] top-[16%] w-[54%]" />
        </span>
      );
    case "setup": {
      const of = (id: "pc" | "monitor" | "chair") => Math.max(1, gearLevel(s, id));
      const paid = (["pc", "monitor", "chair", "controller", "net"] as const).reduce((a, id) => a + GEAR[id].price.slice(1, (s.gear[id] ?? 0) + 1).reduce((x, y) => x + y, 0), 0);
      return (
        <>
          <span className="absolute inset-0" style={rays("#334155", "#2b3649", "50% 80%")} />
          <At at="bottom-[4%] right-[-3%] h-[74%] w-[44%]">
            <ItemArt id="chair" level={of("chair")} className="size-full" />
          </At>
          <At at="bottom-[4%] left-[23%] h-[72%] w-[46%]">
            <ItemArt id="monitor" level={of("monitor")} className="size-full" />
          </At>
          <At at="bottom-[2%] left-[0%] h-[66%] w-[32%]">
            <ItemArt id="pc" level={of("pc")} className="size-full" />
          </At>
          <Hook at="left-[4%] top-[6%]" size={14} tone="yellow">
            {paid ? H.setup(formatMoney(paid)) : H.free}
          </Hook>
        </>
      );
    }
  }
}

export function Thumb({ C, s, t, c, run, plain, className }: { C: PlayerCopy; s: PlayerSave; t: ContentTopic; /** A live says so in the corner; the rest have their length. */ c?: ContentKind; /** The event it was about, when it was recorded. */ run?: Reel["run"]; /** The picture alone, without its words. */ plain?: boolean; className?: string }) {
  return (
    <span aria-hidden className={cx("@container relative isolate block aspect-video overflow-hidden rounded-lg", plain && "[&_.cover-hook]:hidden", className)}>
      {art(C, s, t, run)}
      {c ? <span className={cx("absolute bottom-2 right-2 rounded px-1.5 py-0.5 text-[13px] font-semibold tabular-nums leading-tight text-white @max-[11rem]:hidden", c === "live" ? "bg-[#c8102e]" : "bg-black/85")}>{c === "live" ? C.STUDIO.live : LONG[t]}</span> : null}
    </span>
  );
}
