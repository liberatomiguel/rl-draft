"use client";

/**
 * v2.3 friends league: the room before the reveal (Miguel, 18/12). Job: get
 * friends in, see who is ready, start. The seats are the focal block: twelve
 * places, the empty ones dashed (the room takes more, and two teams are
 * enough to start). Beside them the invite (the organizer's first job) and one
 * action: the organizer's start, which says how many teams it starts with, or
 * a friend's ready switch. During the draft the same room shows who is still
 * drafting, the draft's clock and your team on the field.
 */

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { LEAGUE } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { encodeTeam, parseTeam } from "@/engine/duelLink";
import { encodeEntry, isStaleLeague, parseEntry } from "@/engine/league/leagueCode";
import { botTeam } from "@/engine/league/leagueBot";
import { canStart, notReady, readiness, removeSeat, setSeatTeam, startDraft, type RoomSeat } from "@/engine/league/leagueRoom";
import { planLeague, type LeagueEntrant, type LeagueSetup } from "@/engine/league/leagueRules";
import { isKnownDuelTeam } from "@/engine/duelMatch";
import { liveRooms } from "@/lib/leagueLive";
import { roomNow } from "@/lib/roomClock";
import { copyTextToClipboard } from "@/lib/share/shareActions";
import { sfx } from "@/lib/sfx";
import { cx, initials } from "@/lib/util";
import { LookStill } from "@/components/garage/Car";
import { seatLook, useOnlineLook } from "@/components/garage/useCarSkins";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CheckIcon, CloseIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { Panel } from "@/components/ui/Panel";
import { RulesStrip } from "@/components/duel/DuelParts";
import { leagueUrl } from "./leagueNav";
import { LeagueIdentity } from "./LeagueIdentity";
import { leagueNameOf, useAccountName } from "./LeagueNameField";
import { TeamField, TeamsList, useTeamViews } from "./LeagueParts";
import { planText } from "./planText";
import type { RoomHandle } from "./useLeagueRoom";

const GarageEditor = dynamic(() => import("@/components/garage/OnlineGarage").then((m) => m.GarageEditor), { ssr: false, loading: () => <div className="h-[60svh] animate-pulse rounded-2xl bg-white/5" aria-busy /> });

/** Seconds left until `endsAt`, ticking (null: no countdown). */
export function useCountdown(endsAt: number | null): number | null {
  const [now, setNow] = useState(() => roomNow());
  useEffect(() => {
    if (endsAt === null) return;
    const t = window.setInterval(() => setNow(roomNow()), 250);
    return () => window.clearInterval(t);
  }, [endsAt]);
  return endsAt === null ? null : Math.max(0, Math.ceil((endsAt - now) / 1000));
}

/** 300 → "5:00". */
export const clockText = (s: number): string => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function LeagueLobby({
  setup,
  invite,
  handle,
  draftInProgress,
  onDraft,
  failed,
}: {
  setup: LeagueSetup;
  invite: string;
  handle: RoomHandle;
  draftInProgress: boolean;
  onDraft: (name: string) => void;
  failed: string | null;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const { room, isHost, me, status, online } = handle;
  // The seat's name: the account's when signed in, else the one this device remembers (v2.3.7: required).
  const [typed, setName] = useState<string | null>(null);
  const name = leagueNameOf(typed, useAccountName(), handle.myName);
  const named = name.trim().length > 0;
  const wired = status === "live";
  // Without a wire a friend drafts on their own and sends the team as a link.
  const solo = !isHost && !wired && status !== "connecting" && !room;
  const mySeat = room?.seats.find((s) => s.id === me) ?? null;
  const drafting = room?.phase === "draft";
  const left = useCountdown(drafting ? room.draftEndsAt : null);
  const seats = useMemo(() => room?.seats ?? [], [room?.seats]);
  const picks = setup.rules.mode === "quick" ? 3 : 6;
  const plan = planLeague(Math.max(seats.length, LEAGUE.minTeams), setup);
  const waitingFor = room ? notReady(room) : [];
  const startable = room ? canStart(room) : false;
  // v2.3.13 (#405): three leagues in four started with the organizer alone among bots. Until a friend takes a
  // seat the filled button is the invite, and the start stays one tap away.
  const alone = isHost && !seats.some((s) => s.id !== me && !s.bot);
  const inviteUrl = useMemo(() => leagueUrl("j", invite), [invite]);
  const inviting = useInvite(inviteUrl);
  const { ready: teamsIn } = room ? readiness(room) : { ready: 0 };
  // v2.3.7 (Miguel, 19/12): once this seat's team is in, the teams already in (the room sends them during the
  // draft in rooms where every seat drafts its own boards, `publicRoom`).
  const mode = setup.rules.mode;
  const othersIn = useMemo<LeagueEntrant[]>(
    () =>
      drafting && handle.myTeam
        ? seats.flatMap((s) => {
            if (s.id === me || !s.team) return [];
            const team = parseTeam(s.team, mode);
            return team && isKnownDuelTeam(team, mode) ? [{ id: s.id, name: s.name, ...(s.bot ? { bot: true } : {}), team }] : [];
          })
        : [],
    [drafting, handle.myTeam, seats, me, mode],
  );
  const othersViews = useTeamViews(othersIn, mode);

  const addBot = () => {
    if (!room) return;
    let n = 1;
    while (room.seats.some((s) => s.id === `bot-${n}`)) n += 1;
    handle.act((s) => setSeatTeam(s, `bot-${n}`, L.botName(n), encodeTeam(botTeam(setup.rules, n)), true));
  };
  const start = () => {
    sfx.start();
    handle.act((s) => startDraft(s, roomNow()));
  };
  const readyUp = (ok: boolean) => {
    if (!mySeat && !named) return;
    sfx.click();
    if (!mySeat) handle.join(name);
    handle.setReady(ok);
  };
  // Opening someone's invite: a dialog with the room, your name and Join (Miguel, 18/12). Closed, the panel still joins.
  const [joinClosed, setJoinClosed] = useState(false);
  const hostSeat = room?.seats.find((s) => s.id === room.host) ?? null;
  const joinOpen = Boolean(room && !isHost && !solo && wired && !mySeat && room.phase === "lobby" && seats.length < LEAGUE.maxTeams && !joinClosed);
  const joinRoom = () => {
    if (!named) return;
    sfx.click();
    handle.join(name);
    setJoinClosed(true);
  };

  // The one action of the screen.
  let action: React.ReactNode = null;
  if (drafting) {
    action = (
      <Panel strong className="p-4 sm:p-5" aria-live="polite">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="kicker text-faint">{L.draftClock}</p>
            <p className={cx("display mt-1 text-5xl font-bold leading-none tabular-nums", left !== null && left <= 30 ? "text-orange-bright" : "text-ink")} role="timer">
              {clockText(left ?? 0)}
            </p>
          </div>
          <p className="text-right">
            <span className="display block text-3xl font-bold leading-none tabular-nums text-ink">
              {teamsIn}
              <span className="text-faint">/{seats.length}</span>
            </span>
            <span className="kicker text-faint">{L.teamsInLabel}</span>
          </p>
        </div>
        {mySeat ? (
          handle.myTeam ? (
            <div className="mt-5 border-t border-line pt-4">
              <p className="card-title mb-3">{L.myTeamTitle}</p>
              <TeamField team={handle.myTeam} setup={setup} />
            </div>
          ) : (
            <Button heavy className="mt-5" full size="lg" variant="primary" onClick={() => onDraft(handle.myName || name)}>
              {draftInProgress ? L.draftResume : L.draftMine}
            </Button>
          )
        ) : (
          <p className="mt-4 text-sm text-sub">{L.leagueStarted}</p>
        )}
      </Panel>
    );
  } else if (room && isHost) {
    action = (
      <Panel strong className={cx("p-4 sm:p-5", startable && !alone && "border-orange")}>
        <DraftFigure />
        <Button heavy className="mt-5" full size="lg" variant={startable && !alone ? "primary" : "secondary"} disabled={!startable} onClick={start}>
          {seats.length >= LEAGUE.minTeams ? L.startWith(seats.length) : L.startLeague}
        </Button>
        <p className="mt-2 min-h-5 text-xs text-faint" aria-live="polite">
          {seats.length < LEAGUE.minTeams ? L.revealNeedTwo : waitingFor.length ? L.waitingFor(waitingFor.map((s) => s.name || "?").join(", ")) : alone ? L.inviteFirst : planText(L, plan)}
        </p>
      </Panel>
    );
  } else if (room && !solo) {
    const full = !mySeat && seats.length >= LEAGUE.maxTeams;
    action = (
      <Panel strong className={cx("p-4 sm:p-5", !mySeat?.set && "border-orange")}>
        {wired && !online.has(room.host) ? (
          <p className="mb-4 text-sm text-ink" role="status">
            {L.hostAway}
          </p>
        ) : null}
        <DraftFigure />
        {!mySeat ? (
          <div className="mt-5">
            <LeagueIdentity name={name} onChange={setName} />
          </div>
        ) : null}
        {full ? (
          <p className="mt-4 text-sm text-sub">{L.full}</p>
        ) : mySeat?.set ? (
          <>
            <p className="display mt-5 flex items-center gap-2 text-2xl font-bold text-good">
              <CheckIcon className="h-6 w-6" /> {L.ready}
            </p>
            <p className="mt-1 text-sm text-sub">{L.readyWaitHost}</p>
            <Button className="mt-4" size="sm" variant="ghost" onClick={() => readyUp(false)}>
              {L.readyUndo}
            </Button>
          </>
        ) : (
          <Button className="mt-5" full size="lg" variant="primary" disabled={!mySeat && !named} onClick={() => readyUp(true)}>
            {L.readyGo}
          </Button>
        )}
      </Panel>
    );
  } else if (solo) {
    action = (
      <Panel strong className="border-orange p-4 sm:p-5">
        <p className="text-sm text-sub">{status === "off" ? L.liveOff : L.liveFailed}</p>
        {handle.myTeam ? (
          <>
            <div className="mt-4">
              <TeamField team={handle.myTeam} setup={setup} />
            </div>
            <SendEntry setup={setup} me={me} name={handle.myName} team={handle.myTeam} />
          </>
        ) : (
          <>
            <div className="mt-4">
              <LeagueIdentity name={name} onChange={setName} />
            </div>
            <Button heavy className="mt-4" full size="lg" variant="primary" disabled={!named} onClick={() => onDraft(name)}>
              {draftInProgress ? L.draftResume : L.draftMine}
            </Button>
          </>
        )}
      </Panel>
    );
  } else {
    action = (
      <Panel className="p-4 sm:p-5">
        <p className="text-sm text-sub">{status === "connecting" ? L.connecting : L.waitingHost}</p>
      </Panel>
    );
  }

  const inviteCard = drafting ? null : <InviteCard url={inviteUrl} lead={isHost} alone={alone} inviting={inviting} />;

  return (
    <div className="mx-auto max-w-6xl pb-8 rise-in">
      <Modal
        open={joinOpen}
        title={setup.name || L.namePlaceholder}
        onClose={() => setJoinClosed(true)}
        actions={
          <Button full size="lg" variant="primary" disabled={!named} onClick={joinRoom}>
            {L.joinGo}
          </Button>
        }
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            joinRoom();
          }}
        >
          <div className="flex items-center gap-3">
            <ol className="flex -space-x-2" aria-hidden>
              {seats.slice(0, 5).map((s, i) => (
                <li key={s.id} className="panel-strong display inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-line text-xs font-bold uppercase text-ink">
                  {initials(s.name) || `#${i + 1}`}
                </li>
              ))}
            </ol>
            <p className="min-w-0 text-sm text-sub">
              {hostSeat?.name ? <span className="block truncate text-ink">{L.joinBy(hostSeat.name)}</span> : null}
              <span className="tabular-nums">{L.joinIn(seats.length, LEAGUE.maxTeams)}</span>
            </p>
          </div>
          <div className="mt-5">
            <LeagueIdentity name={name} onChange={setName} />
          </div>
          <button type="submit" className="sr-only" tabIndex={-1}>
            {L.joinGo}
          </button>
        </form>
      </Modal>
      <header className="mb-5 sm:mb-7">
        <p className="kicker flex flex-wrap items-center gap-2">
          <span>{L.roomTitle}</span>
          <Badge tone={drafting ? "orange" : "neutral"}>{drafting ? L.phaseDraft : L.lobbyTag}</Badge>
        </p>
        <h1 className="display mt-2 text-4xl font-bold leading-none text-ink sm:text-5xl">{setup.name || L.namePlaceholder}</h1>
      </header>
      {isStaleLeague(setup) ? <p className="mb-4 text-sm text-sub">{L.staleVersion}</p> : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
        {/* The seats: twelve places, the empty ones dashed. */}
        <section className="min-w-0 max-lg:order-2">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 className="card-title">{L.seatsTitle}</h2>
            <span className="display text-xl font-bold tabular-nums text-ink">
              {seats.length}
              <span className="text-faint">/{LEAGUE.maxTeams}</span>
            </span>
          </div>
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {Array.from({ length: LEAGUE.maxTeams }, (_, i) => {
              const seat = seats[i];
              if (seat) {
                return (
                  <SeatTile
                    key={seat.id}
                    seat={seat}
                    index={i}
                    me={seat.id === me}
                    host={room ? seat.id === room.host : false}
                    drafting={drafting}
                    picks={picks}
                    away={wired && !seat.bot && seat.id !== me && !online.has(seat.id)}
                    onRemove={isHost && room && !drafting && seat.id !== room.host ? () => handle.act((s) => removeSeat(s, seat.id)) : undefined}
                  />
                );
              }
              // The organizer's first empty place adds a bot.
              if (isHost && room && !drafting && i === seats.length) {
                return (
                  <li key={`add${i}`}>
                    <button
                      type="button"
                      onClick={addBot}
                      className="flex h-full min-h-[4.5rem] w-full items-center gap-3 rounded-xl border border-dashed border-line-strong px-3 text-left text-sub transition-colors hover:border-orange hover:text-ink"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-line text-xl leading-none" aria-hidden>
                        +
                      </span>
                      <span className="display text-[15px] font-semibold uppercase tracking-[0.04em]">{L.addBot}</span>
                    </button>
                  </li>
                );
              }
              return <li key={`free${i}`} className="min-h-[4.5rem] rounded-xl border border-dashed border-line" aria-hidden />;
            })}
          </ol>
          {isHost && !wired && room && !drafting ? <AddEntry setup={setup} onAdd={(id, n, team) => handle.act((s) => setSeatTeam(s, id, n, team))} /> : null}
          {failed ? (
            <p className="mt-3 text-sm text-bad" role="alert">
              {failed}
            </p>
          ) : null}
        </section>

        <div className="space-y-5 max-lg:order-1">
          {isHost ? inviteCard : null}
          {action}
          {room && (isHost || mySeat) ? <MyCar /> : null}
          {othersIn.length ? (
            <div>
              <TeamsList seats={othersIn} views={othersViews} order={othersIn.map((_, i) => i)} mine={null} title={L.teamsInTitle} setup={setup} />
              <p className="mt-2 text-xs text-faint">{L.teamsInNote}</p>
            </div>
          ) : null}
          {!isHost ? inviteCard : null}
          {!liveRooms && isHost ? <p className="text-xs text-faint">{L.liveOff}</p> : null}
          {status === "failed" && isHost ? <p className="text-xs text-faint">{L.liveFailed}</p> : null}
        </div>
      </div>

      <RulesStrip rules={setup.rules} className="mt-8" />
      <p className="mt-4 text-xs text-faint">{L.exhibition}</p>
    </div>
  );
}

/** This browser's car, and its garage without leaving the room: every screen of the league sees it (#440). */
function MyCar() {
  const { GARAGE_UI: G, LEAGUE_UI: L } = useCopy();
  const look = useOnlineLook();
  const [open, setOpen] = useState(false);
  return (
    <Panel className="flex items-center gap-4 p-4 sm:p-5">
      <LookStill look={look} className="w-28 shrink-0 sm:w-36" />
      <div className="min-w-0 flex-1">
        <h2 className="card-title">{G.car}</h2>
        <p className="mt-1 text-[13px] leading-snug text-sub">{L.carLine}</p>
        <Button className="mt-3" size="sm" variant="secondary" onClick={() => setOpen(true)}>
          {G.open}
        </Button>
      </div>
      <Modal open={open} title={G.car} onClose={() => setOpen(false)} className="!max-w-5xl">
        <GarageEditor inside />
      </Modal>
    </Panel>
  );
}

/** The draft as a figure: its clock, everyone at once. */
function DraftFigure() {
  const { LEAGUE_UI: L } = useCopy();
  return (
    <p className="flex items-baseline gap-3">
      <span className="display text-4xl font-bold leading-none tabular-nums text-ink">{clockText(Math.round(LEAGUE.draftMs / 1000))}</span>
      <span className="text-sm text-sub">{L.draftEveryone}</span>
    </p>
  );
}

function SeatTile({
  seat,
  index,
  me,
  host,
  drafting,
  picks,
  away,
  onRemove,
}: {
  seat: RoomSeat;
  /** The seat's place: a seat with no name shows it, as the league does (#2). */
  index: number;
  me: boolean;
  host: boolean;
  drafting: boolean;
  /** Picks in a whole draft (the progress shows "3/6"). */
  picks: number;
  away: boolean;
  onRemove?: () => void;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const teamIn = Boolean(seat.team || seat.ready);
  const { id, name, car } = seat;
  const look = useMemo(() => seatLook({ id, name, car }, "blue"), [id, name, car]);
  // The lobby: ready or not (the organizer and bots need no switch). The draft: picks, then the team in.
  const ok = drafting ? teamIn : host || seat.bot || seat.set;
  const state = drafting ? (teamIn ? L.teamReady : seat.bot ? L.bot : `${seat.picks ?? 0}/${picks}`) : host ? L.organizer : seat.bot ? L.bot : seat.set ? L.ready : L.notReadyYet;
  return (
    <li className={cx("relative flex min-h-[4.5rem] items-center gap-3 rounded-xl border bg-surface px-3 py-2.5", me ? "border-orange" : ok ? "border-line-strong" : "border-line")}>
      <span className="min-w-0 flex-1">
        <span className="display block truncate text-[15px] font-semibold text-ink">
          {seat.name || `#${index + 1}`}
          {me ? <span className="ml-1.5 text-xs font-medium text-orange-bright">{L.you}</span> : null}
        </span>
        <span className={cx("mt-0.5 flex items-center gap-1 text-xs tabular-nums", ok && !host && !seat.bot ? "text-good" : "text-faint")}>
          {ok && !host && !seat.bot ? <CheckIcon className="h-3.5 w-3.5" /> : null}
          {state}
          {away ? <span>· {L.away}</span> : null}
        </span>
      </span>
      <LookStill look={look} className={cx("w-14 shrink-0 max-[359px]:hidden sm:w-16", away && "opacity-50")} />
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={L.removeSeat(seat.name)}
          className="-mr-1 inline-flex h-11 w-9 shrink-0 items-center justify-center rounded-[7px] text-faint hover:bg-white/[0.04] hover:text-ink"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      ) : null}
    </li>
  );
}

export function CopyButtons({ url, shareText }: { url: string; shareText: string }) {
  const { LEAGUE_UI: L } = useCopy();
  const [done, setDone] = useState(false);
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <Button
        size="sm"
        variant="secondary"
        aria-live="polite"
        onClick={async () => {
          sfx.click();
          setDone(await copyTextToClipboard(url));
        }}
      >
        {done ? (
          <>
            <CheckIcon className="h-4 w-4" /> {L.copied}
          </>
        ) : (
          L.copyLink
        )}
      </Button>
      {canShare ? (
        <Button size="sm" variant="ghost" onClick={() => void navigator.share({ text: shareText, url }).catch(() => undefined)}>
          {L.share}
        </Button>
      ) : null}
    </div>
  );
}

/** The organizer's invite: the phone's own share sheet, else the link copied. `done` = copied just now. */
interface Invite {
  done: boolean;
  invite: () => void;
  copy: () => void;
}
const COPIED_MS = 2500;
const touchShare = (): boolean =>
  typeof navigator !== "undefined" && typeof navigator.share === "function" && window.matchMedia("(pointer: coarse)").matches;

function useInvite(url: string): Invite {
  const { LEAGUE_UI: L } = useCopy();
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => setDone(false), COPIED_MS);
    return () => window.clearTimeout(id);
  }, [done]);
  const copy = () => {
    sfx.click();
    void copyTextToClipboard(url).then(setDone);
  };
  const invite = () => {
    if (!touchShare()) return copy();
    sfx.click();
    // A closed share sheet is an answer, not a failure.
    void navigator.share({ text: L.joinTitle, url }).catch(() => undefined);
  };
  return { done, invite, copy };
}

/** The invite: the room's link with copy beside it; the organizer alone gets the screen's filled button (#405). */
function InviteCard({ url, lead, alone, inviting }: { url: string; lead: boolean; alone: boolean; inviting: Invite }) {
  const { LEAGUE_UI: L } = useCopy();
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  return (
    <Panel strong={lead} className={cx("p-4 sm:p-5", alone && "border-orange")}>
      <h2 className="card-title">{L.inviteTitle}</h2>
      <div className="mt-3 flex min-w-0 items-stretch overflow-hidden rounded-[9px] border border-line-strong bg-surface">
        <p className="min-w-0 flex-1 truncate px-3 py-3 font-mono text-[13px] text-ink" title={url}>
          {url.replace(/^https?:\/\//, "")}
        </p>
        <button
          type="button"
          aria-live="polite"
          onClick={inviting.copy}
          className="display inline-flex min-h-11 shrink-0 items-center gap-1.5 border-l border-line-strong px-4 text-sm font-semibold uppercase tracking-[0.05em] text-ink hover:bg-white/[0.04]"
        >
          {inviting.done ? <CheckIcon className="h-4 w-4 text-good" /> : null}
          {inviting.done ? L.copied : L.copyLink}
        </button>
      </div>
      {alone ? (
        <Button className="mt-3" full size="lg" variant="primary" onClick={inviting.invite}>
          {L.inviteFriend}
        </Button>
      ) : canShare ? (
        <Button className="mt-3" size="sm" variant="ghost" onClick={() => void navigator.share({ text: L.joinTitle, url }).catch(() => undefined)}>
          {L.share}
        </Button>
      ) : null}
    </Panel>
  );
}

/** A friend with no live room: the team as a link for the organizer. */
function SendEntry({ setup, me, name, team }: { setup: LeagueSetup; me: string; name: string; team: string }) {
  const { LEAGUE_UI: L } = useCopy();
  const url = useMemo(() => {
    const t = parseTeam(team, setup.rules.mode);
    return t ? leagueUrl("e", encodeEntry({ room: setup.room, id: me, name, team: t })) : "";
  }, [setup, me, name, team]);
  if (!url) return null;
  return (
    <div className="mt-5 border-t border-line pt-4">
      <h3 className="card-title">{L.sendEntryTitle}</h3>
      <p className="mt-1 text-sm text-sub">{L.sendEntryLine}</p>
      <CopyButtons url={url} shareText={L.sendEntryTitle} />
    </div>
  );
}

/** The organizer with no live room: paste a friend's team link. */
function AddEntry({ setup, onAdd }: { setup: LeagueSetup; onAdd: (id: string, name: string, team: string) => void }) {
  const { LEAGUE_UI: L } = useCopy();
  const [text, setText] = useState("");
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const add = () => {
    const m = /[#&]e=([^#&\s]+)/.exec(text) ?? [null, text.trim()];
    const parsed = parseEntry(decodeURIComponent(m[1] ?? ""), setup.rules.mode);
    if (!parsed.ok || parsed.value.room !== setup.room || !isKnownDuelTeam(parsed.value.team, setup.rules.mode)) {
      setNote({ ok: false, text: L.entryBad });
      return;
    }
    onAdd(parsed.value.id, parsed.value.name, encodeTeam(parsed.value.team));
    setNote({ ok: true, text: L.entryAdded(parsed.value.name || "?") });
    setText("");
  };
  return (
    <div className="mt-5 border-t border-line pt-4">
      <label className="kicker mb-2 block text-faint" htmlFor="league-entry">
        {L.addEntryLabel}
      </label>
      <div className="flex gap-2">
        <input
          id="league-entry"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={L.addEntryPlaceholder}
          className="min-h-11 min-w-0 flex-1 rounded-[7px] border border-line-strong bg-surface px-3 text-sm text-ink placeholder:text-faint"
        />
        <Button variant="secondary" onClick={add} disabled={!text.trim()}>
          {L.addEntry}
        </Button>
      </div>
      {note ? (
        <p className={cx("mt-2 text-xs", note.ok ? "text-good" : "text-bad")} role="status">
          {note.text}
        </p>
      ) : null}
    </div>
  );
}
