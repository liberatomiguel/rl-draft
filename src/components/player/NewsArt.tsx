"use client";

/**
 * Player Career: a story's picture, in the manager's newsroom style (PC80). Two teams split the frame on their own
 * colours at the game's angle, with what happened between them; one team fills it; a story about him has his car in
 * it; one about nobody stands on the stage's blue.
 */

import type { CSSProperties, ReactNode } from "react";
import { orgById } from "@/data";
import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave, WireRef } from "@/engine/player/types";
import type { WireStory } from "@/engine/player/wire";
import { ArrowLeftIcon, QuestionIcon, TrophyIcon } from "@/components/ui/icons";
import { clubColorOf, type ClubColor } from "@/lib/orgColor";
import { cx } from "@/lib/util";
import { colorOfTeam, pairOf } from "./compete/bits";
import { CarStill } from "./garage/CarStage";
import { colorOf, num, TeamMark } from "./shared";

const STAGE: ClubColor = { ...clubColorOf({ colors: { primary: "#1f52e0" } }), field: "#1f52e0", ink: "#ffffff", tone: "light" };
const STRIPES = "repeating-linear-gradient(125deg, rgba(255, 255, 255, 0.05) 0 2px, transparent 2px 9px)";
const CUT: CSSProperties = { width: "calc(50% + 1.5rem)", paddingRight: "1.5rem", clipPath: "polygon(0 0, 100% 0, calc(100% - 3rem) 100%, 0 100%)" };
const REST: CSSProperties = { width: "calc(50% + 1.5rem)", paddingLeft: "1.5rem" };

/** A story stands on the colour of the team it is about; one about him, on his; about nobody, on the stage's blue. */
export const storyGround = (s: PlayerSave, x: WireStory): ClubColor => (x.refs[0] ? colorOfTeam(x.refs[0]) : x.me ? colorOf(s) : STAGE);

type Size = "lead" | "card" | "thumb";
const MARK: Record<Size, string> = { lead: "!size-16 sm:!size-28", card: "!size-14", thumb: "!size-8" };

/** A team on its colour, its crest large behind it. */
function Tile({ t, size, beside, className, style }: { t: WireRef; size: Size; /** The team on the other side: a ground too close to its own goes neutral. */ beside?: WireRef; className?: string; style?: CSSProperties }) {
  const own = colorOfTeam(t);
  const side = beside ? pairOf(beside, t)[1] : own;
  const c: ClubColor = side.field === own.field ? own : { ...own, ...side, tone: side.ink === "#ffffff" ? "light" : "dark" };
  const real = Boolean(t.id && orgById.has(t.id));
  return (
    <span className={cx("club-tile relative flex items-center justify-center overflow-hidden", className)} data-club-ink={c.tone} data-mark={real ? c.mark : "crest"} style={{ "--club": c.field, color: c.ink, ...style } as CSSProperties}>
      {size === "thumb" ? null : (
        <span aria-hidden className="pointer-events-none absolute -right-[12%] top-1/2 aspect-square h-[190%] -translate-y-1/2 opacity-[0.13] [&>*]:!size-full">
          <TeamMark id={t.id} name={t.n} size="lg" />
        </span>
      )}
      <TeamMark id={t.id} name={t.n} size={size === "thumb" ? "sm" : "lg"} className={cx("relative", MARK[size], !real && "[filter:drop-shadow(0_0_1.5px_#fff)_drop-shadow(0_0_1.5px_#fff)]")} />
    </span>
  );
}

/** What stands for a story without a team: the cup, or a name nobody knows yet. */
const Sign = ({ x, className }: { x: WireStory; className?: string }) => (x.k === "prodigy" ? <QuestionIcon className={className} /> : <TrophyIcon className={className} />);

/** What happened, in a word or a figure: the series, the place, the rating. */
function factOf(C: PlayerCopy, x: WireStory): string | null {
  const { p } = x;
  if (p.a !== undefined && p.b !== undefined) return x.k === "duel" && p.won !== undefined && !Number(p.won) ? `${p.b}-${p.a}` : `${p.a}-${p.b}`;
  if (x.k === "meResult" || x.k === "rivalWin") return C.place(Number(p.place ?? 1));
  if (x.k === "mvp" || x.k === "meMvp") return `MVP, ${num(C, Number(p.rating), 1)}`;
  if (x.k === "ladder") return `${num(C, Number(p.mmr))} MMR`;
  if (x.k === "meLadder" || x.k === "meBoard" || x.k === "meName") return `#${p.place}`;
  if (x.k === "worldsOff") return C.ARENA.off;
  if (x.k === "prodigy") return String(p.region);
  if (x.k === "relocate") return `${p.away} > ${p.region}`;
  if (x.k === "soon" || x.k === "eve" || x.k === "cupEve") return C.EVENT[p.kind as keyof PlayerCopy["EVENT"]];
  return null;
}

const SLAB = "display absolute -skew-x-[10deg] whitespace-nowrap rounded-[3px] bg-paper font-bold uppercase leading-none text-paper-ink shadow-lg";

/** `enter`: the two sides slide in (the breaking story). The caller sets the box. */
export function NewsArt({ C, s, x, size, enter, className }: { C: PlayerCopy; s: PlayerSave; x: WireStory; size: Size; enter?: boolean; className?: string }) {
  const { refs } = x;
  const c = storyGround(s, x);
  const lead = size === "lead";
  if (size === "thumb")
    return (
      <span aria-hidden className={cx("relative grid h-12 w-16 shrink-0 place-items-center overflow-hidden rounded-lg", className)} style={{ background: c.field, color: c.ink }}>
        {refs[0] ? <Tile t={refs[0]} size="thumb" className="size-full" /> : x.me ? <CarStill s={s} className="h-10 w-16" /> : <Sign x={x} className="size-6" />}
      </span>
    );
  const two = refs.length > 1 && !x.me;
  let picture: ReactNode;
  if (two || (refs.length > 1 && (x.k === "meUpset" || x.k === "duel")))
    picture = (
      <>
        <Tile t={refs[1]} beside={refs[0]} size={size} className={cx("!absolute inset-y-0 right-0", enter && "brk-right")} style={REST} />
        <Tile t={refs[0]} size={size} className={cx("!absolute inset-y-0 left-0", enter && "brk-left")} style={CUT} />
      </>
    );
  else if (x.me)
    // Him: the crest or the cup on one side, his car on the other.
    picture = (
      <>
        <span className={cx("absolute inset-y-0 right-0 flex w-[58%] items-center justify-center", enter && "brk-right")}>
          <CarStill s={s} className="h-full max-h-60 w-full" />
        </span>
        {refs[0] ? (
          <Tile t={refs[0]} size={size} className={cx("!absolute inset-0 -z-10 !justify-start pl-[12%] sm:pl-[14%]", enter && "brk-left")} />
        ) : (
          <span className={cx("absolute inset-y-0 left-0 flex w-[48%] items-center justify-center", enter && "brk-left")}><TrophyIcon className={lead ? "size-20 sm:size-32" : "size-14"} /></span>
        )}
      </>
    );
  else if (refs[0]) picture = <Tile t={refs[0]} size={size} className={cx("size-full", enter && "brk-left")} />;
  else
    picture = (
      <span className="flex size-full items-center justify-center">
        <Sign x={x} className={cx("absolute -right-6 top-1/2 -translate-y-1/2 opacity-15", lead ? "size-72" : "size-40")} />
        <Sign x={x} className={cx("relative", lead ? "size-20 sm:size-32" : "size-14", x.k === "worldsOff" && "opacity-60")} />
      </span>
    );
  const fact = factOf(C, x);
  const move = (x.k === "move" || x.k === "lineup" || x.k === "rumour") && refs.length > 1;
  return (
    <div aria-hidden className={cx("relative isolate overflow-hidden", className)} style={{ background: c.field, color: c.ink }}>
      {picture}
      <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: STRIPES }} />
      {move ? (
        // The club he joins stands first.
        <span className={cx(SLAB, "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", lead ? "px-3 py-2 sm:px-4 sm:py-2.5" : "px-2.5 py-1.5")}>
          {x.k === "rumour" ? <span className={lead ? "text-2xl" : "text-base"}>?</span> : <ArrowLeftIcon className={lead ? "size-6" : "size-4"} />}
        </span>
      ) : fact ? (
        <span className={cx(SLAB, "bottom-3", enter ? "right-4" : "left-4", lead ? "px-3 py-2 text-lg sm:px-4 sm:py-2.5 sm:text-2xl" : "px-2.5 py-1.5 text-sm")}>{fact}</span>
      ) : null}
    </div>
  );
}
