/** The colour of a player's career outside its own mode (the Home, the careers): his club's once he has one. */

import type { HomePlayerCareer } from "./homeCareers";
import { clubColorOf, type ClubColor } from "./orgColor";

const CAREER_BLUE = "#1f52e0";
const DRAFT_ORANGE = "#ff6a1a";

/** The game's orange is the draft's: a player in it stands on the career's blue. */
export const playerColorOf = (c: Pick<HomePlayerCareer, "org" | "color">): ClubColor =>
  clubColorOf({ ...(c.org ? { realOrgRef: c.org } : {}), colors: { primary: c.color.toLowerCase() === DRAFT_ORANGE ? CAREER_BLUE : c.color } });
