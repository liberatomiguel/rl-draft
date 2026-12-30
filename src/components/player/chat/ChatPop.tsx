"use client";

/** Player Career: somebody writes to him, and the chat opens over the home like the first one did (PC141). Closing it leaves it in his messages. */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PlayerCopy } from "@/content/playerCopy";
import { freshChat, waiting } from "@/engine/player/chat";
import type { PlayerSave } from "@/engine/player/types";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { useOverlayHold } from "@/store/overlayHoldStore";
import { useMounted } from "@/store/useMounted";
import { TalkBox } from "../friend/TalkBox";
import { colorOf, go } from "../shared";
import { answersOf, bubblesOf, isLesson, placeOf, type Bubble } from "./words";

/** Lines of the earlier talk above the new one. */
const BEFORE = 4;
const said = (b: Bubble) => ({ t: b.t, ...(b.by === "me" ? { mine: true as const } : {}) });

function Pop({ C, s, id, no, onClose }: { C: PlayerCopy; s: PlayerSave; id: string; no: number; onClose: () => void }) {
  const K = C.CHAT;
  const box = useRef<HTMLDivElement>(null);
  const t = s.chats?.find((x) => x.id === id);
  const at = t?.lines.findIndex((x) => x.no === no) ?? -1;
  const close = () => {
    playerActions.readChat(id);
    onClose();
  };
  useOverlayHold("ceremony", true);
  usePageScrollLock(true);
  useDialogFocus(box, true, { onEscape: close });
  useEffect(() => {
    sfx.pick();
  }, []);
  if (!t || at < 0) return null;
  const x = t.lines[at];
  const old = t.lines.slice(0, at).flatMap((l) => bubblesOf(C, s, l)).slice(-BEFORE).map(said);
  const asks = waiting(t);
  const place = placeOf(C, x.k);
  const who = t.who === "friend" ? K.who.friend : K.who[t.who];
  return createPortal(
    <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={C.TALK.label(t.n)} style={{ outline: "none" }} className="fixed inset-0 z-50 grid place-items-center p-3 sm:p-6">
      <button type="button" tabIndex={-1} aria-label={C.UI.close} className="absolute inset-0 bg-black/75" onClick={close} />
      <div className="relative w-full max-w-4xl">
        <TalkBox
          c={colorOf(s)}
          name={t.n}
          sub={who}
          label={C.TALK.label(t.n)}
          typing={C.TALK.typing(t.n)}
          you={C.TALK.you}
          log={[...old, ...bubblesOf(C, s, x).map(said)]}
          had={old.length}
          picks={asks ? answersOf(C, asks).map((a, i) => ({ t: a, on: () => (sfx.pick(), playerActions.answerChat(id, i)) })) : undefined}
          ends={[
            ...(place ? [{ t: K.open(place.name), on: () => (sfx.click(), close(), go(place.area, place.view)) }] : []),
            { t: place ? C.UI.close : K.ok, on: () => (sfx.click(), close()) },
          ]}
          note={place && s.guide?.fresh.includes(place.page) ? <li className="rise-in mt-2 self-center rounded-full bg-white/[0.08] px-4 py-1.5 text-[15px] font-semibold text-ink">{K.opened(place.name)}</li> : null}
          corner={
            s.guide && isLesson(x.k) ? (
              <button type="button" onClick={() => (sfx.click(), onClose(), playerActions.endGuide(id))} title={K.skipD} className="absolute right-2 top-2 z-10 min-h-9 rounded-lg bg-[#0b1020] px-3 text-[13px] font-semibold text-sub hover:text-ink">
                {K.skip}
              </button>
            ) : undefined
          }
          className="h-[min(36rem,calc(100svh-2rem))]"
        />
      </div>
    </div>,
    document.body,
  );
}

export function ChatPop({ C, s, busy }: { C: PlayerCopy; s: PlayerSave; /** Something else is being read, or nobody is there. */ busy: boolean }) {
  const mounted = useMounted();
  const [open, setOpen] = useState<{ id: string; no: number } | null>(null);
  const top = busy || open ? null : freshChat(s);
  if (top) setOpen({ id: top.id, no: top.lines.at(-1)!.no });
  // The save changed under it (another tab, the account) and the line is gone: nothing may stay in front of the page.
  const there = open !== null && Boolean(s.chats?.some((t) => t.id === open.id && t.lines.some((l) => l.no === open.no)));
  if (open && !there) setOpen(null);
  if (!mounted || !open || !there) return null;
  return <Pop key={open.no} C={C} s={s} id={open.id} no={open.no} onClose={() => setOpen(null)} />;
}
