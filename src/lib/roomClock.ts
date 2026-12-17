/**
 * v2.3 friends league (17/12): the room's clock. A series is a broadcast that every screen plays at the same
 * moment, so every page reads one clock: the rooms Worker's, sent with its welcome (`_ok.now`). The page keeps
 * the offset to its own clock, half the welcome's round trip included. Without a live room it is the page's own.
 */

let offset = 0;

/** Now on the room's clock (ms since the epoch). */
export const roomNow = (): number => Date.now() + offset;

/** The Worker said `serverNow` to a hello sent at `sentAt`, received at `receivedAt` (this page's clock). */
export function syncRoomClock(serverNow: number, sentAt: number, receivedAt: number): void {
  if (!Number.isFinite(serverNow) || receivedAt < sentAt) return;
  offset = serverNow + (receivedAt - sentAt) / 2 - receivedAt;
}
