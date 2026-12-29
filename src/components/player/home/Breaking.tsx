"use client";

/** Player Career: a breaking story, in the manager's own frame (PC80): the picture slides in, the flash across its edge, the headline. */

import { useEffect } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { wireText } from "@/content/player/wireText";
import { weekNo } from "@/engine/player/calendar";
import type { PlayerSave } from "@/engine/player/types";
import { breakingOf, type WireStory } from "@/engine/player/wire";
import { AnnouncementShell } from "@/components/ui/AnnouncementShell";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { playerActions, usePlayerStore } from "@/store/playerStore";
import { selectHeld, useOverlayHolds, useSettled } from "@/store/overlayHoldStore";
import { NewsArt, storyGround } from "../NewsArt";
import { resultOf } from "./Results";

/** One is on screen now. */
let showing = false;
export const breakingNow = (): boolean => showing;

function Open({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: WireStory }) {
  useEffect(() => {
    showing = true;
    sfx.unlock();
    return () => {
      showing = false;
    };
  }, []);
  const t = wireText(C, x);
  const c = storyGround(s, x);
  const close = () => playerActions.readBreaking();
  return (
    <AnnouncementShell
      wide
      label={t.title}
      closeLabel={C.UI.close}
      onClose={close}
      hero={
        <div style={{ background: c.field, color: c.ink }}>
          <NewsArt C={C} s={s} x={x} size="lead" enter className="h-48 w-full sm:h-72" />
          <div className="relative px-5 pb-6 pt-9 sm:px-8 sm:pb-8 sm:pt-11">
            {/* The flash sits across the picture's lower edge. */}
            <p className="brk-slab display absolute left-5 top-0 w-fit -translate-y-1/2 -skew-x-[10deg] rounded-[3px] bg-orange px-4 py-2 text-lg font-bold uppercase leading-none text-paper-ink sm:left-8 sm:text-xl">{C.WIRE.breaking}</p>
            <h2 className="display text-balance text-[1.875rem] font-bold uppercase leading-[1] [overflow-wrap:anywhere] sm:text-[2.75rem]">{t.title}</h2>
            <p className="mt-3 text-[15px]">{C.WIRE.weeksAgo(weekNo(s.clock.s, s.clock.w) - weekNo(x.s, x.w))}</p>
          </div>
        </div>
      }
      action={
        <Button variant="primary" onClick={close}>
          {C.UI.close}
        </Button>
      }
    >
      <p className="text-base leading-relaxed text-ink">{t.body}</p>
    </AnnouncementShell>
  );
}

/** It waits for the night, its result and anything open over the page. */
export function Breaking({ C, s, busy }: { C: PlayerCopy; s: PlayerSave; busy: boolean }) {
  const told = usePlayerStore((st) => st.aloneTold);
  const held = useOverlayHolds(selectHeld);
  const x = busy || told || held || s.session || s.phase !== "week" || resultOf(s) ? null : breakingOf(s);
  const ready = useSettled(x !== null);
  return x && ready ? <Open key={x.id} C={C} s={s} x={x} /> : null;
}
