"use client";

/**
 * The Home's other ways to play, one tile each with its own picture: the daily
 * challenge, the quiz, the challenges, the friends league and the duel. The
 * picture is cut at the game's angle; the state of today sits under the title.
 */

import type { ReactNode } from "react";
import { cx } from "@/lib/util";
import { AppLink } from "@/components/ui/AppLink";
import { ChevronRightIcon } from "@/components/ui/icons";
import { badgeArtSrc, specialPhotoSrc } from "@/lib/assets";
import { HOME_TILE_PHOTOS } from "./homeCards";

export function HomeTile({
  title,
  line,
  state,
  art,
  className,
  href,
  onClick,
  disabled,
  ...warm
}: {
  title: string;
  /** One short fact under the title; reserved when it lands late. */
  line?: ReactNode;
  /** Today's result, in place of the chevron. */
  state?: ReactNode;
  art: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  /** Nothing left to play today. */
  disabled?: boolean;
  onPointerEnter?: (e: React.PointerEvent) => void;
  onFocus?: () => void;
}) {
  const cls = cx(
    "group panel flex min-w-0 flex-col overflow-hidden text-left transition-[transform,background-color] duration-200",
    !disabled && "hover:-translate-y-0.5 hover:bg-surface-strong",
    className,
  );
  const body = (
    <>
      <span aria-hidden className="tile-art relative block h-24 w-full overflow-hidden sm:h-28">{art}</span>
      <span className="flex w-full flex-1 flex-col p-3 sm:p-4">
        <span className="flex items-start justify-between gap-2">
          <span className="display text-[17px] font-bold uppercase leading-[1.1] text-ink sm:text-lg">{title}</span>
          {disabled ? null : <ChevronRightIcon className="mt-0.5 size-4 shrink-0 text-faint transition-colors group-hover:text-ink max-[359px]:hidden" />}
        </span>
        {line || state ? (
          <span className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[13px] leading-snug text-sub">
            {line ? <span className="min-w-0">{line}</span> : null}
            {state}
          </span>
        ) : null}
      </span>
    </>
  );
  if (href) return <AppLink href={href} className={cls}>{body}</AppLink>;
  return <button type="button" onClick={onClick} disabled={disabled} className={cls} {...warm}>{body}</button>;
}

/** Today's date, as the challenge changes with the day. */
export function DailyArt({ day }: { day: number | null }) {
  return (
    <span className="tile-ground flex h-full items-center justify-center bg-orange">
      <span className="display text-[5.5rem] font-bold leading-none tabular-nums text-paper-ink sm:text-[6.5rem]">{day ?? "\u00a0"}</span>
    </span>
  );
}

/** A player nobody can name yet. */
export function QuizArt() {
  const src = specialPhotoSrc(HOME_TILE_PHOTOS.quiz, 128);
  return (
    <span className="tile-ground flex h-full items-center justify-center bg-[#2158ee]">
      {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts */}
      {src ? <img src={src} alt="" decoding="async" className="absolute inset-0 size-full scale-125 object-cover object-[center_22%] opacity-60 blur-[7px] grayscale" /> : null}
      <span className="display relative text-[4.75rem] font-bold leading-none text-paper sm:text-[5.5rem]">?</span>
    </span>
  );
}

export function ChallengesArt() {
  return (
    <span className="tile-ground flex h-full items-center justify-center bg-[#8f1d2c]">
      {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts */}
      <img src={badgeArtSrc("on-target", 160)} alt="" decoding="async" className="h-[8.5rem] w-[8.5rem] object-contain sm:h-40 sm:w-40" />
    </span>
  );
}

/** The bracket the league ends in. */
export function LeagueArt() {
  return (
    <span className="tile-ground flex h-full items-center justify-center bg-[#1a48d2]">
      <svg viewBox="0 0 240 100" className="h-full w-auto" fill="none" stroke="#f3efe6" strokeWidth="4" strokeLinejoin="round">
        <path d="M14 14h38v24H14M52 26h26M14 62h38v24H14M52 74h26M78 26v48M78 50h22" />
        <path d="M226 14h-38v24h38M188 26h-26M226 62h-38v24h38M188 74h-26M162 26v48M162 50h-22" />
        <rect x="102" y="34" width="36" height="32" rx="3" fill="#ff6a1a" stroke="none" />
      </svg>
    </span>
  );
}

/** Two players, one on each side. */
export function DuelArt() {
  const side = (id: string, right: boolean) => {
    const src = specialPhotoSrc(id, 256);
    return (
      <span className={cx("absolute inset-y-0 w-[58%] overflow-hidden", right ? "right-0 bg-[#2158ee] [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]" : "left-0 bg-orange [clip-path:polygon(0_0,100%_0,84%_100%,0_100%)]")}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts */}
        {src ? <img src={src} alt="" decoding="async" className="size-full object-cover object-[center_18%] mix-blend-luminosity" /> : null}
      </span>
    );
  };
  return (
    <span className="block h-full bg-paper">
      {side(HOME_TILE_PHOTOS.duelLeft, false)}
      {side(HOME_TILE_PHOTOS.duelRight, true)}
    </span>
  );
}
