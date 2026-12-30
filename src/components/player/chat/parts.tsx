"use client";

/** Player Career: who writes and what was said, for the chats page and the card on the home (PC126). */

import type { CSSProperties, ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import type { ChatLine, ChatThread, PlayerSave } from "@/engine/player/types";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { FriendCar } from "../friend/FriendCar";
import { colorOf } from "../shared";
import { answersOf, type Bubble } from "./words";

/** The car he drives: nobody here has a face (PC91). */
export function Face({ t, className }: { t: ChatThread; className?: string }) {
  return (
    <span className={cx("grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#0b1020]", className)}>
      <FriendCar name={t.n} side={t.who === "rival" ? "orange" : "blue"} className="w-[92%]" />
    </span>
  );
}

export function Said({ s, x, last }: { s: PlayerSave; x: Bubble; last?: boolean }) {
  const c = colorOf(s);
  if (x.by === "fact") return <li className="my-1 self-center px-4 text-center text-[13px] leading-snug text-sub">{x.t}</li>;
  const mine = x.by === "me";
  return (
    <li
      className={cx("w-fit max-w-[88%] shrink-0 rounded-2xl px-3.5 py-2 text-[15px] leading-snug sm:max-w-[75%]", mine ? "my-1 self-end rounded-br-md font-semibold" : cx("bg-white/[0.08] text-ink", last && "rounded-bl-md"))}
      style={mine ? { background: c.field, color: c.ink } : undefined}
    >
      {x.t}
    </li>
  );
}

/** His answers to what was asked. */
export function Answers({ C, s, t, x, children }: { C: PlayerCopy; s: PlayerSave; t: ChatThread; x: ChatLine; children?: ReactNode }) {
  const c = colorOf(s);
  return (
    <div role="group" aria-label={C.CHAT.you} className="grid gap-2 sm:grid-cols-2">
      {answersOf(C, x).map((a, i) => (
        <button
          key={a}
          type="button"
          onClick={() => (sfx.pick(), playerActions.answerChat(t.id, i))}
          className="talk-pick min-h-11 rounded-xl border border-white/30 bg-white/[0.08] px-3.5 py-2 text-[15px] font-semibold leading-tight text-ink transition-colors"
          style={{ "--pick": c.field, "--pick-ink": c.ink } as CSSProperties}
        >
          {a}
        </button>
      ))}
      {children}
    </div>
  );
}
