/** Player Career: the crest of a team that is no real club: the one its players made, or the creator's own for its name. */

import { rivalCrestFor } from "@/components/career/OrgMark";
import type { TeamCrest } from "@/engine/player/types";
import { activePlayer, usePlayerStore } from "@/store/playerStore";

const letters = (name: string): string => {
  const words = name.trim().split(/\s+/);
  return (words.length > 1 ? words.map((w) => w[0]).join("") : words[0]).slice(0, 3).toUpperCase();
};

/** The crest he made, for his own team. */
const his = (name: string): TeamCrest | undefined => {
  const t = activePlayer(usePlayerStore.getState())?.team;
  return t && t.name === name ? t.crest : undefined;
};

/** The crest he drew, or none: the one a name comes with is not his (PC138). */
export const madeCrest = (name: string, crest?: TeamCrest): TeamCrest | undefined => {
  if (!crest) return undefined;
  const plain = rivalCrestFor(name, name);
  return crest.id === plain.crestId && JSON.stringify(crest.colors) === JSON.stringify(plain.colors) ? undefined : crest;
};

/** Seeded by the name alone: the same team wears the same crest in an offer, on his card and in a bracket. */
export const crestOfName = (name: string, made: TeamCrest | undefined = his(name)) => (made ? { crestId: made.id, colors: made.colors, abbrev: letters(name) } : rivalCrestFor(name, name));
