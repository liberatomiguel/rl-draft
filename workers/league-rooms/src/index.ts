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
 *  - the room's chat (v2.3.5, Miguel 18/12: "um chat de texto, somente para a sala"): a seated friend's
 *    `say` (a line of text, or a quick-chat key the pages translate) goes straight to every screen in the
 *    room, the sender's included (the order everyone sees is the relay's), without the organizer's page.
 *    The last `CHAT_KEEP` lines go to whoever arrives (a reload, a friend who joins late). They are written
 *    to storage as one row, at most once per `CHAT_FLUSH_MS` (the room may hibernate between two lines);
 *    the wipe two days later takes them. Its own rate (v2.3.7): `CHAT_BURST` lines in a row, then none until
 *    `CHAT_BURST_MS` after the first of them; `CHAT_PER_MIN` a minute.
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
 * row per seat claim plus the alarm that wipes the room two days later, and the
 * chat's row at most every `CHAT_FLUSH_MS` while friends talk. Over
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
/** Sockets one seat id may hold (reloads, second tabs): the oldest gives way. */
const MAX_PER_SEAT = 4;
/** In a full room, a socket that has not claimed a seat after this long gives way. */
const CLAIM_MS = 10_000;
/** The close code of a refused or replaced socket: the page does not try again (src/lib/leagueLive.ts). */
const REFUSED_CODE = 4003;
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

/** The chat (v2.3.5): a line's length, a quick-chat key, the lines kept for arrivals, the pace per socket. */
const CHAT_MAX_LEN = 200;
const CHAT_KEY = /^[a-z0-9-]{1,24}$/;
const CHAT_KEEP = 50;
/** The site's LEAGUE.chat.burst and burstWindowMs (Miguel, 19/12: several quick lines, then a few seconds). */
const CHAT_BURST = 5;
const CHAT_BURST_MS = 6_000;
const CHAT_PER_MIN = 30;
/** The chat's row is written at most this often (a pending write keeps the room awake until it is done). */
const CHAT_FLUSH_MS = 3_000;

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
  /** When the socket was accepted (the runtime lists sockets in no useful order). */
  at?: number;
  /** The page said it is leaving (`bye`). */
  bye?: boolean;
  /** Rate window start and count. */
  w: number;
  n: number;
  /** The chat's own pace: the last lines' times (the burst), and the minute's window start and count. */
  cr?: number[];
  cw?: number;
  cn?: number;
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
  /** The chat's last lines as relayed; loaded once per wake. A write is pending while `chatFlush` is set. */
  private chat: string[] | undefined = undefined;
  private chatFlush: ReturnType<typeof setTimeout> | null = null;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    // Keep-alive pings are answered by the runtime: they never wake the room.
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  async fetch(): Promise<Response> {
    const open = this.ctx.getWebSockets();
    if (open.length >= MAX_SOCKETS) {
      // Silent sockets (a script holding the room's places) never keep a friend out.
      const silent = open.find((ws) => {
        const tag = ws.deserializeAttachment() as Tag | null;
        return tag?.id === null && Date.now() - (tag.at ?? 0) > CLAIM_MS;
      });
      if (!silent) return new Response("room full", { status: 429 });
      silent.close(REFUSED_CODE, "no seat claimed");
    }
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id: null, at: Date.now(), w: Date.now(), n: 0 } satisfies Tag);
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws: WebSocket, data: string | ArrayBuffer): Promise<void> {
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
    // Saved before any early return: a message the room drops still counts against the pace.
    ws.serializeAttachment(tag);
    if (typeof data !== "string" || data.length > MAX_CHARS) return;

    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(data) as Record<string, unknown>;
    } catch {
      return;
    }
    if (!msg || typeof msg !== "object" || typeof msg.t !== "string") return;

    // First message: the seat claim.
    if (tag.id === null) {
      if (msg.t !== "_hi" || typeof msg.id !== "string" || typeof msg.key !== "string" || !(await this.claim(msg.id, msg.key))) {
        ws.close(REFUSED_CODE, "seat refused");
        return;
      }
      tag.id = msg.id;
      ws.serializeAttachment(tag);
      const mine = this.ctx
        .getWebSockets()
        .map((x) => ({ x, tag: x.deserializeAttachment() as Tag | null }))
        .filter((o) => o.x !== ws && o.tag?.id === msg.id)
        .sort((a, b) => (a.tag?.at ?? 0) - (b.tag?.at ?? 0));
      for (const old of mine.slice(0, Math.max(0, mine.length + 1 - MAX_PER_SEAT))) old.x.close(REFUSED_CODE, "too many tabs");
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
      const chat = await this.loadChat();
      if (chat.length) ws.send(JSON.stringify({ t: "_chat", lines: chat.map((l) => JSON.parse(l) as unknown) }));
      this.sendOnline();
      return;
    }

    if (msg.t === "bye") {
      tag.bye = true;
      ws.serializeAttachment(tag);
      return;
    }
    const from = tag.id;
    msg.from = from;
    if (msg.t === "say") {
      await this.say(ws, tag, from, msg);
      return;
    }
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
        this.chat = undefined;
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

  /**
   * A chat line (v2.3.5): from a seat of the room (the organizer's last state says who sits), plain text up
   * to `CHAT_MAX_LEN` or a quick-chat key, at the chat's pace. Too fast is dropped, not punished.
   */
  private async say(ws: WebSocket, tag: Tag, from: string, msg: Record<string, unknown>): Promise<void> {
    if (await this.isClosed()) return;
    const text = typeof msg.text === "string" ? msg.text.replace(/[\u0000-\u001f\u007f\s]+/g, " ").trim().slice(0, CHAT_MAX_LEN) : "";
    const q = typeof msg.q === "string" && CHAT_KEY.test(msg.q) ? msg.q : "";
    if (!text && !q) return;
    if (!(await this.seated(from))) return;
    const now = Date.now();
    const recent = tag.cr ?? [];
    if (recent.length >= CHAT_BURST && now - recent[recent.length - CHAT_BURST] < CHAT_BURST_MS) return;
    if (tag.cw === undefined || now - tag.cw > 60_000) {
      tag.cw = now;
      tag.cn = 0;
    }
    if ((tag.cn ?? 0) >= CHAT_PER_MIN) return;
    tag.cn = (tag.cn ?? 0) + 1;
    tag.cr = [...recent, now].slice(-CHAT_BURST);
    ws.serializeAttachment(tag);
    const line = JSON.stringify(q ? { t: "say", from, at: now, q } : { t: "say", from, at: now, text });
    const chat = await this.loadChat();
    chat.push(line);
    if (chat.length > CHAT_KEEP) chat.splice(0, chat.length - CHAT_KEEP);
    this.broadcast(line, () => true);
    this.chatFlush ??= setTimeout(() => {
      this.chatFlush = null;
      if (this.chat) void this.ctx.storage.put("chat", this.chat);
    }, CHAT_FLUSH_MS);
  }

  private async loadChat(): Promise<string[]> {
    if (this.chat === undefined) this.chat = (await this.ctx.storage.get<string[]>("chat")) ?? [];
    return this.chat;
  }

  /** The organizer, or a friend's seat in the organizer's last state (bots never talk). */
  private async seated(id: string): Promise<boolean> {
    if (id === (await this.loadHost())) return true;
    const kept = await this.loadKept();
    if (!kept) return false;
    try {
      const seats = (JSON.parse(kept.data) as { state?: { seats?: { id?: unknown; bot?: unknown }[] } }).state?.seats;
      return Array.isArray(seats) && seats.some((x) => x && x.id === id && !x.bot);
    } catch {
      return false;
    }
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
