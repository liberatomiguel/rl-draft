"use client";

/**
 * The founding wizard's playstyle step: six pictures on the club's own colour,
 * each with its name and what it does for the team.
 */

import type { CSSProperties, ReactNode } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerColors } from "@/engine/career/types";
import type { StatKey } from "@/engine/types";
import { clubColorOf } from "@/lib/orgColor";
import { ChoiceTile } from "./SetupFrame";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const soft = { ...line, opacity: 0.4 } as const;

/** One flat drawing per playstyle, on a 160 × 90 pitch, in the club's ink. */
const ART: Record<StatKey, ReactNode> = {
  // The ball on its way into the goal.
  offense: (
    <>
      <path d="M112 74V24h30v50" {...line} />
      <path d="M112 41h30M112 58h30M127 24v50" {...soft} strokeWidth={2.5} />
      <path d="M18 66 66 50M30 74l24-8" {...soft} />
      <circle cx="86" cy="44" r="13" fill="currentColor" />
    </>
  ),
  // The goal, closed by a shield.
  defense: (
    <>
      <path d="M34 76V20h92v56" {...soft} />
      <path d="M80 26l26 9v17c0 15-11 24-26 30-15-6-26-15-26-30V35z" fill="currentColor" />
    </>
  ),
  // A climb, a turn and the ball at the top.
  mechanics: (
    <>
      <path d="M16 76c34 0 58-8 60-28 1-14-19-16-20-3-1 16 34 19 58-10" {...line} />
      <path d="M12 82h136" {...soft} strokeWidth={2.5} />
      <circle cx="129" cy="25" r="12" fill="currentColor" />
    </>
  ),
  // The same level, game after game.
  consistency: (
    <>
      {[24, 46, 68, 90, 112].map((x) => <rect key={x} x={x} y="34" width="14" height="44" rx="2" fill="currentColor" opacity={0.4} />)}
      <path d="M16 26h122" {...line} />
    </>
  ),
  // Seasons on the sleeve.
  experience: (
    <>
      <path d="M44 38l36-18 36 18" {...line} />
      <path d="M44 57l36-18 36 18" {...line} />
      <path d="M44 76l36-18 36 18" {...soft} />
    </>
  ),
  // The clock at zero.
  clutch: (
    <>
      <circle cx="80" cy="48" r="31" {...line} />
      <path d="M80 48V28" {...line} />
      <path d="M70 8h20M108 20l7-7" {...line} />
      <path d="M80 17a31 31 0 0 1 0 62z" fill="currentColor" opacity={0.3} />
    </>
  ),
};

export function PlaystyleStep({ C, names, order, value, colors, onPick }: {
  C: CareerCopy;
  names: Record<StatKey, string>;
  order: readonly StatKey[];
  value: StatKey;
  colors: CareerColors;
  onPick: (key: StatKey) => void;
}) {
  const club = clubColorOf({ colors });
  return (
    <div
      className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3"
      role="radiogroup"
      aria-label={C.wizard.identityBuff}
      style={{ "--club": club.field, "--club-ink": club.ink } as CSSProperties}
    >
      {order.map((key) => (
        <ChoiceTile key={key} active={value === key} onPick={() => onPick(key)} className="flex flex-col overflow-hidden !p-1.5">
          <span aria-hidden className="grid w-full place-items-center rounded-lg bg-club py-3 text-club-ink sm:py-5">
            <svg viewBox="0 0 160 90" className="h-16 w-full sm:h-24">{ART[key]}</svg>
          </span>
          <span className="block px-2 pb-2.5 pt-3 sm:px-2.5">
            <span className="display block text-lg font-bold leading-tight text-ink sm:text-xl">{names[key]}</span>
            <span className="mt-1 block text-[13px] leading-snug text-sub sm:text-sm">{C.wizard.playstyleHelp[key]}</span>
          </span>
        </ChoiceTile>
      ))}
    </div>
  );
}
