/** Player Career: the Saturday of a week, short. */

import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek } from "@/engine/player/calendar";
import type { PlayerSave } from "@/engine/player/types";

export const dayText = (C: PlayerCopy, s: PlayerSave, w: number): string => dateOfWeek(s.clock.s, w, 5).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" });
