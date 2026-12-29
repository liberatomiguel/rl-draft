"use client";

/** Player Career: the chat his friend opens the career with (PC91). The friend's car on the stage, the chat beside it. Three answers, then the pitch. */

import { useEffect, useRef, useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { friendOf } from "@/engine/player/early";
import { canPlayFriend } from "@/engine/player/flow";
import { mmrOfLevel } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { RankBadge } from "@/components/ui/RankBadge";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Field } from "../profile/Field";
import { colorOf, go, rankFull, rankOf } from "../shared";
import { FriendStage } from "./FriendCar";

interface Said {
  t: string;
  mine?: true;
}
/** How long he types: a little for every letter, never long. */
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

export function Talk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.TALK.hello;
  const f = s.friend!;
  const p = friendOf(s);
  const still = useMatchReducedMotion();
  const [first, setFirst] = useState<number | null>(null);
  const [aim, setAim] = useState<number | null>(null);
  const [n, setN] = useState(0);
  const log: Said[] = [{ t: T.open(s.me.name) }, { t: T.first.ask }];
  if (first !== null) log.push({ t: T.first.list[first].t, mine: true }, { t: T.first.list[first].back }, { t: T.aim.ask });
  if (aim !== null) log.push({ t: T.aim.list[aim].t, mine: true }, { t: T.aim.list[aim].back }, { t: T.last });
  const next = log[n];
  useEffect(() => {
    if (!next) return;
    const id = window.setTimeout(() => setN((x) => x + 1), still || next.mine ? 0 : typing(next.t));
    return () => window.clearTimeout(id);
  }, [next?.t, still]); // eslint-disable-line react-hooks/exhaustive-deps -- the line itself is the clock
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: still ? "instant" : "smooth" });
  }, [n, still]);
  const end = (play: boolean) => {
    if (play) sfx.start();
    else sfx.click();
    go("home");
    playerActions.endTalk(aim ?? 0);
    if (play) playerActions.sit("friend", {});
  };
  const c = colorOf(s);
  const r = p ? rankOf("2v2", mmrOfLevel("2v2", p.o)) : null;
  const picks = first === null ? T.first.list.map((x, i) => ({ t: x.t, on: () => (sfx.pick(), setFirst(i)) })) : aim === null ? T.aim.list.map((x, i) => ({ t: x.t, on: () => (sfx.pick(), setAim(i)) })) : null;
  return (
    <section className="mx-auto grid min-h-[78svh] max-w-6xl content-center px-3 py-4 sm:px-4 sm:py-6">
      <Field c={c} as="div" className="rise-in grid overflow-hidden sm:h-[min(36rem,80svh)] sm:grid-cols-[minmax(0,1fr)_22rem] lg:grid-cols-[minmax(0,1fr)_24rem]">
        <FriendStage name={f.name} className="h-[22svh] min-h-36 sm:h-full" />
        <div className="flex min-h-0 flex-col bg-[#0b1020] text-ink max-sm:h-[56svh] max-sm:min-h-[24rem] sm:m-3 sm:rounded-xl">
          <header className="flex items-center gap-3 border-b border-line px-4 py-3">
            {r ? <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-10 shrink-0" /> : null}
            <div className="min-w-0">
              <h1 className="truncate text-[17px] font-semibold leading-tight">{f.name}</h1>
              {r ? <p className="text-[13px] text-sub">{rankFull(C, r)}</p> : null}
            </div>
            <span className="ml-auto flex shrink-0 items-center gap-1.5 text-[13px] text-sub">
              <span aria-hidden className="size-2 rounded-full bg-good" />
              {C.TALK.online}
            </span>
          </header>
          <ul ref={list} aria-live="polite" aria-label={C.TALK.label(f.name)} className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto px-4 py-4 [&>:first-child]:mt-auto">
            {log.slice(0, n).map((x, i, all) => (
              <li
                key={i}
                className={cx("rise-in w-fit max-w-[85%] rounded-2xl px-3.5 py-2 text-[15px] leading-snug", x.mine ? "my-1.5 self-end rounded-br-md font-semibold" : cx("bg-white/[0.08]", all[i + 1]?.mine === undefined && i < all.length - 1 ? undefined : "rounded-bl-md"))}
                style={x.mine ? { background: c.field, color: c.ink } : undefined}
              >
                {x.t}
              </li>
            ))}
            {next && !next.mine ? <Dots label={C.TALK.typing(f.name)} /> : null}
          </ul>
          {/* The answers keep their place while he types, so the chat does not jump. */}
          <div role="group" aria-label={C.TALK.you} className={cx("flex min-h-[4.25rem] flex-wrap items-center justify-end gap-2 border-t border-line px-4 py-3 transition-opacity", next && "pointer-events-none opacity-0")} inert={Boolean(next)}>
            {picks ? (
              picks.map((x) => (
                <button key={x.t} type="button" onClick={x.on} className="min-h-11 rounded-full border border-white/25 px-4 text-[15px] font-semibold text-ink transition-colors hover:border-white/60 hover:bg-white/[0.06]">
                  {x.t}
                </button>
              ))
            ) : (
              <>
                <button type="button" onClick={() => end(false)} className="min-h-11 rounded-full px-4 text-[15px] font-semibold text-sub transition-colors hover:text-ink">
                  {T.skip}
                </button>
                {canPlayFriend(s) ? (
                  <button type="button" onClick={() => end(true)} className="min-h-11 flex-1 rounded-full px-5 text-[15px] font-bold transition-opacity hover:opacity-90" style={{ background: c.field, color: c.ink }}>
                    {T.go}
                  </button>
                ) : null}
              </>
            )}
          </div>
        </div>
      </Field>
    </section>
  );
}
