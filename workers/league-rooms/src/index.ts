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
 *  - the room as last sent (v2.3.4): the organizer's latest state goes to every
 *    friend who arrives, right after `_ok`. Without it a friend who opened the
 *    invite while the organizer's page was in the background (a phone that
 *    switched to the chat to send the link, a tab the browser froze) saw an
 *    empty room until that page woke up: the friend's hello reached a page that
 *    could not answer. It is the public state every screen already gets (no
 *    team before the reveal). Kept in memory; written to storage in the lobby
 *    and when the phase changes, so a room that hibernated still has it.
 *  - the room's end (Miguel, 18/12: the organizer leaves, the league is over).
 *    The organizer's page says `bye` when it closes or leaves the league; once
 *    its last socket is gone the room waits `BYE_GRACE_MS` (a reload comes
 *    back sooner), or `GONE_GRACE_MS` when the socket dropped without a bye
 *    (a phone that put the page aside), then closes: everyone gets `_closed`
 *    and every later connection too, until the room is wiped.
 *
 * Free-plan budget (Workers Free, reset 00:00 UTC): every WebSocket opened is a
 * Worker request and a Durable Object request (100k/day each); a message IN
 * counts 1/20 of a request; messages OUT are free; idle rooms hibernate and
 * cost no duration; `ping` is answered without waking the room. Storage: one
 * row per seat claim plus the alarm that wipes the room two days later. Over
 * any limit the rooms refuse connections until the reset, and the league falls
 * back to links. The site is never touched. A room's end is one alarm.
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
/** The organizer said bye (closed the tab, left the league): a reload is back well within this. */
const BYE_GRACE_MS = 15_000;
/** The organizer's socket dropped without a bye (a phone that slept, a lost connection). */
const GONE_GRACE_MS = 3 * 60_000;
/** The close code of a room that ended (src/lib/leagueLive.ts). */
const CLOSED_CODE = 4010;

/** Friend → organizer messages (src/engine/league/leagueRoom.ts `RoomMsg`). */
// "watched" and "unlock" stay for pages that predate them (v2 and v3 rooms); "progress" and "ctl" since 17/12;
// "set" (a friend ready in the lobby) since 18/12.
const TO_HOST = new Set(["hello", "join", "set", "entry", "unlock", "leave", "watched", "progress", "ctl"]);

/** The organizer's last state message, as relayed (`from` stamped), with its phase and revision. */
interface Kept {
  data: string;
  phase: unknown;
  rev: unknown;
}

interface Tag {
  id: string | null;
  /** The page said it is leaving (`bye`). */
  bye?: boolean;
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
  private closed: boolean | undefined = undefined;
  /** The room as last sent (freshest in memory) and the phase of the copy in storage. */
  private kept: Kept | null | undefined = undefined;
  private storedPhase: unknown = undefined;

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
      if (await this.isClosed()) {
        ws.send(JSON.stringify({ t: "_closed" }));
        ws.close(CLOSED_CODE, "room closed");
        return;
      }
      const host = await this.loadHost();
      // The organizer is back before the room closed.
      if (msg.id === host) await this.cancelClose();
      // The room's clock: every page sets its own to this one (the broadcasts play on it).
      ws.send(JSON.stringify({ t: "_ok", now: Date.now() }));
      // A friend sees the room at once, even when the organizer's page cannot answer yet.
      if (host && msg.id !== host) {
        const kept = await this.loadKept();
        if (kept) ws.send(kept.data);
      }
      this.sendOnline();
      return;
    }
    ws.serializeAttachment(tag);

    if (msg.t === "bye") {
      tag.bye = true;
      ws.serializeAttachment(tag);
      return;
    }
    const from = tag.id;
    msg.from = from;
    const host = await this.loadHost();
    if (msg.t === "state") {
      const state = msg.state as { host?: unknown } | null;
      if (!state || typeof state !== "object" || state.host !== from) return;
      if (host === null) await this.setHost(from);
      else if (host !== from) return;
      const out = JSON.stringify(msg);
      this.broadcast(out, (id) => id !== from);
      await this.keep(out, state as { phase?: unknown; rev?: unknown });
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
    await this.hostLeft(ws);
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    this.sendOnline(ws);
    await this.hostLeft(ws);
  }

  /** One alarm for two clocks: the organizer's grace (`closeAt`) and the room's wipe (`wipeAt`). */
  async alarm(): Promise<void> {
    const now = Date.now();
    let closeAt = await this.ctx.storage.get<number>("closeAt");
    if (closeAt !== undefined && now >= closeAt - 1_000) {
      await this.ctx.storage.delete("closeAt");
      closeAt = undefined;
      const host = await this.loadHost();
      if (host && !this.online(host)) await this.closeRoom();
    }
    // Rooms from before the grace kept no wipeAt: their alarm was the wipe.
    let wipeAt = (await this.ctx.storage.get<number>("wipeAt")) ?? now;
    if (now >= wipeAt - 1_000) {
      if (this.ctx.getWebSockets().length === 0) {
        await this.ctx.storage.deleteAll();
        this.seats = null;
        this.host = undefined;
        this.closed = undefined;
        this.kept = undefined;
        this.storedPhase = undefined;
        return;
      }
      wipeAt = now + RECHECK_MS;
      await this.ctx.storage.put("wipeAt", wipeAt);
    }
    await this.ctx.storage.setAlarm(Math.min(wipeAt, closeAt ?? Infinity));
  }

  /** The organizer's last socket is gone: the room closes after the grace unless it comes back. */
  private async hostLeft(ws: WebSocket): Promise<void> {
    const tag = ws.deserializeAttachment() as Tag | null;
    const host = await this.loadHost();
    if (!tag?.id || tag.id !== host || (await this.isClosed()) || this.online(host, ws)) return;
    const closeAt = Date.now() + (tag.bye ? BYE_GRACE_MS : GONE_GRACE_MS);
    await this.ctx.storage.put("closeAt", closeAt);
    const alarm = await this.ctx.storage.getAlarm();
    if (alarm === null || alarm > closeAt) await this.ctx.storage.setAlarm(closeAt);
  }

  private async cancelClose(): Promise<void> {
    if ((await this.ctx.storage.get<number>("closeAt")) === undefined) return;
    await this.ctx.storage.delete("closeAt");
    const wipeAt = await this.ctx.storage.get<number>("wipeAt");
    if (wipeAt !== undefined) await this.ctx.storage.setAlarm(wipeAt);
  }

  /** The league is over: everyone is told, and every later connection too. */
  private async closeRoom(): Promise<void> {
    this.closed = true;
    await this.ctx.storage.put("closed", true);
    const bye = JSON.stringify({ t: "_closed" });
    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.send(bye);
        ws.close(CLOSED_CODE, "room closed");
      } catch {
        // a socket on its way out
      }
    }
  }

  private async isClosed(): Promise<boolean> {
    if (this.closed === undefined) this.closed = (await this.ctx.storage.get<boolean>("closed")) ?? false;
    return this.closed;
  }

  /** A seat id has a socket open (but `except`). */
  private online(id: string, except?: WebSocket): boolean {
    return this.ctx.getWebSockets().some((ws) => ws !== except && (ws.deserializeAttachment() as Tag | null)?.id === id);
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
    if ((await this.ctx.storage.get<number>("wipeAt")) === undefined) {
      const wipeAt = Date.now() + KEEP_MS;
      await this.ctx.storage.put("wipeAt", wipeAt);
      const alarm = await this.ctx.storage.getAlarm();
      if (alarm === null || alarm > wipeAt) await this.ctx.storage.setAlarm(wipeAt);
    }
    return true;
  }

  private async loadKept(): Promise<Kept | null> {
    if (this.kept === undefined) {
      const stored = (await this.ctx.storage.get<Kept>("kept")) ?? null;
      this.kept = stored;
      this.storedPhase = stored ? stored.phase : null;
    }
    return this.kept;
  }

  /**
   * The organizer's newest state, for friends who arrive later. Storage writes
   * stay few (Workers Free counts rows written): in the lobby, where friends
   * arrive, and once per phase change; a re-send of the same revision writes nothing.
   */
  private async keep(data: string, state: { phase?: unknown; rev?: unknown }): Promise<void> {
    const prev = await this.loadKept();
    if (prev && prev.rev === state.rev && prev.phase === state.phase) return;
    const next: Kept = { data, phase: state.phase, rev: state.rev };
    this.kept = next;
    if (state.phase === "lobby" || state.phase !== this.storedPhase) {
      await this.ctx.storage.put("kept", next);
      this.storedPhase = state.phase;
    }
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
