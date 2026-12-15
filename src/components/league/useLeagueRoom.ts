"use client";

/**
 * v2.3 friends league: a room as one screen sees it.
 *
 *  - The organizer's browser IS the room: it keeps the state in the league
 *    record, applies the friends' messages (`hostReceive`) and sends the whole
 *    state back after every change (without the teams until the reveal).
 *  - A friend's browser keeps the newest state the organizer sent, says hello
 *    when it connects, takes a seat, and sends its team once drafted (again
 *    whenever the room does not show it ready).
 *
 * The wire is `lib/leagueLive.ts`; with no wire (no live rooms in this build,
 * or no connection) the organizer's room works on its own and friends send
 * their teams as links. When the organizer's page comes back, the friends say
 * hello again (what they sent while it was closed went nowhere).
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { hostReceive, guestReceive, newRoom, publicRoom, setSeatTeam, type LeagueRoomState, type RoomMsg } from "@/engine/league/leagueRoom";
import type { LeagueSetup } from "@/engine/league/leagueRules";
import { openLiveRoom, type LiveRoom, type LiveStatus } from "@/lib/leagueLive";
import { leagueSeatId, leagueSeatKey, readLeagueRecord, saveLeagueRecord, type LeagueRecord } from "@/store/leagueStore";

export interface RoomHandle {
  me: string;
  isHost: boolean;
  /** The room: the organizer's own, or the last one the organizer sent (null before any). */
  room: LeagueRoomState | null;
  status: LiveStatus;
  /** Seat ids with the room open (live rooms only). */
  online: ReadonlySet<string>;
  /** This browser's own team for the room (`encodeTeam`), once drafted. */
  myTeam: string | null;
  myName: string;
  joined: boolean;
  /** The organizer changes the room. */
  act(fn: (s: LeagueRoomState) => LeagueRoomState): void;
  /** A friend takes a seat under a name. */
  join(name: string): void;
  /** A friend gives their seat back (redrafting). */
  unlock(): void;
  leave(): void;
}

export function useLeagueRoom(setup: LeagueSetup, invite: string): RoomHandle {
  const me = useMemo(() => leagueSeatId(), []);
  const [record, setRecord] = useState<LeagueRecord | null>(() => readLeagueRecord(setup.room));
  const isHost = record?.role === "host";
  const [room, setRoom] = useState<LeagueRoomState | null>(() => {
    if (!record) return null;
    if (record.role === "host") return record.state ?? newRoom(invite, me, record.name);
    return record.state ?? null;
  });
  const [status, setStatus] = useState<LiveStatus>("connecting");
  const [online, setOnline] = useState<ReadonlySet<string>>(new Set());
  const roomRef = useRef(room);
  const liveRef = useRef<LiveRoom | null>(null);
  const recordRef = useRef(record);
  // The last room revision a friend answered with its team (one answer per revision).
  const answered = useRef(-1);
  // Who had the room open at the last count (a friend greets an organizer who arrives).
  const seen = useRef<ReadonlySet<string>>(new Set());

  useEffect(() => {
    roomRef.current = room;
    recordRef.current = record;
  });

  const persist = useCallback(
    (patch: Partial<LeagueRecord>) => {
      const next = saveLeagueRecord({ room: setup.room, invite, ...patch });
      if (next) setRecord(next);
    },
    [setup.room, invite],
  );

  const broadcast = useCallback(
    (s: LeagueRoomState) => liveRef.current?.send({ t: "state", from: me, state: publicRoom(s) }),
    [me],
  );

  /** The organizer's write: the state, its record and the room's screens. */
  const commit = useCallback(
    (next: LeagueRoomState) => {
      if (next === roomRef.current) return;
      roomRef.current = next;
      setRoom(next);
      persist({ state: next });
      broadcast(next);
    },
    [persist, broadcast],
  );

  const sendEntry = useCallback(
    (s: LeagueRoomState | null) => {
      const rec = recordRef.current;
      if (!rec?.team || !liveRef.current) return;
      if (s && (s.phase === "live" || s.seats.find((x) => x.id === me)?.ready)) return;
      liveRef.current.send({ t: "entry", from: me, name: rec.name, team: rec.team });
    },
    [me],
  );

  // The organizer's own team goes to its seat.
  useEffect(() => {
    const s = roomRef.current;
    if (!isHost || !s || !record?.team) return;
    const seat = s.seats.find((x) => x.id === me);
    if (seat?.team === record.team) return;
    commit(setSeatTeam(s, setup.maxTeams, me, record.name, record.team));
  }, [isHost, record?.team, record?.name, me, setup.maxTeams, commit]);

  // The wire.
  useEffect(() => {
    let gone = false;
    const name = recordRef.current?.name ?? "";
    // A friend: hello, the seat and the team, to whoever organizes the room.
    const greet = () => {
      liveRef.current?.send({ t: "hello", from: me });
      if (recordRef.current?.joined) liveRef.current?.send({ t: "join", from: me, name: recordRef.current.name });
      sendEntry(roomRef.current);
    };
    void openLiveRoom(setup.room, { id: me, key: leagueSeatKey(), name }, {
      onStatus: (st) => {
        if (gone) return;
        setStatus(st);
        if (st !== "live") return;
        if (recordRef.current?.role === "host") {
          if (roomRef.current) broadcast(roomRef.current);
        } else {
          greet();
        }
      },
      onOnline: (ids) => {
        if (gone) return;
        const now = new Set(ids);
        const arrived = ids.filter((id) => id !== me && !seen.current.has(id));
        seen.current = now;
        setOnline(now);
        if (recordRef.current?.role === "host" || arrived.length === 0) return;
        // The organizer is back (or, before the first state, anyone who might be it).
        const host = roomRef.current?.host;
        if (!host || arrived.includes(host)) greet();
      },
      onMsg: (msg: RoomMsg) => {
        if (gone) return;
        if (recordRef.current?.role === "host") {
          const cur = roomRef.current;
          if (!cur) return;
          if (msg?.t === "hello") broadcast(cur);
          commit(hostReceive(cur, msg, setup.maxTeams, setup.rules.mode));
          return;
        }
        const next = guestReceive(roomRef.current, msg, invite);
        if (next && next !== roomRef.current) {
          roomRef.current = next;
          setRoom(next);
          persist({ state: next });
          if (answered.current !== next.rev) {
            answered.current = next.rev;
            sendEntry(next);
          }
        }
      },
    }).then((live) => {
      if (gone) live?.close();
      else liveRef.current = live;
    });
    return () => {
      gone = true;
      liveRef.current?.close();
      liveRef.current = null;
    };
    // One wire per room and seat.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setup.room, me]);

  // A friend's team, once drafted, goes to the organizer.
  useEffect(() => {
    if (!isHost && record?.team) sendEntry(roomRef.current);
  }, [isHost, record?.team, sendEntry]);

  const act = useCallback(
    (fn: (s: LeagueRoomState) => LeagueRoomState) => {
      const cur = roomRef.current;
      if (!isHost || !cur) return;
      commit(fn(cur));
    },
    [isHost, commit],
  );

  const join = useCallback(
    (name: string) => {
      persist({ name: name.trim(), joined: true });
      liveRef.current?.send({ t: "join", from: me, name: name.trim() });
    },
    [me, persist],
  );

  const unlock = useCallback(() => {
    persist({ team: undefined });
    liveRef.current?.send({ t: "unlock", from: me });
  }, [me, persist]);

  const leave = useCallback(() => {
    persist({ joined: false, team: undefined });
    liveRef.current?.send({ t: "leave", from: me });
  }, [me, persist]);

  return {
    me,
    isHost,
    room,
    status,
    online,
    myTeam: record?.team ?? null,
    myName: record?.name ?? "",
    joined: Boolean(record?.joined || isHost),
    act,
    join,
    unlock,
    leave,
  };
}
