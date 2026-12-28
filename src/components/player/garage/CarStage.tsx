"use client";

/** Player Career: his car on any screen, live (`CarStage`) or as a picture (`CarStill`). */

import type { PlayerSave } from "@/engine/player/types";
import type { Spin } from "@/lib/garage/config";
import { LookStage, LookStill } from "@/components/garage/Car";
import { useCarLook } from "./look";

type His = Pick<PlayerSave, "me" | "team" | "garage">;

export function CarStill({ s, className }: { s: His; className?: string }) {
  return <LookStill look={useCarLook(s)} className={className} />;
}
export function CarStage({ s, ...rest }: { s: His; className?: string; spin?: Spin; interactive?: boolean }) {
  return <LookStage look={useCarLook(s)} {...rest} />;
}
