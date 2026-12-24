"use client";

/** Player Career: the people he plays with, the offers on the table and the clubs that follow him, one view at a time (docs/PLAYER-CAREER.md). */

import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave } from "@/engine/player/types";
import { NewDot } from "@/components/ui/NewDot";
import { Tabs } from "@/components/ui/Tabs";
import { go, viewOf } from "./shared";
import { Interest } from "./team/Interest";
import { Offers } from "./team/Offers";
import { Squad } from "./team/Squad";

const VIEWS = ["team", "offers", "interest"] as const;

export function TeamArea({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const v = viewOf(view, VIEWS);
  const T = C.TEAM.tabs;
  return (
    <div className="space-y-4">
      <Tabs label={C.NAV.team} items={VIEWS.map((x) => ({ value: x, label: T[x], mark: x === "offers" && s.offers.length ? <NewDot label={C.TEAM.offers} /> : undefined }))} value={v} onChange={(x) => go("team", x)} />
      {v === "team" ? <Squad C={C} s={s} /> : v === "offers" ? <Offers C={C} s={s} /> : <Interest C={C} s={s} />}
    </div>
  );
}
