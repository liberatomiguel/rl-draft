/** Player Career: a match event in words. Pure. */

import type { PlayerCopy } from "@/content/playerCopy";
import type { MatchEvent, MatchSide } from "@/engine/player/types";

export function feedText(C: PlayerCopy, sides: readonly [MatchSide, MatchSide], e: MatchEvent): string {
  const F = C.FEED;
  const nameOf = (side: 0 | 1, p: number | undefined) => (p === undefined ? "" : (sides[side].players[p]?.n ?? ""));
  const us = e.s === 0;
  const me = us && e.p === 0;
  const other = us ? 1 : 0;
  const mech = e.m ? C.MECH[e.m].n : "";
  const pick = <T,>(l: readonly T[]): T => l[(e.t * 7 + e.p) % l.length];
  // A goal names who passed; everything else names who was on the other end.
  const p = { n: nameOf(e.s, e.p), a: nameOf(e.k === "goal" ? e.s : other, e.a), m: mech };
  const onMe = !us && e.a === 0;
  switch (e.k) {
    case "goal":
      return pick(!us ? F.goalOpp : me ? F.goalMe : e.a === 0 ? F.goalAssist : F.goalMate)(p);
    case "save":
      return pick(!us ? (onMe ? F.saveOppMe : F.saveOpp) : me ? F.saveMe : F.saveMate)(p);
    case "stop":
      return pick(!us ? F.stopOpp : me ? F.stopMe : F.stopMate)(p);
    case "shot":
      return pick(!us ? F.shotOpp : me ? F.shotMe : F.shotUs)(p);
    case "demo":
      return pick(!us ? (onMe ? F.demoOppMe : F.demoOpp) : me ? F.demoMe : F.demoUs)(p);
    case "steal":
      return pick(!us ? F.stealOpp : me ? F.stealMe : F.stealUs)(p);
    default:
      return pick(F.mid)();
  }
}
