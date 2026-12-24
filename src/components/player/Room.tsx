"use client";

import type { PlayerCopy } from "@/content/playerCopy";
import { setupTier } from "@/engine/player/life";
import type { PlayerSave } from "@/engine/player/types";
import { cx } from "@/lib/util";
import { RoomStage } from "./room/RoomStage";

/** His home on the pages that only show it: a chapter that opens, the season's review. */
export function Room({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  return <RoomStage s={s} label={C.ROOM.stage(C.GEAR.home.steps[s.gear.home], C.SETUP_TIER[setupTier(s)])} className={cx("h-[clamp(15rem,46svh,26rem)]", className)} />;
}
