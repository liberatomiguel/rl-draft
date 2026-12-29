/**
 * Is there a career this device and the account do not agree on yet? A light
 * look (the account's rows and the stored saves), so the home can bring a
 * career over, or send one up, without loading the career stores on every visit.
 */

import { SAVE_PLACES } from "@/config/saves";
import { CAREER_CLOUD_ROWS, baseFor, parseBook, type CloudSlotMeta, type SlotBase } from "./careerCloud";
import { CAREER_KEY, PLAYER_KEY } from "./homeCareerKeys";
import { fetchCareerMetas } from "./supabase";

/** Where each kind keeps its record, and its first row in the account. */
const KINDS = [
  { saves: CAREER_KEY, book: "rocket-draft:career-cloud:v1", firstRow: 0 },
  { saves: PLAYER_KEY, book: "rocket-draft:player-cloud:v1", firstRow: CAREER_CLOUD_ROWS },
] as const;

type Stamped = { lastPlayedAt?: number; savedAt?: number; idle?: { anchor?: number } };

function read(key: string): string | null {
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

/** The stamp of every career stored under `key`. */
function stampsOf(key: string): number[] {
  try {
    const slots = (JSON.parse(read(key) ?? "null") as { state?: { slots?: (Stamped | null)[] } } | null)?.state?.slots ?? [];
    return slots.flatMap((s) => (s ? [s.lastPlayedAt ?? s.savedAt ?? s.idle?.anchor ?? 0] : []));
  } catch {
    return [];
  }
}

/** How many careers of one kind are on this device: they take the shared places. */
export const storedCareerCount = (key: string): number => stampsOf(key).length;

/**
 * One kind of career: `stamps` of the careers here, the account's `rows` and the
 * record of what was last agreed (both by row). `room`: places still free on
 * this device. An account career with no place for it is not pending.
 */
export function kindPending(
  stamps: readonly number[],
  rows: readonly (CloudSlotMeta | null)[],
  base: readonly (SlotBase | null)[],
  room: number,
): boolean {
  const agreed = (row: number) => {
    const c = rows[row];
    const b = base[row];
    return Boolean(c && b && !b.deleted && b.careerId === c.careerId && b.revision === c.revision);
  };
  const held = base.flatMap((b, row) => (agreed(row) ? [b!.stamp] : []));
  // Played here, new here, or removed here: the two lists differ, counting each.
  const listed = (x: readonly number[]) => [...x].sort((a, b) => a - b).join();
  if (listed(stamps) !== listed(held)) return true;
  return rows.some((c, row) => {
    if (!c || agreed(row)) return false;
    const b = base[row];
    return room > 0 || Boolean(b?.deleted && b.careerId === c.careerId && b.revision === c.revision);
  });
}

export async function careersPending(userId: string): Promise<boolean> {
  const metas = await fetchCareerMetas(userId);
  if (metas.status !== "ok") return false;
  const room = SAVE_PLACES - KINDS.reduce((n, k) => n + storedCareerCount(k.saves), 0);
  return KINDS.some(({ saves, book, firstRow }) => {
    const record = parseBook(read(book), () => "none");
    const at = Array.from({ length: CAREER_CLOUD_ROWS }, (_, row) => row);
    return kindPending(
      stampsOf(saves),
      at.map((row) => metas.slots.find((m) => m.slot === firstRow + row) ?? null),
      at.map((row) => baseFor(record, userId, row)),
      room,
    );
  });
}
