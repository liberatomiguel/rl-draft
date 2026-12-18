/**
 * Rocket Draft: the Friends League's live rooms (rooms.rocketdraft.app).
 *
 * The ONE Worker script of the project, kept apart from the site on purpose:
 * the site stays an assets-only Worker (free, unlimited); only a league's
 * screens open a WebSocket here. See docs/FRIENDS-LEAGUE.md and
 * DESIGN-DECISIONS #379.
 *
 * One Durable Object per room. It is a relay, not the room: the organizer's
 * browser still holds the room's state and is its only writer
 * (src/engine/league/leagueRoom.ts). What the relay adds:
 *  - identity: a browser claims its seat id with a secret key the first time,
 *    and that id is its own in the room from then on; every message carries
 *    the sender's real id (`from` is overwritten).
 *  - the organizer is the first id that sends a room state with itself as
 *    host. Only it sends states; the friends' messages (their teams included)
 *    go to it alone, so a friend never sees another team before the reveal.
 *  - who is online (`_on`), sent on every arrival and departure.
 *
 * Free-plan budget (Workers Free, reset 00:00 UTC): every WebSocket opened is a
 * Worker request and a Durable Object request (100k/day each); a message IN
 * counts 1/20 of a request; messages OUT are free; idle rooms hibernate and
 * cost no duration; `ping` is answered without waking the room. Storage: one
 * row per seat claim plus the alarm that wipes the room two days later. Over
 * any limit the rooms refuse connections until the reset, and the league falls
 * back to links. The site is never touched.
 */

import { DurableObject } from "cloudflare:workers";

interface Env {
  ROOMS: DurableObjectNamespace<LeagueRoom>;
}

/** The pages allowed to open a room (a browser always sends its Origin). */
const ORIGINS = [/^https:\/\/(staging\.)?rocketdraft\.app$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d{2,5})?$/];
const ROOM_PATH = /^\/r\/([0-9a-z]{7})$/;
const SEAT_ID = /^p[0-9a-z]{6,12}$/;
const SEAT_KEY = /^[0-9a-z]{16,64}$/;

/** A league of 12 plus reloads and second tabs. */
const MAX_SOCKETS = 40;
/** Seat ids a room ever accepts (bounds its storage). */
const MAX_SEATS = 64;
/** A message's size cap (a revealed room of 12 teams is a few KB). */
const MAX_CHARS = 48_000;
/** Messages a socket may send per minute (a draft burst is ~10). */
const RATE_PER_MIN = 180;
/** A room's storage is wiped this long after its first seat (rescheduled while someone is connected). */
const KEEP_MS = 2 * 24 * 3600_000;
const RECHECK_MS = 6 * 3600_000;

/** Friend → organizer messages (src/engine/league/leagueRoom.ts `RoomMsg`). */
// "watched" and "unlock" stay for pages that predate them (v2 and v3 rooms); "progress" and "ctl" since 17/12;
// "set" (a friend ready in the lobby) since 18/12.
const TO_HOST = new Set(["hello", "join", "set", "entry", "unlock", "leave", "watched", "progress", "ctl"]);

interface Tag {
  id: string | null;
  /** Rate window start and count. */
  w: number;
  n: number;
}

async function hashKey(key: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export class LeagueRoom extends DurableObject<Env> {
  /** Seat id → key hash, and the organizer's id; loaded once per wake. */
  private seats: Record<string, string> | null = null;
  private host: string | null | undefined = undefined;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    // Keep-alive pings are answered by the runtime: they never wake the room.
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  async fetch(): Promise<Response> {
    if (this.ctx.getWebSockets().length >= MAX_SOCKETS) return new Response("room full", { status: 429 });
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id: null, w: Date.now(), n: 0 } satisfies Tag);
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws: WebSocket, data: string | ArrayBuffer): Promise<void> {
    if (typeof data !== "string" || data.length > MAX_CHARS) return;
    const tag = ws.deserializeAttachment() as Tag;
    const now = Date.now();
    if (now - tag.w > 60_000) {
      tag.w = now;
      tag.n = 0;
    }
    tag.n += 1;
    if (tag.n > RATE_PER_MIN) {
      ws.close(4029, "too many messages");
      return;
    }

    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(data) as Record<string, unknown>;
    } catch {
      ws.serializeAttachment(tag);
      return;
    }
    if (!msg || typeof msg !== "object" || typeof msg.t !== "string") return;

    // First message: the seat claim.
    if (tag.id === null) {
      if (msg.t !== "_hi" || typeof msg.id !== "string" || typeof msg.key !== "string" || !(await this.claim(msg.id, msg.key))) {
        ws.close(4003, "seat refused");
        return;
      }
      tag.id = msg.id;
      ws.serializeAttachment(tag);
      // The room's clock: every page sets its own to this one (the broadcasts play on it).
      ws.send(JSON.stringify({ t: "_ok", now: Date.now() }));
      this.sendOnline();
      return;
    }
    ws.serializeAttachment(tag);

    const from = tag.id;
    msg.from = from;
    const host = await this.loadHost();
    if (msg.t === "state") {
      const state = msg.state as { host?: unknown } | null;
      if (!state || typeof state !== "object" || state.host !== from) return;
      if (host === null) await this.setHost(from);
      else if (host !== from) return;
      this.broadcast(JSON.stringify(msg), (id) => id !== from);
      return;
    }
    if (TO_HOST.has(msg.t) && host && host !== from) {
      this.broadcast(JSON.stringify(msg), (id) => id === host);
    }
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    try {
      ws.close(1000, "bye");
    } catch {
      // already closed
    }
    this.sendOnline(ws);
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    this.sendOnline(ws);
  }

  async alarm(): Promise<void> {
    if (this.ctx.getWebSockets().length > 0) {
      await this.ctx.storage.setAlarm(Date.now() + RECHECK_MS);
      return;
    }
    await this.ctx.storage.deleteAll();
    this.seats = null;
    this.host = undefined;
  }

  /** A seat id is its first claimer's: the same key passes, another is refused. */
  private async claim(id: string, key: string): Promise<boolean> {
    if (!SEAT_ID.test(id) || !SEAT_KEY.test(key)) return false;
    const seats = (this.seats ??= (await this.ctx.storage.get<Record<string, string>>("seats")) ?? {});
    const hash = await hashKey(key);
    if (seats[id]) return seats[id] === hash;
    if (Object.keys(seats).length >= MAX_SEATS) return false;
    seats[id] = hash;
    await this.ctx.storage.put("seats", seats);
    if ((await this.ctx.storage.getAlarm()) === null) await this.ctx.storage.setAlarm(Date.now() + KEEP_MS);
    return true;
  }

  private async loadHost(): Promise<string | null> {
    if (this.host === undefined) this.host = (await this.ctx.storage.get<string>("host")) ?? null;
    return this.host;
  }

  private async setHost(id: string): Promise<void> {
    this.host = id;
    await this.ctx.storage.put("host", id);
  }

  private broadcast(data: string, to: (id: string) => boolean, except?: WebSocket): void {
    for (const ws of this.ctx.getWebSockets()) {
      if (ws === except) continue;
      const tag = ws.deserializeAttachment() as Tag | null;
      if (!tag?.id || !to(tag.id)) continue;
      try {
        ws.send(data);
      } catch {
        // a socket on its way out
      }
    }
  }

  private sendOnline(except?: WebSocket): void {
    const ids = new Set<string>();
    for (const ws of this.ctx.getWebSockets()) {
      if (ws === except) continue;
      const tag = ws.deserializeAttachment() as Tag | null;
      if (tag?.id) ids.add(tag.id);
    }
    this.broadcast(JSON.stringify({ t: "_on", ids: [...ids] }), () => true, except);
  }
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/") return new Response("Rocket Draft rooms\n", { headers: { "content-type": "text/plain" } });
    const m = ROOM_PATH.exec(url.pathname);
    if (!m) return new Response("not found", { status: 404 });
    if (req.headers.get("Upgrade")?.toLowerCase() !== "websocket") return new Response("websocket only", { status: 426 });
    const origin = req.headers.get("Origin") ?? "";
    if (!ORIGINS.some((re) => re.test(origin))) return new Response("forbidden", { status: 403 });
    return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(req);
  },
} satisfies ExportedHandler<Env>;
