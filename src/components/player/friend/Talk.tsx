"use client";

/** Player Career: the chats with his friend: the one that opens the career (PC91), and the one after their game, where he shows him around (PC95). His car small, the chat large. */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { friendOf, talkOf } from "@/engine/player/early";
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
import { HeavyTap } from "@/components/ui/HeavyTap";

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

interface Turn {
  id: string;
  ask: readonly string[];
  list: readonly { t: string; back: string }[];
}
interface Script {
  turns: readonly Turn[];
  last: string;
  /** What ends it, with what he answered; the first is the one to press. */
  ends: readonly { t: string; on: (said: Record<string, number>) => void }[];
}

function useScript(C: PlayerCopy, s: PlayerSave): (said: Record<string, number>) => Script {
  if (talkOf(s) === "after") {
    const T = C.TALK.after;
    const g = s.done?.games?.[0];
    return (said) => ({
      turns: [
        { id: "first", ask: [...(g ? [T.open(g.score[0], g.score[1])] : []), T.first.ask], list: T.first.list },
        ...(said.first === 1 ? [] : [{ id: "week", ...T.week }]),
        { id: "watch", ask: [T.watch.ask], list: T.watch.list },
      ],
      last: T.last,
      ends: [{ t: T.go, on: (x) => (sfx.click(), go("home"), playerActions.endLesson(x.watch === 1 ? "full" : "quick", x.first === 1)) }],
    });
  }
  const T = C.TALK.hello;
  return () => ({
    turns: [
      { id: "first", ask: [T.open(s.me.name), T.first.ask], list: T.first.list },
      { id: "aim", ask: [T.aim.ask], list: T.aim.list },
    ],
    last: T.last,
    ends: [
      ...(canPlayFriend(s)
        ? [
            {
              t: T.go,
              on: (x: Record<string, number>) => {
                sfx.start();
                go("home");
                playerActions.sit("friend", {});
                playerActions.endTalk(x.aim ?? 0);
              },
            },
          ]
        : []),
      { t: T.skip, on: (x) => (sfx.click(), go("home"), playerActions.endTalk(x.aim ?? 0)) },
    ],
  });
}

export function Talk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const f = s.friend!;
  const p = friendOf(s);
  const still = useMatchReducedMotion();
  const [said, setSaid] = useState<Record<string, number>>({});
  const [n, setN] = useState(0);
  const script = useScript(C, s)(said);
  const log: Said[] = [];
  let turn: Turn | null = null;
  for (const x of script.turns) {
    log.push(...x.ask.map((t) => ({ t })));
    if (said[x.id] === undefined) {
      turn = x;
      break;
    }
    log.push({ t: x.list[said[x.id]].t, mine: true }, { t: x.list[said[x.id]].back });
  }
  if (!turn) log.push({ t: script.last });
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
  const c = colorOf(s);
  const r = p ? rankOf("2v2", mmrOfLevel("2v2", p.o)) : null;
  const picks = turn?.list.map((x, i) => ({ t: x.t, on: () => (sfx.pick(), setSaid({ ...said, [turn.id]: i })) }));
  // The answers keep their place while he types, so the chat does not jump.
  const rows = picks?.length ?? script.ends.length;
  return (
    <section className="mx-auto grid max-w-5xl content-center px-3 py-3 sm:min-h-[84svh] sm:px-4 sm:py-6">
      <Field c={c} as="div" className="rise-in flex overflow-hidden max-sm:h-[calc(100svh-10.5rem)] max-sm:min-h-[30rem] max-sm:flex-col sm:h-[min(42rem,82svh)]">
        <header className="flex shrink-0 items-center gap-3 px-3 max-sm:h-24 sm:w-56 sm:flex-col sm:justify-center sm:gap-0 sm:px-4 sm:text-center lg:w-64">
          <FriendStage name={f.name} className="h-24 w-36 shrink-0 sm:h-40 sm:w-full" />
          <div className="min-w-0 sm:w-full">
            <h1 className="display truncate text-[1.5rem] font-bold leading-tight sm:mt-1 sm:text-[1.75rem]">{f.name}</h1>
            {r ? (
              <p className="mt-0.5 flex items-center gap-1.5 text-[15px] font-semibold sm:justify-center">
                <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-7 shrink-0" />
                {rankFull(C, r)}
              </p>
            ) : null}
          </div>
        </header>
        <div className="m-2 mt-0 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-[#0b1020] text-ink sm:m-3 sm:ml-0">
          <ul ref={list} aria-live="polite" aria-label={C.TALK.label(f.name)} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6 [&>:first-child]:mt-auto">
            {log.slice(0, n).map((x, i, all) => (
              <li
                key={i}
                className={cx("rise-in w-fit max-w-[88%] shrink-0 rounded-2xl px-4 py-2.5 text-[17px] leading-snug sm:max-w-[75%] sm:text-lg", x.mine ? "my-2 self-end rounded-br-md font-semibold" : cx("bg-white/[0.08]", all[i + 1]?.mine === undefined && i < all.length - 1 ? undefined : "rounded-bl-md"))}
                style={x.mine ? { background: c.field, color: c.ink } : undefined}
              >
                {x.t}
              </li>
            ))}
            {next && !next.mine ? <Dots label={C.TALK.typing(f.name)} /> : null}
          </ul>
          <div className="border-t border-line bg-white/[0.04] p-3 sm:px-6 sm:pb-5 sm:pt-4">
            <p id="talk-you" className={cx("mb-2 text-[15px] font-semibold text-sub transition-opacity", next && "opacity-0")}>
              {C.TALK.you}
            </p>
            <div role="group" aria-labelledby="talk-you" className={cx("grid gap-2 transition-opacity", rows > 2 ? "sm:grid-cols-3" : "grid-cols-2", next && "pointer-events-none opacity-0")} inert={Boolean(next)}>
              {picks ? (
                picks.map((x) => (
                  <button key={x.t} type="button" onClick={x.on} className="talk-pick min-h-12 rounded-xl border border-white/30 bg-white/[0.08] px-4 py-2.5 text-[17px] font-semibold leading-tight text-ink transition-colors sm:min-h-14" style={{ "--pick": c.field, "--pick-ink": c.ink } as CSSProperties}>
                    {x.t}
                  </button>
                ))
              ) : (
                <>
                  {script.ends.map((x, i) => (
                    <HeavyTap key={x.t} onClick={() => x.on(said)} className={cx("min-h-12 rounded-xl px-4 text-[17px] sm:min-h-14", i ? "-order-1 border border-white/30 font-semibold text-ink transition-colors hover:bg-white/[0.08]" : "font-bold transition-opacity hover:opacity-90", script.ends.length < 2 && "col-span-2")} style={i ? undefined : { background: c.field, color: c.ink }}>
                      {x.t}
                    </HeavyTap>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </Field>
    </section>
  );
}
