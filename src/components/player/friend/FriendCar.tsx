"use client";

/** Player Career: the friend, as the game knows its players: by his car, the same one he drives on the pitch (PC91). */

import { useMemo } from "react";
import { LookStage, LookStill } from "@/components/garage/Car";
import { strangerLook } from "@/lib/garage/look";

type Side = "blue" | "orange";
const useLook = (name: string, side: Side = "blue") => useMemo(() => strangerLook(name, side), [name, side]);

export function FriendCar({ name, side, className }: { name: string; side?: Side; className?: string }) {
  return <LookStill look={useLook(name, side)} className={className} />;
}

export function FriendStage({ name, className }: { name: string; className?: string }) {
  return <LookStage look={useLook(name)} className={className} />;
}
