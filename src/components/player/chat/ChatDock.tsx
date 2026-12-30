"use client";

/**
 * Player Career: the chats, floating in the corner of every page (PC152), as the league has its room's. Shut, it is the car
 * of whoever spoke last, and a new line peeks beside it for a moment. Nothing opens by itself and nothing stops the week.
 */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PlayerCopy } from "@/content/playerCopy";
import { WRITES, canWrite, chatsNow, unreadChats, waiting } from "@/engine/player/chat";
import { matesOf } from "@/engine/player/team";
import type { ChatThread, PlayerSave } from "@/engine/player/types";
import { Count } from "@/components/ui/Count";
import { NewDot } from "@/components/ui/NewDot";
import { CloseIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { useMounted } from "@/store/useMounted";
import { FriendCar } from "../friend/FriendCar";
import { colorOf, go } from "../shared";
import { useChatDock } from "./dock";
import { Answers, Face, Said } from "./parts";
import { bubblesOf, isLesson, placeOf, type Bubble } from "./words";

/** A new line stays beside the button this long. */
const PEEK = 7000;
/** What it takes to type a line. */
const TYPING = 850;

/** Everybody he can talk to: the ones who wrote, then the mates he has not written to yet. */
function people(s: PlayerSave): ChatThread[] {
  const list = chatsNow(s);
  const mates = matesOf(s).filter((p) => p.id !== s.rival.id && !list.some((t) => t.id === p.id));
  return [...list, ...mates.map((p): ChatThread => ({ id: p.id, who: "mate", n: p.n, lines: [], read: 0 }))];
}
const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** What was said, the new part of it arriving line by line. */
function useTyped(words: readonly Bubble[], old: number): { shown: readonly Bubble[]; typing: boolean } {
  const [n, setN] = useState(() => (still() ? words.length : Math.min(old, words.length)));
  const next = words[n];
  useEffect(() => {
    if (!next) return;
    const id = window.setTimeout(() => setN((v) => v + 1), next.by === "me" || still() ? 0 : TYPING);
    return () => window.clearTimeout(id);
  }, [n, next]);
  return { shown: words.slice(0, n), typing: next?.by === "them" };
}

function Thread({ C, s, t }: { C: PlayerCopy; s: PlayerSave; t: ChatThread }) {
  const K = C.CHAT;
  const mate = matesOf(s).some((p) => p.id === t.id);
  const words = t.lines.flatMap((x) => bubblesOf(C, s, x));
  const [old] = useState(() => t.lines.slice(0, t.read).flatMap((x) => bubblesOf(C, s, x)).length);
  const { shown, typing } = useTyped(words, old);
  const list = useRef<HTMLUListElement>(null);
  const unread = t.read < t.lines.length;
  useEffect(() => {
    if (unread) playerActions.readChat(t.id);
  }, [unread, t.id]);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [shown.length, typing]);
  const last = t.lines.at(-1);
  const place = last && !typing ? placeOf(C, last.k) : null;
  const asks = typing ? null : waiting(t);
  return (
    <>
      <ul ref={list} aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto overscroll-contain px-4 py-4 [&>:first-child]:mt-auto">
        {shown.map((b, i) => (
          <Said key={i} s={s} x={b} last={shown[i + 1]?.by !== "them" && !(typing && i === shown.length - 1)} />
        ))}
        {typing ? (
          <li role="status" aria-label={C.TALK.typing(t.n)} className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-white/[0.08] px-3.5 py-3.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="chat-dot size-1.5 rounded-full bg-sub" style={{ animationDelay: `${i * 0.16}s` }} />
            ))}
          </li>
        ) : null}
        {!words.length ? <li className="text-center text-[15px] text-sub">{K.first(t.n)}</li> : null}
      </ul>
      {asks || place || (mate && !typing) ? (
        <div className="space-y-2 border-t border-line p-3">
          {asks ? (
            <Answers C={C} s={s} t={t} x={asks} />
          ) : place && last && isLesson(last.k) ? (
            <button type="button" onClick={() => (sfx.click(), useChatDock.getState().close(), go(place.area, place.view))} className="min-h-11 w-full rounded-xl bg-white/[0.08] px-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-white/[0.14]">
              {K.open(place.name)}
            </button>
          ) : mate && canWrite(s, t.id) ? (
            <div role="group" aria-label={K.write(t.n)} className="grid grid-cols-3 gap-1.5">
              {WRITES.map((w) => (
                <button key={w} type="button" title={K.actsD[w]} onClick={() => (sfx.pick(), playerActions.writeTo(t.id, w))} className="min-h-11 rounded-xl bg-white/[0.08] px-2 py-1.5 text-[15px] font-semibold leading-tight text-ink transition-colors hover:bg-white/[0.14]">
                  {K.acts[w]}
                </button>
              ))}
            </div>
          ) : mate ? (
            <p className="text-center text-[13px] text-sub">{K.wait}</p>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

export function ChatDock({ C, s, quiet }: { C: PlayerCopy; s: PlayerSave; /** A page with its own buttons down there: a phone does not show it. */ quiet?: boolean }) {
  const K = C.CHAT;
  const mounted = useMounted();
  const { at, open, close, told, tell } = useChatDock();
  const list = people(s);
  const t = at === null ? undefined : (list.find((x) => x.id === at) ?? list[0]);
  const unread = unreadChats(s);
  const fresh = list.filter((x) => x.read < x.lines.length).sort((a, b) => b.lines.at(-1)!.no - a.lines.at(-1)!.no)[0];
  const no = fresh?.lines.at(-1)?.no ?? null;
  useEffect(() => {
    if (no === null) return;
    const id = window.setTimeout(() => tell(no), PEEK);
    // Another page before that: it has been seen, and does not come up again on every page.
    return () => (window.clearTimeout(id), tell(no));
  }, [no, tell]);
  const shut = t === undefined;
  useEffect(() => {
    if (shut) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [shut, close]);
  // Another page, another career: it does not follow him open.
  useEffect(() => close, [close]);
  if (!mounted || !list.length) return null;
  const c = colorOf(s);
  const paint = { background: c.field, color: c.ink };
  const face = fresh ?? list[0];
  if (shut) {
    const peek = fresh && no !== told ? bubblesOf(C, s, fresh.lines.at(-1)!)[0]?.t : null;
    return createPortal(
      <div className={cx("fixed bottom-[calc(4.25rem+env(safe-area-inset-bottom))] right-3 z-30 flex items-end gap-2 sm:bottom-6 sm:right-6", quiet && "max-sm:hidden")}>
        {peek ? (
          <button type="button" onClick={() => (sfx.click(), open(face.id))} className="chat-peek max-w-[min(16rem,calc(100vw-6.5rem))] rounded-2xl rounded-br-md border border-line-strong bg-[#151b2e] px-3.5 py-2.5 text-left shadow-[0_12px_32px_rgb(0_0_0/0.45)]">
            <span className="block truncate text-[13px] font-semibold text-sub">{fresh!.n}</span>
            <span className="line-clamp-2 text-[15px] leading-snug text-ink">{peek}</span>
          </button>
        ) : null}
        <button type="button" onClick={() => (sfx.click(), open(face.id))} aria-label={unread ? K.unread(unread) : K.title} className="relative grid size-14 shrink-0 place-items-center rounded-full border-2 border-[color-mix(in_srgb,var(--club-ink)_35%,transparent)] shadow-[0_12px_32px_rgb(0_0_0/0.45)] transition-transform hover:scale-105" style={{ background: c.field }}>
          <FriendCar name={face.n} side={face.who === "rival" ? "orange" : "blue"} className="w-[92%]" />
          {unread ? <Count n={unread} label={K.unread(unread)} className="absolute -right-0.5 -top-0.5 !h-5 !min-w-5" /> : null}
        </button>
      </div>,
      document.body,
    );
  }
  const mate = matesOf(s).some((p) => p.id === t.id);
  const lesson = s.guide && t.who === "friend" && isLesson(t.lines.at(-1)?.k ?? "");
  return createPortal(
    <>
      <button type="button" tabIndex={-1} aria-label={C.UI.close} onClick={close} className="fixed inset-0 z-50 bg-black/60 sm:hidden" />
      <section role="dialog" aria-label={C.TALK.label(t.n)} className="chat-window fixed inset-x-0 bottom-0 z-50 flex h-[min(36rem,78dvh)] flex-col overflow-hidden rounded-t-2xl border border-line-strong bg-[#10162a] pb-[env(safe-area-inset-bottom)] text-ink shadow-[0_24px_64px_rgb(0_0_0/0.6)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[min(34rem,calc(100dvh-6rem))] sm:w-[23rem] sm:rounded-2xl sm:pb-0">
        <header className="relative shrink-0 overflow-hidden" style={paint}>
          <span aria-hidden className="pointer-events-none absolute -bottom-2 right-12 w-36">
            <FriendCar key={t.id} name={t.n} side={t.who === "rival" ? "orange" : "blue"} />
          </span>
          <div className="relative px-4 pb-4 pt-3.5">
            <h2 className="display max-w-[11rem] truncate text-[1.75rem] font-bold leading-none">{t.n}</h2>
            <p className="mt-1.5 text-[13px] font-semibold leading-tight">{t.who === "mate" && !mate ? K.who.left : K.who[t.who]}</p>
          </div>
          <button type="button" autoFocus onClick={close} aria-label={C.UI.close} className="absolute right-1.5 top-1.5 grid size-11 place-items-center rounded-lg">
            <CloseIcon className="size-5" />
          </button>
        </header>
        {list.length > 1 ? (
          <div role="tablist" aria-label={K.list} className="flex shrink-0 gap-1 overflow-x-auto border-b border-line px-2 py-2 [scrollbar-width:none]">
            {list.map((x) => (
              <button key={x.id} type="button" role="tab" aria-selected={x === t} title={x.n} onClick={() => (sfx.click(), open(x.id))} className={cx("relative flex w-[4.75rem] shrink-0 flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-[13px] leading-tight font-semibold", x === t ? "bg-white/[0.1] text-ink" : "text-sub hover:text-ink")}>
                <Face t={x} className="size-9" />
                <span className="max-w-full truncate">{x.n}</span>
                {x !== t && x.read < x.lines.length ? <NewDot label={K.unread(1)} className="absolute right-3 top-1" /> : null}
              </button>
            ))}
          </div>
        ) : null}
        <Thread key={t.id} C={C} s={s} t={t} />
        {lesson ? (
          <button type="button" onClick={() => (sfx.click(), playerActions.endGuide(t.id))} title={K.skipD} className="min-h-9 shrink-0 border-t border-line text-[13px] font-semibold text-sub hover:text-ink">
            {K.skip}
          </button>
        ) : null}
      </section>
    </>,
    document.body,
  );
}
