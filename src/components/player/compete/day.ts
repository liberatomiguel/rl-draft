/** Player Career: the Saturday of a week, short. */

import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek } from "@/engine/player/calendar";
import type { PlayerSave } from "@/engine/player/types";

/** Portuguese shortens a month with a full stop, and the sentences this goes into end with their own. */
export const dayText = (C: PlayerCopy, s: PlayerSave, w: number): string => dateOfWeek(s.clock.s, w, 5).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" }).replace(C.NUM.locale === "pt-BR" ? /\.$/ : /$^/, "");
