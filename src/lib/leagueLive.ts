/**
 * v2.3 friends league: the live room's wire. A room is a Supabase Realtime
 * channel, `league:<room>`: broadcast for the room's messages (`RoomMsg`) and
 * presence for who has the room open. Nothing is stored anywhere: no table, no
 * row, no sign-in; the channel lives while someone has the room open. The
 * organizer's browser is the room (`engine/league/leagueRoom.ts`).
 *
 * Where the wire comes from:
 *  - `NEXT_PUBLIC_LEAGUE_REALTIME_URL` + `_KEY` (a project URL and its
 *    publishable key): a Realtime-only client of its own, with no session and
 *    nothing of the accounts. This is how staging gets live rooms without
 *    turning sign-in on, and how the rooms can live in a Supabase project of
 *    their own, apart from the accounts and the boards.
 *  - otherwise the accounts' client, on a build with accounts on.
 *  - `NEXT_PUBLIC_LEAGUE_LIVE=0` turns the rooms off whatever the keys.
 * Without a wire `liveRooms` is false and the league falls back to entries
 * sent by link (`#e=`).
 */

import type { RealtimeChannel, SupabaseClient } from "@supabase/supabase-js";
import type { RoomMsg } from "@/engine/league/leagueRoom";
import { accountsEnabled, realtimeClient } from "./supabase";

const RT_URL = process.env.NEXT_PUBLIC_LEAGUE_REALTIME_URL;
const RT_KEY = process.env.NEXT_PUBLIC_LEAGUE_REALTIME_KEY;
const ownWire = Boolean(RT_URL && RT_KEY);

export const liveRooms = process.env.NEXT_PUBLIC_LEAGUE_LIVE !== "0" && (ownWire || accountsEnabled);

let rtLoading: Promise<SupabaseClient | null> | null = null;

/** The client the rooms talk through (supabase-js downloads on first use, as for the accounts). */
function wire(): Promise<SupabaseClient | null> {
  if (!ownWire) return realtimeClient();
  if (!rtLoading) {
    rtLoading = import("@supabase/supabase-js")
      .then(({ createClient }) =>
        createClient(RT_URL!, RT_KEY!, {
          // Realtime only: no session, so it never reads or writes the accounts' sign-in.
          auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: "rocket-draft-league-rt" },
        }),
      )
      .catch(() => {
        rtLoading = null; // the next room retries
        return null;
      });
  }
  return rtLoading;
}

export type LiveStatus = "off" | "connecting" | "live" | "failed";

export interface LiveRoom {
  send(msg: RoomMsg): void;
  close(): void;
}

export interface LiveHandlers {
  onMsg(msg: RoomMsg): void;
  /** The seat ids with the room open right now. */
  onOnline(ids: string[]): void;
  onStatus(status: LiveStatus): void;
}

/** Open the room's channel. Resolves null (and reports "off" or "failed") when there is no live wire. */
export async function openLiveRoom(room: string, me: { id: string; name: string }, h: LiveHandlers): Promise<LiveRoom | null> {
  if (!liveRooms) {
    h.onStatus("off");
    return null;
  }
  h.onStatus("connecting");
  const client = await wire();
  if (!client) {
    h.onStatus("failed");
    return null;
  }
  let closed = false;
  const channel: RealtimeChannel = client.channel(`league:${room}`, {
    config: { broadcast: { self: false, ack: false }, presence: { key: me.id } },
  });
  channel.on("broadcast", { event: "m" }, (event) => {
    if (!closed) h.onMsg(event.payload as RoomMsg);
  });
  channel.on("presence", { event: "sync" }, () => {
    if (!closed) h.onOnline(Object.keys(channel.presenceState()));
  });
  channel.subscribe((status) => {
    if (closed) return;
    if (status === "SUBSCRIBED") {
      void channel.track({ name: me.name });
      h.onStatus("live");
    } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
      h.onStatus("failed");
    } else if (status === "CLOSED") {
      h.onStatus("off");
    }
  });
  return {
    send(msg) {
      if (closed) return;
      void channel.send({ type: "broadcast", event: "m", payload: msg });
    },
    close() {
      if (closed) return;
      closed = true;
      void client.removeChannel(channel);
    },
  };
}
