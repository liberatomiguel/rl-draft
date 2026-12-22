/**
 * v2.3 friends league: the live room's wire. A WebSocket to the rooms Worker
 * (`workers/league-rooms`, rooms.rocketdraft.app): one Durable Object per room
 * relays the room's messages (`RoomMsg`) between the organizer and the friends,
 * says who has the room open, and keeps each seat id to the browser that
 * claimed it (`leagueSeatKey`). The friends' messages reach the organizer
 * alone, so no friend sees another team before the reveal.
 *
 *  - `NEXT_PUBLIC_LEAGUE_ROOMS_URL` overrides the address (local:
 *    `ws://localhost:8789`, the Worker's `wrangler dev`).
 *  - `NEXT_PUBLIC_LEAGUE_LIVE=0` turns the rooms off.
 *
 * Without a wire (off, refused, the free daily quota spent until 00:00 UTC)
 * the league falls back to entries sent by link (`#e=`). It keeps trying while
 * the page is open, and again whenever the page comes back to the front.
 *
 * A page that leaves the room (closed, reloaded, or off to another page of the
 * game) says `bye` first. For the organizer that starts the room's short
 * grace, and the league ends unless it comes back (Miguel, 18/12). An ended
 * room says `_closed`: the status turns "closed" and the wire stops.
 *
 * The room's chat (v2.3.5) rides the same wire but not the room's state: a `say` goes to the relay, which
 * sends it to every screen (this one's included); lines and the backlog on arrival (`_chat`) go to `onChat`.
 */

import { chatLineOf, type ChatLine, type QuickChatKey } from "@/engine/league/leagueChat";
import type { RoomMsg } from "@/engine/league/leagueRoom";
import { syncRoomClock } from "./roomClock";

const ROOMS_URL = process.env.NEXT_PUBLIC_LEAGUE_ROOMS_URL || "wss://rooms.rocketdraft.app";

export const liveRooms = process.env.NEXT_PUBLIC_LEAGUE_LIVE !== "0";

/** Keep-alive (answered by the Worker's runtime without waking the room). */
const PING_MS = 45_000;
const RETRY_MS = [1_000, 2_000, 5_000, 10_000, 20_000, 30_000];
/** Failed connections in a row before the screen says the room is unreachable (it keeps trying). */
const FAIL_AFTER = 3;
/** The Worker's close code for a seat id claimed by another browser: retrying cannot help. */
const SEAT_REFUSED = 4003;
/** The Worker's close code for a room that ended (its organizer left). */
const ROOM_CLOSED = 4010;

export type LiveStatus = "off" | "connecting" | "live" | "failed" | "closed";

export interface LiveRoom {
  send(msg: RoomMsg): void;
  /** A chat line to the room (text, or a quick-chat key). */
  say(line: { text: string } | { q: QuickChatKey }): void;
  close(): void;
}

export interface LiveHandlers {
  onMsg(msg: RoomMsg): void;
  /** The seat ids with the room open right now. */
  onOnline(ids: string[]): void;
  onStatus(status: LiveStatus): void;
  /** Chat lines: one as it is said, or the room's last lines when this screen arrives. */
  onChat?(lines: ChatLine[]): void;
}

/** Open the room's wire. Resolves null (and reports "off") when this build has no live rooms. */
export async function openLiveRoom(
  room: string,
  me: { id: string; key: string; name: string },
  h: LiveHandlers,
): Promise<LiveRoom | null> {
  if (!liveRooms || typeof WebSocket === "undefined") {
    h.onStatus("off");
    return null;
  }

  let closed = false;
  let ws: WebSocket | null = null;
  let ready = false;
  let fails = 0;
  let retry: ReturnType<typeof setTimeout> | null = null;
  let ping: ReturnType<typeof setInterval> | null = null;

  const stopPing = () => {
    if (ping) clearInterval(ping);
    ping = null;
  };

  // The room ended: no more tries.
  const ended = () => {
    if (closed) return;
    closed = true;
    if (retry) clearTimeout(retry);
    retry = null;
    stopPing();
    detach();
    const sock = ws;
    ws = null;
    ready = false;
    if (sock && sock.readyState === WebSocket.OPEN) sock.close(1000, "closed");
    h.onOnline([]);
    h.onStatus("closed");
  };

  const sayBye = () => {
    if (ready && ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ t: "bye" }));
  };

  const schedule = () => {
    if (closed || retry) return;
    retry = setTimeout(() => {
      retry = null;
      connect();
    }, RETRY_MS[Math.min(fails, RETRY_MS.length) - 1] ?? RETRY_MS[0]);
  };

  const connect = () => {
    if (closed || ws) return;
    h.onStatus(fails >= FAIL_AFTER ? "failed" : "connecting");
    let sock: WebSocket;
    try {
      sock = new WebSocket(`${ROOMS_URL}/r/${room}`);
    } catch {
      fails += 1;
      schedule();
      return;
    }
    ws = sock;
    let sentAt = 0;
    let unanswered = 0;
    const lost = () => {
      if (ws !== sock) return;
      ws = null;
      ready = false;
      stopPing();
      if (closed) return;
      h.onOnline([]);
      fails += 1;
      h.onStatus(fails >= FAIL_AFTER ? "failed" : "connecting");
      schedule();
    };
    sock.onopen = () => {
      sentAt = Date.now();
      sock.send(JSON.stringify({ t: "_hi", id: me.id, key: me.key, name: me.name }));
    };
    sock.onmessage = (event) => {
      unanswered = 0;
      if (closed || ws !== sock || typeof event.data !== "string" || event.data === "pong") return;
      let msg: { t?: unknown; ids?: unknown; now?: unknown } | null = null;
      try {
        msg = JSON.parse(event.data) as { t?: unknown; ids?: unknown; now?: unknown };
      } catch {
        return;
      }
      if (!msg || typeof msg !== "object") return;
      if (msg.t === "_closed") {
        ended();
        return;
      }
      if (msg.t === "_ok") {
        if (typeof msg.now === "number") syncRoomClock(msg.now, sentAt, Date.now());
        ready = true;
        fails = 0;
        stopPing();
        ping = setInterval(() => {
          // v2.3.11 (#402): a connection that died without closing (Wi-Fi to mobile data, a slept phone) looks
          // open for minutes. Two pings with no answer: leave it and connect again. Counted, not timed: a
          // background tab's timers run late.
          if (unanswered >= 2) {
            lost();
            sock.close();
            return;
          }
          if (sock.readyState !== WebSocket.OPEN) return;
          unanswered += 1;
          sock.send("ping");
        }, PING_MS);
        h.onStatus("live");
        return;
      }
      if (msg.t === "_on") {
        if (Array.isArray(msg.ids)) h.onOnline(msg.ids.filter((x): x is string => typeof x === "string"));
        return;
      }
      if (msg.t === "say" || msg.t === "_chat") {
        const raw: unknown[] = msg.t === "say" ? [msg] : Array.isArray((msg as { lines?: unknown }).lines) ? (msg as { lines: unknown[] }).lines : [];
        const lines = raw.map(chatLineOf).filter((l): l is ChatLine => l !== null);
        if (lines.length) h.onChat?.(lines);
        return;
      }
      if (ready) h.onMsg(msg as RoomMsg);
    };
    sock.onclose = (event) => {
      if (ws !== sock) return;
      if (!closed && event.code === ROOM_CLOSED) {
        ended();
        return;
      }
      if (!closed && event.code === SEAT_REFUSED) {
        ws = null;
        ready = false;
        stopPing();
        h.onOnline([]);
        h.onStatus("failed");
        return;
      }
      lost();
    };
  };

  // Back to the front (a phone that slept, a tab put aside): try again at once.
  const wake = () => {
    if (closed || ws || document.visibilityState !== "visible") return;
    if (retry) clearTimeout(retry);
    retry = null;
    connect();
  };
  // Back from the browser's page cache: the socket did not survive it.
  const onShow = (e: PageTransitionEvent) => {
    if (e.persisted) wake();
  };
  document.addEventListener("visibilitychange", wake);
  window.addEventListener("online", wake);
  window.addEventListener("pagehide", sayBye);
  window.addEventListener("pageshow", onShow);
  function detach() {
    document.removeEventListener("visibilitychange", wake);
    window.removeEventListener("online", wake);
    window.removeEventListener("pagehide", sayBye);
    window.removeEventListener("pageshow", onShow);
  }

  connect();

  return {
    send(msg) {
      if (closed || !ready || !ws || ws.readyState !== WebSocket.OPEN) return;
      ws.send(JSON.stringify(msg));
    },
    say(line) {
      if (closed || !ready || !ws || ws.readyState !== WebSocket.OPEN) return;
      ws.send(JSON.stringify({ t: "say", ...line }));
    },
    close() {
      if (closed) return;
      sayBye();
      closed = true;
      if (retry) clearTimeout(retry);
      stopPing();
      detach();
      const sock = ws;
      ws = null;
      if (sock && (sock.readyState === WebSocket.OPEN || sock.readyState === WebSocket.CONNECTING)) sock.close(1000, "bye");
    },
  };
}
