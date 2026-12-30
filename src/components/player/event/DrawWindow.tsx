"use client";

/** Player Career: the bracket of a tournament that is over, in a window (PC132). */

import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave, Show } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { eventName } from "../shared";
import { Draw, drawnOf } from "./Bracket";

export function DrawWindow({ C, s, x, onClose }: { C: PlayerCopy; s: PlayerSave; x: Show | null; onClose: () => void }) {
  return (
    <Modal
      open={x !== null}
      wide
      className="sm:!max-w-4xl"
      title={x ? eventName(C, x.kind, x.split) : ""}
      onClose={onClose}
      actions={
        <Button variant="primary" onClick={onClose}>
          {C.UI.close}
        </Button>
      }
    >
      {x ? <Draw C={C} d={drawnOf(s, x)} bare /> : null}
    </Modal>
  );
}
