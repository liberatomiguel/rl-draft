/**
 * v2.3 friends league: the live room's wire. A room is a Supabase Realtime
 * channel, `league:<room>`: broadcast for the room's messages (`RoomMsg`) and
 * presence for who has the room open. Nothing is stored anywhere: no table, no
 * row, no sign-in; the channel lives while someone has the room open. The
 * organizer's browser is the room (`engine/league/leagueRoom.ts`).
 *
 * Only on a build with accounts on (the Supabase keys); elsewhere `liveRooms`
 * is false and the league falls back to entries sent by link (`#e=`).
 */

import type { RealtimeChannel } from "@supabase/supabase-js";
import type { RoomMsg } from "@/engine/league/leagueRoom";
import { accountsEnabled, realtimeClient } from "./supabase";

export const liveRooms = accountsEnabled;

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
  const client = await realtimeClient();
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
