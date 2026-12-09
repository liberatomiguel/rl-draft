// The tournament's broadcast starts at noon in Brasília (15:00 UTC) each day.
const FIRST_DAY = "2026-12-10";
const LAST_DAY = "2026-12-13";
const BRASILIA_OFFSET_MS = 3 * 60 * 60 * 1000;
export const KICKOFF_NOTICE_END = Date.parse("2026-12-14T03:00:00Z");

export function kickoffBroadcastDay(now: number): string | null {
  const local = new Date(now - BRASILIA_OFFSET_MS);
  const day = local.toISOString().slice(0, 10);
  return day >= FIRST_DAY && day <= LAST_DAY && local.getUTCHours() >= 12 ? day : null;
}
