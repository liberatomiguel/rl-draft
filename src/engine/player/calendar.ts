/** Player Career: the 36 week season. Pure. */

import { PC_CALENDAR as C, PC_SEASONS, PC_TIME, type CupId, type OfficialId } from "@/config/playerCareer";

export interface WeekInfo {
  w: number;
  split: 1 | 2 | 3 | null;
  offset: number;
  official: OfficialId | null;
  /** The bigger amateur cups on this weekend. */
  special: CupId | null;
  window: boolean;
  /** A weekend of amateur cups. */
  cup: boolean;
}

export const seasonYearOf = (s: number): number => 2020 + s;
export const ageAt = (s: number): number => PC_TIME.startAge + s;

export function seasonLabel(s: number): string {
  return PC_SEASONS[s]?.label ?? `RLCS ${2021 + s}`;
}

/** The season by its years alone, where the RLCS is understood. The tenth one has none: it keeps its name. */
export function yearLabel(s: number): string {
  const t = seasonLabel(s);
  return /\d/.test(t) ? t.replace("RLCS ", "") : t;
}

/** The season whose Worlds was never played: the pandemic took the first one. */
export const worldsOff = (s: number): boolean => (C.cancelled.seasons as readonly number[]).includes(s);

/** What week `w` of season `s` holds. */
export function weekInfo(w: number, s: number): WeekInfo {
  let split: WeekInfo["split"] = null;
  let offset = 0;
  C.splitStart.forEach((start, i) => {
    if (w >= start && w < start + 10) {
      split = (i + 1) as 1 | 2 | 3;
      offset = w - start + 1;
    }
  });
  const has = (list: readonly number[]) => list.includes(offset);
  const official: OfficialId | null =
    w === C.worlds ? (worldsOff(s) ? null : "worlds") : split && has(C.qualifier) ? "qualifier" : split && has(C.regional) ? "regional" : split && offset === C.major ? "major" : null;
  const special: CupId | null = w === C.finals ? "finals" : w === C.lastOpen || (split && has(C.open)) ? "open" : split && offset === C.rising ? "rising" : split && offset === C.invite ? "invite" : null;
  return { w, split, offset, official, special, window: has2(C.preseason, w) || (split !== null && offset === C.window), cup: w === C.lastOpen || (split !== null && (has(C.cup) || has(C.open))) };
}

const has2 = (list: readonly number[], w: number) => list.includes(w);

/** Weeks lived, to measure gaps across seasons. */
export const weekNo = (s: number, w: number): number => s * PC_TIME.weeks + w;

/** The next week (this one included unless `after`) that satisfies `test`, or null in this season. */
export function nextWeek(w: number, s: number, test: (i: WeekInfo) => boolean): WeekInfo | null {
  for (let x = w; x <= PC_TIME.weeks; x++) {
    const i = weekInfo(x, s);
    if (test(i)) return i;
  }
  return null;
}

/** A calendar date for a week: seasons run from the first Monday of September (day 0 is always a Monday). */
export function dateOfWeek(s: number, w: number, day = 0): Date {
  const first = new Date(Date.UTC(seasonYearOf(s), 8, 1));
  const monday = first.getTime() + ((8 - first.getUTCDay()) % 7) * 86_400_000;
  return new Date(monday + ((w - 1) * 7 + day) * 86_400_000);
}
