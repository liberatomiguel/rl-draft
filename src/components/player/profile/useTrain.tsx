"use client";

/** Player Career: a training game opened from his own pages. When it ends he is home, with what it gave him. */

import { useState, type ReactNode } from "react";
import { PC_TIME, type ProgramId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { programKnown } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { Drill } from "../Drills";
import { useHandsOn } from "../home/hands";
import { go } from "../shared";

/** What he does by himself waits. */
function Hands({ children }: { children: ReactNode }) {
  useHandsOn();
  return <>{children}</>;
}

export interface Train {
  /** Why he cannot sit down for one now. */
  lock: string | null;
  open: (p: ProgramId) => void;
  stage: ReactNode;
}

export function useTrain(C: PlayerCopy, s: PlayerSave): Train {
  const [p, setP] = useState<ProgramId | null>(null);
  const lock = s.me.out > 0 ? C.SELF.lock.out : s.clock.step >= PC_TIME.steps - 1 ? C.SELF.lock.weekend : null;
  const run = (perf: number | null) => {
    if (!p) return;
    playerActions.play({ a: "train", p }, perf);
    setP(null);
    go("home");
  };
  return {
    lock,
    open: (x) => {
      if (lock) return;
      sfx.start();
      setP(x);
    },
    stage: p ? <Hands><Drill C={C} s={s} p={p} onBack={() => setP(null)} onDone={run} onSkip={programKnown(s, p) ? () => run(null) : undefined} /></Hands> : null,
  };
}
