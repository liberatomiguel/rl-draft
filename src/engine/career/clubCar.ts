import { teamMark } from "../onlineGarage";
import type { CareerSave } from "./types";

/** The manager's club drives its own decal in the 3D matches once it has won a title, played a Major, or he has won Worlds with it in any career. */
export function clubDecalEarned(save: Pick<CareerSave, "stats" | "identity">, marks: readonly string[] | undefined): boolean {
  const s = save.stats;
  const org = save.identity.realOrgRef;
  return s.titlesT3 + s.titlesT2 + s.titlesRegional + s.titlesMajor + s.titlesWorlds + s.majorsQualified > 0 || Boolean(org && marks?.includes(teamMark(org)));
}
