"use client";

/** Player Career: a chat on his colour (PC91, PC141): the car of who writes, the lines arriving as they are typed, and his answers under them. The opening and every chat that comes later are this box. */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { HeavyTap } from "@/components/ui/HeavyTap";
import type { ClubColor } from "@/lib/orgColor";
import { cx } from "@/lib/util";
import { Field } from "../profile/Field";
import { FriendStage } from "./FriendCar";

export interface Said {
  t: string;
  mine?: true;
}
/** How long they type: a little for every letter, never long. */
const typing = (t: string) => Math.min(1500, 450 + t.length * 14);

function Dots({ label }: { label: string }) {
  return (
    <li role="status" aria-label={label} className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-3.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className="chat-dot size-1.5 rounded-full bg-sub" style={{ animationDelay: `${i * 0.16}s` }} />
      ))}
    </li>
  );
}

interface Press {
  t: string;
  on: () => void;
}
interface Props {
  c: ClubColor;
  as?: "h1" | "h2";
  name: string;
  /** Under the name: the rank, or who it is to him. */
  sub?: ReactNode;
  label: string;
  typing: string;
  you: string;
  /** Everything said so far; what comes after `had` is typed out. */
  log: readonly Said[];
  had?: number;
  /** His answers; without them the talk is over and `ends` closes it, the first being the one to press. */
  picks?: readonly Press[];
  ends: readonly Press[];
  /** Between the last line and the buttons, once everything is said. */
  note?: ReactNode;
  corner?: ReactNode;
  className?: string;
}

export function TalkBox({ c, as: H = "h2", name, sub, label, typing: types, you, log, had = 0, picks, ends, note, corner, className }: Props) {
  const still = useMatchReducedMotion();
  const [n, setN] = useState(had);
  const next = log[n];
  useEffect(() => {
    if (!next) return;
    const id = window.setTimeout(() => setN((x) => x + 1), still || next.mine ? 0 : typing(next.t));
    return () => window.clearTimeout(id);
  }, [n, next?.t, still]); // eslint-disable-line react-hooks/exhaustive-deps -- the line itself is the clock
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: still ? "instant" : "smooth" });
  }, [n, still]);
  // The answers keep their place while they type, so the chat does not jump.
  const rows = picks?.length ?? ends.length;
  return (
    <Field c={c} as="div" className={cx("rise-in flex overflow-hidden max-sm:flex-col", className)}>
      <header className="flex shrink-0 items-center gap-3 px-3 max-sm:h-24 sm:w-56 sm:flex-col sm:justify-center sm:gap-0 sm:px-4 sm:text-center lg:w-64">
        <FriendStage name={name} className="h-24 w-36 shrink-0 sm:h-40 sm:w-full" />
        <div className="min-w-0 sm:w-full">
          <H className="display truncate text-[1.5rem] font-bold leading-tight sm:mt-1 sm:text-[1.75rem]">{name}</H>
          {sub ? <p className="mt-0.5 flex items-center gap-1.5 text-[15px] font-semibold sm:justify-center">{sub}</p> : null}
        </div>
      </header>
      <div className="relative m-2 mt-0 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-[#0b1020] text-ink sm:m-3 sm:ml-0">
        {corner}
        <ul ref={list} aria-live="polite" aria-label={label} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6 [&>:first-child]:mt-auto">
          {log.slice(0, n).map((x, i, all) => (
            <li
              key={i}
              className={cx("w-fit max-w-[88%] shrink-0 rounded-2xl px-4 py-2.5 text-[17px] leading-snug sm:max-w-[75%] sm:text-lg", i >= had ? "rise-in" : "opacity-60", x.mine ? "my-2 self-end rounded-br-md font-semibold" : cx("bg-white/[0.08]", all[i + 1]?.mine === undefined && i < all.length - 1 ? undefined : "rounded-bl-md"))}
              style={x.mine ? { background: c.field, color: c.ink } : undefined}
            >
              {x.t}
            </li>
          ))}
          {next && !next.mine ? <Dots label={types} /> : null}
          {!next && !picks ? note : null}
        </ul>
        <div className="border-t border-line bg-white/[0.04] p-3 sm:px-6 sm:pb-5 sm:pt-4">
          {picks ? (
            <p id="talk-you" className={cx("mb-2 text-[15px] font-semibold text-sub transition-opacity", next && "opacity-0")}>
              {you}
            </p>
          ) : null}
          <div role="group" aria-label={you} className={cx("grid gap-2 transition-opacity", rows > 2 ? "sm:grid-cols-3" : "grid-cols-2", next && "pointer-events-none opacity-0")} inert={Boolean(next)}>
            {picks
              ? picks.map((x) => (
                  <button key={x.t} type="button" onClick={x.on} className="talk-pick min-h-12 rounded-xl border border-white/30 bg-white/[0.08] px-4 py-2.5 text-[17px] font-semibold leading-tight text-ink transition-colors sm:min-h-14" style={{ "--pick": c.field, "--pick-ink": c.ink } as CSSProperties}>
                    {x.t}
                  </button>
                ))
              : ends.map((x, i) => (
                  <HeavyTap key={x.t} onClick={x.on} className={cx("min-h-12 rounded-xl px-4 text-[17px] sm:min-h-14", i ? "-order-1 border border-white/30 font-semibold text-ink transition-colors hover:bg-white/[0.08]" : "font-bold transition-opacity hover:opacity-90", ends.length < 2 && "col-span-2")} style={i ? undefined : { background: c.field, color: c.ink }}>
                    {x.t}
                  </HeavyTap>
                ))}
          </div>
        </div>
      </div>
    </Field>
  );
}
