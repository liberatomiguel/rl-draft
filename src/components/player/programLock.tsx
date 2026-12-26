/** Player Career: what keeps a programme closed, in words; and a level as small bars. */

import type { ProgramId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { programLock } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { cx } from "@/lib/util";

export const lockText = (C: PlayerCopy, s: PlayerSave, id: ProgramId): string | null => {
  const l = programLock(s, id);
  return !l ? null : l.k === "chapter" ? C.PLAYER.lock.chapter(l.n) : l.k === "after" ? C.PLAYER.lock.after(C.PROGRAM[l.p].n) : C.PLAYER.tools[id];
};

export function Pips({ v, of }: { v: number; of: number }) {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={cx("h-1.5 w-3 rounded-sm", i < v ? "bg-blue" : "bg-white/12")} />
      ))}
    </span>
  );
}
