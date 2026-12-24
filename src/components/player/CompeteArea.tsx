"use client";

/** Player Career: where he plays. Ranked, the season's calendar, the RLCS and its newsroom, one view at a time (docs/PLAYER-CAREER.md). */

import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave } from "@/engine/player/types";
import { unreadNews } from "@/engine/player/wire";
import { Tabs } from "@/components/ui/Tabs";
import { Calendar } from "./compete/Calendar";
import { News } from "./compete/News";
import { Ranked } from "./compete/Ranked";
import { Rlcs } from "./compete/Rlcs";
import { go, viewOf } from "./shared";

const VIEWS = ["ranked", "calendar", "rlcs", "news"] as const;

export function CompeteArea({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const v = viewOf(view, VIEWS);
  const unread = v === "news" ? 0 : unreadNews(s);
  return (
    <div className="space-y-4">
      <Tabs label={C.NAV.compete} items={VIEWS.map((x) => ({ value: x, label: C.COMPETE.tabs[x], count: x === "news" && unread > 0 ? unread : undefined }))} value={v} onChange={(x) => go("compete", x)} />
      {v === "ranked" ? <Ranked C={C} s={s} /> : v === "calendar" ? <Calendar C={C} s={s} /> : v === "rlcs" ? <Rlcs C={C} s={s} /> : <News C={C} s={s} />}
    </div>
  );
}
