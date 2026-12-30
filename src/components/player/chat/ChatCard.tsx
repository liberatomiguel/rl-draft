"use client";

/** Player Career: somebody wrote to him, on the home. He answers here or goes on: nothing waits for it (PC126). */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { topChat, waiting } from "@/engine/player/chat";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { PAGES } from "../pages";
import { go } from "../shared";
import { Answers, Face, Said } from "./parts";
import { bubblesOf, isLesson, pageOfLesson } from "./words";

export function ChatCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.CHAT;
  const top = topChat(s);
  // The one he has just answered stays, with what it got back, until he plays on.
  const [held, setHeld] = useState<string | null>(null);
  const beat = `${s.clock.s}:${s.clock.w}:${s.clock.step}`;
  const mark = top ? `${beat}/${top.id}` : null;
  if (mark && mark !== held) setHeld(mark);
  const t = top ?? (held?.startsWith(`${beat}/`) ? s.chats?.find((x) => x.id === held.slice(beat.length + 1)) : undefined);
  const x = t?.lines.at(-1);
  if (!t || !x) return null;
  const asks = waiting(t);
  const page = pageOfLesson(x.k);
  const def = page ? PAGES.find((p) => p.key === page) : undefined;
  const words = bubblesOf(C, s, t, x);
  return (
    <section aria-label={`${K.title}: ${t.n}`} className="rise-in panel flex gap-3 p-3 sm:gap-4 sm:p-4">
      <Face t={t} className="size-12 max-sm:size-10 sm:size-14" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="display truncate text-lg font-bold leading-tight text-ink">{t.n}</h2>
          <button type="button" onClick={() => go("home", `chat-${t.id}`)} className="shrink-0 text-[13px] font-semibold text-sub underline underline-offset-4 hover:text-ink">
            {K.see}
          </button>
        </div>
        <ul className="mt-1.5 flex flex-col gap-1.5">
          {words.map((b, i) => (
            <Said key={i} s={s} x={b} last={i === words.length - 1 || words[i + 1].by !== "them"} />
          ))}
        </ul>
        <div className="mt-3">
          {asks ? (
            <Answers C={C} s={s} t={t} x={asks} />
          ) : top ? (
            <div className="flex flex-wrap items-center gap-2">
              {def ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    sfx.click();
                    playerActions.readChat(t.id);
                    go(def.area, def.views[0]);
                  }}
                >
                  {K.open(C.NAV.page[def.key])}
                </Button>
              ) : null}
              <Button variant={def ? "ghost" : "secondary"} size="sm" onClick={() => (sfx.click(), setHeld(null), playerActions.readChat(t.id))}>
                {K.ok}
              </Button>
              {s.guide && isLesson(x.k) ? (
                <Button variant="ghost" size="sm" title={K.skipD} className="ml-auto" onClick={() => (sfx.click(), setHeld(null), playerActions.endGuide(t.id))}>
                  {K.skip}
                </Button>
              ) : null}
            </div>
          ) : def ? (
            <Button variant="secondary" size="sm" onClick={() => (sfx.click(), go(def.area, def.views[0]))}>
              {K.open(C.NAV.page[def.key])}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
