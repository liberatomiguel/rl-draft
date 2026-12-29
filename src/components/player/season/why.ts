/** Player Career: what the vote saw in somebody, as figures. */

import type { PlayerCopy } from "@/content/playerCopy";
import type { Nominee } from "@/engine/player/types";
import { num } from "../shared";

export const whyOf = (C: PlayerCopy, n: Nominee): [string, string][] => [
  [C.SELF.review.points, num(C, n.pts)],
  [C.UI.rating, num(C, n.rating, 1)],
  [C.PLAYER.titles, num(C, n.titles)],
  // What the vote counts besides the season's figures; the row is there only for who has one.
  ...(n.mvps ? [[C.SELF.review.mvps, num(C, n.mvps)] as [string, string]] : []),
];
