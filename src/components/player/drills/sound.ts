import { sfx } from "@/lib/sfx";
import type { Fx } from "./game";

/** What a drill asks to be heard, as the site's sounds. A scale's first step is 1. */
export const soundOf: Fx["sound"] = (k, v) => (k === "touch" ? sfx.touch(v) : k === "note" ? sfx.note((v ?? 1) - 1) : k === "beat" ? sfx.heartbeat() : k === "save" ? sfx.pick() : sfx[k]());
