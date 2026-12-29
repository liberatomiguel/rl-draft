"use client";

/** Player Career: the friend, as the game knows its players: by his car, the same one he drives on the pitch (PC91). */

import { useMemo } from "react";
import { LookStage, LookStill } from "@/components/garage/Car";
import { strangerLook } from "@/lib/garage/look";

const useLook = (name: string) => useMemo(() => strangerLook(name, "blue"), [name]);

export function FriendCar({ name, className }: { name: string; className?: string }) {
  return <LookStill look={useLook(name)} className={className} />;
}

export function FriendStage({ name, className }: { name: string; className?: string }) {
  return <LookStage look={useLook(name)} className={className} />;
}
