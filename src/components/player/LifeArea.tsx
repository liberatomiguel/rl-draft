"use client";

/** Player Career: life off the pitch. The home he plays in, the people he pays, the money, the car. */

import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave } from "@/engine/player/types";
import { Tabs } from "@/components/ui/Tabs";
import { GarageScreen } from "./garage/GarageScreen";
import { BusinessView } from "./room/BusinessView";
import { HomeView } from "./room/HomeView";
import { PeopleView } from "./room/PeopleView";
import { SetupView } from "./room/SetupView";
import { Purse } from "./room/Showroom";
import { go, viewOf } from "./shared";

const VIEWS = ["setup", "home", "people", "business", "garage"] as const;

export function LifeArea({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  // Nobody to pay before the first contract.
  const views = VIEWS.filter((v) => v !== "people" || s.path.ch >= 3);
  const v = viewOf(view, views);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Tabs label={C.NAV.life} items={views.map((x) => ({ value: x, label: C.LIFE.tabs[x] }))} value={v} onChange={(x) => go("life", x)} />
        {v === "garage" || v === "business" ? null : <Purse C={C} s={s} />}
      </div>
      {v === "setup" ? <SetupView C={C} s={s} /> : v === "home" ? <HomeView C={C} s={s} /> : v === "people" ? <PeopleView C={C} s={s} /> : v === "business" ? <BusinessView C={C} s={s} /> : <GarageScreen C={C} s={s} />}
    </div>
  );
}
