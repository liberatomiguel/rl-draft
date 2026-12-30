/** The newsroom's story about his world, his story or his era (Player Career), in the language of `S`. */

import type { EraGoalId, RuleId, StoryId } from "@/config/sagas";
import { goalTarget } from "@/engine/sagas";
import type { WireEntry, WireWords } from "../player/wire.en";
import type { SagaCopy } from "./en";

export function sagaWire(S: SagaCopy): WireEntry {
  const rule = (p: WireWords) => {
    const r = S.rule[p.rule as RuleId];
    const x = { id: p.rule, region: p.region, stat: p.stat };
    return r ? { n: r.n(x), d: (r.me ?? r.d)(x) } : { n: "", d: "" };
  };
  return {
    t: (p) => {
      switch (p.what) {
        case "sagaGhost":
          return [S.news.ghostBack(p.name)];
        case "sagaEra":
          return [S.news.era(Number(p.n), rule(p).n)];
        case "sagaSeason":
          return [S.news.season(rule(p).n)];
        case "sagaKept":
          return [S.news.kept(S.story[p.story as StoryId].n)];
        case "sagaLost":
          return [S.news.lost(S.story[p.story as StoryId].n)];
        default:
          return [S.news.met(S.goal[p.goal as EraGoalId](goalTarget(p.goal as EraGoalId, "player")))];
      }
    },
    b: (p) => {
      switch (p.what) {
        case "sagaGhost":
          return S.start.ghostPlayer(Number(p.n));
        case "sagaEra":
          return S.news.eraBody(rule(p).d);
        case "sagaSeason":
          return rule(p).d;
        case "sagaLost":
          return S.news.lostBody;
        default:
          return S.news.keptBody(Number(p.stars));
      }
    },
  };
}
