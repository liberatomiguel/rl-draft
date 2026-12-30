"use client";

/** Player Career: his chats (PC126). The people on the left, the one he opened beside them; on a phone one at a time. */

import { useEffect, useRef, useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { WRITES, canWrite, waiting } from "@/engine/player/chat";
import { matesOf } from "@/engine/player/team";
import type { ChatThread, PlayerSave } from "@/engine/player/types";
import { NewDot } from "@/components/ui/NewDot";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Answers, Face, Said } from "./parts";
import { bubblesOf } from "./words";

/** Everybody he can talk to: the ones who wrote, then the mates he has not written to yet. */
function people(s: PlayerSave): ChatThread[] {
  const list = s.chats ?? [];
  const mates = matesOf(s).filter((p) => p.id !== s.rival.id && !list.some((t) => t.id === p.id));
  return [...list, ...mates.map((p): ChatThread => ({ id: p.id, who: "mate", n: p.n, lines: [], read: 0, ...(p.id.startsWith("r:") ? { real: true as const } : {}) }))];
}

function Thread({ C, s, t, onBack }: { C: PlayerCopy; s: PlayerSave; t: ChatThread; onBack: () => void }) {
  const K = C.CHAT;
  const mate = matesOf(s).some((p) => p.id === t.id);
  const asks = waiting(t);
  const list = useRef<HTMLUListElement>(null);
  const said = t.lines.length + (t.lines.at(-1)?.pick === undefined ? 0 : 0.5);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
    if (t.read < t.lines.length) playerActions.readChat(t.id);
  }, [t.id, said]); // eslint-disable-line react-hooks/exhaustive-deps -- a new line is what moves it
  const words = t.lines.flatMap((x) => bubblesOf(C, s, t, x));
  return (
    <section aria-label={t.n} className="panel flex h-[min(40rem,calc(100svh-9rem))] min-w-0 flex-col overflow-hidden max-sm:h-[calc(100svh-10.5rem)]">
      <header className="flex items-center gap-3 border-b border-line p-3 sm:px-5">
        <button type="button" aria-label={K.list} onClick={onBack} className="grid size-11 place-items-center text-sub hover:text-ink lg:hidden">
          <ArrowLeftIcon className="size-5" />
        </button>
        <Face t={t} className="size-11" />
        <div className="min-w-0">
          <h2 className="display truncate text-xl font-bold leading-tight text-ink">{t.n}</h2>
          <p className="text-[13px] leading-tight text-sub">{t.who === "mate" && !mate ? K.who.left : K.who[t.who]}</p>
        </div>
      </header>
      <ul ref={list} aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto px-3 py-4 sm:px-5 [&>:first-child]:mt-auto">
        {words.map((b, i) => (
          <Said key={i} s={s} x={b} last={words[i + 1]?.by !== "them"} />
        ))}
      </ul>
      {asks ? (
        <div className="border-t border-line bg-white/[0.04] p-3 sm:px-5">
          <Answers C={C} s={s} t={t} x={asks} />
        </div>
      ) : mate ? (
        <div className="border-t border-line bg-white/[0.04] p-3 sm:px-5">
          {canWrite(s, t.id) ? (
            <div role="group" aria-label={K.write(t.n)} className="grid grid-cols-3 gap-2 max-sm:gap-1.5">
              {WRITES.map((w) => (
                <button key={w} type="button" onClick={() => (sfx.pick(), playerActions.writeTo(t.id, w))} className="min-h-14 rounded-xl bg-white/[0.06] px-3 py-2 text-left transition-colors hover:bg-white/[0.1] max-sm:px-2.5">
                  <span className="block text-[15px] font-semibold leading-tight text-ink">{K.acts[w]}</span>
                  <span className="mt-0.5 block text-[13px] leading-tight text-sub max-sm:text-xs">{K.actsD[w]}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-sub">{K.wait}</p>
          )}
        </div>
      ) : null}
    </section>
  );
}

export function Chats({ C, s, at }: { C: PlayerCopy; s: PlayerSave; /** Whose chat the address opens. */ at: string }) {
  const K = C.CHAT;
  const list = people(s);
  const [open, setOpen] = useState<string | null>(at || null);
  const [was, setWas] = useState(at);
  if (at !== was) {
    setWas(at);
    setOpen(at || null);
  }
  const t = list.find((x) => x.id === open);
  const shown = t ?? list[0];
  if (!shown)
    return (
      <section className="panel p-5">
        <p className="card-title">{K.empty}</p>
        <p className="mt-2 text-[15px] text-sub">{K.emptyD}</p>
      </section>
    );
  return (
    <div className="grid gap-4 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
      <ul aria-label={K.list} className={cx("panel divide-y divide-line overflow-hidden", t && "max-lg:hidden")}>
        {list.map((x) => {
          const last = x.lines.at(-1);
          const words = last ? bubblesOf(C, s, x, last).at(-1) : undefined;
          const fresh = x.read < x.lines.length || waiting(x) !== null;
          return (
            <li key={x.id}>
              <button type="button" aria-current={x === shown ? "true" : undefined} onClick={() => (sfx.click(), setOpen(x.id))} className={cx("flex w-full items-center gap-3 px-4 py-3 text-left transition-colors", x === shown ? "lg:bg-picked max-lg:hover:bg-white/[0.04]" : "hover:bg-white/[0.04]")}>
                <Face t={x} className="size-12" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-[15px] font-semibold leading-tight text-ink">{x.n}</span>
                    {fresh && x.lines.length ? <NewDot label={K.unread(1)} /> : null}
                  </span>
                  <span className={cx("mt-1 block truncate text-[13px] leading-tight", fresh && x.lines.length ? "font-semibold text-ink" : "text-sub")}>{words?.t ?? K.who[x.who]}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className={cx("min-w-0", !t && "max-lg:hidden")}>
        <Thread key={shown.id} C={C} s={s} t={shown} onBack={() => setOpen(null)} />
      </div>
    </div>
  );
}
