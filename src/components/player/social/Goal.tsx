"use client";

/**
 * Player Career: a goal of his as a clip (PC149). The second, the score and the mechanic are the game's own; the picture is
 * drawn: his car, the ball, the net. It stands still until it is pressed. Only transform and opacity move.
 */

import { useEffect, useRef, useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import type { Clip, PlayerSave } from "@/engine/player/types";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { CarStill } from "../garage/CarStage";
import { clockText } from "../match/script";
import { colorOf, eventName } from "../shared";

const AIR: readonly string[] = ["aerial", "backboard", "airdribble", "redirect", "doubletap", "musty", "psycho", "flipreset", "doublereset"];
const MS = 1900;
/** Where the car and the ball are along the clip, in hundredths of the picture's width: x, y, turn. */
type Step = readonly [number, number, number];
const PATH = {
  air: { car: [[0, 0, 0], [17, -13, -24], [27, -20, -18], [40, -8, 8]], ball: [[0, 0, 0], [6, -5, 120], [40, -6, 420], [44, 3, 460]] },
  ground: { car: [[0, 0, 0], [15, 0, -3], [22, -1, -5], [32, 0, 0]], ball: [[0, 0, 0], [3, 0, 60], [40, -7, 420], [44, 3, 460]] },
  lob: { car: [[0, 0, 0], [13, -2, -9], [19, -2, -9], [28, 0, 0]], ball: [[0, 0, 0], [3, -2, 60], [22, -19, 260], [44, 3, 460]] },
} as const satisfies Record<string, { car: readonly Step[]; ball: readonly Step[] }>;
const AT = [0, 0.38, 0.72, 1];
/** Where the still is taken: the ball on its way in. */
const STILL = 0.55;

export function Goal({ C, s, x, className }: { C: PlayerCopy; s: PlayerSave; x: Clip; className?: string }) {
  const still = useMatchReducedMotion();
  const box = useRef<HTMLSpanElement>(null);
  const car = useRef<HTMLSpanElement>(null);
  const ball = useRef<HTMLSpanElement>(null);
  const flash = useRef<HTMLSpanElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  const c = colorOf(s);
  const air = x.m ? AIR.includes(x.m) : false;
  const path = PATH[air ? "air" : x.t % 2 ? "lob" : "ground"];
  const runs = useRef<Animation[]>([]);
  useEffect(() => {
    // The still is the clip itself, stopped: it needs the picture's own width.
    const make = () => {
      const w = (box.current?.clientWidth ?? 0) / 100;
      const at = (l: readonly Step[]): Keyframe[] => l.map(([dx, dy, r], i) => ({ transform: `translate(${dx * w}px, ${dy * w}px) rotate(${r}deg)`, offset: AT[i] }));
      const how: KeyframeAnimationOptions = { duration: MS, fill: "both", easing: "linear" };
      runs.current.forEach((a) => a.cancel());
      runs.current = [
        car.current!.animate(at(path.car), how),
        ball.current!.animate(at(path.ball), how),
        flash.current!.animate([{ opacity: 0, transform: "scale(0.3)" }, { opacity: 0, transform: "scale(0.3)", offset: 0.72 }, { opacity: 0.95, transform: "scale(1)", offset: 0.82 }, { opacity: 0.35, transform: "scale(1.25)" }], how),
        word.current!.animate([{ opacity: 0, transform: "scale(1.5)" }, { opacity: 0, transform: "scale(1.5)", offset: 0.76 }, { opacity: 1, transform: "scale(1)", offset: 0.88 }, { opacity: 1, transform: "scale(1)" }], how),
      ];
      runs.current.forEach((a) => (a.pause(), (a.currentTime = MS * STILL)));
      setOn(false);
    };
    make();
    const watch = new ResizeObserver(make);
    watch.observe(box.current!);
    return () => {
      watch.disconnect();
      runs.current.forEach((a) => a.cancel());
    };
  }, [path]);
  const play = () => {
    sfx.click();
    if (still) return runs.current.forEach((a) => (a.currentTime = MS));
    setOn(true);
    runs.current.forEach((a) => ((a.currentTime = 0), a.play()));
    runs.current[0].onfinish = () => setOn(false);
  };
  const where = x.q ? C.QUEUE[x.q] : x.k ? eventName(C, x.k) : "";
  const [a, b] = x.score;
  return (
    <button type="button" onClick={play} disabled={on} aria-label={`${C.SOCIAL.replay}. ${[where, `${a}:${b}`, clockText(x.t)].filter(Boolean).join(", ")}`} className={cx("group relative block w-full text-left", className)}>
      <span ref={box} aria-hidden className="@container relative isolate block aspect-video overflow-hidden rounded-xl bg-[#0b1537]">
        <svg viewBox="0 0 160 90" className="absolute inset-0 size-full">
          <rect width="160" height="58" fill="#0d1b48" />
          {/* The stands, the wall and the floor. */}
          <path d="M0 12H160M0 20H160M0 28H160" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="4" strokeDasharray="1.6 2.4" />
          <rect y="36" width="160" height="22" fill="#15296b" />
          <rect y="36" width="160" height="1.4" fill={c.accent} />
          <rect y="58" width="160" height="32" fill="#1b5e3c" />
          <path d="M0 58H160L160 66H0ZM0 76H160V90H0Z" fill="#ffffff" fillOpacity="0.05" />
          {/* The goal. */}
          <path d="M126 24H160V74H138L126 64Z" fill="#0a0f22" />
          <path d="M130 24V67M136 24V72M142 24V74M148 24V74M154 24V74M126 32H160M126 40H160M126 48H160M126 56H160M128 65H160" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="0.5" />
          <path d="M126 64V24H160" fill="none" stroke="#f97316" strokeWidth="2.4" />
          <path d="M126 64L138 74" stroke="#f97316" strokeWidth="2.4" />
        </svg>
        <span ref={flash} className="absolute right-[-6%] top-[14%] aspect-square w-[42%] rounded-full opacity-0" style={{ background: "radial-gradient(circle, #fff 0%, #ffd60a 28%, #f97316 50%, transparent 70%)" }} />
        <span ref={ball} className="absolute bottom-[17%] left-[44%] w-[9.5%]">
          <svg viewBox="0 0 20 20" className="block w-full">
            <circle cx="10" cy="10" r="9.4" fill="#d9dee8" stroke="#6b7385" strokeWidth="0.8" />
            <path d="M10 4.6L14.8 8.2L13 13.8H7L5.2 8.2ZM10 4.6V0.8M14.8 8.2L18.8 6.8M13 13.8L15.6 17.6M7 13.8L4.4 17.6M5.2 8.2L1.2 6.8" fill="#8f98ab" fillOpacity="0.5" stroke="#6b7385" strokeWidth="0.8" />
          </svg>
        </span>
        <span ref={car} className="absolute bottom-[7%] left-[9%] w-[36%]">
          <CarStill s={s} className="-scale-x-100" />
        </span>
        <span ref={word} className="display absolute inset-x-0 top-[24%] text-center text-[19cqw] font-bold uppercase leading-none text-white opacity-0" style={{ WebkitTextStroke: "0.14em #0a0d14", paintOrder: "stroke fill" }}>
          {C.SOCIAL.goal}
        </span>
        <span className="absolute left-2 top-2 flex max-w-[calc(100%-1rem)] items-stretch overflow-hidden rounded-md text-[13px] font-semibold leading-none tabular-nums">
          <span className="max-w-32 truncate px-2 py-1.5" style={{ background: c.field, color: c.ink }}>{x.us ?? s.me.name}</span>
          <span className="bg-[#0a0d14] px-2 py-1.5 text-white">{`${a}:${b}`}</span>
          {x.foe ? <span className="max-w-32 truncate bg-[#c2410c] px-2 py-1.5 text-white">{x.foe}</span> : null}
          <span className="bg-white px-2 py-1.5 text-[#0a0d14]">{clockText(x.t)}</span>
        </span>
        {on ? null : (
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-14 place-items-center rounded-full bg-black/70 transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="#fff">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
          </span>
        )}
        {x.m || where ? <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-1 text-[13px] font-semibold leading-none text-white">{[x.m ? C.MECH[x.m].n : "", where].filter(Boolean).join(", ")}</span> : null}
      </span>
    </button>
  );
}
