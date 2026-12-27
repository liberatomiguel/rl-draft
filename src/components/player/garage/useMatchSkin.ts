"use client";

/** Player Career: his car in the 3D match, painted as in his garage (`MatchStage`'s `skins`). */

import { useEffect, useState } from "react";
import type { ViewerSkin } from "@/components/match/viewer/viewerApi";
import type { PlayerSave } from "@/engine/player/types";
import { liveryCanvas } from "@/lib/garage/engine";
import { carOf } from "../match/script";
import { useCarLook } from "./look";

/** Undefined until the livery is painted; without it the car wears its team's. `mine`: his side of the pitch, 0 blue, 1 orange; he is its first car. */
export function useMatchSkin(s: Pick<PlayerSave, "me" | "team" | "garage">, mine: 0 | 1): readonly ViewerSkin[] | undefined {
  const look = useCarLook(s, mine === 0 ? "blue" : "orange");
  const [skins, setSkins] = useState<readonly ViewerSkin[]>();
  useEffect(() => {
    let gone = false;
    liveryCanvas(look)
      .then((livery) => {
        if (!gone) setSkins([{ car: carOf(mine), body: look.car, livery, finish: look.finish === "pearl" ? "gloss" : look.finish }]);
      })
      .catch(() => {}); // the team's livery then
    return () => {
      gone = true;
    };
  }, [look, mine]);
  return skins;
}
