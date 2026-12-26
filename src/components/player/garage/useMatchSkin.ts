"use client";

/** Player Career: his car in the 3D match, painted as in his garage (`MatchStage`'s `skins`). */

import { useEffect, useState } from "react";
import type { ViewerSkin } from "@/components/match/viewer/viewerApi";
import type { PlayerSave } from "@/engine/player/types";
import { liveryCanvas } from "@/lib/garage/engine";
import { useCarLook } from "./look";

/** Undefined until the livery is painted; without it the car wears its team's. `car` is his slot on the stage, where his side is the orange one. */
export function useMatchSkin(s: Pick<PlayerSave, "me" | "team" | "garage">, car: number): readonly ViewerSkin[] | undefined {
  const look = useCarLook(s, "orange");
  const [skins, setSkins] = useState<readonly ViewerSkin[]>();
  useEffect(() => {
    let gone = false;
    liveryCanvas(look)
      .then((livery) => {
        if (!gone) setSkins([{ car, body: look.car, livery, finish: look.finish === "pearl" ? "gloss" : look.finish }]);
      })
      .catch(() => {}); // the team's livery then
    return () => {
      gone = true;
    };
  }, [look, car]);
  return skins;
}
