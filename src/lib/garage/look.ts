/**
 * Cars that are not built in a garage: a team's, in its own decal, and a stranger's, dealt from his
 * name with the rarer things less often. Used on the 3D stage (`components/garage/useCarSkins`).
 * Pure and light: nothing here reads the dataset.
 */

import { FIRST_CAR, SIDE_PAINT } from "@/config/playerGarage";
import { orgLogoSrc } from "@/lib/assets";
import { clubColorOf } from "@/lib/orgColor";
import { createRng } from "@/lib/rng";
import { DECAL_IDS, decalOfTeam, FINISH_IDS, isTeamDecal, PAINTS, SIDE_PAINTS, type CarConfig, type CarLook, type ClubMark } from "./config";
import { rarityOf, type Rarity } from "./rarity";

type Side = CarLook["team"];
/** How often a stranger's car has something of each rarity. */
const ODDS: Record<Rarity, number> = { common: 46, uncommon: 30, rare: 16, epic: 6, legendary: 2 };

const hash = (x: string): number => {
  let h = 0x811c9dc5;
  for (let i = 0; i < x.length; i++) h = Math.imul(h ^ x.charCodeAt(i), 0x01000193);
  return h >>> 0;
};

function deal<T extends string>(kind: string, ids: readonly T[], roll: () => number): T {
  const total = ids.reduce((a, id) => a + ODDS[rarityOf(`${kind}:${id}`)], 0);
  let left = roll() * total;
  return ids.find((id) => (left -= ODDS[rarityOf(`${kind}:${id}`)]) < 0) ?? ids[0];
}

/** A car built on the blue side, on either: the orange one takes the same place of its own paints. */
export function onSide(car: CarConfig, side: Side): CarLook {
  const at = (SIDE_PAINTS.blue as readonly string[]).indexOf(car.primary);
  return { ...car, ...(side === "orange" ? { primary: SIDE_PAINTS.orange[at] ?? SIDE_PAINT.orange } : {}), team: side, club: null };
}

/** Somebody with no team: always the same car for the same name, on the colours of his side. */
export function strangerLook(name: string, side: Side): CarLook {
  const rng = createRng(hash(name));
  const one = <T,>(of: readonly T[]): T => of[Math.floor(rng.next() * of.length)];
  const body = Math.floor(rng.next() * SIDE_PAINTS.blue.length);
  const secondary = one(PAINTS);
  const decal = deal("decal", DECAL_IDS, () => rng.next());
  const finish = deal("finish", FINISH_IDS, () => rng.next());
  return { ...FIRST_CAR, primary: SIDE_PAINTS[side][body], secondary, decal, finish, team: side, club: null };
}

/** A team's own car: the decal drawn for it, or a club decal in its crest and colours. */
export function teamLook(ref: string, club: ClubMark, side: Side): CarLook {
  const decal = decalOfTeam(ref);
  return { ...FIRST_CAR, primary: SIDE_PAINT[side], secondary: "#ffffff", decal, team: side, club: isTeamDecal(decal) ? club : null };
}

/** A real club's mark. Null for one the game made up (its ref has a ":"), or has no logo of. */
export function orgMark(org: string, tag: string): ClubMark | null {
  if (org.includes(":") || !orgLogoSrc(org, 88)) return null;
  const c = clubColorOf({ realOrgRef: org, colors: { primary: "" } });
  return { org, colors: { primary: c.field, secondary: c.ink }, tag };
}
