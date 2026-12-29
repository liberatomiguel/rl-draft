/** Player Career: where each mechanic stands in the skill tree, read by the page and by its small drawing. */

import { MECHS, type MechDef, type MechKind } from "@/config/playerCareer";

const KINDS: readonly MechKind[] = ["ground", "aerial", "defence", "team", "pressure"];

/** A mechanic's place in its family: the column on a wide screen, the indent on a phone, and how far up the one it grows from is. */
interface Place {
  m: MechDef;
  /** Column from 0, and line of the family. */
  col: number;
  row: number;
  /** Lines between it and its parent, on the wide board and in the phone's list. */
  up: number;
  upList: number;
  child: boolean;
}

function placesOf(kind: MechKind): Place[] {
  const out: Place[] = [];
  let row = 0;
  const own = MECHS.filter((m) => m.kind === kind);
  const add = (m: MechDef, col: number, from: number | null) => {
    const parent = from === null ? null : out[from];
    const at = out.length;
    out.push({ m, col, row, up: parent ? row - parent.row : 0, upList: from === null ? 0 : at - from, child: !!parent });
    own.filter((x) => x.after === m.id).forEach((x, i) => {
      if (i) row++;
      add(x, col + 1, at);
    });
  };
  // The ones that grow from nothing and lead nowhere sit side by side.
  own.filter((m) => !m.after).forEach((m, i) => add(m, i, null));
  return out;
}
export const TREE = KINDS.map((k) => ({ k, places: placesOf(k) }));
