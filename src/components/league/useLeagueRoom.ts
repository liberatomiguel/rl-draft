"use client";

/**
 * v2.3 friends league: a room as one screen sees it.
 *
 *  - The organizer's tab IS the room: it keeps the state in the league tab
 *    (sessionStorage), applies the friends' messages (`hostReceive`) and sends
 *    the whole state back after every change (without the teams until the
 *    reveal). The league ends with that tab (Miguel, 18/12): another tab of the
 *    organizer finds it closed, and the rooms Worker closes the room for
 *    everyone once the organizer is gone (`closed`).
 *  - A friend's browser keeps the newest state the organizer sent, says hello
 *    when it connects, takes a seat, and sends its team once drafted (again
 *    whenever the room does not show it ready).
 *
 * The wire is `lib/leagueLive.ts`; with no wire (no live rooms in this build,
 * or no connection) the organizer's room works on its own and friends send
 * their teams as links. When the organizer's page comes back, the friends say
 * hello again (what they sent while it was closed went nowhere).
 *
 * The organizer's screen also runs the draft's end (`tickDraft`): after
 * every change, and when the draft's clock runs out. Every time is the room's
 * clock (`roomNow`, synced to the rooms Worker), so the draft's clock and a
 * broadcast read the same on every screen.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  applyCtl,
  guestReceive,
  hostReceive,
  setCar,
  isRoomState,
  newRoom,
  publicRoom,
  setProgress,
  setSeatTeam,
  tickDraft,
  type CtlContext,
  type LeagueRoomState,
  type RoomMsg,
  type SeriesCtl,
} from "@/engine/league/leagueRoom";
import { encodeTeam } from "@/engine/duelLink";
import { chatWaitMs, cleanChatText, mergeChat, type ChatLine, type QuickChatKey } from "@/engine/league/leagueChat";
import { botTeam } from "@/engine/league/leagueBot";
import type { LeagueSetup } from "@/engine/league/leagueRules";
import { LEAGUE } from "@/config/balance";
import { onlineCar } from "@/engine/onlineGarage";
import { carCode } from "@/lib/garage/code";
import { useProfileStore } from "@/store/profileStore";
import { openLiveRoom, type LiveRoom, type LiveStatus } from "@/lib/leagueLive";
import { roomNow } from "@/lib/roomClock";
import { leagueSeatId, leagueSeatKey, readLeagueRecord, readLeagueTab, saveLeagueRecord, saveLeagueTab, trackLeague, type LeagueRecord } from "@/store/leagueStore";

export interface RoomHandle {
  me: string;
  isHost: boolean;
  /** The room: the organizer's own, or the last one the organizer sent (null before any). */
  room: LeagueRoomState | null;
  status: LiveStatus;
  /** The league is over: its organizer left (or, on the organizer's side, this is not the league's tab). */
  closed: boolean;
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
  /** A friend's ready switch in the lobby. */
  setReady(ok: boolean): void;
  leave(): void;
  /** A series control (speed, a replay vote, a game's end): the organizer applies it, a friend sends it. */
  ctl(c: SeriesCtl): void;
  /** This browser's draft is at pick `picks` (the room strip's progress). */
  progress(picks: number): void;
  /** The organizer's screen says who plays each series of the round on screen (for the controls). */
  setPlayers(fn: CtlContext["players"] | null): void;
  /** Read this browser's record again (a draft played on this page has just put the team in it). */
  reload(): void;
  /** The room's chat (v2.3.5): the lines this screen has, oldest first (live rooms only). */
  chat: readonly ChatLine[];
  /** This screen can talk: the live room is up and this browser has a seat in it. */
  canChat: boolean;
  /** Say a line to the room (text or a quick-chat key). False when nothing went (empty, too soon, no wire). */
  say(line: { text: string } | { q: QuickChatKey }): boolean;
  /** Seat ids this screen muted (its own choice, nobody else sees it). */
  muted: ReadonlySet<string>;
  toggleMute(id: string): void;
}

export function useLeagueRoom(setup: LeagueSetup, invite: string): RoomHandle {
  const me = useMemo(() => leagueSeatId(), []);
  const myCar = useProfileStore((s) => carCode(onlineCar(s, s.garage)));
  const [record, setRecord] = useState<LeagueRecord | null>(() => readLeagueRecord(setup.room));
  const isHost = record?.role === "host";
  // The organizer's league lives in the tab that opened it: any other tab finds it over.
  const [tab] = useState(() => readLeagueTab(setup.room));
  const otherTab = isHost && !tab;
  const [room, setRoom] = useState<LeagueRoomState | null>(() => {
    if (!record || otherTab) return null;
    const stored = isRoomState(tab?.state) ? tab.state : null;
    if (record.role === "host") return stored ?? newRoom(invite, me, record.name);
    return stored;
  });
  const [status, setStatus] = useState<LiveStatus>(otherTab ? "closed" : "connecting");
  const [online, setOnline] = useState<ReadonlySet<string>>(new Set());
  const [chat, setChat] = useState<ChatLine[]>([]);
  const [muted, setMuted] = useState<ReadonlySet<string>>(new Set());
  // The times of this screen's last chat lines (the burst rule, `chatWaitMs`).
  const said = useRef<number[]>([]);
  const roomRef = useRef(room);
  const liveRef = useRef<LiveRoom | null>(null);
  const recordRef = useRef(record);
  // The last room revision a friend answered with its team (one answer per revision).
  const answered = useRef(-1);
  // Who had the room open at the last count (a friend greets an organizer who arrives).
  const seen = useRef<ReadonlySet<string>>(new Set());
  // Who plays each series of the round on screen (the live show sets it), and who is online, for the controls.
  const playersRef = useRef<CtlContext["players"] | null>(null);
  const onlineRef = useRef<ReadonlySet<string>>(online);
  const ctx = useCallback(
    (): CtlContext => ({ now: roomNow(), players: (id) => playersRef.current?.(id) ?? null, online: [...onlineRef.current] }),
    [],
  );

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
  const keep = useCallback((s: LeagueRoomState) => saveLeagueTab(setup.room, s), [setup.room]);

  const broadcast = useCallback(
    (s: LeagueRoomState) => liveRef.current?.send({ t: "state", from: me, state: publicRoom(s, Boolean(setup.rules.matched)) }),
    [me, setup.rules.matched],
  );

  /** The organizer's write: the state, its record and the room's screens (with the automatic start applied). */
  const commit = useCallback(
    (raw: LeagueRoomState) => {
      // A seat still without a team when the clock ran out (a friend who left) gets a bot's.
      const next = tickDraft(raw, roomNow(), (_seat, i) => encodeTeam(botTeam(setup.rules, 100 + i)));
      const prev = roomRef.current;
      if (next === prev) return;
      if (prev?.phase === "draft" && next.phase === "live") {
        trackLeague("started", setup, { role: "host", teams: next.seats.length, bots: next.seats.filter((s) => s.bot).length, live: liveRef.current !== null });
      }
      roomRef.current = next;
      setRoom(next);
      keep(next);
      broadcast(next);
    },
    [keep, broadcast, setup],
  );

  const sendEntry = useCallback(
    (s: LeagueRoomState | null) => {
      const rec = recordRef.current;
      if (!rec?.team || !liveRef.current) return;
      if (!s || s.phase !== "draft" || s.seats.find((x) => x.id === me)?.ready) return;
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
    commit(setSeatTeam(s, me, record.name, record.team));
  }, [isHost, record?.team, record?.name, me, commit]);

  // The draft's clock: the organizer's screen reveals the league once it ran out (and its grace).
  const draftEnds = isHost && room?.phase === "draft" ? room.draftEndsAt : null;
  useEffect(() => {
    if (draftEnds === null) return;
    const t = window.setTimeout(() => {
      const cur = roomRef.current;
      if (cur) commit(cur);
    }, Math.max(0, draftEnds + LEAGUE.draftGraceMs - roomNow()) + 50);
    return () => window.clearTimeout(t);
  }, [draftEnds, commit]);

  // The wire (none for a tab that is not the league's).
  useEffect(() => {
    if (otherTab) return;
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
        onlineRef.current = now;
        setOnline(now);
        if (recordRef.current?.role === "host" || arrived.length === 0) return;
        // The organizer is back (or, before the first state, anyone who might be it).
        const host = roomRef.current?.host;
        if (!host || arrived.includes(host)) greet();
      },
      onChat: (lines) => {
        if (!gone) setChat((cur) => mergeChat(cur, lines));
      },
      onMsg: (msg: RoomMsg) => {
        if (gone) return;
        if (recordRef.current?.role === "host") {
          const cur = roomRef.current;
          if (!cur) return;
          if (msg?.t === "hello") broadcast(cur);
          commit(hostReceive(cur, msg, setup.rules.mode, ctx()));
          return;
        }
        const next = guestReceive(roomRef.current, msg, invite);
        if (next && next !== roomRef.current) {
          roomRef.current = next;
          setRoom(next);
          keep(next);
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

  // The last answer of the ready switch: the car travels with it and must not undo it.
  const okRef = useRef<boolean | null>(null);
  const setReady = useCallback(
    (ok: boolean) => {
      okRef.current = ok;
      liveRef.current?.send({ t: "set", from: me, ok, car: myCar });
    },
    [me, myCar],
  );
  // This browser's car goes to its seat whenever the room shows another (#440).
  const mine = room?.phase === "live" ? undefined : room?.seats.find((x) => x.id === me);
  const [onSeat, shownCar, readyNow] = [Boolean(mine), mine?.car, Boolean(mine?.set)];
  useEffect(() => {
    if (!onSeat || shownCar === myCar) return;
    if (isHost) {
      const cur = roomRef.current;
      if (cur) commit(setCar(cur, me, myCar));
    } else if (status === "live") liveRef.current?.send({ t: "set", from: me, ok: okRef.current ?? readyNow, car: myCar });
  }, [onSeat, shownCar, myCar, isHost, status, readyNow, me, commit]);

  const leave = useCallback(() => {
    persist({ joined: false, team: undefined });
    liveRef.current?.send({ t: "leave", from: me });
  }, [me, persist]);

  const ctl = useCallback(
    (c: SeriesCtl) => {
      if (recordRef.current?.role === "host") {
        const cur = roomRef.current;
        if (cur) commit(applyCtl(cur, me, c, ctx()));
        return;
      }
      liveRef.current?.send({ t: "ctl", from: me, ...c });
    },
    [me, commit, ctx],
  );

  const lastPicks = useRef(-1);
  const progress = useCallback(
    (picks: number) => {
      if (picks === lastPicks.current) return;
      lastPicks.current = picks;
      if (recordRef.current?.role === "host") {
        const cur = roomRef.current;
        if (cur) commit(setProgress(cur, me, picks));
        return;
      }
      liveRef.current?.send({ t: "progress", from: me, picks });
    },
    [me, commit],
  );

  const setPlayers = useCallback((fn: CtlContext["players"] | null) => {
    playersRef.current = fn;
  }, []);

  const reload = useCallback(() => setRecord(readLeagueRecord(setup.room)), [setup.room]);

  const seated = Boolean(isHost || room?.seats.some((x) => x.id === me && !x.bot));
  const canChat = status === "live" && seated;
  const say = useCallback(
    (line: { text: string } | { q: QuickChatKey }) => {
      const live = liveRef.current;
      if (!live) return false;
      const now = Date.now();
      if (chatWaitMs(said.current, now) > 0) return false;
      if ("text" in line) {
        const text = cleanChatText(line.text);
        if (!text) return false;
        live.say({ text });
      } else {
        live.say({ q: line.q });
      }
      said.current = [...said.current, now].slice(-LEAGUE.chat.burst);
      return true;
    },
    [],
  );
  const toggleMute = useCallback((id: string) => {
    setMuted((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return {
    me,
    isHost,
    room,
    status,
    closed: status === "closed",
    online,
    myTeam: record?.team ?? null,
    myName: record?.name ?? "",
    joined: Boolean(record?.joined || isHost),
    act,
    join,
    setReady,
    leave,
    ctl,
    progress,
    setPlayers,
    reload,
    chat,
    canChat,
    say,
    muted,
    toggleMute,
  };
}
