"use client";

/** Player Career: what was just reached. A closed chapter takes the screen, a goal takes a line. */

import { useEffect } from "react";
import { createPortal } from "react-dom";
import type { PlayerCopy } from "@/content/playerCopy";
import { ROAD } from "@/engine/player/road";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { CheckIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { rewardText } from "./RoadPanel";

const TOAST_MS = 4200;

export function Moments({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const fresh = s.phase === "event" ? [] : s.road.fresh;
  const chapter = [...fresh].reverse().find((x) => x.startsWith("chapter:"));
  const goals = fresh.filter((x) => !x.startsWith("chapter:"));
  const key = fresh.join();
  useEffect(() => {
    if (!key) return;
    if (key.includes("chapter:")) {
      sfx.win();
      return;
    }
    sfx.unlock();
    const t = setTimeout(playerActions.seeRoad, TOAST_MS);
    return () => clearTimeout(t);
  }, [key]);

  if (chapter) {
    const i = ROAD.findIndex((c) => c.id === chapter.slice(8));
    const c = ROAD[i];
    const next = ROAD[i + 1];
    return (
      <Modal
        open
        title={C.ROAD.done}
        onClose={playerActions.seeRoad}
        actions={
          <Button variant="primary" onClick={playerActions.seeRoad}>
            {C.IDLE.go}
          </Button>
        }
      >
        <div className="kicker">{C.ROAD.chapter(i + 1)}</div>
        <div className="display mt-1 text-4xl font-bold leading-none text-ink">{C.ROAD.ch[c.id].n}</div>
        <p className="mt-3 text-sm text-good">{rewardText(C, c.reward)}</p>
        {next ? (
          <p className="mt-4 border-t border-line pt-4 text-sm text-sub">
            {C.ROAD.next}: <span className="text-ink">{C.ROAD.ch[next.id].n}</span>. {C.ROAD.ch[next.id].d}
          </p>
        ) : null}
      </Modal>
    );
  }
  if (!goals.length) return null;
  return createPortal(
    <div role="status" className="pointer-events-none fixed inset-x-0 top-[calc(4.25rem+env(safe-area-inset-top))] z-[45] flex justify-center px-3 sm:top-24">
      <div className="panel-strong pop-in flex max-w-md items-center gap-3 px-4 py-3">
        <CheckIcon className="h-5 w-5 shrink-0 text-good" />
        <div className="text-sm text-ink">{goals.map((g) => C.ROAD.goal[g]).join(", ")}</div>
      </div>
    </div>,
    document.body,
  );
}
