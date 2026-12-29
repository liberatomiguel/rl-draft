/** Player Career: what the vote saw in somebody, as figures. */

import type { PlayerCopy } from "@/content/playerCopy";
import type { AwardId, Nominee } from "@/engine/player/types";
import { num } from "../shared";

export const whyOf = (C: PlayerCopy, n: Nominee, id?: AwardId): [string, string][] => [
  ...(n.per !== undefined && (id === "attacker" || id === "defender") ? [[C.GOLDEN.per[id], num(C, n.per, 2)] as [string, string]] : []),
  [C.SELF.review.points, num(C, n.pts)],
  [C.UI.rating, num(C, n.rating, 1)],
  [C.PLAYER.titles, num(C, n.titles)],
  // What the vote counts besides the season's figures; the row is there only for who has one.
  ...(n.mvps ? [[C.SELF.review.mvps, num(C, n.mvps)] as [string, string]] : []),
];
